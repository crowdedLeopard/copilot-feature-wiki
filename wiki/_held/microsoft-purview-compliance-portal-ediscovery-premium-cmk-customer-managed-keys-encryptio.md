---
title: "Microsoft Purview eDiscovery (Premium): customer-managed keys for review set data at rest"
slug: "microsoft-purview-compliance-portal-ediscovery-premium-cmk-customer-managed-keys-encryptio"
roadmapId: 117569
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans to let organisations encrypt eDiscovery (Premium) review set data with their own keys. Roadmap preview is now July CY2027. Compliance and security admins decide whether to adopt it; Microsoft has not stated any change on arrival."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2027"
previewDate: "July CY2027"
risk: "low"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Purview service description lists Customer Key as included in Microsoft 365 E5/A5/G5 and Office 365 E5/A5/G5 plans, among others, with a licence needed for each user who benefits. A licence statement specific to review sets is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["ediscovery","customer-key","encryption","data-governance"]
sources:
  - title: "Microsoft 365 Roadmap: item 117569"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=117569"
    kind: "roadmap"
  - title: "Add search results to a review set in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-add-to-review-set"
    kind: "learn"
  - title: "Export search results in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-export"
    kind: "learn"
  - title: "Set up Customer Key"
    url: "https://learn.microsoft.com/purview/customer-key-set-up"
    kind: "learn"
  - title: "Manage Customer Key encryption policies"
    url: "https://learn.microsoft.com/purview/customer-key-manage"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Assign permissions in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-permissions"
    kind: "learn"
  - title: "Key management in Azure"
    url: "https://learn.microsoft.com/azure/security/fundamentals/key-management"
    kind: "learn"
videos: []
related: ["microsoft-purview-ediscovery-cmk-customer-managed-key-for-ediscovery-direct-export","ediscovery"]
controls:
  - governs: "Whether the tenant is onboarded to Customer Key, which the review set page says applies to review set content"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "New-CustomerKeyOnboardingRequest -Organization <tenantID> -Scenario <Scenario> -OnboardingMode Enable"
      docs: "https://learn.microsoft.com/purview/customer-key-set-up"
    note: "Scenario takes MDEP (Multiple Workloads) or EXO (Exchange); which applies to review sets is not stated. Needs Exchange admin permissions."
  - governs: "Which multi-workload data encryption policy encrypts the tenant's data"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-M365DataAtRestEncryptionPolicyAssignment -DataEncryptionPolicy <PolicyName or ID>"
      docs: "https://learn.microsoft.com/purview/customer-key-manage"
    note: "CMK for direct exports needs a DEP in PolicyAssigned state; whether this DEP covers review sets is not stated."
  - governs: "Who can open eDiscovery cases and their review sets (eDiscovery Manager role group)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember \"eDiscoveryManager\" -Member <name of security group>"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    note: "Security & Compliance PowerShell. Governs access to cases, not encryption."
  - governs: "Review-set-specific switch for customer-managed key encryption"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented at the time of writing (December 2026); the roadmap feature is in development."
confidence: "medium"
created: "2026-11-24"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-11-24"
    note: "First briefing for this item: roadmap plan for customer-managed keys on review sets, with the Learn statement that Customer Key already applies to review set content."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: cost rating set to variable for Azure key-management charges; Key Vault roles qualified to Azure Key Vault; status-check bullet replaced; Key Vault role-review step removed; review set coverage disagreement with the direct-export page noted."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: default state set to Not stated, and the licence-count step now follows Learn's wording (Customer Key licences against Exchange or Teams licensed users, whichever is greater)."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-03"
    note: "Roadmap targets moved: preview now July CY2027 (was December CY2026), general availability August CY2027 (was February CY2027); added the multi-workload DEP assignment and eDiscovery Manager role group controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-03"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 67
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "a352cea1a79feeeaef565a220be405ae"
---

## What's changing

Microsoft plans to add customer-managed key (CMK) support for data at rest in eDiscovery (Premium) review sets. The roadmap item describes it as an option that lets an organisation manage its own encryption keys for review set data, in addition to the Microsoft-managed encryption already in place.

The roadmap item is the only source that describes this planned feature. Microsoft Learn already has one related statement: the page on adding search results to a review set says that if a tenant is configured with Customer Key, review set content at rest is encrypted with the customer-managed key. The same page says review set content sits in Microsoft-managed Azure Storage provisioned per case, in the region matching the case's geo. However, Microsoft's page on exporting search results, describing CMK for direct exports (preview), says: "Data at rest in an eDiscovery review set isn't included at this time." These Microsoft pages disagree, and the roadmap still lists the feature as in development, so confirm with Microsoft whether review sets are covered today and whether the roadmap item is the same capability.

