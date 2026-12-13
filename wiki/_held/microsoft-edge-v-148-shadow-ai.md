---
title: "Microsoft Edge: offer Microsoft 365 Copilot when Purview DLP blocks a prompt to an AI app"
slug: "microsoft-edge-v-148-shadow-ai"
roadmapId: 560341
topic: "governance"
products: ["Microsoft Edge","Microsoft Copilot (Microsoft 365)","Microsoft Purview"]
summary: "Edge 148 lets users whose prompt to an AI app is blocked by Purview DLP send the same prompt to Microsoft 365 Copilot. Admins should check that Copilot DLP covers the same sensitive data."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "The Microsoft Purview service description lists DLP inline data protection for cloud apps in the browser as included in Microsoft 365 E5/A5, Purview Suite and Office 365 E5/A5. Purview's billing models page meters Data Security for Gen AI Applications per request. No licence specific to the redirect is published."
audiences: ["security","compliance","m365-admin","change-adoption"]
tags: ["microsoft-edge","edge-for-business","dlp","purview","m365-copilot","copilot-chat","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 560341"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560341"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Learn about Data Loss Prevention for Cloud Apps in Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-browser-dlp-learn"
    kind: "learn"
  - title: "Help prevent sharing via Microsoft Edge for Business to unmanaged AI apps from managed devices"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-for-m365-copilot-to-safeguard-prompts","microsoft-purview-data-loss-prevention-expanded-inline-protection-for-unmanaged-apps-in-ed","microsoft-purview-inline-data-security-controls-dlp-for-more-unmanaged-genai-apps-in-edge","microsoft-purview-inline-data-security-controls-dlp-for-file-uploads-to-unmanaged-genai-ap","endpoint-dlp"]
controls:
  - governs: "Whether blocked users are offered the redirect to Microsoft 365 Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Edge policy or DLP rule setting for the redirect option at the time of writing (December 2026)."
  - governs: "Which prompts to unmanaged AI apps in Edge for Business are blocked, and for whom"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > + Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Edge for Business > + Create rule > Restrict browser and network activities"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    api: null
    note: "There, set Text sent to or shared with cloud or AI apps to Block. Intune-managed Windows devices; activation needs Directory Reader, Edge and Intune administration. Not supported where Intune multi-admin approval is used."
  - governs: "Whether Microsoft 365 Copilot answers prompts containing sensitive information types"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitive information types"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api: null
    note: "Set the rule action to Restrict Copilot from processing content > Processing prompts. Blocking SITs in prompts is in preview and rolling out."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-01"
    note: "New briefing: Edge 148 offers Microsoft 365 Copilot when Purview DLP blocks a prompt to an AI app; no admin setting for the redirect is documented."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 46 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: removed the policy-creation cmdlets from the DLP rows, added the Processing prompts action, the Intune multi-admin approval exception and the version 158 requirement, and narrowed redirect and licensing statements."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 72
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "733fb806ae6e5e982a56839dbec8fe56"
---

## What's changing

When a Microsoft Purview data loss prevention (DLP) policy in Microsoft Edge blocks a user from sending a prompt to a generative AI app, Edge now offers the user the option to go to Microsoft 365 Copilot and send the same prompt there. The roadmap item and the Edge release notes describe a new UI that opens and navigates to a Microsoft 365 Copilot tab. Microsoft Learn has no page for this feature beyond the release notes, so what follows about its behaviour is the roadmap's description.

The feature builds on inline DLP for unmanaged AI apps in Edge for Business, where an admin creates an **Inline web traffic** policy in the Microsoft Purview portal that blocks text sent to AI apps such as ChatGPT (consumer), DeepSeek or Google Gemini. Without the redirect, a blocked user's workflow simply stops. Microsoft has not stated whether the redirect option appears for every blocking policy or only where an admin chooses it, and Microsoft Learn documents no setting for it at the time of writing (December 2026).

The roadmap item is **Launched** for **General Availability**, with a target of May CY2026, on the Web platform in the Worldwide (Standard Multi-Tenant) cloud. The Edge release notes list it under Microsoft Edge Stable Channel version 148.0.3967.54 (May 07, 2026), after Beta Channel version 148.0.3967.12 (April 16, 2026). The current browser DLP page specifies the two latest stable versions of Edge for Business, starting with version 158, despite the redirect appearing in the Edge 148 release notes.

## Why it matters

This changes what a DLP block on an AI app means. Until now the block ended the attempt; with the redirect, users are offered a route to Microsoft 365 Copilot where they can send the same prompt. That is often what the organisation wants, because Copilot is the sanctioned tool, but the prompt still contains the bank account number or customer data that triggered the block. Whether Copilot then answers depends on the separate DLP location for Microsoft Copilot, Copilot Chat and Copilot Cowork.

Microsoft has not stated whether the option appears automatically on existing blocking policies. Plan as if users who are blocked today will start seeing it, and decide before they do whether Copilot should receive those prompts.

## Risk assessment

**Data exposure**
- The redirect lets users go to Microsoft 365 Copilot and send the same prompt there. A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a **Content contains > Sensitive information types** condition and the rule action **Restrict Copilot from processing content > Processing prompts** stops Copilot returning a response to such prompts; Microsoft marks this prompt-blocking capability as preview and still rolling out.
- Copilot DLP can also stop sensitive prompts reaching external web search (**Prevent Copilot from processing content > Performing Web Searches**), which matters if Copilot's web grounding is on.

**Security & identity**
- Microsoft has not described which account the Microsoft 365 Copilot tab opens under, or what happens for a user without access to Copilot. Confirm this in a pilot before relying on the redirect.
- Purview browser data security policies don't apply to B2B guest users, so guests see neither the block nor the redirect.

**Autonomy & actions**
- No change: the roadmap describes an option the user chooses; nothing is sent to Copilot without the user acting.

**Change & support**
- Users who were used to a hard stop will see a new prompt to use Copilot. Expect questions to the help desk on why Copilot then refuses the same prompt where a Copilot DLP rule restricts processing of prompts.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists "Purview Data Loss Prevention (DLP) inline data protection for data sharing to cloud apps in the browser" as **Included** for Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5.

**Meter.** The Purview billing models page lists **Data Security for Gen AI Applications**, which applies to classification and protection of sensitive content for non-Microsoft 365 AI interactions, as a pay-as-you-go capability measured in the number of requests or messages, billed through an Azure subscription. The same page says Microsoft 365 Copilot experiences aren't charged for its data risk and compliance capabilities. The two pages read differently for prompts to outside AI apps; check both against your agreement.

**Not yet published.** Microsoft publishes no licence or charge specific to the redirect.

**Indirect costs.** Admin time to align the Edge and Copilot DLP policies, and communication to blocked users.

## Scope

- **Who sees it:** users in scope of a Purview DLP policy that blocks prompts to unmanaged AI apps in Edge for Business. Those policies apply on Windows 10 and Windows 11 devices managed by Microsoft Intune, across work, personal and InPrivate profiles. Unmanaged-app inline protection does not support tenants that use multi-admin approval in Microsoft Intune.
- **Out of scope:** B2B guest users, to whom Purview browser data security policies don't apply.
- **Roles:** activating DLP for unmanaged apps needs Directory Reader, Microsoft Edge administration and Microsoft Intune administration in addition to Purview DLP permissions. Copilot-location DLP policies can be edited by roles including Purview Data Security AI Admin and Purview Compliance Administrator.
- **Version and cloud:** Edge Stable 148 in the release notes, while the current browser DLP page specifies the two latest stable versions of Edge for Business, starting with version 158; Worldwide (Standard Multi-Tenant) only on the roadmap record; Web platform.

## Governance guidance

### Before rollout
- List the Inline web traffic DLP policies that block text to unmanaged AI apps in Edge for Business, and the users they cover, in the Microsoft Purview portal.
- Compare their sensitive information types with any DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location, and create one with a matching Content contains > Sensitive information types condition and the rule action Restrict Copilot from processing content > Processing prompts where the organisation does not want Copilot to answer those prompts.

### At rollout
- Test with a pilot user on one of the two latest stable versions of Edge for Business, starting with version 158, as required by the current browser DLP documentation: trigger a block, choose the Microsoft 365 Copilot option and record whether Copilot answers or blocks.
- Tell users in scope that blocked prompts can be sent to Microsoft 365 Copilot, and that Copilot may refuse the same data.

### After rollout
- Review DLP rule matches for the browser in activity explorer, filtering by enforcement plane set to browser, alongside Copilot DLP matches.
- Watch the Edge release notes and Message center for a setting that controls the redirect option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether blocked users are offered the redirect to Microsoft 365 Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Edge policy or DLP rule setting for the redirect option at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which prompts to unmanaged AI apps in Edge for Business are blocked, and for whom</strong><br><small>User</small><br><small class="controls__note">There, set Text sent to or shared with cloud or AI apps to Block. Intune-managed Windows devices; activation needs Directory Reader, Edge and Intune administration. Not supported where Intune multi-admin approval is used.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Inline web traffic › Custom › Custom policy › + Add cloud apps › Adaptive app scopes › All unmanaged AI apps › Edge for Business › + Create rule › Restrict browser and network activities <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Copilot answers prompts containing sensitive information types</strong><br><small>User</small><br><small class="controls__note">Set the rule action to Restrict Copilot from processing content &gt; Processing prompts. Blocking SITs in prompts is in preview and rolling out.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › rule › Content contains › Sensitive information types <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- No Edge policy or DLP rule setting for the redirect option is documented at the time of writing (December 2026); the Edge policy reference's Copilot and Generative AI categories list none.
- The Edge for Business policy and the Copilot policy are separate: a Copilot-location policy disables every other location in that policy, so the Copilot rules need a policy of their own.
- Activating a DLP policy for unmanaged apps makes the Microsoft Edge management service create Edge and Intune configuration policies automatically; Purview doesn't enforce the policy until a failed sync is resolved.
- Updates to a Copilot-location DLP policy can take up to four hours to reach Copilot experiences.

## Open questions

- Does the Microsoft 365 Copilot option appear on every DLP block of an AI app in Edge, or can an admin turn it off per policy or per tenant? Watch the Edge release notes and the Purview browser DLP page.
- What does a user without access to Microsoft 365 Copilot or Copilot Chat see when they choose the option?
- Is the prompt carried into the Copilot tab automatically, or does the user paste it, and is the redirect recorded in activity explorer or the audit log?
- Is the redirect offered for file uploads as well as text prompts?

<!-- rationale
risk: Medium. A prompt that DLP judged too sensitive for an outside AI app can be sent on to Microsoft 365 Copilot, where a separately configured Copilot DLP rule can block processing of matching sensitive prompts.
cost: Low. Microsoft publishes no separate charge for the redirect; browser DLP is listed as included in Microsoft 365 E5/A5 and related plans, while Purview's pay-as-you-go page meters data security for non-Microsoft 365 AI interactions by request.
impact: Medium. Only users who are in scope of a Purview DLP policy for AI apps in Edge for Business, and who hit a block, see the new option.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Governance controls table / absence: Automation for preventing Copilot from processing sensitive prompts is not documented. | Found: @{setting="UploadText"; value="Block"}: Copilot doesn't process prompts that contain the sensitive information types that are specified by the ContentContainsSensitiveInformation parameter. | Fix: Replace controls[2].api null with kind powershell, call 'Set-DlpComplianceRule -Identity <rule> -RestrictAccess @(@{setting="UploadText";value="Block"})', and docs https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps. Update the rendered automation cell and add that URL to sources. In the existing note append: 'In Security & Compliance PowerShell, RestrictAccess with setting UploadText and value Block prevents processing prompts matching the rule sensitive information types.' | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is sent to Copilot without the user acting. | Found: Searched: '"Edge" "DLP" "Copilot" "redirect" "automatically"' and '"Edge" "Shadow AI" "prompt" "transfer"'. Read roadmap and Stable/Beta descriptions; they describe an option, not when or how prompt content is transmitted. | Fix: Replace the Autonomy & actions bullet with: 'The roadmap describes an option the user chooses to open Microsoft 365 Copilot and send the same prompt there; it does not describe how or when prompt content is transferred.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview path reaches the unmanaged-AI rule's Restrict browser and network activities setting. | Found: On the Define policy settings page, the Create or customize advanced DLP rules option should already be selected. ... On the Customize advanced DLP rules page, select + Create rule. ... Under Actions, add an action | Fix: Use this path in the structured row and rendered table: Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > + Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Choose where to enforce the policy > Edge for Business > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > + Create rule > Actions > Restrict browser and network activities > Text sent to or shared with cloud or AI apps > Block. The omitted headings and already-selected option are minor omissions. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The printed Purview path reaches the Copilot policy's sensitive-information-type condition. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page ... Add a rule with the Content contains > Sensitive information types condition | Fix: Extend the structured and rendered path through the action already given in the note: Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitive information types > Restrict Copilot from processing content > Processing prompts. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Governance guidance: After rollout / behaviour: Activity explorer also records Copilot DLP rule matches. | Found: DLP rule match | A data loss prevention rule was matched when a user interacted with a generative AI site. Includes DLP for Microsoft 365 Copilot. | Fix: Remove the After rollout bullet 'Review DLP rule matches for the browser in activity explorer, filtering by enforcement plane set to browser, alongside Copilot DLP matches.' Its Copilot-match premise relies on https://learn.microsoft.com/purview/data-security-posture-management-considerations, which is not cited. Removing the bullet also resolves the checklist/table mismatch without adding a control row. | Source: https://learn.microsoft.com/purview/data-security-posture-management-considerations
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs readers to review activity explorer matches, but the controls table contains no monitoring row. | Found: Review DLP rule matches for the browser in activity explorer ... alongside Copilot DLP matches. ... The table contains only redirect availability, browser prompt blocking and Copilot prompt blocking controls. | Fix: Remove the After rollout bullet 'Review DLP rule matches for the browser in activity explorer, filtering by enforcement plane set to browser, alongside Copilot DLP matches.' Do not add a control row.
-->
