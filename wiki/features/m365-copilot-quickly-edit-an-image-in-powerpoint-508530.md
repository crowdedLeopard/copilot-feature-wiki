---
title: "PowerPoint desktop: edit images with Copilot, including higher resolution and background removal"
slug: "m365-copilot-quickly-edit-an-image-in-powerpoint-508530"
roadmapId: 508530
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "PowerPoint desktop (Worldwide) gets a Copilot image editor that improves resolution, removes backgrounds and moves image elements. Launched; Microsoft documents no switch specific to it, so tell presentation authors."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft's licence comparison says users without the Microsoft 365 Copilot add-on licence can use Copilot in PowerPoint (Basic) and add-on holders get the full experience (Premium), both subject to fair use limits. Which tier includes image editing is not yet published."
audiences: ["m365-admin","change-adoption"]
tags: ["powerpoint","m365-copilot","image-generation","cloud-policy","group-policy","sensitivity-labels","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 508530"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=508530"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Whether Copilot features, the image editor among them, are available in PowerPoint on Windows (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Whether users can generate images with AI in Microsoft 365 apps that use Designer (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images"
    kind: "learn"
  - title: "Whether users can generate images with AI in Microsoft 365 apps that use Designer (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
  - title: "Whether presentations with a given sensitivity label are excluded from Microsoft 365 Copilot in PowerPoint (PowerShell)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["powerpoint-create-and-edit-images-with-the-model-of-your-choice-559478","cloud-policy","sensitivity-labels","licensing"]
controls:
  - governs: "Tenant or per-user switch for the image editor in PowerPoint desktop"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to the editor is documented at the time of writing (December 2026)."
  - governs: "Whether Copilot features, the image editor among them, are available in PowerPoint on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy \"usercontentdisabled\"=dword:00000002"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turns off all connected experiences that analyze content, not only Copilot. Registry values: 1=Enabled, 2=Disabled. The same policy setting is available in Cloud Policy."
  - governs: "Whether users can generate images with AI in Microsoft 365 apps that use Designer"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Control access to Designer Image Generation"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/admin/policySettings/microsoft.copilot.imagegeneration"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Enabled prevents image generation; not stated whether it covers the Designer Editor's edits. Cloud Policy needs the Office Apps admin role. The preview API sets the value request-body property; tenant-level policies only."
  - governs: "Whether presentations with a given sensitivity label are excluded from Microsoft 365 Copilot in PowerPoint"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Microsoft states this configuration isn't available in the Microsoft Purview portal. It also stops other connected experiences that analyze content for labelled files."
  - governs: "Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Whether the image editor needs this licence is not yet published; users without it can use Copilot in PowerPoint at the Basic level."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-05"
roadmapModified: "2026-03-23T23:15:39"
changes:
  - date: "2026-12-04"
    note: "New briefing for roadmap item 508530: the Copilot image editor in PowerPoint desktop, its licence levels, and the broader policies that reach it."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Designer Image Generation control: its path now cites the watermarks page, and its API side gives the preview Graph Copilot policy setting call. Removed the watermark rollout step and qualified the connected-experiences prerequisite."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 64
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e6ef1b53bf2e407d95326f1ca5b8999e"
---

## What's changing

PowerPoint desktop gains an image editor driven by Copilot, so users can change a picture on a slide without leaving the presentation. The roadmap item states that users can make edits "like improving the resolution, removing the background, and more".

Microsoft's Microsoft 365 Copilot release notes for updates released between February 24, 2026 and March 10, 2026 describe what appears to be the same capability as **Edit images in PowerPoint with Designer Editor**, listed for Windows, Web and Mac. Users select an image on a slide and open the Designer Editor, and can improve image resolution, remove backgrounds and move image elements "with generative AI". The release-notes entry cites no roadmap ID, so the link to this item rests on the matching description.

The roadmap record lists this item (508530) as **Launched**, General Availability, for the **Desktop** platform in the Worldwide (Standard Multi-Tenant) cloud, with a target of December CY2025. Microsoft lists the same feature for PowerPoint for the web under roadmap item 551187 (Launched, target February CY2026); this page covers the desktop version.

## Why it matters

The editor puts generative changes to photos into everyday slide work. Upscaling and background removal are routine, but moving image elements with generative AI produces a picture that no longer shows what the camera captured. For decks that go to customers, regulators or the press, that is a brand and accuracy question more than a security one.

The release notes present the editor as part of PowerPoint, opened when a user selects an image, and Microsoft Learn documents no admin setting specific to it at the time of writing (December 2026). If nobody acts, users who have Copilot in PowerPoint desktop can use it when they choose to. The practical work is communication: tell authors what the editor does and when an edited image needs a second look.

## Risk assessment

**Data exposure**
- The editor acts on an image the user selects in their own presentation. Microsoft has not described where the edit is processed or whether a copy is kept; its Copilot privacy page states that personal data from connected experiences is not used to train large language models.
- Presentations carrying a sensitivity label configured with the BlockContentAnalysisServices advanced setting are excluded from Microsoft 365 Copilot in PowerPoint, according to Microsoft Purview's documentation.

**Security & identity**
- No change described: the editor works inside the user's existing PowerPoint session and file.

**Autonomy & actions**
- Edits change the image on the slide the user is working on, and generative moves of image elements can produce realistic but altered photos. Microsoft's watermark page says users who turn on watermarks for images get a visual watermark on existing images they alter by using AI in Microsoft 365, and that information is added to the image metadata even when they do not.

**Change & support**
- Copilot in PowerPoint is subject to fair use limits at each licence level, which users may experience as the editor being temporarily unavailable.
- Where the Allow the use of connected experiences in Office that analyze content policy is turned off, Copilot features are not available in PowerPoint, so expect "I don't have it" calls from users under that policy.

## Cost and licensing

- **Licence.** Microsoft's licence comparison on the Microsoft Copilot overview page describes three levels. Copilot Chat (Basic) users "don't have access to Copilot in Word, Excel, PowerPoint, and OneNote". Microsoft 365 Copilot (Basic) users do not have the add-on licence "but can use Copilot in Word, Excel, PowerPoint, and OneNote". Microsoft 365 Copilot (Premium) users have the add-on licence "with access to the full experience of Copilot" in those apps. Each level is subject to fair use limits.
- **This feature.** Which of the Basic and Premium experiences includes the image editor is not yet published; neither the roadmap item nor the release-notes entry names a licence.
- **Meter.** Microsoft documents no meter for this editor at the time of writing (December 2026).
- **Indirect costs.** User guidance on altered images and service desk time.

## Scope

- **Platform:** PowerPoint desktop (this item). The web version is roadmap item 551187; the release notes list the editor for Windows, Web and Mac.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Users:** people who have Copilot in PowerPoint; the licence tier that includes the editor is not yet published.
- **Prerequisite:** connected experiences that analyze content must be allowed; Microsoft's privacy page says Copilot features are not available in PowerPoint on Windows, Mac, iOS or Android when they are turned off, when running the most current version of these apps.
- **Admin roles:** Microsoft names AI Administrator as an appropriate role for Copilot settings in the Microsoft 365 admin center, and says creating Cloud Policy settings for Microsoft 365 apps requires the Office Apps admin role.

## Governance guidance

### Before rollout
- Tell presentation authors that the PowerPoint desktop image editor can upscale, remove backgrounds and move image elements with generative AI.
- Add a line to brand or communications guidance on when a generatively altered photo needs approval before it appears in an external deck.
- Check whether your Group Policy or Cloud Policy sets Allow the use of connected experiences in Office that analyze content to Disabled for any users, since those users will not get Copilot features in PowerPoint.
- List which users hold the Microsoft 365 Copilot licence (Billing > Licenses in the Microsoft 365 admin center) so the service desk can tell Basic from Premium users.

### At rollout
- Point users to the starting point the release notes give: select an image on a slide and open the Designer Editor.

### After rollout
- Review whether the Control access to Designer Image Generation policy in Cloud Policy fits your stance on AI images, bearing in mind Microsoft has not said it covers the editor.
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting specific to the editor.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or per-user switch for the image editor in PowerPoint desktop</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to the editor is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, the image editor among them, are available in PowerPoint on Windows</strong><br><small>User</small><br><small class="controls__note">Turns off all connected experiences that analyze content, not only Copilot. Registry values: 1=Enabled, 2=Disabled. The same policy setting is available in Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy &quot;usercontentdisabled&quot;=dword:00000002</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can generate images with AI in Microsoft 365 apps that use Designer</strong><br><small>User</small><br><small class="controls__note">Enabled prevents image generation; not stated whether it covers the Designer Editor's edits. Cloud Policy needs the Office Apps admin role. The preview API sets the value request-body property; tenant-level policies only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Control access to Designer Image Generation <a href="https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/policySettings/microsoft.copilot.imagegeneration</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether presentations with a given sensitivity label are excluded from Microsoft 365 Copilot in PowerPoint</strong><br><small class="controls__note">Microsoft states this configuration isn't available in the Microsoft Purview portal. It also stops other connected experiences that analyze content for labelled files.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint)</strong><br><small>User</small><br><small class="controls__note">Whether the image editor needs this licence is not yet published; users without it can use Copilot in PowerPoint at the Basic level.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches the image editor in PowerPoint desktop on or off at the time of writing (December 2026). The controls above are broader:

