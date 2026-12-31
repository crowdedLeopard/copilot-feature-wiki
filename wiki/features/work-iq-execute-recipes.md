---
title: "Work IQ: agents can execute reusable recipes"
slug: "work-iq-execute-recipes"
roadmapId: 570866
topic: "copilot-studio"
products: ["Work IQ","Microsoft Copilot (Microsoft 365)"]
summary: "Agents will be able to run reusable Work IQ recipes that coordinate supported tools and actions."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. Work IQ API calls elsewhere require Copilot Credits billing."
audiences: ["m365-admin","service-owner","security"]
tags: ["work-iq","recipes","agents","mcp"]
sources:
  - title: "Microsoft 365 Roadmap item 570866"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570866"
    kind: "roadmap"
  - title: "Work IQ API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/api-overview"
    kind: "learn"
  - title: "Grant or revoke API permissions programmatically"
    url: "https://learn.microsoft.com/graph/permissions-grant-via-msgraph"
    kind: "learn"
  - title: "Create oAuth2PermissionGrant"
    url: "https://learn.microsoft.com/graph/api/oauth2permissiongrant-post?view=graph-rest-1.0"
    kind: "learn"
  - title: "Use the retrieve tool in Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/retrieve"
    kind: "learn"
  - title: "Work IQ API enablement for the organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq#enable-work-iq-api-in-your-organization"
    kind: "learn"
  - title: "Admin consent for an app to ask Work IQ (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/azure/foundry/agents/how-to/tools/work-iq#admin-management"
    kind: "learn"
  - title: "Work IQ MCP policy on or off for the tenant (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp#open-policy-settings-in-the-microsoft-365-admin-center"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Work IQ API enablement for the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST /v1.0/servicePrincipals"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq#enable-work-iq-api-in-your-organization"
    note: "The request body sets appId to fdcc1f02-fc51-4226-8753-f668596af7f7."
  - governs: "Admin consent for an app to ask Work IQ"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > App registrations > app > API permissions > Grant admin consent for [your tenant]"
      docs: "https://learn.microsoft.com/azure/foundry/agents/how-to/tools/work-iq#admin-management"
    api:
      kind: "graph"
      call: "POST /v1.0/oauth2PermissionGrants"
      docs: "https://learn.microsoft.com/graph/permissions-grant-via-msgraph"
    note: "The request body sets clientId to the client service principal object ID, consentType to AllPrincipals, resourceId to the Work IQ service principal object ID, and scope to WorkIQAgent.Ask."
  - governs: "Work IQ MCP policy on or off for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp#open-policy-settings-in-the-microsoft-365-admin-center"
    api: null
  - governs: "Control specific to recipes"
    scope: "tenant"
    ui: null
    api: null
confidence: "low"
created: "2026-11-14"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 570866."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after the independent check: cloud scope now follows the roadmap record, recipe applicability claims narrowed, app consent row gains the documented Entra path and Graph grant call, cost rating set to low."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Corrected after the independent check: both Graph calls now give only the method and path, with request-body properties in the notes; the dates in the text now follow the roadmap record (February CY2027 target, January CY2027 preview)."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "85625965eed38c385020dd2f6211d93a"
---

## What's changing

The roadmap entry states that agents will be able to execute reusable Work IQ recipes that coordinate supported tools and actions. That is the full description published.

The roadmap's target date is February CY2027 and its preview date January CY2027; the status is In development. No Microsoft Learn page describing recipes was found at the time of review, so no detail on format, authoring or limits can be confirmed.

Work IQ is otherwise documented as exposing Microsoft 365 work context to agents through MCP and A2A, using delegated authentication.

## Why it matters

Reusable recipes suggest standard multi-step behaviour shared by agents. Owners should expect questions about who can author them, which tools they may call and how actions are approved and audited.

## Risk assessment

**Data exposure**
- General Work IQ API requests run in the context of the signed-in user; Microsoft has not documented the identity model or exact data reach for recipes.

**Security & identity**
- Work IQ uses delegated Entra authentication and does not support application-only access.

