---
title: "Microsoft Purview Insider Risk Management: pay-as-you-go billing for Other AI apps indicators (Worldwide)"
slug: "microsoft-purview-insider-risk-management-pay-as-you-go-model-for-other-generative-557548"
roadmapId: 557548
topic: "governance"
products: ["Microsoft Purview"]
summary: "In Worldwide tenants, the Insider Risk Management indicator for risky prompts in Other AI apps now needs pay-as-you-go billing through a linked Azure subscription. Decide whether to pay for it or stop relying on it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "consumption"
  notes: "The Other AI applications indicator needs Microsoft Purview pay-as-you-go billing, charged on an Azure bill in data security processing units. Insider Risk Management itself comes with a range of Microsoft 365 subscriptions."
audiences: ["security","compliance","finops","m365-admin"]
tags: ["insider-risk-management","pay-as-you-go","purview","cost-management","ai"]
sources:
  - title: "Microsoft 365 Roadmap item 557548"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557548"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 558288"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558288"
    kind: "roadmap"
  - title: "Configure policy indicators in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Plan for Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-plan"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for other AI apps"
    url: "https://learn.microsoft.com/purview/ai-other-apps"
    kind: "learn"
  - title: "Learn about Insider Risk Management policy templates"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policy-templates"
    kind: "learn"
  - title: "Linking an Azure subscription to enable Purview pay-as-you-go billing (new customers) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    kind: "learn"
  - title: "Consent to pay-as-you-go for existing classic Azure Purview and free-preview customers (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-payg-consent-based-enablement"
    kind: "learn"
  - title: "Pay-as-you-go usage by feature, including Insider Risk Management (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-insider-risk-management-pay-as-you-go-model-for-other-generative-ai-apps","insider-risk-management","microsoft-purview-insider-risk-management-ai-app-selection-for-generative-ai-apps-indicato","microsoft-purview-compliance-portal-insider-risk-management-generative-ai-apps-activities","microsoft-purview-data-lifecycle-management-dlm-meter-change"]
controls:
  - governs: "Whether the Other AI applications indicator is used in all Insider Risk Management policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Settings > Policy indicators > Generative AI apps indicators > Other AI applications"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    api: null
    note: "Needs pay-as-you-go billing. Indicators selected here can't be configured per policy. Insider Risk Management or Insider Risk Management Admins role groups."
  - governs: "Which individual AI apps the Other AI applications indicator monitors"
    scope: "tenant"
    ui: null
    api: null
    note: "Choose apps to monitor is documented for Microsoft Copilot experiences and Enterprise AI apps only."
  - governs: "Linking an Azure subscription to enable Purview pay-as-you-go billing (new customers)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Account details"
      docs: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    api: null
    note: "Global Administrator only. Preview. Then select the active Azure subscription and resource group. Not for current classic Azure Purview customers."
  - governs: "Consent to pay-as-you-go for existing classic Azure Purview and free-preview customers"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Account overview > Review Consent"
      docs: "https://learn.microsoft.com/purview/purview-payg-consent-based-enablement"
    api: null
    note: "Global Administrator only. Preview. Consent applies to all current and future pay-as-you-go features."
  - governs: "Pay-as-you-go usage by feature, including Insider Risk Management"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Usage center > Pay-as-you-go"
      docs: "https://learn.microsoft.com/purview/purview-billing-usage"
    api: null
    note: "Preview. Global Reader, Security Reader or Global Admin. Insider Risk Management is listed as not pausable."
  - governs: "Who can configure Insider Risk Management policies and settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The Insider Risk Management Admins role group can also configure policies and settings."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-04-09T23:15:51"
changes:
  - date: "2026-11-29"
    note: "New briefing: the Other AI apps indicator in Insider Risk Management needs pay-as-you-go billing in Worldwide tenants, Launched with an April CY2026 target."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 64
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "36dae5d889f3daacaebd998f1c0b128a"
---

## What's changing

The Insider Risk Management indicator "Entering risky prompt in Other AI apps" now needs pay-as-you-go billing. The roadmap item says that to keep using the Other AI apps indicators, an administrator should link an Azure subscription to Microsoft Purview, and that the indicator sits under Policy indicators > Generative AI apps > Other AI apps.

