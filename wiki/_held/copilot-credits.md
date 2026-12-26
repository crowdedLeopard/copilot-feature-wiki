---
kind: "concept"
title: "Copilot Credits: the shared meter for usage-based AI billing"
slug: "copilot-credits"
summary: "Copilot Credits are the common currency Microsoft uses to meter eligible AI services with usage-based billing, such as Cowork, Copilot Studio and Work IQ APIs. Administrators choose how credits are paid for (capacity packs, P3 or pay-as-you-go), where they are allocated and how consumption is watched."
created: "2026-11-13"
updated: "2026-12-17"
version: 7
tags: ["copilot-credits","usage-based-billing","pay-as-you-go","p3","capacity-packs","cost-management","finops","spending-policies","m365-admin-center","power-platform-admin-center"]
covers: ["usage-based-billing","pay-as-you-go","p3","capacity-packs"]
sources:
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Understanding the user subscription license (USL) and usage-based billing (UBB)"
    url: "https://learn.microsoft.com/copilot/plan/user-subscription-license-usage-based-billing"
    kind: "learn"
  - title: "Usage-based billing: What you see in the Microsoft 365 admin center vs. your Azure bill"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-compare-dashboard-views"
    kind: "learn"
  - title: "Optimize Copilot Credit costs with a pre-purchase plan"
    url: "https://learn.microsoft.com/azure/cost-management-billing/reservations/copilot-credit-p3"
    kind: "learn"
  - title: "Optimize Microsoft Foundry, Microsoft Copilot Studio, Microsoft Fabric, and GitHub costs with Microsoft Agent prepurchase plan"
    url: "https://learn.microsoft.com/azure/cost-management-billing/reservations/agent-pre-purchase"
    kind: "learn"
  - title: "Manage Copilot Credits and capacity for Copilot Studio"
    url: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    kind: "learn"
  - title: "Tutorial: Manage Copilot Credits allocations programmatically"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "List costManagementServiceUsageRecords"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/costmanagementserviceusagerecord-list"
    kind: "learn"
related: ["spending-policies","work-iq","managed-environments","agent-evaluation","m365-copilot-chat-usage-based-billing-models-model-selector","microsoft-teams-consecutive-interpretation-in-interpreter"]
controls:
  - governs: "Billing method for a spending policy (capacity packs, P3 or pay-as-you-go)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Billing method"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta. Body property billingMethods; adding payAsYouGo needs a complete billingInstrument. If-Match ETag required. UI: Global or Billing administrator."
  - governs: "Purchase of a Copilot Credit Pre-purchase Plan (P3)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > Buy Pre-purchase Credits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    api: null
    note: "Can also be bought through the Azure portal."
  - governs: "Copilot Credits allocated to a Power Platform environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Summary > Prepaid capacity > Manage Capacity > environment > Copilot Credits"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "Entitlement ID MCSMessages. Power Platform Administrator or Global Administrator, or equivalent. The request body sets scope.environmentId and allocatedEntitlements[].allocation.quantity for entitlementId MCSMessages."
  - governs: "What an environment uses after its allocation is exhausted (capacity overages)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Summary > Prepaid capacity > Manage Capacity > environment > Capacity overages"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "The request body sets allocatedEntitlements[].enforcementRules[].enabled for ruleType TenantPool; disable tenant draw and leave no pay-as-you-go overage source enabled to restrict the environment to its allocation."
  - governs: "Monthly credit limit, notifications and hard stop for a Copilot Studio agent"
    scope: "agent"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Summary > Manage Agents"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    api: null
    note: "Limits are not applied instantly and do not stop agent flows the agent calls."
  - governs: "Credit consumption by spending policy, user, group, agent and service"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Consumption"
      docs: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    api:
      kind: "graph"
      call: "GET https://graph.microsoft.com/beta/copilot/costManagement/usageReports/serviceUsageRecords"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/costmanagementserviceusagerecord-list"
    note: "Read-only. Beta API returns per-service totals for one completed UTC day, in credits without pricing."
