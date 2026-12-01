---
title: "PowerPoint for Mac: choose the image model Copilot uses to create and edit images"
slug: "powerpoint-create-and-edit-images-with-the-model-of-your-choice"
roadmapId: 559479
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in PowerPoint for Mac is planned to let users pick GPT Image, Flux or Auto when creating or editing images. No admin action is required; tell Mac users, and check what your image-generation and Office for Mac privacy settings allow."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot in PowerPoint is available to Microsoft 365 Copilot (Basic) users and, in full, to Microsoft 365 Copilot add-on holders (Microsoft Copilot overview). Which of these tiers gets the image model choice on Mac is not yet published."
audiences: ["m365-admin","change-adoption","security"]
tags: ["powerpoint","m365-copilot","macos","model-selector","cloud-policy","microsoft-365-apps"]
sources:
  - title: "Understanding AI functionality and models in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/plan/ai-models-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 559479"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559479"
    kind: "roadmap"
  - title: "Whether supported Copilot image-generation experiences are allowed (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    kind: "learn"
videos: []
related: ["m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","cloud-policy"]
controls:
  - governs: "Whether supported Copilot image-generation experiences are allowed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot actions > Copilot image generation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    api: null
    note: "Documented for supported experiences and for Copilot Chat; coverage of PowerPoint for Mac is not stated. Role such as AI Administrator."
  - governs: "Whether connected experiences that analyse content, which Copilot features depend on, are available in Office for Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Broad control: FALSE makes Copilot features unavailable in certain apps. Set via defaults, a Configuration Profile or MDM. Cloud Policy needs Office Apps Administrator."
  - governs: "Which image models users may choose in Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no per-model image setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-01"
    note: "New briefing for the Mac roadmap item: image model choice in Copilot in PowerPoint, with Microsoft's hosting statement for FLUX and the image-generation and Office for Mac privacy controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 43
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "92caa7025b3e0efeacbe8eded6bffe35"
---

## What's changing

Copilot in PowerPoint for Mac is planned to let users choose which image model it uses. The roadmap item states that users can pick OpenAI's GPT Image, Flux, or **Auto** ("smart, dynamic selection") when creating or editing images with Copilot in PowerPoint, or when generating a new presentation or page.

Microsoft Learn does not describe the Mac version of this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap presents the model as each user's choice; Microsoft has not said which option is selected before a user changes it. The closest documented step is on the web: the Microsoft 365 Copilot release notes for June 16, 2026 say "Users can now select FLUX.2 Flex when generating images in PowerPoint", under an entry for PowerPoint on the web for Microsoft 365 Copilot.

This item (559479) covers the **Mac** platform in the Worldwide (Standard Multi-Tenant) cloud. Its status is In development, with a General Availability target of May CY2026, a target that has passed without the status moving. Microsoft lists the same feature for the web (559477, In development) and for desktop (559478, Launched) as separate roadmap items.

## Why it matters

The new choice puts a named model in front of users, and with it a question your security and privacy teams may be asked: where do the prompts and images go? Microsoft's own answer for FLUX is documented: it is one of the models "hosted on Azure and provided to customers directly by Microsoft", offered under Microsoft's Data Protection Addendum (DPA) and Product Terms, and "Data does not leave Microsoft". Microsoft classes it as a Microsoft-hosted model rather than an AI subprocessor, so the **AI providers operating as Microsoft subprocessors** setting used for Anthropic models is not where Flux is described.

If nobody acts, Mac users who already use Copilot to create images in PowerPoint get a model choice when the feature reaches them. Expect questions about why images differ between models and which one the organisation prefers. The decision for an administrator is mainly communication, plus confirming that the general image-generation and Office for Mac privacy settings say what you intend.

## Risk assessment

**Data exposure**
- Prompts and slide content sent for image generation go to the chosen model. Microsoft names Black Forest Labs FLUX as a model it hosts on Azure under its DPA and Product Terms, and states that data does not leave Microsoft (Understanding AI functionality and models in Microsoft Online Services).
- The same page gives Azure OpenAI as its other example of a Microsoft-hosted model; Microsoft has not stated on that page which service runs the GPT Image option in PowerPoint. Confirm this before telling users that every option carries the same terms.

**Security & identity**
- No change: the roadmap describes a model choice inside an existing Copilot feature, with no new sign-in, connection or permission.

**Autonomy & actions**
- No change in kind: Copilot still creates or edits images in the user's presentation at the user's request. **Auto** lets Copilot pick the model; Microsoft has not described how it chooses.

