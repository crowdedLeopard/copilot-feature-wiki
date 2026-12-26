---
title: "Microsoft 365 Backup: Teams channel backup and recovery"
slug: "m365-teams-channel-backup"
roadmapId: 570668
topic: "governance"
products: ["Microsoft 365","Microsoft 365 admin center"]
summary: "Microsoft 365 Backup will cover teams and channels, so channel messages and files can be restored to a known good point within 30 days after accidental change or compromise. Billing is pay-as-you-go like the rest of Microsoft 365 Backup."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft 365 Backup is pay-as-you-go against an Azure subscription. OneDrive, SharePoint and Exchange backup are priced at $0.15 per GiB per month of protected content; the Teams rate is not yet published."
audiences: ["m365-admin","security","service-owner","finops","compliance"]
tags: ["m365-backup","teams","channels","backup-and-recovery","pay-as-you-go","ransomware","restore","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 570668"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570668"
    kind: "roadmap"
  - title: "Overview of Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-overview"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-pricing"
    kind: "learn"
  - title: "Set up Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-setup"
    kind: "learn"
  - title: "Restore data in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-restore-data"
    kind: "learn"
  - title: "What's new in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-whats-new"
    kind: "learn"
  - title: "Departmental Billing for Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-billing"
    kind: "learn"
  - title: "Learn about retention for Microsoft Teams"
    url: "https://learn.microsoft.com/purview/retention-policies-teams"
    kind: "learn"
  - title: "Shared channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/shared-channels"
    kind: "learn"
  - title: "Backup policies per workload and restore points (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies#create-backup-policies"
    kind: "learn"
  - title: "Create sharePointProtectionPolicy"
    url: "https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Pay-as-you-go billing policy and budget alerts for backup (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Backup policies per workload and restore points"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies#create-backup-policies"
    api:
      kind: "graph"
      call: "POST /v1.0/solutions/backupRestore/sharePointProtectionPolicies"
      docs: "https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0"
    note: "The Graph call creates a SharePoint protection policy (BackupRestore-Configuration.ReadWrite.All), not a Teams policy."
  - governs: "Pay-as-you-go billing policy and budget alerts for backup"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Billing policies > Add a billing policy"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
  - governs: "Teams channel workload in backup policies"
    scope: "tenant"
    ui: null
    api: null
    note: "Not in the setup guide at review time; expected to appear with the release."
confidence: "medium"
created: "2026-11-13"
updated: "2026-11-21"
roadmapModified: "2026-09-08T22:57:21"
changes:
  - date: "2026-11-13"
    note: "Initial briefing"
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-17"
    note: "Corrected after verification: cloud and channel wording, existing recovery options, roles and restore behaviour made conditional, Graph call fixed, default set to not stated, billing and notification paths separated."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected the price statement: $0.15 per GiB per month is stated for OneDrive, SharePoint and Exchange backup, with the Teams rate still unpublished; added the departmental billing checkbox step and aligned release wording with the roadmap record."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 67
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "938e205010cdd63fc9683da7764431e4"
---

## What's changing

Microsoft 365 Backup today protects OneDrive accounts, SharePoint sites and Exchange mailboxes with frequent restore points and fast restores from within the Microsoft 365 admin center. This roadmap item extends it to **Microsoft Teams**: teams, standard, private and public channels, using the roadmap's wording, and the underlying data including channel messages and files. Administrators will be able to roll a team or channel back to a previously known good state after accidental changes or a security compromise. The supported retention period is 30 days.

The roadmap lists Targeted Release and General Availability, targeted for December CY2026, with Worldwide (Standard Multi-Tenant) listed; other clouds are not stated. No preview date is given. The roadmap text does not state whether chats (as opposed to channel messages) or meeting content are in scope. Microsoft has not yet stated whether existing backup policies or enablement affect Teams coverage, so the default on arrival is not stated.

## Why it matters

Channel conversations are the system of record for a lot of operational work. Microsoft documents Purview retention, which preserves compliance copies searchable through eDiscovery ([Learn about retention for Microsoft Teams](https://learn.microsoft.com/purview/retention-policies-teams)), and recovery of deleted teams and deleted shared channels within 30 days after deletion ([Shared channels in Microsoft Teams](https://learn.microsoft.com/microsoftteams/shared-channels)). The roadmap item proposes something different: recovery to a previously known good state after accidental changes or a security compromise.

Because Microsoft 365 Backup is consumption billed, the service owner for Teams needs to decide which teams justify protection rather than assuming everything should be backed up.

## Risk assessment

**Data exposure**
- Restores can bring back content that was deliberately deleted (for example under a legal instruction). Coordinate restore authority with compliance.
- Backup data stays within the Microsoft 365 trust boundary and the tenant's geography; multi-geo is supported for existing workloads.

**Security & identity**
- Teams backup and restore role mappings are not yet documented; the existing role matrix covers OneDrive, SharePoint and Exchange. Treat whichever role Microsoft assigns to Teams restores as privileged. Departmental billing limits creating and editing backup policies to admins with an Azure Owner or Contributor role on the billing policy's subscription; it is not described as restricting all restore authority.

**Autonomy & actions**
- Not applicable.

**Change & support**
- When Teams restore options are documented, confirm whether an in-place restore overwrites current content, and agree the required compliance check beforehand.
- When Teams restore destinations are documented, record the link behaviour of each destination you test.
- Interaction with Purview retention and holds during restore needs testing once documented.

## Cost and licensing

- **Pay-as-you-go** against an Azure subscription. OneDrive, SharePoint and Exchange backup are priced at **$0.15 per GiB per month** of protected content (the live size plus deleted and versioned data held for recovery). The Teams rate is **not yet published**.
- Set up through Microsoft 365 admin center > **Billing** > **Pay-as-you-go**, which also offers departmental billing, budget alerts and subscription creation.
- Indirect: admin time to scope policies and to test restores.

## Scope

- Teams and channels (standard, private, public per the roadmap; shared channels not named) and their messages and files.
- Worldwide (Standard Multi-Tenant) is the cloud listed on the roadmap; other clouds are not stated. Microsoft 365 Backup for other workloads is also available in GCC.
- Roles for existing workloads: SharePoint Administrator or Global Administrator to access the admin centre and set up Microsoft 365 Backup; Microsoft 365 Backup Administrator is the dedicated role for the tool. Teams backup and restore roles are not yet documented.

## Governance guidance

### Before rollout
- Classify teams by criticality and estimate protected size to forecast cost at the published rate once available.
- Confirm your Microsoft 365 Backup billing is on the **Billing > Pay-as-you-go** experience (customers onboarded before April 2026 can migrate) so budget alerts and departmental billing apply.
- When Teams restore options are documented, confirm whether an in-place restore overwrites current content and agree the required compliance check.

### At rollout
- Protect the highest-criticality teams first; review the first month's consumption before widening.
- When Teams restore destinations are documented, test a supported destination and record overwrite behaviour.

### After rollout
- Review protected size and cost monthly; remove teams that have been archived or deleted from policies.
- Re-test restore procedures twice a year and after any Teams structural change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Backup policies per workload and restore points</strong><br><small>Tenant</small><br><small class="controls__note">The Graph call creates a SharePoint protection policy (BackupRestore-Configuration.ReadWrite.All), not a Teams policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup <a href="https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies#create-backup-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/solutions/backupRestore/sharePointProtectionPolicies</code> <a href="https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Pay-as-you-go billing policy and budget alerts for backup</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Billing policies › Add a billing policy <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Teams channel workload in backup policies</strong><br><small>Tenant</small><br><small class="controls__note">Not in the setup guide at review time; expected to appear with the release.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Setup is described in [Set up Microsoft 365 Backup](https://learn.microsoft.com/microsoft-365/backup/backup-setup#2-create-backup-policies-to-protect-your-data); a pay-as-you-go billing policy must exist before a backup policy can be created. The Graph call in the first row is the SharePoint policy create; no Teams policy call is shown. Notifications are set at Settings > Microsoft 365 Backup > Email notifications ([Set up Microsoft 365 Backup](https://learn.microsoft.com/microsoft-365/backup/backup-setup#enable-email-notifications)); departmental billing is set at Billing > Pay-as-you-go > Services > Microsoft 365 Backup > Settings ([Departmental Billing for Microsoft 365 Backup](https://learn.microsoft.com/microsoft-365/backup/backup-billing#set-up-departmental-billing)), then select the checkbox for limiting management of Backup within departments. Billed amounts appear in Azure Cost Management under the Microsoft 365 Backup meter.

## Open questions

- Teams pricing per GiB and how channel message size is counted.
- Whether chats, meeting recordings and shared channels are included.
- Restore granularity (whole team, channel, individual messages or files) and whether the 14-day granular restore window for SharePoint applies.
- Which restore destinations Teams restore supports, and whether an in-place restore overwrites current content.

<!-- rationale
risk: Low. A recovery capability; residual risks are restore authority and interaction with retention.
cost: Variable. Pay-as-you-go per GiB; Teams rate unpublished.
impact: Low. Admin-facing; users only notice during a restore.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing / cost: OneDrive, SharePoint and Exchange backup cost $0.15 per GiB per month of protected content. | Found: The list price is $0.15/GiB/month of protected content. | Fix: Keep the GiB price. Add: 'The pricing page uses GiB; the overview feature table instead labels the OneDrive, SharePoint and Exchange price $0.15 per GB per month.' Both https://learn.microsoft.com/microsoft-365/backup/backup-pricing and https://learn.microsoft.com/microsoft-365/backup/backup-overview are already cited. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-pricing
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: Microsoft 365 admin center > Settings > Microsoft 365 Backup reaches the existing backup policy page. | Found: Select Settings. ... Select Microsoft 365 Backup from the list of products. ... On the Microsoft 365 Backup page, in the SharePoint section, select Set up policy. | Fix: Keep the entry path. Add to controls[0].note and the rendered note: 'For SharePoint policy creation, continue under SharePoint to Set up policy.' | Source: https://learn.microsoft.com/microsoft-365/backup/backup-view-edit-policies#create-backup-policies
- [supported, minor] controls[0].api; Governance controls: first row and prose / command: POST /v1.0/solutions/backupRestore/sharePointProtectionPolicies creates a SharePoint protection policy, not a Teams policy. | Found: Create a protection policy for a M365 service SharePoint. Policy will be created in inactive state. ... POST https://graph.microsoft.com/v1.0/solutions/backupRestore/sharePointProtectionPolicies ... siteProtectionUnits ... Required. | Fix: Keep the call unchanged. Add to controls[0].note and the rendered note: 'The request body sets siteProtectionUnits; the policy is created inactive.' | Source: https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointprotectionpolicies?view=graph-rest-1.0
- [supported, minor] controls[1].ui; Governance controls: second row / admin-path: Billing > Pay-as-you-go > Billing policies > Add a billing policy starts billing-policy creation and leads to budget-alert configuration. | Found: On the Billing policies tab, select Add a billing policy. ... On the Budget page, if you want to set a budget, select the Set a budget for this policy checkbox. | Fix: Keep the path. Add a note to controls[1] and the rendered row: 'For budget alerts during creation, continue to Budget > Set a budget for this policy and configure Recipients and Send alerts when usage reaches this percentage of budget.' | Source: https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node
- [supported, minor] Risk assessment: Data exposure / behaviour: Backup data stays within the Microsoft 365 trust boundary. | Found: Data never leaves the Microsoft 365 data trust boundary and honors the geographic locations of your current data residency. Limited metadata (for example, tenantID and siteIDs) sent to Azure for billing purposes only. | Fix: Replace the boundary sentence with: 'Backup content stays within the Microsoft 365 trust boundary and honours current data residency; limited metadata such as tenant IDs and site IDs is sent to Azure for billing.' Retain the separate statement that multi-geo is supported for existing workloads. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-overview
- [supported, minor] Cost and licensing: setup route; Governance guidance: Before rollout / admin-path: Billing > Pay-as-you-go is the entry point to the new Backup billing setup experience. | Found: go to Billing > Pay-as-you-go. ... On the Billing policies tab, select Add a billing policy. | Fix: In Cost and licensing, replace the abbreviated setup route with 'Microsoft 365 admin center > Billing > Pay-as-you-go > Billing policies > Add a billing policy'. The checklist may retain its wording about checking which billing experience is used. | Source: https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node
- [supported, minor] Governance guidance: Before rollout / behaviour: Customers onboarded before April 2026 can migrate to the new billing experience for budget alerts and departmental billing. | Found: Existing customers who onboarded to Backup before April 1, 2026 ... can now migrate their billing management from Setup tab in Microsoft Admin Center using the new Migrate feature | Fix: Retain the migration advice and add: 'The Backup setup guide documents migration for customers onboarded before April 1, 2026, but the commerce Billing-node guide still says existing Backup customers must use Setup.' Sources: https://learn.microsoft.com/microsoft-365/backup/backup-setup and https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-setup
- [supported, minor] Governance controls: billed amounts / cost: Billed Backup consumption appears in Azure Cost Management under the Microsoft 365 Backup meter. | Found: When you use pay-as-you-go services, you're billed using service meters in the Azure subscription ... Microsoft 365 Backup | The number of gibibytes (GiB) of data backed up. | $0.15/GiB/month | Fix: Add 'Pay-as-you-go pricing for document processing for Microsoft 365' at https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services?view=o365-worldwide to sources for the named meter. The cited Backup billing guide already supports viewing costs by meter in Azure Cost Management. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services?view=o365-worldwide
- [supported, minor] summary / record: The planned capability permits recovery to a known good point within a 30-day period after accidental change or compromise. | Found: recover ... to a previously known good state after accidental changes or security compromises. ... Retention period supported is 30 days. | Fix: Replace the summary's first sentence with: 'Microsoft plans Teams and channel backup with 30-day retention, enabling recovery of channel messages and files to a previously known good state after accidental changes or security compromises.' The record specifies retention, not a separate deadline measured from the incident.
-->
