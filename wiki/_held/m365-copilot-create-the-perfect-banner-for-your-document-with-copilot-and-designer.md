---
title: "Word: Copilot and Designer create page-width banner images for documents"
slug: "m365-copilot-create-the-perfect-banner-for-your-document-with-copilot-and-designer"
roadmapId: 470986
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let Word users ask Copilot chat for a Designer-generated banner that fills the page width. Existing Designer image-generation policies apply; review whether to allow AI images in documents."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Copilot service description lists Copilot Chat in Word as available for Microsoft 365 Copilot (Basic) and (Premium) users; Premium is the Microsoft 365 Copilot add-on. Which tier the banner feature needs is not yet published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["word","m365-copilot","copilot-chat","image-generation","cloud-policy","watermarking"]
sources:
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 470986"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=470986"
    kind: "roadmap"
  - title: "Whether users can generate images with Designer in Microsoft 365 apps, including Word (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
videos: []
related: ["cloud-policy","m365-copilot-access-copilot-chat-in-your-m365-apps","m365-copilot-copilot-can-edit-your-document-by-default-in-word"]
controls:
  - governs: "Whether users can generate images with Designer in Microsoft 365 apps, including Word"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Control access to Designer Image Generation"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "Set to Enabled to block image generation (Cloud Policy). Graph {id} is microsoft.copilot.imagegeneration; the request body sets value. Graph covers tenant-level policies only."
  - governs: "Separate switch for Word's banner feature alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no banner-specific control; the Designer image-generation policy covers all Designer image generation in Word."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-03-04T00:30:04"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned Copilot and Designer page-width banners in Word, with the Designer image-generation policy and its Graph setting."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 39
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "652f8f961c90f3b851686f766a92eec9"
---

## What's changing

Microsoft plans to let users chat with Copilot in Word and have Designer produce a banner image that fills the width of the page. The roadmap item describes it as visuals that help a document "stand out". Microsoft Learn does not describe this banner feature yet, so what follows about its behaviour is the roadmap's description.

Image generation through Designer in Word's Copilot chat is not itself new: Microsoft's archived Microsoft 365 Copilot release notes for June 2024 list "Find the perfect visual with Copilot + Designer in Word" for Windows, web and Mac. The banner item extends that to an image sized to the page width.

The roadmap record lists the item as **In development**, targeted for **June CY2025**, for General Availability on Desktop, Mac and Web in the Worldwide (Standard Multi-Tenant) cloud. The target month has passed while the status still reads In development, so treat the date as out of date and watch the roadmap item for a new one. Microsoft has not stated whether the feature is on for users when it arrives.

## Why it matters

The banner puts AI-generated imagery at the top of documents that may be shared externally, published or used as templates. Organisations that already restrict AI image generation, or require AI content to be marked, should check that their existing settings cover Word: Microsoft's watermarks page says the "Control access to Designer Image Generation" Cloud Policy setting affects image generation in Word and PowerPoint that uses Designer's capabilities.

Microsoft has not stated what happens on arrival. No source says existing behaviour in Word changes beyond the new option, so the decision is mainly whether AI-generated images are acceptable in your documents and whether users should be told how to mark them.

## Risk assessment

**Data exposure**
- Microsoft has not described which document content, if any, Copilot passes to Designer when it builds a banner. Confirm this before allowing the feature for users who work with sensitive documents.

**Security & identity**
- No change documented: the feature runs inside Copilot chat in Word for the signed-in user. Microsoft has not published anything specific to banners on identity or permissions.

**Autonomy & actions**
- The roadmap describes a banner produced at the user's request in chat. Microsoft has not said whether Copilot inserts it into the document itself or the user places it.

**Change & support**
- Generated images carry provenance metadata: Microsoft says additional information is added to the metadata of images users generate or alter with AI in Microsoft 365, even if visible watermarks are off. A visible watermark on images is a choice each user makes in My Account, not an admin policy, so documents may carry unmarked AI images.
- Expect questions about commercial use and brand fit of generated banners; brand guidance is an organisational decision.

## Cost and licensing

- **Licence:** the Microsoft Copilot service description lists "Copilot Chat in Word, Excel, PowerPoint, and OneNote" as available for M365 Copilot (Basic) and M365 Copilot (Premium) users, and describes Microsoft 365 Copilot as an add-on plan. The Microsoft Copilot overview describes Microsoft 365 Copilot (Basic) as users without the Copilot add-on license who have access to Copilot capabilities inside apps such as Word. Which of the two the banner feature requires is not yet published.
- **Meter:** no meter for banner or Designer image generation in Word is documented at the time of writing (December 2026).
- **Indirect costs:** admin time to set or confirm the Designer image-generation policy, and guidance for users on when AI-generated banners are appropriate.

## Scope

- **Users:** people using Copilot chat in Word; the licence tier needed for banners is not yet published.
- **Platforms:** Desktop, Mac and Web, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Release phase:** General Availability, targeted June CY2025, status In development.
- **Roles:** the Cloud Policy page recommends the Office Apps Administrator role for managing policy configurations in the Microsoft 365 Apps admin center.
- **Prerequisites:** Cloud Policy applies to user objects with a supported licence, and policies take effect when the Office app is restarted.