The roadmap item lists status In development, a preview target of July CY2027 and a general availability target of August CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the web. These are targets, not commitments, and both have moved later since this page was first written. The item has no more-info link and no Message center post was supplied for it.

## Why it matters

Review sets hold copies of mailbox, SharePoint and Teams content gathered for legal and investigation work. For organisations that control their own keys through Customer Key, this item is about whether those copies are encrypted under their keys, and the two Learn pages above give different answers today.

Microsoft has not stated what happens in a tenant when the feature arrives. The roadmap describes the existing Microsoft-managed encryption as staying in place, so the practical decision is whether your compliance team wants review set data under your keys, and whether your Customer Key set-up is ready for that.

## Risk assessment

**Data exposure**
- Review set content is copied from the live services into Azure Storage that Learn describes as Microsoft-owned and Microsoft-managed, provisioned per case, with no customer-accessible storage URL. A customer-managed key adds a layer of encryption to that copy; it does not change who can open a case, which the eDiscovery role groups decide.

**Security & identity**
- Customer Key works with keys you hold in Azure Key Vault or Managed HSM. For Azure Key Vault configurations, its set-up page requires Key Vault Administrators and Key Vault Contributors roles. Treat holders of those roles as part of the eDiscovery security boundary once review sets depend on your keys.

**Autonomy & actions**
- No autonomous behaviour is described. The feature concerns encryption of stored review set data.

**Change & support**
- Microsoft has not said whether review set content already in a case is re-encrypted, or what happens to Add to review set jobs if a key becomes unavailable. Confirm both with Microsoft before relying on your own keys for active cases.
- The Customer Key set-up page warns that mistakes with these keys can lead to service interruptions or permanent data loss, and its set-up runs through PowerShell and two paid Azure subscriptions, so expect the work to fall to the team that already runs Customer Key, not to eDiscovery managers.

## Cost and licensing

Microsoft's Purview service description lists Customer Key as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance and Office 365 E5/A5/G5. It states that each user who benefits from Customer Key requires a licence and that requirements vary by workload. For Customer Key for Multiple Workloads, a tenant that does not have enough eligible licences reverts to default service encryption. Which workload category a review set falls under is not yet published.

The Customer Key set-up page lists two paid Azure subscriptions as a prerequisite (Free, Trial, Sponsorship, MSDN and Legacy Support are not eligible). Microsoft's Azure key management page says Key Vault standard and premium tiers bill on a transactional basis, with an extra monthly per-key charge for premium hardware-backed keys, and that Managed HSM bills at a fixed hourly rate. These charges appear on your Azure subscriptions.

eDiscovery (Premium) has its own entitlement: Learn's eDiscovery permissions page says that to analyse a user's data when premium eDiscovery features are enabled, the user must be assigned an Office 365 E5 or Microsoft 365 E5 licence, or an E1/E3 licence plus a Microsoft Purview Suite or Microsoft 365 eDiscovery and Audit add-on. A price or licence statement specific to customer-managed keys on review sets is not yet published.

## Scope

The roadmap item lists the Worldwide (Standard Multi-Tenant) cloud, the web platform and Microsoft Purview as the product. It lists General Availability and Preview as release phases, with a preview target of July CY2027 and a general availability target of August CY2027. No US Government cloud is listed on the item.

Learn's review set page ties customer-managed key encryption to tenants configured with Customer Key, and says review set storage is provisioned per case, not per review set. Customer Key set-up requires Exchange admin permissions and two paid Azure subscriptions. CMK for direct exports requires a multi-workload data encryption policy (DEP) in PolicyAssigned state; which Customer Key policy type, if any, covers review sets is not stated.

## Governance guidance

### Before rollout
- Confirm with your Customer Key service owner whether the tenant already uses Customer Key and who owns the Azure Key Vault or Managed HSM resources behind it.
- Check whether a multi-workload DEP is assigned in the tenant, using the DEP assignment cmdlet in the controls table.
- Confirm that, for Customer Key for Multiple Workloads, the tenant has at least as many Customer Key licences as users assigned Exchange or Teams licences, whichever is greater; Learn says insufficient eligible licences cause encryption to revert to default service encryption.
- Ask your Microsoft contact which data encryption policy type covers review sets before you commit to a key design.

