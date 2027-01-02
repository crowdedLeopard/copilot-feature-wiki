---
kind: "concept"
title: "Microsoft 365 Archive: what moves to cold storage, what it costs and who can archive"
slug: "m365-archive"
summary: "Microsoft 365 Archive is a cold storage tier inside SharePoint for inactive sites and files, billed pay-as-you-go per GB. Administrators use it to decide which content leaves active storage quota and Copilot, and who may archive."
created: "2026-12-05"
updated: "2026-12-05"
version: 3
tags: ["m365-archive","sharepoint","sharepoint-advanced-management","pay-as-you-go","data-lifecycle-management","retention","cost-management","powershell"]
covers: []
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
  - title: "Archive states in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-states"
    kind: "learn"
  - title: "End user experience in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-end-user"
    kind: "learn"
  - title: "Frequently asked questions about Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-faq"
    kind: "learn"
  - title: "Manage inactive files policy with SharePoint Advanced Management (preview)"
    url: "https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "Set up and manage pay-as-you-go billing in the Billing node of the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
  - title: "Set-SPOSiteArchiveState"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    kind: "learn"
  - title: "site: archive"
    url: "https://learn.microsoft.com/graph/api/site-archive?view=graph-rest-beta"
    kind: "learn"
  - title: "Common settings for retention policies and retention label policies"
    url: "https://learn.microsoft.com/purview/retention-settings"
    kind: "learn"
  - title: "New-SPOFileArchivePolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/new-spofilearchivepolicy"
    kind: "learn"
related: ["sharepoint-advanced-management-inactive-files-policy","microsoft-purview-archive-sharepoint-files-under-retention-policies","sharepoint-site-attestation","retention","copilot-credits","backup-and-recovery","auditing"]
controls:
  - governs: "Whether Microsoft 365 Archive is on and billed for the tenant (Billing node)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Archive > Connect a policy > Connection status"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "For new configurations after October 2026; connecting the policy turns on Archive. SharePoint Administrator or Global Administrator."
  - governs: "Whether Microsoft 365 Archive is on for SharePoint sites (earlier setup flow)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive > status toggle"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "For tenants that turned Archive on through the earlier pay-as-you-go services flow; turn it off in the same place."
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
    note: "-ArchiveState Active reactivates. For reactivation, continue to Reactivate on the Archive pane. The cmdlet needs SharePoint administrator and site collection administrator rights."
  - governs: "Whether users can archive files manually anywhere in the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowFileArchive $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "Overrides the site setting. Admin-defined policies can still archive files, and archived files can still be reactivated."
  - governs: "Whether users can archive files manually on one site"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site_url> -AllowFileArchive $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "Existing archived files on the site can still be reactivated."
  - governs: "Whether new sites allow manual file archiving"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowFileArchiveOnNewSitesByDefault $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "True by default; the value is copied to each new site's AllowFileArchive property."
  - governs: "Where users are sent to request reactivation of archived content"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -ArchiveRedirectUrl <url>"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-end-user"
    note: "Shows a Request to reactivate button. In a multi-geo tenant, set it in each geo location."
  - governs: "Scope, inactivity threshold and simulation mode of an inactive files policy"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "New-SPOFileArchivePolicy -Name <name> -PolicyType SelectedSites -LastAccessDateCriteria <months> -IsWhatIfMode $true"
      docs: "https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files"
    note: "Preview, PowerShell only. Needs a SharePoint Advanced Management entitlement. Threshold 6 to 48 months; the preview guide says the default is 24 months, the cmdlet reference says 18. AllSites is the tenant-wide type."
  - governs: "Whether an inactive files policy runs"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOFileArchivePolicy -PolicyId <policy ID> -State Active"
      docs: "https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files"
    note: "Preview. -State Inactive stops the policy without reactivating files it archived."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-05"
    note: "New concept page: how Microsoft 365 Archive works, what the archive meter charges, and the admin centre and PowerShell controls for site, file and policy archiving."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 126 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: a billing policy budget does not stop Archive or its billing at 100%; SharePoint Storage marked as public preview; site reactivation and earlier-flow toggle paths completed; two checklist items without controls removed."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 118 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: Purview archiving of retained SharePoint files now states its Microsoft 365 E5 licence; folder archiving limited to 20,000 items; the differing 24- and 18-month policy defaults noted; site reactivation price question extended."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 148 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 128 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 146 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 130 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 130
  confirmed: 130
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4f401a2485ad68cf41496d48c30eacee"
---

