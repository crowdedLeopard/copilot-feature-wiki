---
title: "Planner: refreshed interface and Goals in basic plans for GCC tenants"
slug: "planner-refreshed-experience-and-new-capabilities-gcc"
roadmapId: 568791
topic: "modern-work"
products: ["Planner"]
summary: "Planner for the web and in Teams in US Government GCC tenants gets a redesigned interface and navigation, plus Goals in basic plans. The item is Launched and lists no admin step: brief users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop","Mac","Teams and Surface Devices","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Office 365 Government service description lists Microsoft Planner in Office 365 Government G1, G3, G5 and F3. The licence Goals needs in GCC is not yet published; the commercial Planner service description lists Goals for Planner Plan 1, Plan 3 and Microsoft 365 Copilot."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["planner","teams","user-experience","adoption","licensing","gcc"]
sources:
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Office 365 Government"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 568791"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568791"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 568792"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568792"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 573274"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573274"
    kind: "roadmap"
  - title: "Whether the Planner app is available in Teams for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["planner-refreshed-experience-and-new-capabilities-gcc-high","planner-refreshed-experience-and-new-capabilities"]
controls:
  - governs: "Whether Planner is turned on for the whole organisation (basic plans in Planner for the web and in Teams)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. Turns Planner off entirely; it does not keep the previous interface or switch off Goals alone."
  - governs: "Whether the Planner app is available in Teams for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Coarse alternative: removes Planner from Teams rather than governing the refreshed interface."
  - governs: "Keeping the previous Planner interface or deferring the refresh"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-28T22:58:08"
changes:
  - date: "2026-12-08"
    note: "New briefing on the refreshed Planner interface and Goals in basic plans for US Government GCC tenants, Launched with a September CY2026 target."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d29fbaed2664ef0eceace69ae23612b4"
---

## What's changing

Microsoft is updating Microsoft Planner with a cleaner, more modern interface, improved navigation, responsive layouts and a more consistent experience across Planner in Teams and Planner for the web, and the roadmap item states that the update also introduces Goals in basic plans. This roadmap item, 568791, is the US Government GCC entry. Microsoft Learn does not describe this release for GCC tenants, so what follows about its behaviour is the roadmap's description.

Microsoft's [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page already describes Planner as having "a refreshed design" and lists goals among the capabilities plans can grow into; it does not name a cloud. The same page says basic plans are now unified plans, and that in a unified plan the capabilities available to each user depend on their assigned licence. Microsoft has not stated whether the refreshed interface replaces the current one automatically or whether users can switch between them.

The item's status is Launched, with a target of September CY2026, in the General Availability phase, for Desktop, Mac, Teams and Surface Devices, and Web. Microsoft lists the same feature under two other roadmap ids: 568792 (GCC High), also Launched with a September CY2026 target and the same platforms, and 573274 (DoD), Rolling out with a November CY2026 target and listing Web only.

## Why it matters

This is mainly a change people see. Planner users who know the current layout will look for their plans, views and My Tasks in new places, and the service desk takes those calls. Microsoft has not stated what happens on arrival, but no source says existing plans, tasks or permissions change; with the item already Launched, users may be meeting the new layout now.

Goals is the part to check before users ask about it. In commercial clouds Microsoft's Planner service description lists Goals as "No" for Planner included in Microsoft 365 and "Yes" for Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot. Microsoft has not published which licence Goals in basic plans needs in GCC, so expect questions from users who see Goals in a shared plan but cannot use it, and confirm the licence position before promising it to anyone.

## Risk assessment

**Data exposure**
- No change described: the roadmap names interface, navigation and layout changes and Goals inside existing plans. Microsoft's Office 365 Government page lists Microsoft Planner plans among the customer content stored at rest in datacenters in the United States.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- No change: nothing in the roadmap description acts on a user's behalf.

**Change & support**
- Users must relearn navigation in Planner for the web and Planner in Teams, which raises "where has it gone" calls for the service desk.
- Microsoft Learn documents no setting to keep the previous interface or defer the refresh at the time of writing (December 2026). The documented tenant controls (Set-PlannerConfiguration -IsPlannerAllowed and blocking the Planner app in Teams) remove Planner, not the refresh.
- Goals may appear in a plan for some members and not others, because the capabilities in a unified plan depend on each user's licence.

## Cost and licensing

