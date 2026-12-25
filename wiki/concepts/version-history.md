---
kind: "concept"
title: "Version history limits: how many file versions SharePoint and OneDrive keep, and who trims them"
slug: "version-history"
summary: "Version history limits decide how many earlier versions of each file a SharePoint document library or OneDrive account keeps, and for how long. Administrators use them, and trim jobs, to balance restore options against storage quota."
created: "2026-12-09"
updated: "2026-12-09"
version: 2
tags: ["version-history","sharepoint","onedrive","data-lifecycle-management","retention","powershell","admin-controls","cost-management"]
covers: []
sources:
  - title: "Overview of version history limits for document libraries and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/document-library-version-history-limits"
    kind: "learn"
  - title: "Set default organization version limits for new document libraries and OneDrive accounts"
    url: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    kind: "learn"
  - title: "Set version limits for a site"
    url: "https://learn.microsoft.com/sharepoint/site-version-limits"
    kind: "learn"
  - title: "Set version limits for individual document library"
    url: "https://learn.microsoft.com/sharepoint/library-version-limits"
    kind: "learn"
  - title: "Plan version storage on document libraries"
    url: "https://learn.microsoft.com/sharepoint/plan-version-storage"
    kind: "learn"
  - title: "Trim existing versions"
    url: "https://learn.microsoft.com/sharepoint/trim-versions"
    kind: "learn"
  - title: "New-SPOTenantApplyFileVersionPolicyJob"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/new-spotenantapplyfileversionpolicyjob"
    kind: "learn"
  - title: "Tutorial: Generate and analyze version usage report for SharePoint site"
    url: "https://learn.microsoft.com/sharepoint/tutorial-generate-version-usage-report"
    kind: "learn"
  - title: "SharePoint storage management"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-storage-planning"
    kind: "learn"
  - title: "SharePoint Online out of storage space"
    url: "https://learn.microsoft.com/troubleshoot/sharepoint/administration/out-of-storage"
    kind: "learn"
  - title: "SharePoint Storage report"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/sharepoint-storage-reports"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Enable and configure versioning for a list or library"
    url: "https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37"
    kind: "docs"
related: ["retention","m365-archive","microsoft-purview-data-lifecycle-management-enable-version-trimming-for-data-covered-by-re","sharepoint-optimizing-version-history-for-lists-and-libraries","onedrive-collaborate-on-markdown-files-with-co-authoring-and-autosave"]
controls:
  - governs: "Default version history limits (Automatic or Manual) for new document libraries and OneDrive accounts"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Version history limits > Automatically"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    note: "Global or SharePoint admin. Applies to new libraries and OneDrive accounts only; does not trim existing versions."
  - governs: "Manual count and expiration limits for new document libraries and OneDrive accounts"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Version history limits > Manually > Delete versions after this period of time"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAutoExpirationVersionTrim $false -MajorVersionLimit <int> -ExpireVersionsAfterDays <int>"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    note: "The Number of major versions box on the same page accepts 100 to 50,000; ExpireVersionsAfterDays 0 means no expiration."
  - governs: "Version limits for specific file types across the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAutoExpirationVersionTrim $false -MajorVersionLimit <int> -ExpireVersionsAfterDays <int> -FileTypesForVersionExpiration <file-types>"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    note: "Microsoft states only PowerShell is currently supported."
  - governs: "Version history limits for a site's new and existing document libraries"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/sharepoint/site-version-limits"
    note: "PowerShell only. Updates to existing libraries run as a background job that can take up to 24 hours."
  - governs: "Version history limits for one document library"
    scope: "other"
    ui:
      surface: "SharePoint"
      path: "library > Settings > Library Settings > Versioning settings"
      docs: "https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37"
    api:
      kind: "powershell"
      call: "Set-SPOListVersionPolicy -Site <site-url> -List <library-name> -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/sharepoint/library-version-limits"
    note: "Library scope. The library settings UI configures the number of versions to retain."
  - governs: "Version storage usage report for a site, used for what-if analysis"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "New-SPOSiteFileVersionExpirationReportJob -Identity <site-url> -ReportUrl <report-url>"
      docs: "https://learn.microsoft.com/sharepoint/tutorial-generate-version-usage-report"
    note: "Deletes nothing; run before a trim job."
  - governs: "Trimming existing versions on a site, library or OneDrive account"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "New-SPOSiteFileVersionBatchDeleteJob -Identity <site-url> -Automatic"
      docs: "https://learn.microsoft.com/sharepoint/trim-versions"
    note: "SharePoint Administrator. Deleted versions bypass the recycle bin. New-SPOListFileVersionBatchDeleteJob targets one library."
  - governs: "Applying the tenant version policy and trimming existing versions across all sites"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "New-SPOTenantApplyFileVersionPolicyJob -TrimVersions"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/new-spotenantapplyfileversionpolicyjob"
    note: "Public preview. Needs a SharePoint Advanced Management or Copilot licence. One job per tenant. -CollectVersionData gathers data for what-if analysis."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-09"
    note: "New concept page explaining SharePoint and OneDrive version history limits, trim jobs, their licensing and controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 84 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: lowered library counts can trim existing versions; versions count towards storage, not as full copies; file-type command gains its limit parameters; library settings path and manual expiration path added; unsupported Purview link and a checklist item removed."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-25"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 102
  confirmed: 102
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "530eb8158b128d6fec31a8032ffa1cb2"
---

