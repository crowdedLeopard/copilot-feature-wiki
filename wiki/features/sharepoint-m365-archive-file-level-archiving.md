---
title: "SharePoint: archive individual files to Microsoft 365 Archive cold storage"
slug: "sharepoint-m365-archive-file-level-archiving"
roadmapId: 477371
topic: "modern-work"
products: ["SharePoint"]
summary: "Users with edit permission can archive single files or whole folders to Microsoft 365 Archive. It is on by default for every site once Archive is turned on; admins can hide the Archive action by PowerShell."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: "March CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "consumption"
  notes: "Microsoft 365 Archive follows a pay-as-you-go model billed per GB through a linked Azure subscription. The pricing page's billing scenarios use $0.05/GB/month, charged only above the tenant's SharePoint storage quota. Reactivating an archived file carries no fee."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","m365-archive","pay-as-you-go","data-lifecycle-management","sharepoint-advanced-management","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 477371"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=477371"
    kind: "roadmap"
  - title: "Manage Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    kind: "learn"
  - title: "Set up Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-pricing"
    kind: "learn"
  - title: "Overview of Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-overview"
    kind: "learn"
  - title: "Frequently asked questions about Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-faq"
    kind: "learn"
  - title: "End user experience in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-end-user"
    kind: "learn"
  - title: "Archive states in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-states"
    kind: "learn"
  - title: "Compliance features in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-compliance"
    kind: "learn"
  - title: "driveItem: archive"
    url: "https://learn.microsoft.com/graph/api/driveitem-archive?view=graph-rest-beta"
    kind: "learn"
  - title: "Budget and email alerts on the pay-as-you-go billing policy that pays for archive storage (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
  - title: "Searching the audit log for files archived by users or policies (FileArchived) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching the audit log for files archived by users or policies (FileArchived) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-archive","sharepoint-advanced-management-inactive-files-policy","microsoft-purview-archive-sharepoint-files-under-retention-policies","m365-paygo-consumption-based-meter-for-your-extra-sharepoint-storage-needs","auditing"]
controls:
  - governs: "Whether Microsoft 365 Archive, and with it file-level archiving, is on for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Archive > Connect a policy > Connection status"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "SharePoint Administrator or Global Administrator. Billing-node flow for configurations after October 2026; needs a pay-as-you-go billing policy linked to an Azure subscription."
  - governs: "Whether Microsoft 365 Archive is on, in tenants set up with the earlier flow"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "Earlier setup flow. When on, users can archive files on SharePoint sites by default."
  - governs: "Whether users see the manual Archive action anywhere in the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowFileArchive $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "Overrides the site setting. Automatic policies and site archive keep working. Needs SharePoint Online PowerShell 16.0.26714.12000 or later."
  - governs: "Whether users see the manual Archive action on a given site"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site_url> -AllowFileArchive $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "Existing archived files on the site can still be reactivated. Needs version 16.0.26211.12000 or later."
  - governs: "Whether sites created in future allow manual file archiving"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowFileArchiveOnNewSitesByDefault $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "True by default; the value is copied to each new site's AllowFileArchive property."
  - governs: "Budget and email alerts on the pay-as-you-go billing policy that pays for archive storage"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > policy > Budget > Settings > Set a budget for this policy"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Alerts only: reaching 100% of the budget doesn't stop the service or billing. Applies to all services on the policy."
  - governs: "Searching the audit log for files archived by users or policies (FileArchived)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Filter on the Archived file (FileArchived) activity; policy events include the policy ID, version and the file's last access date."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-15T22:55:27"
changes:
  - date: "2026-12-10"
    note: "New briefing: file-level archiving in Microsoft 365 Archive, its default, PowerShell controls, storage billing and app limitations."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 101 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 99 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 107
  confirmed: 105
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "b6d87364e2ffd842659875329feb0576"
---

## What's changing

Microsoft 365 Archive, the cold storage tier within SharePoint, can archive individual files as well as whole sites. Users with edit permission on a file select one or more files and choose **Archive**; a folder action, **Archive all files**, archives every file in a folder and its subfolders, and **Reactivate all files** reverses it. An archived file stays in place but cannot be read until it is reactivated. Any user with read access can reactivate it from the SharePoint or OneDrive web interface: instantly in the first seven days ('Recently archived'), and within up to 24 hours after that.