### At rollout
- Watch the roadmap item and Message center for the status to move from In development; the preview is targeted for July CY2027.
- Review who holds eDiscovery Manager and eDiscovery Administrator membership, since key encryption does not change who can open review set content.
- Run a small test search through Add to review set in a non-critical case and track it on the Process manager page, to see that processing completes under your key set-up.

### After rollout
- Re-check the Learn review set, export and Customer Key pages for changes to how review sets are covered.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the tenant is onboarded to Customer Key, which the review set page says applies to review set content</strong><br><small>Tenant</small><br><small class="controls__note">Scenario takes MDEP (Multiple Workloads) or EXO (Exchange); which applies to review sets is not stated. Needs Exchange admin permissions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CustomerKeyOnboardingRequest -Organization &lt;tenantID&gt; -Scenario &lt;Scenario&gt; -OnboardingMode Enable</code> <a href="https://learn.microsoft.com/purview/customer-key-set-up" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which multi-workload data encryption policy encrypts the tenant's data</strong><br><small>Tenant</small><br><small class="controls__note">CMK for direct exports needs a DEP in PolicyAssigned state; whether this DEP covers review sets is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-M365DataAtRestEncryptionPolicyAssignment -DataEncryptionPolicy &lt;PolicyName or ID&gt;</code> <a href="https://learn.microsoft.com/purview/customer-key-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can open eDiscovery cases and their review sets (eDiscovery Manager role group)</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Governs access to cases, not encryption.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember &quot;eDiscoveryManager&quot; -Member &lt;name of security group&gt;</code> <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Review-set-specific switch for customer-managed key encryption</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented at the time of writing (December 2026); the roadmap feature is in development.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no review-set-specific switch for customer-managed keys at the time of writing (December 2026). The Customer Key rows above are tenant-level settings that the review set page refers to; they were not created for this roadmap item. The Customer Key set-up page says all Customer Key operations run through Exchange Online PowerShell and requires Exchange admin permissions; the account running onboarding also needs service principal registration permissions and the Reader role on each Azure Key Vault used. The manage page uses Compliance Administrator permissions to create multi-workload DEPs. The onboarding service is documented for the Multiple Workloads (MDEP) and Exchange (EXO) scenarios; which applies to review sets is not stated. Encryption keys do not decide access: the eDiscovery role groups do.

## Open questions

- Which Customer Key data encryption policy type, if any, covers eDiscovery review set data? Watch the Customer Key overview and set-up pages.
- Does Customer Key already apply to review set content, as the review set page says, or not yet, as the direct export section of the export page says? Watch both Learn pages and the roadmap item.
- What happens to existing review set content and in-flight Add to review set jobs when a key is assigned, rotated or revoked?
- Will review set CMK need a support request to enable, as CMK for direct exports does? Watch Message center.
- Is a licence or charge specific to customer-managed keys on review sets planned? Watch the Purview service description.

<!-- rationale
risk: Low. The roadmap describes customer-managed keys as an option added to the Microsoft-managed encryption already in place, so existing protection stays; the risk that remains is key-management mistakes if you adopt it.
cost: Variable. Customer Key set-up requires paid Azure resources: Key Vault bills transactions and premium hardware-backed keys monthly, while Managed HSM bills at a fixed hourly rate. No review-set-specific charge is published.
impact: Low. Compliance admins, key vault administrators and eDiscovery managers are the people who would notice; reviewers using a review set are not described as changing how they work.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout, second bullet / command: Administrators can check whether a multi-workload DEP is assigned using the DEP assignment cmdlet in the controls table. | Found: To identify which DEP is assigned to your tenant, connect to Exchange Online PowerShell and run: Get-M365DataAtRestEncryptionPolicyAssignment | Fix: Replace the bullet with: 'Check whether a multi-workload DEP is assigned in the tenant using Get-M365DataAtRestEncryptionPolicyAssignment in Exchange Online PowerShell.' The table's Set-M365DataAtRestEncryptionPolicyAssignment assigns a policy rather than inspecting it; keep that table row unchanged. Reference: https://learn.microsoft.com/purview/customer-key-manage#get-multi-workload-dep-assignment-information. | Source: https://learn.microsoft.com/purview/customer-key-manage
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / cost: The Azure key-management resource charges appear on Azure subscriptions. | Found: It includes resources, resource groups, and subscriptions that might be stopped, deleted, or canceled. ... After an invoice is issued, charges in Cost Management are updated and they should match the invoice. | Fix: Add https://learn.microsoft.com/azure/cost-management-billing/costs/understand-cost-mgt-data to sources for the Azure subscription billing statement. | Source: https://learn.microsoft.com/azure/cost-management-billing/costs/understand-cost-mgt-data
-->
