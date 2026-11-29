---
title: "Microsoft Purview Insider Risk Management: pay-as-you-go usage report"
slug: "microsoft-purview-compliance-portal-insider-risk-management-introduction-of-pay-as-you-go"
roadmapId: 511816
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management gains a Pay-as-you-go report that breaks down billed processing usage by data source category and indicator. It appears by default; administrators need only decide who reads it and use it to tune indicators."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "review"
licensing:
  model: "mixed"
  notes: "Insider Risk Management uses per-user licensing, pay-as-you-go billing or both. The report covers usage on the data security processing unit meter, which needs the tenant linked to an active Azure subscription. No separate licence for the report is published."
audiences: ["compliance","finops","security"]
tags: ["insider-risk-management","purview","pay-as-you-go","usage-based-billing","cost-management","usage-reports","role-groups"]
sources:
  - title: "Microsoft 365 Roadmap 511816"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511816"
    kind: "roadmap"
  - title: "Use reports in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-reports"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Configure policy indicators in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    kind: "learn"
  - title: "Enable analytics in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-analytics"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-insider-risk-management-pay-as-you-go-model-for-other-generative-557548","microsoft-purview-insider-risk-management-microsoft-fabric-cloud-storage-cloud-service-act","microsoft-purview-compliance-portal-insider-risk-management-microsoft-fabric-risk-indicato","role-groups"]
controls:
  - governs: "Viewing Insider Risk Management pay-as-you-go usage by data source category and indicator"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Reports > Pay-as-you-go"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-reports"
    api: null
    note: "Available in the Reports page by default. Requires the pay-as-you-go billing model."
  - governs: "Which policy indicators, including pay-as-you-go indicators, are enabled for all insider risk policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Policy indicators"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    api: null
    note: "All global indicators are disabled by default. Cloud storage and cloud service indicators need pay-as-you-go billing."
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
    note: "Permissions can take up to 30 minutes to apply. The permissions page lists no action specific to the pay-as-you-go report."
  - governs: "Whether each Purview pay-as-you-go feature is paused or active"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Usage center > Pay-as-you-go"
      docs: "https://learn.microsoft.com/purview/purview-billing-usage"
    api: null
    note: "Usage center is in preview. Insider Risk Management is listed as not pausable. Needs Global Reader, Security Reader or Global Admin."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "New briefing: the Insider Risk Management pay-as-you-go usage report, its meter, prerequisites and the controls that shape the spend it shows."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 54
  unconfirmed: 6
  contradicted: 2
  attempts: 1
  hash: "c4b42c9560639682118b3047d33b74a1"
---

## What's changing

Microsoft Purview Insider Risk Management now has a **Pay-as-you-go** report under **Insider Risk Management > Reports** in the Microsoft Purview portal. Microsoft Learn describes it as giving "granular breakdowns of billed processing usage across different data source categories and activity indicators over time", so that administrators can find cost-saving opportunities and tune their policies.

The usage it explains comes from Insider Risk Management's pay-as-you-go indicators. According to the Purview billing models page, indicators that detect activity in cloud storage apps (Box, Dropbox, Google Drive), cloud services (AWS, Azure) and Microsoft Fabric (Power BI) are billed on data security processing units, and one processing unit represents the compute needed to process 10,000 user activities. The report page says the report "is available in the **Reports** page by default", and points to the pay-as-you-go billing model for prerequisites.

The roadmap item is **Launched**, with a preview date of November CY2025 and a target date of February CY2026. The record lists both Preview and General Availability as release phases, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

The Purview Usage center lists Insider Risk Management as a pay-as-you-go feature that is not pausable, so the practical lever on IRM spend is which pay-as-you-go indicators are selected. This report shows which data source categories and indicators drive the processing units, which is the information needed to pull that lever. Expect it to be the starting point for any conversation about why the Azure bill for Purview moved.

If nobody acts, the report is simply there for those who can open Insider Risk Management reports. The practical work is deciding who should read it (IRM administrators, a FinOps owner, or both) and making sure those people have a role that lets them in.

## Risk assessment

**Data exposure**
- The report shows usage broken down by data source category and activity indicator over time. Confirm what level of detail it shows before granting access to people outside the IRM team, such as a FinOps contact.

**Security & identity**
- No change to identity or sign-in. Access to Insider Risk Management is governed by its role groups; the IRM permissions page lists no action specific to the pay-as-you-go report, so which role groups can open it should be checked in the tenant.

