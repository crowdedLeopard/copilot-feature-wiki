---
title: "PowerPoint on the web: choose the image model Copilot uses to create and edit images"
slug: "powerpoint-create-and-edit-images-with-the-model-of-your-choice-559477"
roadmapId: 559477
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in PowerPoint on the web is planned to let users pick GPT Image, Flux or Auto when creating or editing images and generating presentations. Admins should test whether the Copilot image generation setting covers it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Copilot in PowerPoint is usable without the Microsoft 365 Copilot add-on (Basic) and in full with it (Premium), per the Microsoft Copilot overview. Which of these includes the image model choice is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","m365-copilot","model-selector","image-generation","m365-admin-center","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap item 559477"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559477"
    kind: "roadmap"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Update copilotPolicySetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Understanding AI functionality and models in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/plan/ai-models-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
videos: []
related: ["m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint","m365-copilot-copilot-can-edit-your-document-in-powerpoint-548646","m365-copilot-copilot-extensibility-it-admins-will-be-able-to-enable-anthropic-models-by-sp"]
controls:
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
    note: "Coverage of PowerPoint not listed. Graph id microsoft.copilot.imagegeneration ('Control access to Designer Image Generation'); the request body sets value. Beta, tenant-level policies only."
  - governs: "Which image models users may choose in Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No per-model setting for image models is documented; the subprocessor and independent-processor settings cover third-party AI providers."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-03-27T22:15:31"
changes:
  - date: "2026-12-01"
    note: "New briefing for the web roadmap item: image model choice in Copilot in PowerPoint, the image generation setting and its Graph call."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 57 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: Auto is described as the roadmap's dynamic selection rather than per request; the same-prompt comparison is removed; licensing model is now included (Copilot in PowerPoint's Basic and Premium tiers)."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 57 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 62 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 62 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 62 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 58
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "b98783cbefbda620140bce1b14e63def"
---

## What's changing

Copilot in PowerPoint on the web is planned to let users choose which image model creates or edits an image. The roadmap item names OpenAI's GPT Image, Flux, and an **Auto** option that selects a model dynamically, and says the choice applies when creating or editing images with Copilot and when generating a new presentation or page.

Microsoft Learn has no page for the model picker itself, so what follows about its behaviour is the roadmap's description. The Microsoft 365 Copilot release notes for June 16, 2026 do record part of it for the web: "Users can now select FLUX.2 Flex when generating images in PowerPoint." Microsoft has not stated which model, or whether Auto, is selected when a user makes no choice.

The roadmap record for this item (559477, PowerPoint on the web, Worldwide) shows status **In development**, General Availability, with a target of **May CY2026**, a date now past. The release note above describes FLUX.2 Flex as available on the web, so the record and Learn disagree on whether this has shipped. Microsoft lists the same feature under item 559478 for desktop (Launched) and 559479 for Mac (In development); this page covers the web only.

## Why it matters

Model choice puts the decision in the hands of each user, and Auto uses smart, dynamic selection, per the roadmap. For a service owner the main question is where the prompt and any image being edited are processed. Microsoft's AI models overview puts Black Forest Labs FLUX and Azure OpenAI in the category of models "hosted on Azure and provided to customers directly by Microsoft", offered under Microsoft's Data Protection Addendum, where "Data does not leave Microsoft".

Microsoft has not stated what happens on arrival if nobody acts, and no source says existing image generation in PowerPoint changes behaviour. Expect support questions about why images differ between models, and decide whether training material should name the models.

## Risk assessment

**Data exposure**
- Prompts and images sent for editing go to the model the user or Auto picks. Microsoft's AI models overview names Black Forest Labs FLUX and Azure OpenAI as Microsoft-hosted models where data does not leave Microsoft. Microsoft has not stated that the GPT Image option in PowerPoint is served through Azure OpenAI.

**Security & identity**
- No change documented: the feature adds a choice inside an existing Copilot experience and Microsoft describes no new sign-in, connection or permission.

**Autonomy & actions**
- Auto selects a model dynamically, per the roadmap. The output is an image placed in the user's presentation; the roadmap describes nothing that acts outside the deck.

**Change & support**
- Expect model choice to affect the look of decks that teams produce. The **Copilot image generation** setting allows or prevents "supported image-generation experiences"; Microsoft does not list PowerPoint among them, so test it before relying on it as the off switch.

## Cost and licensing

The Microsoft Copilot overview says users without the Microsoft 365 Copilot add-on licence (Microsoft 365 Copilot (Basic)) "can use Copilot in Word, Excel, PowerPoint, and OneNote", and that add-on holders (Premium) get "the full experience of Copilot in Word, Excel, PowerPoint, and OneNote". Both tiers note that some features are subject to fair use limits. The June 2026 release note headline describes FLUX.2 Flex as available "in PowerPoint for Microsoft 365 Copilot".

