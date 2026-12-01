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
  - title: "Which prompts to unmanaged AI apps in Edge for Business are blocked, and for whom (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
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
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name <String> -EnforcementPlanes @(\"Browser\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "There, set Text sent to or shared with cloud or AI apps to Block. Applies on Intune-managed Windows devices; activation also needs Directory Reader, Edge and Intune administration."
  - governs: "Whether Microsoft 365 Copilot answers prompts containing sensitive information types"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name <String> -Locations <String> -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Add a rule with Content contains > Sensitive information types. Blocking SITs in prompts is in preview and rolling out."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-01"
    note: "New briefing: Edge 148 offers Microsoft 365 Copilot when Purview DLP blocks a prompt to an AI app; no admin setting for the redirect is documented."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 46 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 37
  unconfirmed: 3
  contradicted: 6
  attempts: 1
  hash: "bdad607fa5ca55f1e3c453a7ce03099c"
---

## What's changing

When a Microsoft Purview data loss prevention (DLP) policy in Microsoft Edge blocks a user from sending a prompt to a generative AI app, Edge now offers the user the option to go to Microsoft 365 Copilot and send the same prompt there. The roadmap item and the Edge release notes describe a new UI that opens and navigates to a Microsoft 365 Copilot tab. Microsoft Learn has no page for this feature beyond the release notes, so what follows about its behaviour is the roadmap's description.

The feature builds on inline DLP for unmanaged AI apps in Edge for Business, where an admin creates an **Inline web traffic** policy in the Microsoft Purview portal that blocks text sent to AI apps such as ChatGPT (consumer), DeepSeek or Google Gemini. Without the redirect, a blocked user's workflow simply stops. Microsoft has not stated whether the redirect option appears for every blocking policy or only where an admin chooses it, and Microsoft Learn documents no setting for it at the time of writing (December 2026).

The roadmap item is **Launched** for **General Availability**, with a target of May CY2026, on the Web platform in the Worldwide (Standard Multi-Tenant) cloud. The Edge release notes list it under Microsoft Edge Stable Channel version 148.0.3967.54 (May 07, 2026), after Beta Channel version 148.0.3967.12 (April 16, 2026).

## Why it matters

This changes what a DLP block on an AI app means. Until now the block ended the attempt; with the redirect, the same sensitive text is one click from Microsoft 365 Copilot. That is often what the organisation wants, because Copilot is the sanctioned tool, but the prompt still contains the bank account number or customer data that triggered the block. Whether Copilot then answers depends on the separate DLP location for Microsoft Copilot, Copilot Chat and Copilot Cowork, which many tenants have not configured.

Microsoft has not stated whether the option appears automatically on existing blocking policies. Plan as if users who are blocked today will start seeing it, and decide before they do whether Copilot should receive those prompts.

## Risk assessment

**Data exposure**
- The redirect carries a prompt that matched a DLP rule into Microsoft 365 Copilot. A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a **Content contains > Sensitive information types** condition stops Copilot returning a response to such prompts; Microsoft marks this prompt-blocking capability as preview and still rolling out.
- Copilot DLP can also stop sensitive prompts reaching external web search (**Prevent Copilot from processing content > Performing Web Searches**), which matters if Copilot's web grounding is on.

**Security & identity**
- Microsoft has not described which account the Microsoft 365 Copilot tab opens under, or what happens for a user without access to Copilot. Confirm this in a pilot before relying on the redirect.
- Purview browser data security policies don't apply to B2B guest users, so guests see neither the block nor the redirect.

**Autonomy & actions**
- No change: the roadmap describes an option the user chooses; nothing is sent to Copilot without the user acting.

**Change & support**
- Users who were used to a hard stop will see a new prompt to use Copilot. Expect questions to the help desk on why Copilot then refuses the same prompt where a Copilot DLP policy blocks it.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists "Purview Data Loss Prevention (DLP) inline data protection for data sharing to cloud apps in the browser" as **Included** for Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5.

**Meter.** The Purview billing models page lists **Data Security for Gen AI Applications**, which applies to classification and protection of sensitive content for non-Microsoft 365 AI interactions, as a pay-as-you-go capability measured in the number of requests or messages, billed through an Azure subscription. The same page says Microsoft 365 Copilot experiences aren't charged for its data risk and compliance capabilities. The two pages read differently for prompts to outside AI apps; check both against your agreement.

**Not yet published.** Microsoft publishes no licence or charge specific to the redirect, and does not say what entitlement a user needs to use the Microsoft 365 Copilot tab it opens.

**Indirect costs.** Admin time to align the Edge and Copilot DLP policies, and communication to blocked users.

## Scope

- **Who sees it:** users in scope of a Purview DLP policy that blocks prompts to unmanaged AI apps in Edge for Business. Those policies apply on Windows 10 and Windows 11 devices managed by Microsoft Intune, across work, personal and InPrivate profiles.
- **Out of scope:** B2B guest users, to whom Purview browser data security policies don't apply.
- **Roles:** activating DLP for unmanaged apps needs Directory Reader, Microsoft Edge administration and Microsoft Intune administration in addition to Purview DLP permissions. Copilot-location DLP policies can be edited by roles including Purview Data Security AI Admin and Purview Compliance Administrator.
- **Version and cloud:** Edge Stable 148; Worldwide (Standard Multi-Tenant) only on the roadmap record; Web platform.

## Governance guidance

### Before rollout
- List the Inline web traffic DLP policies that block text to unmanaged AI apps in Edge for Business, and the users they cover, in the Microsoft Purview portal.
- Compare their sensitive information types with any DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location, and create one with a matching Sensitive information types condition where the organisation does not want Copilot to answer those prompts.

### At rollout
- Test with a pilot user on Edge 148 or later: trigger a block, choose the Microsoft 365 Copilot option and record whether Copilot answers or blocks.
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
<tr><td data-label="Control"><strong>Which prompts to unmanaged AI apps in Edge for Business are blocked, and for whom</strong><br><small>User</small><br><small class="controls__note">There, set Text sent to or shared with cloud or AI apps to Block. Applies on Intune-managed Windows devices; activation also needs Directory Reader, Edge and Intune administration.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Inline web traffic › Custom › Custom policy › + Add cloud apps › Adaptive app scopes › All unmanaged AI apps › Edge for Business › + Create rule › Restrict browser and network activities <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &lt;String&gt; -EnforcementPlanes @(&quot;Browser&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Copilot answers prompts containing sensitive information types</strong><br><small>User</small><br><small class="controls__note">Add a rule with Content contains &gt; Sensitive information types. Blocking SITs in prompts is in preview and rolling out.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &lt;String&gt; -Locations &lt;String&gt; -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- No Edge policy or DLP rule setting for the redirect option is documented at the time of writing (December 2026); the Edge policy reference's Copilot and Generative AI categories list none. The redirect's behaviour is therefore decided only by the two DLP policies either side of it.
- The Edge for Business policy and the Copilot policy are separate: a Copilot-location policy disables every other location in that policy, so the Copilot rules need a policy of their own.
- Activating a DLP policy for unmanaged apps makes the Microsoft Edge management service create Edge and Intune configuration policies automatically; Purview doesn't enforce the policy until a failed sync is resolved.
- Updates to a Copilot-location DLP policy can take up to four hours to reach Copilot experiences.

## Open questions

- Does the Microsoft 365 Copilot option appear on every DLP block of an AI app in Edge, or can an admin turn it off per policy or per tenant? Watch the Edge release notes and the Purview browser DLP page.
- What does a user without access to Microsoft 365 Copilot or Copilot Chat see when they choose the option?
- Is the prompt carried into the Copilot tab automatically, or does the user paste it, and is the redirect recorded in activity explorer or the audit log?
- Is the redirect offered for file uploads as well as text prompts?

<!-- rationale
risk: Medium. A prompt that DLP judged too sensitive for an outside AI app can be sent on to Microsoft 365 Copilot, where it is stopped only if a DLP policy for the Copilot location blocks the same sensitive information types.
cost: Low. Microsoft publishes no separate charge for the redirect; browser DLP is listed as included in Microsoft 365 E5/A5 and related plans, while Purview's pay-as-you-go page meters data security for non-Microsoft 365 AI interactions by request.
impact: Medium. Only users who are in scope of a Purview DLP policy for AI apps in Edge for Business, and who hit a block, see the new option.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / command: New-DlpCompliancePolicy -Name <String> -EnforcementPlanes @("Browser") configures which prompts are blocked and for whom. | Found: Use the New-DlpCompliancePolicy cmdlet to create data loss prevention (DLP) policies ... DLP policies contain DLP rules ... The EnforcementPlanes parameter defines the layer where policy actions are run. | Fix: Set controls[1].api to null and remove this call from the rendered table. It creates a policy container and chooses the enforcement plane, not a blocking rule. Keep the documented portal action; the checked New-DlpComplianceRule reference gives an UploadText example for Entra applications, not a verified browser-rule replacement. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy
- [contradicted, blocker] controls[2].api; Governance controls table / command: New-DlpCompliancePolicy -Name <String> -Locations <String> -EnforcementPlanes @("CopilotExperiences") sets whether Copilot answers sensitive prompts. | Found: The fourth command creates the DLP policy using the $loc variable ... The last command creates the DLP rule with the name "Copilot Rule" | Fix: Set controls[2].api to null and remove this call from the table. The reference separates policy creation from rule creation; the printed call sets no prompt-processing block. Retain the verified portal action instead of presenting the policy container as that action. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy
- [contradicted, blocker] Scope: Who sees it; controls[1].note / applicability: Unmanaged-app browser DLP applies on Intune-managed Windows 10 and Windows 11 devices without a stated tenant exception. | Found: Microsoft Purview inline protection in Microsoft Edge for Business for unmanaged apps doesn't support tenants that use multi-admin approval in Microsoft Intune. | Fix: Qualify the Scope device statement and controls[1].note with: 'Unmanaged-app inline protection does not support tenants that use multi-admin approval in Microsoft Intune.' Keep the documented Windows 10/11 and Intune-managed scope. | Source: https://learn.microsoft.com/purview/dlp-browser-dlp-learn
- [contradicted, blocker] Risk assessment: Data exposure; controls[2].note; Governance guidance: Before rollout; rationale: risk / applicability: A Copilot-location policy with a Content contains > Sensitive information types condition stops Copilot answering matching prompts. | Found: The actions in the rule are configured to Restrict Copilot from processing content > Processing prompts. ... Copilot still returns a response grounded in internal Microsoft 365 data sources where the user has access. | Fix: Qualify every instruction or assertion about blocking responses: 'Use the Microsoft Copilot, Copilot Chat, and Copilot Cowork location with Content contains > Sensitive information types and set the rule action to Restrict Copilot from processing content > Processing prompts.' A SIT condition can instead be paired with a web-search-only restriction that still permits answers. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, blocker] Cost and licensing: Not yet published / licensing: Microsoft does not say what entitlement a user needs to use the Microsoft 365 Copilot tab. | Found: The app features available for work or school experiences depend on the Microsoft 365 license(s) assigned to the user. Users with a Copilot license get the full Microsoft Copilot app experience. | Fix: Remove ', and does not say what entitlement a user needs to use the Microsoft 365 Copilot tab it opens'. Retain the narrower sentence 'Microsoft publishes no licence or charge specific to the redirect.' The destination experience is not identified, but general Copilot entitlement requirements are published. | Source: https://learn.microsoft.com/copilot/plan/copilot-app-overview
- [unsupported, major] Why it matters / behaviour: Many tenants have not configured the Copilot DLP location. | Found: Searched: "Edge" "Copilot" "DLP" "many tenants"; read Copilot DLP location documentation and returned browser DLP material. No tenant-adoption evidence states this. | Fix: Remove ', which many tenants have not configured'.
- [unsupported, major] Why it matters; Risk assessment: Data exposure / behaviour: The redirect itself carries sensitive prompt text into Copilot in one click. | Found: Searched: "Edge" "Shadow AI" "automatically" "prompt" and Microsoft Edge Shadow AI redirect Microsoft 365 Copilot account entitlement license automatic prompt transfer; read Stable/Beta notes. They say users may send the same prompt, not that it is transferred in one click. | Fix: Replace 'the same sensitive text is one click from Microsoft 365 Copilot' with 'users are offered a route to Microsoft 365 Copilot where they can send the same prompt'. Replace 'The redirect carries a prompt that matched a DLP rule into Microsoft 365 Copilot' with 'The redirect lets users go to Microsoft 365 Copilot and send the same prompt there'. Keep the existing question about automatic transfer versus pasting.
- [unsupported, blocker] Governance controls; rationale: risk / applicability: Only the browser and Copilot DLP policies determine redirect behaviour and whether the sensitive prompt is stopped. | Found: Searched: "Edge" "redirect" "Copilot" "policy" "Shadow AI"; checked policy reference, browser/Copilot DLP pages and Edge release notes. None says these two policies exclusively determine redirect behaviour or all possible protection. | Fix: Remove 'The redirect's behaviour is therefore decided only by the two DLP policies either side of it.' In the risk rationale replace 'where it is stopped only if a DLP policy for the Copilot location blocks the same sensitive information types' with 'where a separately configured Copilot DLP rule can block processing of matching sensitive prompts'.
- [contradicted, blocker] Governance guidance: At rollout / availability: Edge 148 or any later version is sufficient for the recommended current browser DLP pilot. | Found: These features are available in the two latest stable versions of Edge for Business, starting with version 158. | Fix: Replace 'Test with a pilot user on Edge 148 or later' with 'Test with a pilot user on one of the two latest stable versions of Edge for Business, starting with version 158, as required by the current browser DLP documentation'. Keep the historical Edge 148 release-note dates, but add: 'The current browser DLP page specifies the two latest stable versions starting with 158, despite the redirect appearing in the Edge 148 release notes.' | Source: https://learn.microsoft.com/purview/dlp-browser-dlp-learn
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview wizard path reaches the browser restriction action. | Found: On the Customize advanced DLP rules page, select + Create rule. ... Under Actions, add an action with these values: ... Restrict browser and network activities ... Text sent to or shared with cloud or AI apps > Block | Fix: Complete the path as 'Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > + Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Choose where to enforce the policy > Edge for Business > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > + Create rule > Actions > Restrict browser and network activities > Text sent to or shared with cloud or AI apps > Block'. The existing printed choices occur in order; the omissions are wizard headings, the already-selected advanced-rules option, and the final control. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed Purview path reaches the Copilot policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The path stops on the right policy page. Append 'rule > Content contains > Sensitive information types' and state in the note: 'Set the rule action to Restrict Copilot from processing content > Processing prompts.' These steps are documented in the cited page's Block sensitive information types in prompts section. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