**Autonomy & actions**
- No change: the report reads billing usage and takes no action. Spend continues to depend on which pay-as-you-go indicators are selected in Insider Risk Management settings.

**Change & support**
- Usage that people did not know about becomes visible, which may prompt questions from finance about Purview charges on the Azure bill. Agree in advance who answers them.

## Cost and licensing

**Licence.** The Insider Risk Management get-started page says the solution "uses pay-as-you-go billing or per-user licensing for Microsoft Purview capabilities or both", and points to the Microsoft 365 subscription requirements for which plans include it. No separate licence for the report is published.

**Meter.** The usage in the report is on the **data security processing unit** meter, "measured on a daily basis" according to the Purview billing models page. For Insider Risk Management, one processing unit is the compute needed to process 10,000 user activities from the non-Microsoft 365 indicators selected in data theft and data leak policies. The billing models page says the billing mechanisms are Azure based, the tenant must be associated with an active Azure subscription, and an Azure bill is generated at the end of each month. That page links to the Microsoft Purview pricing page and the Azure pricing calculator for rates.

**Caps.** The Purview Usage center lists Insider Risk Management as **not pausable** (controls table, row 4). Spend is shaped by which pay-as-you-go indicators are selected (row 2); all global indicators are disabled by default.

**Indirect costs.** Admin time to review the report and tune indicators.

**Not yet published.** The report page publishes no separate charge for the report itself.

## Scope

- **Who sees it:** Insider Risk Management users with access to **Reports**. The reports page says permission requirements differ by report area and that administrative units can affect access; the IRM permissions page does not list the pay-as-you-go report as a separate action at the time of writing (November 2026).
- **Prerequisites:** the pay-as-you-go billing model enabled for the tenant, which requires an active Azure subscription. The usage reported comes from Insider Risk Management's pay-as-you-go indicators.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. Platform: web.
- **Rollout:** status Launched; available in the Reports page by default according to Microsoft Learn.

## Governance guidance

### Before rollout
- Confirm with the Azure subscription owner that Purview pay-as-you-go charges are linked to the expected subscription and cost centre.
- Decide who should read the report (IRM administrators, a FinOps contact) and add them to the appropriate Insider Risk Management role group.
- List which pay-as-you-go indicators (cloud storage, cloud service, Microsoft Fabric) are selected under Insider Risk Management settings > Policy indicators.

### At rollout
- Open Insider Risk Management > Reports > Pay-as-you-go and record a baseline of processing units by data source category and indicator.
- Compare the totals with the Insider Risk Management line in Usage center > Pay-as-you-go.

### After rollout
- Review the report monthly against the Azure bill and turn off indicators for apps that produce usage without useful alerts.
- Recheck the report after enabling any new pay-as-you-go indicator to see its effect on processing units.
- Review membership of the Insider Risk Management role groups that can open reports.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Viewing Insider Risk Management pay-as-you-go usage by data source category and indicator</strong><br><small>Tenant</small><br><small class="controls__note">Available in the Reports page by default. Requires the pay-as-you-go billing model.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Reports › Pay-as-you-go <a href="https://learn.microsoft.com/purview/insider-risk-management-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which policy indicators, including pay-as-you-go indicators, are enabled for all insider risk policies</strong><br><small>Tenant</small><br><small class="controls__note">All global indicators are disabled by default. Cloud storage and cloud service indicators need pay-as-you-go billing.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Policy indicators <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">Permissions can take up to 30 minutes to apply. The permissions page lists no action specific to the pay-as-you-go report.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether each Purview pay-as-you-go feature is paused or active</strong><br><small>Tenant</small><br><small class="controls__note">Usage center is in preview. Insider Risk Management is listed as not pausable. Needs Global Reader, Security Reader or Global Admin.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Usage center › Pay-as-you-go <a href="https://learn.microsoft.com/purview/purview-billing-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The report is present in the Reports page by default. The lever on the spend it shows is indicator selection (row 2), because the Usage center lists Insider Risk Management as not pausable (row 4). Configuring policies and settings needs the Insider Risk Management or Insider Risk Management Admins role group; Global Administrator, Compliance Administrator and Organization Management can also assign users to these role groups. The Usage center needs Global Reader, Security Reader or Global Admin. Microsoft Learn documents no Security & Compliance PowerShell cmdlet for Insider Risk Management indicators at the time of writing (November 2026).

## Open questions

