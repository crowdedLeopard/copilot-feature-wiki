---
title: "Microsoft 365 Backup: departmental billing across Azure subscriptions with Azure role checks"
slug: "m365-department-billing-for-m365-backup"
roadmapId: 506744
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Microsoft 365 Backup can bill backup policies to several Azure subscriptions and, once an admin selects a checkbox, limit backup policy changes to admins with Owner or Contributor Azure roles. Nothing is restricted until an admin enables it."
status: "launched"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2025"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft 365 Backup is a pay-as-you-go consumption service, list price $0.15/GiB/month of protected content, charged to the Azure subscription behind each connected billing policy. Pay-as-you-go setup needs at least one SharePoint licence in the tenant."
audiences: ["m365-admin","finops","service-owner"]
tags: ["m365-backup","pay-as-you-go","cost-management","delegation","m365-admin-center","azure-rbac"]
sources:
  - title: "Departmental Billing for Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-billing"
    kind: "learn"
  - title: "Set up and manage pay-as-you-go billing in the Billing node of the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-pricing"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "What's new in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-whats-new"
    kind: "learn"
  - title: "Set up Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-setup"
    kind: "learn"
  - title: "Create, view, and edit backup policies in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Department Billing for Microsoft 365 Backup"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=506744"
    kind: "roadmap"
  - title: "Which admins may charge backup policies to a department's Azure subscription (Azure portal)"
    url: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal"
    kind: "learn"
  - title: "Which admins may charge backup policies to a department's Azure subscription (Azure CLI)"
    url: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-cli"
    kind: "learn"
  - title: "Which billing policy pays for retained backups of a site removed from its backup policy (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/siteprotectionunit-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["backup-and-recovery","m365-dedicated-backup-administrator-role-for-m365-backup","m365-create-full-workload-backup-policies-for-m365-backup","m365-backup-activity-logs","m365-long-term-retention-period-for-m365-backup"]
controls:
  - governs: "Whether backup policy management is limited to admins with Azure roles on connected billing policies"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Backup > Settings > checkbox for limiting management of Backup within departments"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-billing"
    api: null
    note: "Clearing the checkbox removes the restriction. The page describes the checkbox without printing its label."
  - governs: "Which billing policies, and so which Azure subscriptions, are connected to Microsoft 365 Backup"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Backup > Billing policies > Connection status"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Requires SharePoint Administrator, Billing Administrator, AI Administrator or Global Administrator, plus Owner or Contributor on the Azure subscription and resource group."
  - governs: "Which admins may charge backup policies to a department's Azure subscription"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Subscriptions > subscription > Access control (IAM) > Role assignments > Add > Add role assignment"
      docs: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal"
    api:
      kind: "azure-cli"
      call: "az role assignment create --assignee \"{assignee}\" --role \"Contributor\" --scope \"/subscriptions/{subscriptionId}\""
      docs: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-cli"
    note: "Owner or Contributor counts once departmental billing is enabled; Microsoft recommends Contributor where the admin need not add others. Assigning roles needs Microsoft.Authorization/roleAssignments/write."
  - governs: "Which billing policy pays for a backup policy"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > Backup policies > policy > 3-dots > Update Billing policy"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-billing"
    api: null
    note: "Admins see only billing policies they hold Owner or Contributor access to; others show as Confidential."
  - governs: "Which billing policy pays for retained backups of a site removed from its backup policy"
    scope: "site"
    ui: null
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/backupRestore/siteProtectionUnits/{siteProtectionUnitId}"
      docs: "https://learn.microsoft.com/graph/api/siteprotectionunit-update?view=graph-rest-beta"
    note: "Request body sets billingPolicyId; only for units whose policyId is null or empty. Beta, available only through the Graph PowerShell SDK. Drive and mailbox protection units have matching operations."
  - governs: "Spending budget and alerts for a billing policy"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > policy > Budget > Settings > Set a budget for this policy"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Alerts only: reaching 100% of the budget doesn't stop the service or billing."
  - governs: "Whether Exchange mailbox IDs are sent to Azure for backup cost attribution"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > Exchange > three dots > Settings > consent checkbox"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-billing"
    api: null
    note: "Site ID attribution for SharePoint and OneDrive is included by default and is not governed by this setting."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-11-30"
    note: "New briefing: departmental billing for Microsoft 365 Backup, with the departmental checkbox, Azure role requirement, budgets and the Graph call for removed units."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 74 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 70
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "e9b851866a6821ff1368f132150e31a4"
---

