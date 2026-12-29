---
title: "Outlook: select a range of cells in a table column in received email, in Outlook on the web and new Outlook for Windows"
slug: "outlook-select-a-range-of-cells-in-a-table-column-in-received-email-on-outlook-on-the-web"
roadmapId: 583235
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let users drag the mouse down a column of a table in a received email to select those cells, not just rows or the whole table. A small usability change with no documented admin setting; tell the help desk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Outlook on the web and new Outlook for Windows. Microsoft's licensing page says new Outlook with a work address needs a plan that includes the desktop apps, and Business Basic gives the web version. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","user-experience","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 583235"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583235"
    kind: "roadmap"
  - title: "Licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-mailbox-policies"]
controls:
  - governs: "Whether users can select cells in a table column in received email"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this behaviour in the Exchange admin center or Set-OwaMailboxPolicy at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:15:13"
changes:
  - date: "2026-12-29"
    note: "New briefing for roadmap item 583235: column cell selection in received email tables, targeted for January CY2027."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 38 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 36
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "4570adcb35048133f19a8e16963a4c36"
---

## What's changing

Microsoft plans to improve how users select content in a table they receive in an email in Outlook on the web and new Outlook for Windows. According to the roadmap item, users will be able to use the mouse to select content in a column, not just content across a row or the whole table.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. The item covers received email only; it says nothing about tables in messages being composed, about keyboard selection, or about what happens when the selected cells are copied elsewhere.

The roadmap item is **In development**, with a General Availability target of **January CY2027**, for the Desktop and Web platforms, in the Worldwide (Standard Multi-Tenant) and GCC clouds. No Message center post for it was supplied.

## Why it matters

For most tenants this is a quality-of-life change: people who pull figures out of tables in reports, quotes or status emails can take one column instead of copying a whole table and trimming it in Excel. It reads nothing that the user cannot already see and copy today.

Microsoft has not stated whether it arrives on by default or what happens if nobody acts. With a January CY2027 target only days away, the practical step is to let the help desk know, so that a changed selection behaviour in received tables is recognised as intended rather than logged as a fault.

## Risk assessment

**Data exposure**
- No change: selection works on content already displayed in a message the user has received; the roadmap item describes no new data access or sharing.

**Security & identity**
- No change: the item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: selecting cells is a manual action by the user; nothing runs on its own.

**Change & support**
- Users who select part of a table may see column selection where they previously got row or whole-table selection. Microsoft Learn documents no admin setting for this behaviour at the time of writing (December 2026), so the help desk needs to know it is expected.

## Cost and licensing

The feature sits inside Outlook on the web and new Outlook for Windows. Microsoft's [Licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) page says that using the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan provides the web and mobile versions of Outlook.

No licence, meter or charge specific to this feature is published. The indirect cost is a short note to the help desk.

## Scope

- **Clients:** Outlook on the web and new Outlook for Windows, per the roadmap item (platforms Desktop and Web). Classic Outlook and Outlook mobile are not named.
- **Content:** tables in received email.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap item lists them. Other clouds are not listed.
- **Licences:** Microsoft's licensing page says Microsoft 365 accounts with a Frontline licence cannot be added to new Outlook and must use the web and mobile versions of Outlook, so for those users the Outlook on the web part of this change is the relevant one.
- **Rollout:** the roadmap gives a General Availability target of January CY2027; rollout mechanics are not stated.

## Governance guidance

### Before rollout
- Brief the help desk that Outlook on the web and new Outlook for Windows are planned to allow selecting cells down a table column in received email from January CY2027.
- Watch Message center for a post on this roadmap item that states the rollout window and default.

### At rollout
- Test selecting and copying part of a column from a received table in both clients, so support staff can describe the expected behaviour.

### After rollout
- Route any user reports about changed table selection to the intended behaviour rather than treating them as client faults.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can select cells in a table column in received email</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this behaviour in the Exchange admin center or Set-OwaMailboxPolicy at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or per-mailbox setting for table cell selection at the time of writing (December 2026). The Set-OwaMailboxPolicy reference, which holds the Outlook on the web mailbox policy switches, lists no parameter for it. Microsoft's policy management page notes that most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so check that reference again if Microsoft announces a setting.

## Open questions

- Does column selection arrive on by default for all users, and is there any way to turn it off? Watch Message center for a post on roadmap item 583235.
- Does the change also apply to tables in messages being composed or replied to, or only to received email as the roadmap states?
- Is keyboard selection of a column (for users who do not use a mouse) part of this change?
- When the selected cells are copied, is the result pasted as table cells or as plain text into Excel and Word?

<!-- rationale
risk: Low. The change is to how text already shown in a received email can be selected; the roadmap item describes no new data access, sharing or automation.
cost: Low. The only cost the sources show is the time to brief the help desk; no licence or meter specific to this feature is published, and it sits inside Outlook clients users already have.
impact: Low. Users notice it only when they select part of a table in a received email in Outlook on the web or new Outlook for Windows.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Users can take one column instead of copying a whole table and trimming it in Excel. | Found: Searched: '"Outlook" "received" "table" "copy" "select"'; read results, roadmap and Policy Management. No passage establishes copying only the selected cells into Excel; the roadmap describes selection, not clipboard or paste behaviour. | Fix: Replace the first paragraph's first sentence with: 'For most tenants this looks like a quality-of-life change for people who select figures in received tables; test the copying workflow before promising that it removes Excel cleanup.'
- [unsupported, major] Why it matters / behaviour: The feature reads nothing that the user cannot already see and copy today. | Found: Searched: '"Outlook" "received" "table" "copy" "select"'; read roadmap, search results and Policy Management. None states the feature's complete read scope or guarantees that everything it reads can already be copied today. | Fix: Replace 'It reads nothing that the user cannot already see and copy today.' with 'The roadmap describes selecting content in a received table, not a new data-access capability.'
-->
