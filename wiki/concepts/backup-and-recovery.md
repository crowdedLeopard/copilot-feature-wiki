---
kind: "concept"
title: "Microsoft 365 Backup: what is protected, for how long, and what it costs"
slug: "backup-and-recovery"
summary: "Microsoft 365 Backup keeps point-in-time copies of SharePoint, OneDrive and Exchange data under admin-set policies, billed per GiB of protected content. Administrators use it to decide what can be rolled back, how far back, and who may delete backups."
created: "2026-11-27"
updated: "2026-12-13"
version: 3
tags: ["backup-and-recovery","sharepoint","onedrive","exchange","pay-as-you-go","ransomware","m365-admin-center","cost-management","entra-id"]
covers: []
sources:
  - title: "Overview of Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-overview"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-pricing"
    kind: "learn"
  - title: "Set up Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-setup"
    kind: "learn"
  - title: "Create, view, and edit backup policies in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies"
    kind: "learn"
  - title: "Restore data in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-restore-data"
    kind: "learn"
  - title: "Offboarding in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-offboarding"
    kind: "learn"
  - title: "Privacy, security, and compliance in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-privacy-security"
    kind: "learn"
  - title: "What's new in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-whats-new"
    kind: "learn"
  - title: "Set up and manage pay-as-you-go billing in the Billing node of the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
  - title: "Create sharePointProtectionPolicy"
    url: "https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update sharePointProtectionPolicy"
    url: "https://learn.microsoft.com/graph/api/sharepointprotectionpolicy-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "sharePointProtectionPolicy resource type (beta)"
    url: "https://learn.microsoft.com/graph/api/resources/sharepointprotectionpolicy?view=graph-rest-beta"
    kind: "learn"
  - title: "New-MgBetaSolutionBackupRestoreSharePointProtectionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.backuprestore/new-mgbetasolutionbackuprestoresharepointprotectionpolicy?view=graph-powershell-beta"
    kind: "learn"
  - title: "backupRestoreRoot resource type"
    url: "https://learn.microsoft.com/graph/api/resources/backuprestoreroot?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update-MgSolutionBackupRestoreEmailNotificationSetting"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.backuprestore/update-mgsolutionbackuprestoreemailnotificationsetting?view=graph-powershell-1.0"
    kind: "learn"
  - title: "Assign Microsoft Entra roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Transfer Microsoft Authenticator to a new phone"
    url: "https://learn.microsoft.com/entra/identity/authentication/how-to-transfer-authenticator-new-phone"
    kind: "learn"
related: ["m365-long-term-retention-period-for-m365-backup","m365-create-full-workload-backup-policies-for-m365-backup","m365-dedicated-backup-administrator-role-for-m365-backup","entra-id-backup-and-recovery-30-day","m365-backup-activity-logs","retention","auditing","copilot-credits"]
controls:
  - governs: "Who can run Microsoft 365 Backup for SharePoint, OneDrive and Exchange (Microsoft 365 Backup Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Requires at least Privileged Role Administrator. The request body identifies the role with roleDefinitionId."
  - governs: "Which Azure subscription pays for Microsoft 365 Backup (pay-as-you-go billing policy)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Billing policies > Add a billing policy > Billing details > Subscription"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Customers onboarded before April 1, 2026 may still bill through Setup > Billing and licenses > Activate pay-as-you-go services."
  - governs: "Spending budget and alert thresholds on the billing policy"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > policy > Budget > Settings > Set a budget for this policy"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Alerts only: reaching 100% does not stop the service or billing."
  - governs: "Which SharePoint sites a backup policy protects"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > SharePoint > Set up policy > Choose selection method > Select sites individually"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies"
    api:
      kind: "graph"
      call: "POST /v1.0/solutions/backupRestore/sharePointProtectionPolicies"
      docs: "https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0"
    note: "A policy created through Graph starts inactive. Each site can be in one policy only. The request body lists sites in siteProtectionUnits."
  - governs: "Recovery window (how long recovery points are kept) on a SharePoint backup policy"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > Backup policies > policy > View details > Recovery window"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies"
    api:
      kind: "graph"
      call: "PATCH /v1.0/solutions/backupRestore/sharePointProtectionPolicies/{sharePointProtectionPolicyId}"
      docs: "https://learn.microsoft.com/graph/api/sharepointprotectionpolicy-update?view=graph-rest-1.0"
    note: "The request body sets retentionSettings. Only on an active policy with no run in progress."
  - governs: "Full Workload Backup policy that protects all sites not in another policy"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > Back up sites > All sites"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies"
    api:
      kind: "powershell"
      call: "New-MgBetaSolutionBackupRestoreSharePointProtectionPolicy -ProtectionMode fullServiceBackup"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.backuprestore/new-mgbetasolutionbackuprestoresharepointprotectionpolicy?view=graph-powershell-beta"
    note: "Preview. Path shown for SharePoint; OneDrive and Exchange use the same set-up. The cmdlet is beta: subject to change and not supported in production."
  - governs: "Who is emailed about harmful and routine Microsoft 365 Backup events"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > Email notifications"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-setup"
    api:
      kind: "powershell"
      call: "Update-MgSolutionBackupRestoreEmailNotificationSetting -IsEnabled -Recipients <IMicrosoftGraphNotificationRecipients>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.backuprestore/update-mgsolutionbackuprestoreemailnotificationsetting?view=graph-powershell-1.0"
    note: "Global and Microsoft 365 Backup admins can turn it on. Up to 20 individual recipients, plus distribution lists and mail-enabled security groups. Turn on notifications, then add recipients to the Backup Notification List."