**Change & support**
- Images may look different from one model to another, and from what users saw before. Expect help-desk questions about inconsistent visuals across a deck, and a request for a house model.
- Microsoft Learn documents no admin setting that limits which image model users may pick (row 3 of the controls table), so any preference is guidance to users, not enforcement.

## Cost and licensing

**Licence.** The Microsoft Copilot overview says users with Microsoft 365 Copilot (Basic) "can use Copilot in Word, Excel, PowerPoint, and OneNote", including editing presentations to add images, and that Microsoft 365 Copilot add-on holders get "the full experience". It also says some features are subject to fair use limits. The FLUX.2 Flex release note for the web is headed "for Microsoft 365 Copilot". Which tier gets the image model choice on Mac is not yet published.

**Meter.** Microsoft publishes no meter, credit rate or charge specific to choosing an image model in PowerPoint at the time of writing (December 2026).

**Indirect costs.** Admin time to check the settings in the controls table, and communication to Mac users about the new choice.

## Scope

- **Platform:** PowerPoint for Mac (this item). Web and desktop are separate roadmap items.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Users:** people who use Copilot in PowerPoint; the licence tier that gets the model choice is not yet published.
- **Models named by the roadmap:** OpenAI's GPT Image, Flux, and Auto.
- **Surfaces:** creating or editing images with Copilot, and generating a new presentation or page.
- **Admin roles:** AI Administrator for Copilot settings in the Microsoft 365 admin center; Office Apps Administrator (recommended) for Cloud Policy in the Microsoft 365 Apps admin center.
- **Rollout:** In development, target May CY2026, General Availability.

## Governance guidance

### Before rollout
- Check the **Copilot image generation** setting in the Microsoft 365 admin center (row 1) and record whether it allows image generation in your tenant.
- Check whether any Cloud Policy configuration or Mac configuration profile sets **Allow the use of connected experiences in Office that analyze content** or OfficeExperiencesAnalyzingContentPreference to FALSE (row 2); where it does, Copilot features may not be available in PowerPoint for Mac at all.
- Ask your privacy team to review Microsoft's statement that Black Forest Labs FLUX is hosted by Microsoft under its DPA, and to raise with Microsoft which service runs the GPT Image option.

### At rollout
- Tell Mac users of PowerPoint that the image model is a choice, what **Auto** means, and whether the organisation prefers one model for brand consistency.
- Brief the help desk that differing image styles in one deck may come from different model choices.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for a Mac entry and for any admin setting per image model.
- Re-check row 3 when Microsoft publishes Mac documentation for this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether supported Copilot image-generation experiences are allowed</strong><br><small>Tenant</small><br><small class="controls__note">Documented for supported experiences and for Copilot Chat; coverage of PowerPoint for Mac is not stated. Role such as AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, which Copilot features depend on, are available in Office for Mac</strong><br><small>User</small><br><small class="controls__note">Broad control: FALSE makes Copilot features unavailable in certain apps. Set via defaults, a Configuration Profile or MDM. Cloud Policy needs Office Apps Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which image models users may choose in Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no per-model image setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Copilot image generation** is described on the Copilot settings page as allowing or preventing "supported image-generation experiences", and the Copilot overview describes it as managing whether users can generate images in Copilot Chat. Microsoft has not listed Copilot in PowerPoint for Mac among the supported experiences, so do not rely on it alone to stop image creation in PowerPoint for Mac.
- The Office for Mac preference is a broad control: setting it to FALSE turns off connected experiences that analyse content, and Microsoft warns that Copilot features then "won’t be available to your users in certain apps". It is not a model-level switch. When enforced through a Configuration Profile or MDM, users cannot change it; Cloud Policy settings take precedence over preference settings.
- Managing Copilot settings needs a role such as AI Administrator; creating Cloud Policy configurations needs Office Apps Administrator (recommended), Security Administrator or Global Administrator.

## Open questions

- Which licence tier gets the image model choice in PowerPoint for Mac: Microsoft 365 Copilot (Basic), the add-on, or both? Watch the Microsoft 365 Copilot release notes.
- Which service runs the GPT Image option, and does it carry the same terms Microsoft states for FLUX (hosted on Azure, data does not leave Microsoft)? Watch Understanding AI functionality and models in Microsoft Online Services.
- Does the **Copilot image generation** setting cover image creation in PowerPoint for Mac? Watch the Copilot settings page.
- Will Microsoft add an admin setting that limits which image models users may choose, or sets the default model? Watch Message center.
- Which option is selected before a user chooses, and how does **Auto** pick a model?