Microsoft Learn already documents the requirement. The policy indicators page describes Other AI applications as AI applications that users discover from their browser activity, and says: "To use this indicator, enable pay-as-you-go billing in your organization." It adds that, depending on the configured billing model, a notification might prompt you to configure pay-as-you-go billing. Microsoft has not stated what happens to policies that already use the indicator in a tenant with no linked subscription.

The roadmap says Microsoft Copilot experiences indicators "can still be used for free even without subscription". Learn is narrower: it says there are no pay-as-you-go requirements or charges for Microsoft 365 Copilot data, but that the Microsoft Copilot experiences indicator needs pay-as-you-go billing for non-Microsoft 365 AI data, such as Copilot in Microsoft Fabric, Microsoft Security Copilot and Microsoft Copilot Studio.

This item covers Worldwide (Standard Multi-Tenant) and is listed as Launched (General Availability, Web), with a target of April CY2026. Microsoft lists the same change for GCC, GCC High and DoD under roadmap item 558288, In development with a target of March CY2027; see [/features/microsoft-purview-insider-risk-management-pay-as-you-go-model-for-other-generative-ai-apps/](/features/microsoft-purview-insider-risk-management-pay-as-you-go-model-for-other-generative-ai-apps/).

## Why it matters

The roadmap calls this a move to pay-as-you-go pricing. Detecting risky prompts in third-party AI sites becomes metered spend on an Azure bill. An organisation whose Risky AI usage policies rely on browser-discovered AI apps has to choose between paying for that signal through Azure and doing without it. The item is already Launched, so make that choice now rather than finding out from a drop in alerts.

Microsoft has not stated what an existing policy does if nobody links a subscription. Check the policy indicators page for a billing notification rather than assuming coverage continues. Once billing is on, the Usage center lists Insider Risk Management as not pausable, and the per-app choice that limits processing is documented for two other indicator groups only. That makes whether this indicator is selected the main decision for the security team and the Azure budget owner to take together.

## Risk assessment

**Data exposure**
- No new data source: the indicator analyses prompts that users enter into AI apps discovered from their browser activity. Deselecting it reduces visibility of sensitive content typed into third-party AI sites, but blocking that content is a separate job: Endpoint DLP policies can warn or block users who share sensitive information with third-party generative AI sites.

**Security & identity**
- Linking a subscription, or consenting to pay-as-you-go for existing classic customers, needs a Global Administrator, and both Learn procedures are marked preview. Plan that as a one-off, controlled task, separate from Insider Risk Management role membership.

**Autonomy & actions**
- No change: the roadmap describes a billing change, not new detections or actions.

**Change & support**
- If the organisation does not pay, expect Risky AI usage policies that rely on this indicator to lose their third-party AI signal. Tell analysts, so that fewer alerts are not read as less risk.
- The roadmap and Learn differ on whether Copilot experiences indicators stay free: Learn already requires pay-as-you-go billing for the Microsoft Copilot experiences indicator when it covers non-Microsoft 365 AI data.

## Cost and licensing

