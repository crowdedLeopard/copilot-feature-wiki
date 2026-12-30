---
title: "Microsoft Teams: search inside the SharePoint app (Viva Connections) is scoped to SharePoint"
slug: "microsoft-teams-scoped-search-for-sharepoint-app-in-teams-viva-connections"
roadmapId: 562015
topic: "modern-work"
products: ["Microsoft Teams","SharePoint"]
summary: "On Teams mobile, searching from inside the SharePoint app (formerly Viva Connections) now returns SharePoint results and opens SharePoint search on Enter. On by default; no admin action is required, but tell users and the helpdesk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says an Enterprise (E), Frontline (F) or Academic (A) licence type is needed to create a SharePoint app in Teams (Viva Connections) experience. No licence or charge specific to scoped search is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["viva-connections","sharepoint","teams","home-sites","mobile","app-management","oversharing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 562015"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562015"
    kind: "roadmap"
  - title: "MC1332816: (Updated) Scoped SharePoint search in Teams (SharePoint app, also called Viva Connections)"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1332816"
    kind: "message-center"
  - title: "Overview of the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview"
    kind: "learn"
  - title: "Set up Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    kind: "learn"
  - title: "What's new for SharePoint home sites"
    url: "https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Whether the SharePoint app (Viva Connections) is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the SharePoint app (Viva Connections) is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["sharepoint-viva-connections-multi-home-site-management-moving-to-sharepoint-admin-center","oversharing","app-management","sharepoint-copilot-search-in-sharepoint-and-onedrive","microsoft-teams-ask-copilot-from-search-on-mobile"]
controls:
  - governs: "Tenant or user switch for scoped search inside the SharePoint app"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1332816 says the feature is enabled by default and needs no admin configuration; no switch for it is documented."
  - governs: "Whether the SharePoint app (Viva Connections) is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Noone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Makes the whole app unavailable, not only its search; the PowerShell call assigns availability to Noone rather than asserting a blocked state. Teams Administrator role."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-29T23:02:39"
changes:
  - date: "2026-12-06"
    note: "New briefing: scoped SharePoint search inside the SharePoint app on Teams mobile, on by default per MC1332816, with the app-level allow or block control."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the PowerShell call to make the app unavailable (-AppAssignmentType Noone), removed an unsupported autonomy statement, the search-exclusion open question and a checklist clause, and reworded the cost rationale."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Removed the claim that blocking the whole app is the only lever over this search, and reworded the controls note to say the app-level control affects more than search."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "b721b8492aac700f45ec3834653d8871"
---

## What's changing

When a user selects the Teams search icon while they are inside the SharePoint app in Teams (the app formerly called Viva Connections), the results are scoped to SharePoint global search instead of general Teams search. The roadmap item lists the change for Teams on Android and iOS.

Microsoft's notice MC1332816 describes the behaviour: SharePoint search suggestions appear directly in Teams, pressing Enter opens the SharePoint search results page in SharePoint, existing SharePoint permissions and search security trimming are respected, and no changes are required to existing admin configurations or policies. The notice states that the feature is enabled by default. Microsoft Learn does not describe this search behaviour yet, so what follows about how it works is the roadmap's and the notice's description.

The roadmap item is **Rolling out**, General Availability, with a target of June CY2026, for Worldwide, GCC, GCC High and DoD. MC1332816 (last updated 22 September 2026) gives the rollout windows: Worldwide from end of June 2026, completing by mid-July 2026; GCC and GCC High from end of June 2026, completing by mid-August 2026; DoD from end of June 2026, completing by end of October 2026. The notice sets no act-by date.

## Why it matters

This is a change to default behaviour that reaches users without anyone choosing it. A user who taps search inside the intranet app on their phone now gets SharePoint results and, on Enter, is taken out to the SharePoint search page in SharePoint. Expect some helpdesk questions from users who expect that search box to behave like the rest of Teams search, and update any mobile how-to guides that describe it.

Because results come from SharePoint search with security trimming, the feature exposes nothing a user could not already find in SharePoint. What changes is how easy it is to find: a phone-friendly search box inside the intranet app makes overshared sites and libraries quicker to stumble on. If your organisation has known oversharing, this is a reason to keep working through it (see /concepts/oversharing/), not a new exposure in itself.

## Risk assessment

**Data exposure**
- Results come from SharePoint global search, and MC1332816 says existing SharePoint permissions and search security trimming are respected. Content that is overshared in SharePoint today becomes easier to find from Teams mobile; the fix is the site's permissions, not a setting on this feature.

**Security & identity**
- No change described: the notice says no changes are required to existing admin configurations or policies, and results follow the signed-in user's SharePoint permissions.

**Autonomy & actions**
- No change: the feature runs a search the user types and opens SharePoint search on Enter.

**Change & support**
- Microsoft Learn documents no switch for the scoped search itself at the time of writing (December 2026). Plan to explain the new behaviour rather than to turn it off.
- Users may know the app by your custom name: Learn says existing configurations, including customised app names and logos, keep working, while non-customised experiences are rebranded from Viva Connections to SharePoint. Helpdesk scripts should name the app as your users see it.

## Cost and licensing

**Licence.** The *Set up Viva Connections* page on Microsoft Learn lists an Enterprise (E), Frontline (F) or Academic (A) licence type as a prerequisite to create a Viva Connections experience, and says users with a Microsoft 365 E, F or A subscription are limited to creating and using one experience. Using two or more experiences (up to 50) requires every user in the tenant to have a Microsoft Viva Suite or Viva Communications and Communities licence. Scoped search sits inside the app, so it comes with whichever of these the tenant already uses.

**Meter.** No meter or charge for this feature is published.