<!-- rationale
risk: Low. Microsoft lists Black Forest Labs FLUX among models it hosts on Azure under its Data Protection Addendum and says data does not leave Microsoft; the picker changes which model draws the image, not what Copilot can reach.
cost: Low. Copilot in PowerPoint comes with Microsoft 365 Copilot (Basic) and the Microsoft 365 Copilot add-on; Microsoft publishes no separate charge for choosing an image model, so the known cost is communication and admin time.
impact: Low. Only PowerPoint for Mac users who use Copilot to make images see the new choice, and each user decides whether to change the model.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Prompts and slide content sent for image generation go to the chosen model. | Found: Searched: Copilot PowerPoint image prompts slide content chosen model processing GPT Image Flux. Read AI models overview, Copilot overview and release-note excerpts; none describes the image picker's routing of slide content to the selected model. | Fix: Remove 'Prompts and slide content sent for image generation go to the chosen model.' Retain the separately supported statement about Microsoft's hosting of FLUX.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The image-model choice introduces no new sign-in. | Found: Searched: PowerPoint image no new permissions; PowerPoint Mac GPT Image Flux Auto image model choose default admin control licensing cost. Read roadmap, Copilot overview and release-note excerpts; none states sign-in behaviour for this picker. | Fix: Replace the Security & identity bullet with 'The roadmap describes a model choice inside Copilot in PowerPoint.' Do not assert unchanged sign-in requirements.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The image-model choice introduces no new connection. | Found: Searched: PowerPoint image no new permissions; PowerPoint Mac GPT Image Flux Auto image model choose default admin control licensing cost. Read roadmap, Copilot overview and release-note excerpts; none states connection requirements for this picker. | Fix: Use the replacement Security & identity bullet 'The roadmap describes a model choice inside Copilot in PowerPoint.' Remove the assertion that there is no new connection.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The image-model choice introduces no new permission. | Found: Searched: PowerPoint image no new permissions; PowerPoint Mac GPT Image Flux Auto image model choose default admin control licensing cost. Read roadmap, Copilot overview and release-note excerpts; none states permission requirements for this picker. | Fix: Use the replacement Security & identity bullet 'The roadmap describes a model choice inside Copilot in PowerPoint.' Remove the assertion that there is no new permission.
- [contradicted, blocker] controls[0].api / absence: Automation for the Copilot image-generation control is not yet documented. | Found: Update ... Update the properties of a copilotPolicySetting object. ... microsoft.copilot.imagegeneration | Control access to Designer Image Generation | Fix: Replace controls[0].api with kind 'graph', call 'PATCH /beta/copilot/admin/policySettings/microsoft.copilot.imagegeneration', docs 'https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update'. Add to the note: 'Preview API; production use is not supported. Only tenant-level policies are supported. The request body sets value; policyId is optional.' Cite https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting for the supported identifier. Retain the qualification about unconfirmed PowerPoint for Mac coverage. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / applicability: The AI providers operating as Microsoft subprocessors setting is used for Anthropic models. | Found: Select AI providers operating as Microsoft subprocessors. ... under Available subprocessors for your organization, select Anthropic, and Save. | Fix: Add https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor to sources for the statement that this setting is used for Anthropic models. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [supported, minor] controls[1].ui / admin-path: The Mac content-analysis policy can be configured through Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Configure Settings page, select the policies that you want to include in the policy configuration. | Fix: The pre-check's missing labels are documented on the already cited Cloud Policy overview, and the control itself is on the cited Mac privacy page. Expand the path to 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content' to include the omitted heading and introductory wizard page. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[1].note; Governance guidance; Governance controls / applicability: Disabling connected experiences that analyse content makes Copilot unavailable in certain apps, including current PowerPoint for Mac. | Found: If you turn off connected experiences that analyze your content ... Microsoft Copilot features won't be available ... PowerPoint ... This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy#microsoft-copilot-and-privacy-controls-for-connected-experiences to sources for the PowerPoint-for-Mac-specific applicability statement. | Source: https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy#microsoft-copilot-and-privacy-controls-for-connected-experiences
- [unsupported, minor] rationale: risk / behaviour: The picker changes which model draws the image, not what Copilot can reach. | Found: Searched: Copilot PowerPoint image prompts slide content chosen model processing GPT Image Flux; PowerPoint image no new permissions. Read roadmap, AI models overview, Copilot overview and release-note excerpts; none establishes unchanged data reach for this image picker. | Fix: Remove '; the picker changes which model draws the image, not what Copilot can reach' from the risk rationale. Keep the verified FLUX hosting and data-protection statement and the Low judgement.
-->