File-level archiving is enabled by default for all SharePoint sites when Microsoft 365 Archive is enabled. Microsoft 365 Archive itself has to be set up by an administrator, with pay-as-you-go billing linked to an Azure subscription, so the Archive action appears only in tenants where that has been done. Administrators can hide the manual action for the tenant, per site, or for new sites, using SharePoint Online PowerShell. Separately, SharePoint Advanced Management inactive files policies (in preview, PowerShell only) can archive files automatically; enabling Archive alone does not create such a policy (see /features/sharepoint-advanced-management-inactive-files-policy/).

The roadmap item has the status Launched, with a preview date of March CY2026 and a general availability target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

In a tenant that already runs Microsoft 365 Archive for sites, this put an archive button in front of every editor on every site, with no further admin step. A file one person archives becomes unreadable for everyone until someone reactivates it, Microsoft Copilot does not use archived content, and Microsoft lists apps that do not yet handle archived files, including Word and PowerPoint for the web, the Teams, OneDrive and SharePoint mobile apps and the OneDrive sync client on macOS. Expect help desk calls about files that 'will not open'. Once reactivated, a file cannot be archived again for 120 days.

The cost case is narrower than it looks. Archiving a file moves its storage from active to archived at tenant level, but it does not reduce the site's reported storage or its site quota. Archive charges, and any saving against extra standard storage, arise only in a tenant whose combined active and archived storage exceeds its SharePoint storage quota.

## Risk assessment

**Data exposure**
- Archiving does not widen access: Microsoft states archived data keeps the same security, permissions, geo residence and EU Data Boundary commitments as active SharePoint data, and sensitivity labels still apply.
- Archived files remain discoverable to administrators: Purview Content Search, eDiscovery and end-user search still find them, and retention policies and labels keep applying.

**Security & identity**
- Archiving is gated by edit permission on the file and reactivation by read permission. Graph apps holding Files.ReadWrite or broader permissions can also archive files through the beta driveItem archive API.

**Autonomy & actions**
- A folder action archives up to 20,000 items in one go, and a site can take up to 500,000 archive or reactivate actions a day, so one user can make a large library unreadable quickly. Reactivation is self-service, which limits the damage.
- Hiding the manual Archive action does not stop SharePoint Advanced Management policies from archiving files; they are separate controls.

**Change & support**
- Archived files drop out of Microsoft Copilot answers, and some apps show misleading errors or fail to load them (Clipchamp and Power BI imports among them). Users need to know to reactivate files at their original location.
- OneNote files, SharePoint pages, SharePoint agents and files in the Site Assets library cannot be archived.

## Cost and licensing