**Indirect costs.** Helpdesk briefing and updates to mobile training material. A licence or charge specific to scoped search is not yet published.

## Scope

- **Who:** users of the SharePoint app in Teams (Viva Connections). MC1332816 says users of the app across all clouds are affected.
- **Platforms:** Android and iOS, as the roadmap item lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap item.
- **Prerequisites:** a SharePoint app in Teams experience must exist; Learn lists the SharePoint Administrator role to manage home sites and Viva Connections experiences.
- **Roles for the controls:** the Teams admin center needs the Teams Administrator role, per the Teams app management page.
- **Rollout:** completion targets in MC1332816 run from mid-July 2026 (Worldwide) to end of October 2026 (DoD).

## Governance guidance

### Before rollout
- Confirm in the Teams admin center (Teams apps > Manage apps) whether the SharePoint app is allowed and for whom, so you know which users get the new search behaviour.
- Brief the helpdesk that search from inside the SharePoint app on Teams mobile now returns SharePoint results and that Enter opens SharePoint search, using the app name your users see.
- Update internal mobile guides that tell users to search Teams chats or people from inside the intranet app.

### At rollout
- Test on an Android and an iOS device with a standard user account that search inside the SharePoint app returns only SharePoint content the user can already open.
- Check that sites known to be overshared do not surface for test users.

### After rollout
- Track helpdesk tickets mentioning intranet or SharePoint app search for the first weeks after the change reaches your cloud.
- Watch Message center for updates to MC1332816 and for any admin setting Microsoft adds for this search behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or user switch for scoped search inside the SharePoint app</strong><br><small>Tenant</small><br><small class="controls__note">MC1332816 says the feature is enabled by default and needs no admin configuration; no switch for it is documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the SharePoint app (Viva Connections) is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Makes the whole app unavailable, not only its search; the PowerShell call assigns availability to Noone rather than asserting a blocked state. Teams Administrator role.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Noone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the scoped search itself at the time of writing (December 2026). The app-level control affects more than search: blocking the SharePoint app in the Teams admin center removes the whole intranet app for users, not just the search behaviour, so treat it as a last resort. Managing apps in the Teams admin center needs the Teams Administrator role; managing SharePoint app experiences needs SharePoint administrator permissions. What search returns is governed by SharePoint site permissions, which MC1332816 says are respected.

## Open questions

- Will Microsoft add a tenant or policy setting to keep Teams-wide search inside the SharePoint app? Watch Message center and the SharePoint app in Teams pages on Learn.
- Does the scoped search also reach Teams desktop, or only the Android and iOS apps the roadmap lists? Watch the roadmap item and MC1332816.
- In tenants with several SharePoint app experiences, is search scoped to all of SharePoint or to the experience's home site? The notice says SharePoint global search; watch the support article it links.

<!-- rationale
risk: Low. Microsoft's notice MC1332816 says existing SharePoint permissions and search security trimming are respected, so users find only content they can already open.
cost: Low. The SharePoint app in Teams uses the documented Enterprise, Frontline or Academic entitlement, with Viva licensing for multiple experiences. No licence or meter specific to scoped search is published; the known preparation costs are communication and helpdesk time.
impact: Medium. Users who search from inside the SharePoint app on Teams for Android and iOS notice different results and a jump to SharePoint search; other Teams search is not described as changing.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: first paragraph / behaviour: Before this change, the same search entry point returned general Teams search results. | Found: Searched: '"Viva Connections" "search" "Teams search"'; read the roadmap, MC1332816, app overview and mobile support article. Support describes broad results but does not date that behaviour relative to this rollout. | Fix: Remove 'instead of general Teams search' from the first paragraph of What's changing; the sources establish the new scope without establishing the previous scope for this rollout.
- [contradicted, blocker] Governance controls: closing paragraph; Scope: Prerequisites / role: Managing SharePoint app experiences requires SharePoint administrator permissions. | Found: You must be a home site owner to access the configuration flow. Configuration changes apply to all users associated with your home site. | Fix: Narrow the requirement to the admin-center task. In Governance controls replace 'managing SharePoint app experiences needs SharePoint administrator permissions' with 'accessing the SharePoint admin center to create or designate home sites needs SharePoint admin permissions'. In Scope replace 'Learn lists the SharePoint Administrator role to manage home sites and Viva Connections experiences' with 'Learn requires SharePoint admin permissions to create or designate home sites in the SharePoint admin center'. These narrower requirements are documented at https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements; do not imply that all experience configuration requires that role. | Source: https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment; Governance guidance; rationale: impact / record: Selecting the Teams search icon inside the SharePoint app scopes results to SharePoint global search. | Found: When users select the Search icon in Teams while inside the SharePoint app (Viva Connections), search results are scoped to SharePoint global search. | Fix: Add this qualification after the notice's behaviour description: 'Microsoft's mobile support article still describes results across Microsoft 365 apps, whereas MC1332816 describes SharePoint-scoped results.' Cite https://support.microsoft.com/viva/connections/viva-connections-on-mobile-devices, whose Search within the Teams mobile app section says results from across Microsoft 365 apps appear and lists People, Group Chats, Files and Teams filters.
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Teams apps > Manage apps is the starting page for checking whether the app is allowed and for whom. | Found: Go to the Manage apps page. 2. Search for the required app and select the app name to open its app details page. 3. Select the Users and groups tab. | Fix: Replace the first Before rollout bullet with: 'Confirm whether the SharePoint app is allowed in Teams admin center > Teams apps > Manage apps, then check its users at Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to.' The already-cited app-centric-management page documents this continuation; leave the app-level controls row unchanged. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
-->