**Licence.** The [Plan for Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-plan) page says Microsoft offers Insider Risk Management as part of a wide selection of Microsoft 365 licensing subscriptions. The [billing models](https://learn.microsoft.com/purview/purview-billing-models) page says pay-as-you-go builds on per-user licensing, and that the two are complementary.

**Meter.** For Insider Risk Management, the billing models page lists the unit as a data security processing unit, measured daily, for detecting risky behaviour in non-Microsoft 365 locations with cloud and generative AI policy indicators. For Insider Risk Management, one processing unit is the compute needed to process 10,000 user activities. Charges arrive on an Azure bill at the end of the month, and consumption appears in the Azure portal under Cost Management + Billing. For rates, the billing models page links to the Microsoft pay-as-you-go pricing page.

**Limits.** The Usage center lets administrators pause some pay-as-you-go features, but it lists Insider Risk Management as not pausable. The Choose apps to monitor option, which stops deselected apps being processed and charged, is documented for Microsoft Copilot experiences and Enterprise AI apps only.

**Indirect costs.** Global Administrator time to link the subscription, and analyst time on the alerts.

**Not yet published.** How many processing units a prompt in an Other AI app consumes: the page's worked description of what counts covers data theft and data leak policies, not generative AI indicators.

## Scope

- **Clouds and status:** Worldwide (Standard Multi-Tenant), Web, General Availability, Launched with an April CY2026 target. Government clouds are under roadmap item 558288.
- **Who is affected:** tenants whose Insider Risk Management policies use the Other AI applications indicator, such as policies built from the Risky AI usage template. That template needs the Microsoft Insider risk extension (Microsoft Edge) or the Microsoft Purview extension (Chrome) on user devices.
- **Enabling billing, new customers:** for organisations that are not current Azure Purview customers on the classic data governance pricing model. Learn lists an Azure subscription and resource group in the same tenant as Microsoft Purview, and the MIP_S_Exchange or EXCHANGE_S_FOUNDATION service plan. Only a Global Administrator can enable it. The Country/Region value is fixed for the tenant, and changes can take a few hours to complete.
- **Enabling billing, existing customers:** existing Azure Purview customers on the classic data governance pricing model, and customers using Data Security pay-as-you-go features in free public preview, consent instead. That consent applies to all current and future pay-as-you-go features. Only a Global Administrator can give it.
- **Roles:** the Insider Risk Management and Insider Risk Management Admins role groups can configure policies and settings.

## Governance guidance

### Before rollout
- Check whether any Insider Risk Management policy relies on the Other AI applications indicator, under Insider Risk Management > Settings > Policy indicators > Generative AI apps indicators.
- Agree with the finance owner which Azure subscription and resource group will carry the charges. Both must be in the same tenant as Microsoft Purview.
- Decide which enablement route applies: subscription linking for new customers, or Review Consent for existing classic Azure Purview customers and free-preview Data Security pay-as-you-go users.

### At rollout
- Ask a Global Administrator to link the subscription under Settings > Account details, or to consent under Settings > Account overview > Review Consent, if the organisation keeps the indicator.
- Deselect the Other AI applications indicator under Policy indicators if the organisation decides not to pay, and tell analysts which signal has gone.
- Check that the Insider Risk Management or Insider Risk Management Admins role group has members who can change policy indicators.

### After rollout
- Review Insider Risk Management consumption under Usage center > Pay-as-you-go each month, and compare it with Cost Management + Billing in the Azure portal.
- Watch the policy indicators page for billing notifications on the Microsoft Copilot experiences indicator.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Other AI applications indicator is used in all Insider Risk Management policies</strong><br><small>Tenant</small><br><small class="controls__note">Needs pay-as-you-go billing. Indicators selected here can't be configured per policy. Insider Risk Management or Insider Risk Management Admins role groups.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Settings › Policy indicators › Generative AI apps indicators › Other AI applications <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which individual AI apps the Other AI applications indicator monitors</strong><br><small>Tenant</small><br><small class="controls__note">Choose apps to monitor is documented for Microsoft Copilot experiences and Enterprise AI apps only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Linking an Azure subscription to enable Purview pay-as-you-go billing (new customers)</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator only. Preview. Then select the active Azure subscription and resource group. Not for current classic Azure Purview customers.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Account details <a href="https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Consent to pay-as-you-go for existing classic Azure Purview and free-preview customers</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator only. Preview. Consent applies to all current and future pay-as-you-go features.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Account overview › Review Consent <a href="https://learn.microsoft.com/purview/purview-payg-consent-based-enablement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Pay-as-you-go usage by feature, including Insider Risk Management</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Global Reader, Security Reader or Global Admin. Insider Risk Management is listed as not pausable.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Usage center › Pay-as-you-go <a href="https://learn.microsoft.com/purview/purview-billing-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">The Insider Risk Management Admins role group can also configure policies and settings.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Turning billing on needs a Global Administrator. Choosing indicators needs a member of the Insider Risk Management or Insider Risk Management Admins role groups, or one of the admin roles that the permissions page says carries the same rights. So two different people may be involved. The subscription-linking, consent and Usage center pages are all marked preview.

Policy indicators chosen in settings apply to all insider risk policies and cannot be configured individually in the policy workflow. Deselecting Other AI applications therefore affects every policy that uses it. No row here caps spend: the Usage center cannot pause Insider Risk Management, and per-app selection does not cover Other AI apps.

## Open questions

- What happens to existing policies that have the Other AI applications indicator selected in a tenant with no linked Azure subscription: do they stop scoring those prompts, or only show a notification? Watch Message center and the policy indicators page.
- How many data security processing units does a prompt in an Other AI app consume? Watch the Purview billing models page and the Microsoft pay-as-you-go pricing page.
- Will Choose apps to monitor be extended to Other AI apps, so that individual sites can be excluded from charges? Watch the policy indicators page.
- Which statement holds for Microsoft Copilot experiences indicators: the roadmap's "free even without subscription", or Learn's pay-as-you-go requirement for non-Microsoft 365 AI data?

<!-- rationale
risk: Medium. Learn says that to use the Other AI applications indicator you must enable pay-as-you-go billing, so a tenant either takes on Azure spend that the Usage center lists as not pausable for Insider Risk Management, or loses that signal.
cost: Variable. Insider Risk Management's generative AI indicators for non-Microsoft 365 locations are metered in data security processing units, measured daily and billed to a linked Azure subscription.
impact: Low. Insider Risk Management administrators, analysts and whoever owns the Azure subscription notice; end users see no change from a billing move.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Why it matters; Open questions / absence: Microsoft has not stated what happens when an existing policy uses this pay-as-you-go indicator without billing enabled. | Found: If customers don't enable pay-as-you-go billing, they won't be able to use pay-as-you-go features until they consent to the pay-as-you-go model. | Fix: Replace the broad absence in What's changing and Why it matters with: 'Microsoft's pricing FAQ says pay-as-you-go features cannot be used until billing is enabled. It does not describe the existing policy state or precise scoring behaviour for this indicator.' Cite https://azure.microsoft.com/pricing/details/purview/. Narrow the first Open question to: 'What policy state and scoring behaviour does this indicator show when billing is not enabled?' Keep the default-state uncertainty about transition mechanics, not whether billing is required. | Source: https://azure.microsoft.com/pricing/details/purview/
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance guidance / admin-path: New customers can start linking their Azure subscription from Microsoft Purview portal > Settings > Account details. | Found: This can also be done from Settings > Account details. ... Select your active Azure subscription from the list. ... Select the resource group. | Fix: Extend controls[2].ui.path to 'Settings > Account details > active Azure subscription > resource group'. The present route stops early on the correct page; these remaining selections are documented at https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement. | Source: https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement
- [supported, minor] controls[3].note; Risk assessment; Scope; Governance controls / role: Only a Global Administrator can give consent to switch to pay-as-you-go. | Found: Only an account in the Global Administrator role can provide consent to switch to the pay-as-you-go model. | Fix: Keep the Learn requirement but add to controls[3].note: 'The Microsoft pricing FAQ differs: it lists Global Administrator or Purview Administrator for consent.' Cite https://azure.microsoft.com/pricing/details/purview/, whose FAQ lists both roles. | Source: https://learn.microsoft.com/purview/purview-payg-consent-based-enablement
- [supported, minor] Cost and licensing: Meter / cost: For Insider Risk Management, a processing unit is the compute required to process 10,000 user activities. | Found: Microsoft Purview Insider Risk Management is billed based on the data security processing unit (DSPU). ... A DSPU is defined as the compute required to process 10,000 user activity logs. | Fix: Cite https://azure.microsoft.com/pricing/details/purview/ on this definition. Its Insider Risk Management section gives the general 10,000-user-activity-log definition; the cited Learn page's counting example is narrower, referring to activities in data theft and data leak policies. | Source: https://azure.microsoft.com/pricing/details/purview/
- [supported, minor] Risk assessment: Data exposure / applicability: Endpoint DLP policies can warn or block sensitive information sharing with third-party generative AI sites. | Found: Windows computers that are onboarded to Microsoft Purview can be configured for Endpoint data loss prevention (DLP) policies that warn or block users from sharing sensitive information with third-party generative AI sites that are accessed via a browser. | Fix: Narrow the sentence to: 'On Windows computers onboarded to Microsoft Purview, Endpoint DLP policies can warn or block users who share sensitive information with third-party generative AI sites accessed through a browser.' This makes the documented platform and onboarding scope explicit without changing the billing guidance. | Source: https://learn.microsoft.com/purview/ai-other-apps
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist asks readers to review Azure Cost Management + Billing, but no controls row covers that surface. | Found: Review Insider Risk Management consumption under Usage center > Pay-as-you-go each month, and compare it with Cost Management + Billing in the Azure portal. The controls table has only Purview surfaces and role-membership PowerShell. | Fix: Remove 'and compare it with Cost Management + Billing in the Azure portal' from the After rollout checklist bullet. Keep the supported Azure billing location in Cost and licensing; do not add a control row during correction.
-->
