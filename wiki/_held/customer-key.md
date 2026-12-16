---
kind: "concept"
title: "Customer Key: who holds the root keys to your Microsoft 365 data at rest?"
slug: "customer-key"
summary: "Microsoft Purview Customer Key lets an organisation supply, from its own Azure Key Vault, the root keys that encrypt Microsoft 365 data at rest. Administrators use it to decide which workloads and mailboxes are encrypted under keys they control, and how they exit."
created: "2026-12-16"
updated: "2026-12-16"
version: 1
tags: ["customer-key","purview","encryption","azure-key-vault","exchange","sharepoint","teams","windows-365","powershell","ediscovery"]
covers: []
sources:
  - title: "Overview of Service encryption with Microsoft Purview Customer Key"
    url: "https://learn.microsoft.com/purview/customer-key-overview"
    kind: "learn"
  - title: "Set up Customer Key"
    url: "https://learn.microsoft.com/purview/customer-key-set-up"
    kind: "learn"
  - title: "Manage Customer Key encryption policies"
    url: "https://learn.microsoft.com/purview/customer-key-manage"
    kind: "learn"
  - title: "Learn about the availability key for Customer Key"
    url: "https://learn.microsoft.com/purview/customer-key-availability-key-understand"
    kind: "learn"
  - title: "Roll or rotate a Customer Key or an availability key"
    url: "https://learn.microsoft.com/purview/customer-key-availability-key-roll"
    kind: "learn"
  - title: "What is Microsoft 365 service encryption?"
    url: "https://learn.microsoft.com/purview/microsoft-365-service-encryption"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Provide access to Key Vault keys, certificates, and secrets with Azure role-based access control"
    url: "https://learn.microsoft.com/azure/key-vault/general/rbac-guide"
    kind: "learn"
  - title: "Manage your customer-managed encryption key"
    url: "https://learn.microsoft.com/power-platform/admin/customer-managed-key"
    kind: "learn"
related: ["encryption","auditing","ediscovery","managed-environments","microsoft-dataverse-support-customer-managed-key-cmk-in-sovereign-clouds","microsoft-purview-ediscovery-cmk-customer-managed-key-for-ediscovery-direct-export","microsoft-purview-compliance-portal-ediscovery-premium-cmk-customer-managed-keys-encryptio"]
controls:
  - governs: "Whether the tenant is onboarded to Customer Key for multiple workloads or Exchange"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "New-CustomerKeyOnboardingRequest -Organization <tenantID> -Scenario <Scenario> -OnboardingMode Enable"
      docs: "https://learn.microsoft.com/purview/customer-key-set-up"
    note: "M365CustomerKeyOnboarding module. Scenario is MDEP or EXO; Validate mode checks without changes. Not available for GCC High, DoD, 21Vianet or SharePoint and OneDrive."
  - governs: "Which multi-workload DEP encrypts the tenant's Teams, Copilot, Exchange and Windows 365 data"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-M365DataAtRestEncryptionPolicyAssignment -DataEncryptionPolicy <PolicyName or ID>"
      docs: "https://learn.microsoft.com/purview/customer-key-manage"
    note: "One DEP assigned at a time; create it with New-M365DataAtRestEncryptionPolicy. Compliance Administrator in Exchange Online PowerShell."
  - governs: "Which DEP encrypts an Exchange mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <MailboxIdParameter> -DataEncryptionPolicy <PolicyName>"
      docs: "https://learn.microsoft.com/purview/customer-key-manage"
    note: "Setting $null returns the mailbox to Microsoft-managed keys. Up to 50 active mailbox DEPs per tenant. Exchange admin permissions."
  - governs: "The DEP that encrypts SharePoint and OneDrive content"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Register-SPODataEncryptionPolicy -PrimaryKeyVaultName <Name> -PrimaryKeyName <Name> -PrimaryKeyVersion <Version> -SecondaryKeyVaultName <Name> -SecondaryKeyName <Name> -SecondaryKeyVersion <Version>"
      docs: "https://learn.microsoft.com/purview/customer-key-manage"
    note: "SharePoint PowerShell. One DEP per geo in multi-geo tenants."
  - governs: "Whether a Microsoft 365 app can wrap and unwrap with the keys in a key vault"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Key Vault > Access control (IAM) > Add > Add role assignment"
      docs: "https://learn.microsoft.com/azure/key-vault/general/rbac-guide"
    api:
      kind: "powershell"
      call: "New-AzRoleAssignment -RoleDefinitionName \"Key Vault Crypto Service Encryption User\" -ApplicationId <application-id> -Scope <scope>"
      docs: "https://learn.microsoft.com/azure/key-vault/general/rbac-guide"
    note: "Assign Key Vault Crypto Service Encryption User to M365DataAtRestEncryption, Office 365 Exchange Online or Office 365 SharePoint Online, on each vault."
  - governs: "Whether a multi-workload DEP is enabled"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-M365DataAtRestEncryptionPolicy -Identity <Policy> -Enabled $false"
      docs: "https://learn.microsoft.com/purview/customer-key-manage"
    note: "Unassign the DEP from workloads before disabling it."
  - governs: "Permanent purge of mailbox data encrypted under a DEP when leaving the service"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-DataEncryptionPolicy <Policy ID> -PermanentDataPurgeRequested -PermanentDataPurgeReason <Reason> -PermanentDataPurgeContact <ContactName>"
      docs: "https://learn.microsoft.com/purview/customer-key-manage"
    note: "Mailbox DEPs only. Microsoft completes the purge after a signed legal document; the data can't be recovered."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-16"
    note: "New concept page: what Customer Key encrypts under each data encryption policy type, how it is licensed, and the PowerShell and Azure controls that onboard, assign, roll back and purge it."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 114 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 114
  confirmed: 110
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "0613d42dcd863997bc171b19c24f6ab6"
---

