---
title: "Microsoft Purview Insider Risk Management: quick policy for data theft from Microsoft Fabric and non-Microsoft 365 apps"
slug: "microsoft-purview-insider-risk-management-new-quick-policies-to-detect-data-theft-from-mic"
roadmapId: 543244
topic: "governance"
products: ["Microsoft Purview"]
summary: "A new Insider Risk Management quick policy detects data theft by departing users from Microsoft Fabric, Box, Dropbox, Google Drive, Azure and AWS. Nothing runs until an admin creates it, and its indicators bill on pay-as-you-go."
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
  notes: "Insider Risk Management needs a supported Microsoft 365 subscription with licences assigned to users. The cloud storage, cloud service and Microsoft Fabric indicators also need pay-as-you-go billing linked to an Azure subscription, metered in data security processing units."
audiences: ["compliance","security","finops"]
tags: ["insider-risk-management","purview","microsoft-fabric","pay-as-you-go","multicloud","defender-for-cloud-apps","role-groups"]
sources:
  - title: "Microsoft 365 Roadmap 543244"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543244"
    kind: "roadmap"
  - title: "Create and manage Insider Risk Management policies"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policies"
    kind: "learn"
  - title: "Configure policy indicators in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Learn about Insider Risk Management policy templates"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policy-templates"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Use reports in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-reports"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Who can create and manage Insider Risk Management policies (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-insider-risk-management-microsoft-fabric-cloud-storage-cloud-service-act","microsoft-purview-compliance-portal-insider-risk-management-support-for-multicloud-environ","microsoft-purview-compliance-portal-insider-risk-management-microsoft-fabric-risk-indicato","role-groups"]
controls:
  - governs: "Whether the Fabric and non-Microsoft 365 data theft quick policy is created"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Quick policy"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-policies"
    api: null
    note: "Choose Data theft from non-Microsoft 365 apps by users leaving your organization. Requires an unrestricted administrator."
  - governs: "Which cloud storage, cloud service and Microsoft Fabric indicators are on for all policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Settings > Policy indicators"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    api: null
    note: "These indicators need pay-as-you-go billing; cloud storage and cloud service indicators also need the apps connected in Microsoft Defender."
  - governs: "Who can create and manage Insider Risk Management policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Members with no administrative units assigned are unrestricted administrators, the level needed to create quick policies."
  - governs: "Billed pay-as-you-go processing by data source and indicator"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Reports > Pay-as-you-go"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-reports"
    api: null
    note: "Monitoring only. The Usage center lists Insider Risk Management as not pausable."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-09T23:15:17"
changes:
  - date: "2026-11-29"
    note: "New briefing: the departing-users quick policy for Fabric and non-Microsoft 365 apps, its pay-as-you-go processing-unit meter and where to control it."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 63 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-21"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 59
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "4d97b07337a23c0de9bc42adba15d732"
---

## What's changing

Microsoft Purview Insider Risk Management adds a pre-configured quick policy that detects data theft from Microsoft Fabric and from non-Microsoft 365 data sources such as Box, Dropbox, Google Drive, Azure and Amazon Web Services (AWS). A quick policy (a policy whose settings are filled in from recommended practice or the latest analytics scan, and created with a single selection) saves the administrator from building the policy indicator by indicator.

Microsoft Learn lists it as **Data theft from non-Microsoft 365 apps by users leaving your organization**, which "detects potential data theft from non-Microsoft 365 cloud apps, including Microsoft Fabric, by users leaving your organization or whose account was deleted from Microsoft Entra ID". So it is aimed at departing users, which the roadmap description does not say. Administrators start it from **Insider Risk Management > Policies > Create policy > Quick policy**; the roadmap gives this as "Policies page > Create Policies". Conditions can be changed after the policy is created, and the roadmap item says to expect further tuning after deployment to meet alert-volume needs.

Nothing runs on arrival. Insider Risk Management's global policy indicators are disabled by default, and the policy exists only once an unrestricted administrator creates it. The cloud storage and cloud service indicators it draws on are marked preview on Learn, and they and the Microsoft Fabric indicators need pay-as-you-go billing.

The roadmap record shows the item as Launched, with release phases General Availability and Preview, a preview target of January CY2026 and a general availability target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

This makes it a one-selection job to start monitoring departing users in third-party cloud storage, Azure, AWS and Fabric, and the reason to slow down is cost and privacy rather than exposure. Each activity the selected non-Microsoft 365 indicators pick up is processed on a pay-as-you-go meter billed to an Azure subscription, and Microsoft's Usage center lists Insider Risk Management as a feature that cannot be paused there. A quick policy created with one selection can therefore start a recurring Azure charge that FinOps has not planned for.

If nobody acts, nothing changes: the template sits in the policy wizard and no indicator is turned on. The decision is whether the organisation wants departing-user monitoring outside Microsoft 365, who approves it under the organisation's employee-monitoring rules, and who watches the meter once it runs.

## Risk assessment

**Data exposure**
- No new exposure on arrival. Once created, the policy brings activity from Box, Dropbox, Google Drive, Amazon S3, Azure and Fabric workloads such as Power BI into Insider Risk Management alerts and cases, for the administrators and analysts the Insider Risk Management role groups admit.

**Security & identity**
- Cloud storage and cloud service indicators can be selected only after the relevant cloud apps are connected in Microsoft Defender, so the policy depends on how those app connections are set up and who owns them.
- Users are pseudonymised by default, per the roadmap item. Who can create and manage the policy is set by the Insider Risk Management role group (Controls row 3).

**Autonomy & actions**
- The policy detects and alerts; nothing on the Learn page says it blocks or changes activity in the source apps.
- It scores users leaving the organisation. Learn says the departing-users template starts scoring when either the HR connector or the automatic check for account deletion in Microsoft Entra is in use, so detection quality depends on which signal the tenant has.

**Change & support**
- Expect alert noise at first; Microsoft's roadmap text says post-deployment tuning can be expected. Policy warnings and high-severity alerts can be sent by email.
- Spend runs on the processing-unit meter, which counts the user activities processed for the selected indicators.

## Cost and licensing

**Licence.** The Insider Risk Management setup page says administrators must verify the organisation "has a supported subscription and assign the appropriate licenses to users", and that the feature uses pay-as-you-go billing, per-user licensing or both. The Purview billing models page describes the per-user model as the Microsoft 365 E3/E5/A5/F5/G5 model for Microsoft 365 and endpoint sources.

**Meter.** The Purview billing models page states that Insider Risk Management indicators that detect activity in Box, Dropbox, Google Drive, AWS, Azure and Microsoft Fabric (Power BI) are billed on **data security processing units**, and that one processing unit is the compute needed to process 10,000 user activities matching the non-Microsoft 365 indicators selected in data theft and data leak policies. Pay-as-you-go is Azure based: the tenant must be associated with an active Azure subscription, and an Azure bill is generated at the end of each month. The same page links to Microsoft's Purview pricing page for the rate per unit.

**Caps.** The Usage center's pay-as-you-go page lets administrators pause some features, but lists Insider Risk Management as not pausable. What the pages document instead is choice of indicators: cloud storage indicators can be turned off per app in settings (Controls row 2), and the Insider Risk Management **Pay-as-you-go** report breaks down billed usage by data source and indicator (Controls row 4).

**Indirect costs.** Connecting the cloud apps in Microsoft Defender, and analyst time to triage and tune alerts.

A charge or rate specific to this quick policy, beyond the indicator meter above, is not yet published.

## Scope

- **Users:** whichever users the policy scopes; the template targets users leaving the organisation or whose Microsoft Entra account was deleted.
- **Who can create it:** an unrestricted administrator, that is, an Insider Risk Management role-group member with no administrative units assigned.
- **Sources:** Box, Dropbox and Google Drive (cloud storage indicators), Amazon S3 and Azure Storage and SQL Server (cloud service indicators), and Microsoft Fabric workloads such as Power BI and Lakehouse.
- **Prerequisites:** pay-as-you-go billing linked to an Azure subscription; the cloud apps connected in Microsoft Defender for the cloud storage and cloud service indicators; the HR connector or the Microsoft Entra account-deletion check for departure signals.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. **Platform:** Web.

## Governance guidance

### Before rollout
- Decide with HR, legal and the works council or privacy lead whether monitoring departing users in Box, Dropbox, Google Drive, Azure, AWS and Fabric is in scope for the insider risk programme.
- Confirm with FinOps that pay-as-you-go is linked to an Azure subscription and agree a monthly budget for data security processing units, using the Purview pricing page.
- Confirm which cloud apps are connected in Microsoft Defender, since only connected apps offer indicators.
- Check that the HR connector or the Microsoft Entra account-deletion check is in place, so the template has a departure signal to score against.

### At rollout
- Create the policy from Insider Risk Management > Policies > Create policy > Quick policy, signed in as an unrestricted administrator.
- Turn off cloud storage indicators for apps the organisation does not use under Insider Risk Management > Settings > Policy indicators.
- Configure email notifications for policy warnings and high-severity alerts on the new policy.

### After rollout
- Review the Pay-as-you-go report under Insider Risk Management > Reports weekly for the first month and compare it with the budget.
- Tune the policy conditions once alert volume is known, as the roadmap item anticipates.
- Review membership of the Insider Risk Management role group each quarter.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Fabric and non-Microsoft 365 data theft quick policy is created</strong><br><small>Tenant</small><br><small class="controls__note">Choose Data theft from non-Microsoft 365 apps by users leaving your organization. Requires an unrestricted administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Quick policy <a href="https://learn.microsoft.com/purview/insider-risk-management-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which cloud storage, cloud service and Microsoft Fabric indicators are on for all policies</strong><br><small>Tenant</small><br><small class="controls__note">These indicators need pay-as-you-go billing; cloud storage and cloud service indicators also need the apps connected in Microsoft Defender.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Settings › Policy indicators <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and manage Insider Risk Management policies</strong><br><small>Tenant</small><br><small class="controls__note">Members with no administrative units assigned are unrestricted administrators, the level needed to create quick policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Billed pay-as-you-go processing by data source and indicator</strong><br><small>Tenant</small><br><small class="controls__note">Monitoring only. The Usage center lists Insider Risk Management as not pausable.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Reports › Pay-as-you-go <a href="https://learn.microsoft.com/purview/insider-risk-management-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The quick policy itself has no separate on/off switch: it exists only once an administrator creates it, and creating it requires an unrestricted administrator (a role-group member with no administrative units assigned). Indicators selected on the **Policy indicators** settings page apply to all Insider Risk Management policies and cannot be configured individually in the policy wizard, so turning an app's indicator off there affects every policy that uses it. Pay-as-you-go spend for Insider Risk Management cannot be paused from the Usage center; the Usage center lists it as not pausable. Microsoft Learn documents no PowerShell cmdlet or Graph API for creating Insider Risk Management policies, selecting indicators or reading the pay-as-you-go report at the time of writing (November 2026). Connecting Box, Dropbox, Google Drive, AWS and Azure is done in Microsoft Defender; see [Connect apps](https://learn.microsoft.com/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps).

## Open questions

- Which exact indicators and thresholds does the quick policy turn on for each source, and can individual Fabric workloads be left out? Watch the Insider Risk Management policies page on Learn.
- Does the quick policy work with only the Microsoft Entra account-deletion check, or does it score better with the HR connector? Watch the policy templates page.
- When will the cloud storage and cloud service indicators leave preview, and will the processing-unit meter change when they do? Watch the Purview billing models page.
- Will Insider Risk Management become pausable in the Usage center, giving a spend stop for these indicators? Watch the Manage pay-as-you-go usage page.

<!-- rationale
risk: Low. The quick policy is a template: global policy indicators are disabled by default, so nothing is monitored or billed until an administrator creates the policy and turns on the indicators.
cost: Variable. Insider Risk Management indicators for Box, Dropbox, Google Drive, AWS, Azure and Microsoft Fabric bill on data security processing units through pay-as-you-go, one unit per 10,000 user activities processed.
impact: Low. Insider risk administrators and analysts see the new template and any alerts it raises; monitored users see no change in their apps.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls: paragraph after table / behaviour: The quick policy itself has no separate on/off switch. | Found: Searched: Insider Risk Management quick policy turn off. Read policies, including Stop scoring users in a policy and Delete a policy; results document creation, removal from scoring and deletion, not an explicit assurance that no separate switch exists. | Fix: Remove 'The quick policy itself has no separate on/off switch:' and begin the sentence 'The quick policy exists only once an administrator creates it'. The sources document creation, not the categorical absence of another control.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions; Scope: Prerequisites; Governance guidance; Open questions / applicability: The departing-users template can use either an HR connector or Microsoft Entra account deletion as its departure trigger. | Found: If you choose not to use the HR connector, select the User account deleted from Microsoft Entra option when configuring trigger events in the policy workflow. | Fix: After the departure-trigger sentence, add: 'The policy templates page permits the Microsoft Entra account-deletion trigger without an HR connector, but the setup page lists the HR connector as required for departing-user data theft.' Cite https://learn.microsoft.com/purview/insider-risk-management-configure alongside the existing policy templates source. | Source: https://learn.microsoft.com/purview/insider-risk-management-policy-templates
- [contradicted, minor] rationale: risk / default: Nothing is monitored until an administrator creates the policy and turns on its indicators. | Found: if ... you select these indicators only in global settings, you can review the user's potentially risky activity in the Activity explorer. If you don't define this user in an Insider Risk Management policy, the policy doesn't evaluate the user as a potential risk | Fix: Replace the risk rationale with: 'Low. The quick policy requires an unrestricted administrator to create it before it can generate policy alerts. Global indicators are disabled by default.' This removes the incorrect claim that policy creation is required for activity collection. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators
- [unsupported, minor] rationale: impact / behaviour: Monitored users see no change in their apps. | Found: Searched: Insider Risk Management monitored users source apps user experience notification quick policy block activity. Read policies, configure, Defender app connectors and workflow search excerpts; none guarantees unchanged source-app user experience. | Fix: Remove '; monitored users see no change in their apps' from the impact rationale.
- [contradicted, minor] Governance guidance: Before rollout; At rollout; Governance controls / consistency: Every control the governance checklist tells administrators to check or configure appears in the controls table. | Found: Checklist: confirm Azure billing linkage; confirm connected cloud apps; check departure signals; configure email notifications. Table: quick-policy creation, global indicators, role-group membership, pay-as-you-go reporting. | Fix: Remove the checklist bullets beginning 'Confirm with FinOps', 'Confirm which cloud apps', 'Check that the HR connector', and 'Configure email notifications': these controls have no table rows. Retain their existing factual descriptions in Cost and licensing, Scope and Risk assessment; do not add rows.
-->
