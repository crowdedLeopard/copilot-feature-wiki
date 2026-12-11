---
title: "Microsoft 365 Copilot Chat: usage-based billing models in the model selector"
slug: "m365-copilot-chat-usage-based-billing-models-model-selector"
roadmapId: 571400
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat's model selector will offer Copilot Credit-billed models. Existing spending policies with Auto-apply new services on include them automatically; other users need a USL, usage-based billing and credits set up by an admin."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "December CY2026"
previewDate: "November CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "consumption"
  notes: "Needs a Microsoft 365 Copilot user subscription licence (USL) plus usage-based billing enabled and credits provided. Credits come from pay-as-you-go, a Copilot Credit Pre-purchase Plan (P3) or prepaid capacity packs; spending policies set limits. Per-model credit rates not yet published."
audiences: ["m365-admin","finops","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-chat","model-selector","usage-based-billing","copilot-credits","spending-policies","credit-requests","frontier-models"]
sources:
  - title: "Microsoft 365 Roadmap 571400"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571400"
    kind: "roadmap"
  - title: "MC1519122: (Updated) Microsoft Copilot: UBB models in Chat and Word, Excel, and PowerPoint via the model selector"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1519122"
    kind: "message-center"
  - title: "Understanding the user subscription license (USL) and usage-based billing (UBB)"
    url: "https://learn.microsoft.com/copilot/plan/user-subscription-license-usage-based-billing"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "Monitor Copilot Credit spending"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending"
    kind: "learn"
  - title: "Usage-based billing: What you see in the Microsoft 365 admin center vs. your Azure bill"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-compare-dashboard-views"
    kind: "learn"
  - title: "Access requests to usage-based billing experiences"
    url: "https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences"
    kind: "learn"
  - title: "Discovery setting for AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/discovery-setting-ai-experiences"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Enable Claude models only for Copilot experiences in Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "spendingPolicy resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicy"
    kind: "learn"
  - title: "Which users may use Anthropic (Claude) models (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#opt-in-to-use-claude-models"
    kind: "learn"
videos: []
related: ["copilot-credits"]
controls:
  - governs: "Usage-based billing, spending policies, limits and alerts"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > policy"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "The request body sets periodLimit and perUserLimit for policy and per-user monthly limits; this call does not configure alerts. Beta APIs can change and are unsupported in production."
  - governs: "Who can request access to usage-based billing experiences"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > All Settings > Access to usage-based billing experiences > Choose who can request a spending policy"
      docs: "https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences"
    api: null
    note: "Needs the Global administrator role. Changes can take up to 24 hours to apply. It does not complete usage-based billing setup by itself."
  - governs: "Which users may use Anthropic (Claude) models"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose who can access Anthropic models for Copilot and generative AI experiences"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#opt-in-to-use-claude-models"
    api: null
    note: "Needs the AI Administrator or Global Administrator role. Applies to Anthropic models, not to GPT-6 Astra."
confidence: "medium"
created: "2026-11-13"
updated: "2026-12-04"
roadmapModified: "2026-11-04T23:59:50"
changes:
  - date: "2026-11-13"
    note: "Initial briefing"
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-17"
    note: "Corrected after verification: separated access from planned credit requests, added the USL requirement, replaced allocation wording with spending limits, qualified model data terms, named the announced models, fixed control paths and the Graph call, and dropped the pay-as-you-go row."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected after verification: summary no longer says spending limits are required, the Anthropic access path and the credit-request path now follow the Learn steps, and the unmatched consumption checklist step was removed."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 85 statements confirmed"
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 85 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after verification: the spending-policy API row now points to the PATCH update call (policy and per-user limits, not alerts), and the dashboard note reports credits and local-currency cost estimates as the Learn pages state them."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 99 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 98 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected after verification: default state is now on for users under spending policies with Auto-apply new services enabled, action is act-now for the December rollout, control paths extended, and the December 2026 EU Data Boundary change for Claude models added."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 108 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2026-12-11"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 108
  confirmed: 104
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "b254b7c62e943390fe6afdad6c7cd0f2"
---

## What's changing

Copilot Chat's model selector will offer models that bill in **Copilot Credits** under usage-based billing (UBB). Microsoft describes UBB as covering advanced AI and frontier models, extending beyond the everyday AI included in the Microsoft 365 Copilot user subscription licence (USL). The roadmap item says tenant admins will need to provide credits so that users can interact with these models. Notice MC1519122 names **GPT-6 Astra** and **Claude Fable 5.1** as generally available UBB models with this rollout, says the previously communicated eligibility requirements for these models apply, and says users will not have access to UBB models unless UBB is enabled. The notice also covers Copilot in Word, Excel and PowerPoint, and says users will be able to set the reasoning effort level when using a UBB model in Chat.

