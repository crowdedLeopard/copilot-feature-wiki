---
title: "SharePoint: Microsoft 365 Archive for inactive sites in GCC"
slug: "sharepoint-m365-archive-in-gcc-l"
roadmapId: 545013
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft 365 Archive, a pay-as-you-go cold storage tier for inactive SharePoint sites, is available to GCC tenants. Nothing is archived until an administrator connects billing and turns it on."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Billed through pay-as-you-go: the setup page requires a linked Azure subscription and bills per GB archived. The Microsoft 365 Archive meter is $0.05/GB/month above the tenant's SharePoint quota. No separate GCC rate is published."
audiences: ["m365-admin","finops","compliance","service-owner"]
tags: ["m365-archive","sharepoint","pay-as-you-go","data-lifecycle-management","cost-management","powershell","microsoft-graph","auditing","gcc"]
sources:
  - title: "Overview of Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-overview"
    kind: "learn"
  - title: "Set up Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    kind: "learn"
  - title: "Manage Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-pricing"
    kind: "learn"
  - title: "Frequently asked questions about Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-faq"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "Set up and manage pay-as-you-go billing in the Billing node of the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
  - title: "site: archive"
    url: "https://learn.microsoft.com/graph/api/site-archive?view=graph-rest-beta"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: SharePoint: Microsoft 365 Archive in GCC-L"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=545013"
    kind: "roadmap"
  - title: "Archiving or reactivating a site (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    kind: "learn"
  - title: "Searching the audit log for file archive events (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching the audit log for file archive events (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-archive","m365-paygo-consumption-based-meter-for-your-extra-sharepoint-storage-needs","sharepoint-advanced-management-inactive-files-policy","auditing","microsoft-purview-archive-sharepoint-files-under-retention-policies"]
controls:
  - governs: "Whether Microsoft 365 Archive is on and billed for the tenant (Billing node)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Archive > Connect a policy > Connection status"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "Connecting the policy turns on Archive in this flow. SharePoint Administrator or Global Administrator."
  - governs: "Whether Archive is on for SharePoint sites (Settings page)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive > status toggle"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "The GCC note on the overview page says to enable SharePoint Site Archive from the Settings page after the billing policy is connected."
  - governs: "Budget and spending alerts for the billing policy that pays for Archive"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > policy > Budget > Settings > Set a budget for this policy"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Alerts only: reaching 100% of the budget does not stop the service or billing. Applies to every service on the policy."
  - governs: "Archiving or reactivating a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Active sites > site > Archive"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    api:
      kind: "powershell"
      call: "Set-SPOSiteArchiveState -Identity <site_url> -ArchiveState Archived"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    note: "-ArchiveState Active reactivates. The cmdlet needs SharePoint administrator and site collection administrator rights."
  - governs: "Whether users can archive files manually anywhere in the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowFileArchive $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "Overrides the site setting. GCC availability of file-level archiving is not stated."
  - governs: "Searching the audit log for file archive events"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Search for the FileArchived operation; the request body sets operationFilters."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-13T23:07:14"
changes:
  - date: "2026-12-06"
    note: "New briefing: Microsoft 365 Archive for SharePoint sites reaches GCC, with its pay-as-you-go meter, setup paths and site archive controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 102
  confirmed: 99
  unconfirmed: 0
  contradicted: 3
  attempts: 0
  hash: "f34ca3bfcc3c18b86488f8e5832206bf"
---

## What's changing

Microsoft 365 Archive, a cold storage tier inside SharePoint for inactive sites, is now offered to Government Community Cloud (GCC) tenants. The roadmap item states that the feature is "already available in Production and is now being released to GCC-L cloud", and Microsoft's [overview page](https://learn.microsoft.com/microsoft-365/archive/archive-overview) says "Microsoft 365 Archive for SharePoint sites is now available for Government Community Cloud (GCC) organizations".

An archived site stops consuming the tenant's active storage quota and counts as Archive storage instead. Its content is "no longer directly accessible to anyone", but Purview Content Search, eDiscovery and end-user search still find it, and a reactivated site keeps its permissions and metadata. SharePoint Administrators or Global Administrators archive sites in the SharePoint admin center, with the `Set-SPOSiteArchiveState` cmdlet, or through the Microsoft Graph beta `site: archive` endpoint.

