---
title: "PowerPoint for the web: edit images with Copilot, including higher resolution and background removal"
slug: "m365-copilot-quickly-edit-an-image-in-powerpoint"
roadmapId: 551187
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "PowerPoint for the web (Worldwide) gets an AI image editor that improves resolution, removes backgrounds and moves image elements. Launched; no admin switch specific to it is documented, so tell presentation authors."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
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
tags: ["powerpoint","m365-copilot","image-generation","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 551187"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551187"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview#compare-microsoft-365-copilot-licenses"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["powerpoint-create-and-edit-images-with-the-model-of-your-choice-559477","m365-copilot-copilot-can-edit-your-document-in-powerpoint-548646","licensing"]
controls:
  - governs: "Tenant or per-user switch for the image editor in PowerPoint for the web"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to the editor is documented at the time of writing (December 2026)."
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
updated: "2026-12-04"
roadmapModified: "2026-03-25T23:15:06"
changes:
  - date: "2026-12-04"
    note: "New briefing for roadmap item 551187: the Copilot image editor in PowerPoint for the web, its licence levels and the absence of a specific admin switch."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Microsoft documents that the Control access to Designer Image Generation policy reaches image generation in PowerPoint; reworded the licence-assignment note and removed the related open question."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-04"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "c408d7d71ed1cc248a78f74041e29755"
---

## What's changing

PowerPoint for the web gains an image editor driven by Copilot, so users can change a picture on a slide without leaving the presentation. The roadmap item states that users can make edits "like improving the resolution, removing the background, and more".

Microsoft's Microsoft 365 Copilot release notes describe what appears to be the same capability as **Edit images in PowerPoint with Designer Editor**, listed for Windows, Web and Mac: users select an image on a slide, open the Designer Editor, and can improve image resolution, remove backgrounds and move image elements "with generative AI". The release-notes entry does not cite a roadmap ID, so the link to this item rests on the matching description.

The roadmap record lists this item (551187) as **Launched**, General Availability, for the **Web** platform in the Worldwide (Standard Multi-Tenant) cloud, with a target of February CY2026. Microsoft lists the same feature for PowerPoint desktop under roadmap item 508530 (Launched, target December CY2025); this page covers the web version.

## Why it matters

The editor puts generative changes to photos into the everyday slide workflow. Background removal and upscaling are routine, but moving image elements with generative AI produces a picture that no longer shows what the camera captured. For decks that go to customers, regulators or the press, that is a brand and accuracy question more than a security one.

Microsoft's release notes describe the editor as part of PowerPoint, opened when a user selects an image, and Microsoft Learn documents no admin setting specific to it at the time of writing (December 2026). If nobody acts, users with Copilot in PowerPoint for the web can use it when they choose to. The practical work is communication: tell authors what the editor does and when an edited image needs a second look.

## Risk assessment

**Data exposure**
- The editor acts on an image the user has selected in their own presentation. Microsoft has not described where the edit is processed or whether the image is kept; the Copilot privacy page states that personal data from connected experiences is not used to train large language models.

**Security & identity**
- No change described: the feature works inside the user's existing PowerPoint session and file.

**Autonomy & actions**
- Edits change the image on the slide that the user is working on. Generative moves of image elements can produce realistic but altered photos, so review rests with the author.

**Change & support**
- The release notes say Copilot features roll out gradually to a subset of users in a tenant before expanding, so expect "I don't have it" calls while colleagues do.
- Copilot in PowerPoint is subject to fair use limits at each licence level, which users may experience as the editor being temporarily unavailable.

## Cost and licensing

- **Licence.** Microsoft's licence comparison on the Microsoft Copilot overview page describes three levels. Copilot Chat (Basic) users "don't have access to Copilot in Word, Excel, PowerPoint, and OneNote". Microsoft 365 Copilot (Basic) users do not have the add-on licence "but can use Copilot in Word, Excel, PowerPoint, and OneNote". Microsoft 365 Copilot (Premium) users have the add-on licence "with access to the full experience of Copilot" in those apps. Each level is subject to fair use limits.
- **This feature.** Which of the Basic and Premium experiences includes the image editor is not yet published; neither the roadmap item nor the release-notes entry names a licence.
- **Indirect costs.** User guidance on altered images and service desk time during the gradual rollout.

## Scope

- **Platform:** PowerPoint for the web (this item). The desktop version is roadmap item 508530; the release notes list the editor for Windows, Web and Mac.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Users:** people who have Copilot in PowerPoint; the licence tier that includes the editor is not yet published.
- **Rollout:** the release notes say Copilot features roll out gradually within a tenant, and that the page covers changes generally available in Current Channel for Microsoft 365 apps.
- **Admin roles:** Microsoft names AI Administrator as an appropriate role for managing Copilot settings in the Microsoft 365 admin center.

## Governance guidance

### Before rollout
- Tell presentation authors that the PowerPoint for the web image editor can upscale, remove backgrounds and move image elements with generative AI.
- Add a line to brand or communications guidance on when a generatively altered photo needs approval before it appears in an external deck.
- List which users hold the Microsoft 365 Copilot licence (Billing > Licenses in the Microsoft 365 admin center) so the service desk can tell Basic from Premium users.

### At rollout
- Brief the service desk that the editor reaches users gradually, so some colleagues see it before others.
- Point users to the image on the slide as the starting point: select it and open the Designer Editor, as Microsoft's release notes describe.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting specific to the editor.
- Record service desk reports of the editor being unavailable and compare them with the fair use limits Microsoft publishes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or per-user switch for the image editor in PowerPoint for the web</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to the editor is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (the Premium experience of Copilot in PowerPoint)</strong><br><small>User</small><br><small class="controls__note">Whether the image editor needs this licence is not yet published; users without it can use Copilot in PowerPoint at the Basic level.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches the image editor in PowerPoint for the web on or off at the time of writing (December 2026).

General controls that touch image features:
- Microsoft documents that the **Control access to Designer Image Generation** policy affects Microsoft Designer and image-generation capabilities in Microsoft 365 apps, including PowerPoint, that use Designer. Setting this policy to Enabled in [Cloud Policy](https://learn.microsoft.com/copilot/manage/watermarks) prevents image generation.
- **Copilot image generation** (Microsoft 365 admin center > Copilot > Settings > Copilot actions > Copilot image generation) is described as allowing or preventing "supported image-generation experiences".
- The connected-experiences policy that analyses content removes Copilot features from PowerPoint, according to Microsoft's Copilot privacy page, on Windows, Mac, iOS and Android; the page does not list PowerPoint for the web.

Licence assignment decides who has the Microsoft 365 Copilot (Premium) experience; whether that licence is required for the image editor is not yet published.

## Open questions

- Does the image editor in PowerPoint for the web need the Microsoft 365 Copilot add-on licence, or is it part of Microsoft 365 Copilot (Basic)? Watch the Microsoft Copilot overview licence comparison.
- Where are images processed during an edit, and is any copy kept after the edit is applied? Watch the Data, Privacy, and Security for Microsoft Copilot page.
- Are generatively edited images marked as AI-altered in the file? Watch the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. Microsoft describes the editor as working on an image the user selects on a slide; the main exposure is generatively altered images reaching finished decks, not new data access.
cost: Low. Copilot in PowerPoint is part of both the Microsoft 365 Copilot (Basic) and (Premium) experiences; which of them includes image editing is not yet published. The known cost is user communication and service desk time.
impact: Medium. People who build slides in PowerPoint for the web and have Copilot in PowerPoint notice a new editing option; other users see no change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: AI-altered marking / absence: Whether generatively edited images are marked as AI-altered in the file remains undocumented. | Found: Even if your users don't turn on watermarks for images, additional information is added to the metadata of images that your users generate or alter by using AI in Microsoft 365. | Fix: Remove the final Open questions bullet and replace it in Governance controls with: 'Microsoft adds additional metadata to images generated or altered by AI in Microsoft 365 even when users do not enable visible watermarks. Users can opt into visible watermarks for generated or altered images.' Cite https://learn.microsoft.com/copilot/manage/watermarks. | Source: https://learn.microsoft.com/copilot/manage/watermarks
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / record: Roadmap item 508530 describes the same image-editing capability for Desktop. | Found: "id": 508530; "title": "Microsoft Copilot (Microsoft 365): Quickly edit an image in PowerPoint"; "platforms": [ "Desktop" ] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=508530 to sources as 'Microsoft 365 Roadmap 508530', kind 'roadmap', for the desktop record facts.
- [supported, minor] Governance guidance: Before rollout, licence inventory / admin-path: Billing > Licenses is the starting location for identifying Microsoft 365 Copilot licence holders. | Found: If a license is assigned directly to a user, the user appears individually in the list of assignments for that product. | Fix: Replace the licence-inventory bullet with: 'List direct Microsoft 365 Copilot licence assignments at Microsoft 365 admin center > Billing > Licenses > product. Group-based assignments appear as groups rather than individual users.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