**Licence and meter.** Microsoft 365 Archive follows a pay-as-you-go model: before it can be used, an Azure subscription has to be linked in pay-as-you-go billing, and it is billed on the number of GB archived ([Set up Microsoft 365 Archive](https://learn.microsoft.com/microsoft-365/archive/archive-setup)). Monthly archive storage counts archived sites plus archived files in sites that are not archived. The meter is charged only when archived plus active SharePoint storage exceeds the tenant's included or licensed storage quota; the pricing page's billing scenarios use $0.05/GB/month ([Pricing model for Microsoft 365 Archive](https://learn.microsoft.com/microsoft-365/archive/archive-pricing)). There is no fee for reactivating an archived file.

**Budget.** Pay-as-you-go billing policies can carry a budget with email alerts at up to five thresholds. Microsoft states that reaching 100% of the budget doesn't stop the service or billing; the only way to stop billing is to disconnect the payment method (controls row 4).

**Storage effect.** File-level archive does not change a site's storage usage or quota, so it cannot be used to keep a site under its site quota. At tenant level the data is reclassified from active to archived storage.

**Indirect costs.** Help desk time for files that do not open, user communication about reactivation, and SharePoint Advanced Management entitlement if automatic inactive files policies are wanted.

## Scope

- **Who can archive:** users with edit permission on the file, on sites where file archiving is allowed. **Who can reactivate:** any user with read access.
- **Who configures it:** SharePoint Administrator or Global Administrator, both to set up Microsoft 365 Archive and to control manual file archiving.
- **Where:** SharePoint sites only. Files archived and then moved or copied keep their archived state, though OneDrive may not show it.
- **Prerequisites:** pay-as-you-go billing linked to an Azure subscription and Microsoft 365 Archive turned on. Some SharePoint Framework customisations that need the previous library experience hide the Archive action.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.

## Governance guidance

### Before rollout
- Check whether Microsoft 365 Archive is connected under Billing > Pay-as-you-go (or on in the earlier Pay-as-you-go services settings); if it is, users already have the Archive action.
- Decide, with site owners, which sites should offer manual archiving, and set -AllowFileArchive on the tenant and on each site to match.
- Set -AllowFileArchiveOnNewSitesByDefault to the default you want for sites created from now on.
- Add a budget with email alerts to the billing policy Microsoft 365 Archive is connected to, knowing it alerts rather than stops billing.

### At rollout
- Tell users how to reactivate a file at its original SharePoint location, that reactivation can take up to 24 hours, and that Copilot will not use archived files.
- Brief the help desk on the apps Microsoft lists as not yet supporting archived files.
- Update SharePoint Online Management Shell to at least version 16.0.26714.12000 before using the tenant-level setting.

### After rollout
- Search the audit log for the **Archived file** (FileArchived) activity to see who, or which policy, is archiving files.
- Run Get-SPOSite on busy sites and read ArchivedFileDiskUsed to track archived storage per site.
- Review pay-as-you-go spending for Microsoft 365 Archive against the tenant storage quota each month.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive, and with it file-level archiving, is on for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or Global Administrator. Billing-node flow for configurations after October 2026; needs a pay-as-you-go billing policy linked to an Azure subscription.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Archive › Connect a policy › Connection status <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive is on, in tenants set up with the earlier flow</strong><br><small>Tenant</small><br><small class="controls__note">Earlier setup flow. When on, users can archive files on SharePoint sites by default.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Storage services › Archive › SharePoint site archive <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users see the manual Archive action anywhere in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Overrides the site setting. Automatic policies and site archive keep working. Needs SharePoint Online PowerShell 16.0.26714.12000 or later.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowFileArchive $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users see the manual Archive action on a given site</strong><br><small>Site</small><br><small class="controls__note">Existing archived files on the site can still be reactivated. Needs version 16.0.26211.12000 or later.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site_url&gt; -AllowFileArchive $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether sites created in future allow manual file archiving</strong><br><small>Tenant</small><br><small class="controls__note">True by default; the value is copied to each new site's AllowFileArchive property.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowFileArchiveOnNewSitesByDefault $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Budget and email alerts on the pay-as-you-go billing policy that pays for archive storage</strong><br><small>Tenant</small><br><small class="controls__note">Alerts only: reaching 100% of the budget doesn't stop the service or billing. Applies to all services on the policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › policy › Budget › Settings › Set a budget for this policy <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching the audit log for files archived by users or policies (FileArchived)</strong><br><small>Tenant</small><br><small class="controls__note">Filter on the Archived file (FileArchived) activity; policy events include the policy ID, version and the file's last access date.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Manual file archiving is controlled only through SharePoint Online PowerShell in Microsoft's documentation; the SharePoint admin center has no documented setting for it at the time of writing (December 2026). The tenant setting overrides the site setting with the same name. Turning manual archiving off, at either level, leaves existing archived files reactivatable and leaves automatic SharePoint Advanced Management policies and site-level archive working. Turning Microsoft 365 Archive off, or letting its billing become unhealthy, blocks new archive actions; archived content stays archived, can still be reactivated, and counts as active storage meanwhile. SharePoint Administrator or Global Administrator is required for all the SharePoint settings. Get-SPOSite with ArchivedFileDiskUsed reports archived file storage per site in bytes. The Graph driveItem archive API is beta and archives files on a user's or app's behalf; it is not an admin setting.

## Open questions

- Will a SharePoint admin center setting for -AllowFileArchive and -AllowFileArchiveOnNewSitesByDefault follow the PowerShell controls? Watch the Manage Microsoft 365 Archive page.
- When will Word and PowerPoint for the web, the mobile apps and the macOS sync client handle archived files? Watch the Limitations section of the Archive overview.
- Will the Graph driveItem archive and unarchive APIs move from beta to v1.0?
- Will Microsoft 365 Archive expose a way to stop archive charges at a spending limit, rather than budget alerts only?

<!-- rationale
risk: Medium. Any user with edit permission can archive files on any site by default, and archived files cannot be opened, are not used by Microsoft Copilot and fail in some apps until someone reactivates them.
cost: Variable. Archived files are billed on the Microsoft 365 Archive pay-as-you-go storage meter through a linked Azure subscription, but only when archived plus active SharePoint storage exceeds the tenant's storage quota.
impact: Medium. In tenants that run Microsoft 365 Archive, every editor sees a new Archive action and every reader may meet archived files; tenants without Archive see nothing.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / role: Graph apps holding Files.ReadWrite or broader permissions can archive files. | Found: Delegated (work or school account) | Files.ReadWrite | Files.ReadWrite.All, Sites.FullControl.All, Sites.Manage.All, Sites.ReadWrite.All ... Application | Files.ReadWrite.All | Fix: Replace the sentence with: 'Graph apps can also archive files through the beta driveItem archive API: the least-privileged delegated work-or-school permission is Files.ReadWrite; the least-privileged application permission is Files.ReadWrite.All.' | Source: https://learn.microsoft.com/graph/api/driveitem-archive?view=graph-rest-beta
- [supported, minor] Scope: Who configures it; Governance controls / role: SharePoint Administrator or Global Administrator is required to control manual file archiving. | Found: SharePoint Administrators or Global Administrators can control manual file archiving for all SharePoint sites, a subset of sites, or not at all. | Fix: Add: 'The Archive management guide lists SharePoint Administrator or Global Administrator; the Set-SPOSite reference additionally requires the caller to be a SharePoint Online administrator and a site collection administrator.' Cite https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps, which says 'You must be a SharePoint Online administrator and be a site collection administrator to run the cmdlet.' | Source: https://learn.microsoft.com/microsoft-365/archive/archive-manage
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Earlier tenant enablement is at Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive. | Found: Under Storage services, select Archive. ... On the Microsoft 365 Archive panel, in the SharePoint site archive section, select the status toggle | Fix: Set controls[1].ui.path and the rendered path to 'Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > Microsoft 365 Archive > SharePoint site archive', including the omitted panel heading. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-setup
- [supported, minor] Cost and licensing: Budget / cost: Microsoft states that the only way to stop billing is to disconnect the payment method, with a reference to controls row 4. | Found: The only way to stop billing is to disconnect the payment method. | Fix: Remove '(controls row 4)' from the sentence. That row controls site-level manual archiving, not billing disconnection. | Source: https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node
- [supported, minor] controls[6].api and note; Governance controls table / command: POST /v1.0/security/auditLog/queries creates an audit query that can filter for FileArchived. | Found: POST https://graph.microsoft.com/v1.0/security/auditLog/queries ... operationFilters | String collection | The name of the user or admin activity. | Fix: Keep the call unchanged and add to controls[6].note and the rendered note: 'For Microsoft Graph, set the request-body operationFilters property to ["FileArchived"].' | Source: https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0
- [supported, minor] Open questions: Graph APIs / availability: The Graph driveItem unarchive API is documented in beta. | Found: APIs under the /beta version in Microsoft Graph are subject to change. ... Unarchive a driveItem. | Fix: Add https://learn.microsoft.com/graph/api/driveitem-unarchive?view=graph-rest-beta to sources for the unarchive API mentioned in Open questions. | Source: https://learn.microsoft.com/graph/api/driveitem-unarchive?view=graph-rest-beta
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The archived-storage monitoring control required by the checklist is represented in the controls table. | Found: Checklist: 'Run Get-SPOSite on busy sites and read ArchivedFileDiskUsed to track archived storage per site.' The table covers service enablement, manual archiving, budgets and audit, but not archived-storage reporting. | Fix: Remove the checklist bullet 'Run Get-SPOSite on busy sites and read ArchivedFileDiskUsed to track archived storage per site.' Keep the supported explanatory sentence in Governance controls.
- [contradicted, minor] front matter: impact; rationale: impact / consistency: Medium impact fits the stated default behaviour change for editors and readers in Archive-enabled tenants. | Found: impact: medium. Rationale: 'every editor sees a new Archive action and every reader may meet archived files'. The standard defines high as 'most users, or a change to default behaviour'. | Fix: Set impact to 'high' and replace its rationale with: 'High. In tenants that run Microsoft 365 Archive, every editor sees a new Archive action and every reader may meet archived files; tenants without Archive see nothing.'
-->