confidence: "high"
dependents: 13
changes:
  - date: "2026-11-27"
    note: "New concept page explaining Microsoft 365 Backup policies, recovery windows, the pay-as-you-go storage meter and its controls."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 105 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected: Full Workload Backup now has its beta PowerShell control; notification groups must be mail-enabled; recovery points also expire or are deleted when a recovery window is shortened, not only through offboarding."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Corrected minor findings: the budget risk no longer says disconnecting the payment method is the only way to stop billing; billing-policy and site-selection paths now reach their settings; role, site-policy and notification rows name the setting that decides them."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 116 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 121 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 129 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 127 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 127
  confirmed: 127
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "3b90a73a20ad30ea86beda94ed407acb"
---

## What it is

Microsoft 365 Backup is a Microsoft service that keeps point-in-time copies of SharePoint sites, OneDrive accounts and Exchange Online mailboxes, so that an administrator can roll them back after accidental deletion, a malicious overwrite or ransomware. It runs from the Microsoft 365 admin center and is paid for by consumption rather than per user.

### How it works

- **Backup policies.** An administrator creates a policy per product listing the *protection units* to back up: sites, OneDrive accounts or mailboxes. A unit can belong to one policy only. A **Full Workload Backup** policy (preview) protects every eligible unit of a workload that no custom policy holds, with an exclusion list; custom policies take precedence over it.
- **Recovery window.** Set per policy, it decides how long recovery points are kept: 3 months, 6 months or 1 to 10 whole years for SharePoint and OneDrive, and 3 months, 6 months, 1 year or 2 years for Exchange. Existing policies default to 1 year. Backup frequency cannot be changed.
- **Restore points.** Full site and account restores have points every 10 minutes for the last 14 days and weekly beyond that; Exchange has 10-minute points throughout. A restore goes to the original location, replacing what is there, or to a new one.
- **Storage.** Backups stay inside the Microsoft 365 data trust boundary in append-only storage; recovery points expire under the recovery window, and offboarding can also delete backups. Purview retention and deletion policies do not affect the recovery window; see [Microsoft Purview retention](/concepts/retention/).

**Microsoft Entra Backup and Recovery** applies the same idea to directory objects. Its Premium plan, in public preview and enabled through Microsoft 365 Backup, keeps 30 days of daily backups in a single tenant-wide policy; the Standard plan included with Microsoft Entra ID P1 or P2 keeps seven days. Backup features in other products that share this tag, such as account backup in Microsoft Authenticator, are separate features and are not explained here.

## Why it matters

Microsoft 365 Backup lets an organisation decide which sites, accounts and mailboxes can be rolled back after an incident, how far back, and who may delete the backups. Nothing is protected until a policy exists and is active: a policy created through Microsoft Graph starts inactive, and a paused policy takes no further backups.

The recovery window is also the cost lever. Deleted and versioned content stays billable until it ages out of the window, so a ten-year window on a high-churn site keeps paying for that churn for ten years. Because the backups sit outside Purview retention, a Purview deletion policy does not shorten them; the backup recovery window and offboarding govern their lifetime.

## Cost and licensing

