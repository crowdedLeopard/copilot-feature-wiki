---
title: "Microsoft Clipchamp: updated camera recorder with new recording controls and command bar options"
slug: "microsoft-clipchamp-camera-update"
roadmapId: 488100
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "The camera recorder in the Clipchamp editor moves to a newer version with changed recording controls and command bar options. Launched (target May CY2025); it affects users who record webcam video in Clipchamp. No admin action is documented."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Clipchamp Standard, which includes webcam and screen recording, is included with Microsoft 365 E3, E5, Business Standard, Business Premium and Office 365 E3, E5, Business Standard, Business Premium (Clipchamp service description). Nothing specific to this update is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["clipchamp","user-experience","licensing","sensitivity-labels","onedrive","sharepoint"]
sources:
  - title: "Microsoft 365 Roadmap item 488100"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488100"
    kind: "roadmap"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Clipchamp FAQ"
    url: "https://learn.microsoft.com/clipchamp/faq"
    kind: "learn"
  - title: "Product names and service plan identifiers for licensing"
    url: "https://learn.microsoft.com/entra/identity/users/licensing-service-plan-reference"
    kind: "learn"
  - title: "Video information protection & risk management"
    url: "https://learn.microsoft.com/clipchamp/video-purview"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan, and so Clipchamp itself (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan, and so Clipchamp itself (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Clipchamp projects take sensitivity labels and MP4 exports inherit them (PowerShell)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-copilot-features-and-interface-improvements-for-clipchamp-player-in-we","licensing","sensitivity-labels"]
controls:
  - governs: "Which users have the Microsoft Clipchamp service plan, and so Clipchamp itself"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > user or group"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId <user> -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "In the details pane, deselect the Microsoft Clipchamp service plan. $addLicenses carries the SkuId and DisabledPlans; DisabledPlans overwrites existing disabled plans. License or User Administrator."
  - governs: "Separate switch for the camera recorder or its new recording controls"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Clipchamp setting for the camera on its own at the time of writing (December 2026)."
  - governs: "Whether Clipchamp projects take sensitivity labels and MP4 exports inherit them"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "SharePoint Online PowerShell. Covers .clipchamp projects and MP4 files in SharePoint and OneDrive; run per geo-location in Multi-Geo."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-12-07"
    note: "New briefing: launched Clipchamp camera update, with Clipchamp licence inclusion and the service plan and label controls that apply."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 65 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-21"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 68
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "53b937a8c7c14bc1db7ecaeb86597ae8"
---

## What's changing

The camera in the Microsoft Clipchamp video editor is being replaced by a newer version with improved recording controls and command bar options, according to the roadmap item. Microsoft Learn does not describe this update yet, so what follows about the new camera is the roadmap's description; the roadmap does not list which controls or command bar options change.

The capability itself is not new. Microsoft's Clipchamp features page describes recording the screen and webcam, with text, inking and image annotations, "via the Screen recording and Camera recording buttons at the top of the Clipchamp homepage, in the header menu of the Clipchamp video player page, or the recorder in the Clipchamp video editor". The roadmap item names the camera in the editor; it does not say whether the homepage and player page entry points change too.

The roadmap item is marked **Launched**, with a target of May CY2025, release phase General Availability, for the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the new camera replaces the old one for every user on arrival or whether either version can be chosen.

## Why it matters

For most tenants this is a change users see rather than one administrators must manage. Webcam, screen or combined recording is an existing Clipchamp capability in the service description, and Microsoft documents that Clipchamp video projects are stored on OneDrive or SharePoint, so those files fall under the storage, sharing and retention controls already set there.

The practical effect is on support and training: help-desk scripts, screenshots and internal guides that show the earlier camera controls may no longer match what users see. Microsoft has not stated what happens on arrival for users who prefer the earlier camera; the item is marked Launched with a May CY2025 target, Microsoft has set no deadline for it, and Microsoft Learn documents no setting specific to it.

## Risk assessment

**Data exposure**
- No change described: the roadmap item changes recording controls, not where recordings go. Clipchamp projects are stored in OneDrive or SharePoint, where existing sharing settings apply.

**Security & identity**
- No change described: the item adds no new sign-in, permission or connection.

**Autonomy & actions**
- No change described: the roadmap item mentions no automated action.

**Change & support**
- Users who recorded with the earlier camera meet changed recording controls and command bar options. Microsoft Learn does not list the changed controls, so update internal guides by checking the recorder in your own tenant.

## Cost and licensing

Microsoft's Clipchamp service description states that "Clipchamp Standard is included for users subscribed to" Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard. Its feature table lists "Capture: Record webcam, screen, or combination" for both Standard and Premium, so the camera is part of the Standard plan those licences include. A Premium add-on and stand-alone Standard and Premium subscriptions also exist.

The roadmap item mentions no new charge, and Microsoft publishes no meter or price specific to this update. Indirect costs: recordings and projects use the OneDrive or SharePoint storage quota, as the Clipchamp FAQ states for videos, plus the time to refresh user guidance.

## Scope

- **Users:** people licensed for Clipchamp (Standard is included with the Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium plans listed above) who record with the camera in the editor.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop, as the roadmap record lists. The Clipchamp service description describes Clipchamp as a web-based tool accessible from Microsoft Edge and Google Chrome.
- **Rollout:** Launched, General Availability, target May CY2025.
- **Roles:** assigning or removing Clipchamp access through licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft Clipchamp service plan, under Billing > Licenses in the Microsoft 365 admin centre, to know who sees the new camera.
- Confirm the tenant's EnableSensitivityLabelForVideoFiles value with Get-SPOTenant if Clipchamp projects need sensitivity labels.

### At rollout
- Open the camera recorder in the Clipchamp editor and note the changed recording controls and command bar options for the help desk.
- Update internal recording guides and screenshots that show the earlier camera controls.

### After rollout
- Turn off the Microsoft Clipchamp service plan for any group that should not record video in Clipchamp, keeping existing disabled plans when scripting it.
- Watch Message center for later Clipchamp camera changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users have the Microsoft Clipchamp service plan, and so Clipchamp itself</strong><br><small>User</small><br><small class="controls__note">In the details pane, deselect the Microsoft Clipchamp service plan. $addLicenses carries the SkuId and DisabledPlans; DisabledPlans overwrites existing disabled plans. License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &lt;user&gt; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the camera recorder or its new recording controls</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Clipchamp setting for the camera on its own at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Clipchamp projects take sensitivity labels and MP4 exports inherit them</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online PowerShell. Covers .clipchamp projects and MP4 files in SharePoint and OneDrive; run per geo-location in Multi-Geo.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the camera recorder on its own at the time of writing (December 2026); the decisive control is whether a user has the Microsoft Clipchamp service plan at all. Assigning licences needs at least the License Administrator or User Administrator role. When scripting with Set-MgUserLicense, the DisabledPlans value overwrites the user's existing disabled plans, so merge them first, and service dependencies can stop a plan being disabled. EnableSensitivityLabelForVideoFiles applies across the tenant (or the connected geo in Multi-Geo) and governs labels on .clipchamp projects and whether MP4 exports inherit them.

## Open questions

- Which recording controls and command bar options changed in the new camera? Watch the Clipchamp features page on Microsoft Learn.
- Does the update also change the Camera recording entry points on the Clipchamp homepage and video player page, or only the recorder in the editor?
- Does turning off the Microsoft Clipchamp service plan remove the Camera recording button from the Clipchamp homepage and player page as well as the editor?
- Where is a camera recording saved before the user adds it to a project or exports it?

<!-- rationale
risk: Low. The update changes the controls of a webcam recorder Clipchamp already offers; nothing in the roadmap item adds new data access, sharing or automation.
cost: None. Microsoft's Clipchamp service description lists webcam and screen recording in Clipchamp Standard, which is included with Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium.
impact: Low. Only people who record with the camera in the Clipchamp editor see the new controls; administrators and other users notice nothing.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].ui; Governance controls table / absence: An admin UI for enabling the sensitivity-label support governed by EnableSensitivityLabelForVideoFiles is not yet documented. | Found: Option 1: Microsoft Purview portal 1. Sign in to the Microsoft Purview portal. 2. Go to Settings > Information Protection > MP4 video file support. 3. Enable MP4 video file support. | Fix: Set controls[2].ui to surface 'Microsoft Purview portal', path 'Settings > Information Protection > MP4 video file support', docs 'https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files', and update the rendered UI cell accordingly. Add to the row note: 'The portal enables MP4 video file support; disabling support requires SharePoint Online PowerShell.' | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / applicability: Existing OneDrive and SharePoint sharing controls apply to Clipchamp files stored there. | Found: Video files and editing projects you own are stored in your OneDrive/SharePoint and can get managed like any other file type. | Fix: Add https://learn.microsoft.com/clipchamp/ to sources for the statement that video files and editing projects are managed like other OneDrive and SharePoint files. | Source: https://learn.microsoft.com/clipchamp/
- [supported, minor] Why it matters / applicability: Existing OneDrive and SharePoint retention controls apply to the Clipchamp files stored there. | Found: You get all the core management capabilities that other file types in Microsoft 365 have, such as archiving and versions, eDiscovery, Legal Hold, Retention policies, audit logs, permissions and file life cycle, APIs, and analytics. | Fix: Add https://learn.microsoft.com/clipchamp/ to sources; it places video files and editing projects in OneDrive/SharePoint and describes the existing file-management and retention capabilities. | Source: https://learn.microsoft.com/clipchamp/
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Billing > Licenses > user or group in the Microsoft 365 admin center reaches the pane for changing service-plan access. | Found: On the Licenses page, select the row for a specific user or group you want to change. In the details pane, select or deselect the apps and services that you want to give access to or remove access from. | Fix: Change controls[0].ui.path and the corresponding rendered path to 'Billing > Licenses > user or group > Microsoft Clipchamp'. The printed route reaches the correct pane but stops before the service-plan control already named in the note. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [unsupported, minor] rationale: impact / behaviour: Only people who record with the camera in the Clipchamp editor see the new controls. | Found: Searched: "Clipchamp" "camera" "update" "488100"; Clipchamp camera update new recorder old version choose rollout default deadline price meter licence 488100. Read roadmap and learn.microsoft.com/clipchamp/features-clipchamp; neither limits seeing the UI to people who actually record. | Fix: Replace 'Only people who record with the camera in the Clipchamp editor see the new controls' with 'The roadmap describes changes to the camera in the Clipchamp editor'.
- [unsupported, minor] rationale: impact / behaviour: Administrators and other users notice nothing from the camera update. | Found: Searched: "Clipchamp" "camera" "update" "488100". Read roadmap and learn.microsoft.com/clipchamp/features-clipchamp; neither excludes all administrators and other users from noticing the update. | Fix: Replace 'administrators and other users notice nothing' with 'we expect limited impact outside users of that recorder'.
-->
