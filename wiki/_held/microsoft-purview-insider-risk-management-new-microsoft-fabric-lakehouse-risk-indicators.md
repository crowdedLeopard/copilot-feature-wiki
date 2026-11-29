---
title: "Microsoft Purview Insider Risk Management: Microsoft Fabric lakehouse risk indicators"
slug: "microsoft-purview-insider-risk-management-new-microsoft-fabric-lakehouse-risk-indicators"
roadmapId: 543243
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management adds ready-made indicators for user activity in Microsoft Fabric lakehouses, for data theft and data leaks policies. They are off until an administrator selects them, and they need Purview pay-as-you-go billing."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "January CY2026"
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Insider Risk Management is included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite and Microsoft 365 E5/A5/F5/G5 Insider Risk Management (Microsoft Purview service description). The Microsoft Fabric indicators also need Purview pay-as-you-go billing through an Azure subscription."
audiences: ["compliance","security","finops"]
tags: ["insider-risk-management","microsoft-fabric","purview","pay-as-you-go","usage-based-billing","role-groups"]
sources:
  - title: "Microsoft 365 Roadmap 543243"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543243"
    kind: "roadmap"
  - title: "Configure policy indicators in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    kind: "learn"
  - title: "Use Microsoft Purview to protect Microsoft Fabric"
    url: "https://learn.microsoft.com/fabric/governance/microsoft-purview-fabric"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Enable Microsoft Purview pay-as-you-go features for new customers"
    url: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Use reports in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-reports"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-compliance-portal-insider-risk-management-microsoft-fabric-risk-indicato","microsoft-purview-insider-risk-management-microsoft-fabric-cloud-storage-cloud-service-act","role-groups","microsoft-purview-compliance-portal-data-loss-prevention-restrict-access-action-support-fo"]
controls:
  - governs: "Whether the Microsoft Fabric indicators, including lakehouse activity, are available to Insider Risk Management policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Settings > Policy indicators > Built-in Indicators"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    api: null
    note: "Select the indicators in the Microsoft Fabric indicators section. Needs pay-as-you-go billing. Applies to all IRM policies."
  - governs: "Enabling Purview pay-as-you-go billing that the Fabric indicators need"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Account details"
      docs: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    api: null
    note: "Select the Azure subscription and resource group there. Global Administrator only; the page is marked preview."
  - governs: "Pay-as-you-go processing used by Insider Risk Management indicators"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Reports > Pay-as-you-go"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-reports"
    api: null
    note: "A usage report by data source category and indicator; it does not cap or stop processing."
  - governs: "Pausing Insider Risk Management pay-as-you-go processing in the Usage center"
    scope: "tenant"
    ui: null
    api: null
    note: "The Usage center pauses some Purview pay-as-you-go features but lists Insider Risk Management as not pausable."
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
    note: "Covers IRM in general. The Insider Risk Management Admins role group also configures policies and settings."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "First briefing for this item: Fabric lakehouse indicators in Insider Risk Management, their pay-as-you-go requirement, and where to switch and watch them."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 58 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 53
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "35add3476f4ca218c41778915d86b10b"
---

## What's changing

Microsoft Purview Insider Risk Management (IRM, the Purview solution that scores user activity for signs of data theft or leakage) can now use risk indicators based on what users do in Microsoft Fabric lakehouses, alongside the Power BI indicators it already had. The roadmap item states that organisations can use these indicators in data theft and data leaks policies.

On Microsoft Learn, the lakehouse signals sit in the **Microsoft Fabric indicators** group of built-in policy indicators, which covers "Microsoft Fabric workloads such as Power BI and Lakehouse". The page's examples for lakehouses are downgrading or removing sensitivity labels of Lakehouse assets, and sharing Lakehouse data with people outside the organisation. As with other indicators, they add to a user's risk score and activate only after a triggering event occurs for that user.