Which tier includes the image model choice is not yet published, and the Microsoft Copilot overview publishes no separate price or meter for it. Indirect costs are admin time to test the image generation setting and update user guidance.

## Scope

- **Platform and cloud:** PowerPoint on the web, Worldwide (Standard Multi-Tenant), as the roadmap record lists them. Desktop (559478) and Mac (559479) are separate roadmap items.
- **Users:** people who use Copilot in PowerPoint; which licence tier sees the model choice is not yet published.
- **Surfaces:** creating or editing images with Copilot, and generating a new presentation or page, per the roadmap.
- **Admin role:** the Copilot settings page names **AI Administrator** as an appropriate role for Copilot settings; **Global Reader** can view but not change them.
- **Rollout:** In development, target May CY2026 on the roadmap; no Message center post was supplied for this item.

## Governance guidance

### Before rollout
- Check the current value of **Copilot image generation** in the Microsoft 365 admin center (Copilot > Settings > Copilot actions).
- Test, in a pilot group on PowerPoint on the web, whether turning **Copilot image generation** off removes image creation and the model choice in Copilot in PowerPoint.
- Decide with privacy and legal colleagues whether the Microsoft-hosted classification of FLUX and Azure OpenAI in the AI models overview is enough, or whether confirmation for GPT Image in PowerPoint is needed.

### At rollout
- Tell PowerPoint users which models they may see and that Auto picks one for them.
- Brief the service desk that images can differ between GPT Image, Flux and Auto for the same prompt.

### After rollout
- Watch the Microsoft 365 Copilot release notes and Message center for new image models added to PowerPoint, since Microsoft says not every model change gets a dedicated announcement.
- Re-check the **Copilot image generation** value after changes made through Microsoft Graph, which updates tenant-level policies only.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use supported Copilot image-generation experiences</strong><br><small>Tenant</small><br><small class="controls__note">Coverage of PowerPoint not listed. Graph id microsoft.copilot.imagegeneration ('Control access to Designer Image Generation'); the request body sets value. Beta, tenant-level policies only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which image models users may choose in Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">No per-model setting for image models is documented; the subprocessor and independent-processor settings cover third-party AI providers.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The admin centre setting is described as allowing or preventing "supported image-generation experiences"; the page does not list which experiences, so whether it covers Copilot in PowerPoint on the web is unconfirmed. The Graph setting `microsoft.copilot.imagegeneration` is named "Control access to Designer Image Generation"; Microsoft does not say on these pages that it is the same switch as the admin centre's **Copilot image generation**. The Graph update API is beta, supports delegated permission `CopilotPolicySettings.ReadWrite` only, and returns an error for a setting scoped to a group-level policy. Microsoft Learn documents no setting for choosing which image models users may pick at the time of writing (December 2026).

## Open questions

- Does the **Copilot image generation** setting turn off image creation and editing in Copilot in PowerPoint on the web, model choice included? Watch the Copilot settings page on Microsoft Learn.
- Which model, or Auto, is used when a user makes no choice?
- Is the GPT Image option in PowerPoint served through Azure OpenAI, and so covered by the Microsoft-hosted classification in the AI models overview?
- Does the model choice need the Microsoft 365 Copilot add-on licence, or is it also in the Basic experience?
- Will Microsoft add an admin setting to restrict which image models users can pick? Watch Message center and the Copilot settings page.

<!-- rationale
risk: Low. Microsoft classes Black Forest Labs FLUX and Azure OpenAI as models it hosts itself, where data does not leave Microsoft, and the change adds a choice to an existing image-generation experience.
cost: Low. Copilot in PowerPoint comes with the Basic experience or the Microsoft 365 Copilot add-on; no price or meter for model choice is published, so the known cost is admin and support time.
impact: Medium. Users who generate or edit images with Copilot in PowerPoint on the web see a new model choice; other users and admins see nothing new.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Prompts and images sent for editing go to the model the user or Auto picks. | Found: Searched: PowerPoint GPT Image FLUX same prompt editing images selected model Azure OpenAI model choice; PowerPoint GPT Image prompt Flux. Read roadmap, AI models overview, release notes and PowerPoint training; none specifies the routing of both editing inputs. | Fix: Replace the first sentence of Data exposure with: 'The roadmap describes choosing an image model when creating or editing images with Copilot in PowerPoint.'
- [unsupported, major] Governance guidance: At rollout / behaviour: Images can differ between GPT Image, Flux and Auto for the same prompt. | Found: Searched: PowerPoint GPT Image FLUX same prompt editing images selected model Azure OpenAI model choice; PowerPoint GPT Image prompt Flux. Read roadmap, release notes, AI models overview and PowerPoint training; no PowerPoint same-prompt comparison was stated. | Fix: Replace the service-desk bullet with: 'Brief the service desk that the roadmap describes GPT Image, Flux and Auto as image-model choices.'
-->