## What it is

**Customer Key** is a Microsoft Purview feature that lets an organisation supply the root encryption keys Microsoft 365 uses to encrypt its data at rest in Microsoft's datacentres. It is an added layer: Microsoft 365 data is always encrypted at rest with BitLocker and Distributed Key Manager, and Customer Key sits on top at the application level.

### How it works

The organisation creates two keys, one in each of two Azure subscriptions, in Azure Key Vault or Managed HSM. It grants a Microsoft 365 app permission to wrap and unwrap with those keys, onboards the tenant, and then creates a **data encryption policy (DEP)**: the encryption hierarchy that uses the two keys together with an **availability key** that Microsoft 365 generates and protects. Assigning a DEP starts encryption. There are three kinds, all created and assigned in PowerShell:

| DEP type | What it encrypts | Assigned to |
|---|---|---|
| Multiple workloads | Teams chat, media and recordings in Teams storage, Microsoft 365 Copilot interactions, Exchange data not under a mailbox DEP, EDM data and sensitivity label configurations, Windows 365 Enterprise Cloud PCs | The tenant, one DEP at a time |
| Exchange mailbox | User, shared, group, public folder and MailUser mailboxes | Mailboxes, up to 50 active DEPs |
| SharePoint and OneDrive | SharePoint and OneDrive content, including Teams files | The tenant, or one per geo in a multi-geo tenant |

No administrator can reach the availability key; only Microsoft 365 service code uses it. It is there for recovery if both of your keys are lost, and for Exchange and multi-workload DEPs it also carries background work, such as eDiscovery and indexing, through short Key Vault outages. Encryption with Azure Rights Management is a different layer, explained on [Encryption](/concepts/encryption/).

**Power Platform customer-managed key is a separate mechanism.** Dataverse and Power Platform environments are encrypted with your key through a Power Platform enterprise policy, to which an administrator adds environments in the Power Platform admin center. Only [Managed Environments](/concepts/managed-environments/) can be added, trial and Teams environments cannot, and an environment removed from the policy is disabled while it returns to a Microsoft-managed key. See [the Dataverse briefing](/features/microsoft-dataverse-support-customer-managed-key-cmk-in-sovereign-clouds/).

