---
title: "Microsoft Clipchamp: new inline recorder in the video editor, with voiceover recording over the timeline"
slug: "microsoft-clipchamp-a-seamless-new-recording-experience-with-voiceovers-in-clipchamp"
roadmapId: 581722
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "Microsoft plans a new recorder inside the Clipchamp editor for screen, camera and audio, plus narration recorded while the timeline plays. Target January CY2027. No new admin setting is documented; update user guidance."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Clipchamp Standard, whose feature table lists recording webcam, screen or both, is included with Microsoft 365 E3, E5, Business Standard and Business Premium and the matching Office 365 plans (Clipchamp service description). Nothing specific to this recorder is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["clipchamp","licensing","onedrive","information-protection","adoption"]
sources:
  - title: "Microsoft 365 Roadmap item 581722"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581722"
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
related: ["microsoft-clipchamp-camera-update","microsoft-clipchamp-editor-simplification-and-introduction-of-light-mode","microsoft-clipchamp-windows-widget"]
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
    note: "Deselect the Microsoft Clipchamp service plan. $addLicenses carries the SkuId and DisabledPlans; DisabledPlans overwrites existing ones. At least License or User Administrator in the admin centre."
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
    note: "Not enabled by default. EnableSensitivityLabelForVideoFiles also controls labels on .clipchamp projects and whether MP4 exports inherit them. Run per geo-location in Multi-Geo."
  - governs: "Separate switch for the inline recorder or voiceover recording"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Clipchamp setting for the recorder or voiceovers on their own at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-12-12"
    note: "New briefing: planned inline recorder and voiceover recording in the Clipchamp editor, with Clipchamp licence inclusion and the service plan and video label controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "5b9ef5d213f5a991ed5fd680b5e3721c"
---

## What's changing

Microsoft plans to replace the recording experience in the Microsoft Clipchamp video editor with an inline recorder that captures the screen, the camera or audio without leaving the editor. Microsoft Learn does not describe this recorder yet, so what follows about its behaviour is the roadmap's description.

The roadmap item adds voiceover recording: users can play videos and other content on their timeline while recording narration over it. It also states that some camera effects will be available through post-recording editor functions or through the camera experience on the Clipchamp homepage, "to keep recording focused and reliable". It does not say which effects move. Microsoft's Clipchamp features page already describes recording the screen and webcam "via the Screen recording and Camera recording buttons at the top of the Clipchamp homepage, in the header menu of the Clipchamp video player page, or the recorder in the Clipchamp video editor"; the roadmap item names the recorder in the editor.

The roadmap item is **In development**, release phase General Availability, with a target of January CY2027, for the Web platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the new recorder replaces the current one for every user on arrival or whether users can choose between them.

## Why it matters

This is a redesign of something users already have, so expect it to show up as a support and training change rather than a governance one. Help-desk scripts and internal guides that show the current editor recorder, and any guidance that tells people to apply a background effect while recording, may stop matching what users see. Microsoft has not stated what happens on arrival, so plan the communication for January CY2027 and check the recorder in your tenant when it appears.

Voiceover narration means more audio recorded inside Clipchamp projects. Microsoft documents that Clipchamp video projects are stored on OneDrive or SharePoint and that videos use the existing OneDrive and SharePoint storage quota, so the controls already set there (sharing, retention, sensitivity labels for video) are where this content is governed.

## Risk assessment

**Data exposure**
- No new destination is described. Clipchamp video projects are stored on OneDrive or SharePoint, where existing sharing and retention settings apply; the roadmap item does not say the new recorder changes this.
- Sensitivity labels on Clipchamp projects and MP4 exports depend on the tenant's EnableSensitivityLabelForVideoFiles value (row 2); Microsoft states that label support for MP4 files is not enabled by default.

**Security & identity**
- No change described: the roadmap item adds no sign-in, permission or connection.

**Autonomy & actions**
- No change described: the roadmap item mentions no automated action.

**Change & support**
- The roadmap states some camera effects move to post-recording editing or to the camera on the Clipchamp homepage, without naming them. People who rely on a live webcam background (the service description lists blur, green screen and custom backgrounds) when recording in the editor may need new instructions.
- Microsoft Learn documents no setting to keep the current recorder or to turn off voiceover recording on its own (row 3). Turning off the Microsoft Clipchamp service plan (row 1) withholds the recorder together with the rest of Clipchamp.

## Cost and licensing