- Which Insider Risk Management role groups can open the Pay-as-you-go report? Watch the IRM permissions page.
- Does the report show any user-level detail, or only totals by data source category and indicator? Watch the IRM reports page.
- Can the report data be exported or retrieved by API for FinOps tooling? Watch the IRM reports page.
- Will Microsoft add a way to pause or cap Insider Risk Management pay-as-you-go usage in the Usage center? Watch Message center and the Usage center page.

<!-- rationale
risk: Low. The report shows billed usage that already exists; it reads no new data and changes no policy, and Insider Risk Management role groups already govern who can open the solution.
cost: Low. The report itself adds no documented charge; it explains spend on the existing data security processing unit meter, billed through Azure. The only new cost shown is admin time.
impact: Low. Only Insider Risk Management administrators and whoever tracks Purview spend will notice; end users see nothing.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: prose after table / role: Configuring policies and settings needs the Insider Risk Management or Insider Risk Management Admins role group. | Found: Members of the following roles ... have the same solution permissions included with the Insider Risk Management Admins role group: ... Global Administrator ... Compliance Administrator ... Organization Management ... Compliance Administrator | Fix: Replace the two sentences about configuration and role assignment with: 'Members of the Insider Risk Management or Insider Risk Management Admins role group can configure policies and settings. Microsoft Entra ID Global Administrator and Compliance Administrator, and Microsoft Purview Organization Management and Compliance Administrator, can assign users to these groups and have the same solution permissions as Insider Risk Management Admins.' Source: https://learn.microsoft.com/purview/insider-risk-management-permissions. | Source: https://learn.microsoft.com/purview/insider-risk-management-permissions
- [unsupported, major] Risk assessment: Security & identity / behaviour: The usage report makes no change to identity. | Found: Searched: Insider Risk pay-as-you-go report sign-in identity; Insider Risk Management pay-as-you-go report permissions role groups user detail identity sign-in data actions. Read reports and permissions; neither explicitly states an unchanged identity mechanism. | Fix: Remove 'No change to identity or sign-in.' Retain the following supported statement about role-group access.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The usage report makes no change to sign-in. | Found: Searched: Insider Risk pay-as-you-go report sign-in identity. Read reports, permissions and returned identity-related excerpts; no source states that this report leaves sign-in behaviour unchanged. | Fix: Remove 'No change to identity or sign-in.' Retain the following supported statement about role-group access.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The report takes no action. | Found: Searched: Insider Risk Management pay-as-you-go reports data policy actions. Read reports and returned indicator/settings excerpts; Microsoft describes viewing usage and tuning policies, but does not state that the report takes no action. | Fix: Replace 'No change: the report reads billing usage and takes no action.' with 'The report shows billed processing usage by data source category and activity indicator over time.' Source: https://learn.microsoft.com/purview/insider-risk-management-reports.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The report reads no new data. | Found: Searched: Insider Risk Management pay-as-you-go reports data policy actions. Read reports and billing-models; neither describes the report's data-reading architecture or explicitly excludes new data reads. | Fix: Remove 'it reads no new data and changes no policy' from the risk rationale; join the remaining supported clauses as 'Low. The report shows billed usage that already exists, and Insider Risk Management role groups govern who can open the solution.'
- [unsupported, minor] rationale: risk / behaviour: The report changes no policy. | Found: Searched: Insider Risk Management pay-as-you-go reports data policy actions. Read reports and returned policy/settings excerpts; the usage-report description does not explicitly state that it makes no policy changes. | Fix: Remove 'it reads no new data and changes no policy' from the risk rationale; join the remaining supported clauses as 'Low. The report shows billed usage that already exists, and Insider Risk Management role groups govern who can open the solution.'
- [contradicted, minor] Governance guidance: Before rollout, first bullet / consistency: The governance checklist asks administrators to check the Azure subscription linkage, but no controls row covers that linkage. | Found: Confirm with the Azure subscription owner that Purview pay-as-you-go charges are linked to the expected subscription and cost centre. Controls cover report viewing, indicators, role membership and Usage center, not subscription linkage. | Fix: Remove the subscription-linkage check from the Governance guidance checklist; keep the supported Azure subscription prerequisite in Cost and licensing and Scope. Do not add a controls row.
- [unsupported, minor] rationale: impact / behaviour: End users see nothing as a result of this change. | Found: Searched: Insider Risk Management pay-as-you-go usage report end users employee experience impact changes. Read reports and returned licensing, planning and policy excerpts; no passage explicitly states that end users see no change. | Fix: Replace 'end users see nothing' with 'the report is aimed at administrators reviewing billed usage.' The roadmap describes the report as empowering IRM admins to identify cost-saving opportunities and tune their policies.
-->