The indicators do nothing on arrival: Learn states that all global indicators are disabled by default, and that using the Microsoft Fabric indicators requires pay-as-you-go billing to be enabled in the organisation.

The roadmap record lists the item as Launched, with a preview date of January CY2026 and a target date of February CY2026, release phases General Availability and Preview, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

The roadmap item describes Power BI as the Fabric workload IRM supported before this update. For organisations that already run IRM and keep sensitive data in Fabric lakehouses, these indicators add ready-made signals for label downgrades and external sharing of lakehouse data, without building custom detections.

The decision is mainly a budget and privacy one. Turning the indicators on links Purview to an Azure subscription (if it is not already) and adds Fabric activity processing to a consumption meter. Because the indicators are off by default, nothing is scored or charged if nobody acts.

## Risk assessment

**Data exposure**
- The indicators read users' lakehouse activity into IRM, where IRM analysts and investigators can review it. Who sees alerts and activity is governed by the IRM role groups (controls table); the roadmap item states that users are pseudonymised by default.
- The indicators detect activity; they do not block it. Learn documents them as signals that raise a user's risk score.

**Security & identity**
- Selecting indicators is a global setting: Learn states that indicators chosen on the **Policy indicators** page can't be individually configured when creating or editing a policy. Limit membership of the *Insider Risk Management* and *Insider Risk Management Admins* role groups, which configure policies and settings.

**Autonomy & actions**
- No change to lakehouse data: Learn describes the indicators as signals that raise a user's risk score within policies whose alerts people review.

**Change & support**
- Enabling pay-as-you-go needs an Azure subscription in the same tenant and a Global Administrator, and the enablement page is marked as preview. Plan who owns the Azure subscription and its cost reporting before switching the indicators on.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Insider Risk Management as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. The IRM getting-started page asks administrators to verify a supported subscription and assign licences to users.

**Meter.** The policy indicators page states that the Microsoft Fabric indicators need pay-as-you-go billing. The Purview billing models page says Insider Risk Management indicators for Microsoft Fabric (Power BI) are billed on data security processing units, where one processing unit is the compute needed to process 10,000 user activities. Charges arrive on an Azure bill generated at the end of the month, and consumption appears in the Azure portal under **Cost Management + Billing**. The billing models page links to Microsoft's Purview pay-as-you-go pricing page and cost calculator for the rate.

**Monitoring spend.** IRM has a **Pay-as-you-go** report under Reports that breaks billed processing down by data source category and indicator (controls table). The Purview Usage center lists Insider Risk Management as not pausable, unlike Audit or Information Protection.

**Not yet published.** The billing models page names Power BI as the Fabric example and does not name lakehouse activity separately; Microsoft has not said whether lakehouse activities count on the same basis.

## Scope

- **Who is scored:** users in scope of an IRM policy that uses the Microsoft Fabric indicators; the roadmap item names data theft and data leaks policies.
- **Who configures it:** members of the *Insider Risk Management* or *Insider Risk Management Admins* role groups, or the Global Administrator, Compliance Administrator, Organization Management and Compliance Administrator roles listed on the IRM permissions page. Only a Global Administrator can enable pay-as-you-go.
- **Prerequisites:** an IRM licence (see Cost and licensing), pay-as-you-go billing linked to an active Azure subscription and resource group in the same tenant, and a tenant in a region where IRM's Azure service dependencies are available.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platform:** web (Microsoft Purview portal).

## Governance guidance

### Before rollout
- Confirm which users hold an IRM-entitling licence (Microsoft 365 E5/A5/G5, Microsoft Purview Suite or Microsoft 365 E5/A5/F5/G5 Insider Risk Management) before scoping a policy to them.
- Decide with finance who owns the Azure subscription that will carry Purview pay-as-you-go charges, and have a Global Administrator link it under Settings > Account details if it is not linked yet.
- Review membership of the Insider Risk Management and Insider Risk Management Admins role groups, since the indicator selection applies to every IRM policy.
- Agree with privacy and HR stakeholders how lakehouse activity scoring fits your insider risk programme before enabling it.