## What it is

Every time a file in a SharePoint document library or OneDrive is saved, the previous copy can be kept as a version that users can open or restore. Version history limits are the rules that decide how many of those versions are stored and when older ones are deleted.

### Where limits are set

Limits can be set at organisation, site, library or OneDrive user account level. The organisation default applies to new libraries on sites that have no site-level setting, and to new OneDrive accounts. A site can break inheritance from the organisation default, and a library can break inheritance from its site. Microsoft sets the organisation default to Manual, with a limit of 500 major versions and no expiration.

### Automatic and Manual limits

| Setting | What is kept |
| --- | --- |
| **Automatic** (Microsoft's recommendation) | All versions within a 500 count limit for the first 30 days, then hourly versions from 30 to 60 days, daily versions from 60 to 180 days, and weekly versions beyond 180 days until the 500 limit is reached |
| **Manual, count only** | Up to the set number of major versions per file |
| **Manual, count and expiration** | Up to the set count, and nothing older than the set number of days |

In the admin centre the count can be 100 to 50,000 major versions. Limits can also differ by file type, set in PowerShell only.

### Trim jobs

Changing organisation defaults does not trim existing versions. Lowering a library count limit can gradually delete existing versions when the file is updated. To reduce existing version storage, an administrator queues a background **trim job** on a site, library or OneDrive account, or, in public preview, across the whole tenant. A version storage usage report and a what-if analysis estimate the effect before anything is deleted.

## Why it matters

Versions contribute to SharePoint storage usage, so the limits decide both how far back a user can undo a mistake and how much of the tenant's storage quota version history uses. Microsoft warns that count-only limits can lead to high quota consumption where many files are heavily edited or the limit is set too high, while short expiration limits can leave a file that has not been edited recently with no versions at all.

The limits also interact with compliance. Content under a Microsoft Purview retention policy or eDiscovery hold ignores library limits until the retention period ends or the hold is released, so trimming does not reclaim that storage. See [Microsoft Purview retention](/concepts/retention/).

## Cost and licensing

Version storage counts against SharePoint storage. Microsoft gives the storage quota for every non-EDU organisation as 1 TB plus 10 GB per licence for the eligible plan, plus any Microsoft 365 Extra File Storage add-ons; more storage is bought in one-gigabyte increments. Microsoft names setting file history limits as a way to manage storage.

Tenant-level trimming (public preview) requires a SharePoint Advanced Management licence or a Copilot licence. Microsoft does not document a separate licence for organisation, site or library limits, or for site and library trim jobs.

## Risks and limits

- **Trimmed versions are gone.** Versions removed because they exceed a library limit, or by a trim job, bypass the recycle bin and cannot be recovered from it; recovery depends on a backup such as Microsoft 365 Backup taken beforehand.
- **Organisation changes reach new libraries only.** A new organisation default does not update existing libraries and does not trim existing versions, and can take up to 24 hours to reach new libraries.
- **Lowered counts trim gradually.** When a library's count limit is lowered, up to 20 of the oldest versions are removed each time a new version is created, so storage falls slowly.
- **Expiration changes are not retroactive.** A new library expiration applies to newly created versions only.
- **Values below the UI minimum are possible.** The UI stops at 100 versions and 30 days, but public APIs allow less; Microsoft warns this can cause inadvertent data loss.
- **Retention and records block deletion.** Retention policies and eDiscovery holds override limits; trim jobs stamp an expiration date on such versions instead of deleting them. Version deletion on documents marked as records is blocked.
- **Tenant-level trim skips sites.** Read-only, locked and archived sites, and sites with broken version policy inheritance, are excluded, and only one tenant job runs at a time.
- **OneDrive savings may not free SharePoint space.** Where the services have separate quotas, trimming OneDrive does not free SharePoint capacity.
- **Lists are separate.** The organisation setting covers document libraries only; list versioning is configured on each list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Default version history limits (Automatic or Manual) for new document libraries and OneDrive accounts</strong><br><small>Tenant</small><br><small class="controls__note">Global or SharePoint admin. Applies to new libraries and OneDrive accounts only; does not trim existing versions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Version history limits › Automatically <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Manual count and expiration limits for new document libraries and OneDrive accounts</strong><br><small>Tenant</small><br><small class="controls__note">The Number of major versions box on the same page accepts 100 to 50,000; ExpireVersionsAfterDays 0 means no expiration.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Version history limits › Manually › Delete versions after this period of time <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAutoExpirationVersionTrim $false -MajorVersionLimit &lt;int&gt; -ExpireVersionsAfterDays &lt;int&gt;</code> <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Version limits for specific file types across the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states only PowerShell is currently supported.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAutoExpirationVersionTrim $false -MajorVersionLimit &lt;int&gt; -ExpireVersionsAfterDays &lt;int&gt; -FileTypesForVersionExpiration &lt;file-types&gt;</code> <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Version history limits for a site's new and existing document libraries</strong><br><small>Site</small><br><small class="controls__note">PowerShell only. Updates to existing libraries run as a background job that can take up to 24 hours.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/sharepoint/site-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Version history limits for one document library</strong><br><small class="controls__note">Library scope. The library settings UI configures the number of versions to retain.</small></td><td data-label="Admin UI"><strong>SharePoint</strong><br>library › Settings › Library Settings › Versioning settings <a href="https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOListVersionPolicy -Site &lt;site-url&gt; -List &lt;library-name&gt; -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/sharepoint/library-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Version storage usage report for a site, used for what-if analysis</strong><br><small>Site</small><br><small class="controls__note">Deletes nothing; run before a trim job.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-SPOSiteFileVersionExpirationReportJob -Identity &lt;site-url&gt; -ReportUrl &lt;report-url&gt;</code> <a href="https://learn.microsoft.com/sharepoint/tutorial-generate-version-usage-report" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Trimming existing versions on a site, library or OneDrive account</strong><br><small>Site</small><br><small class="controls__note">SharePoint Administrator. Deleted versions bypass the recycle bin. New-SPOListFileVersionBatchDeleteJob targets one library.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-SPOSiteFileVersionBatchDeleteJob -Identity &lt;site-url&gt; -Automatic</code> <a href="https://learn.microsoft.com/sharepoint/trim-versions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Applying the tenant version policy and trimming existing versions across all sites</strong><br><small>Tenant</small><br><small class="controls__note">Public preview. Needs a SharePoint Advanced Management or Copilot licence. One job per tenant. -CollectVersionData gathers data for what-if analysis.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-SPOTenantApplyFileVersionPolicyJob -TrimVersions</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/new-spotenantapplyfileversionpolicyjob" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Global and SharePoint admins set the organisation limits. The site, library and trim cmdlets are run after connecting as a SharePoint Administrator. Microsoft's overview also says site owners can override limits for sites, libraries and lists they own.

The controls nest: a library setting overrides its site, and a site setting overrides the organisation default for libraries created on that site. `Set-SPOSite -InheritVersionPolicyFromTenant` clears a site's limits so that its new libraries follow the organisation again. In multi-geo tenants the organisation limits are set for each geo.

None of these controls overrides a retention policy, eDiscovery hold or record. Audit events for changes to organisation, site and library limits, report and trim jobs, and version deletions appear in the Microsoft Purview portal.

## What to check

- Review the organisation limits in SharePoint admin center > Settings > Version history limits, or with `Get-SPOTenant`.
- Identify sites and libraries that break inheritance from the organisation default before planning any tenant-wide change.
- Generate a version storage usage report and run a what-if analysis before queuing any trim job.
- Confirm a backup exists for content you intend to trim.
- Confirm your SharePoint Advanced Management or Copilot licensing before relying on tenant-level trimming.

## Open questions

- When will tenant-level trimming leave public preview, and will Microsoft add the throttling limits on job numbers it mentions?
- The organisation limits page says trimming at the organisation level is not supported, while the trim page documents a tenant-level preview: which statement will Microsoft keep?
- Can site owners set site-level limits themselves, as the overview says, when the site procedure is PowerShell only and connects as a SharePoint Administrator?

<!-- verifier-findings (2026-12-25, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Automatic and Manual limits; controls[2].note / availability: Version limits can differ by file type, presented without a preview qualification. | Found: Apply the version history limits to a set of file types so that they no longer follow the default version history limits. ... This feature is currently in preview and may not be available in your tenant. | Fix: Append 'The Set-SPOTenant reference marks file-type overrides as preview and says they may not be available in your tenant.' to controls[2].note and its rendered table note, and add the same qualification after the file-type sentence in What it is. | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant
- [supported, minor] Cost and licensing; controls[7].note; What to check / licensing: Tenant-level trimming requires a SharePoint Advanced Management or Copilot licence. | Found: Tenant-level version trimming is currently in preview and requires a Copilot license. ... Prerequisites and limitations ... Requires a SharePoint Advanced Management license or Copilot license. | Fix: After the tenant-trimming licensing sentence, add 'The introduction to Trim existing versions names only Copilot, while its prerequisites and the cmdlet reference allow SharePoint Advanced Management or Copilot.' | Source: https://learn.microsoft.com/sharepoint/trim-versions
- [supported, minor] Governance controls: site, library and trim cmdlet roles / role: The site, library and trim procedures connect as a SharePoint Administrator. | Found: Connect to SharePoint as a SharePoint Administrator in Microsoft 365. | Fix: After the sentence about connecting as a SharePoint Administrator, add 'The Set-SPOSite reference additionally requires the caller to be a site collection administrator.' The reference at https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite states 'You must be a SharePoint Online administrator and be a site collection administrator to run the cmdlet.' | Source: https://learn.microsoft.com/sharepoint/site-version-limits
- [supported, minor] What it is; controls[5].note; Governance controls / behaviour: The opening version-history explanation, report operation and additional site-role detail rely on Microsoft references not listed in the page's sources. | Found: An item or file's version history lets a user see or restore to a previous version | Fix: Add these supporting references to sources: https://learn.microsoft.com/sharepoint/version-overview; https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/new-spositefileversionexpirationreportjob; https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite. | Source: https://learn.microsoft.com/sharepoint/version-overview
-->