## What's changing

Departmental billing lets an organisation connect more than one pay-as-you-go billing policy to Microsoft 365 Backup, so that backup charges land on different Azure subscriptions, and optionally limit who can create and edit backup policies to admins who hold an Azure role on those subscriptions. Microsoft's Learn page lists three aims: break down backup costs by Azure subscription, limit backup management (creation and update) to certain admins within departments, and prevent admins from another department using your Azure subscription to cause unapproved backup charges.

Set-up runs in three steps. An admin creates billing policies (each tied to an Azure subscription, resource group and region) on the **Pay-as-you-go** page under **Billing** in the Microsoft 365 admin center and connects them to Microsoft 365 Backup. To turn on the restriction, the admin then selects the checkbox for limiting management of Backup within departments on the **Settings** tab of the Microsoft 365 Backup service. From then on, the create and edit policy wizard asks for a billing policy for each backup policy and lists only the billing policies the admin has Owner or Contributor access to; other billing policies show as **Confidential**. The billing policy of an existing backup policy is changed with **Update Billing policy**, and clearing the checkbox removes the restriction.

The roadmap item is **Launched** (General Availability, Current Channel) with a target of March CY2025, for Worldwide (Standard Multi-Tenant) on the web. Microsoft's "What's new in Microsoft 365 Backup" page dates "Connect multiple billing policies" to March 3, 2026, a year later than the roadmap target.

## Why it matters

Backup is metered by the gibibyte, and in a large organisation a single central subscription would otherwise carry every department's backup bill. Departmental billing moves that charge to the department that chose the backup scope, and lets finance read the split in Azure Cost Management rather than rebuilding it from usage reports.

The less obvious consequence is a change in who can manage backups. Once the checkbox is selected, the page says only admins assigned Owner or Contributor Azure roles on the billing policies connected to Backup can create and edit backup policies. Expect a Microsoft Entra role such as Microsoft 365 Backup Administrator to stop being enough on its own, so Azure subscription owners become part of the backup change process. Nothing is restricted until an administrator selects the checkbox.

## Risk assessment

**Data exposure**
- Cost data in Azure Cost Management carries site IDs for SharePoint and OneDrive by default, so anyone with read access to the billing resource group can see which sites are backed up and what each costs.
- Mailbox IDs are sent to Azure only after an admin consents in the Exchange backup settings; the page asks admins to read the consent language first.

**Security & identity**
- With the checkbox selected, Azure Owner or Contributor on a connected billing policy becomes the gate for creating and editing backup policies. Whoever can assign Azure roles on a department's subscription therefore decides who manages that department's backups.
- Owner also lets the holder add other admins to the subscription; the page recommends the lower-privileged Contributor role for backup admins who do not need that.

**Autonomy & actions**
- No change: the feature acts only when an admin creates or edits a policy.

**Change & support**
- Selecting the checkbox before roles are in place blocks backup admins from creating or editing policies, which can delay protecting new sites or mailboxes.
- A budget on a billing policy only alerts: the billing-node page says reaching 100% of the budget doesn't stop the service or billing.

## Cost and licensing

**Licence and meter.** The Pricing model for Microsoft 365 Backup page describes Backup as a pay-as-you-go consumption-based service with a list price of $0.15/GiB/month of protected content; the pay-as-you-go pricing page shows this on the invoice as $0.005/GiB/day. Charges go to the Azure subscription of the billing policy attached to each backup policy. The pricing page adds that there are no additional Azure API or storage costs beyond the Backup usage charges. Pay-as-you-go setup requires at least one SharePoint licence in the tenant, an Azure subscription in the same tenant and Owner or Contributor rights on the subscription and resource group (billing-node setup page).