## Why it matters

Customer Key puts a technical control over Microsoft 365 data in the organisation's hands: Microsoft describes it as a control you can use to terminate service or remove data so that no one, including Microsoft, can access or process it. The same control is the main risk. Whoever administers the two key vaults can make mail, chat and files unavailable: when a key is deleted or its permissions are removed, user requests fail with an error and do not fall back to the availability key.

Where no DEP is assigned, data stays under Microsoft-managed encryption; Exchange mailboxes are encrypted with Microsoft-managed keys by default. Customer Key also depends on licences staying in place, because Microsoft periodically validates them and reverts to default service encryption where they fall short.

## Cost and licensing

Customer Key is included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite (EDU, GOV and FLW), Microsoft 365 E5/A5/F5/G5 Information Protection and Governance, and Office 365 E5/A5/G5. Each user who benefits needs a licence, counted per workload:

- **Multiple workloads**: at least as many Customer Key licences as users assigned Exchange or Teams licences, whichever is greater.
- **Exchange**: each mailbox needs a persistent, eligible licence. Shared, public folder and group mailboxes need no separate licence when the tenant meets the requirement for user mailboxes.
- **SharePoint**: at least as many Customer Key licences as users assigned SharePoint licences.

The keys live in Azure, so the organisation also pays for Azure Key Vault or Managed HSM in two paid Azure subscriptions; Free, Trial, Sponsorship, MSDN and Legacy Support subscriptions are not eligible. Standard and Premium vaults cost the same per operation, and HSM-protected keys add a monthly cost per key; rates are on the Azure Key Vault pricing page.

## Risks and limits

