---
title: "SharePoint mobile app: redesign for iOS and Android around the Discover experience"
slug: "sharepoint-new-mobile-experience-on-ios-and-android"
roadmapId: 571200
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans to redesign the SharePoint mobile app for iOS and Android around Discover, with new browsing, file previews, news, search and dark mode. Prepare users and check your app protection and notification settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The SharePoint service description lists the SharePoint mobile app among SharePoint's features. Microsoft publishes no separate licence, add-on or charge for the redesign at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner","change-adoption","security"]
tags: ["sharepoint","mobile","user-experience","intune-app-protection","sharepoint-news","notifications","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 571200"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571200"
    kind: "roadmap"
  - title: "Control notifications in the SharePoint mobile app"
    url: "https://learn.microsoft.com/sharepoint/notifications"
    kind: "learn"
  - title: "New SharePoint Experience"
    url: "https://learn.microsoft.com/sharepoint/enable-new-sharepoint-experience"
    kind: "learn"
  - title: "Microsoft Intune Protected Apps"
    url: "https://learn.microsoft.com/intune/app-management/ref-protected-apps"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Which apps, including SharePoint, an Intune app protection policy covers on iOS and Android (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether SharePoint mobile app users receive push notifications, including news (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["sharepoint-new-sharepoint-experience","onedrive-find-your-group-sites-faster-with-the-new-my-sites-tab-in-onedrive-for-ios"]
controls:
  - governs: "Tenant setting to keep the previous SharePoint mobile app design or defer the redesign"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting to defer or opt out of the redesign at the time of writing (December 2026)."
  - governs: "Which apps, including SharePoint, an Intune app protection policy covers on iOS and Android"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/iosManagedAppProtections"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    note: "Core Microsoft Apps includes SharePoint. The Graph call creates an iOS policy; its request body sets properties such as pinRequired and saveAsBlocked. Needs DeviceManagementApps.ReadWrite.All."
  - governs: "Whether SharePoint mobile app users receive push notifications, including news"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Notifications > Allow notifications"
      docs: "https://learn.microsoft.com/sharepoint/notifications"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -NotificationsInSharePointEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Administrator or above. Not available in the US government environments."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-09-16T22:57:03"
changes:
  - date: "2026-12-05"
    note: "New briefing on the planned SharePoint mobile app redesign, with the notification and Intune app protection controls that apply to the app."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 46
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "57782448e62c6994f64bac46f81713b7"
---

## What's changing

Microsoft plans to rebuild the SharePoint mobile app for iOS and Android around the personalised SharePoint Discover experience. The roadmap item says the app will bring a user's most relevant files, sites, people and news together in one place, with improved site browsing, in-app file previews, refreshed news and search, dark mode and better performance.

Microsoft Learn does not describe the mobile redesign yet, so what follows about its behaviour is the roadmap's description. On the web, Microsoft's [New SharePoint Experience](https://learn.microsoft.com/sharepoint/enable-new-sharepoint-experience) page says the SharePoint home page is replaced with a Discover experience; the mobile item uses the same name, but no page yet describes how the two relate. Microsoft has not stated whether the redesign replaces the current app layout for everyone on arrival or can be deferred.

The roadmap record lists the item as In development, General Availability, for Android and iOS, in Worldwide, GCC, GCC High and DoD, with a target of October CY2026. That target month has passed while the status still reads In development, so expect the date to move; watch Message center for a rollout notice.

## Why it matters

This is a change to a tool people already use, not a new capability to switch on. Microsoft has not stated what happens on arrival, but if the redesign replaces the current app, mobile users will find their sites, files and news in new places, and the help desk will take the questions.

For security owners, the item is a prompt to confirm that the controls already applied to the SharePoint app still apply after the update: Intune app protection policies, which Microsoft lists as supported for the Microsoft SharePoint app on iOS and Android, and the tenant's mobile notification setting. A Discover view that gathers files, sites and people in one place may make it easier for users to come across content they already have access to, so expect oversharing in the tenant to become more visible on phones.

## Risk assessment

**Data exposure**
- The roadmap describes Discover as bringing relevant files, sites, people and news together. Microsoft has not described what the mobile view draws on; confirm it against what a test user can open on the web, and fix oversharing at the site level rather than in the app.

**Security & identity**
- Intune app protection policies cover the Microsoft SharePoint app on iOS and Android, and the Core Microsoft Apps group includes SharePoint. Confirm after the update that existing policies still apply to the redesigned app.

**Autonomy & actions**
- No change: the roadmap names no automated action or agent in the redesign.

**Change & support**
- A redesigned home, navigation and search will generate how-do-I questions. Microsoft Learn documents no tenant setting to keep the previous design at the time of writing (December 2026).
- Push notifications, including published SharePoint news, are on by default for SharePoint mobile app users; the tenant setting in the controls table turns them off for everyone.

## Cost and licensing

- **Licence:** the [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) lists the SharePoint mobile app under SharePoint. Microsoft publishes no separate licence, add-on or charge for the redesign at the time of writing (December 2026).
- **Indirect costs:** updating user guides and screenshots, briefing the help desk, and retesting app protection policies on test devices.
- **Related:** the Microsoft Graph API for Intune requires an active Intune licence for the tenant, which matters only if you script app protection policies.

## Scope

- **Users:** people who use the SharePoint app on iOS or Android. The roadmap lists no other platforms.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them. Microsoft's notifications page says SharePoint mobile app notifications aren't available for the US government environments, so the notification setting does not apply there.
- **Roles:** a SharePoint Administrator or above can turn off mobile notifications for all users; app protection policies are created in the Microsoft Intune admin center.
- **Rollout:** target October CY2026, status In development. Rollout mechanics and any opt-out are not yet published.

## Governance guidance

### Before rollout
- Check which Intune app protection policies target the SharePoint app, directly or through Core Microsoft Apps, in the Microsoft Intune admin center under Apps > Protection.
- Decide whether SharePoint mobile notifications, including news notifications, should stay allowed (SharePoint admin center > Settings > Notifications).
- Prepare a short note for mobile users and the help desk explaining that the app is being redesigned around Discover.

### At rollout
- Install the updated app on a test iOS and Android device covered by your app protection policy and confirm the policy's PIN and save restrictions still apply.
- Compare what the Discover view shows a test user with what that user can open on the web, and raise any surprising content with the site owner.

### After rollout
- Update internal guides and screenshots for the new navigation, search and news layout.
- Track help-desk tickets about the SharePoint app for the first weeks and feed recurring questions into the user note.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant setting to keep the previous SharePoint mobile app design or defer the redesign</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting to defer or opt out of the redesign at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which apps, including SharePoint, an Intune app protection policy covers on iOS and Android</strong><br><small>App</small><br><small class="controls__note">Core Microsoft Apps includes SharePoint. The Graph call creates an iOS policy; its request body sets properties such as pinRequired and saveAsBlocked. Needs DeviceManagementApps.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/iosManagedAppProtections</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether SharePoint mobile app users receive push notifications, including news</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or above. Not available in the US government environments.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Notifications › Allow notifications <a href="https://learn.microsoft.com/sharepoint/notifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -NotificationsInSharePointEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The notification setting is tenant-wide; if it is left on, users can turn notifications off themselves. It is not available in the US government environments. App protection policies are created per platform, iOS/iPadOS or Android. Neither control changes which design users see; Microsoft Learn documents no setting for that at the time of writing (December 2026).

## Open questions

- Will the redesign replace the current SharePoint app layout for all users at once, or can tenants defer it? Watch Message center for the rollout notice.
- What does the mobile Discover view draw on to rank files, sites and people, and does it match the web Discover page?
- Will the redesigned app keep its current support for Intune app protection policy settings? Watch the Intune protected apps list.
- Has the October CY2026 target moved? Watch the roadmap item, which still reads In development.

<!-- rationale
risk: Low. The roadmap describes a redesign of an app users already have; it names no new data source, no automated action and no new setting.
cost: Low. Microsoft publishes no separate licence or charge for the redesign; the known cost is help-desk preparation and user communication.
impact: Medium. People who use the SharePoint app on iOS or Android devices will see a different layout; the roadmap lists no other platforms.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / command: POST /v1.0/deviceAppManagement/iosManagedAppProtections sets which apps an Intune app protection policy covers. | Found: Create a new iosManagedAppProtection object. ... POST /deviceAppManagement/iosManagedAppProtections | Fix: Replace controls[1].api.call with 'POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps' and its docs with https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappprotection-targetapps?view=graph-rest-1.0. Replace the note's creation/PIN/save sentence with 'The Graph targetApps action sets apps and appGroupType in the request body; appGroupType can be allCoreMicrosoftApps.' Keep the Core Microsoft Apps and permission statements. Apply the same replacement in the rendered table and cite the targetApps page. | Source: https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0
- [contradicted, blocker] Cost and licensing: Related / licensing: The Intune licence requirement matters only if administrators script app protection policies. | Found: The following list provides the user requirements to use app protection policies on an Intune-managed app: ... The user must have a license for Microsoft Intune assigned to their Microsoft Entra account. | Fix: Delete ', which matters only if you script app protection policies'. Add: 'Users need a Microsoft Intune licence assigned to their Microsoft Entra account to use app protection policies on an Intune-managed app.' Cite https://learn.microsoft.com/intune/app-management/protection/overview. | Source: https://learn.microsoft.com/intune/app-management/protection/overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and licensing.notes; Cost and licensing / licensing: The redesign is included in the licensing of its existing SharePoint product. | Found: To access SharePoint, users in your organization need to be assigned a license that includes SharePoint. | Fix: Keep licensing.model as included. Add to licensing.notes and the Licence bullet: 'To access SharePoint, users in your organization need to be assigned a licence that includes SharePoint.' Retain the narrower statement that nothing separate for the redesign is published, citing the existing service-description URL. | Source: https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description
- [supported, minor] controls[1].ui; Governance controls table; Scope; Governance guidance: Before rollout / admin-path: In the Microsoft Intune admin center, Apps > Protection > Create policy > iOS/iPadOS > Apps > Target policy to selects app targets. | Found: Select Apps > Protection. ... Select Create policy and select either iOS/iPadOS or Android. ... On the Basics page ... Select Next to display the Apps page. ... In the Target policy to dropdown box | Fix: Include the omitted wizard page: 'Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to'. The cited create-policy page puts the name and description on Basics before proceeding to Apps; no added decision or different setting is required. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
-->