## Governance guidance

### Before rollout
- Decide whether AI-generated images are acceptable in Word documents, and record the decision with your Copilot owner.
- Check whether a policy configuration in the Microsoft 365 Apps admin center already sets "Control access to Designer Image Generation", and for which groups.
- Confirm with Microsoft documentation, once published, which document content is sent to Designer when a banner is generated.

### At rollout
- Set "Control access to Designer Image Generation" to Enabled for groups that must not generate images, using Cloud Policy or the Graph policySettings call for the tenant-level policy.
- Tell users that visible watermarks on AI-generated images are a personal setting in My Account under Watermarks for AI-generated content.

### After rollout
- Review the Cloud Policy configuration's priority order so a broader policy does not override the restriction for restricted groups.
- Check the roadmap item for a revised target date and any change to the licence tier.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can generate images with Designer in Microsoft 365 apps, including Word</strong><br><small>Group</small><br><small class="controls__note">Set to Enabled to block image generation (Cloud Policy). Graph {id} is microsoft.copilot.imagegeneration; the request body sets value. Graph covers tenant-level policies only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Control access to Designer Image Generation <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/policySettings/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Word's banner feature alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no banner-specific control; the Designer image-generation policy covers all Designer image generation in Word.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The Designer image-generation policy is broader than this feature: Microsoft says it affects Microsoft Designer and image generation in Microsoft 365 apps such as Word and PowerPoint that use Designer's capabilities. Setting it stops all such image generation for the users in scope, not only banners.
- The Microsoft 365 admin center also lists **Copilot image generation** under Copilot > Settings > Copilot actions, described as allowing or preventing supported image-generation experiences. That page does not say whether Word's Designer experiences are among them.
- The Graph call is a beta, delegated-only API (CopilotPolicySettings.ReadWrite) that updates tenant-level policies only; settings scoped to a group-level policy return an error.
- Cloud Policy settings apply when the Office app restarts; use Microsoft 365 Apps admin center roles such as Office Apps Administrator.

## Open questions

- Does generating a banner send document text to Designer, and is that processing covered by the same enterprise data protection terms as Copilot chat? Watch the Word Copilot documentation.
- Is the banner feature available to Microsoft 365 Copilot (Basic) users, or only to users with the Microsoft 365 Copilot licence? Watch the roadmap item and the service description.
- What is the new target date, given that June CY2025 has passed with the item still In development?
- Does the admin centre's Copilot image generation setting govern Designer image generation in Word, or only other Copilot experiences?
- Which value of the microsoft.copilot.imagegeneration Graph setting blocks image generation?

<!-- rationale
risk: Low. The banner is an AI-generated image a user asks for and inserts; Microsoft documents a Cloud Policy setting that stops Designer image generation in Word, so the exposure stays inside existing Copilot boundaries.
cost: Low. Copilot Chat in Word is listed for Microsoft 365 Copilot (Basic) and (Premium) users; no separate licence or meter for banners is published, so the known cost is admin time and user guidance.
impact: Medium. Document authors who use Copilot chat in Word notice a new way to add header images; administrators notice only if they restrict image generation.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].ui; rendered Governance controls table / admin-path: The linked Cloud Policy overview documents the route through Policy Management to Control access to Designer Image Generation. | Found: Searched: Control access to Designer Image Generation in the fetched Cloud Policy overview; absent. The overview documents generic Configure Settings navigation; the watermarks page, not this docs URL, names the actual setting. | Fix: Set controls[0].ui.docs to https://learn.microsoft.com/copilot/manage/watermarks, which names the control and links to Cloud Policy. Keep the Cloud Policy overview in sources for the navigation it documents.
- [unsupported, major] Why it matters; rationale: impact / behaviour: The feature puts the generated banner at the top of the document as a header image. | Found: Searched: "Word" "banner" "Designer" Copilot; "Word" "banner" "Copilot" "content". Read roadmap and archived-release excerpts; the roadmap specifies page width, not position or Word header placement. | Fix: Replace 'The banner puts AI-generated imagery at the top of documents' with 'The feature produces page-width AI-generated imagery for documents'. Replace 'header images' with 'page-width images' in the impact rationale.
- [contradicted, blocker] Open questions: microsoft.copilot.imagegeneration blocking value / absence: Which value of microsoft.copilot.imagegeneration blocks image generation remains unpublished. | Found: Blocks or retains tenant access to Designer Image Generation. 0 disables the setting; 1 enables the setting. Enabling the setting blocks access; disabling or not configuring it retains access. | Fix: Remove the final open question. Add to controls[0].note: 'For microsoft.copilot.imagegeneration, value "1" enables the blocking setting; value "0" disables it.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type, which documents this mapping for the preview resource. | Source: https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The user inserts the generated banner. | Found: Searched: Word Copilot Designer page width banner image feature licensing meter admin policy default document content insert banner. The roadmap states that Designer produces visuals, not who inserts them; the body itself leaves insertion unresolved. | Fix: Remove 'and inserts' from the risk rationale so it says 'The banner is an AI-generated image a user asks for'.
-->
