---
title: "Microsoft 365 Copilot: watermarks on AI-generated video, audio and images"
slug: "m365-copilot-enable-watermarks-for-ai-generated-content-for-m365-copilot"
roadmapId: 547831
topic: "m365-copilot"
products: ["Microsoft Clipchamp","Microsoft Copilot (Microsoft 365)"]
summary: "Admins can add a visible or spoken watermark to video and audio that users generate or alter with AI in Microsoft 365, through a Cloud Policy setting that is off until enabled. Image watermarks are each user's choice."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Watermarking is set through Cloud Policy, which Microsoft says supports most Microsoft 365 subscription plans that include Microsoft 365 Apps (Microsoft 365 operated by 21Vianet is not supported). The watermarks page names no separate licence or charge for watermarks."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["watermarking","m365-copilot","clipchamp","cloud-policy","audio-overview","image-generation","microsoft-365-apps"]
sources:
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Update copilotPolicySetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Add the image generator capability to your agent"
    url: "https://learn.microsoft.com/plugins/image-generator"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 547831"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547831"
    kind: "roadmap"
videos: []
related: ["cloud-policy","microsoft-clipchamp-copilot-video-creation-updates","m365-copilot-create-videos-in-the-clipchamp-start-page"]
controls:
  - governs: "Whether a visual or audio watermark is added to AI-generated video and audio"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Include a watermark when content from Microsoft 365 is generated or altered by AI"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks"
    api: null
    note: "Enabled adds watermarks; Disabled or Not configured adds none. Not available in GCC, GCC High or DoD. Office Apps Administrator recommended."
  - governs: "Whether users can generate images with Designer image generation"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Control access to Designer Image Generation"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks"
    api: null
    note: "Enabled stops image generation in Microsoft Designer and Designer-based features in apps such as Word and PowerPoint. No group-scoped API is documented; a preview Graph API supports this setting only at tenant level."
  - governs: "Organisation-wide enforcement of watermarks on AI-generated images"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents image watermarks as a setting each user turns on in My Account."
confidence: "high"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-28T22:45:03"
changes:
  - date: "2026-12-04"
    note: "New briefing: the Cloud Policy watermark setting for AI video and audio, the per-user image setting and the Designer image generation block."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the video watermark description, provenance and data-exposure wording; replaced the claim that no Cloud Policy API exists with the preview, tenant-only Graph API for the Designer setting; trimmed checklist steps without control rows."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 77
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "464e139323c5bdf8a313c6c8ecb30901"
---

## What's changing

Administrators can now have Microsoft 365 add a watermark to video and audio content that users generate or alter with AI. Microsoft's examples are a visual watermark on a video generated with Clipchamp and an audio watermark on an audio overview that Copilot generates from a Word document.

The watermark is off until an administrator turns it on: Microsoft's page says you need to set the **Include a watermark when content from Microsoft 365 is generated or altered by AI** policy to **Enabled** in Cloud Policy, and that with **Disabled** or **Not configured** no visual or audio watermark is added. On video, the watermark appears throughout, shown in Microsoft's example as the words "AI-Generated" and in some cases as the Copilot icon in the bottom right corner. On audio, a voice says "This audio is generated by AI." at the beginning or the end. The placement and wording cannot be customised.

Images work differently. The policy does not apply to them; each user can turn on watermarks for images in My Account, and once they do, new or altered images from Microsoft Designer or image generation in Word and PowerPoint carry a visual watermark. Separately, Microsoft says provenance information (for example which AI model and app produced the content and when) is added to the metadata of AI-generated content whether or not watermarks are on; a note on the same page says this is currently added only to images, with no time frame for video and audio.

The roadmap item is **Launched** (General Availability), with a target of February CY2026, for the Worldwide cloud on Android, Desktop, iOS, Mac and Web. The Microsoft 365 Copilot release notes list it among updates released between June 17, 2026, and July 01, 2026.

## Why it matters

This is a disclosure control for organisations that publish or share AI-generated media: training videos made in Clipchamp, audio overviews sent to colleagues or customers. Enabling it puts the disclosure in the content itself rather than relying on each author to label it, which supports the obligation Microsoft places on customers under the Microsoft Enterprise AI Services Code of Conduct not to share deceptive AI content.

If nobody acts, video and audio stay unwatermarked, as today. The decision is mainly a communications and policy one: once enabled, AI-generated video carries a watermark whose placement and wording cannot be customised, which some teams producing external material will notice. For images, Microsoft's watermarks page leaves the watermark to each user; the admin option it gives is to block Designer image generation, so a labelling rule for images rests on users choosing the setting.

## Risk assessment

**Data exposure**
- The watermark adds a visible or spoken disclosure to AI-generated or altered content.
- Provenance metadata (model, app, time of generation) is added to AI-generated images whether or not watermarks are on, according to Microsoft's page. Expect it to travel with images shared outside the organisation.

**Security & identity**
- No change: the policy is set by an Office Apps Administrator (recommended), Security Administrator or Global Administrator in the Microsoft 365 Apps admin center, as for any Cloud Policy setting.

**Autonomy & actions**
- No change: the feature adds a mark to content a user has already asked AI to produce.

**Change & support**
- Once enabled, authors cannot move or reword the watermark, so expect questions from teams producing external video.
- Image watermarks depend on each user; Microsoft's page and the release notes give different routes to the user setting (see Open questions), which may confuse help desk guidance.
- The policy isn't available to GCC, GCC High or DoD customers, according to Microsoft's page.

## Cost and licensing

