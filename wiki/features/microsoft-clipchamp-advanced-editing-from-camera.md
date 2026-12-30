---
title: "Microsoft Clipchamp: switch from the camera recorder to the video editor for advanced editing"
slug: "microsoft-clipchamp-advanced-editing-from-camera"
roadmapId: 468293
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "Users recording with the Clipchamp camera on the web can move straight into the Clipchamp video editor to edit the video further. Launched (target June CY2025); no admin action is documented beyond the existing Clipchamp licence controls."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Clipchamp Standard is included with Microsoft 365 E3, E5, Business Premium and Business Standard, and Office 365 E3, E5, Business Premium and Business Standard (Clipchamp service description). A Premium add-on and stand-alone plans exist. Nothing specific to this feature is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["clipchamp","user-experience","licensing","sensitivity-labels","onedrive","sharepoint"]
sources:
  - title: "Microsoft 365 Roadmap item 468293"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=468293"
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
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor and its recorder (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor and its recorder (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether users can apply sensitivity labels to MP4 videos in SharePoint and OneDrive (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-camera-update","microsoft-clipchamp-a-seamless-new-recording-experience-with-voiceovers-in-clipchamp","microsoft-clipchamp-editor-simplification-and-introduction-of-light-mode","licensing","sensitivity-labels"]
controls:
  - governs: "Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor and its recorder"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > user or group > apps and services"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId \"<UPN>\" -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "Deselect the Microsoft Clipchamp service plan. $addLicenses carries SkuId and DisabledPlans; DisabledPlans overwrites existing disabled plans. License or User Administrator."
  - governs: "Separate switch for moving from the camera to the Clipchamp editor"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Clipchamp setting for this switch at the time of writing (December 2026)."
  - governs: "Whether users can apply sensitivity labels to MP4 videos in SharePoint and OneDrive"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Information Protection > MP4 video file support"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "Not enabled by default. The parameter also controls Clipchamp project labels and label inheritance on MP4 exports. Disabling is PowerShell-only; run per geo-location in Multi-Geo."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-13T00:15:26"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched switch from the Clipchamp camera to the video editor, with Clipchamp licence inclusion and the service plan and label controls that apply."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2a2b904fc2f644aee97cf07688441761"
---

## What's changing

Microsoft Clipchamp's camera recorder gets a direct route into the Clipchamp video editor. The roadmap item says the change "aligns the capture experience in camera and editor by enabling a seamless switch to the Clipchamp editor", so that users can make their videos "more appealing and impactful using advanced edit capabilities". Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The item does not name the editing capabilities or show where the switch appears in the camera.

Both ends of the switch already exist. Microsoft's Clipchamp features page describes recording the screen and webcam "via the Screen recording and Camera recording buttons at the top of the Clipchamp homepage, in the header menu of the Clipchamp video player page, or the recorder in the Clipchamp video editor". The Clipchamp service description states that video editing happens on the local machine and that video projects are stored on OneDrive or SharePoint.

The roadmap item is marked **Launched**, with a target of June CY2025, release phase General Availability, for the Web platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the switch appears for every licensed user on arrival or whether it can be turned off on its own.

## Why it matters

For most tenants this is a change users see rather than one administrators manage. It makes it easier for someone who records a quick camera clip to carry on editing it, so expect more people to use the editor, and more video projects, which the service description says are stored on OneDrive or SharePoint. Those files sit under the sharing, retention and storage settings already applied to OneDrive and SharePoint, and the Clipchamp FAQ states that videos consume the existing OneDrive and SharePoint storage quota.

Microsoft has not stated what happens on arrival, and no source says that anything else about the camera changes. The practical work is in support and adoption: guides that show recording as the last step may now need the editing step, and tenants that require sensitivity labels on video should know how their label setting treats Clipchamp projects.

## Risk assessment

**Data exposure**
- The roadmap item describes no new data source or sharing route. Clipchamp video projects are stored on OneDrive or SharePoint, where the tenant's existing sharing and retention settings apply.
- Sensitivity labels on Clipchamp projects, and whether MP4 exports inherit a project's label, depend on the tenant's EnableSensitivityLabelForVideoFiles setting (controls table). Label support for MP4 files is not enabled by default.

**Security & identity**
- No change described: the item adds no new sign-in, permission or connection.

**Autonomy & actions**
- No change described: the roadmap item mentions no automated action.

**Change & support**
- Users who record with the camera meet a new route into the editor. Microsoft Learn does not show how it appears, so check it in your own tenant before updating internal guides.

## Cost and licensing

The Microsoft Clipchamp service description states that "Clipchamp Standard is included for users subscribed to" Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard. Its feature table lists "Capture: Record webcam, screen, or combination" and "Transitions, Filters, and manual adjustments" for both Standard and Premium, while Premium Stock is "Some" in Standard and "All" in Premium. A Premium add-on is available for those users, and both plans are also sold as stand-alone subscriptions.

The roadmap item mentions no new charge. A price, meter or plan requirement specific to this feature is not yet published, including whether any of the "advanced edit capabilities" it opens need Premium.

Indirect costs: video projects and recordings use the OneDrive and SharePoint storage quota, as the Clipchamp FAQ states for videos, plus the time to refresh user guidance.

## Scope

- **Users:** people licensed for Clipchamp who record with the Clipchamp camera. Clipchamp Standard is included with the Microsoft 365 and Office 365 plans listed under Cost and licensing.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists. The service description says Clipchamp, as a web-based tool, is accessible from the Microsoft Edge and Google Chrome browsers.
- **Rollout:** Launched, General Availability, target June CY2025.
- **Roles:** assigning licences, and turning a licence's apps and services on or off, needs at least the License Administrator or User Administrator role. Set-SPOTenant needs a SharePoint Online administrator.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft Clipchamp service plan, under Billing > Licenses in the Microsoft 365 admin centre, to know who can use the camera and the editor.
- Check the tenant's EnableSensitivityLabelForVideoFiles value with Get-SPOTenant if Clipchamp projects and their MP4 exports must carry sensitivity labels.

### At rollout
- Open the Clipchamp camera in a test account and note how the switch to the editor appears, since Microsoft Learn does not describe it.
- Update recording guides and help-desk scripts to include the step into the editor.

### After rollout
- Turn off the Microsoft Clipchamp service plan for users who should not record or edit video, through Billing > Licenses or Set-MgUserLicense with DisabledPlans, merging each user's existing disabled plans.
- Watch Message center and the Clipchamp roadmap filter for notices that name settings for the camera or editor.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor and its recorder</strong><br><small>User</small><br><small class="controls__note">Deselect the Microsoft Clipchamp service plan. $addLicenses carries SkuId and DisabledPlans; DisabledPlans overwrites existing disabled plans. License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group › apps and services <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &quot;&lt;UPN&gt;&quot; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for moving from the camera to the Clipchamp editor</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Clipchamp setting for this switch at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can apply sensitivity labels to MP4 videos in SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Not enabled by default. The parameter also controls Clipchamp project labels and label inheritance on MP4 exports. Disabling is PowerShell-only; run per geo-location in Multi-Geo.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Information Protection › MP4 video file support <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the camera-to-editor switch on its own at the time of writing (December 2026). The licence row governs the Microsoft Clipchamp service plan as a whole, not this switch.

When scripting the service plan, the DisabledPlans property of -AddLicenses overwrites the user's existing disabled plans, so merge them first, as the PowerShell page shows. Assigning licences needs at least the License Administrator or User Administrator role.

EnableSensitivityLabelForVideoFiles applies across the tenant, or to the connected geo-location in a Multi-Geo organisation. Besides MP4 label support, it controls whether Clipchamp applies or changes project labels and whether MP4 exports inherit the project's label. MP4 label support can be disabled only through SharePoint Online PowerShell.

## Open questions

- Does the switch from the camera to the editor appear for every licensed user automatically, and can an administrator turn it off without removing Clipchamp? Watch Message center and the Clipchamp features page on Microsoft Learn.
- Which "advanced edit capabilities" does the switch open, and do any of them need Clipchamp Premium rather than Standard?
- When a user switches to the editor, where is the camera recording saved, and does it become a Clipchamp project in the user's OneDrive?
- Is the feature planned for the US Government clouds? The roadmap item lists Worldwide (Standard Multi-Tenant) only.

<!-- rationale
risk: Low. The roadmap item adds a route from the camera to the existing Clipchamp editor and describes no new data access or sharing; Microsoft states that Clipchamp video projects are stored on OneDrive or SharePoint, under the controls already set there.
cost: Low. Clipchamp Standard, which covers webcam recording and the editor's transitions, filters and manual adjustments, is included with Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium. The known extra cost is OneDrive and SharePoint storage that videos consume.
impact: Low. Noticed by people who record with the Clipchamp camera; the roadmap item describes no change for anyone else.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure; rationale: risk / applicability: Existing OneDrive and SharePoint file governance, including sharing and retention, applies to video files and editing projects. | Found: Video files and editing projects you own are stored in your OneDrive/SharePoint and can get managed like any other file type. | Fix: Add https://learn.microsoft.com/clipchamp/ to sources and cite it for the existing OneDrive and SharePoint sharing and retention governance statement. | Source: https://learn.microsoft.com/clipchamp/
- [supported, minor] controls[2].note; Risk assessment: Data exposure; Governance controls / applicability: EnableSensitivityLabelForVideoFiles controls whether Clipchamp applies or changes project sensitivity labels. | Found: `EnableSensitivityLabelForVideoFiles` controls whether Clipchamp applies or changes project labels and whether MP4 exports inherit the project's label. | Fix: Qualify project-label statements with 'After the update announced in MC1454399 reaches the tenant'. The already-cited https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant says: 'Before the change reaches your tenant, EnableSensitivityLabelForVideoFiles doesn't control project labeling in the Clipchamp editor.' Add: 'The published rollout schedule does not confirm availability for an individual tenant.' | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
- [supported, minor] controls[2].note; Risk assessment: Data exposure; Governance controls / applicability: EnableSensitivityLabelForVideoFiles controls whether MP4 exports inherit the Clipchamp project's label. | Found: `EnableSensitivityLabelForVideoFiles` controls whether Clipchamp applies or changes project labels and whether MP4 exports inherit the project's label. | Fix: Qualify export-inheritance statements with 'After the update announced in MC1454399 reaches the tenant'. The already-cited https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant states that before the update, 'Even when the value is $false, Clipchamp can apply your organization's default sensitivity label to a project, and MP4 exports can inherit the project's label.' | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
-->