## What it is

Microsoft 365 Archive is a cold storage tier within SharePoint for inactive sites and files. Archived content stays in SharePoint under the same compliance features, but nobody can open it until it is reactivated, and it no longer consumes the tenant's active storage quota.

### Three ways content is archived

- **Site archive.** A SharePoint Administrator or Global Administrator archives whole sites from the SharePoint admin center, PowerShell or Microsoft Graph. Everything in the site is archived: libraries, lists and list data, permissions and metadata. For a group-connected site only the site is archived and the rest of the group stays active; archiving a team in Teams is a separate feature.
- **File archive.** Users with edit permissions archive individual files, or all files in a folder containing at most 20,000 items, on sites where file-level archive is enabled. File-level archiving is enabled by default for all SharePoint sites when Microsoft 365 Archive is enabled.
- **Policy archive.** SharePoint Advanced Management inactive files policies (preview, PowerShell only) archive files by their last human access date. Microsoft Purview retention policies or labels can also archive supported retained SharePoint files; this file-level archive action requires a Microsoft 365 E5 licence ([Archiving retained SharePoint files](https://learn.microsoft.com/purview/retention-settings#archiving-retained-sharepoint-files)). See [the Purview briefing](/features/microsoft-purview-archive-sharepoint-files-under-retention-policies/).

### Archive states

| State | What it means |
|---|---|
| Recently archived | The first seven days; reactivation is instantaneous |
| Archived | From day seven; reactivation can take up to 24 hours |
| Reactivating | A reactivation from Archived is in progress |

Any user with read access to an archived file can reactivate it; administrators reactivate sites from the SharePoint admin center. A reactivated site returns with the permissions and metadata it had before. The linked Azure subscription is used only for billing: SharePoint keeps archived content in its own cold tier, and archiving does not move content out of its site's geography.

## Why it matters

Archive lets an organisation move content it must keep but no longer uses out of active storage and out of Copilot, while Purview keeps working on it. Microsoft states that archived content isn't used by Microsoft Copilot, while Purview Content Search, eDiscovery and end-user search still find it. Archiving is therefore a lever on both storage cost and Copilot relevance, and it also means users lose Copilot answers from any site an administrator archives.

Turning the tier on is not only a site decision. Once Microsoft 365 Archive is enabled, file-level archive is on for every SharePoint site and users with edit permissions see an **Archive** action, unless an administrator removes it with the PowerShell settings in the table. Nobody can open a file a user archives until someone with read access reactivates it, and several Microsoft 365 apps handle archived files poorly, so expect support calls in a tenant that enables Archive for site archiving and leaves file archiving at its default.

## Cost and licensing

The setup page's licensing prerequisite is pay-as-you-go billing: an Azure subscription linked in the Microsoft 365 admin center, with Archive billed on the number of GB archived.

- **Rate.** $0.05/GB/month (shown on the invoice as $0.00167/GB/day), against $0.20/GB/month for Microsoft 365 SharePoint Storage (public preview), per the [pay-as-you-go pricing page](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services). Education organisations are billed $0.02/GB/month, measured against pooled storage.
- **When it is charged.** Only when archived plus active SharePoint storage exceeds the tenant's included or licensed storage capacity. A multi-geo tenant is measured against the tenant quota, not each geo's.
- **Reactivation.** The pay-as-you-go pricing page states no reactivation fee for Microsoft 365 Archive; the SharePoint fee was eliminated on 31 March 2025. That change does not apply to OneDrive: archived unlicensed OneDrive accounts are a separate service at $0.05/GB/month plus $0.60/GB reactivated.
- **Discounts.** The Azure consumption discount applies to storage services; the Microsoft Azure Consumption Commitment does not.
- **Budgets.** A billing policy created in the Billing node can carry a budget with alert percentages (100% by default). Reaching 100% of the billing policy budget does not stop the service or billing. [Copilot Credits](/concepts/copilot-credits/) explains pay-as-you-go billing policies.
- **Automation.** Inactive files policies need a SharePoint Advanced Management entitlement; Microsoft describes its site lifecycle management feature as a separately licensed offering.

## Risks and limits

- **File archive does not shrink a site.** Archived files still count towards the site's storage and quota; only the tenant-level split between active and archived storage changes. File archiving cannot rescue a site that is at its quota.
- **Hiding the Archive action does not stop policies.** `-AllowFileArchive $false` removes the user action only; inactive files policies still archive eligible files.
- **App support is incomplete.** Word and PowerPoint for the web, the Teams, OneDrive and SharePoint mobile apps, the OneDrive sync client on macOS and older Windows, and Office desktop apps not updated since 1 March 2026 may fail on archived files.
- **120-day lock.** A reactivated file cannot be archived again, manually or by policy, for 120 days.
- **Billing failure.** If Archive is turned off or its billing is unhealthy, new archive actions are blocked and archived content counts as active storage, which can push the tenant over quota.
- **Last access date lags.** Inactive files policies use a last human access date that can take up to 30 days to update, is not updated by AI agent, application or script access, and may be incomplete before July 2025, so a file in use can qualify.
- **Teams channel sites.** The SharePoint admin center refuses to archive a site with private or shared channel sites; PowerShell and Graph archive the main site and leave the channel sites active.
- **Unsupported content.** Hub sites must be unregistered first; publishing sites, channel sites and some legacy templates cannot be archived; OneNote, SharePoint pages and SharePoint agents cannot be archived as files.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive is on and billed for the tenant (Billing node)</strong><br><small>Tenant</small><br><small class="controls__note">For new configurations after October 2026; connecting the policy turns on Archive. SharePoint Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Archive › Connect a policy › Connection status <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive is on for SharePoint sites (earlier setup flow)</strong><br><small>Tenant</small><br><small class="controls__note">For tenants that turned Archive on through the earlier pay-as-you-go services flow; turn it off in the same place.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Storage services › Archive › SharePoint site archive › status toggle <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Archiving or reactivating a site</strong><br><small>Site</small><br><small class="controls__note">-ArchiveState Active reactivates. For reactivation, continue to Reactivate on the Archive pane. The cmdlet needs SharePoint administrator and site collection administrator rights.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Active sites › site › Archive <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSiteArchiveState -Identity &lt;site_url&gt; -ArchiveState Archived</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can archive files manually anywhere in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Overrides the site setting. Admin-defined policies can still archive files, and archived files can still be reactivated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowFileArchive $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can archive files manually on one site</strong><br><small>Site</small><br><small class="controls__note">Existing archived files on the site can still be reactivated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site_url&gt; -AllowFileArchive $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new sites allow manual file archiving</strong><br><small>Tenant</small><br><small class="controls__note">True by default; the value is copied to each new site's AllowFileArchive property.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowFileArchiveOnNewSitesByDefault $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Where users are sent to request reactivation of archived content</strong><br><small>Tenant</small><br><small class="controls__note">Shows a Request to reactivate button. In a multi-geo tenant, set it in each geo location.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -ArchiveRedirectUrl &lt;url&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-end-user" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Scope, inactivity threshold and simulation mode of an inactive files policy</strong><br><small>Site</small><br><small class="controls__note">Preview, PowerShell only. Needs a SharePoint Advanced Management entitlement. Threshold 6 to 48 months; the preview guide says the default is 24 months, the cmdlet reference says 18. AllSites is the tenant-wide type.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-SPOFileArchivePolicy -Name &lt;name&gt; -PolicyType SelectedSites -LastAccessDateCriteria &lt;months&gt; -IsWhatIfMode $true</code> <a href="https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an inactive files policy runs</strong><br><small class="controls__note">Preview. -State Inactive stops the policy without reactivating files it archived.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOFileArchivePolicy -PolicyId &lt;policy ID&gt; -State Active</code> <a href="https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** SharePoint Administrator or Global Administrator sets up Archive and archives sites. `Set-SPOSiteArchiveState` also needs the caller to be a site collection administrator. The Graph beta endpoints [site: archive](https://learn.microsoft.com/graph/api/site-archive?view=graph-rest-beta) (`POST /sites/{site-id}/archive`, permission Sites.Archive.All) and site: unarchive do the same from an app.

**How the file controls interact.** The tenant `-AllowFileArchive` setting overrides the site setting of the same name; `-AllowFileArchiveOnNewSitesByDefault` is copied to each new site's `-AllowFileArchive` when the site is created. None of the three stops policy archiving or reactivation of files already archived.

**Inactive files policies.** Creating a policy does not activate it, and an active policy with `IsWhatIfMode` set to `$true` only reports. `Get-SPOFileArchivePolicyReport` returns run history for the preceding 12 months.

**Watching it.** Archived sites are listed on the **Archived sites** page in the SharePoint admin center. The audit log records **Archived file** (`FileArchived`), with the policy ID when a policy archived the file. `Get-SPOSite` returns `ArchivedFileDiskUsed` for a site.

## What to check

- Check whether Microsoft 365 Archive is connected to a billing policy under Billing > Pay-as-you-go > Services, or switched on in the earlier Org settings flow.
- Compare active plus archived SharePoint storage with the tenant quota to see whether the archive meter will charge at all.
- Decide whether users should see the Archive action, and set `-AllowFileArchive` and `-AllowFileArchiveOnNewSitesByDefault` before enabling Archive.
- Set `-ArchiveRedirectUrl` in each geo so users who meet an archived site have somewhere to ask for it back.

## Open questions

- The `Set-SPOSiteArchiveState` reference still says reactivations after seven days will be charged, while the pricing page says the SharePoint reactivation fee ended on 31 March 2025: which applies to site reactivation? The Manage Microsoft 365 Archive guide also describes a reactivation confirmation showing an estimated price; the pricing page says the SharePoint fee ended on 31 March 2025.
- Will the user Archive action and the reactivation request link get an admin centre setting, or stay PowerShell-only?
- Will inactive files policies get an admin centre or API surface beyond the planned SharePoint Admin Agent support?

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: Unsupported content / applicability: Channel sites cannot be archived. | Found: Publishing sites, channel sites, and some legacy site template types aren't available to archive with Microsoft 365 Archive. | Fix: Replace the channel-site exclusion with: 'The overview lists channel sites as unsupported, but the Manage guide documents separate PowerShell archiving and reactivation of shared and private channel sites in public preview for Worldwide tenants.' Cite https://learn.microsoft.com/microsoft-365/archive/archive-manage#archive-or-reactivate-shared-and-private-channel-sites-preview. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-overview
- [supported, minor] controls[0].note; Governance controls table / behaviour: Connecting the billing policy turns on Archive in the new setup flow. | Found: Connecting the policy turns on Archive in this flow. | Fix: Append to controls[0].note and its rendered note: 'The overview gives different GCC instructions: after connecting the billing policy, enable SharePoint Site Archive from the Settings page.' The differing guidance is at https://learn.microsoft.com/microsoft-365/archive/archive-overview. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-setup
- [supported, minor] controls[1].ui; Governance controls table; What to check / admin-path: The earlier enablement path is Microsoft 365 admin center > Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive > status toggle. | Found: Under Storage services, select Archive. On the Microsoft 365 Archive panel, in the SharePoint site archive section, select the status toggle | Fix: Set controls[1].ui.path and the rendered path to 'Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > Microsoft 365 Archive > SharePoint site archive > status toggle'. The missing Microsoft 365 Archive panel name is a heading, not an intervening choice. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-setup
- [supported, minor] Governance controls: Roles; sources / command: The Graph beta site unarchive endpoint can reactivate a site from an application. | Found: Unarchive an archived SharePoint site. ... Application | Sites.Archive.All | Sites.FullControl.All ... POST /sites/{site-id}/unarchive | Fix: Add https://learn.microsoft.com/graph/api/site-unarchive?view=graph-rest-beta to sources for the existing application-based site reactivation statement. This is the supporting page relied on in this check that is missing from the page's citations. | Source: https://learn.microsoft.com/graph/api/site-unarchive?view=graph-rest-beta
-->