- **Connected experiences that analyze content** turns off Copilot features in PowerPoint along with other connected experiences of that type, such as PowerPoint Designer. The policy setting can be implemented by using either Group Policy or Cloud Policy; if it is not configured, these experiences are available.
- **Control access to Designer Image Generation** is described by Microsoft as affecting Microsoft Designer and image generation capabilities in Microsoft 365 apps, such as Word and PowerPoint, that make use of Designer's capabilities. Whether it reaches the Designer Editor's edits is not stated.
- **Sensitivity label exclusion** applies per label and only to labelled content; Microsoft notes the content remains available to Microsoft 365 Copilot in other scenarios, such as Teams and Copilot Chat.
- The **Copilot image generation** setting in the Microsoft 365 admin center is described as allowing or preventing supported image-generation experiences, and Microsoft's overview ties it to generating images in Copilot Chat.

## Open questions

- Does the image editor in PowerPoint desktop need the Microsoft 365 Copilot add-on licence, or is it part of Microsoft 365 Copilot (Basic)? Watch the licence comparison on the Microsoft Copilot overview page.
- Does the Control access to Designer Image Generation policy also block the Designer Editor's generative edits? Watch the watermarks page and Cloud Policy settings.
- Where are images processed during an edit, and is any copy kept after the edit is applied? Watch the Data, Privacy, and Security for Microsoft Copilot page.
- Which minimum PowerPoint desktop version or update channel carries the editor? Watch the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. Microsoft describes the editor as working on an image the user selects on their own slide; the main exposure is generatively altered photos reaching finished decks, not new data access.
cost: Low. Copilot in PowerPoint comes with both the Microsoft 365 Copilot (Basic) and (Premium) experiences; which of them includes image editing is not yet published. The known cost is user communication.
impact: Medium. People who build slides in PowerPoint desktop and have Copilot in PowerPoint see a new image editing option; other users see no change.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Platform / record: Roadmap item 551187 describes the matching editor for PowerPoint on the web. | Found: 551187: "platforms": ["Web"]; "description": "Edit your images directly in PowerPoint with Copilot, no need to switch apps or interrupt your flow." | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=551187 to sources for the web item's platform, status and target date.
- [supported, minor] controls[2].note; Scope: Admin roles; Governance controls table / role: The Copilot configuration page says creating Cloud Policy settings requires the Office Apps admin role. | Found: For example, creating Cloud Policy settings for Microsoft 365 apps requires the Office Apps admin role. | Fix: Replace the Cloud Policy role statements with 'Cloud Policy supports Office Apps Administrator (recommended), Security Administrator and Global Administrator.' The already cited https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy lists all three supported roles. | Source: https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Apps admin center route is Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Control access to Designer Image Generation. | Found: you can set the "Control access to Designer Image Generation" policy to Enabled in Cloud Policy. | Fix: Add https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide to sources: its Settings management in Cloud Policy steps give Customization > Policy Management > create or edit a policy configuration > Choose the scope > Configure Settings. Keep the existing docs link for the final setting. | Source: https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images
- [supported, minor] controls[3].note; Governance controls table / applicability: The label setting also stops other content-analyzing connected experiences for labelled files. | Found: On newer Windows clients and on all supported MacOS and mobile client versions, the setting affects all connected experiences that analyze content in Word, Excel, and PowerPoint. | Fix: Append to controls[3].note and the rendered note: 'Client support varies: newer Windows and supported macOS/mobile versions block all content-analyzing connected experiences; older supported Windows versions block a documented subset.' | Source: https://learn.microsoft.com/purview/sensitivity-labels-office-apps
-->