- **Meter.** Microsoft 365 Backup is a pay-as-you-go consumption service at a list price of $0.15 per GiB per month of protected content. Restores are free.
- **What is counted.** The live size of each protected site or OneDrive account, including the first-stage recycle bin; deleted content in the second-stage recycle bin; each mailbox with its online archive; and deleted and versioned mailbox items. Restore point frequency does not materially change the cost. Expired content stops being counted.
- **Where it is charged.** To an Azure subscription through a pay-as-you-go billing policy, with no additional Azure API or storage charges. Several billing policies can split the charge across subscriptions.
- **Microsoft Entra Backup and Recovery Premium (preview)** is $0.025 USD per protected Microsoft Entra object per month.
- **Partner applications** built on Microsoft 365 Backup Storage are billed by the partner alone.

For how pay-as-you-go billing works across Microsoft 365, see [Copilot Credits](/concepts/copilot-credits/).

## Risks and limits

- **A budget is not a cap.** Reaching 100% of a pay-as-you-go budget does not stop the service or billing.
- **Billing failure starts offboarding.** Offboarding grace periods start on an unhealthy billing state as well as on an explicit request, so a lapsed Azure subscription puts backups on the path to deletion.
- **Offboarding deletes backups.** Append-only storage prevents backup overwrites; decreasing a recovery window can delete older recovery points after a 30-day grace period. A 90-day grace period allows recovery after offboarding; shortening it to seven days needs two approvers under Backup critical action approval. Once purged, an item cannot be restored.
- **Lengthening the window does not reach back.** Increasing the recovery window does not create older recovery points or bring back expired ones.
- **Window changes need an active policy.** The recovery window cannot be changed on a paused policy or one with a run in progress.
- **Scale limits.** Up to 100 policies and 1,000,000 items per workload, and 100,000 items per policy.
- **In-place restore overwrites.** A full site or account restore rolls back all content and metadata since the chosen point.
- **Entra Premium history builds up.** Turning Premium on does not give 30 days of history at once, and stopping it leaves existing backups billed until they expire.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can run Microsoft 365 Backup for SharePoint, OneDrive and Exchange (Microsoft 365 Backup Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Requires at least Privileged Role Administrator. The request body identifies the role with roleDefinitionId.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Azure subscription pays for Microsoft 365 Backup (pay-as-you-go billing policy)</strong><br><small>Tenant</small><br><small class="controls__note">Customers onboarded before April 1, 2026 may still bill through Setup &gt; Billing and licenses &gt; Activate pay-as-you-go services.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Billing policies › Add a billing policy › Billing details › Subscription <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Spending budget and alert thresholds on the billing policy</strong><br><small>Tenant</small><br><small class="controls__note">Alerts only: reaching 100% does not stop the service or billing.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › policy › Budget › Settings › Set a budget for this policy <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites a backup policy protects</strong><br><small>Site</small><br><small class="controls__note">A policy created through Graph starts inactive. Each site can be in one policy only. The request body lists sites in siteProtectionUnits.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › SharePoint › Set up policy › Choose selection method › Select sites individually <a href="https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/solutions/backupRestore/sharePointProtectionPolicies</code> <a href="https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Recovery window (how long recovery points are kept) on a SharePoint backup policy</strong><br><small>Site</small><br><small class="controls__note">The request body sets retentionSettings. Only on an active policy with no run in progress.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › Backup policies › policy › View details › Recovery window <a href="https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/solutions/backupRestore/sharePointProtectionPolicies/{sharePointProtectionPolicyId}</code> <a href="https://learn.microsoft.com/graph/api/sharepointprotectionpolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Full Workload Backup policy that protects all sites not in another policy</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Path shown for SharePoint; OneDrive and Exchange use the same set-up. The cmdlet is beta: subject to change and not supported in production.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › Back up sites › All sites <a href="https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-MgBetaSolutionBackupRestoreSharePointProtectionPolicy -ProtectionMode fullServiceBackup</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.beta.backuprestore/new-mgbetasolutionbackuprestoresharepointprotectionpolicy?view=graph-powershell-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is emailed about harmful and routine Microsoft 365 Backup events</strong><br><small>Tenant</small><br><small class="controls__note">Global and Microsoft 365 Backup admins can turn it on. Up to 20 individual recipients, plus distribution lists and mail-enabled security groups. Turn on notifications, then add recipients to the Backup Notification List.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › Email notifications <a href="https://learn.microsoft.com/microsoft-365/backup/backup-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgSolutionBackupRestoreEmailNotificationSetting -IsEnabled -Recipients &lt;IMicrosoftGraphNotificationRecipients&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.backuprestore/update-mgsolutionbackuprestoreemailnotificationsetting?view=graph-powershell-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles.** Global Administrator covers OneDrive, SharePoint, Exchange and Entra. SharePoint Administrator covers SharePoint and OneDrive, Exchange Administrator covers Exchange, Microsoft Entra Backup Administrator covers Entra, and Microsoft 365 Backup Administrator covers SharePoint, OneDrive and Exchange. Setting up the service needs SharePoint Administrator or Global Administrator, plus Owner or Contributor on the Azure subscription. End users cannot enable backup or restore for themselves.
- **Policies per product.** The Graph rows show SharePoint; OneDrive and Exchange have their own protection policy types in the same API.
- **Watching it.** Activity logs, opened from the **Reports** tab of the Microsoft 365 Backup page through **Recent activities > View more**, record policy changes, offboarding and restores (not read-only operations) for 365 days and export to CSV. For the compliance record use Microsoft Purview Audit; see [Microsoft Purview Audit](/concepts/auditing/).
- **Approvals.** Backup critical action approval sits under **Settings > Backup critical action approval** on the Microsoft 365 Backup page, and gates only the shortened deletion grace period.

## What to check

- Review who holds Microsoft 365 Backup Administrator, SharePoint Administrator and Exchange Administrator, since each can change backup policies.
- Confirm the billing policy linked to Microsoft 365 Backup points at a live Azure subscription.
- Set a budget and alert thresholds on that billing policy, knowing they do not stop charges.
- List backup policies per workload.
- Check each policy's recovery window against how far back you need to roll back, and what it costs.
- Decide whether Full Workload Backup, still in preview, should catch new sites, accounts and mailboxes.
- Turn on email notifications and add more than one recipient.

## Open questions

- Is there a Graph or PowerShell operation for the pay-as-you-go billing policies and budgets that Microsoft 365 Backup uses?
- What are the offboarding grace periods for each trigger, which Microsoft publishes only as an image?

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Cost and licensing: Meter / cost: The Microsoft 365 Backup list price is $0.15 per GiB per month of protected content. | Found: The list price is $0.15/GiB/month of protected content. | Fix: Keep the GiB rate and add: 'The pricing article specifies GiB; the overview billing table labels the same numeric rate per GB.' Both https://learn.microsoft.com/microsoft-365/backup/backup-pricing and https://learn.microsoft.com/microsoft-365/backup/backup-overview are already cited. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-pricing
- [supported, minor] controls[1].note; Governance controls table / date: Customers onboarded before April 1, 2026 may still use Setup > Billing and licenses > Activate pay-as-you-go services. | Found: Existing customers who onboarded to Backup before April 1, 2026 ... can now migrate their billing management from Setup tab ... Existing customers in Setup can use the below steps to view or edit your existing billing setup. | Fix: Append to both copies of the note: 'The Billing-node article still says existing Backup customers must use Setup; the Backup setup article documents optional migration to Billing.' Cite the already listed https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node and https://learn.microsoft.com/microsoft-365/backup/backup-setup. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-setup
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Select sites through Settings > Microsoft 365 Backup > SharePoint > Set up policy > Choose selection method > Select sites individually. | Found: in the SharePoint section, select Set up policy. ... On the Overview page ... select Next. ... On the Choose selection method page ... Under Select sites individually, you can search and select sites | Fix: Include the pass-through Overview page in both copies: 'Settings > Microsoft 365 Backup > SharePoint > Set up policy > Overview > Choose selection method > Select sites individually', as documented at https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies
- [supported, minor] controls[5].ui; Governance controls table / admin-path: Start Full Workload Backup through Settings > Microsoft 365 Backup > Back up sites > All sites. | Found: select Back up sites, and then choose All sites. ... On the Overview page ... select the checkbox to continue. ... On the Exclude sites page, select No if you want to protect all SharePoint sites. | Fix: For protection without exclusions, extend both copies to 'Settings > Microsoft 365 Backup > Back up sites > All sites > Overview page > Exclude sites > No', as documented at https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies
- [supported, minor] Governance controls: Roles / role: Microsoft Entra Backup Administrator covers Entra backup management. | Found: Microsoft Entra Backup Administrator |  |  |  | ✓ | Fix: Replace the clause with 'Microsoft Entra Backup Administrator (listed as Entra Backup Administrator in the Entra built-in roles reference) covers Entra'. Both https://learn.microsoft.com/microsoft-365/backup/backup-setup and https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference#entra-backup-administrator are already cited. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-setup
-->
