---
title: "Microsoft Purview: DLP and auto-labeling policies for non-Microsoft connected apps (GCC, GCC High, DoD)"
slug: "microsoft-purview-data-loss-prevention-data-security-for-non-microsoft-conne-us-government"
roadmapId: 575286
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview DLP and auto-labeling policies for apps such as Box, Google Workspace and Salesforce are planned for GCC, GCC High and DoD. Admins opt in by connecting apps and creating policies; non-Microsoft sources bill pay-as-you-go."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Learn's feature pages refer to the Microsoft 365 Enterprise plans and security and compliance licensing guidance without naming a plan. Purview's billing models page bills non-Microsoft 365 data sources pay-as-you-go through Azure, on top of per-user licensing."
audiences: ["compliance","security","finops","m365-admin"]
tags: ["purview","dlp","auto-labeling","sensitivity-labels","defender-for-cloud-apps","pay-as-you-go","google-workspace","salesforce","servicenow","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 575286"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=575286"
    kind: "roadmap"
  - title: "Use Microsoft Purview data loss prevention policies for non-Microsoft connected apps (preview)"
    url: "https://learn.microsoft.com/purview/dlp-non-microsoft-connected-applications"
    kind: "learn"
  - title: "Use Microsoft Purview sensitivity label policies for non-Microsoft connected apps (preview)"
    url: "https://learn.microsoft.com/purview/information-protection-non-microsoft-connected-apps"
    kind: "learn"
  - title: "Use data loss prevention policies for non-Microsoft cloud apps"
    url: "https://learn.microsoft.com/purview/dlp-use-policies-non-microsoft-cloud-apps"
    kind: "learn"
  - title: "Migrate file policies to Microsoft Purview"
    url: "https://learn.microsoft.com/defender-cloud-apps/migrate-file-policies-to-purview"
    kind: "learn"
  - title: "Connect apps to get visibility and control with SaaS security in Microsoft Defender"
    url: "https://learn.microsoft.com/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Enable Microsoft Purview pay-as-you-go features for new customers"
    url: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    kind: "learn"
  - title: "Microsoft Defender for US Government"
    url: "https://learn.microsoft.com/defender-xdr/usgov"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "New-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Defender for Cloud Apps REST API"
    url: "https://learn.microsoft.com/defender-cloud-apps/api-introduction"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-data-security-for-non-microsoft-connected-apps"]
controls:
  - governs: "DLP policy that applies to non-Microsoft connected apps"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Loss Prevention > Policies > + Create policy > Enterprise applications & devices > Custom > Custom policy > Choose where to apply the policy > app > Edit > Specific instances > + Include instance"
      docs: "https://learn.microsoft.com/purview/dlp-non-microsoft-connected-applications"
    api: null
    note: "Preview page. Custom template and advanced rules only; no simulation mode. Role groups listed under Scope."
  - governs: "Auto-labeling policy that applies labels in Box and Google Workspace"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply labels only > Custom > Custom policy > Choose a label > Add > Choose locations where you want to apply the label"
      docs: "https://learn.microsoft.com/purview/information-protection-non-microsoft-connected-apps"
    api: null
    note: "Preview page. Labels must be published first. No simulation mode."
  - governs: "Which non-Microsoft apps are connected to Defender for Cloud Apps, and so reachable by Purview"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Cloud Apps > Connected apps > Connect an app"
      docs: "https://learn.microsoft.com/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps"
    api: null
    note: "Prerequisite for every policy on these apps. Disabling a connector stops the instance consuming data. Each app has its own connector guide."
  - governs: "Defender for Cloud Apps file policies that overlap the Purview policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Cloud apps > Policies > Policy management > All policies > file policy > Disabled"
      docs: "https://learn.microsoft.com/defender-cloud-apps/migrate-file-policies-to-purview"
    api: null
    note: "Retiring: non-Microsoft workloads 30 April 2027. Set each to Disabled after its Purview replacement is validated. Migration tool not available in government clouds."
  - governs: "Which Azure subscription Purview pay-as-you-go features bill to"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Account details"
      docs: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    api: null
    note: "Select the Azure subscription and resource group there. Global Administrator only. Page marked preview; government-cloud availability not stated."
confidence: "medium"
created: "2026-12-23"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:13:34"
changes:
  - date: "2026-12-23"
    note: "First briefing for the GCC, GCC High and DoD roadmap item: dedicated DLP and auto-labeling locations, pay-as-you-go billing and the file policy retirements without a government migration tool."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-23"
    note: "Corrected: Why it matters now says Microsoft 365 and non-Microsoft locations need separate DLP and auto-labeling policies; extended the Defender file policy path to the Disabled state; removed checklist steps that had no control row."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 97 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 97
  confirmed: 95
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "1010fa5223d35cf948fd9c0ce1c51417"
---

## What's changing

Microsoft plans to bring Microsoft Purview Data Loss Prevention (DLP) and auto-labeling policies for non-Microsoft apps to the US Government clouds: GCC, GCC High and DoD. The roadmap item names Google Workspace, Box, Dropbox, Salesforce, ServiceNow, AWS and Cisco Webex, and says the conditions and applications supported vary by app. Microsoft lists the same feature for Worldwide under roadmap item 568075 ([its briefing](/features/microsoft-purview-data-loss-prevention-data-security-for-non-microsoft-connected-apps/)); this item covers the government clouds.

Learn's pages for the feature, both marked preview, describe dedicated policy locations in the Microsoft Purview portal. DLP policies can target Box, Dropbox, Google Workspace, Salesforce, AWS, Cisco Webex and ServiceNow. Auto-labeling policies can apply or remove sensitivity labels on files in Box and Google Workspace. Each app must first be connected to Microsoft Defender for Cloud Apps with an app connector, which Purview uses to reach the app. Learn says the apps roll out in phases, so not every app may be available in a tenant at the same time. The Learn pages give no separate behaviour or dates for the government clouds.

The roadmap item is In development, with a General Availability target of March CY2027, on the Web platform. Separately, Learn says the **Instances** DLP location is being retired on 6 January 2027. Defender for Cloud Apps DLP file policies retire on 6 January 2027 for SharePoint and OneDrive workloads and on 30 April 2027 for non-Microsoft workloads. Learn says the tool that migrates file policies to Purview isn't available for government or sovereign clouds.

## Why it matters

This puts sensitive files in Box, Google Workspace and the other listed apps under the same Purview policy framework as Microsoft 365 locations, but non-Microsoft and Microsoft 365 locations require separate DLP and auto-labeling policies. Nothing applies until an administrator connects an app and creates a policy. The pressure comes from the retirements: government tenants that protect these apps today with Defender for Cloud Apps file policies or the Instances location face retirement dates of 6 January 2027 and 30 April 2027, while this item targets March CY2027 and the migration tool does not cover their clouds.

It also brings a consumption bill. Purview bills non-Microsoft 365 data sources pay-as-you-go through an Azure subscription, and an asset is counted when it sits in a policy's scope whether or not it matches, so a broadly scoped policy on a large Box or Google Workspace estate carries a cost.

## Risk assessment

**Data exposure**

- Purview reaches each app through its Defender for Cloud Apps connector, and Learn says Defender is deployed with system admin privileges to allow full access to all objects in the connected environment. Treat the connector account as a privileged credential.
- By default a policy applies to all instances of the selected app. Use **Specific instances** to narrow it (row: DLP policy).
- Coverage has gaps: Learn lists encrypted files and PDF files as not currently supported for classification, and Content explorer is not supported for these apps.

**Security & identity**

- Learn lists the role groups that create these policies: Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin and Security administrator. Administrative units aren't supported for these locations, so scope is always Full directory.

**Autonomy & actions**

- Learn says the available actions vary by app, and simulation mode isn't supported: a policy is either turned on immediately or left off. Test against a narrow set of instances first.
- For Box and Google Workspace, a label applied by one auto-labeling policy cannot be replaced by a higher-priority label from another auto-labeling policy, per Learn.

**Change & support**

- Learn says equivalent file policies in Defender and Purview can't coexist, and running both creates enforcement conflicts (row: Defender for Cloud Apps file policies).
- Government tenants cannot use the migration tool, so file policies have to be rebuilt by hand following Learn's manual steps.

## Cost and licensing

**Licence.** Learn's DLP and auto-labeling pages for these apps point to the Microsoft 365 Enterprise plans and the Microsoft 365 security and compliance licensing guidance, without naming a plan. Learn's migration page lists a Microsoft 365 E5 or Microsoft 365 E5 Compliance licence, or an equivalent standalone Microsoft Purview DLP licence, as a prerequisite for moving file policies to Purview.

**Meter.** The [Purview billing models page](https://learn.microsoft.com/purview/purview-billing-models) says Purview uses per-user licensing for Microsoft 365 sources and a pay-as-you-go model for non-Microsoft 365 data sources, and lists Box, Dropbox, Google Drive and AWS among those environments. Billing is Azure based: the tenant must be associated with an active Azure subscription, and an Azure bill is generated at the end of the month. For Information Protection the unit is the number of assets in scope of a protection policy per day; an asset is counted if it is in a location in a policy's scope, whether or not it matches.

**Not yet published.** The billing models page names no meter row specific to DLP policies on these apps, and neither it nor the enablement page says whether pay-as-you-go billing is available in GCC, GCC High or DoD (December 2026).

**Indirect costs.** Admin time to connect each app, rebuild file policies by hand and monitor alerts.

## Scope

- **Clouds and platform:** the roadmap lists GCC, GCC High and DoD, and the Web platform. Worldwide is covered by roadmap item 568075.
- **Apps:** DLP for Box, Dropbox, Google Workspace, Salesforce, AWS, Cisco Webex and ServiceNow; auto-labeling for Box and Google Workspace. Created date is not available for Dropbox DLP rules.
- **Policy rules:** Custom template and advanced rules only, and non-Microsoft app locations can't be combined with SharePoint, OneDrive, Exchange, Fabric or Devices in one DLP policy.
- **Prerequisites:** a Defender for Cloud Apps app connector for each app; published sensitivity labels for auto-labeling; an Azure subscription linked for pay-as-you-go, which only a Global Administrator can enable.
- **Portals:** Microsoft lists separate Defender portal URLs for US Government customers: GCC uses https://security.microsoft.com, GCC High https://security.microsoft.us and DoD https://security.apps.mil.

## Governance guidance

### Before rollout

- List which of the supported apps the organisation uses and which are already connected in the Microsoft Defender portal (row: Defender for Cloud Apps app connectors).
- Inventory Defender for Cloud Apps file policies and any Instances-scoped DLP policies on these apps, and plan to rebuild them by hand in Purview (row: Defender for Cloud Apps file policies).
- Ask Microsoft or your account team whether Purview pay-as-you-go is available in your cloud, then agree who owns the Azure charge (row: pay-as-you-go subscription).
- Decide which Purview role group will own these policies, using the role groups Learn lists.

### At rollout

- Connect each app through its Defender for Cloud Apps connector before creating a policy (row: app connectors).
- Create DLP policies with the Custom template, scoped to specific instances first (row: DLP policy).
- Create auto-labeling policies for Box or Google Workspace (row: auto-labeling policy).
- Leave a new policy turned off or narrowly scoped at first, because simulation mode isn't supported.

### After rollout

- Disable each overlapping Defender file policy once its Purview replacement is on and validated, then delete it (row: Defender for Cloud Apps file policies).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>DLP policy that applies to non-Microsoft connected apps</strong><br><small>Tenant</small><br><small class="controls__note">Preview page. Custom template and advanced rules only; no simulation mode. Role groups listed under Scope.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Loss Prevention › Policies › + Create policy › Enterprise applications &amp; devices › Custom › Custom policy › Choose where to apply the policy › app › Edit › Specific instances › + Include instance <a href="https://learn.microsoft.com/purview/dlp-non-microsoft-connected-applications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Auto-labeling policy that applies labels in Box and Google Workspace</strong><br><small>Tenant</small><br><small class="controls__note">Preview page. Labels must be published first. No simulation mode.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Automatically apply labels only › Custom › Custom policy › Choose a label › Add › Choose locations where you want to apply the label <a href="https://learn.microsoft.com/purview/information-protection-non-microsoft-connected-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which non-Microsoft apps are connected to Defender for Cloud Apps, and so reachable by Purview</strong><br><small>Tenant</small><br><small class="controls__note">Prerequisite for every policy on these apps. Disabling a connector stops the instance consuming data. Each app has its own connector guide.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Cloud Apps › Connected apps › Connect an app <a href="https://learn.microsoft.com/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Defender for Cloud Apps file policies that overlap the Purview policies</strong><br><small>Tenant</small><br><small class="controls__note">Retiring: non-Microsoft workloads 30 April 2027. Set each to Disabled after its Purview replacement is validated. Migration tool not available in government clouds.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Cloud apps › Policies › Policy management › All policies › file policy › Disabled <a href="https://learn.microsoft.com/defender-cloud-apps/migrate-file-policies-to-purview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Azure subscription Purview pay-as-you-go features bill to</strong><br><small>Tenant</small><br><small class="controls__note">Select the Azure subscription and resource group there. Global Administrator only. Page marked preview; government-cloud availability not stated.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Account details <a href="https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Purview portal steps for the dedicated locations are documented on Learn's preview pages. At the time of writing (December 2026), those pages give no cmdlet or API for the dedicated locations. The New-DlpCompliancePolicy reference documents a ThirdPartyAppDlpLocation parameter for non-Microsoft cloud apps and links it to the page for the retiring Instances location, without saying whether it addresses the dedicated locations. The New-AutoSensitivityLabelPolicy reference gives location parameters only for Exchange, SharePoint and OneDrive.

The Defender for Cloud Apps REST API lists activities, alerts, data enrichment, entities and files as its resources, with none for app connectors or file policies.

Creating a Purview policy does not switch off a Defender file policy; Learn's migration page says to disable Defender policies only after the Purview policies are validated and turned on. Content explorer is not supported for these apps, so Activity explorer and DLP alerts are the documented monitoring surfaces.

## Open questions

- Will the dedicated locations reach GCC, GCC High and DoD before the Instances location retires on 6 January 2027, and how should government tenants keep coverage until the March CY2027 target? Watch Message center and the Instances Learn page.
- Is Purview pay-as-you-go billing available in GCC, GCC High and DoD, and which Azure environment does it bill against? Watch the Purview billing models page.
- Will the file policy migration tool come to government clouds before non-Microsoft workload file policies retire on 30 April 2027? Watch the migration page.
- Which licence plan covers these policies in the government clouds? Learn's feature pages name none.
- Which cmdlet or API will manage the dedicated locations? Watch the New-DlpCompliancePolicy and New-AutoSensitivityLabelPolicy references.

<!-- rationale
risk: Medium. Policies act on files held in third-party services through Defender for Cloud Apps connectors, Learn says simulation mode is not supported for them, and equivalent Defender file policies running alongside cause enforcement conflicts.
cost: Variable. Microsoft's Purview billing models page puts non-Microsoft 365 data sources on Azure-billed pay-as-you-go, with labels on those sources counted per asset in a policy's scope per day. Billing in the government clouds is not stated.
impact: Low. Compliance and security administrators who connect apps and build policies notice it; Learn says policy tips and user overrides are not supported, so users see no prompt in the apps.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / record: Roadmap item 568075 covers the corresponding feature for Worldwide. | Found: "id": 568075; "title": "Microsoft Purview: Data Loss Prevention - Data Security for non-Microsoft connected apps"; "clouds": ["Worldwide (Standard Multi-Tenant)"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=568075 to sources and cite it for the Worldwide statement, rather than relying only on the linked wiki briefing.
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance / admin-path: The printed Purview DLP wizard path reaches Specific instances and + Include instance. | Found: Go to Solutions > Data Loss Prevention > Policies > + Create policy. On What info do you want to protect?, choose the Enterprise applications & devices option. To apply the policy to specific instances, select Specific instances > + Include instance. | Fix: Add the omitted pass-through headings in controls[0].ui.path and the rendered row: 'Solutions > Data Loss Prevention > Policies > + Create policy > What info do you want to protect? > Enterprise applications & devices > Custom > Custom policy > Assign admin units > Choose where to apply the policy > app > Edit > Specific instances > + Include instance'. | Source: https://learn.microsoft.com/purview/dlp-non-microsoft-connected-applications
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance / admin-path: The printed Purview auto-labeling wizard path reaches the dedicated location-selection page. | Found: On Choose a label to auto-apply, choose Choose a label. On Choose a sensitivity label, select all labels to include in the policy, and then select Add > Next. | Fix: Complete the pass-through headings and location selection in controls[1].ui.path and the rendered row: 'Solutions > Information protection > Policies > Auto-labeling policies > + Create auto-labeling policy > What type of auto-labeling policy do you want to create? > Automatically apply labels only > Custom > Custom policy > Choose a label to auto-apply > Choose a label > Choose a sensitivity label > label > Add > Assign admin units > Choose locations where you want to apply the label > app'. | Source: https://learn.microsoft.com/purview/information-protection-non-microsoft-connected-apps
- [unsupported, minor] rationale: impact / behaviour: Users see no prompt in the connected apps. | Found: Searched: "non-Microsoft connected" "prompt" "notifications"; opened both feature pages. The DLP page says policy tips and user overrides are unsupported, but still includes Configure Notifications; neither page guarantees the absence of every in-app prompt. | Fix: Remove ', so users see no prompt in the apps' from the impact rationale. Retain the narrower documented statement that policy tips and user overrides are not supported.
- [contradicted, minor] Governance guidance: Before rollout, second bullet / consistency: The checklist's instruction to inventory Instances-scoped DLP policies is covered by its referenced control row. | Found: Checklist: 'Inventory Defender for Cloud Apps file policies and any Instances-scoped DLP policies on these apps'. Referenced row: 'Defender for Cloud Apps file policies that overlap the Purview policies'. No row covers the retiring Instances location. | Fix: Remove 'and any Instances-scoped DLP policies' from the second Before rollout bullet. Do not add a control row as part of this correction.
-->