- **Licence:** Microsoft's [Office 365 Government](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government) service description lists Microsoft Planner in Office 365 Government G1, G3, G5 and F3.
- **Goals:** Microsoft's [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description), which defines its Microsoft 365 column for Commercial and Academic audiences, lists Goals as "No" for Planner included in Microsoft 365 and "Yes" for Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot. The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page names Goals among the capabilities included with Microsoft Copilot, and Microsoft's [Copilot licence options](https://learn.microsoft.com/copilot/plan/copilot-license-options) page says Microsoft Copilot is available as an add-on in GCC. Which licence Goals in basic plans needs in GCC is not yet published.
- **Meter:** Microsoft documents no meter for this refresh.
- **Indirect cost:** admin and service desk time to update internal guides and screenshots and to answer navigation and Goals questions.

## Scope

- **Clouds:** GCC, as the roadmap record lists it. GCC High and DoD are covered by roadmap items 568792 and 573274.
- **Platforms:** Desktop, Mac, Teams and Surface Devices, and Web, as the record lists them.
- **Users:** people who use Planner for the web or Planner in Teams in the tenant; Goals availability per user depends on licence, which is not yet published for GCC.
- **Roles:** turning Planner off with PowerShell is documented for a global admin.

## Governance guidance

### Before rollout
- Tell Planner users in the GCC tenant that Planner for the web and Planner in Teams have a new interface, navigation and responsive layouts.
- Brief the service desk on the new navigation and on Goals, so that questions are answered at first contact.
- Confirm with your Microsoft account team which GCC licences include Goals before announcing Goals to users.

### At rollout
- Update internal how-to guides and screenshots for Planner once the new interface appears in the tenant.
- Check in the Teams admin center that the Planner app's allow or block state under Manage apps matches your organisation's intent.
- Watch Message center for a post on this item that confirms the rollout and how Goals is licensed in GCC.

### After rollout
- Compare Planner for the web and Planner in Teams in the tenant to assess the more consistent experience described in the roadmap.
- Collect recurring service desk questions about the new navigation and Goals and add the answers to your Planner guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Planner is turned on for the whole organisation (basic plans in Planner for the web and in Teams)</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Turns Planner off entirely; it does not keep the previous interface or switch off Goals alone.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Coarse alternative: removes Planner from Teams rather than governing the refreshed interface.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Keeping the previous Planner interface or deferring the refresh</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting to keep the previous Planner interface, defer the refresh or pilot it with a group at the time of writing (December 2026). The two rows above it turn Planner off rather than govern the refresh.
- Turning Planner off with Set-PlannerConfiguration is documented for a global admin and applies to basic plans in the Planner app in Teams and on the web ([Turn off Planner for your organization](https://learn.microsoft.com/planner/disable-planner)).
- Microsoft states that settings and policies configured for Planner for the web also apply to Planner in Teams. To allow or block Planner in Teams for specific users, Microsoft points to a custom app permission policy ([Manage the Planner app in Teams](https://learn.microsoft.com/microsoftteams/manage-planner-app)).

## Open questions

- Which GCC licences include Goals in basic plans, given that the commercial Planner service description lists Goals only for Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot? Watch the Planner service description and Message center.
- Does the refreshed interface replace the current one automatically in GCC tenants, or is there a period when users can switch between them? Watch Message center.
- Will Microsoft document a setting to defer the refresh or roll it out to a pilot group? Watch the Planner for admins page on Microsoft Learn.

<!-- rationale
risk: Low. The roadmap describes interface, navigation and layout changes and Goals inside existing plans, with no new sharing, sign-in or automated actions.
cost: Low. Planner is listed in Office 365 Government G1, G3, G5 and F3; the known cost is admin and service desk time. Which licence Goals needs in GCC is not yet published.
impact: Medium. People who use Planner for the web and Planner in Teams in the GCC tenant see a new interface and navigation; administrators have nothing new to configure.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Why it matters; Risk assessment; rationale: risk / record: The roadmap states that this update introduces Goals in basic plans. | Found: This update also introduces Goals in basic plans. | Fix: After the roadmap description, add: "Microsoft's downgrade documentation still says Goals are only available in premium plans, whereas this roadmap item introduces Goals in basic plans and the current admin documentation describes licence-dependent capabilities in unified plans." Cite https://learn.microsoft.com/planner/plan-downgrade and add it to sources. That page states: "Features such as Timelines, Custom fields, and Goals are only available in premium plans."
-->
