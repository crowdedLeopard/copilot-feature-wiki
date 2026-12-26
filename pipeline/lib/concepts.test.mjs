import test from 'node:test';
import assert from 'node:assert/strict';
import { heldConceptTask, conceptBrief } from './concepts.mjs';
import { MAX_REVISIONS, WRITER_STANDARD_HASH } from './verify.mjs';

const held = (report) => ({ slug: 'retention', where: 'held', data: { title: 'Retention', covers: [] }, report: { kind: 'concept', ...report } });

test('heldConceptTask: corrections while rounds remain, one fresh draft at the cap, then a person', () => {
  assert.equal(heldConceptTask({ slug: 'mcp', where: 'concepts', data: { title: 'MCP' }, report: { status: 'verified' } }), null, 'a live page owes the writer nothing');
  assert.equal(heldConceptTask(held({ attempts: 0, hold: { reason: 'unverified' } })), null, 'waits for the verifier, not the writer');
  assert.equal(heldConceptTask(held({ attempts: 1, hold: { reason: 'failed', since: '2026-12-01' } }))?.reason, 'revise');
  assert.equal(heldConceptTask(held({ attempts: MAX_REVISIONS - 1, hold: { reason: 'failed' } }))?.reason, 'revise', 'the last correction round');
  assert.equal(heldConceptTask(held({ attempts: MAX_REVISIONS - 1, hold: { reason: 'parked' } }))?.reason, 'revise', 'parked under an earlier, lower cap: its remaining round');

  const fresh = heldConceptTask(held({ attempts: MAX_REVISIONS, hold: { reason: 'parked', since: '2026-11-18' } }));
  assert.equal(fresh.reason, 'fresh-draft', 'at the cap the page is written once more from scratch');
  assert.equal(fresh.exists, false, 'the brief carries none of the held text');
  assert.deepEqual([fresh.slug, fresh.title, fresh.attempts, fresh.since], ['retention', 'Retention', MAX_REVISIONS, '2026-11-18']);

  assert.equal(heldConceptTask(held({ attempts: MAX_REVISIONS + 1, hold: { reason: 'parked' }, writerStandard: WRITER_STANDARD_HASH })), null, 'the fresh draft failed under the rules as they stand: a person');
  assert.equal(heldConceptTask(held({ attempts: MAX_REVISIONS + 1, hold: { reason: 'parked' }, writerStandard: 'a1b2c3d4e5f6' }))?.reason, 'fresh-draft', 'the writer\'s rules changed since: one more draft');
  assert.equal(heldConceptTask(held({ attempts: MAX_REVISIONS + 2, hold: { reason: 'parked' }, writerStandard: WRITER_STANDARD_HASH })), null);
});

test('conceptBrief: a fresh draft is briefed without the held page and is told not to decline', () => {
  const glossary = { tags: { retention: { label: 'Retention', group: 'data', description: 'How long content is kept.' } } };
  const heldPage = { slug: 'retention', where: 'held', data: { title: 'Retention', covers: ['priority-cleanup'] }, report: null };
  const ctx = { briefings: [], concepts: [heldPage], glossary, state: {} };
  const fresh = conceptBrief({ slug: 'retention', reason: 'fresh-draft', title: 'Retention', exists: false }, { ...ctx, existing: null });
  assert.match(fresh, /^# Concept task: Retention \(`retention`\)\n\nWrite the concept page for the mechanism behind this tag again, from the Microsoft pages alone\./);
  assert.match(fresh, /cannot be declined/);
  assert.doesNotMatch(fresh, /<existing_concept>|No concept page explains it yet/);
  assert.match(fresh, /The existing page also covers: priority-cleanup\./, 'the held page\'s covers still frame the task');

  const brandNew = conceptBrief({ slug: 'retention', reason: 'new-concept', title: 'Retention', exists: false }, { ...ctx, concepts: [], existing: null });
  assert.match(brandNew, /or decline the tag if it does not name one/);
  assert.match(brandNew, /No concept page explains it yet\./);

  const revise = conceptBrief({ slug: 'retention', reason: 'revise', title: 'Retention', exists: true }, { ...ctx, existing: '---\ntitle: x\n---\nBody\n\n<!-- verifier-findings\n- [behaviour, blocker] claim 1\n-->\n' });
  assert.match(revise, /Correct the existing concept page\./);
  assert.match(revise, /<existing_concept>/);
});