confidence: "medium"
dependents: 236
changes:
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after the independent check: reworded the model-selector, licence-inclusion, spending-distribution, Power Platform navigation and uncovered-scope statements, and added the controls table."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 108 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-16"
    note: "Corrected the Graph and Power Platform API calls (request bodies, all-users and initially-disabled qualifiers, policy-level alerts, service-level usage totals) and added the Microsoft 365 channels qualification to licence inclusion."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 115 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 117 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after the independent check: admin paths for spending-policy limits, alerts and agent limits, Graph and Power Platform API calls reduced to the operation, user-report wording, billing-policy default, Credits report path; removed the Auto-apply checklist item."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 125 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 127 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after the independent check: agent-flow test runs are now excluded from the other-triggers statement, the blocked-requests bullet now notes the 125% enforcement rule, the credits-versus-currency statement reports the Cost field, and two admin paths were extended."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 133 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 135 statements confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 140 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 139 statements confirmed"
  - date: "2026-12-14"
    note: "Re-checked against current Microsoft pages: billing methods can now be changed on existing policies, Agent P3 and the pack, P3, pay-as-you-go order are added, and the default tenant-draw overage setting is explained; spending-policy detail moves to its own page."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 114 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Corrected after the independent check: the licence sentence now applies to Copilot's advanced AI experiences, P3 purchasing changes from 1 January 2027 and the conflicting Agent P3 precedence are noted, the overage path and API notes are clarified, and the user report is qualified."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 128 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 119 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-26"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 119
  confirmed: 118
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "8d7295986e911b9c88222cbe773a89be"
---

## What it is

Copilot Credits are a common currency for eligible Microsoft services with usage-based billing: a task is charged for the work it performs rather than a flat per-user fee. Administrators decide how credits are paid for (the billing method) and who may spend them ([spending policies](/concepts/spending-policies/)).

The same currency covers Copilot Cowork, Microsoft Copilot Studio, Power Platform workloads and Work IQ APIs. Services governed from **Copilot > Cost management** in the Microsoft 365 admin center include Cowork, advanced work in SharePoint and OneDrive, Work IQ API, Copilot Managed Runtime, Teams Phone Agent, Code and Autopilot; Power Platform and Copilot Studio usage details are managed in the Power Platform admin center. What a task consumes varies with the models used, the context retrieved, the runtime required and the tools called, so usage is not a fixed amount per request. In Copilot Studio, one interaction with an agent can consume several credits because each feature it uses has its own rate.

**Everyday and advanced AI.** Microsoft pays for AI work in two ways. The user subscription licence (USL) covers everyday AI. Usage-based billing is used for advanced AI and frontier models, such as Cowork, Code and Autopilot; those experiences consume Copilot Credits and require a USL for access.

### Three ways to pay

| Route | Bought where | Behaviour |
| --- | --- | --- |
| Prepaid capacity packs | Microsoft 365 Marketplace, as licences | Allocated in the Power Platform admin center; consumption not shown in Azure Cost Management |
| Copilot Credit Pre-purchase Plan (P3) | Azure portal or Microsoft 365 admin center | Discounted commit units for a one-year term; a reservation benefit in Azure Cost Management |
| Pay-as-you-go | Linked Azure subscription | Billed in arrears, no upfront commitment; can cover usage after packs or P3 run out, when enabled |

P3 is not a separate billing option: it is layered on top of pay-as-you-go. When a policy has both packs and a P3 subscription, billing applies packs first, then P3, then pay-as-you-go.

## Why it matters

The billing method decides what happens when prepaid credits run out. With no pack credits or P3 units left and pay-as-you-go not enabled, requests are blocked; with pay-as-you-go, usage continues on the linked Azure subscription, subject to configured spending limits. Admins must set up a billing policy before users can use AI experiences that require usage-based billing, and activating the default spending policy sets the tenant-level limit for all users.

Capacity packs are one pool shared by two admin centres. Credits allocated to environments in the Power Platform admin center reduce what Microsoft 365 admin center services can use, and setup makes detected packs the default billing method. A finance owner who reads one admin centre sees only part of the picture.

## Cost and licensing