**Licence.** Microsoft's Clipchamp service description states that "Clipchamp Standard is included for users subscribed to" Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard. Its feature table lists "Capture: Record webcam, screen, or combination" for both Standard and Premium. A Premium add-on and stand-alone Standard and Premium subscriptions also exist.

**Meter.** The service description publishes no price or meter specific to the new recorder or to voiceover recording.

**Indirect costs.** The Clipchamp FAQ states that videos consume the existing OneDrive and SharePoint storage quota. Add the time to refresh user guides and help-desk scripts.

## Scope

- **Users:** people licensed for Clipchamp who record in the Clipchamp editor; Standard is included with the plans listed under Cost and licensing.
- **Roles:** changing which users have the Microsoft Clipchamp service plan in the Microsoft 365 admin centre needs at least the License Administrator or User Administrator role.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists. The service description describes Clipchamp as a web-based tool accessible from Microsoft Edge and Google Chrome.
- **Rollout:** In development, General Availability, target January CY2027. Rollout mechanics are not stated.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft Clipchamp service plan, under Billing > Licenses in the Microsoft 365 admin centre, to know who will see the new recorder.
- Check the tenant's EnableSensitivityLabelForVideoFiles value with Get-SPOTenant if Clipchamp projects and their exports need sensitivity labels.
- Identify internal guides and training videos that show the current editor recorder or live camera effects, and plan their update for January CY2027.

### At rollout
- Open the Clipchamp editor in a test account and record the screen, the camera and a voiceover, to see which camera effects remain in the recorder.
- Tell video creators where the moved camera effects now sit (editor after recording, or the camera on the Clipchamp homepage).

### After rollout
- Watch help-desk tickets about recording in Clipchamp for the first weeks and update the guides they point to.
- Review OneDrive and SharePoint storage use if narration and re-recording increase project sizes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor and its recorder</strong><br><small>User</small><br><small class="controls__note">Deselect the Microsoft Clipchamp service plan. $addLicenses carries the SkuId and DisabledPlans; DisabledPlans overwrites existing ones. At least License or User Administrator in the admin centre.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group › apps and services <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &quot;&lt;UPN&gt;&quot; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can apply sensitivity labels to MP4 videos in SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Not enabled by default. EnableSensitivityLabelForVideoFiles also controls labels on .clipchamp projects and whether MP4 exports inherit them. Run per geo-location in Multi-Geo.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Information Protection › MP4 video file support <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the inline recorder or voiceover recording</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Clipchamp setting for the recorder or voiceovers on their own at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Clipchamp setting for the editor recorder or for voiceover recording at the time of writing (December 2026). Access to Clipchamp as a whole is decided by the Microsoft Clipchamp service plan in each user's licence; turning it off removes the whole editor, not just the recorder. In PowerShell, the DisabledPlans value passed to Set-MgUserLicense overwrites the user's existing disabled plans, so merge the current ones first. The sensitivity-label setting is tenant-wide (or per geo-location in Multi-Geo) and also affects MP4 files that are not from Clipchamp.

## Open questions

- Does the new inline recorder replace the current editor recorder for all users on arrival, or can users choose? Watch Message center for a post on this roadmap item.
- Which camera effects (for example background blur) will no longer be available while recording in the editor?
- Where are voiceover recordings stored before the project is saved, and do they appear as separate media in the project on OneDrive or SharePoint?
- Will Microsoft add an admin setting for the recorder or voiceover recording? Watch the Clipchamp features page on Microsoft Learn.

<!-- rationale
risk: Low. The roadmap describes a redesigned way to record inside the Clipchamp editor, a capability users already have; it names no new data destination, connection or automated action.
cost: Low. Recording is part of Clipchamp Standard, which the service description includes with Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium; the known costs are storage quota and refreshed user guidance.
impact: Medium. People who record screen, camera or narration in the Clipchamp editor on the web will see a changed recorder; other Clipchamp users are not named as affected.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout / consistency: Every control the governance checklist asks readers to review has a corresponding controls-table row. | Found: Review OneDrive and SharePoint storage use if narration and re-recording increase project sizes. / The table covers Clipchamp service-plan access, sensitivity-label support and the absent recorder switch, but not storage-usage monitoring. | Fix: Remove the After rollout bullet 'Review OneDrive and SharePoint storage use if narration and re-recording increase project sizes.' It asks for a control review without a corresponding table row.
-->
