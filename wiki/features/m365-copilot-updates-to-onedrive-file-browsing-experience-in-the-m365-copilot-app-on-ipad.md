---
title: "Microsoft Copilot app on iPhone and iPad: OneDrive file browsing and management move to the OneDrive app"
slug: "m365-copilot-updates-to-onedrive-file-browsing-experience-in-the-m365-copilot-app-on-ipad"
roadmapId: 501277
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "On iPhone and iPad, the Microsoft 365 Copilot app keeps recent files and OneDrive search but sends folder navigation, permissions, downloads and deletions to the OneDrive app. Admins should deploy and protect the OneDrive app."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "A change to the Microsoft Copilot app, whose work or school features depend on the Microsoft 365 licences assigned to the user. Microsoft publishes no licence or charge specific to this change. Deploying and protecting the OneDrive app through Intune needs Intune licensing."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-copilot-app","onedrive","ios","mobile","intune","intune-app-protection"]
sources:
  - title: "Microsoft 365 Roadmap item 501277"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501277"
    kind: "roadmap"
  - title: "Manage Collaboration Experiences in Microsoft 365 (Office) for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-microsoft-365-mobile"
    kind: "learn"
  - title: "Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Assign Apps to Groups With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/deployment/assign-groups"
    kind: "learn"
  - title: "How to Create and Assign App Protection Policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Which users and devices get the OneDrive app installed or offered (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether the OneDrive app is covered by the iOS/iPadOS app protection policy (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappprotection-targetapps?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-preview-and-chat-with-microsoft-word-excel-and-powerpoint-files-in-the-m365-c","m365-copilot-initiate-copilot-chat-by-sharing-files-to-the-m365-copilot-app-on-iphone-and","m365-copilot-copilot-chat-centered-experience-for-creating-new-documents-in-the-m365-copil"]
controls:
  - governs: "Which users and devices get the OneDrive app installed or offered"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > All Apps > app > Manage > Properties > Assignments > Add Group > Required"
      docs: "https://learn.microsoft.com/intune/app-management/deployment/assign-groups"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/mobileApps/{mobileAppId}/assignments"
      docs: "https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-create?view=graph-rest-1.0"
    note: "Existing control; it does not change the Copilot app. The request body sets intent (available, required, uninstall, availableWithoutEnrollment). Needs DeviceManagementApps.ReadWrite.All."
  - governs: "Whether the OneDrive app is covered by the iOS/iPadOS app protection policy"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappprotection-targetapps?view=graph-rest-1.0"
    note: "Core Microsoft Apps includes OneDrive. The request body sets apps and appGroupType. Needs DeviceManagementApps.ReadWrite.All."
  - governs: "Setting to keep OneDrive file browsing and management in the Copilot app"
    scope: "tenant"
    ui: null
    api: null
    note: "No app configuration key or admin setting for this is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-10-23T23:00:40"
changes:
  - date: "2026-12-06"
    note: "New briefing: OneDrive file management moves from the Copilot app on iPhone and iPad to the OneDrive app, with the Intune controls to deploy and protect it."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 50 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 48 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 51 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "c391e8219642ca3c02ab0cdd4a8d55c1"
---

## What's changing

Users of the Microsoft 365 Copilot app on iPad and iPhone are directed to the standalone OneDrive app to browse and manage their files. The roadmap item states that they can still open their most recent files and search OneDrive content inside the Microsoft 365 Copilot app, but folder navigation, permission settings, downloads and deletions must be done in the OneDrive app.

Microsoft Learn has no page for this change itself. Intune's page on Microsoft 365 (Office) for iOS and Android says that Microsoft 365 is now Microsoft Copilot, "an AI-forward Copilot app where Copilot is the core workflow", and that other Office workflows are being redirected to the OneDrive, Word, Excel and PowerPoint apps. That page does not give dates or platforms for the redirect, so the detail here is the roadmap's description. The Microsoft Copilot app page also records that the Microsoft 365 Copilot app is now called Microsoft Copilot.

The roadmap item is listed as **Rolling out**, for General Availability, with a target of October CY2025, on iOS, in the Worldwide (Standard Multi-Tenant) cloud. The record was last modified in October 2025 and still shows Rolling out more than a year after its target month.

## Why it matters