**Departmental billing itself.** The Departmental Billing page gives no separate price for splitting charges or for the role restriction.

**Budgets.** Each billing policy can carry a budget that resets monthly, quarterly or yearly, with alerts at chosen percentages. The page states that reaching 100% doesn't stop the service or billing, and that the only way to stop billing is to disconnect the payment method.

**Indirect costs.** Azure role assignments for every backup admin, per-department billing policies, and cost reviews in Azure Cost Management.

## Scope

- **Who configures it:** pay-as-you-go billing policies need SharePoint Administrator, Billing Administrator, AI Administrator or Global Administrator, plus Owner or Contributor rights to the Azure subscription and resource group. Backup policies are managed by Global Administrator, SharePoint Administrator (OneDrive and SharePoint), Exchange Administrator (Exchange) or Microsoft 365 Backup Administrator.
- **Who is restricted:** with the checkbox selected, admins without Owner or Contributor on a connected billing policy.
- **Existing customers:** the billing-node page says existing backup customers must use the **Setup** node to set up pay-as-you-go billing; the What's new page says customers onboarded before April 1, 2026 can use **Migrate** to move billing into the **Billing** experience.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), web, per the roadmap record.
- **API:** the Graph operation that reassigns billing for removed protection units is listed for the global service only and is available only through the Microsoft Graph PowerShell SDK.

## Governance guidance

### Before rollout
- Agree with finance which Azure subscription and resource group pays for each department's backups, and create one billing policy per department under Billing > Pay-as-you-go.
- Assign each department's backup admins the Contributor role on that department's subscription, keeping Owner for those who must add other admins.
- List everyone who creates or edits backup policies today, including Microsoft 365 Backup Administrator holders, and confirm each has an Azure role on a connected billing policy.
- Check whether Backup billing is still managed under Setup or Org settings, since the departmental billing steps use the Pay-as-you-go page under Billing.

### At rollout
- Connect each department's billing policy to Microsoft 365 Backup on the Services tab.
- Select the checkbox for limiting management of Backup within departments on the Microsoft 365 Backup Settings tab.
- Attach the right billing policy to each existing backup policy with Update Billing policy.
- Set a budget and alert recipients on each billing policy, remembering that alerts do not stop billing.

