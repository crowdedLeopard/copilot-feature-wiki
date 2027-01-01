---
title: "Planner: refreshed interface and navigation for DoD tenants on the web"
slug: "planner-refreshed-experience-and-new-capabilities"
roadmapId: 573274
topic: "modern-work"
products: ["Planner"]
summary: "Planner for the web in US Government DoD tenants is getting a redesigned interface, navigation and responsive layouts. The roadmap lists no admin step; plan user communication and brief the service desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["DoD"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Office 365 Government service description lists Microsoft Planner in Office 365 Government G1, G3, G5 and F3. No licence, price or meter specific to this refresh is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["planner","teams","user-experience","adoption","dod"]
sources:
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Office 365 Government"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government"
    kind: "learn"
  - title: "Learn about Planner subscriptions"
    url: "https://learn.microsoft.com/planner/licensing"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Prerequisites for making Planner changes in Windows PowerShell"
    url: "https://learn.microsoft.com/planner/prerequisites-for-powershell"
    kind: "learn"
  - title: "Frequently asked questions for admins about Microsoft Planner"
    url: "https://learn.microsoft.com/planner/faq-for-planner-admins"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 573274"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573274"
    kind: "roadmap"
  - title: "Whether the Planner app is available in Teams for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["planner-my-tasks-redesign","planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do"]
controls:
  - governs: "Whether Planner is turned on for the whole organisation (basic plans in Planner for the web and in Teams)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin required. Turns Planner off entirely; it does not keep the previous interface. Per-user licence removal only hides the Planner tile."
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
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-11T00:51:09"
changes:
  - date: "2026-12-04"
    note: "New briefing on the refreshed Planner interface for US Government DoD tenants on the web, rolling out with a November CY2026 target."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8304e6f87b6dfe4cb9611ed9587bc811"
---

## What's changing

Microsoft plans to update Microsoft Planner with a cleaner, more modern interface, improved navigation, responsive layouts and a more consistent experience across Planner in Teams and Planner for the web. This roadmap item, 573274, is the US Government DoD entry and lists the Web platform. Microsoft Learn does not describe this release for DoD tenants, so what follows about its behaviour is the roadmap's description.