The change arrives for users without an admin doing anything: the roadmap describes users being directed to the OneDrive app, and no admin setting to keep file management in the Copilot app is documented. For a service owner, the practical effect is that the OneDrive app becomes a required app on managed iPhones and iPads for anyone who used the Copilot app as their file manager. Microsoft has not described what users see when the OneDrive app is missing, and where it is installed but left out of the organisation's Intune app protection policy, file management moves into an app that policy does not cover.

Expect help desk calls from users who relied on the Copilot app to move, share or delete files, and plan the communication around the split: find and open in Copilot, manage in OneDrive.

## Risk assessment

**Data exposure**
- No new data is reached: the actions move from one Microsoft app to another over the same OneDrive content. The exposure is the OneDrive app itself. Intune guidance says app protection policies should include all Microsoft 365 mobile applications, OneDrive among them; a policy built from **Selected apps** that leaves OneDrive out would leave downloads and sharing changes made there outside it (controls table, row 2).

**Security & identity**
- No change to sign-in is documented. Whether users must sign in again in the OneDrive app, or the handoff reuses the Copilot app's sign-in, is not described by Microsoft; confirm it on a test device before telling users what to expect.

**Autonomy & actions**
- No change: nothing acts on files without the user. Deletions and permission changes are still made by the user, now in the OneDrive app.

**Change & support**
- Users lose folder navigation, permission settings, downloads and deletions in the Copilot app on iPhone and iPad. Microsoft Learn documents no app configuration setting to keep them there (controls table, row 3), so the response is deployment and communication rather than a switch.

## Cost and licensing

**Licence.** The Microsoft Copilot app page says the app features available for work or school experiences depend on the Microsoft 365 licences assigned to the user. Microsoft publishes no licence, add-on or charge specific to this change.

**Meter.** None is published for this change.

**Indirect costs.** Admin time to add and assign the OneDrive app in Intune and to bring it into app protection policies, plus user communication. Intune's assignment page says that for an **Available with or without enrollment** assignment, users must be assigned an Intune licence, and the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** people using the Microsoft 365 Copilot app (now Microsoft Copilot) on iPad and iPhone with OneDrive files.
- **Platforms:** iOS, as the roadmap record lists. The Intune page's note on redirected workflows names no platform.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Stays in the Copilot app:** recent files and search of OneDrive content, per the roadmap item.
- **Moves to the OneDrive app:** folder navigation, permission settings, downloads and deletions.
- **Roles:** configuring the Intune controls in the table is done in the Microsoft Intune admin center; the Graph calls need the DeviceManagementApps.ReadWrite.All permission.

## Governance guidance

### Before rollout
- Identify iPhone and iPad users of the Microsoft 365 Copilot app who manage OneDrive files there, from your help desk and adoption contacts.
- Add the OneDrive app to Intune and assign it as **Required** or **Available for enrolled devices** to those users (controls table, row 1).
- Check that every iOS/iPadOS app protection policy that covers the Copilot app also targets OneDrive, under **Target policy to** (controls table, row 2).
### At rollout
- Tell users that recent files and search stay in the Copilot app, and that moving between folders, changing sharing permissions, downloading and deleting are now done in the OneDrive app.
- Test the handoff on a managed iPhone and iPad with the OneDrive app present and absent, and record what users see.
### After rollout
- Update help desk scripts and mobile how-to guides that send users to the Copilot app for file management.
- Review OneDrive app assignment status in Intune for the users identified before rollout, and fix devices where it is missing (controls table, row 1).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and devices get the OneDrive app installed or offered</strong><br><small>Group</small><br><small class="controls__note">Existing control; it does not change the Copilot app. The request body sets intent (available, required, uninstall, availableWithoutEnrollment). Needs DeviceManagementApps.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › All Apps › app › Manage › Properties › Assignments › Add Group › Required <a href="https://learn.microsoft.com/intune/app-management/deployment/assign-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/mobileApps/{mobileAppId}/assignments</code> <a href="https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the OneDrive app is covered by the iOS/iPadOS app protection policy</strong><br><small>Group</small><br><small class="controls__note">Core Microsoft Apps includes OneDrive. The request body sets apps and appGroupType. Needs DeviceManagementApps.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappprotection-targetapps?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting to keep OneDrive file browsing and management in the Copilot app</strong><br><small>Tenant</small><br><small class="controls__note">No app configuration key or admin setting for this is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting governs the change itself: the Intune page for Microsoft 365 (Office) on iOS and Android lists app configuration keys for Sticky Notes, add-ins, Teams apps and the Microsoft 365 Feed, and none for file browsing, at the time of writing (December 2026). Rows 1 and 2 are existing Intune controls that make the OneDrive app available and protected; they do not change what the Copilot app shows. **Core Microsoft Apps** in an app protection policy already includes OneDrive. Both rows need Intune licensing for the users or tenant, as noted under Cost and licensing.

