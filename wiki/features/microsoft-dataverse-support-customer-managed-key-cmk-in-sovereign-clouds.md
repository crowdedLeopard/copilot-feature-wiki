---
title: "Microsoft Dataverse: customer-managed encryption keys for environments in GCC and DoD"
slug: "microsoft-dataverse-support-customer-managed-key-cmk-in-sovereign-clouds"
roadmapId: 580463
topic: "power-platform"
products: ["Microsoft Dataverse"]
summary: "Microsoft plans to let GCC and DoD admins encrypt Dataverse and Power Platform environment data with their own Azure Key Vault key. Nothing is encrypted with it until an admin adds an environment to an enterprise policy."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["GCC","DoD"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The CMK page says the policy is only enforced on Managed Environments, and users in those environments need one of a listed set of Microsoft 365 or Office 365 A5/E5/G5 or Compliance subscriptions. Key Vault needs a paid Azure subscription."
audiences: ["power-platform-admin","security","compliance","finops"]
tags: ["dataverse","customer-key","encryption","managed-environments","power-platform-admin-center","azure-key-vault","gcc","dod"]
sources:
  - title: "Manage your customer-managed encryption key"
    url: "https://learn.microsoft.com/power-platform/admin/customer-managed-key"
    kind: "learn"
  - title: "Enable managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-enable"
    kind: "learn"
  - title: "Microsoft.PowerPlatform.EnterprisePolicies Module"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerplatform.enterprisepolicies/"
    kind: "learn"
  - title: "Microsoft Power Platform API reference"
    url: "https://learn.microsoft.com/rest/api/power-platform/"
    kind: "learn"
  - title: "Assign Azure roles using the Azure portal"
    url: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal"
    kind: "learn"
  - title: "Reliability in Azure Key Vault"
    url: "https://learn.microsoft.com/azure/reliability/reliability-key-vault"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 580463"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580463"
    kind: "roadmap"
  - title: "Whether an environment is a Managed Environment, which CMK requires (Power Platform CLI)"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/admin"
    kind: "learn"
  - title: "Whether the enterprise policy can use the key in the key vault (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment"
    kind: "learn"
  - title: "Whether deleted keys and vaults are protected from purge (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/az.keyvault/update-azkeyvault"
    kind: "learn"
videos: []
related: ["managed-environments","microsoft-purview-ediscovery-cmk-customer-managed-key-for-ediscovery-direct-us-government"]
controls:
  - governs: "Which environments are encrypted with the customer-managed key"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and Privacy > Customer-managed encryption key > policy > Edit policy > Add environments"
      docs: "https://learn.microsoft.com/power-platform/admin/customer-managed-key"
    api: null
    note: "Needs the Power Platform or Dynamics 365 Service administrator role and Reader on the enterprise policy. Documented for commercial and GCC High; adding or removing disables the environment for a time."
  - governs: "Whether an environment is a Managed Environment, which CMK requires"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Enable Managed Environments"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-enable"
    api:
      kind: "pac-cli"
      call: "pac admin set-governance-config --environment <environment> --protection-level Standard"
      docs: "https://learn.microsoft.com/power-platform/developer/cli/reference/admin"
    note: "Needs the Power Platform Administrator or Dynamics 365 Administrator role."
  - governs: "Whether the enterprise policy can use the key in the key vault"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Key vaults > key vault > Access control (IAM) > + Add > Add role assignment > Key Vault Crypto Service Encryption User"
      docs: "https://learn.microsoft.com/power-platform/admin/customer-managed-key"
    api:
      kind: "powershell"
      call: "New-AzRoleAssignment -ObjectId <String> -RoleDefinitionName \"Key Vault Crypto Service Encryption User\" -Scope <String>"
      docs: "https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment"
    note: "Assigned to the enterprise policy's managed identity, for vaults using Azure role-based access control. Revoking it disables the environments that use the key."
  - governs: "Which Power Platform administrators can add environments to the enterprise policy"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Search > enterprise policy > Access control (IAM) > Role assignments > Add > Add role assignment > Role > Job function roles > Reader > Members > User, group, or service principal > Select members"
      docs: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal"
    api:
      kind: "powershell"
      call: "New-AzRoleAssignment -ObjectId <String> -RoleDefinitionName Reader -Scope <String>"
      docs: "https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment"
    note: "The role is Reader, scoped to the enterprise policy's resource ID, granted by the key vault administrator."
  - governs: "Whether deleted keys and vaults are protected from purge"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Key Vault > key vault > Settings > Properties > Purge protection > Enable purge protection (enforce a mandatory retention period for deleted vaults and vault objects)"
      docs: "https://learn.microsoft.com/power-platform/admin/customer-managed-key"
    api:
      kind: "powershell"
      call: "Update-AzKeyVault -ResourceGroupName <String> -VaultName <String> -EnablePurgeProtection"
      docs: "https://learn.microsoft.com/powershell/module/az.keyvault/update-azkeyvault"
    note: "The CMK page says an environment can't be encrypted with your own key unless soft-delete and purge protection are enabled."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:09:07"
changes:
  - date: "2026-12-16"
    note: "New briefing: planned customer-managed key support for Dataverse in GCC and DoD, with the documented commercial and GCC High setup and its controls."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected the restore and copy rules, the Azure portal path for granting Reader on the enterprise policy, and the cost rating (now variable, for Azure Key Vault consumption); removed checklist steps with no matching control."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 92 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 88 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 98 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 98
  confirmed: 96
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "111de1a89258684735253df0598c655d"
---

## What's changing

Microsoft plans to bring customer-managed key (CMK) encryption for Microsoft Dataverse and Power Platform environments to the US Government GCC and DoD clouds. The roadmap item states that admins in these clouds will be able to encrypt environment data with their own key, stored in Azure Key Vault, and keep control of key lifecycle operations, including rotation and revocation.

Microsoft Learn already documents CMK for the commercial cloud and for GCC High, and its page ([Manage your customer-managed encryption key](https://learn.microsoft.com/power-platform/admin/customer-managed-key)) does not list GCC or DoD at the time of writing (December 2026). There, all customer data is encrypted at rest with Microsoft-managed keys by default. A key vault administrator creates an RSA key and a Power Platform enterprise policy that references it, grants the policy's managed identity access to the key, and a Power Platform administrator then adds environments to the policy. Removing an environment from the policy reverts it to the Microsoft-managed key. Rotation is done by creating a new key version, which the page says has no downtime and can take 24 hours to apply. How the GCC and DoD release will differ from this documented model is not yet documented.

The item is **In development**, with Preview targeted for January CY2027 and General Availability for June CY2027. The roadmap lists GCC and DoD as the clouds and Web as the platform.

## Why it matters

For government tenants that must hold their own encryption keys, this would remove the need to keep regulated Dataverse workloads out of GCC and DoD environments or out of Power Platform altogether. It also moves an outage risk to the customer: the documented model disables any environment whose key becomes inaccessible, and locked environments can't be accessed by anyone, including Microsoft support.

If nobody acts, no source says existing behaviour changes: environments keep Microsoft-managed keys. The decision is whether to adopt it, and the work sits with two teams, the Azure Key Vault owners and the Power Platform administrators, who have to plan separation of duties, licensing and a downtime window together.

## Risk assessment

**Data exposure**
- Not every service is covered. The CMK page lists exclusions that stay on Microsoft-managed keys, including connector connection settings, Power Platform environment settings and Power Apps display names, descriptions and connection metadata. Which services the GCC and DoD release will cover is not yet published; the GCC High list on the same page is shorter than the commercial list.

**Security & identity**
- A key vault administrator who can also reach the Power Platform admin center could add environments to a policy and then revoke key access, locking every environment on it. Microsoft's page names this risk and recommends separating the two roles and keeping **Soft Delete** and **Purge protection** enabled on the vault.
- Only Power Platform or Dynamics 365 administrators granted the **Reader** role on the enterprise policy can add an environment to it; others get an error.

**Autonomy & actions**
- No change: the feature performs no actions on its own. Rotation by new key version is applied automatically by the service once an administrator creates the version.

**Change & support**
- Adding or removing an environment disables it for a period that depends on database size; encryption can take up to four days to complete. An expired key, a deleted key or revoked permissions disable every environment that uses it.
- A backup can be restored to the environment it came from or to another environment encrypted with the same customer-managed key; a copy destination must be another environment encrypted with the same customer-managed key. Resetting a sandbox deletes its encrypted data, including backups.

## Cost and licensing

**Licence.** The [CMK page](https://learn.microsoft.com/power-platform/admin/customer-managed-key) says the customer-managed key policy is only enforced on environments activated as Managed Environments, which are included as an entitlement in standalone Power Apps, Power Automate, Microsoft Copilot Studio, Power Pages and Dynamics 365 licences that give premium usage rights. Users in environments where the policy is enforced also need one of these subscriptions: Microsoft 365 or Office 365 A5/E5/G5; Microsoft 365 A5/E5/F5/G5 Compliance; Microsoft 365 F5 Security & Compliance; Microsoft 365 A5/E5/F5/G5 Information Protection and Governance; or Microsoft 365 A5/E5/F5/G5 Insider Risk Management.

**Azure.** The page requires a paid Azure subscription (pay-as-you-go or equivalent) that includes Azure Key Vault or Azure Key Vault Managed HSM. Key Vault charges fall on that Azure subscription; the CMK page publishes no rate. Azure Key Vault pricing is based on the SKU, either Standard or Premium, and the number of operations performed ([Reliability in Azure Key Vault](https://learn.microsoft.com/azure/reliability/reliability-key-vault)).

**Indirect costs.** Admin time across two teams, a test run on a copy of each environment to estimate downtime, and planned downtime windows.

**Not yet published.** Whether licensing for the GCC and DoD release differs from the documented requirement.

## Scope

- **Clouds:** GCC and DoD, as the roadmap lists them. Learn currently documents CMK for the commercial cloud and GCC High.
- **Environments:** only Managed Environments can be added to an enterprise policy; Trial and Teams environment types can't be. Only environments in the same region as the enterprise policy appear in the **Add environments** list.
- **Roles:** the key vault administrator needs Contributor permission to the subscription and permission to create a key vault, key and resource group. The Power Platform administrator needs the Power Platform or Dynamics 365 Service administrator Microsoft Entra role and the Reader role on the enterprise policy.
- **Keys:** RSA keys of 2048 or 3072 bits, or RSA-HSM keys from Azure Key Vault Managed HSM; the vault must have soft-delete and purge protection enabled.
- **Platform:** Web.

## Governance guidance

### Before rollout
- Confirm, once Learn lists GCC or DoD, which services the sovereign-cloud release encrypts and which enterprise policy location applies to your environments.
- Assign the key vault and Power Platform administrator duties to different people, as Microsoft's page recommends, so no one person can both attach environments and revoke the key.
- Enable purge protection on the key vault that will hold the key, which the CMK page requires before an environment can be encrypted.
- Check that users in each candidate environment hold one of the subscriptions the CMK page lists, and that each environment is a Managed Environment.
- Copy each target environment to a test environment and add the copy to the policy to measure downtime.

### At rollout
- Grant the enterprise policy's managed identity the **Key Vault Crypto Service Encryption User** role on the key vault.
- Grant the **Reader** role on the enterprise policy only to the Power Platform administrators who will attach environments.
- Add environments to the policy in an agreed downtime window.

### After rollout
- Keep the old key and vault access for 30 days after removing an environment from a policy, so database restoration still works.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which environments are encrypted with the customer-managed key</strong><br><small>Environment</small><br><small class="controls__note">Needs the Power Platform or Dynamics 365 Service administrator role and Reader on the enterprise policy. Documented for commercial and GCC High; adding or removing disables the environment for a time.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and Privacy › Customer-managed encryption key › policy › Edit policy › Add environments <a href="https://learn.microsoft.com/power-platform/admin/customer-managed-key" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an environment is a Managed Environment, which CMK requires</strong><br><small>Environment</small><br><small class="controls__note">Needs the Power Platform Administrator or Dynamics 365 Administrator role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Enable Managed Environments <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform CLI</strong><br><code>pac admin set-governance-config --environment &lt;environment&gt; --protection-level Standard</code> <a href="https://learn.microsoft.com/power-platform/developer/cli/reference/admin" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the enterprise policy can use the key in the key vault</strong><br><small class="controls__note">Assigned to the enterprise policy's managed identity, for vaults using Azure role-based access control. Revoking it disables the environments that use the key.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Key vaults › key vault › Access control (IAM) › + Add › Add role assignment › Key Vault Crypto Service Encryption User <a href="https://learn.microsoft.com/power-platform/admin/customer-managed-key" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AzRoleAssignment -ObjectId &lt;String&gt; -RoleDefinitionName &quot;Key Vault Crypto Service Encryption User&quot; -Scope &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Power Platform administrators can add environments to the enterprise policy</strong><br><small class="controls__note">The role is Reader, scoped to the enterprise policy's resource ID, granted by the key vault administrator.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Search › enterprise policy › Access control (IAM) › Role assignments › Add › Add role assignment › Role › Job function roles › Reader › Members › User, group, or service principal › Select members <a href="https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AzRoleAssignment -ObjectId &lt;String&gt; -RoleDefinitionName Reader -Scope &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether deleted keys and vaults are protected from purge</strong><br><small class="controls__note">The CMK page says an environment can't be encrypted with your own key unless soft-delete and purge protection are enabled.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Key Vault › key vault › Settings › Properties › Purge protection › Enable purge protection (enforce a mandatory retention period for deleted vaults and vault objects) <a href="https://learn.microsoft.com/power-platform/admin/customer-managed-key" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-AzKeyVault -ResourceGroupName &lt;String&gt; -VaultName &lt;String&gt; -EnablePurgeProtection</code> <a href="https://learn.microsoft.com/powershell/module/az.keyvault/update-azkeyvault" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The environment-to-policy link is set in the Power Platform admin center; the key, its access and the vault's purge protection are set in Azure, by a different administrator. Revoking the enterprise policy's access to the key (the third row) disables every environment that uses the key. The enterprise policy itself is created by deploying the JSON template on the CMK page through **Deploy a custom template** in Azure. The Microsoft.PowerPlatform.EnterprisePolicies PowerShell module lists cmdlets for identity and subnet injection policies but none for encryption policies at the time of writing (December 2026). All paths are documented for the commercial cloud and GCC High; Microsoft has not yet documented the GCC and DoD experience.

## Open questions

- Which apps and services will the GCC and DoD release encrypt: the full commercial list, or a shorter list like GCC High's? Watch the CMK page on Microsoft Learn.
- Which enterprise policy location value applies to GCC and DoD environments? The documented list of locations names no government region.
- Will the licensing requirement for GCC and DoD users be the same subscription list, including the G5 plans? Watch the CMK page and Message center.
- Will the Preview in January CY2027 support existing production environments, or only new or test environments?

<!-- rationale
risk: Low. This is a new control: data stays on Microsoft-managed keys until an admin adds an environment to an enterprise policy. Once used, a revoked or expired key disables the environment, so adoption needs planning.
cost: Variable. Adoption requires the documented user subscriptions and Azure Key Vault consumption, whose price depends on SKU and operations.
impact: Low. Only Power Platform and Azure Key Vault admins in GCC and DoD notice until they adopt it; users then see downtime while an environment is encrypted or reverted.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature performs no actions on its own. | Found: Searched: Power Platform customer managed key removing environment downtime database size autonomous actions. Read the full CMK page and returned CMK passages; they document admin setup and automatic key-version application, but not this blanket absence of autonomous actions. | Fix: Remove 'No change: the feature performs no actions on its own.' Retain the following sentence about automatic application of a new key version.
- [unsupported, major] Risk assessment: Change & support / behaviour: Downtime when removing an environment depends on database size. | Found: Searched: Power Platform customer managed key removing environment downtime database size autonomous actions. Read the full CMK page and removal search passages; database-size-dependent downtime is stated for adding an environment, not for removal. | Fix: Replace the first sentence with 'Adding or removing an environment causes downtime. For adding an environment, Microsoft says downtime depends on database size; encryption can take up to four days to complete.' Source: https://learn.microsoft.com/power-platform/admin/customer-managed-key.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence; Governance guidance: Before rollout / licensing: Microsoft 365 A5/E5/F5/G5 Information Protection and Governance is one of the CMK page's qualifying subscriptions. | Found: Microsoft 365 A5/E5/F5/G5 Information Protection and Governance | Fix: After the subscription list add 'Microsoft's Power Platform licensing FAQ lists only E5/F5/G5 for Information Protection and Governance, omitting A5.' Cite https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq#power-platform-security-and-governance-licensing-requirements. | Source: https://learn.microsoft.com/power-platform/admin/customer-managed-key
- [supported, minor] Cost and licensing: Licence; Governance guidance: Before rollout / licensing: Microsoft 365 A5/E5/F5/G5 Insider Risk Management is one of the CMK page's qualifying subscriptions. | Found: Microsoft 365 A5/E5/F5/G5 Insider Risk Management | Fix: After the subscription list add 'Microsoft's Power Platform licensing FAQ omits Insider Risk Management from its CMK subscription list.' Cite https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq#power-platform-security-and-governance-licensing-requirements. | Source: https://learn.microsoft.com/power-platform/admin/customer-managed-key
- [supported, minor] Cost and licensing: Azure / cost: Key Vault resource charges fall on the Azure subscription. | Found: select your subscription from the Subscriptions page in the Azure portal. ... Costs shown in cost analysis should match precisely to the usage charges cost for the individual resource charged on your invoice. | Fix: Add https://learn.microsoft.com/azure/cost-management-billing/understand/review-individual-bill to sources for the statement that Azure resource charges appear through the subscription. | Source: https://learn.microsoft.com/azure/cost-management-billing/understand/review-individual-bill
- [supported, minor] Scope: Keys / behaviour: The CMK setup page documents RSA keys of 2048 or 3072 bits. | Found: Key type: RSA RSA key size: 2048 or 3072 | Fix: Add 'The CMK setup page specifies RSA keys of 2048 or 3072 bits; Microsoft's About data encryption page instead lists 2048-bit or 4096-bit RSA keys.' Cite https://learn.microsoft.com/power-platform/admin/about-encryption, whose search excerpt gives the different sizes. | Source: https://learn.microsoft.com/power-platform/admin/customer-managed-key
- [supported, minor] Scope: Keys / availability: An RSA-HSM key from Azure Key Vault Managed HSM can encrypt environment data. | Found: You can use an encryption key created from the Azure Key Vault Managed HSM to encrypt your environment data. ... Create RSA-HSM keys | Fix: Add 'Microsoft's Access controls for Dataverse and Power Platform page separately labels Azure Key Vault Managed HSM support for Dataverse as preview.' Cite https://learn.microsoft.com/azure/azure-sovereign-clouds/public/access-controls-dataverse-power-platform#encryption-and-key-management. | Source: https://learn.microsoft.com/power-platform/admin/customer-managed-key
- [supported, minor] controls[1].ui; Governance controls: second row / admin-path: Managed Environments are enabled in Power Platform admin center through Manage > Environments > environment > Enable Managed Environments. | Found: select Manage ... select Environments. Select the ellipsis next to an environment, and then in the menu, select Enable Managed Environments. | Fix: Make the ellipsis step explicit: 'Manage > Environments > environment (ellipsis menu) > Enable Managed Environments'. The CMK page also documents the printed environment-selection route; this is not an invalid path. | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-enable
- [supported, minor] controls[2].ui; Governance controls: third row / admin-path: Key access is granted through Azure portal > Key vaults > key vault > Access control (IAM) > + Add > Add role assignment > Key Vault Crypto Service Encryption User. | Found: go to Key vaults ... Select the Access control (IAM) tab, and then select + Add. ... Select Add role assignment ... Search Key Vault Crypto Service Encryption User and select it. ... Select + Select members. | Fix: Complete controls[2].ui.path as 'Key vaults > key vault > Access control (IAM) > + Add > Add role assignment > Key Vault Crypto Service Encryption User > + Select members > enterprise policy'. The printed path reaches the correct role but stops before choosing its recipient. | Source: https://learn.microsoft.com/power-platform/admin/customer-managed-key
-->