**Licence.** In Copilot, advanced AI and frontier-model experiences such as Cowork, Code and Autopilot consume Copilot Credits and require a USL for access. Microsoft points to the [Copilot Credits Guide](https://aka.ms/CopilotCredits/LicensingGuide) for licensing details. Rates are published per product; Copilot Studio's are in [Billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management).

**P3.** Pre-purchasing annual credits gives discounted rates compared with pay-as-you-go, and larger commitments unlock greater discounts; the plan can be paid up front or monthly. Starting 1 January 2027, new Copilot Credit and Agent P3 purchases are limited to eligible Enterprise Agreements; MCA-E, CSP and direct online purchases end. Plans purchased on or after that date are eligible for renewal; earlier purchases are not. Existing commitments remain valid through their terms. Agent P3 credits can also fund experiences such as Cowork, and the admin centre shows only Copilot Credit P3 credits. The Copilot setup page says Agent P3 credits on the selected subscription are used first; Azure purchasing guidance instead says Copilot Credit P3 applies before Agent P3 when both cover the same usage.

**Where it is charged.** Credits are billed to the Azure subscription selected in the billing method. Cowork, Copilot Studio and Work IQ API consumption appears under one service, **Microsoft Copilot Studio**, in Azure, and usage can take up to 24 hours to appear in Azure Cost Management. The Microsoft 365 admin center view is in Copilot Credits, not currency. Non-Copilot pay-as-you-go services such as Microsoft 365 Backup and SharePoint storage are set up in the **Billing** node instead.

## Risks and limits

- **Prepaid-only means a stop.** Without pay-as-you-go, requests are blocked when limits or credit sources are exhausted. An environment with no overage source consumes only its allocated credits, and experiences that need credits can stop working.
- **Pay-as-you-go keeps billing.** When credits run out for the billing subscription, usage automatically continues on a pay-as-you-go basis. Set spending limits to cap it.
- **Tenant draw is the default.** For eligible Copilot Studio environments with no allocation configuration, **Draw from the available capacity in my tenant** is selected by default, so one environment can draw down unallocated tenant capacity.
- **Resource-based policies take over environments.** If a Microsoft 365 admin center resource-based spending policy covers a Copilot Studio environment, its Power Platform admin center capacity allocation and linked billing plan no longer apply.
- **Agent limits lag.** An agent can keep responding for some time after reaching its monthly limit, and the limit does not stop the agent flows it calls; new flow runs are blocked only when the environment has no credits.
- **Dashboards are not the invoice.** The Microsoft 365 admin center shows daily usage and can include non-billable usage; the Azure bill reflects finalised billable consumption. Reconcile with the monthly billing record. Azure Cost Management does not show pack consumption.
- **One line on the bill.** Cowork has no separate Azure line item; to attribute cost to a service, separate it by Azure subscription or resource group.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Billing method for a spending policy (capacity packs, P3 or pay-as-you-go)</strong><br><small>Tenant</small><br><small class="controls__note">Beta. Body property billingMethods; adding payAsYouGo needs a complete billingInstrument. If-Match ETag required. UI: Global or Billing administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Billing method <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Purchase of a Copilot Credit Pre-purchase Plan (P3)</strong><br><small>Tenant</small><br><small class="controls__note">Can also be bought through the Azure portal.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › Buy Pre-purchase Credits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Copilot Credits allocated to a Power Platform environment</strong><br><small>Environment</small><br><small class="controls__note">Entitlement ID MCSMessages. Power Platform Administrator or Global Administrator, or equivalent. The request body sets scope.environmentId and allocatedEntitlements[].allocation.quantity for entitlementId MCSMessages.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Summary › Prepaid capacity › Manage Capacity › environment › Copilot Credits <a href="https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What an environment uses after its allocation is exhausted (capacity overages)</strong><br><small>Environment</small><br><small class="controls__note">The request body sets allocatedEntitlements[].enforcementRules[].enabled for ruleType TenantPool; disable tenant draw and leave no pay-as-you-go overage source enabled to restrict the environment to its allocation.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Summary › Prepaid capacity › Manage Capacity › environment › Capacity overages <a href="https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly credit limit, notifications and hard stop for a Copilot Studio agent</strong><br><small>Agent</small><br><small class="controls__note">Limits are not applied instantly and do not stop agent flows the agent calls.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Summary › Manage Agents <a href="https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Credit consumption by spending policy, user, group, agent and service</strong><br><small>Tenant</small><br><small class="controls__note">Read-only. Beta API returns per-service totals for one completed UTC day, in credits without pricing.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Consumption <a href="https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET https://graph.microsoft.com/beta/copilot/costManagement/usageReports/serviceUsageRecords</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/costmanagementserviceusagerecord-list" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Global administrator and Billing administrator can add, select and change billing methods. AI administrator and License administrator can edit spending policies, limits, alerts and billing methods, but cannot create spending policies. AI Reader, Global Reader and License Administrator can view consumption read-only. Creating a new Azure subscription from the admin centre needs Global administrator; **Advanced billing settings** (billing region and resource group) for pay-as-you-go need Owner or Contributor on the subscription. Allocating credits by API needs Power Platform Administrator or Global Administrator, or an equivalent role.

**Interaction.** Changing a policy's billing method keeps its users, groups, limits, alerts and services. A published environment group rule governing **Draw from the available capacity in my tenant** rejects per-environment changes in the admin centre and the API alike (`TenantPoolLockedByPolicy`).

**Reports.** In the Power Platform admin center, **Licensing > Products > Copilot Studio > Summary > Download report** gives consumption by environment, agent or user, with user-level consumption available for agents powered by the standard harness; programmatic access through the Power Platform API is in preview. Azure Cost Management is the billing view.

## What to check

- Open each spending policy's billing method and confirm whether pay-as-you-go continues usage after prepaid credits run out.
- Compare the pack credits available in **Cost management** with the credits allocated to environments in the Power Platform admin center.
- Review each environment's allocation and **Capacity overages** option, including environments left on the default.
- Set monthly limits on **Manage Agents** for high-consumption agents, with margin for the delay.
- Reconcile the **Consumption** tab with Azure Cost Management each month, using the billing record.
- Confirm the Azure subscription and resource group in each billing method match how finance attributes cost.

## Open questions

- Microsoft documents no API for buying P3 credits or setting per-agent monthly limits. Is one planned?
- The Copilot Cost Management Graph API is in beta. When will it be supported for production use?
- When will Azure bills separate Cowork, Copilot Studio and Work IQ consumption? Microsoft mentions service tags "as they become available".
- USL usage limits that hand users over to Copilot Credits are "coming soon". Which limits, and can admins stop the switch?

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risks and limits: Prepaid-only means a stop / behaviour: Without pay-as-you-go, requests are blocked when limits or credit sources are exhausted. | Found: Microsoft allows some level of overage consumption, similar to a grace period, to avoid blocking business processes. ... Enforcement is triggered when a tenant reaches 125% of their prepaid capacity. | Fix: Narrow both occurrences to: 'For experiences governed by Microsoft 365 usage-based billing policies, requests are blocked when limits or available credit sources are exhausted and pay-as-you-go is not enabled.' The comparison article supports that scope, not a universal stop for Copilot Studio: https://learn.microsoft.com/copilot/implement/usage-based-billing-compare-dashboard-views. Keep the separate no-overage-source environment statement. | Source: https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management#overage-enforcement
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Where it is charged / cost: The Microsoft 365 admin center view is in Copilot Credits, not currency. | Found: Everything in this view is expressed in Copilot Credits, not currency. | Fix: Replace with: 'The Microsoft 365 admin center reports Copilot Credits and also shows estimated cost in local currency, including negotiated rates; that estimate might not match the bill.' The cited comparison page says credits only, but https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending documents the Cost field. Cite the monitoring page and report this documentation difference. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-compare-dashboard-views
- [supported, minor] controls[3].ui; Governance controls table; What to check / admin-path: Environment overage management is at Power Platform admin center > Licensing > Products > Copilot Studio > Summary > Prepaid capacity > Manage Capacity > environment > Capacity overages. | Found: Select Manage Capacity from the Prepaid capacity card. ... select an environment ... Under Capacity overages, choose how an environment can continue using Copilot Credits after it exhausts its allocated capacity | Fix: The path reaches the correct panel but stops at a heading. Extend it to 'Licensing > Products > Copilot Studio > Summary > Prepaid capacity > Manage Capacity > environment > Capacity overages > Draw from the available capacity in my tenant'. Retain the note about leaving no pay-as-you-go overage source enabled. | Source: https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity
- [supported, minor] controls[4].ui; Governance controls table; What to check / admin-path: Agent monthly limits, notifications and hard stops are managed at Power Platform admin center > Licensing > Products > Copilot Studio > Summary > Manage Agents. | Found: On the Summary tab, select Manage Agents. The Agents page appears ... You can set a monthly limit for any agent directly from this page. ... Notifications ... Hard stop | Fix: Extend the path to 'Licensing > Products > Copilot Studio > Summary > Manage Agents > agent > Set limit'. The pane contains the monthly Copilot Credit limit, notification threshold and 'Stop usage' option. Cite https://learn.microsoft.com/power-platform/admin/manage-usage-microsoft-copilot-harness#set-a-monthly-limit-for-an-agent, which supplies the final steps. | Source: https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity
-->
