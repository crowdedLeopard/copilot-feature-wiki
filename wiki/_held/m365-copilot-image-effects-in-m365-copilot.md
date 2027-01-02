---
title: "Microsoft 365 Copilot: image effects for generated and uploaded images in Create and Copilot Chat"
slug: "m365-copilot-image-effects-in-m365-copilot"
roadmapId: 502844
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot adds a set of image effects users can apply to AI-generated or uploaded images in Create or Copilot Chat. It is launched, Microsoft documents no setting for the effects themselves, and the main task is telling users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "The Microsoft 365 Copilot service description says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot licence. Microsoft has not published a licence requirement specific to image effects, including in Copilot Chat."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["m365-copilot","copilot-chat","copilot-create","image-generation","cloud-policy"]
sources:
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 502844"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502844"
    kind: "roadmap"
  - title: "Update copilotPolicySetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/release-notes#march-24,-2026"
    kind: "learn"
videos: []
related: ["m365-copilot-scatter-image-effect-in-m365-copilot","image-generation","cloud-policy"]
controls:
  - governs: "Whether users can use image effects or other individual built-in Create features"
    scope: "tenant"
    ui: null
    api: null
    note: "The Copilot settings page says built-in Create features aren't configured individually."
  - governs: "Whether users can use supported Copilot image-generation experiences"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot actions > Copilot image generation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Designer automation uses id microsoft.copilot.imagegeneration and body property value; beta preview, tenant-level only. Its mapping to this admin-center switch and its reach over uploaded-image effects are not documented."
  - governs: "Whether users can generate images with Designer in Microsoft 365 apps"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Control access to Designer Image Generation"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Enabled stops users generating images by using AI in Microsoft 365 (Designer, Word, PowerPoint). Office Apps Administrator recommended; Security Administrator and Global Administrator also supported."
confidence: "medium"
created: "2026-12-05"
updated: "2027-01-02"
roadmapModified: "2026-03-10T23:00:58"
changes:
  - date: "2026-12-05"
    note: "New briefing: image effects in Create and Copilot Chat, with the Copilot image generation setting, the Designer Image Generation policy and its Graph call, and the licence note for Create."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2027-01-02"
    note: "Corrected: the Copilot image generation row now gives the Graph Designer setting call; Why it matters and the first checklist step reworded to the roadmap; Cloud Policy roles and path corrected; release notes added as a source."
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "acfaeb5dc8694ce37bc939487d5fee18"
---

## What's changing

Microsoft 365 Copilot gains a set of image effects. The roadmap item states that users can apply them to AI-generated images or to images they upload, in the Create experience or directly in Copilot Chat. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The effects are something each user chooses to apply. The Learn page for Copilot settings in the Microsoft 365 admin center says built-in Create features aren't configured individually, and Microsoft documents no setting for image effects on their own.

The roadmap item is Launched for General Availability, with a target of October CY2025, on Android, Desktop, iOS, Mac and Web in the Worldwide (Standard Multi-Tenant) cloud. A later roadmap item adds a Scatter effect to the same editor; see [Scatter effect in the image editor](/features/m365-copilot-scatter-image-effect-in-m365-copilot/).

## Why it matters

For most tenants this is a cosmetic addition to image tools users already have. The roadmap describes effects applied to an image the user has generated or uploaded; it does not describe a new data source.

If nobody acts, the effects are there for users of Create and Copilot Chat to apply or ignore. Tenants that restrict AI image generation should note that the roadmap says the effects also work on uploaded images, and Microsoft has not said whether the **Copilot image generation** setting or the **Control access to Designer Image Generation** policy removes them.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes effects applied to an image the user already has, and no new data source.

**Security & identity**
- No change: Microsoft describes no new permission, sign-in or connection for the effects.

**Autonomy & actions**
- No change: the user selects an effect; the roadmap describes nothing applied without the user choosing it.

**Change & support**
- Users get new options in Create and in Copilot Chat. Built-in Create features aren't configured individually, so an organisation that wants to withhold the effects has no switch documented for them. The two image-generation controls in the table are documented for image generation, and their reach over effects on uploaded images is not documented.
- Microsoft's watermarks page says information is added to the metadata of images users generate or alter by using AI in Microsoft 365, and that users can turn on a visible watermark for images in My Account. Whether an image effect counts as altering an image by using AI is not stated.

## Cost and licensing

- **Licence:** the Microsoft 365 Copilot service description says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot licence. Whether image effects count as one of those features, and whether Copilot Chat users without that licence see them, is not yet published.
- **Indirect cost:** a short note to users and the service desk.

## Scope

