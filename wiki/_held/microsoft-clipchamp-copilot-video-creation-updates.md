---
title: "Microsoft Clipchamp: Copilot video creation in Video Hub, billed in Copilot Credits"
slug: "microsoft-clipchamp-copilot-video-creation-updates"
roadmapId: 570963
topic: "m365-copilot"
products: ["Microsoft Clipchamp","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot can generate and refine videos from prompts, documents or Work IQ context in Clipchamp Video Hub. Each video uses Copilot Credits, and access needs Anthropic models and a spending policy that includes it."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft's notice MC1560920 says video creation is a usage-based billing feature that consumes Copilot Credits, billed through Copilot Credits usage-based billing in the Microsoft 365 admin center. A credit rate for this feature is not yet published."
audiences: ["m365-admin","finops","security","change-adoption"]
tags: ["clipchamp","m365-copilot","copilot-credits","usage-based-billing","spending-policies","work-iq","frontier-program","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 570963"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570963"
    kind: "roadmap"
  - title: "MC1560920: Copilot video creation in Clipchamp Video Hub is now live in Frontier Public"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1560920"
    kind: "message-center"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
videos: []
related: ["spending-policies","copilot-credits","work-iq","sensitivity-labels"]
controls:
  - governs: "Spending policy that covers Copilot video creation, its users and monthly credit limits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Define the policy scope > Identity > Select agents and services > Set limits and alerts"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta API. The request body sets periodLimit and perUserLimit. Creating policies needs Global administrator or Billing administrator; AI administrator can edit."
  - governs: "Which users can use Anthropic models, which Microsoft's notice says video creation needs"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    api: null
    note: "AI Administrator or Global Administrator role. Provider-level setting: it applies to Anthropic models across Copilot experiences, not only video creation."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-14"
roadmapModified: "2026-09-28T22:58:08"
changes:
  - date: "2026-11-20"
    note: "First briefing for this roadmap item, including Microsoft's notice MC1560920 on the Frontier public preview and the Copilot Credits billing model."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after the independent check: default state is now Not stated, with the Auto-apply and Anthropic-default rules; EU Data Boundary caveat narrowed; spending policy and Anthropic paths completed; watermark policy described as Learn documents it; Consumption tab step removed."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Corrected after the independent check: the spending policy path now ends at Set limits and alerts, the Anthropic path now includes the subprocessor heading and the user and group access step, and License administrator is removed from the policy-editing roles."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected after the independent check: the Anthropic path now ends at Choose which users can access Anthropic models, and the EU Data Boundary statement now reflects Claude Opus 5.5 and Sonnet 5.5 processing within the boundary from December 9, 2026; the outdated regional default is removed."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-24"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 78
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "ebf59d4885859199459711950fe62da6"
---

## What's changing

Copilot video creation adds an agentic way to make videos in Clipchamp Video Hub. A user describes the topic, audience, tone and length, or starts from a Word document, PowerPoint presentation, images, video or PDF in OneDrive, or from work context through Work IQ. They preview the video in chat, ask for changes in conversation (for example a shorter version, a formal tone or a translation) and export the result as an MP4. That description is from the roadmap item and Microsoft's notice MC1560920.

Microsoft's notice says this is a usage-based billing feature: each video and each refinement uses Copilot Credits. To enable access, the notice says admins must enable Anthropic models and configure Copilot Credits spending policies for the intended users. It tells admins to turn on Copilot video creation in a spending policy that includes the right users, in Copilot > Cost management in the Microsoft 365 admin center. Users then open Clipchamp Video Hub, go to Create video in the left menu, describe the video, preview and refine it, and select Export.

The notice lists limits at preview. Videos created from documents with a sensitivity label above General can be viewed but not downloaded yet. Editing individual scenes or elements in Clipchamp is not supported yet. Supported sources are Work IQ, web search, Word, PowerPoint, images (up to 3 per prompt), videos (under 50 MB) and PDF. Creation can take time, requests can fail or time out, the browser tab must stay open, and only one session at a time is supported.

The roadmap item lists the status as In development, with a preview target of December CY2026 and a general availability target of January CY2027, for Worldwide (Standard Multi-Tenant) on the web. The notice, published 2026-11-20, says public preview in Frontier public has been available since November 17, 2026, and gives general availability (Worldwide) as expected in February, with timing subject to final confirmation. The two sources differ on the general availability month, so treat both as targets. Microsoft Learn lists Clipchamp: Copilot video creation among the services managed by usage-based billing, but its Clipchamp features page does not describe the feature, so what this page says about behaviour comes from the roadmap item and the notice.

## Why it matters

This is a new consumer of Copilot Credits that turns work content into shareable video, so it touches both spend and data. Spend is metered per video and per refinement, which makes it harder to forecast than a seat licence. Content is whatever the user can already open in OneDrive or through Work IQ, so existing oversharing or loose permissions shape what a video can draw on.

The notice requires Anthropic access and a spending policy covering the feature. Learn says Auto-apply new services can automatically cover newly supported services, and that Microsoft enables Claude models on by default for most customers in commercial cloud; do not assume fresh enablement is required. Microsoft's notice recommends confirming Anthropic models and updating spending policies before enabling, and reviewing internal readiness guidance for admins and support teams. Plan the pilot group, the credit limit and the support message together, because the preview limits (failed or slow generations, no scene editing, labelled files that cannot be downloaded) will reach your help desk first.

## Risk assessment

**Data exposure**

- Videos can be based on OneDrive files or Work IQ context. Microsoft's notice says videos only draw on work content the user already has access to, so the exposure follows existing permissions: fix oversharing in the source libraries before widening access.
- The notice says that, at preview, videos created from documents with a sensitivity label above General can be viewed but not downloaded. A viewer can still watch the content in the chat. Microsoft's notice does not say how other label settings apply, so confirm before relying on labels as the control.
- The notice requires Anthropic models. As of December 9, 2026, Learn says eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the EU Data Boundary; other Claude models are not yet covered. For all processing to remain within the boundary, Learn says to select Models hosted within the EU and disable flex routing. The notice requires Anthropic models for video creation but does not identify which model it uses.

**Security & identity**

- Access has two gates: the Anthropic setting (AI Administrator or Global Administrator role, per Learn) and the spending policy that includes the feature. Both can be scoped to users or groups, so pilot with a security group.
- Spending policy changes by role: Learn says Global administrator and Billing administrator can add and change billing methods, and AI administrator can edit policies but not create them.

**Autonomy & actions**

- Microsoft's notice describes a user-driven loop of prompt, preview, refine and export to MP4, and describes no action that runs without the user. The exported file is the output that can leave Video Hub, so include video sharing in your communication.

**Change & support**

- Expect support questions on failed or timed-out generations, an unsupported second session, scene editing and label-related download blocks, all listed by the notice as preview limits.
- Spend can surprise teams: each refinement uses credits as well as each new video. A monthly user limit is the control for that; see the controls table.

## Cost and licensing

Microsoft's notice MC1560920 says each video and each refinement uses Copilot Credits, billed through Copilot Credits usage-based billing in the Microsoft 365 admin center. Microsoft Learn's usage-based billing overview lists Clipchamp: Copilot video creation among the services managed by usage-based billing. That services table marks some other services as requiring a Copilot licence and carries no licence note for the Clipchamp row, and neither it nor the notice names a seat licence for this feature.

A credit rate for this feature is not yet published. Consumption appears in Copilot cost management reporting, and the Consumption tab breaks usage down by spending policy, user, group, agent or service.

Limits come from the spending policy. Learn says a limited monthly budget limits the credits the policy can spend each month, and that when users hit the limit they lose access to agents and services for the rest of the month until credits reset on the first of the month. For billing, Learn says that when credits run out for the selected subscription, usage automatically continues on a pay-as-you-go basis, so check the policy's billing method as well as its limit. Learn also says Auto-apply new services is selected by default for spending policies.

Indirect costs are admin time to set the policy and Anthropic setting, and support time during preview.

## Scope

Users: those covered by a spending policy that includes Copilot video creation, per Microsoft's notice. Admin roles: AI Administrator or Global Administrator for the Anthropic setting; Global administrator or Billing administrator to create policies and set billing methods (Learn).

Clouds and platforms: the roadmap item lists Worldwide (Standard Multi-Tenant) and the web. Learn's Anthropic page says Claude models are not available to federal customers in GCC or to any customers in GCC High and DoD, which is consistent with the record listing only Worldwide.

Rollout: the notice says public preview in Frontier public from November 17, 2026, with general availability (Worldwide) expected in February; the roadmap targets December CY2026 for preview and January CY2027 for general availability. Prerequisites in the notice: Anthropic models enabled, and the feature added to a spending policy. Users reach it at the Video Hub address the notice gives, under Create video.

## Governance guidance

### Before rollout

- Confirm that Anthropic is enabled as a Microsoft subprocessor for the users you plan to pilot, using the AI providers operating as Microsoft subprocessors setting (AI Administrator or Global Administrator).
- Decide the pilot group as a Microsoft Entra security group, because Learn says specific users are supported in spending policies through security groups.
- Create or edit a spending policy that includes Copilot video creation, and set a monthly policy limit and a per-user limit for the pilot.
- Check the policy's Auto-apply new services setting and billing method, so the feature is only covered where you intend and overage goes where finance expects.
- Check oversharing on the OneDrive and SharePoint content the pilot users are likely to use as sources.

### At rollout

- Tell pilot users the preview limits from Microsoft's notice: keep the tab open, one session at a time, no scene editing, labelled files above General can be viewed but not downloaded.
- Test an exported video from a labelled document and from a Work IQ prompt to see what the exported MP4 carries, including whether the watermark appears.
- Brief the help desk on failed and timed-out generations.

### After rollout

- Adjust policy and per-user limits based on pilot usage.
- Revisit the spending policy when the general availability date is confirmed, since the roadmap and the notice differ on the month.
- Re-read the Anthropic and spending policy pages for changes before widening the group.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Spending policy that covers Copilot video creation, its users and monthly credit limits</strong><br><small>Group</small><br><small class="controls__note">Beta API. The request body sets periodLimit and perUserLimit. Creating policies needs Global administrator or Billing administrator; AI administrator can edit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Define the policy scope › Identity › Select agents and services › Set limits and alerts <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can use Anthropic models, which Microsoft's notice says video creation needs</strong><br><small>Group</small><br><small class="controls__note">AI Administrator or Global Administrator role. Provider-level setting: it applies to Anthropic models across Copilot experiences, not only video creation.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The two controls in the table work together: a user can only create videos if the Anthropic setting covers them and a spending policy that includes the feature covers them, per Microsoft's notice. Removing either one stops creation for the affected users, and Microsoft's notice says that if Anthropic models are turned off, video creation isn't available.

The spending policy limit is a use limit, not a reservation. Learn says spending policies are limit-based controls and don't reserve or allocate Copilot Credits. Learn's page for the update call lists displayName, periodLimit, perUserLimit and billingMethods as updatable, so the API row covers limits and billing and not the choice of services; the choice of services is made in the portal steps. The Graph operation is a beta API, which Learn says is subject to change.

Watermark: Microsoft's notice says exported videos carry a Made with AI watermark that admins can turn off. Learn documents the Include a watermark when content from Microsoft 365 is generated or altered by AI policy for AI-generated video and audio in Microsoft 365, explicitly including Clipchamp video: it says a visual watermark is added to a video generated with Clipchamp, that you need to set the policy to Enabled for a watermark to be added, and that the policy is available only in Cloud Policy service for Microsoft 365. The notice describes a Made with AI watermark, while Learn says its policy must be Enabled; confirm the differing default descriptions in your tenant.

## Open questions

- What is the Copilot Credit rate for one video and for one refinement? Watch the Copilot Credits pages on Microsoft Learn and Message center.
- Which of your existing spending policies already cover Copilot video creation through Auto-apply new services, which Learn says is selected by default and automatically adds newly supported services? Check each policy's Auto-apply new services setting in Copilot > Cost management.
- What regional availability applies at general availability? Watch Message center.
- The notice describes a Made with AI watermark that admins can turn off, while Learn says the watermark policy must be Enabled for a watermark to be added: which default does your tenant show on an exported video?
- Is general availability January CY2027 (roadmap) or February (notice), and what changes between preview and general availability?

<!-- rationale
risk: Medium. Videos draw on work content through Work IQ and OneDrive files and need Anthropic models, but Microsoft's notice requires a spending policy covering the feature, and Learn says Auto-apply new services can add new services to a policy, so do not assume fresh enablement is needed.
cost: Variable. Microsoft's notice MC1560920 says each video and each refinement uses Copilot Credits under usage-based billing; a credit rate for this feature is not yet published.
impact: Low. Per Microsoft's notice, users covered by a spending policy that includes the feature can create videos; Learn says Auto-apply new services can cover newly supported services automatically, so check which users your policies already reach.
-->

<!-- verifier-findings (2026-12-24, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState / default: The default state of Copilot AI video creation is unknown. | Found: AI video creation is turned off by default and must also be enabled by your IT administrator. | Fix: Set defaultState to "admin-opt-in". Add: "The support guide linked from Microsoft's billing overview says AI video creation is turned off by default and must be enabled by an IT administrator." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot. Keep the separately documented Anthropic and Auto-apply defaults, but do not use them to imply that the video-creation default is unstated. | Source: https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Data exposure / record: The preview notice supports Word, PowerPoint, images, video and PDF from OneDrive, and also web search. | Found: Add a Word document, PowerPoint presentation, images, video or PDF from OneDrive ... WorkIQ, Web search, Word, PowerPoint, images (up to 3 per prompt), Videos (under 50mb) and PDF are supported. | Fix: Retain the preview notice's source list, but add: "The support guide linked from Microsoft's billing overview instead documents PowerPoint conversion and says conversion from other document types isn't supported; confirm which workflow your tenant exposes." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot.
- [supported, minor] What's changing; Scope / record: The notice directs users to Video Hub and Create video in the left menu. | Found: Open Clipchamp Video Hub - [CompanyName].sharepoint.com/_layouts/15/videohub.aspx?vhnav=video-agent-home- Go to Create video in the left menu | Fix: After the notice's entry instructions, add: "The support guide linked from Microsoft's billing overview instead directs users to the prompt box in Clipchamp Home, reached from https://m365.cloud.microsoft through the app launcher > More apps > Clipchamp; confirm which entry your tenant exposes." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot.
- [supported, minor] What's changing; Risk assessment: Data exposure; Governance guidance: At rollout / record: The preview notice says videos based on documents labeled above General can be viewed but not downloaded. | Found: Sensitivity labels: Videos created from documents with a sensitivity label above General can't be downloaded yet but can be viewed. | Fix: Retain the notice's attributed preview limitation and add: "The linked support guide instead distinguishes protected from unprotected PowerPoint labels: unprotected labeled files are supported, while protected files cannot be uploaded. Confirm which workflow your tenant exposes." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot.
- [supported, minor] What's changing; Why it matters; Risk assessment: Change & support; Governance guidance / record: The preview notice says editing individual scenes or elements in Clipchamp is not supported yet. | Found: Editing individual scenes or elements in Clipchamp isn't supported yet. | Fix: After the preview editing limitation, add: "The support guide linked from Microsoft's billing overview instead describes opening the video in the Clipchamp editor to edit the script, change the voice and replace stock footage; confirm which workflow your tenant exposes." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot. Retain the limitation's attribution to the preview notice.
- [supported, minor] Cost and licensing / absence: Neither the usage-based billing services table nor the supplied notice names a seat licence for this feature. | Found: Searched: read the usage-based-billing-overview-copilot-credits services table and supplied MC1560920 for a seat licence. The Clipchamp row has no licence note, and the notice specifies Copilot Credits rather than a seat licence. | Fix: After this narrowly accurate comparison, add: "The support guide linked from that table requires a work account (Microsoft Entra ID), a Microsoft 365 plan and access to Copilot Chat." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot. Keep licensing.model as "consumption" because the notice explicitly meters this feature.
- [supported, minor] Risk assessment: Security & identity / applicability: Access has two gates: Anthropic access and a spending policy that includes the feature. | Found: To enable access, admins must enable Anthropic models and configure Copilot Credits spending policies for intended users. | Fix: Replace "Access has two gates" with "Microsoft's preview notice names Anthropic access and spending-policy coverage as prerequisites". Add: "The support guide linked from the billing overview separately requires Clipchamp and AI video creation to be enabled by an administrator; confirm which workflow your tenant exposes." Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot.
-->
