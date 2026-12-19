---
title: "Microsoft 365 Copilot Chat: usage-based billing models in the model selector"
slug: "m365-copilot-chat-usage-based-billing-models-model-selector"
roadmapId: 571400
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat's model selector offers models billed in Copilot Credits, such as GPT-6 Astra and Claude Fable 5.1. Users need a USL and a spending policy; policies with Auto-apply new services on pick these models up with no further admin action."
status: "launched"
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
  notes: "Usage-based billing experiences consume Copilot Credits and require a Microsoft 365 Copilot user subscription licence (USL). Credits are billed through pay-as-you-go, a Copilot Credit Pre-purchase Plan (P3) or prepaid capacity packs. Per-model credit rates are not yet published."
audiences: ["m365-admin","finops","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-chat","model-selector","usage-based-billing","copilot-credits","spending-policies","credit-requests","frontier-models","anthropic"]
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
  - title: "Access requests to usage-based billing experiences"
    url: "https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Microsoft 365 Copilot Cost Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/overview"
    kind: "learn"
  - title: "spendingPolicy resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicy"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Whether a spending policy covers usage-based billing models in Copilot Chat and Office (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update"
    kind: "learn"
  - title: "Monthly policy limit and per-user limit for Copilot Credits (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Approval of users' credit requests (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/creditrequest-update"
    kind: "learn"
  - title: "Which users may use Anthropic (Claude) models, including Claude Fable 5.1 (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    kind: "learn"
videos: []
related: ["spending-policies","copilot-credits","m365-copilot-copilot-extensibility-it-admins-will-be-able-to-enable-anthropic-models-by-sp","m365-copilot-choose-anthropic-models-when-editing-with-copilot-in-word"]
controls:
  - governs: "Whether a spending policy covers usage-based billing models in Copilot Chat and Office"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Agents and services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings/{serviceId}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update"
    note: "The request body sets state; disabled excludes the service. The reference gives cowork and workIQ as serviceId examples and no serviceId for these models."
  - governs: "Whether newly supported services join a spending policy automatically"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Auto-apply new services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api: null
    note: "On by default. Policies created with it on already include these models."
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
    note: "The request body sets periodLimit and perUserLimit. Per-user limit minimum is 2,000 credits per month."
  - governs: "Who can request a spending policy when they meet a usage-based billing experience"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > All Settings > Access to usage-based billing experiences > Choose who can request a spending policy"
      docs: "https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences"
    api: null
    note: "Needs the Global administrator or AI Administrator role. All users is the default. Changes might take up to 24 hours to apply."
  - governs: "Approval of users' credit requests"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Overview > Top Actions > View requests"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/creditRequests/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/creditrequest-update"
    note: "The request body sets state to approved or rejected. Delegated only; Global Administrator, Billing Administrator or AI Administrator."
  - governs: "Which users may use Anthropic (Claude) models, including Claude Fable 5.1"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    api: null
    note: "Needs the AI Administrator or Global Administrator role. Enforced at provider level across Microsoft Copilot and Copilot Studio; does not cover GPT-6 Astra."
confidence: "medium"
created: "2026-11-13"
updated: "2026-12-19"
roadmapModified: "2026-12-18T23:08:53"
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
  - date: "2026-12-11"
    note: "Corrected after verification: the Anthropic access path ends at the current label, and the EU Data Boundary and December 9, 2026 setting changes are reported as having taken effect (Claude Opus 5.5 and Sonnet 5.5 in the boundary, Claude Fable 5.1 not yet)."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 109 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected after verification: the EU Data Boundary note now says Claude Opus 5.5 and Sonnet 5.5 stay in the boundary only with Models hosted within the EU selected and flex routing disabled; the spending-policy path ends at Spending limits."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 123 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 119 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected after verification: the access-request control now names the Global administrator or AI Administrator role, as the Learn page states."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 114 statements confirmed"
  - date: "2026-12-19"
    note: "Status moved to Launched; added the 2,000-credit per-user minimum, Graph calls for policy service settings and credit requests, the Auto-apply and credit-request rows, and the current Claude Fable 5.1 terms."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 104 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 10
verification:
  status: "held"
  date: "2026-12-19"
  version: 10
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 104
  confirmed: 100
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "017ba59c31336a1489cd23ea35286348"
---

## What's changing

Copilot Chat's model selector now offers models that bill in **Copilot Credits** under usage-based billing (UBB), Microsoft's pay-per-use route for advanced AI. Microsoft's notice MC1519122 names **GPT-6 Astra** and **Claude Fable 5.1** as generally available UBB models with this rollout, says they also appear when using Copilot in Word, Excel and PowerPoint, and says users will be able to set the reasoning effort level when using a UBB model in Chat. Microsoft Learn describes UBB as the payment route for newer agentic frontier models such as Astra and Fable, separate from the models included in the Microsoft 365 Copilot user subscription licence (USL) with fair use or limits ([Understanding the USL and UBB](https://learn.microsoft.com/copilot/plan/user-subscription-license-usage-based-billing)).

Access runs through **spending policies** in Microsoft 365 admin center > Copilot > Cost Management. Microsoft lists models with usage-based billing in Copilot Chat and Office among the services those policies manage, and the **Auto-apply new services** setting, on by default, adds newly supported services to a policy automatically ([Understand usage-based billing and cost management for Copilot Credits](https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits)). A tenant that already runs a policy with that setting on therefore gives its users these models without a new action. MC1519122 says users will not have access to UBB models unless UBB is enabled.

The roadmap item says users who consume their credits will be able to request more from their tenant admins. MC1519122 says Microsoft plans to roll out that ability after the initial rollout, and gives no date.

The roadmap record now lists the item as Launched, with preview targeted for November CY2026 and General Availability for December CY2026, for Worldwide (Standard Multi-Tenant), on desktop and web. MC1519122 (updated 4 November 2026) gives Frontier (Public) as beginning early November 2026 and expected to complete by mid-November 2026, and General Availability (Worldwide) as beginning in early December 2026 and expected to complete by mid-December 2026. It sets no act-by date.

## Why it matters

This puts a metered choice in a dropdown that every licensed user sees. Microsoft says admins must set up a billing policy before a user can use AI experiences that require UBB, so a tenant with no policy sees no spend. A tenant that activated usage-based billing for Cowork or other services is in a different position: the default policy targets all users, Auto-apply new services is on by default, and these models join that policy's budget unless someone turned the setting off.

Treat it as a budget decision first. Check which policies now cover the models, whether their per-user limits suit chat-style use as well as long-running agent work, and how users ask for more once they hit a limit.

## Risk assessment

**Data exposure**
- MC1519122 says these models process user prompts and Microsoft 365 data available through Copilot according to existing permissions and configuration; nothing new is reachable, but the processor differs by model.
- Claude Fable 5.1: for certain organisations it is available with Anthropic acting as a subprocessor under Microsoft's Product Terms and Data Protection Addendum, with no other opt-in beyond enabling Claude models; Microsoft asks organisations to contact their account team about eligibility. Only Claude Opus 5.5 and Sonnet 5.5 are covered by the EU Data Boundary processing commitment; other Claude models are not yet ([Claude models from Anthropic in Microsoft Online Services](https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor)).
- The Anthropic page says Microsoft enables Claude models on by default for most commercial customers, while the Microsoft Copilot overview says Anthropic subprocessors aren't available to all users by default. Check your tenant's Anthropic setting rather than relying on either statement.

**Security & identity**
- Spending policies scope by security group. A user who moves to another Microsoft Entra ID group takes on that group's policy and keeps their consumption history, so groups used in policies become cost-bearing and need membership governance.

**Autonomy & actions**
- No change: the models answer prompts in Chat and the Office apps; MC1519122 describes no new actions.

**Change & support**
- Users without a spending policy see a request or learn-more prompt depending on the access-request setting, and in-product credit requests are planned for later, so the help desk needs a route for access and limit increases.

## Cost and licensing

- **Licence.** UBB experiences consume Copilot Credits and require a USL for access ([Understanding the USL and UBB](https://learn.microsoft.com/copilot/plan/user-subscription-license-usage-based-billing)). MC1519122 lists users with a USL and UBB enabled as affected.
- **Meter.** Copilot Credits, billed through pay-as-you-go to an Azure subscription, a Copilot Credit Pre-purchase Plan (P3) or prepaid capacity packs. A policy uses prepaid credits first; when a subscription's credits run out, usage continues on pay-as-you-go ([Set up usage-based billing](https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup)).
- **Limits.** A limited monthly budget stops use for the rest of the month once users hit it, until credits reset on the first of the month. The per-user monthly limit must be at least 2,000 credits per user per month, a minimum Microsoft says may evolve. A running task that exceeds a per-user limit in a group policy can complete without interruption ([Managing AI experiences enabled by usage-based billing](https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits)). Spending policies set limits; they don't reserve or allocate credits.
- **Reporting.** The Consumption tab's cost column is an estimate in local currency, including negotiated rates, and might not match your bill.
- **Not yet published:** a credit rate for GPT-6 Astra or Claude Fable 5.1 in Chat.

## Scope

- **Users:** holders of a Microsoft 365 Copilot USL who are covered by a spending policy that includes these models (MC1519122 lists users with a USL and UBB enabled).
- **Surfaces:** Chat in the Microsoft Copilot app and Copilot in Word, Excel and PowerPoint (MC1519122); the roadmap lists desktop and web.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Roles:** Global administrator and Billing administrator add and change billing methods. AI administrator and License administrator can edit spending policies, limits, alerts and billing methods but can't create policies. The same page lists License Administrator among read-only reader roles, so its role guidance is inconsistent.

## Governance guidance

### Before rollout
- List every spending policy under Copilot > Cost Management > Configuration and check whether Auto-apply new services is on; those policies now cover UBB models in Chat and Office.
- Disable the UBB models service on policies whose budget was sized for other services, or exclude groups that should not use these models.
- Set per-user monthly limits on each policy that covers the models, at or above the 2,000-credit minimum.
- Check the Anthropic subprocessor setting to decide who can use Claude Fable 5.1, and ask your account team whether your organisation is eligible for it under Microsoft's terms.

### At rollout
- Set the access-request setting to All users, specific groups or No users, with a custom link to your internal process.
- Tell users which models spend credits and how to ask for more.

### After rollout
- Review the Credit requests page and the Consumption tab weekly for users near their limits.
- Watch Message center for per-model credit rates and the date in-product credit requests arrive.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a spending policy covers usage-based billing models in Copilot Chat and Office</strong><br><small>Group</small><br><small class="controls__note">The request body sets state; disabled excludes the service. The reference gives cowork and workIQ as serviceId examples and no serviceId for these models.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Agents and services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings/{serviceId}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether newly supported services join a spending policy automatically</strong><br><small>Group</small><br><small class="controls__note">On by default. Policies created with it on already include these models.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Select agents and services › Auto-apply new services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Monthly policy limit and per-user limit for Copilot Credits</strong><br><small>Group</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit. Per-user limit minimum is 2,000 credits per month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can request a spending policy when they meet a usage-based billing experience</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Global administrator or AI Administrator role. All users is the default. Changes might take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › All Settings › Access to usage-based billing experiences › Choose who can request a spending policy <a href="https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Approval of users' credit requests</strong><br><small>User</small><br><small class="controls__note">The request body sets state to approved or rejected. Delegated only; Global Administrator, Billing Administrator or AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Overview › Top Actions › View requests <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/creditRequests/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/creditrequest-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users may use Anthropic (Claude) models, including Claude Fable 5.1</strong><br><small>User</small><br><small class="controls__note">Needs the AI Administrator or Global Administrator role. Enforced at provider level across Microsoft Copilot and Copilot Studio; does not cover GPT-6 Astra.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

A spending policy is the gate: Microsoft says admins must set up a billing policy before a user can use UBB experiences, and the policy's limits decide how much they spend. Model templates, which pick models per policy, currently apply only to Copilot Cowork, and Microsoft Learn documents no setting that allows one UBB model in Chat while excluding another, at the time of writing (December 2026). The Anthropic setting works at provider level, so it covers Claude Fable 5.1 along with other Claude models.

Creating a policy needs the Global administrator or Billing administrator role; with delegated Graph access, only those two roles can create spending policies. The Graph calls are beta, which Microsoft says is subject to change and unsupported in production. Credit request decisions through Graph need delegated access.

## Open questions

- What credit rate applies to GPT-6 Astra and Claude Fable 5.1 in Chat, and does the reasoning effort level change it? Watch Message center and the Copilot Credits guide.
- Which serviceId identifies UBB models in Chat and Office in the Cost Management Graph API?
- When will in-product credit requests for these models arrive, and will they land on the Credit requests page? MC1519122 gives no date.
- How does the model selector present these models to users who have no spending policy?
- Will model templates extend from Cowork to the Chat model selector?

<!-- rationale
risk: Medium. Each prompt to these models spends Copilot Credits, and existing spending policies with Auto-apply new services on include the models automatically; policy and per-user limits govern the spend.
cost: Variable. The meter is Copilot Credits, on top of the Microsoft 365 Copilot user subscription licence. A credit rate for GPT-6 Astra or Claude Fable 5.1 in Chat is not yet published.
impact: Medium. Licensed users covered by a spending policy see extra model choices in Chat, Word, Excel and PowerPoint; users without a policy have no access until an admin provides one.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Every licensed user sees the dropdown containing the metered choice. | Found: Searched: Copilot Chat model selector spending policy users see. Read Copilot overview, access-request guidance and MC1519122; they describe conditional access, not universal visibility of the billed choices. | Fix: Replace the first sentence with: 'This puts a metered choice in the model selector for eligible users with UBB enabled.' MC1519122 supports conditional access, not what every licensed user sees.
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The add-policy route goes directly from + Add spending policy to Select agents and services > Auto-apply new services. | Found: Create and name the policy and then choose Identity as the scope. ... Select Next. ... Select agents and services | Fix: In controls[1].ui.path and the rendered row, use 'Copilot > Cost Management > Configuration > + Add spending policy > Identity > Select agents and services > Auto-apply new services'. The cited page requires choosing Identity before reaching the agents-and-services step. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
- [contradicted, blocker] Governance controls / absence: Microsoft Learn documents no setting that allows one UBB model in Chat while excluding another. | Found: If you select Models hosted within the EU, only Claude models that are included in the EU Data Boundary will be available to your users. Currently, that's only Claude Opus 5.5 and Sonnet 5.5 models. | Fix: Delete ', and Microsoft Learn documents no setting that allows one UBB model in Chat while excluding another, at the time of writing (December 2026)' and end the preceding Cowork sentence with a period. The claim is broader than per-model spending-policy selection: the documented Anthropic controls can exclude Fable 5.1 without excluding OpenAI Astra. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; After rollout; Governance controls table / consistency: The checklist names group exclusion and Consumption review without corresponding control rows. | Found: 'or exclude groups that should not use these models'; 'Review the Credit requests page and the Consumption tab weekly'; the six control rows give neither policy-scope editing nor the Consumption route. | Fix: Remove 'or exclude groups that should not use these models' from Before rollout, ending the sentence after 'other services'. Replace the After rollout review bullet with 'Review the Credit requests page weekly.' This aligns the checklist with its existing rows without adding controls.
-->