- **Users:** people using Create or Copilot Chat, subject to the licence note under Cost and licensing.
- **Platforms:** the roadmap item lists Android, Desktop, iOS, Mac and Web.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Roles:** the Copilot settings page names AI Administrator as an appropriate role for Copilot settings in the Microsoft 365 admin center; Global Reader can view but not change them. Office Apps Administrator is recommended for managing Cloud Policy; Security Administrator and Global Administrator are also supported.
- **Rollout:** Launched, against a target of October CY2025.

## Governance guidance

### Before rollout
- Tell the service desk that users can apply image effects in Create or directly in Copilot Chat.
- Decide whether the **Copilot image generation** setting and the **Control access to Designer Image Generation** policy match your policy on AI-generated images, noting that Microsoft has not said whether either removes image effects.

### At rollout
- Confirm with a test account that holds your users' licence whether image effects appear in Create and in Copilot Chat.

### After rollout
- Watch the Microsoft 365 Copilot release notes and the Copilot settings page for a control over individual Create features.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use image effects or other individual built-in Create features</strong><br><small>Tenant</small><br><small class="controls__note">The Copilot settings page says built-in Create features aren't configured individually.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can use supported Copilot image-generation experiences</strong><br><small>Tenant</small><br><small class="controls__note">Designer automation uses id microsoft.copilot.imagegeneration and body property value; beta preview, tenant-level only. Its mapping to this admin-center switch and its reach over uploaded-image effects are not documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can generate images with Designer in Microsoft 365 apps</strong><br><small>Group</small><br><small class="controls__note">Enabled stops users generating images by using AI in Microsoft 365 (Designer, Word, PowerPoint). Office Apps Administrator recommended; Security Administrator and Global Administrator also supported.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings › Control access to Designer Image Generation <a href="https://learn.microsoft.com/copilot/manage/watermarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Changing Copilot settings in the Microsoft 365 admin center needs an appropriate admin role such as AI Administrator; Global Reader can view but not change them. Office Apps Administrator is recommended for managing Cloud Policy; Security Administrator and Global Administrator are also supported.

The Microsoft Graph copilotPolicySetting API is in preview under /beta, supports only tenant-level policies and lists the image-generation identifier as **Control access to Designer Image Generation**; group-scoped Cloud Policy configurations are not reached through it. The watermarks page says that policy affects Microsoft Designer and image generation in Microsoft 365 apps such as Word and PowerPoint that use Designer's capabilities. Microsoft Graph's Tenant Configuration Management reference says the same setting controls tenant access to Designer Image Generation in AppChat, BizChat, Copilot Visual Creator, and compliant web Copilot experiences. Neither image-generation control is documented to cover effects applied to uploaded images.

## Open questions

- Do image effects count as AI-powered features of the Create module, so that only Microsoft 365 Copilot licence holders get them? Watch the Microsoft 365 Copilot service description.
- Do users of Copilot Chat without a Microsoft 365 Copilot licence see image effects in Chat? Watch the Microsoft 365 Copilot release notes.
- Does turning off **Copilot image generation**, or enabling **Control access to Designer Image Generation**, also remove image effects on uploaded images? Watch the Copilot settings page on Microsoft Learn.
- Does applying an effect add AI provenance information to an image's metadata, or a watermark where the user has turned watermarks on? Watch the watermarks page on Microsoft Learn.

<!-- rationale
risk: Low. The roadmap describes visual effects a user chooses to apply to an image they already generated or uploaded; it describes no new data source or action.
cost: Low. Create's AI-powered features need a Microsoft 365 Copilot licence; no licence or charge specific to image effects is published, so the known cost is communication time.
impact: Low. Only people who edit images in Create or Copilot Chat notice the new effects, and only when they choose to use them.
-->

<!-- verifier-findings (2027-01-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Governance controls table / command: PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id} is the automation for the row's group-scoped Designer control. | Found: The setting 'microsoft.copilot.copilotchatpinning' is scoped to a group-level policy, which is not supported by this endpoint. Only tenant-level policy settings are supported. | Fix: Set controls[2].api to null and add to its note: 'The copilotPolicySetting Graph endpoint supports tenant-level policies only; it cannot update this row's group-scoped Cloud Policy configuration.' Keep the group-scoped UI. The existing Governance controls prose already states the endpoint's limitation. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Designer policy is reached in Microsoft 365 Apps admin center through Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Control access to Designer Image Generation. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page ... On the Choose the scope page ... On the Configure Settings page, select the policies | Fix: Include the omitted page heading: 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Control access to Designer Image Generation'. The Cloud Policy overview gives the route; the already-cited watermarks page gives the final policy. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