The roadmap item says users who consume their credits will be able to request more from their tenant admins. MC1519122 says Microsoft plans to roll out that ability after the initial rollout and gives no date. Microsoft Learn already documents a **Credit requests** page for administrators (Microsoft 365 admin center > Copilot > Cost Management > Overview > Top Actions > View requests); whether requests made from the model selector reach it is not stated.

The admin side already exists: **Copilot** > **Cost Management** in the Microsoft 365 admin center provides identity-based spending policies. Microsoft's documentation describes spending policies as limit-based controls that define access and spending limits; they don't reserve or allocate Copilot Credits to users or groups. Credits are billed through the billing method you choose: pay-as-you-go to an Azure subscription, a Copilot Credit Pre-purchase Plan (P3) or existing prepaid capacity packs. Microsoft says admins must set up a billing policy before a user can use AI experiences that require UBB. The services Microsoft lists as managed by usage-based billing include models with usage-based billing in Copilot Chat and Office, and existing spending policies with **Auto-apply new services** enabled (the default for spending policies) automatically include newly supported services, so no new enablement action is required for that coverage ([Understand usage-based billing and cost management for Copilot Credits](https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits)).

The roadmap record lists the item as In development, with preview targeted for November CY2026 and General Availability targeted for December CY2026, for Worldwide (Standard Multi-Tenant), on desktop and web. MC1519122, updated 4 November 2026, gives the rollout windows: Frontier (Public) beginning early November 2026 and expected to complete by mid-November 2026; General Availability (Worldwide) beginning in early December 2026 (previously early November) and expected to complete by mid-December 2026.

## Why it matters

Microsoft describes the USL as the fixed-price foundation for everyday AI and UBB as the way to pay for advanced AI and frontier models. This change adds usage-based frontier models alongside the existing subscription-covered model choices, which introduces a per-interaction cost that varies with usage. Microsoft says admins must set up a billing policy before a user can use AI experiences that require UBB, and MC1519122 says users will not have access to UBB models unless UBB is enabled. Existing spending policies with Auto-apply new services enabled automatically include newly supported services, including UBB models in Chat and Office; no new enablement action is required for that coverage. Users without UBB coverage still need administrator setup, a USL and credits. Once it is enabled for a group, the cost signal is largely in the hands of users choosing from a dropdown.

Service owners should treat this as a budget feature first: decide who gets UBB and credits, what limits to set, and how users ask for more, before the December General Availability rollout reaches your tenant. It is also a communication task: users without UBB enabled and credits cannot use these models, and how Chat presents the models to them is not established.

## Risk assessment

**Data exposure**
- Terms differ by model. Claude models in Microsoft Copilot are currently excluded from the EU Data Boundary and, when applicable, in-country processing commitments. Microsoft also says Claude models are coming into the EU Data Boundary starting in December 2026. Its EU/EFTA/UK guidance recommends checking the Anthropic subprocessor setting before December 9, 2026: apps-only or unset selections will become All users; other selections, including No users, will not change ([Enable Claude models only for Copilot experiences in Microsoft 365 apps](https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps)). Where Anthropic acts as a Microsoft subprocessor, Microsoft's Product Terms and Data Protection Addendum apply; models labelled 'Anthropic models with Data Retention' are off by default, need a separate tenant opt-in and fall under Anthropic's own terms. Some Fable-class models may have different terms, so do not assume Claude Fable 5.1 and other Fable-class models share them. Assess the processing terms of each selectable model before enablement, and confirm GPT-6 Astra's terms with your account team, as the Anthropic subprocessor page covers Claude models.

**Security & identity**
- Spending policies are identity-based: they scope by users or groups, and a user who moves between Microsoft Entra ID groups takes on the new group's policy while keeping their consumption history. Groups used in spending policies become cost-bearing and need membership governance.

**Autonomy & actions**
- Not applicable.

**Change & support**
- In-product credit requests are planned for after the initial rollout (MC1519122), so users who hit a limit need an interim route. Microsoft Learn describes requests that do not match a custom request policy as continuing through the Microsoft credit request service, where they can be resolved in the Microsoft 365 admin center.
- Users without UBB enabled and credits cannot use these models, and how the selector presents them is not established. Expect help desk contacts during preview.
- The comparison article says dashboard totals and exports may be point-in-time views and describes the admin center view as credits-only, while the monitoring article documents estimated cost in local currency, including negotiated rates; those estimates might not match the bill. The monitoring article distinguishes point-in-time exports from dashboard views that continue retrieving live data.

