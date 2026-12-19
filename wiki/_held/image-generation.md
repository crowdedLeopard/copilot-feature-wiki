---
kind: "concept"
title: "AI image generation in Microsoft 365: who can create pictures with Copilot and Designer, and where to stop it"
slug: "image-generation"
summary: "Copilot and Designer create or edit images from a text prompt in Copilot Chat, Word, PowerPoint and agents. Administrators decide whether users may generate images, whether AI content carries watermarks, and whether Edge can generate themes."
created: "2026-12-04"
updated: "2026-12-04"
version: 2
tags: ["image-generation","m365-copilot","copilot-chat","cloud-policy","watermarking","admin-controls","model-selector","powerpoint","edge-for-business"]
covers: []
sources:
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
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
  - title: "Update copilotPolicySetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
  - title: "AIGenThemesEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled"
    kind: "learn"
  - title: "Add the image generator capability to your agent"
    url: "https://learn.microsoft.com/plugins/image-generator"
    kind: "learn"
  - title: "November 2026 announcements"
    url: "https://learn.microsoft.com/partner-center/announcements/2026-november"
    kind: "learn"
  - title: "Understanding AI functionality and models in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/plan/ai-models-overview"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel#version-1260259256-june-13,-2024"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#june-16,-2026"
    kind: "learn"
  - title: "Whether users can generate images with Designer in Microsoft 365 apps such as Word and PowerPoint (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images"
    kind: "learn"
related: ["m365-copilot-enable-watermarks-for-ai-generated-content-for-m365-copilot","powerpoint-create-and-edit-images-with-the-model-of-your-choice-559478","microsoft-edge-ai-theme-generator","cloud-policy","group-policy","declarative-agents","enterprise-data-protection"]
controls:
  - governs: "Whether supported Copilot image-generation experiences are allowed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot actions > Copilot image generation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Role such as AI Administrator. API: id microsoft.copilot.imagegeneration, body property value; beta, tenant-level only. Value 1 blocks access, 0 retains it. Not documented as the same switch as the UI."
  - governs: "Whether users can generate images with Designer in Microsoft 365 apps such as Word and PowerPoint"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Control access to Designer Image Generation"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Set to Enabled to block. Office Apps Administrator recommended; Security Administrator and Global Administrator also supported. API: id microsoft.copilot.imagegeneration, body property value; beta, tenant-level only."
  - governs: "Whether a visual or audio watermark is added to AI-generated video and audio"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Include a watermark when content from Microsoft 365 is generated or altered by AI"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks"
    api: null
    note: "Does not apply to images. Not available in GCC, GCC High or DoD."
  - governs: "Whether users can generate and apply AI themes in Microsoft Edge"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enables DALL-E themes generation"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled"
    api:
      kind: "other"
      call: "Registry value AIGenThemesEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled"
    note: "Enabled or not configured allows AI themes. Windows and macOS from version 122."
confidence: "medium"
dependents: 8
changes:
  - date: "2026-12-04"
    note: "New concept page on AI image generation: the Copilot and Designer image controls, watermarks and the Edge AI theme policy."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: the Copilot image generation control now lists its Graph API (value 1 blocks access), the Designer policy row links to the page that names it, and Cloud Policy roles now list Office Apps Administrator as recommended, with Security Administrator and Global Administrator also supported."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-19"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 74
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "baaab1cac2f71e0b872148e7891764d7"
---

## What it is

AI image generation is the Copilot capability that turns a typed prompt into a new picture, or changes an existing one. In Microsoft 365 it is delivered largely through Microsoft Designer, so one set of controls reaches several apps.

### Where users meet it

| Surface | What Microsoft documents |
|---|---|
| Copilot Chat | Admins manage whether users can generate images in Copilot Chat through Copilot actions. |
| Word, PowerPoint and Designer | The Designer image generation policy covers image generation in Microsoft 365 apps "that make use of Designer's capabilities". |
| Declarative agents | The image generator capability uses Designer and produces four images per prompt; users can view content credentials for each. |
| Microsoft Edge | The AI theme generator creates browser themes from a prompt, governed by its own browser policy. |

### Models and provenance

The images come from AI models. Microsoft lists Black Forest Labs FLUX among the models it hosts on Azure and provides directly, and states that for such models data does not leave Microsoft. See [Data residency](/concepts/data-residency/) and [Enterprise data protection](/concepts/enterprise-data-protection/) for the terms around them.

Every image generated or altered by AI in Microsoft 365 receives extra metadata, which might include the AI model used, the app and the time of generation, whether or not a visible watermark is applied.

## Why it matters

Image generation lets any user produce realistic pictures that can end up in documents, slides and external communications. The organisation remains responsible for following the Microsoft Enterprise AI Services Code of Conduct, including not generating or sharing deceptive AI content. The decisions an administrator takes here are whether users may generate images at all, and whether AI-generated media is visibly marked.

The controls are split across services. The Copilot image generation setting sits in the Microsoft 365 admin center; the Designer image generation policy lives in Cloud Policy; Edge themes follow a separate browser policy. Microsoft does not document that switching one off switches off the others, so a tenant that means to block AI images has to check each surface. Edge's AI themes are on when the policy is not configured.

## Cost and licensing

The image generator capability for declarative agents is available to Copilot Chat users with no metered usage or Microsoft 365 Copilot licence; availability still depends on the user's licence and tenant configuration.

For users without a Microsoft 365 Copilot licence, Microsoft applies fair use limits to some Copilot features, image generation among them. Microsoft sets and manages these limits; admins cannot view or adjust them, and Microsoft does not publish them. See [Copilot Credits](/concepts/copilot-credits/) for metered Copilot usage generally.

## Risks and limits

