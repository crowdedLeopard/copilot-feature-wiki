---
title: "PowerPoint desktop: choose the image model Copilot uses to create and edit images"
slug: "powerpoint-create-and-edit-images-with-the-model-of-your-choice-559478"
roadmapId: 559478
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in PowerPoint on desktop lets users pick the image model (GPT Image, Flux, MAI-Image or more) when creating or editing images. Launched; no admin action is required, but tell users and check your image-generation and Office privacy settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot in PowerPoint is available to Microsoft 365 Copilot (Basic) users and, as the full experience, to Microsoft 365 Copilot add-on holders (Microsoft Copilot overview). Which of these tiers gets the image model choice on desktop is not yet published."
audiences: ["m365-admin","change-adoption","security"]
tags: ["powerpoint","m365-copilot","model-selector","image-generation","microsoft-365-apps","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 559478"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559478"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Understanding AI functionality and models in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/plan/ai-models-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Whether supported Copilot image-generation experiences are allowed (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    kind: "learn"
  - title: "Whether supported Copilot image-generation experiences are allowed (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
videos: []
related: ["powerpoint-create-and-edit-images-with-the-model-of-your-choice-559477","powerpoint-create-and-edit-images-with-the-model-of-your-choice","m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint","group-policy"]
controls:
  - governs: "Whether supported Copilot image-generation experiences are allowed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot actions > Copilot image generation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/admin/policySettings/microsoft.copilot.imagegeneration"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Coverage of Copilot in PowerPoint not stated. Role such as AI Administrator. Beta API; tenant-level policies only. The request body sets value."
  - governs: "Whether connected experiences that analyse content, which Copilot features depend on, are available in Office on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy set to 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Broad control: when off, Copilot features are not available in PowerPoint. Not configured means available. Can also be set through Cloud Policy."
  - governs: "Which image models users may choose in Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no per-model image setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-06T23:15:10"
changes:
  - date: "2026-12-04"
    note: "New briefing for the desktop roadmap item: image model choice in Copilot in PowerPoint, with Microsoft's hosting statement for FLUX and the image-generation and Office privacy controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "50f063bd56b62ea902176cea21dd479e"
---

## What's changing

Copilot in PowerPoint on desktop lets users choose which model creates or edits their images. The roadmap item states that users can choose their preferred image model, "including OpenAI’s GPT Image, Black Forest Lab’s Flux and Microsoft’s MAI-Image and more", with "smart, dynamic selection", when creating or editing images with Copilot in PowerPoint or when generating a new presentation or page.

Microsoft Learn has no page for this feature yet, so its behaviour is known from the roadmap description, which presents the model as each user's choice. The Microsoft 365 Copilot release notes document part of it: under June 16, 2026 they list "MAI‑Image‑2‑Efficient is now available in Copilot in PowerPoint" for Windows, Mac and Web, saying "Copilot in PowerPoint now includes the MAI‑Image‑2‑Efficient model for image generation." The FLUX.2 Flex entry in the same release notes ("Users can now select FLUX.2 Flex when generating images in PowerPoint") is listed for the web only. Microsoft has not stated which model is selected before a user changes it.

This item (559478) covers the **Desktop** platform in the Worldwide (Standard Multi-Tenant) cloud. Its status is Launched, with a General Availability target of May CY2026. Microsoft lists the same feature for the web (559477) and for Mac (559479) as separate roadmap items, both In development.

## Why it matters

The feature is already launched, so desktop users who create images with Copilot in PowerPoint can meet a named model choice without any admin action. That puts a question in front of your security and privacy teams: which provider handles the prompt and image for each option? Microsoft documents an answer for FLUX (hosted on Azure by Microsoft, data does not leave Microsoft) and the roadmap calls MAI-Image Microsoft's own model, but Microsoft has not said which service runs the GPT Image option in PowerPoint.

The decision for an administrator is mainly communication: tell users what the choice means, decide whether you want a house model for brand consistency, and confirm that the tenant's image-generation and Office privacy settings say what you intend. Microsoft Learn documents no setting that restricts which image models users may pick, so any preference is guidance, not enforcement.

## Risk assessment

**Data exposure**
- Microsoft names Black Forest Labs FLUX as a model "hosted on Azure and provided to customers directly by Microsoft", offered under its Data Protection Addendum and Product Terms, and states "Data does not leave Microsoft" (Understanding AI functionality and models in Microsoft Online Services).
- That page does not say which service runs the GPT Image option in PowerPoint. Confirm this before telling users every option carries the same terms.

**Security & identity**
- No change described: the roadmap describes a model choice inside Copilot in PowerPoint, not a new sign-in, connection or permission.

**Autonomy & actions**
- No change in kind: Copilot still creates or edits images in the user's presentation at the user's request. Microsoft has not described how "smart, dynamic selection" picks a model.

**Change & support**
- Images may look different from one model to another. Expect help-desk questions about inconsistent visuals within a deck and requests for a preferred model.
- Microsoft Learn documents no admin setting that limits which image model users may pick (row 3 of the controls table).

## Cost and licensing

**Licence.** The Microsoft Copilot overview says users with Microsoft 365 Copilot (Basic) "can use Copilot in Word, Excel, PowerPoint, and OneNote", including editing presentations to add images, and that Microsoft 365 Copilot add-on holders get "the full experience". Copilot Chat (Basic) users do not have access to Copilot in PowerPoint. Some features are subject to fair use limits. Which tier gets the image model choice on desktop is not yet published.

**Meter.** Microsoft publishes no meter, credit rate or charge specific to choosing an image model in PowerPoint at the time of writing (December 2026).

**Indirect costs.** Admin time to check the settings in the controls table, and communication to PowerPoint users about the new choice.

## Scope

- **Platform:** PowerPoint on desktop (this item). Web (559477) and Mac (559479) are separate roadmap items.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Users:** people who use Copilot in PowerPoint; the licence tier that gets the model choice is not yet published.
- **Models named by the roadmap:** OpenAI's GPT Image, Black Forest Lab's Flux, Microsoft's MAI-Image "and more".
- **Surfaces:** creating or editing images with Copilot, and generating a new presentation or page.
- **Admin roles:** a role such as AI Administrator for Copilot settings in the Microsoft 365 admin center.
- **Rollout:** Launched, General Availability, target May CY2026. The release notes say Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation.

## Governance guidance

### Before rollout
- Check the **Copilot image generation** setting in the Microsoft 365 admin center (row 1) and record whether it allows image generation in your tenant.
- Check whether a Group Policy or Cloud Policy setting disables **Allow the use of connected experiences in Office that analyze content** (row 2); where it does, Copilot features are not available in PowerPoint at all.
- Ask your privacy team to review Microsoft's statement that Black Forest Labs FLUX is hosted by Microsoft, and to raise with Microsoft which service runs the GPT Image option.

### At rollout
- Tell PowerPoint desktop users that the image model is a choice and whether the organisation prefers one model for brand consistency.
- Brief the help desk that differing image styles in one deck may come from different model choices.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for new image models in PowerPoint and for any admin setting per image model.
- Re-check row 3 when Microsoft publishes Learn documentation for this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether supported Copilot image-generation experiences are allowed</strong><br><small>Tenant</small><br><small class="controls__note">Coverage of Copilot in PowerPoint not stated. Role such as AI Administrator. Beta API; tenant-level policies only. The request body sets value.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/policySettings/microsoft.copilot.imagegeneration</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, which Copilot features depend on, are available in Office on Windows</strong><br><small>User</small><br><small class="controls__note">Broad control: when off, Copilot features are not available in PowerPoint. Not configured means available. Can also be set through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy set to 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which image models users may choose in Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no per-model image setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Copilot image generation** is described on the Copilot settings page as allowing or preventing "supported image-generation experiences", and its Graph setting is named "Control access to Designer Image Generation". Microsoft has not listed Copilot in PowerPoint among the supported experiences, so do not rely on it alone to stop image creation in PowerPoint.
- The Graph API for that setting is in beta ("Use of these APIs in production applications is not supported"), supports tenant-level policies only, and needs the delegated permission CopilotPolicySettings.ReadWrite.
- The connected-experiences policy is a broad control, not a model-level switch: if it is not configured, these experiences are available; if it turns them off, Microsoft says Copilot features won't be available in PowerPoint. The same setting can be deployed through Cloud Policy instead of Group Policy.
- Managing Copilot settings needs a role such as AI Administrator.

## Open questions

- Which licence tier gets the image model choice in PowerPoint on desktop: Microsoft 365 Copilot (Basic), the add-on, or both? Watch the Microsoft 365 Copilot release notes.
- Which service runs the GPT Image option, and does it carry the terms Microsoft states for FLUX? Watch Understanding AI functionality and models in Microsoft Online Services.
- Does the **Copilot image generation** setting cover image creation in Copilot in PowerPoint? Watch the Copilot settings page.
- Will Microsoft add an admin setting that limits which image models users may choose, or sets the default model? Watch Message center.
- Which model is selected before a user chooses, and how does dynamic selection pick one?

<!-- rationale
risk: Low. The change adds a model choice to image creation users already have; Microsoft lists Black Forest Labs FLUX among models it hosts on Azure under its Data Protection Addendum and says data does not leave Microsoft.
cost: Low. Copilot in PowerPoint comes with Microsoft 365 Copilot (Basic) and the Microsoft 365 Copilot add-on; Microsoft publishes no separate charge for choosing an image model, so the known cost is communication and admin time.
impact: Low. Only PowerPoint desktop users who use Copilot to make images see the new choice, and each user decides whether to change the model.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits this optional image-model choice. | Found: action: "prepare"; defaultState: "user-opt-in"; "each user decides whether to change the model." The standard assigns review to an optional capability that changes nothing until a user chooses it. | Fix: Set action to "review": this is an optional image-model choice, not a required change to existing behaviour.
-->