### After rollout
- Review backup cost by servicetype and protectionunitid tags in Azure Cost Management > Cost analysis.
- Decide whether to consent to Exchange mailbox ID attribution after reading the consent text.
- Reassign the billing policy of sites, OneDrive accounts and mailboxes removed from backup policies where their retained backups should be charged elsewhere.
- Revisit Azure role assignments when a backup admin moves department.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether backup policy management is limited to admins with Azure roles on connected billing policies</strong><br><small>Tenant</small><br><small class="controls__note">Clearing the checkbox removes the restriction. The page describes the checkbox without printing its label.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Backup › Settings › checkbox for limiting management of Backup within departments <a href="https://learn.microsoft.com/microsoft-365/backup/backup-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which billing policies, and so which Azure subscriptions, are connected to Microsoft 365 Backup</strong><br><small>Tenant</small><br><small class="controls__note">Requires SharePoint Administrator, Billing Administrator, AI Administrator or Global Administrator, plus Owner or Contributor on the Azure subscription and resource group.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Backup › Billing policies › Connection status <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which admins may charge backup policies to a department's Azure subscription</strong><br><small class="controls__note">Owner or Contributor counts once departmental billing is enabled; Microsoft recommends Contributor where the admin need not add others. Assigning roles needs Microsoft.Authorization/roleAssignments/write.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Subscriptions › subscription › Access control (IAM) › Role assignments › Add › Add role assignment <a href="https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Azure CLI</strong><br><code>az role assignment create --assignee &quot;{assignee}&quot; --role &quot;Contributor&quot; --scope &quot;/subscriptions/{subscriptionId}&quot;</code> <a href="https://learn.microsoft.com/azure/role-based-access-control/role-assignments-cli" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which billing policy pays for a backup policy</strong><br><small class="controls__note">Admins see only billing policies they hold Owner or Contributor access to; others show as Confidential.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › Backup policies › policy › 3-dots › Update Billing policy <a href="https://learn.microsoft.com/microsoft-365/backup/backup-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which billing policy pays for retained backups of a site removed from its backup policy</strong><br><small>Site</small><br><small class="controls__note">Request body sets billingPolicyId; only for units whose policyId is null or empty. Beta, available only through the Graph PowerShell SDK. Drive and mailbox protection units have matching operations.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/backupRestore/siteProtectionUnits/{siteProtectionUnitId}</code> <a href="https://learn.microsoft.com/graph/api/siteprotectionunit-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Spending budget and alerts for a billing policy</strong><br><small class="controls__note">Alerts only: reaching 100% of the budget doesn't stop the service or billing.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › policy › Budget › Settings › Set a budget for this policy <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Exchange mailbox IDs are sent to Azure for backup cost attribution</strong><br><small>Tenant</small><br><small class="controls__note">Site ID attribution for SharePoint and OneDrive is included by default and is not governed by this setting.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › Exchange › three dots › Settings › consent checkbox <a href="https://learn.microsoft.com/microsoft-365/backup/backup-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The departmental checkbox and the Azure role work together: the checkbox turns the check on, and the Azure role assignment decides who passes it. One without the other changes nothing.
- The Learn page words the role requirement two ways: an Owner or Contributor role "on the subscription" in one place, and Azure roles "to the billing policies connected to Backup" in another. Assigning at subscription scope matches both.
- Budgets alert but do not end use: the billing-node page says the only way to stop billing is to disconnect the payment method.
- The Graph operation that reassigns billing applies only to protection units removed from backup policies; for a unit still in a policy it returns 403 Operation Not Allowed.
- Microsoft Learn documents no API for the departmental checkbox, for connecting billing policies, for budgets or for the billing policy of a backup policy at the time of writing (November 2026).

## Open questions

- Does the departmental restriction cover restores as well, or only creating and editing backup policies, which is all the Learn page names?
- Is the Azure role checked at subscription scope, resource group scope or both, given the page's two wordings?
- Are selecting the checkbox and changing a backup policy's billing policy recorded in Microsoft 365 Backup activity logs?
- Must tenants whose billing is still under Setup migrate to the Billing experience before using departmental billing?
- Will Microsoft Graph gain operations to set the checkbox or attach a billing policy to a backup policy? Watch the Microsoft 365 Backup Storage API reference.

