---
title: "Planner: plans created from Teams meetings expire after 180 days without task activity"
slug: "planner-expiration-of-plans-from-meetings-due-to-inactivity"
roadmapId: 571392
topic: "modern-work"
products: ["Planner"]
summary: "Planner automatically deletes plans created from Teams meeting notes or Loop after 180 days with no task activity; the tasks stay in Loop and the notes. No admin setting is documented, so tell users and brief the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Planner set-up page says people with a Microsoft 365 license can use the Planner app. The roadmap item and the Planner pages name no separate licence or charge for this expiry."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["planner","teams","microsoft-loop","lifecycle","stale-content","auditing"]
sources:
  - title: "Planner: Expiration of plans from meetings due to inactivity"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571392"
    kind: "roadmap"
  - title: "Restore a deleted plan in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/restore-deleted-plan"
    kind: "learn"
  - title: "Security, privacy, and compliance in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/planner-security-privacy-compliance"
    kind: "learn"
  - title: "Understand how disabling Loop affects Planner"
    url: "https://learn.microsoft.com/planner/understand-how-disabling-loop-affects-planner"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Get Planner set up for your organization"
    url: "https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization"
    kind: "learn"
  - title: "Searching the audit log for Planner plan deletions (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching the audit log for Planner plan deletions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["microsoft-teams-connect-teams-meeting-to-existing-planner-plans","auditing","microsoft-purview-compliance-portal-data-lifecycle-management-apply-a-retention-policy-to","ediscovery"]
controls:
  - governs: "Whether meeting-created plans expire after 180 days without task activity, and the length of that period"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting or Planner PowerShell parameter for this expiry at the time of writing (December 2026)."
  - governs: "Searching the audit log for Planner plan deletions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations PlanDeleted"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "PlanDeleted records a plan deleted by a user or an app. Microsoft has not said whether expiries are logged under it."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-19T21:32:07"
changes:
  - date: "2026-12-04"
    note: "New briefing: Planner deletes meeting-created plans after 180 days without task activity; no admin setting is documented, and restoration is by support request within 30 days."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "92b1856810022596c7e16f21c7648475"
---

## What's changing

Planner now deletes plans that were created from Teams meetings, through meeting notes or Loop, once they have gone 180 days with no task activity. The roadmap item says only the Planner plan is removed: the tasks in Loop and in the meeting notes stay intact. Microsoft Learn does not describe this expiry yet, so what follows about its behaviour is the roadmap's description.

The roadmap item says the feature "automatically expires and deletes" these plans, so it applies without an administrator switching anything on. Microsoft has not said what counts as task activity, whether plan members are warned before a plan expires, or whether the 180-day period can be changed.

Planner's documentation already treats a meeting as a kind of plan container: plans "can be inside other types of containers, like a Meeting or a Channel", and use that container's membership. Teams collaborative meeting notes are built on Loop, and the tasks assigned in them sync to Planner.

The roadmap item lists the feature as Launched, in General Availability, with a target of October CY2026, for the Worldwide (Standard Multi-Tenant) cloud on desktop and web.

## Why it matters

This is a deletion that runs on a timer, and Microsoft documents no admin setting for it. Most expired plans will be clutter nobody misses, which is the point of the change. The exposure is the plan someone still needs: the action plan of a meeting series that goes quiet for six months and then disappears from Planner. By the roadmap's account the tasks survive in the meeting notes and Loop component, but people looking for the plan in Planner will not find it.

If nobody acts, expiries simply happen. The recovery route Microsoft documents is a Microsoft Support request that a Microsoft 365 admin opens within 30 days of the deletion, and Planner's compliance page says retention policy isn't currently supported and eDiscovery covers basic plans contained by groups. Preparation is therefore communication and a service desk script rather than configuration.

## Risk assessment

**Data exposure**
- No new exposure: the change removes plans and shares nothing. The roadmap says the tasks in Loop and meeting notes stay where they are.

**Security & identity**
- No change described. Plans in a meeting container use the membership the meeting defines, per Planner's security page, and the roadmap describes no change to that.

**Autonomy & actions**
- Planner deletes meeting-created plans itself after 180 days without task activity. Microsoft Learn documents no setting that turns this off or changes the period at the time of writing (December 2026); see the first row of the controls table.
- Recovery goes through Microsoft Support. The restore page lists meeting plans among the plan types eligible for restoration, says a plan can't be restored more than 30 days after it was deleted, and says a request within that window doesn't guarantee restoration.

**Change & support**
- Expect "my plan has disappeared" tickets from people returning to a meeting series after a long gap. Planner's security page says retention policy isn't currently supported and that eDiscovery doesn't currently support non-group plans, so neither is documented as a way to keep a meeting plan.
- Planner's security page says Purview audit logs are supported across plan types and containers, and the audit log's PlanDeleted operation records a plan deleted "by a user or an app". Microsoft has not said whether expiries are recorded under it.

## Cost and licensing