## Open questions

- What does a user see when the OneDrive app is not installed: an App Store prompt, a web view or an error? Watch Message center and the Microsoft Copilot app documentation.
- Does the handoff to OneDrive respect an app protection policy whose **Send org data to other apps** setting is restricted, or does it need OneDrive to be a policy-managed app? Test before rollout.
- Do SharePoint libraries that users reach through the Copilot app follow the same split, or does the change cover OneDrive only, as the roadmap text says?
- Will Android follow? The record lists iOS only, while Intune's note on redirected workflows names no platform.

<!-- rationale
risk: Low. The same OneDrive content moves to another Microsoft app that Intune app protection policies can cover, provided the policy targets the OneDrive app.
cost: Low. Microsoft publishes no licence or charge for this change; the cost is admin time to deploy the OneDrive app and tell iPhone and iPad users where file management has gone.
impact: Medium. iPhone and iPad users who browse and manage OneDrive files in the Microsoft 365 Copilot app notice it; they must switch to the OneDrive app for folders, sharing permissions, downloads and deletions.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: No new data is reached because the actions move between Microsoft apps over the same OneDrive content. | Found: Searched: "Copilot" "OneDrive" "file browsing" "data" "automatic". Read roadmap, configure-microsoft-365-mobile, copilot-app-overview and data-protection search excerpts; none establishes unchanged data reach for this redirect. | Fix: Replace 'No new data is reached: the actions move from one Microsoft app to another over the same OneDrive content' with 'The roadmap describes moving OneDrive file browsing and management from the Copilot app to the OneDrive app.' In the risk rationale, replace 'The same OneDrive content moves to another Microsoft app' with 'OneDrive file browsing and management move to the OneDrive app'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on files without the user. | Found: Searched: "Copilot" "OneDrive" "file browsing" "data" "automatic". Read roadmap, configure-microsoft-365-mobile and copilot-app-overview; none states that file actions cannot occur without the user. | Fix: Replace 'No change: nothing acts on files without the user' with 'The roadmap describes user file-management actions, not a new autonomous capability.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; controls[2].api; Why it matters; Risk assessment; Governance controls / absence: Microsoft documents no admin UI setting or app configuration/API control to keep OneDrive file browsing and management inside the Copilot app. | Found: Searched: "Copilot" "OneDrive" "file management" configuration Graph PowerShell. Read configure-microsoft-365-mobile and configure-copilot-admin-center; neither documents a control to retain this workflow. | Fix: Replace 'No setting governs the change itself' with 'Microsoft documents no setting to keep OneDrive file browsing and management in the Copilot app at the time of writing (December 2026).' Keep the two null control sides.
- [supported, minor] front matter: licensing.notes; Governance controls / licensing: Deploying and protecting the OneDrive app through Intune requires Intune licensing. | Found: An Intune license is required for any user or device that benefits directly or indirectly from the Microsoft Intune service, including access through a Microsoft API. | Fix: Add https://learn.microsoft.com/intune/fundamentals/licensing to sources for the general Intune licensing statement. | Source: https://learn.microsoft.com/intune/fundamentals/licensing
- [supported, minor] controls[0].note; Scope: Roles; Governance controls: row 1 / role: The app-assignment Graph operation needs DeviceManagementApps.ReadWrite.All. | Found: One of the following permissions is required to call this API. ... DeviceManagementConfiguration.ReadWrite.All, DeviceManagementApps.ReadWrite.All | Fix: Replace 'Needs DeviceManagementApps.ReadWrite.All' in controls[0].note and the rendered row with 'Accepts DeviceManagementConfiguration.ReadWrite.All or DeviceManagementApps.ReadWrite.All.' In Scope, replace 'the Graph calls need the DeviceManagementApps.ReadWrite.All permission' with 'DeviceManagementApps.ReadWrite.All authorizes both Graph calls.' | Source: https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-create?view=graph-rest-1.0
-->