<!-- rationale
risk: Low. The departmental restriction applies only once an administrator selects its checkbox; the main hazard is selecting it before backup admins hold Owner or Contributor Azure roles, which would stop them creating or editing backup policies.
cost: Variable. Microsoft 365 Backup is a pay-as-you-go meter billed to Azure at a list price of $0.15/GiB/month of protected content; departmental billing divides that charge between subscriptions and has no separate price on its Learn page.
impact: Low. Only backup administrators, Azure subscription owners and finance teams notice; end users see no change.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].api; Governance controls; Open questions / absence: Microsoft Learn documents no API or automation for changing the billing policy of a backup policy. | Found: Update-MgBetaSolutionBackupRestoreProtectionPolicy -ProtectionPolicyBaseId <string> [-ResponseHeadersVariable <string>] [-AdditionalProperties <hashtable>] [-BillingPolicyId <string>] | Fix: Replace controls[3].api null with kind 'powershell', call 'Update-MgBetaSolutionBackupRestoreProtectionPolicy -ProtectionPolicyBaseId <policy-id> -BillingPolicyId <billing-policy-id>', and docs https://learn.microsoft.com/powershell/module/microsoft.graph.beta.backuprestore/update-mgbetasolutionbackuprestoreprotectionpolicy?view=graph-powershell-beta. Add the note 'The beta Graph PowerShell reference lists -BillingPolicyId; the REST Update sharePointProtectionPolicy reference does not list billingPolicyId.' Remove the claim that no automation is documented from Governance controls and narrow the final open question to the departmental checkbox. | Source: https://learn.microsoft.com/powershell/module/microsoft.graph.beta.backuprestore/update-mgbetasolutionbackuprestoreprotectionpolicy?view=graph-powershell-beta
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts only when an administrator creates or edits a policy. | Found: Searched: Microsoft 365 Backup departmental billing automatic changes existing policies admin checkbox default. Opened backup-billing and backup-setup. They describe configuration and creation/editing restrictions, not a guarantee that all feature activity occurs only during policy edits. | Fix: Replace the bullet with 'Microsoft documents the departmental RBAC restriction for creating and editing backup policies.'
- [contradicted, blocker] Governance controls: first bullet / consistency: The checkbox or an Azure role assignment alone changes nothing. | Found: One without the other changes nothing. / Selecting the checkbox before roles are in place blocks backup admins from creating or editing policies | Fix: Remove 'One without the other changes nothing.' Keep the preceding explanation that the checkbox enables the check and Azure roles determine who passes it.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: An Azure subscription role assignment is configured through Subscriptions > subscription > Access control (IAM) > Role assignments > Add > Add role assignment. | Found: Click Access control (IAM). Click the Role assignments tab to view the role assignments at this scope. Click Add > Add role assignment. | Fix: The path reaches the correct wizard but stops before choosing the role and recipient. Extend it to 'Subscriptions > subscription > Access control (IAM) > Role assignments > Add > Add role assignment > Role > Privileged administrator roles > Contributor > Members > User, group, or service principal > Select members', as documented at https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal. | Source: https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal
- [supported, minor] controls[4].note; Governance guidance: After rollout / behaviour: Drive protection units have a matching operation for changing billingPolicyId after removal from a policy. | Found: This API supports updates only to the billingPolicyId property, and only for protection units removed from backup policies (policyId is an empty string "" or null). | Fix: Add https://learn.microsoft.com/graph/api/driveprotectionunit-update?view=graph-rest-beta to sources. | Source: https://learn.microsoft.com/graph/api/driveprotectionunit-update?view=graph-rest-beta
- [supported, minor] controls[4].note; Governance guidance: After rollout / behaviour: Mailbox protection units have a matching operation for changing billingPolicyId after removal from a policy. | Found: This API supports updates only to the billingPolicyId property, and only for protection units removed from backup policies (policyId is an empty string "" or null). | Fix: Add https://learn.microsoft.com/graph/api/mailboxprotectionunit-update?view=graph-rest-beta to sources. | Source: https://learn.microsoft.com/graph/api/mailboxprotectionunit-update?view=graph-rest-beta
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: Every checklist control has a corresponding controls-table row. | Found: create one billing policy per department under Billing > Pay-as-you-go / Review backup cost by servicetype and protectionunitid tags in Azure Cost Management > Cost analysis | Fix: The checklist steps to create billing policies and review tagged costs in Cost analysis have no corresponding controls-table rows. Remove those checklist steps if keeping the current table; their explanatory facts can remain in the body.
- [supported, minor] What's changing; Governance guidance: Before rollout / admin-path: Billing policies are created under Microsoft 365 admin center > Billing > Pay-as-you-go. | Found: Sign in to the Microsoft 365 admin center, and then go to Billing > Pay-as-you-go. On the Billing policies tab, select Add a billing policy. | Fix: Complete the abbreviated creation route in the Before rollout checklist as 'Billing > Pay-as-you-go > Billing policies > Add a billing policy'. | Source: https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node
-->