### At rollout
- Select the Microsoft Fabric indicators under Insider Risk Management > Settings > Policy indicators > Built-in Indicators.
- Add the indicators to a data theft or data leaks policy scoped to the users who work with sensitive lakehouses, rather than to all users at first.

### After rollout
- Check the IRM Pay-as-you-go report each month for processing units by data source and indicator, and compare with the Azure Cost Management + Billing charges.
- Tune or deselect indicators that generate charges without useful alerts, because the Usage center lists IRM pay-as-you-go processing as not pausable.
- Review alerts involving lakehouse label downgrades or external sharing with the Fabric workspace owners.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Microsoft Fabric indicators, including lakehouse activity, are available to Insider Risk Management policies</strong><br><small>Tenant</small><br><small class="controls__note">Select the indicators in the Microsoft Fabric indicators section. Needs pay-as-you-go billing. Applies to all IRM policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Settings › Policy indicators › Built-in Indicators <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Enabling Purview pay-as-you-go billing that the Fabric indicators need</strong><br><small>Tenant</small><br><small class="controls__note">Select the Azure subscription and resource group there. Global Administrator only; the page is marked preview.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Account details <a href="https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Pay-as-you-go processing used by Insider Risk Management indicators</strong><br><small>Tenant</small><br><small class="controls__note">A usage report by data source category and indicator; it does not cap or stop processing.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Reports › Pay-as-you-go <a href="https://learn.microsoft.com/purview/insider-risk-management-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Pausing Insider Risk Management pay-as-you-go processing in the Usage center</strong><br><small>Tenant</small><br><small class="controls__note">The Usage center pauses some Purview pay-as-you-go features but lists Insider Risk Management as not pausable.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">Covers IRM in general. The Insider Risk Management Admins role group also configures policies and settings.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The indicator selection is tenant-wide: indicators chosen on the Policy indicators page apply to all IRM policies and can't be configured per policy in the policy workflow.
- Pay-as-you-go must be enabled before the Fabric indicators can be used; the enablement page is in preview, applies to organisations that are not classic Azure Purview data governance customers, and requires the Global Administrator role.
- The IRM Pay-as-you-go report shows usage; it does not stop it. The Purview Usage center lists Insider Risk Management as not pausable.
- Members of Global Administrator, Compliance Administrator (Entra and Purview) and Organization Management can also assign users to IRM role groups and hold the same permissions as Insider Risk Management Admins.

## Open questions

- Are lakehouse activities billed on the same data security processing unit basis as the Power BI indicators? Watch the Purview billing models page.
- Which individual lakehouse activities make up the Microsoft Fabric indicators beyond the label and external-sharing examples Learn gives? Watch the IRM policy indicators page.
- Can Fabric lakehouse indicators be used as triggering events in Data leaks policies, or only as indicators? Watch the IRM policy templates page and Message center.
- Can IRM pay-as-you-go processing be capped, given that the Usage center lists it as not pausable? Watch the Purview billing usage page.