- **Licence:** the watermarks page names no licence for watermarking. The setting is applied through Cloud Policy, which the [Cloud Policy overview](https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy) says supports most Microsoft 365 subscription plans that include Microsoft 365 Apps; Microsoft 365 operated by 21Vianet is not supported. The content itself comes from features (Clipchamp, Copilot audio overviews, Designer) that carry their own licensing.
- **Meter:** no meter or charge is published for watermarks on the [watermarks page](https://learn.microsoft.com/copilot/manage/watermarks).
- **Indirect costs:** admin time to add the setting to a policy configuration, and communication to content authors.

## Scope

- **Content:** video and audio generated or altered with AI in Microsoft 365 (admin policy); images (per-user setting).
- **Who it applies to:** a Cloud Policy configuration can apply to all users, specific Microsoft Entra groups, or anonymous users of Office for the web; Cloud Policy applies only to user objects with a supported licence.
- **Roles:** Office Apps Administrator (recommended), Security Administrator or Global Administrator can manage Cloud Policy.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). Microsoft's page says the policy isn't available to GCC, GCC High or DoD customers.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the roadmap.
- **Out of scope:** the admin policy does not apply to images; placement and wording of the watermark cannot be customised.

## Governance guidance

### Before rollout
- Decide with legal, communications and brand owners whether AI-generated video and audio should carry a watermark, and for which groups.
- Identify the Entra groups that produce AI video in Clipchamp or audio overviews, if you plan to target the policy rather than apply it to all users.
- Confirm that whoever will set the policy holds the Office Apps Administrator role in the Microsoft 365 Apps admin center.

### At rollout
- Set **Include a watermark when content from Microsoft 365 is generated or altered by AI** to **Enabled** in a Cloud Policy configuration scoped to the chosen users or groups.
- Set **Control access to Designer Image Generation** to **Enabled** for groups that should not generate images at all.

### After rollout
- Generate a test video in Clipchamp and an audio overview from a Word document to confirm the watermark appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a visual or audio watermark is added to AI-generated video and audio</strong><br><small>Group</small><br><small class="controls__note">Enabled adds watermarks; Disabled or Not configured adds none. Not available in GCC, GCC High or DoD. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Include a watermark when content from Microsoft 365 is generated or altered by AI <a href="https://learn.microsoft.com/copilot/manage/watermarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can generate images with Designer image generation</strong><br><small>Group</small><br><small class="controls__note">Enabled stops image generation in Microsoft Designer and Designer-based features in apps such as Word and PowerPoint. No group-scoped API is documented; a preview Graph API supports this setting only at tenant level.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Control access to Designer Image Generation <a href="https://learn.microsoft.com/copilot/manage/watermarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide enforcement of watermarks on AI-generated images</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents image watermarks as a setting each user turns on in My Account.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both admin settings live in Cloud Policy, which Microsoft says is the only place the watermark policy is available. Cloud Policy settings take precedence over Group Policy on Windows Server. Microsoft Learn documents no API for the watermark policy or for group-scoped Designer configurations at the time of writing (December 2026). Microsoft documents a preview, tenant-only API for the Designer setting: PATCH /beta/copilot/admin/policySettings/microsoft.copilot.imagegeneration; the request body sets value ([Update copilotPolicySetting](https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update), [copilotPolicySetting resource type](https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting)). The beta API is not supported for production use. Image watermarks are a per-user choice; the admin setting Microsoft's page gives for AI images is blocking Designer image generation, which stops generation rather than labelling it. Changes to policy configurations are recorded in the Microsoft Purview audit log when auditing is enabled.

## Open questions

- Which route do users follow to turn on image watermarks: My Account > Data and Privacy > Data options (the watermarks page) or Settings & Privacy > Privacy > Data options (the release notes)? Watch the watermarks page.
- When will provenance metadata be added to video and audio content, which Microsoft says has no time frame yet?
- Will Microsoft publish an admin policy to enforce watermarks on AI-generated images, rather than leaving it to each user?
- Does the watermark policy apply to Clipchamp and audio overviews on the web without an Office app restart, given Cloud Policy applies most settings when an Office app restarts?
- Will the policy become available to GCC, GCC High and DoD tenants?

<!-- rationale
risk: Low. This is a transparency control: left at its default, no watermark is added to video or audio and today's behaviour continues, so nothing new is exposed.
cost: Low. The only cost the sources show is admin time to set one Cloud Policy setting; the watermarks page names no separate licence or charge for watermarking.
impact: Low. Nothing changes for users until an admin enables the policy; after that, people who create AI video or audio overviews see or hear the watermark.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The watermark setting is reached in Microsoft 365 Apps admin center through Customization > Policy Management > policy configuration > Choose the scope > Configure Settings. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Choose the scope page ... On the Configure Settings page, select the policies | Fix: In controls[0].ui.path and the rendered table, clarify the documented creation route: 'Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Include a watermark when content from Microsoft 365 is generated or altered by AI'. https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy supplies the route; https://learn.microsoft.com/copilot/manage/watermarks supplies the final setting. Both are already cited. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Designer generation setting is reached in Microsoft 365 Apps admin center through Customization > Policy Management > policy configuration > Choose the scope > Configure Settings. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Choose the scope page ... On the Configure Settings page, select the policies | Fix: In controls[1].ui.path and the rendered table, clarify the documented creation route: 'Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Control access to Designer Image Generation'. https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy supplies the route; https://learn.microsoft.com/copilot/manage/watermarks supplies the final setting. Both are already cited. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