- **Key vault set-up is irreversible.** Every vault needs soft delete and purge protection with a 90-day retention period, and these cannot be disabled once enabled.
- **Old key versions still matter.** Microsoft says not to delete or disable any key version that is or was associated with an Exchange, multi-workload or SharePoint DEP; SharePoint backups might rely on older keys.
- **Licence shortfalls undo the encryption.** If the tenant or a mailbox lacks eligible licences, encryption reverts to the default service encryption.
- **Coverage has gaps.** The multi-workload DEP does not cover SharePoint and OneDrive, Teams files and recordings saved there, Teams Live Events, Viva Engage or Planner. The SharePoint DEP covers file data in Azure Blob Storage, not list items or metadata in SQL. On-premises mailboxes and files are not protected.
- **Not everything is retroactive.** For EDM and Teams the multi-workload DEP encrypts new data from assignment; for Exchange it encrypts existing and new data.
- **Revoking keys does not stop background processing at once.** Mailbox moves, indexing, anti-virus, eDiscovery and DLP can fall back to the availability key regardless of error type until the availability key is deleted.
- **Exit routes differ by DEP.** Data purge is supported only for mailbox DEPs and is permanent. Rolling back multiple workloads or SharePoint and OneDrive needs a support request and your vaults and keys kept in place. Multi-workload and Exchange rollback are not supported in Gallatin, and SharePoint rollback is in preview and unavailable in GCC High, DoD and Microsoft 365 operated by 21Vianet.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the tenant is onboarded to Customer Key for multiple workloads or Exchange</strong><br><small>Tenant</small><br><small class="controls__note">M365CustomerKeyOnboarding module. Scenario is MDEP or EXO; Validate mode checks without changes. Not available for GCC High, DoD, 21Vianet or SharePoint and OneDrive.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CustomerKeyOnboardingRequest -Organization &lt;tenantID&gt; -Scenario &lt;Scenario&gt; -OnboardingMode Enable</code> <a href="https://learn.microsoft.com/purview/customer-key-set-up" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which multi-workload DEP encrypts the tenant's Teams, Copilot, Exchange and Windows 365 data</strong><br><small>Tenant</small><br><small class="controls__note">One DEP assigned at a time; create it with New-M365DataAtRestEncryptionPolicy. Compliance Administrator in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-M365DataAtRestEncryptionPolicyAssignment -DataEncryptionPolicy &lt;PolicyName or ID&gt;</code> <a href="https://learn.microsoft.com/purview/customer-key-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which DEP encrypts an Exchange mailbox</strong><br><small>User</small><br><small class="controls__note">Setting $null returns the mailbox to Microsoft-managed keys. Up to 50 active mailbox DEPs per tenant. Exchange admin permissions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;MailboxIdParameter&gt; -DataEncryptionPolicy &lt;PolicyName&gt;</code> <a href="https://learn.microsoft.com/purview/customer-key-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>The DEP that encrypts SharePoint and OneDrive content</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint PowerShell. One DEP per geo in multi-geo tenants.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Register-SPODataEncryptionPolicy -PrimaryKeyVaultName &lt;Name&gt; -PrimaryKeyName &lt;Name&gt; -PrimaryKeyVersion &lt;Version&gt; -SecondaryKeyVaultName &lt;Name&gt; -SecondaryKeyName &lt;Name&gt; -SecondaryKeyVersion &lt;Version&gt;</code> <a href="https://learn.microsoft.com/purview/customer-key-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Microsoft 365 app can wrap and unwrap with the keys in a key vault</strong><br><small class="controls__note">Assign Key Vault Crypto Service Encryption User to M365DataAtRestEncryption, Office 365 Exchange Online or Office 365 SharePoint Online, on each vault.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Key Vault › Access control (IAM) › Add › Add role assignment <a href="https://learn.microsoft.com/azure/key-vault/general/rbac-guide" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AzRoleAssignment -RoleDefinitionName &quot;Key Vault Crypto Service Encryption User&quot; -ApplicationId &lt;application-id&gt; -Scope &lt;scope&gt;</code> <a href="https://learn.microsoft.com/azure/key-vault/general/rbac-guide" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a multi-workload DEP is enabled</strong><br><small>Tenant</small><br><small class="controls__note">Unassign the DEP from workloads before disabling it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-M365DataAtRestEncryptionPolicy -Identity &lt;Policy&gt; -Enabled $false</code> <a href="https://learn.microsoft.com/purview/customer-key-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Permanent purge of mailbox data encrypted under a DEP when leaving the service</strong><br><small class="controls__note">Mailbox DEPs only. Microsoft completes the purge after a signed legal document; the data can't be recovered.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DataEncryptionPolicy &lt;Policy ID&gt; -PermanentDataPurgeRequested -PermanentDataPurgeReason &lt;Reason&gt; -PermanentDataPurgeContact &lt;ContactName&gt;</code> <a href="https://learn.microsoft.com/purview/customer-key-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Creating and viewing multi-workload DEPs needs Compliance Administrator permissions in Exchange Online PowerShell; mailbox DEPs need Exchange admin permissions. The onboarding account needs service principal registration permissions and the Reader role on each key vault. In Azure, Microsoft calls for both Key Vault Administrators, for daily key management, and Key Vault Contributors, for permission and role assignment; by design, Administrators cannot delete keys.

**Order.** Keys and vault permissions come first, then onboarding, then a DEP assignment; nothing is encrypted until a DEP is assigned; GCC High and DoD tenants request onboarding from Microsoft Support. Assign the Key Vault Crypto Service Encryption User role to M365DataAtRestEncryption (multiple workloads), Office 365 Exchange Online (Exchange) or Office 365 SharePoint Online (SharePoint and OneDrive); Managed HSM uses the Managed HSM Crypto Service Encryption User role. For Windows 365, existing Cloud PCs are encrypted from the Intune admin center 3 to 4 hours after the multi-workload DEP is assigned.

**Watching it.** Microsoft documents status checks in PowerShell: Get-M365DataAtRestEncryptionPolicyAssignment for the tenant's multi-workload DEP, Get-SPODataEncryptionPolicy for SharePoint (Unregistered, Registering, Registered, Rolling), and DataEncryptionPolicyID from Get-MailboxStatistics for a mailbox. A fallback to the availability key writes a unified audit log entry with record type CustomerKeyServiceEncryption and activity Fallback to availability key; automated background processing does not generate customer-visible logs. See [Audit](/concepts/auditing/).