- **The Designer policy reads backwards.** To stop users generating images, "Control access to Designer Image Generation" is set to **Enabled**. An administrator who chooses Disabled expecting a block is misreading the setting.
- **Image watermarks are the user's choice.** The Cloud Policy watermark setting does not apply to images; each user turns image watermarks on in My Account. An organisation that needs visibly marked images cannot rely on that policy.
- **Watermark policy is not available in GCC, GCC High or DoD**, so government tenants cannot enforce video and audio watermarks through it.
- **The Graph API is beta and tenant-level only.** It does not support user-level or group-level policies, returns an error when the setting is scoped to a group-level policy, and Microsoft does not support beta APIs in production applications.
- **Edge AI themes are on unless disabled.** Leaving AIGenThemesEnabled not configured allows users to generate themes; the policy does not apply to profiles signed in with a Microsoft account.
- **Fair use limits are set by Microsoft.** Unlicensed users can reach image-generation limits that admins cannot view or adjust.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether supported Copilot image-generation experiences are allowed</strong><br><small>Tenant</small><br><small class="controls__note">Role such as AI Administrator. API: id microsoft.copilot.imagegeneration, body property value; beta, tenant-level only. Value 1 blocks access, 0 retains it. Not documented as the same switch as the UI.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can generate images with Designer in Microsoft 365 apps such as Word and PowerPoint</strong><br><small>Group</small><br><small class="controls__note">Set to Enabled to block. Office Apps Administrator recommended; Security Administrator and Global Administrator also supported. API: id microsoft.copilot.imagegeneration, body property value; beta, tenant-level only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Control access to Designer Image Generation <a href="https://learn.microsoft.com/copilot/manage/watermarks#watermarks-for-images" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a visual or audio watermark is added to AI-generated video and audio</strong><br><small>Group</small><br><small class="controls__note">Does not apply to images. Not available in GCC, GCC High or DoD.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Include a watermark when content from Microsoft 365 is generated or altered by AI <a href="https://learn.microsoft.com/copilot/manage/watermarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can generate and apply AI themes in Microsoft Edge</strong><br><small>User</small><br><small class="controls__note">Enabled or not configured allows AI themes. Windows and macOS from version 122.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enables DALL-E themes generation <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AIGenThemesEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Copilot settings in the Microsoft 365 admin center need an admin role such as AI Administrator; Global Reader can view but not change them. Office Apps Administrator is the recommended role for Cloud Policy; Security Administrator and Global Administrator are also supported roles. The Graph API needs the delegated CopilotPolicySettings.ReadWrite permission; application permissions are not supported.

**How they interact.** The Graph setting `microsoft.copilot.imagegeneration` is named "Control access to Designer Image Generation", the Cloud Policy setting. A Cloud Policy configuration can target all users or specific groups, but the API only reads and writes the tenant-level policy.

**User-side control.** Users turn on visible image watermarks themselves at My Account > Data and Privacy > Data options > Watermarks for AI-generated content. Metadata is added to images either way. See [Cloud Policy](/concepts/cloud-policy/) and [Group Policy](/concepts/group-policy/) for how those services deliver settings.

## What to check

- Open Copilot > Settings > Copilot actions in the Microsoft 365 admin center and confirm the Copilot image generation choice.
- Review Cloud Policy configurations for "Control access to Designer Image Generation", remembering that Enabled blocks image generation.
- Decide whether to enable "Include a watermark when content from Microsoft 365 is generated or altered by AI" for video and audio.
- Check whether AIGenThemesEnabled is set for Edge work profiles.
- Tell users that image watermarks are their own setting in My Account, if your policy expects them.

## Open questions

- Does the Copilot image generation setting in the Microsoft 365 admin center write the same value as the Cloud Policy "Control access to Designer Image Generation" setting, or are they separate switches?
- Can an administrator restrict which image models (such as FLUX) users choose in Copilot in PowerPoint?
- Which audit events, if any, record a user generating an image?

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: Image-generation audit events / absence: Which audit events, if any, record a user generating an image remains undocumented. | Found: The system automatically generates audit logs when a user interacts with Copilot, Cowork, or an AI application. For user interactions with Copilot or Cowork, this property contains *CopilotInteraction*. Designer | Copilot in Microsoft Designer. | Fix: Remove the final Open questions bullet, "Which audit events, if any, record a user generating an image?" Microsoft documents the applicable CopilotInteraction event class and explicitly includes Designer among AppHost scenarios at https://learn.microsoft.com/purview/audit-copilot. This does not establish an image-generation-specific event or success field. | Source: https://learn.microsoft.com/purview/audit-copilot
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: Image watermarks; Governance controls: User-side control / admin-path: Users turn on visible image watermarks at My Account > Data and Privacy > Data options > Watermarks for AI-generated content. | Found: your users will be able to turn on watermarks for images by going to **My Account** > **Data and Privacy** > **Data options** > **Watermarks for AI-generated content** | Fix: Retain the cited path and add: "Microsoft's July 1, 2026 Copilot release notes instead describe Settings & Privacy > Privacy > Data options at My Account." Cite https://learn.microsoft.com/copilot/improve/release-notes#july-01,-2026; its alternative path was independently read in this run. | Source: https://learn.microsoft.com/copilot/manage/watermarks
- [contradicted, minor] What to check: Final bullet / consistency: Every control the What to check checklist asks readers to review has a controls-table row. | Found: Checklist: "Tell users that image watermarks are their own setting in My Account, if your policy expects them." The table has generation, video/audio watermark and Edge theme controls, but no user-side image-watermark row. | Fix: Remove the final What to check bullet beginning "Tell users that image watermarks"; retain the existing explanation and path in Governance controls: User-side control. Do not add a control row.
-->