The description names interface and navigation changes only. It does not list the "new capabilities" in the item's title, and Microsoft has not stated whether the refreshed interface replaces the current one automatically or whether users can switch between them. Microsoft's [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page already describes Planner as having "a refreshed design"; that page does not name a cloud.

The item's status is Rolling out, with a target of November CY2026, in the General Availability phase. Microsoft lists the same feature under two other roadmap ids: 568791 (GCC) and 568792 (GCC High), both Launched with a September CY2026 target and listing Desktop, Mac, Teams and Surface Devices, and Web. This DoD item lists Web only.

## Why it matters

This is a change people see rather than one administrators configure. The roadmap names no admin step, no new data access and no new permission, so the work is communication: Planner users who know the current layout will look for their plans, views and My Tasks in new places, and the service desk takes those calls. Microsoft has not stated what happens on arrival, but no source says existing plans, tasks or permissions change.

The description promises a consistent experience across Planner in Teams and Planner for the web, yet this DoD item lists only the Web platform, where the GCC and GCC High items also listed desktop and Teams device platforms. Until Microsoft says otherwise, plan guidance on the assumption that DoD users may meet the new layout on the web first, and confirm through Message center what the Teams clients receive.

## Risk assessment

**Data exposure**
- No change described: the roadmap names interface, navigation and layout changes only. Microsoft's Office 365 Government page lists Microsoft Planner plans among the customer content stored at rest in datacenters in the United States.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- No change: nothing in the roadmap description acts on a user's behalf.

**Change & support**
- Users must relearn navigation in Planner for the web, which raises "where has it gone" calls for the service desk.
- Microsoft Learn documents no setting to keep the previous interface or defer the refresh at the time of writing (December 2026). The documented tenant controls (Set-PlannerConfiguration -IsPlannerAllowed and blocking the Planner app in Teams) remove Planner, not the refresh.

## Cost and licensing

- **Licence:** Microsoft's [Office 365 Government](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government) service description lists Microsoft Planner in Office 365 Government G1, G3, G5 and F3. Microsoft's [Planner subscriptions](https://learn.microsoft.com/planner/licensing) page states that Planner in Teams requires a subscription that includes Microsoft Teams.
- **Meter:** none is documented for this refresh.
- **Indirect cost:** admin and service desk time to update internal guides and screenshots and to answer navigation questions.
- **Not yet published:** any licence, price or meter specific to this refresh, and which "new capabilities" in the item's title reach DoD tenants.

## Scope

- **Clouds:** DoD, as the roadmap record lists it. GCC and GCC High are covered by roadmap items 568791 and 568792.
- **Platforms:** Web, as the record lists it.
- **Users:** people who use Planner for the web in the tenant. Planner in Teams requires a subscription that includes Microsoft Teams.
- **Roles:** running the Planner Tenant Admin PowerShell commands requires a global admin.
- **Prerequisites and rollout mechanics:** Not yet published.

## Governance guidance

### Before rollout
- Tell Planner users in the DoD tenant that Planner for the web is getting a new interface, navigation and responsive layouts.
- Brief the service desk on the change so that navigation questions are answered at first contact.
- Check with Get-PlannerConfiguration that IsPlannerAllowed is set as your organisation intends before users report a changed Planner.

### At rollout
- Watch Message center for a post on this item that confirms the rollout window and whether Planner in Teams is included for DoD.
- Update internal how-to guides and screenshots for Planner once the new interface appears in the tenant.
- Check in the Teams admin center that the Planner app's allow or block state under Manage apps matches your organisation's intent.

### After rollout
- Compare Planner for the web and Planner in Teams in the tenant to see whether both show the same layout, as the roadmap description promises.
- Collect recurring service desk questions about the new navigation and add the answers to your Planner guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Planner is turned on for the whole organisation (basic plans in Planner for the web and in Teams)</strong><br><small>Tenant</small><br><small class="controls__note">Global admin required. Turns Planner off entirely; it does not keep the previous interface. Per-user licence removal only hides the Planner tile.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Coarse alternative: removes Planner from Teams rather than governing the refreshed interface.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Keeping the previous Planner interface or deferring the refresh</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting to keep the previous Planner interface, defer the refresh or pilot it with a group at the time of writing (December 2026). The two rows above it turn Planner off rather than govern the refresh.
- Running the Planner Tenant Admin PowerShell commands requires a global admin, after downloading and importing the Planner Tenant Admin PowerShell module described on Microsoft's [prerequisites page](https://learn.microsoft.com/planner/prerequisites-for-powershell).
- Microsoft states that settings and policies configured for Planner for the web also apply to Planner in Teams. To allow or block Planner in Teams for specific users, Microsoft points to a custom app permission policy ([Manage the Planner app in Teams](https://learn.microsoft.com/microsoftteams/manage-planner-app)).
- Removing a user's Planner licence only stops them reaching Planner from the Planner tile; Microsoft's admin FAQ states that unlicensed users can still create and modify plans at planner.cloud.microsoft.

## Open questions

- Does the refreshed interface replace the current one automatically in DoD tenants, or is there a period when users can switch between them? Watch Message center.
- Does the DoD rollout include Planner in the Teams desktop client, given that this item lists only Web while items 568791 and 568792 also list Desktop, Mac, and Teams and Surface Devices?
- Which "new capabilities" in the item's title arrive in DoD tenants with the refresh, and does any of them need a licence beyond the Office 365 Government plans?
- Will Microsoft document a setting to defer the refresh or roll it out to a pilot group? Watch the Planner for admins page on Microsoft Learn.

<!-- rationale
risk: Low. The roadmap describes interface, navigation and layout changes only, with no new data access, sharing or automated actions.
cost: Low. Planner is listed in the Office 365 Government G1, G3, G5 and F3 plans; the cost the sources show is admin and service desk time to explain the new layout. No price specific to the refresh is published.
impact: Medium. People who use Planner for the web in the DoD tenant notice a new interface and navigation; administrators have nothing new to configure.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope; Open questions / record: Roadmap item 568791 is the GCC entry for the same titled feature. | Found: "id": 568791; "title": "Planner: Refreshed experience and new capabilities"; "clouds": ["GCC"] | Fix: Add the source 'Microsoft 365 Roadmap item 568791' with URL https://www.microsoft.com/microsoft-365/roadmap?id=568791.
- [supported, minor] What's changing; Scope; Open questions / record: Roadmap item 568792 is the GCC High entry for the same titled feature. | Found: "id": 568792; "title": "Planner: Refreshed experience and new capabilities"; "clouds": ["GCC High"] | Fix: Add the source 'Microsoft 365 Roadmap item 568792' with URL https://www.microsoft.com/microsoft-365/roadmap?id=568792.
-->