<!-- rationale
risk: Low. Microsoft Learn states that all global indicators are disabled by default, so no lakehouse activity is scored until an administrator selects the Fabric indicators and enables pay-as-you-go billing.
cost: Variable. The Fabric indicators need Purview pay-as-you-go billing, which charges Insider Risk Management activity in data security processing units on a monthly Azure bill.
impact: Low. Insider Risk Management administrators and analysts work with the indicators; nothing changes for Fabric users' day-to-day work.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Not yet published; Open questions / absence: Microsoft has not said whether lakehouse activities count on the same processing-unit basis as Power BI indicators. | Found: Insider Risk Management processes user activities corresponding to the non-Microsoft 365 indicators selected in data theft and data leak policies ... For Insider Risk Management, a processing unit represents the compute required to process 10,000 such user activities. | Fix: Replace the Not yet published paragraph with: 'The billing models page defines an IRM processing unit as the compute required to process 10,000 user activities corresponding to selected non-Microsoft 365 indicators in data theft and data leak policies. Its Fabric example names Power BI rather than lakehouses separately.' Remove the first Open questions bullet: the general rule covers these pay-as-you-go Fabric indicators. Retain https://learn.microsoft.com/purview/purview-billing-models as the source. | Source: https://learn.microsoft.com/purview/purview-billing-models
- [unsupported, major] Risk assessment: Data exposure / behaviour: The lakehouse indicators do not block activity. | Found: Searched: Insider Risk Management indicators block detect; Insider Risk Management indicators do not block. Opened policy-indicators and microsoft-purview-fabric; they describe detection and scoring but do not state this negative for lakehouse indicators. | Fix: Replace 'The indicators detect activity; they do not block it' with 'The indicators detect activity and contribute to a user's risk score', supported by https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The indicators make no change to lakehouse data. | Found: Searched: Fabric lakehouse Insider Risk Management modify. Opened microsoft-purview-fabric and policy-indicators; they describe risk detection and scoring, not a guarantee that the feature makes no data changes. | Fix: Remove 'No change to lakehouse data:' and retain 'Learn describes the indicators as signals that raise a user's risk score within policies whose alerts people review.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Risk assessment: Security & identity; Governance controls / applicability: Global indicator selection applies to all IRM policies and cannot be individually configured in a policy workflow. | Found: The indicators you select on the Policy indicators settings page can't be individually configured when creating or editing an insider risk policy in the policy workflow. | Fix: Clarify the differing Learn instructions: 'The policy indicators page describes indicator enablement as global. The getting-started policy workflow nevertheless instructs administrators to select the indicators to apply to a policy and choose default or custom thresholds.' Cite https://learn.microsoft.com/purview/insider-risk-management-configure#step-6-required-create-an-insider-risk-management-policy alongside the existing indicators source. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators
- [supported, minor] controls[0].ui; Governance guidance: At rollout / admin-path: The Fabric indicator control is reached through Microsoft Purview portal > Insider Risk Management > Settings > Policy indicators > Built-in Indicators. | Found: In Insider Risk Management settings, select Policy indicators and then select the Built-in Indicators tab. | Fix: Extend the path to 'Insider Risk Management > Settings > Policy indicators > Built-in Indicators > Microsoft Fabric indicators', retaining the note to select the desired indicators there. The current route reaches the right tab but stops before the feature's section; the initial route is also given at https://learn.microsoft.com/purview/insider-risk-management-configure. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators
- [supported, minor] controls[1].ui; Governance guidance: Before rollout / admin-path: Purview pay-as-you-go enablement is available under Settings > Account details. | Found: Select Get Started in the ribbon menu to start the process. This can also be done from Settings > Account details. | Fix: Keep 'Settings > Account details' and add to the row note: 'Start the enablement process, select an active Azure subscription, then select its resource group.' The path reaches the enablement page rather than completing the documented choices. | Source: https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist tells readers to add indicators to a scoped policy, but the table contains no policy-scoping control row. | Found: Add the indicators to a data theft or data leaks policy scoped to the users who work with sensitive lakehouses ... Controls list global indicators, billing enablement, usage reporting, pausing and role membership, not policy scoping. | Fix: Remove the second At rollout checklist bullet, which directs configuration of a control absent from the table. Do not add a control row as part of this correction.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist directs checking Azure Cost Management + Billing charges, but that monitoring surface has no table row. | Found: Check the IRM Pay-as-you-go report each month ... compare with the Azure Cost Management + Billing charges. ... The controls table includes the IRM report but no Azure billing-monitoring row. | Fix: Remove 'and compare with the Azure Cost Management + Billing charges' from the first After rollout checklist bullet. Keep the supported billing-location statement in Cost and licensing; do not add a control row.
-->