**Autonomy & actions**
- Chained actions raise autonomy compared with single calls.

**Change & support**
- Shared recipes mean one change affects many agents.

## Cost and licensing

Not yet published. Learn notes that the public-preview Work IQ retrieve tool requires Copilot Credits billing and a spending policy that includes Work IQ API; whether recipes follow the same model is unknown.

## Scope

Agents using Work IQ. The roadmap lists Worldwide (Standard Multi-Tenant), Web, and General Availability and Preview release phases.

## Governance guidance

### Before rollout
- Inventory agents already using Work IQ.
- Agree an approval route for recipe authoring.

### At rollout
- Limit recipe availability to a pilot.
- Require human approval for write actions where supported.

### After rollout
- Confirm, before expanding a pilot, which recipe execution records Microsoft exposes and how administrators can review them.
- Retire unused recipes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Work IQ API enablement for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets appId to fdcc1f02-fc51-4226-8753-f668596af7f7.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/servicePrincipals</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq#enable-work-iq-api-in-your-organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin consent for an app to ask Work IQ</strong><br><small>App</small><br><small class="controls__note">The request body sets clientId to the client service principal object ID, consentType to AllPrincipals, resourceId to the Work IQ service principal object ID, and scope to WorkIQAgent.Ask.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › App registrations › app › API permissions › Grant admin consent for [your tenant] <a href="https://learn.microsoft.com/azure/foundry/agents/how-to/tools/work-iq#admin-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/oauth2PermissionGrants</code> <a href="https://learn.microsoft.com/graph/permissions-grant-via-msgraph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Work IQ MCP policy on or off for the tenant</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp#open-policy-settings-in-the-microsoft-365-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Control specific to recipes</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These are general Work IQ controls. Microsoft has not confirmed how they apply to recipes. The Work IQ MCP policy documentation says mutation operations aren't allowed by default for safety, and that administrators can enable supported mutation scenarios through tenant policy; do not assume either default for recipes.

Revoke an app's admin consent in the UI with API permissions > WorkIQAgent.Ask > Revoke admin consent; existing tokens stay valid until they expire. In Microsoft Graph, revoke with DELETE /v1.0/oauth2PermissionGrants/{grant-id}, which revokes all grants in that grant object.

Work IQ API usage has Copilot Credits spending controls (see [spending policies](https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-copilot-credits-setup) for background). Microsoft has not published how recipe usage is charged or which spending policies cover it. Nothing recipe-specific is documented yet.

## Open questions

- How recipes are authored, shared and versioned.
- Which tools and actions are supported.
- How usage is metered and audited.

<!-- rationale
risk: Medium. Recipes chain tools and actions, so agents can take multi-step actions; the available controls are not yet published.
cost: Low. Planning and review take administrator time; recipe licensing and metering are not yet published.
impact: Low. Affects developers and admins building or approving agents that use Work IQ.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support / behaviour: Changing a shared recipe affects many agents. | Found: Searched: "Work IQ" "recipes" "shared" updates versioning; "Work IQ" "recipe" table entity reference API authoring version update. Read the roadmap, Work IQ overview, API overview and Foundry guide; none explains recipe-update propagation to consuming agents. | Fix: Replace 'Shared recipes mean one change affects many agents.' with 'Confirm how recipe updates affect agents that reuse them.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: mutation default / default: The Work IQ MCP policy page says mutation operations are not allowed by default. | Found: By default, mutation operations aren't allowed for safety. | Fix: After the sentence about mutation policy, add: 'The prerelease Copilot Studio Work IQ page instead says write operations are on by default, subject to permissions and policies (https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq#work-iq-key-features).' Retain the warning not to assume a recipe default. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist tells readers to require human approval for write actions, but no controls row represents runtime human approval. | Found: Require human approval for write actions where supported. | The table lists API enablement, app admin consent, MCP tenant policy and an undocumented recipe-specific control, but no runtime human-approval control. | Fix: Replace 'Require human approval for write actions where supported.' with 'Confirm whether recipe write actions support human approval before expanding the pilot.'
-->