## Cost and licensing

- **Licence.** Users need a Microsoft 365 Copilot USL: MC1519122 lists users with a USL and UBB enabled as affected, and the Learn page on the USL and UBB says UBB experiences consume Copilot Credits and require a USL for access. Enabled UBB and credits are additional requirements, not an alternative to the USL.
- **Variable.** Each interaction with a UBB model consumes Copilot Credits. Microsoft Learn documents no per-model credit rate for GPT-6 Astra or Claude Fable 5.1 at the time of writing (November 2026).
- Credits are paid through **pay-as-you-go** (Azure subscription), a **Copilot Credit Pre-purchase Plan (P3)** (discounted commit units over a one-year term, with usage beyond them billed as pay-as-you-go if that is enabled) or **prepaid capacity packs**.
- Policy-level and per-user monthly limits cap exposure; alerts warn at the thresholds you set. When users hit the limit they lose access to agents and services for the rest of the month. The monitoring documentation separately says a running task can complete without interruption after exceeding a per-user limit in a group spending policy.
- Indirect: FinOps time to design limits, handle requests and reconcile the admin center view with Azure Cost Management.

## Scope

- Users with a Microsoft 365 Copilot USL and UBB enabled (MC1519122), in tenants where an admin has enabled UBB and provided credits. Enabled UBB and credits are additional to the USL, not a replacement. Existing spending policies with Auto-apply new services enabled automatically include newly supported services, including UBB models in Chat and Office; no new enablement action is required for that coverage. Users without UBB coverage still need administrator setup, a USL and credits. The roadmap lists Chat on desktop and web.
- Worldwide (standard multi-tenant). Government cloud dates not published.
- Roles: Global administrator and Billing administrator add, select and change billing methods. AI administrator and License administrator can edit spending policies and manage limits and alerts, but can't create spending policies. The same Learn page also includes License Administrator among the roles it describes as read-only, so its guidance on that role is inconsistent. Reader roles view consumption.

## Governance guidance

### Before rollout
- Review existing spending policies now and turn off **Auto-apply new services** where future supported services should require review before inclusion.
- Decide who gets access first: a pilot group with a modest per-user limit, or UBB enabled for nobody until value is demonstrated (users cannot use UBB models unless UBB is enabled).
- Verify that pilot users hold a Microsoft 365 Copilot USL.
- Choose the billing method and set up the Azure subscription or P3 plan in Cost Management.
- Agree an interim process for users to ask for more credits, because in-product requests are planned after the initial rollout.

### At rollout
- Create an identity-based spending policy for the pilot group with per-user limits and alerts; leave **Auto-apply new services** on only if you want future supported services added to the policy automatically.
- Tell pilot users which models are metered, what a credit is, and how to request more.

### After rollout
- Set a decision date for widening or withdrawing the allocation.
- Watch Message center for published credit rates per model, the date in-product credit requests arrive and government cloud availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Usage-based billing, spending policies, limits and alerts</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit for policy and per-user monthly limits; this call does not configure alerts. Beta APIs can change and are unsupported in production.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › policy <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can request access to usage-based billing experiences</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Global administrator role. Changes can take up to 24 hours to apply. It does not complete usage-based billing setup by itself.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › All Settings › Access to usage-based billing experiences › Choose who can request a spending policy <a href="https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users may use Anthropic (Claude) models</strong><br><small>User</small><br><small class="controls__note">Needs the AI Administrator or Global Administrator role. Applies to Anthropic models, not to GPT-6 Astra.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose who can access Anthropic models for Copilot and generative AI experiences <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#opt-in-to-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Spending policies set access and limits; they don't allocate credits, which come from the billing method. Microsoft documents a separate discovery setting, **AI experiences enabled by usage-based billing**, as deprecated: it controlled visibility, while Cost Management controls access and spending. The access-request setting in the second row controls who can request a spending policy and does not complete UBB setup by itself, so choosing **No users** is not a way to hide or block the models.