Nothing is archived until an administrator sets up pay-as-you-go billing and turns Archive on. For GCC, the overview page says to configure a pay-as-you-go billing policy in the Billing node and then "enable SharePoint Site Archive from the Settings page"; the [setup page](https://learn.microsoft.com/microsoft-365/archive/archive-setup) says that in the Billing-node flow "Connecting the policy turns on Archive". The two pages describe the last step differently, so check both places in your tenant.

The roadmap record lists the item as Launched, General Availability, on the web, for GCC, with a target of June CY2026.

## Why it matters

For a GCC tenant near or over its SharePoint storage quota, Archive is a cheaper home for inactive sites than extra active storage: Microsoft's pay-as-you-go pricing page lists $0.05/GB/month for Microsoft 365 Archive against $0.20/GB/month for Microsoft 365 SharePoint Storage above the quota. Archiving also separates dead sites from live ones; the overview page states that "Copilot is not trained on archived content".

The exposure is spend and access, and both sit with administrators. The meter has no hard stop: a pay-as-you-go budget only sends alerts, and the billing page says reaching 100% of it "doesn't stop the service or billing". Once Archive is on, Microsoft's manage page says file-level archiving is enabled by default on every SharePoint site, so editors can archive files that some apps cannot open. If nobody acts, Archive stays off.

## Risk assessment

**Data exposure**
- No new exposure: archived content keeps its permissions and remains in scope for Purview Content Search, eDiscovery and retention labels, per the overview and manage pages.

**Security & identity**
- Archiving a site needs the SharePoint Administrator or Global Administrator role; the cmdlet also needs site collection administrator rights, and the Graph endpoint needs the Sites.Archive.All permission. Review which apps hold Sites.Archive.All before scripting.

**Autonomy & actions**
- Archiving cuts users off from a site's content until it is reactivated. A Teams-connected site with private or shared channels cannot be archived in the admin centre, but PowerShell and Graph archive the main site and leave the channel sites active.
- If file-level archiving is available, any user with edit permission can archive files by default; Word for the web, PowerPoint for the web, the mobile apps and older sync clients are listed as not supporting archived files. `Set-SPOTenant -AllowFileArchive $false` removes the user action.

**Change & support**
- Users who find a site archived will contact the help desk. Tell site owners and members before archiving, as the overview page advises, and say who can request reactivation.

## Cost and licensing

**Licence.** The [setup page](https://learn.microsoft.com/microsoft-365/archive/archive-setup) lists, under Licensing, that you must link an Azure subscription in pay-as-you-go billing and that Archive "is billed based on the number of gigabytes (GB) archived". It names no per-user licence. The [billing page](https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node) requires the tenant to have at least one SharePoint licence.

**Meter.** The [pricing page](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services) lists Microsoft 365 Archive at $0.05/GB/month (shown on the invoice as $0.00167/GB/day), charged only when archived plus active storage exceeds the tenant's included or licensed SharePoint storage. Charges land on the linked Azure subscription; the Azure consumption discount applies to storage services and the Microsoft Azure Consumption Commitment does not. The [Archive pricing page](https://learn.microsoft.com/microsoft-365/archive/archive-pricing) gives the same model and worked scenarios.

**Reactivation.** The pricing pages say the reactivation fee for SharePoint content was eliminated on March 31, 2025, and list "No reactivation fee". The `Set-SPOSiteArchiveState` reference examples still say reactivations after seven days "will be charged", and the manage page describes a confirmation showing "an estimated price for reactivation". Microsoft's pages disagree here.

**Budget.** A billing policy budget sends alerts only (controls table, row 3).

**If billing stops.** Archived content stays archived but counts as active storage, and new archive actions are blocked until billing is healthy.

**Not yet published.** A rate specific to GCC tenants; the pricing page gives one rate without naming clouds.

## Scope

- **Clouds:** GCC, as the roadmap record lists it. The GCC notes on Learn name SharePoint sites; they do not mention file-level archiving.
- **Platform:** web.
- **Roles:** SharePoint Administrator or Global Administrator to set up and manage Archive. The billing page also accepts Billing Administrator and AI Administrator for billing policies, needs Billing Account Owner or Contributor to create a subscription, and Owner or Contributor rights on the Azure subscription and resource group.
- **Sites:** the supported templates are listed on the manage page; publishing sites, channel sites and some legacy templates cannot be archived, and a hub site must be unregistered first. Admins cannot archive OneDrive accounts.
- **Prerequisites:** an Azure subscription and resource group in the same tenant, and a connected pay-as-you-go billing policy.

## Governance guidance

### Before rollout
- Estimate the cost with the Microsoft 365 Archive pricing calculator linked from the Archive pricing page, using your storage quota and the volume you expect to archive.
- Create a pay-as-you-go billing policy in Microsoft 365 admin center > Billing > Pay-as-you-go, with a budget and alert groups, knowing the budget does not stop billing.
- Decide whether users may archive files; if not, run `Set-SPOTenant -AllowFileArchive $false` once file-level archiving appears in your tenant.
- Agree with site owners which inactive sites to archive and tell their members first.

### At rollout
- Connect Microsoft 365 Archive to the billing policy on the Services tab, then check the SharePoint site archive toggle under Settings > Org settings > Pay-as-you-go services, as the GCC note directs.
- Archive a test site with `Set-SPOSiteArchiveState` or from Active sites, and confirm it appears on the Archived sites page.
- Avoid archiving Teams sites with private or shared channels by script, since their channel sites stay active.

### After rollout
- Watch the billing policy's Spending view and Microsoft Cost Management for the Archive meter.
- Search the audit log for FileArchived in the Microsoft Purview portal to see who archived files.
- Review the Archived sites page regularly and delete or reactivate sites as their owners require.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive is on and billed for the tenant (Billing node)</strong><br><small>Tenant</small><br><small class="controls__note">Connecting the policy turns on Archive in this flow. SharePoint Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Archive › Connect a policy › Connection status <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Archive is on for SharePoint sites (Settings page)</strong><br><small>Tenant</small><br><small class="controls__note">The GCC note on the overview page says to enable SharePoint Site Archive from the Settings page after the billing policy is connected.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Storage services › Archive › SharePoint site archive › status toggle <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Budget and spending alerts for the billing policy that pays for Archive</strong><br><small>Tenant</small><br><small class="controls__note">Alerts only: reaching 100% of the budget does not stop the service or billing. Applies to every service on the policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › policy › Budget › Settings › Set a budget for this policy <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Archiving or reactivating a site</strong><br><small>Site</small><br><small class="controls__note">-ArchiveState Active reactivates. The cmdlet needs SharePoint administrator and site collection administrator rights.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Active sites › site › Archive <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSiteArchiveState -Identity &lt;site_url&gt; -ArchiveState Archived</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can archive files manually anywhere in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Overrides the site setting. GCC availability of file-level archiving is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowFileArchive $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching the audit log for file archive events</strong><br><small>Tenant</small><br><small class="controls__note">Search for the FileArchived operation; the request body sets operationFilters.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles.** Archive is managed by SharePoint Administrators or Global Administrators. `Set-SPOSiteArchiveState` also needs site collection administrator rights.
- **Graph.** Sites can also be archived with `POST /beta/sites/{site-id}/archive` and reactivated with the beta `site: unarchive` endpoint ([site: archive](https://learn.microsoft.com/graph/api/site-archive?view=graph-rest-beta)); beta APIs are not supported for production use.
- **Billing.** Budgets apply to the whole billing policy, not to sites. Disconnecting Archive from its policy blocks new archive actions; archived content stays archived and counts as active storage.
- **File archiving.** The tenant setting overrides the site setting. Admin-defined policies can still archive files, and existing archived files can still be reactivated. Microsoft Learn documents file-archiving controls in PowerShell only.
- Microsoft Learn documents no API for connecting a pay-as-you-go billing policy or setting its budget at the time of writing (December 2026).

## Open questions

- Is file-level archiving, and the `AllowFileArchive` settings, available to GCC tenants, and is it on by default once Archive is enabled there? Watch the [overview page](https://learn.microsoft.com/microsoft-365/archive/archive-overview).
- In GCC, does connecting the billing policy turn Archive on, or must SharePoint site archive also be enabled on the Settings page? Watch the [setup page](https://learn.microsoft.com/microsoft-365/archive/archive-setup).
- Is $0.05/GB/month the rate billed to GCC tenants? Watch the pay-as-you-go pricing page.
- Does reactivating a site from the Archived state carry a charge, as the cmdlet reference still says?
- Are SharePoint Advanced Management inactive files policies (preview) available to GCC tenants? Watch Message center.

<!-- rationale
risk: Low. Archive stays off until an administrator connects a pay-as-you-go billing policy and turns it on, and only SharePoint or Global Administrators archive sites.
cost: Variable. The Microsoft 365 Archive meter bills $0.05/GB/month to an Azure subscription, only when archived plus active storage exceeds the tenant's SharePoint quota.
impact: Low. Administrators choose which sites to archive; only members of those sites lose direct access until a site is reactivated.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / cost: Archive is a cheaper home for inactive GCC sites than the $0.20/GB/month active SharePoint Storage comparison. | Found: Storage for archived sites is metered and charged at a $0.05/GB/month rate vs. the normal standard storage rate of $0.20/GB/month. | Fix: Replace the first sentence with 'Microsoft publishes $0.05/GB/month for Microsoft 365 Archive and $0.20/GB/month for Microsoft 365 SharePoint Storage above the tenant quota; this is a list-price comparison, because Microsoft 365 SharePoint Storage is in public preview and is not currently available to GCC customers.' Cite https://learn.microsoft.com/microsoft-365/archive/archive-faq. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-faq
- [supported, minor] Risk assessment: Security & identity / role: The Graph archive endpoint needs Sites.Archive.All. | Found: Delegated (work or school account) | Sites.Archive.All | Sites.FullControl.All | Fix: Replace 'the Graph endpoint needs the Sites.Archive.All permission' with 'Sites.Archive.All is the least-privileged permission for the Graph archive endpoint; Sites.FullControl.All is also accepted'. | Source: https://learn.microsoft.com/graph/api/site-archive?view=graph-rest-beta
- [supported, minor] Scope: Sites / behaviour: Publishing sites, channel sites and some legacy templates cannot be archived. | Found: Publishing sites, channel sites, and some legacy site template types aren't available to archive with Microsoft 365 Archive. | Fix: Narrow the sentence to 'For GCC, publishing sites, channel sites and some legacy templates cannot be archived; the manage page now documents a separate public preview for archiving shared and private channel sites in Worldwide tenants.' Cite https://learn.microsoft.com/microsoft-365/archive/archive-manage. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-overview
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: At rollout / admin-path: Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive > status toggle enables site Archive. | Found: Under Storage services, select Archive. ... On the Microsoft 365 Archive panel, in the SharePoint site archive section, select the status toggle | Fix: Use 'Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > Microsoft 365 Archive > SharePoint site archive > status toggle'. Add to the note: 'The setup page labels this the earlier setup flow; new configurations after October 2026 use the Billing-node connection flow. The overview still directs GCC tenants to Settings.' | Source: https://learn.microsoft.com/microsoft-365/archive/archive-setup
- [supported, minor] controls[3].ui; Governance controls table; Governance guidance: At rollout / admin-path: SharePoint admin center > Active sites > site > Archive reaches site archiving or the reactivation interface. | Found: On the command bar, select Archive. ... On the Archive pane, select Reactivate. | Fix: Keep the printed path for archiving. Add to controls[3].note: 'For reactivation, continue to Reactivate on the Archive pane: SharePoint admin center > Active sites > site > Archive > Reactivate.' | Source: https://learn.microsoft.com/microsoft-365/archive/archive-manage
- [supported, minor] Governance guidance: Before rollout / admin-path: Billing > Pay-as-you-go is the page from which an administrator can create a billing policy. | Found: go to Billing > Pay-as-you-go. ... On the Billing policies tab, select Add a billing policy. | Fix: Replace the route in the billing-policy bullet with 'Microsoft 365 admin center > Billing > Pay-as-you-go > Billing policies > Add a billing policy'. | Source: https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The spending-monitoring checklist instruction has a corresponding controls-table row. | Found: Watch the billing policy's Spending view and Microsoft Cost Management for the Archive meter. ... Budget and spending alerts for the billing policy that pays for Archive | Fix: Remove the After rollout bullet 'Watch the billing policy's Spending view and Microsoft Cost Management for the Archive meter.' The table documents budget configuration, not these spending-monitoring controls; do not add rows.
- [contradicted, minor] Risk assessment: Security & identity; Governance controls table / consistency: The instruction to review applications holding Sites.Archive.All has a corresponding controls-table row. | Found: Review which apps hold Sites.Archive.All before scripting. ... Whether Microsoft 365 Archive is on and billed for the tenant (Billing node) ... Archiving or reactivating a site ... Searching the audit log for file archive events | Fix: Remove 'Review which apps hold Sites.Archive.All before scripting.' The table has no application-permission review control; do not add a row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The instruction to delete archived sites has a corresponding controls-table row. | Found: Review the Archived sites page regularly and delete or reactivate sites as their owners require. ... Archiving or reactivating a site | Fix: Change the After rollout bullet to 'Review the Archived sites page regularly and reactivate sites as their owners require.' The table does not document site deletion; do not add a row.
-->
