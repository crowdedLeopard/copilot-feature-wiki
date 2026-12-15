---
title: "Copilot in SharePoint and OneDrive: users choose the AI model and reasoning effort, billed in Copilot Credits"
slug: "m365-copilot-choose-the-ai-model-and-reasoning-effort-in-sharepoint-and-onedrive"
roadmapId: 582729
topic: "m365-copilot"
products: ["OneDrive","SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "Where Copilot Credits are enabled, users will pick a model and reasoning effort for Copilot in SharePoint and OneDrive. Auto stays included; a chosen model spends credits. Check spending policies and AI provider access before January 2027."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Copilot in SharePoint needs a Microsoft 365 Copilot licence. The roadmap item states Auto is included with that licence and a chosen model uses Copilot Credits through usage-based billing. A credit rate for model choice is not yet published."
audiences: ["m365-admin","finops","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-in-sharepoint","onedrive","sharepoint","model-selector","copilot-credits","spending-policies","usage-based-billing","anthropic"]
sources:
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "spendingPolicy resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicy"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 582729"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582729"
    kind: "roadmap"
  - title: "Which users can use Anthropic (Claude) models in Microsoft Copilot experiences (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    kind: "learn"
  - title: "Monthly policy limit and per-user limit for Copilot Credits (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Whether a spending policy's users can spend Copilot Credits on advanced work in SharePoint (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
videos: []
related: ["spending-policies","copilot-credits","m365-copilot-when-using-agent-mode-in-word-you-will-be-able-to-manually-select-which-model","m365-copilot-copilot-extensibility-it-admins-will-be-able-to-enable-anthropic-models-by-sp","onedrive-m365-copilot-in-onedrive"]
controls:
  - governs: "Which users can use Anthropic (Claude) models in Microsoft Copilot experiences"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    api: null
    note: "AI Administrator or Global Administrator. Applied per provider across Microsoft Copilot and Copilot Studio; which providers SharePoint and OneDrive offer is not yet documented."
  - governs: "Monthly policy limit and per-user limit for Copilot Credits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Spending limits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "The request body sets periodLimit and perUserLimit. Users who hit a limit lose access to agents and services until credits reset on the first of the month."
  - governs: "Whether a spending policy's users can spend Copilot Credits on advanced work in SharePoint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Agents and services > Advanced work in SharePoint"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "The request body sets serviceId and state. Whether model-choice chats bill under this service is not yet documented."
  - governs: "Whether newly supported Copilot services join a spending policy automatically"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Auto-apply new services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api: null
    note: "Selected by default for spending policies."
  - governs: "Which models and reasoning effort levels users can choose in SharePoint and OneDrive"
    scope: "tenant"
    ui: null
    api: null
    note: "Model templates in spending policies are currently available only for Copilot Cowork."
confidence: "medium"
created: "2026-12-15"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-15"
    note: "New briefing: model and reasoning effort choice for Copilot in SharePoint and OneDrive, targeted for January CY2027, with spending policy and AI provider controls."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-15"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 63
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "47a6588bb13c067f592b87d2e378d2fa"
---

## What's changing

Microsoft plans to let users choose which AI model Copilot in SharePoint and OneDrive uses, and how much reasoning effort it applies, from Light to Max. The roadmap item states that this is for users whose organisation has enabled Copilot Credits, that **Auto** remains the default and is included with Microsoft 365 Copilot, and that choosing a specific model uses Copilot Credits for that chat. It also states that admins control which model providers are available in their organisation.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The current [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page says Copilot in SharePoint currently runs on a Microsoft-managed reasoning model from OpenAI, that Microsoft selects and manages the model, and that you don't need to configure a model. The roadmap item describes a change from that.

The roadmap lists the item as In development, with General Availability targeted for January CY2027, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This moves a spending decision from the administrator to the individual user. Once a tenant has Copilot Credits enabled, the roadmap says users can pick a specific model for a chat and that chat draws credits; Auto stays the default, so a user who never opens the selector stays on the included experience. The amount drawn is bounded by the spending policies that already govern Copilot Credits, not by anything specific to SharePoint or OneDrive that Microsoft has documented. Expect the first sign of uptake to be in the Cost Management dashboard rather than in a support ticket.

The second question is which providers' models users reach. Microsoft enables Claude models from Anthropic by default for most customers in commercial cloud, and the AI provider setting in the Microsoft 365 admin center decides which users can use them. Microsoft has not said which providers or models will appear in the SharePoint and OneDrive selector, so check the provider setting now rather than after users start choosing.

## Risk assessment

**Data exposure**
- Choosing a non-default model may send SharePoint and OneDrive content to a different provider's model. The AI provider setting decides which users can use Anthropic models; Microsoft documents that as of December 9, 2026 only Claude Opus 5.5 and Claude Sonnet 5.5 are processed within the EU Data Boundary for eligible customers, and that Claude models are excluded from in-country processing commitments when applicable.
- Restricted Content Discovery still applies: where it is enabled on a site, Copilot in SharePoint and AI actions don't appear on that site.

**Security & identity**
- No change documented: the roadmap describes a choice of model and effort, and Microsoft has not described any new identity or permission. Access to Anthropic models is assigned per provider to users or Microsoft Entra ID security groups.

**Autonomy & actions**
- No change documented: the roadmap describes a model and effort choice for a chat, not new actions.

**Change & support**
- Users who pick a model and then reach their spending policy limit lose access to agents and services for the rest of the month, which will reach the helpdesk as Copilot stopping mid-month.
- Microsoft documents no admin setting that limits which models or reasoning effort levels are offered in SharePoint and OneDrive at the time of writing (December 2026); model templates in spending policies are currently available only for Copilot Cowork.

## Cost and licensing

**Licence.** The Get started with Copilot in SharePoint page says users must have an active Microsoft 365 Copilot licence, and that everyday Copilot in SharePoint capabilities are included with it. The roadmap item states that Auto is included with Microsoft 365 Copilot.

**Meter.** The roadmap item states that choosing a specific model uses Copilot Credits for that chat, billed through usage-based billing set up with spending policies in the Microsoft 365 admin center. A credit rate for choosing a model in SharePoint or OneDrive is not yet published; the SharePoint page says only that Copilot Credit consumption varies with the type and complexity of the task and the nature and volume of the content. The services listed for usage-based billing include Advanced work in SharePoint and Advanced work in OneDrive (Copilot licence required); which service a model-choice chat is billed under is not yet documented.

**Limits.** A spending policy sets a monthly limit for the policy and an optional monthly limit per user (controls table, row 2). Microsoft's guidance asks for at least 2,000 credits per user per month. When users hit the limit they lose access to agents and services until credits reset on the first of the month. A policy uses prepaid credits (capacity packs or pre-purchase plans) first, then moves to pay-as-you-go.

**Indirect costs.** Admin time to review spending policies and the AI provider setting, and user communication about what Auto includes.

## Scope

- **Users:** per the roadmap item, users whose organisation has enabled Copilot Credits; Copilot in SharePoint needs a Microsoft 365 Copilot licence.
- **Roles:** AI Administrator or Global Administrator for the AI provider setting; Global administrators and Billing administrators can override a spending policy's billing method.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The SharePoint page says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** Web.
- **Rollout:** In development, General Availability targeted for January CY2027.

## Governance guidance

### Before rollout
- Review each spending policy's per-user and policy monthly limits in the Microsoft 365 admin center, so that one user who picks a model does not spend the whole policy budget.
- Check whether each spending policy has Auto-apply new services turned on, and turn it off for policies that should not take on new billable services without review.
- Confirm who can use Anthropic models under AI providers operating as Microsoft subprocessors, using the AI Administrator role.
- Tell Copilot users in SharePoint and OneDrive that Auto is included and that choosing a model spends Copilot Credits.

### At rollout
- Watch Message center and the Get started with Copilot in SharePoint page for which models, providers and spending-policy service the selector uses.
- Confirm which spending-policy service the first model-choice chats are billed under before adjusting limits.

### After rollout
- Compare Copilot Credit consumption for SharePoint and OneDrive against the policy limits each month, and adjust per-user limits for heavy users.
- Review credit requests from users who reach their limit, and decide whether model choice justifies a higher allowance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Anthropic (Claude) models in Microsoft Copilot experiences</strong><br><small>Group</small><br><small class="controls__note">AI Administrator or Global Administrator. Applied per provider across Microsoft Copilot and Copilot Studio; which providers SharePoint and OneDrive offer is not yet documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Monthly policy limit and per-user limit for Copilot Credits</strong><br><small>Group</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit. Users who hit a limit lose access to agents and services until credits reset on the first of the month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a spending policy's users can spend Copilot Credits on advanced work in SharePoint</strong><br><small>Group</small><br><small class="controls__note">The request body sets serviceId and state. Whether model-choice chats bill under this service is not yet documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Agents and services › Advanced work in SharePoint <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether newly supported Copilot services join a spending policy automatically</strong><br><small class="controls__note">Selected by default for spending policies.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Select agents and services › Auto-apply new services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which models and reasoning effort levels users can choose in SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Model templates in spending policies are currently available only for Copilot Cowork.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Spending policies bound total Copilot Credits per user and per policy; the model templates that restrict which models a policy allows are currently available only for Copilot Cowork. The SharePoint page calls the automatic-inclusion option **Allow new agents and services as they become available**, while the spending policy page calls it **Auto-apply new services**. The Graph serviceSettings reference gives cowork and workIQ as example serviceId values and gives none for SharePoint or OneDrive. The AI provider setting is applied per provider across Microsoft Copilot and Copilot Studio experiences and needs the AI Administrator or Global Administrator role. Site owners can also use **Site AI settings** (Settings > Site AI) to manage how users interact with AI on their site, and Restricted Content Discovery hides Copilot in SharePoint on sites where it is enabled.

## Open questions

- Which models and providers will the SharePoint and OneDrive selector offer, and will it follow the AI provider setting? Watch the Get started with Copilot in SharePoint page.
- How many Copilot Credits does a chat with a chosen model use at each reasoning effort level? Watch the Copilot Credits licensing guide and Message center.
- Which spending-policy service (Advanced work in SharePoint, Advanced work in OneDrive or another) governs model-choice chats, and what is its Graph serviceId?
- Will model templates, now limited to Copilot Cowork, extend to SharePoint and OneDrive so admins can restrict models per policy?
- Will users see the same confirmation and /cost reporting before spending credits on a chosen model as they do for advanced work?

<!-- rationale
risk: Medium. Each user can decide, chat by chat, to spend Copilot Credits on a specific model; spending policy limits and the AI provider setting cover this, but no per-model or per-feature switch is documented.
cost: Variable. Auto is included with Microsoft 365 Copilot, but choosing a specific model uses Copilot Credits for that chat; a credit rate for this feature is not yet published.
impact: Medium. Microsoft 365 Copilot users in tenants with Copilot Credits enabled see a new choice in SharePoint and OneDrive on the web; Auto remains the default, so only users who pick a model change how they are billed.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / behaviour: As of December 9, 2026, Claude Opus 5.5 and Claude Sonnet 5.5 are processed within the EU Data Boundary for eligible customers, without further qualifications. | Found: If you want all processing to occur in the EU Data Boundary, select Models hosted within the EU and disable flex routing. | Fix: Replace the EU-processing clause with: 'As of December 9, 2026, eligible EU Data Boundary customers can select Models hosted within the EU for Claude Opus 5.5 and Claude Sonnet 5.5; Microsoft says to disable flex routing as well if all processing must remain within the EU Data Boundary.' Keep the separate in-country processing exclusion. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] controls[3].ui; Governance controls table row 4 / admin-path: The path from + Add spending policy directly to Select agents and services gives the required route to Auto-apply new services. | Found: Create and name the policy and then choose Identity as the scope. Use this option when you need to manage usage by users or groups for a supported service. | Fix: Replace controls[3].ui.path and its rendered counterpart with 'Copilot > Cost Management > Configuration > + Add spending policy > Policy scope > Identity > Select agents and services > Auto-apply new services'. The omitted Identity choice selects the policy type, not merely its target users. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
- [contradicted, blocker] Why it matters: first paragraph / cost: A user who never opens the model selector stays on the included experience. | Found: Everyday individual productivity is included with the Microsoft 365 Copilot license. Advanced work requires usage-based billing and consumes Copilot Credits. | Fix: Replace 'Auto stays the default, so a user who never opens the selector stays on the included experience' with 'The roadmap states that Auto remains the default and is included with Microsoft 365 Copilot'. Not choosing a model does not establish that other SharePoint work is unmetered. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls table row 2 / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} sets policy and per-user limits through periodLimit and perUserLimit. | Found: PATCH /copilot/costManagement/spendingPolicies/{id} ... The following properties can be updated: displayName, periodLimit, perUserLimit, and billingMethods. ... APIs under the /beta version are subject to change. | Fix: Append 'Beta API; use in production applications is not supported.' to controls[1].note and the corresponding rendered table note. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [supported, minor] controls[2].ui; Governance controls table row 3 / admin-path: The printed path reaches Advanced work in SharePoint in the add-spending-policy workflow. | Found: Select Add spending policy and give the policy a name. ... Under Access scope, choose whether the policy applies to all users or to specific security groups. ... Under Agents and services, select Advanced work in SharePoint. | Fix: Include the omitted scope section: 'Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint'. The source describes choosing all users or specific security groups under Access scope. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[2].api; Governance controls table row 3 / command: POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings adds a governed service using serviceId and state. | Found: Create a new spendingPolicyServiceSetting object to add a service to an existing spending policy. ... POST /copilot/costManagement/spendingPolicies/{id}/serviceSettings ... Required properties are serviceId and state. | Fix: Append 'Beta API; use in production applications is not supported.' to controls[2].note and the corresponding rendered table note. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create
-->