The request body of the Graph call in the first row sets periodLimit and perUserLimit for policy and per-user monthly limits; this call does not configure alerts. Beta APIs can change and are unsupported in production. The Anthropic opt-in applies to Claude models and is also covered in [Copilot and Anthropic apps](https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps#manage-the-setting-in-the-microsoft-365-admin-center).

Administrators work through credit requests under Microsoft 365 admin center > Copilot > Cost Management > Overview > Top Actions > View requests, which opens the Credit requests page, described in [Monitor Copilot Credit spending](https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending#viewing-and-managing-credit-requests). MC1519122 says in-product requests are planned for after the initial rollout.

Azure Cost Management shows pay-as-you-go charges and P3 purchase or amortized cost for the linked Azure subscription. It doesn't show consumption against prepaid capacity packs, which is monitored in the Microsoft 365 or Power Platform admin center.

## Open questions

- What credit rate applies to GPT-6 Astra and Claude Fable 5.1? Watch Message center and the Learn pages on usage-based billing.
- When will in-product credit requests arrive, and will they appear on the Credit requests page? MC1519122 gives no date.
- Can administrators hide the metered options from the selector for users without UBB and credits, rather than showing them disabled?
- Whether per-model limits (as opposed to per-user) will be supported.

<!-- rationale
risk: Medium. This adds a user-driven spend path, and the terms differ by model: Claude models are excluded from the EU Data Boundary and some are covered by Anthropic's own terms. Exposure depends on who has usage-based billing enabled.
cost: Variable. The meter is Copilot Credits, consumed per interaction under usage-based billing on top of the Microsoft 365 Copilot user subscription licence. Per-model credit rates are not yet published.
impact: Medium. Licensed users with usage-based billing enabled and credits gain extra model choices; users already under a spending policy with Auto-apply new services on get them with no new enablement action. Others have no access until it is enabled.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: The Anthropic access path ends at Choose who can access Anthropic models for Copilot and generative AI experiences. | Found: Under Choose which users can access Anthropic models, select All users, or specify users and groups, and then select Save. | Fix: Replace controls[2].ui.path and the rendered path with 'Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models'. Change its docs fragment to '#enable-the-use-claude-models' at https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor. Older search excerpts retain the old label, but both currently fetched Claude articles give the new label. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] Risk assessment: Data exposure; rationale: risk / availability: Claude models in Microsoft Copilot are currently excluded from the EU Data Boundary. | Found: As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary. Other Claude models aren't yet covered by the EU Data Boundary processing commitment. | Fix: Replace the blanket EU Data Boundary exclusion in Data exposure with: 'Other Claude models, including Claude Fable 5.1, are not yet covered by the EU Data Boundary processing commitment; as of December 9, 2026, eligible customers can use Claude Opus 5.5 and Sonnet 5.5 with processing within that boundary.' In the risk rationale replace 'Claude models are excluded from the EU Data Boundary' with 'Claude Fable 5.1 is not yet covered by the EU Data Boundary processing commitment'. Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#exclusions. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] Risk assessment: Data exposure / default: Apps-only or unset Anthropic selections will become All users in an upcoming December 9 change. | Found: There are important setting changes that took effect on December 9, 2026 ... For customers who had this option selected, or who hadn't selected an option, Claude models are now enabled for all users. | Fix: Replace 'apps-only or unset selections will become All users; other selections, including No users, will not change' with 'as of December 9, 2026, apps-only or unset selections became All users; other selections, including No users, were unchanged'. Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps#important-setting-changes-that-took-effect-on-december-9-2026. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Spending policies are edited at Microsoft 365 admin center > Copilot > Cost Management > Configuration > policy. | Found: Select the Configuration tab. ... Select the spending policy you want to edit. ... The spending policy details fly-out opens, where you can modify its settings. | Fix: Extend controls[0].ui.path and the rendered route to 'Copilot > Cost Management > Configuration > policy > Spending limits'. Add to the row note: 'Alerts, and Email alert settings are also available in the policy details fly-out.' The Edit spending policy section at https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits documents these controls. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
- [unsupported, minor] Risk assessment: Data exposure / date: Microsoft's current EU/EFTA/UK guidance recommends checking the Anthropic setting before December 9, 2026. | Found: Searched: 'Copilot Anthropic subprocessor settings Microsoft Graph API PowerShell access users'. Read connect-to-ai-subprocessor and copilot-anthropic-apps; current text recommends checking, but reports December 9 changes as already effective, not a future check-by date. | Fix: Replace 'Its EU/EFTA/UK guidance recommends checking the Anthropic subprocessor setting before December 9, 2026' with 'Its EU/EFTA/UK guidance recommends checking the Anthropic subprocessor setting'. The recommendation is in https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps.
-->