- **Licence:** Microsoft's [Planner set-up page](https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization) says people with a Microsoft 365 license can use the Planner app. The roadmap item and the Planner pages name no separate licence, meter or charge for this expiry.
- **Indirect costs:** admin time to brief users and the service desk, and time spent gathering the plan ID, tenant ID and approximate deletion date for any [restore request](https://learn.microsoft.com/planner/restore-deleted-plan).
- **Compliance tooling:** Planner's [security page](https://learn.microsoft.com/planner/planner-security-privacy-compliance) says Purview integration depends on an appropriate Purview licence (like E5); that bears on investigating deletions, not on the expiry itself.

## Scope

- **Plans affected:** plans created from Teams meetings via Meeting Notes or Loop that have had no task activity for 180 days, per the roadmap item. Whether plans connected to a meeting after creation are included is not stated.
- **Not affected, per the roadmap:** the tasks in Loop and in the meeting notes.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only; GCC, GCC High and DoD are not listed on it.
- **Platforms:** Desktop and Web, per the roadmap item.
- **Roles:** Planner's security page says there are no special administrative roles for Planner. The restore page says you must be a Microsoft 365 admin to open a restore request.
- **Status:** Launched, General Availability, target October CY2026.

## Governance guidance

### Before rollout
- Tell meeting organisers that plans created from Teams meeting notes or Loop are deleted after 180 days with no task activity, and that the tasks remain in the meeting notes and Loop component.
- Ask your records or legal team whether any meeting plans must be kept, noting that Planner's security page says retention policy isn't currently supported and eDiscovery doesn't currently support non-group plans.
- Steer work that must outlast long quiet periods into a basic plan in a Microsoft 365 group: the roadmap describes the expiry only for meeting-created plans, and group plans are the type Purview eDiscovery supports.

### At rollout
- Give the service desk a script for a missing meeting plan: point the user to the tasks in the meeting notes or Loop component first.
- Route any plan that must come back to a Microsoft 365 admin, who opens a request under Help & support in the Microsoft 365 admin center within 30 days of the deletion, with the plan ID and tenant ID.

### After rollout
- Search the audit log (Microsoft Purview portal > Audit > Search) for the PlanDeleted operation when investigating a missing plan, bearing in mind that Microsoft has not said whether expiries are recorded under it.
- Watch the roadmap item and Planner's admin pages on Microsoft Learn for an expiry setting or a warning to plan members.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meeting-created plans expire after 180 days without task activity, and the length of that period</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting or Planner PowerShell parameter for this expiry at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching the audit log for Planner plan deletions</strong><br><small>Tenant</small><br><small class="controls__note">PlanDeleted records a plan deleted by a user or an app. Microsoft has not said whether expiries are logged under it.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations PlanDeleted</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No row changes the expiry itself. Microsoft Learn documents no Planner setting, in an admin centre or in the Planner tenant admin PowerShell (`Set-PlannerConfiguration`), that turns it off or changes the 180 days at the time of writing (December 2026).

The audit row is for investigation after the fact. Restoring an expired plan is not self-service: a Microsoft 365 admin opens a request under **Help & support** in the Microsoft 365 admin center, giving the plan ID and tenant ID, within 30 days of the deletion, and Microsoft Support confirms eligibility. A successful restoration also restores the buckets and tasks deleted with the plan, per the [restore page](https://learn.microsoft.com/planner/restore-deleted-plan).

## Open questions

- What counts as task activity for the 180-day clock: task edits in Planner only, or also comments, views and edits in the Loop component? Watch the roadmap item and Planner's Learn pages.
- Will administrators get a tenant setting to turn the expiry off or change the 180-day period, and will plan members be warned before a plan is deleted?
- Does the expiry also apply to existing plans that were connected to a meeting rather than created from it?
- Are expiries recorded in the audit log as PlanDeleted, and under which user or app?
- Are tasks created directly in a meeting plan in Planner, with their comments and attachments, kept anywhere after the plan expires?

<!-- rationale
risk: Medium. Planner deletes meeting-created plans on its own after 180 days without task activity, no admin setting for it is documented, and the documented recovery route is a Microsoft Support request within 30 days. The tasks stay in Loop and meeting notes.
cost: Low. The expiry is part of Planner, which Microsoft's Planner set-up page says people with a Microsoft 365 licence can use; the cost the sources show is admin time on communication and restore requests.
impact: Medium. Noticed by people who rely on plans created from Teams meetings and return to one after 180 days without task activity; the tasks remain in the meeting notes and Loop component.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The Planner set-up page says people with a Microsoft 365 license can use the Planner app. | Found: Planner: People with a Microsoft 365 license can use the Planner app. | Fix: Replace the general licensing sentence with 'People with a qualifying Microsoft 365 licence can use Planner; Microsoft's broader admin guidance notes that some subscriptions do not include Planner.' Cite https://learn.microsoft.com/planner/planner-for-admins, which says 'Users with a qualifying Microsoft 365 license' and 'If your current subscription doesn't include Planner'. Retain the included model and the narrower absence of expiry-specific licensing. | Source: https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist directs administrators to use the support-restoration route, but no controls-table row covers it. | Found: Route any plan that must come back to a Microsoft 365 admin, who opens a request under Help & support ...; controls rows: Whether meeting-created plans expire ...; Searching the audit log for Planner plan deletions. | Fix: Remove the At rollout checklist bullet beginning 'Route any plan that must come back': its Help & support restoration step has no controls-table row. Retain the already documented restoration procedure in Governance controls notes; do not add a row.
-->