## What to check

- Run Get-M365DataAtRestEncryptionPolicyAssignment to see which multi-workload DEP, if any, the tenant uses.
- Run Get-SPODataEncryptionPolicy and confirm the status is Registered.
- Compare Customer Key licence counts with the users assigned Exchange, Teams and SharePoint licences.
- Confirm soft delete and purge protection on every vault and the Key Vault Crypto Service Encryption User assignment for each Microsoft 365 app.
- Review who holds Key Vault Administrator and Key Vault Contributor in each of the two subscriptions.
- Check that no key version tied to a current or past DEP is set to expire, be disabled or be deleted.
- Search the audit log for CustomerKeyServiceEncryption events.

## Open questions

- Does Microsoft notify the tenant when periodic licence validation reverts a workload to default service encryption, and how long is the grace period, if any?
- How long does a multi-workload DEP take to finish encrypting existing Exchange data after assignment? Not yet documented.
- Which eDiscovery data, such as review sets and exports, falls under a Customer Key DEP today, and which DEP type governs it?

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: key-revocation sentence / behaviour: When a key is deleted or its permissions are removed, user requests fail without availability-key fallback. | Found: If unwrap fails with one Customer Key, the service tries the second. If both fail with system errors, it falls back to the availability key. Access denied errors don't trigger fallback for user actions. | Fix: Replace the sentence beginning 'Whoever administers' with: 'For Exchange and multi-workload DEPs, if both Customer Keys fail with access-denied errors, such as deleted keys or removed permissions, user requests fail without falling back to the availability key.' One failed key alone is insufficient because the service tries the other key. | Source: https://learn.microsoft.com/purview/customer-key-availability-key-understand
- [contradicted, blocker] Governance controls: Order / default: Nothing is encrypted until a DEP is assigned. | Found: Microsoft-managed keys provide default service encryption unless you decide to onboard using Customer Key. | Fix: Replace 'nothing is encrypted until a DEP is assigned' with 'Customer Key encryption begins after a DEP is assigned; data is already encrypted with Microsoft-managed keys before then'. This also resolves the conflict with the page's opening statement that data is always encrypted at rest. | Source: https://learn.microsoft.com/purview/microsoft-365-service-encryption
- [contradicted, blocker] Governance controls: Order, Windows 365 sentence / behaviour: Existing Windows 365 Cloud PCs are encrypted from the Intune admin center 3 to 4 hours after multi-workload DEP assignment. | Found: After assigning the policy, allow 3–4 hours for the Intune admin center to reflect the update. After the update, follow the steps in the admin center to encrypt existing Cloud PCs. | Fix: Replace the sentence with: 'For Windows 365, allow 3 to 4 hours after assigning the multi-workload DEP for the Intune admin center to reflect the update; then follow the admin center steps to encrypt existing Cloud PCs.' The documented interval is for the configuration update, not completed encryption. | Source: https://learn.microsoft.com/purview/customer-key-manage
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[4].ui / admin-path: Azure portal > Key Vault > Access control (IAM) > Add > Add role assignment reaches key-vault role assignment. | Found: Go to Key Vault > Access control (IAM) tab 2. Select **Add** > **Add role assignment** to open the Add role assignment page. | Fix: The path reaches the right wizard but stops before the role and application choices. Extend it to 'Key Vault > vault > Access control (IAM) > Role assignments > Add > Add role assignment > Role > Job function roles > Key Vault Crypto Service Encryption User > Members > User, group, or service principal > Select members > app', as documented by https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal together with the existing Customer Key setup reference. | Source: https://learn.microsoft.com/azure/key-vault/general/rbac-guide
- [supported, minor] What it is: opening paragraph / behaviour: Microsoft 365 data is always encrypted at rest with BitLocker and Distributed Key Manager. | Found: Your Microsoft 365 data is always encrypted at rest using BitLocker and Distributed Key Manager (DKM). | Fix: Carry the same page's Windows 365 qualification into this cross-workload explanation: 'Microsoft 365 provides baseline encryption through BitLocker and Distributed Key Manager; Windows 365 Cloud PC disks use Azure Storage server-side encryption instead. Customer Key adds application-level protection.' | Source: https://learn.microsoft.com/purview/customer-key-overview
- [supported, minor] What it is: Azure Rights Management comparison; sources / behaviour: Azure Rights Management encryption is a separate encryption layer from Microsoft 365 encryption at rest. | Found: These encryption technologies are complementary and using them requires enabling and configuring them independently. | Fix: Add the Microsoft pages used for otherwise uncited supporting facts and the completed role-assignment path to sources: https://learn.microsoft.com/purview/azure-rights-management-learn-about, https://learn.microsoft.com/azure/security/fundamentals/key-management, and https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal. | Source: https://learn.microsoft.com/purview/azure-rights-management-learn-about#frequently-asked-questions
- [supported, minor] Risks and limits: Old key versions; What to check / behaviour: Microsoft says not to delete or disable any key version that is or was associated with an Exchange, multi-workload or SharePoint DEP. | Found: **Do not delete or disable any keys**, including older versions, that are or were associated with **Exchange**, **Multi-workload**, or **SharePoint** encryption policies. | Fix: Retain the general caution but add: 'The same rotation page's replacement procedure separately says to keep old keys accessible until replacement completes, wait 24 hours before disabling old keys, and another 24-48 hours before purging; its instructions therefore need to be read in the context of the specific operation.' The checked page is https://learn.microsoft.com/purview/customer-key-availability-key-roll. | Source: https://learn.microsoft.com/purview/customer-key-availability-key-roll
- [supported, minor] Governance controls: Roles / role: The Customer Key setup guide calls for Key Vault Contributors for permission and role assignment. | Found: **Key Vault Contributors** (for permission and role assignment). | Fix: Report the documentation disagreement rather than presenting Contributor as sufficient: 'The Customer Key setup guide calls for Key Vault Contributors for permission and role assignment, but the Azure RBAC guide requires Microsoft.Authorization/roleAssignments/write and delete, for example through Key Vault Data Access Administrator, User Access Administrator or Owner.' Cite the already-listed https://learn.microsoft.com/azure/key-vault/general/rbac-guide. | Source: https://learn.microsoft.com/purview/customer-key-set-up
- [supported, minor] Governance controls: Roles / role: By design, Key Vault Administrators cannot delete keys. | Found: By design, Administrators can't delete keys to prevent data loss. | Fix: Report the documentation disagreement: 'The Customer Key setup guide says Administrators cannot delete keys, but the Azure RBAC guide describes Key Vault Administrator as able to perform all data-plane operations on the vault and its keys; it cannot manage vault resources or role assignments.' Both https://learn.microsoft.com/purview/customer-key-set-up and https://learn.microsoft.com/azure/key-vault/general/rbac-guide are already cited. | Source: https://learn.microsoft.com/purview/customer-key-set-up
- [contradicted, minor] What to check: licence counts, vault protection, administrator roles, key versions and audit events / consistency: Every control that What to check asks readers to review has a corresponding controls-table row. | Found: Checklist: 'Compare Customer Key licence counts'; 'Confirm soft delete and purge protection'; 'Review who holds Key Vault Administrator and Key Vault Contributor'; 'Check that no key version ...'; 'Search the audit log'. The table covers onboarding, DEP assignment, app access, disabling and purge. | Fix: The checklist steps for licence counts, soft delete/purge protection, administrator-role holders, key-version lifecycle and audit searching have no corresponding control rows. Remove those checklist steps, retaining the already-sourced explanatory prose; do not add control rows as part of this correction. In the combined vault-check bullet, retain only the application role-assignment check, which does have a row.
-->
