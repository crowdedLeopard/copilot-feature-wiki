---
title: "Microsoft Purview: allow version trimming for content under retention in SharePoint and OneDrive"
slug: "microsoft-purview-data-lifecycle-management-enable-version-trimming-for-data-covered-by-re"
roadmapId: 575284
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans a Purview setting that would let SharePoint trim file versions on OneDrive and SharePoint content under retention policies. An admin would turn it on; notice MC1574655 sets no act-by date."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "For organisation-wide, location-wide or include/exclude retention policies, the licences in the Microsoft Purview service description provide user rights, with SharePoint Plan 2 also listed for SharePoint or OneDrive for Business locations. A licence or meter specific to this setting is not yet published."
audiences: ["compliance","m365-admin","service-owner"]
tags: ["purview","data-lifecycle-management","retention","sharepoint","onedrive","governance","powershell","version-history","sharepoint-advanced-management"]
sources:
  - title: "Microsoft 365 Roadmap item 575284"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=575284"
    kind: "roadmap"
  - title: "MC1574655: Microsoft Purview | Data Lifecycle Management - Support version trimming for retained data in OneDrive and SharePoint"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1574655"
    kind: "message-center"
  - title: "Overview of version history limits for document libraries and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/document-library-version-history-limits"
    kind: "learn"
  - title: "Trim existing versions"
    url: "https://learn.microsoft.com/sharepoint/trim-versions"
    kind: "learn"
  - title: "FAQs"
    url: "https://learn.microsoft.com/sharepoint/faqs-for-versions"
    kind: "learn"
  - title: "Learn about retention for SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/retention-policies-sharepoint"
    kind: "learn"
  - title: "Set default organization version limits for new document libraries and OneDrive accounts"
    url: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    kind: "learn"
  - title: "SharePoint storage management"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-storage-planning"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Set-RetentionCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-retentioncompliancepolicy"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-lifecycle-management-hard-delete-capability-for-onedrive-and-sharep","microsoft-purview-data-lifecycle-management-archive-sharepoint-files-under-retention","purview-retention-last-accessed-sharepoint-onedrive","backup-and-recovery","ediscovery"]
controls:
  - governs: "Whether SharePoint may trim versions of files covered by a retention policy"
    scope: "other"
    ui: null
    api: null
    note: "Planned per the roadmap as a policy-scoped setting. Learn documents no path or call for it at the time of writing (December 2026)."
  - governs: "Default version history limits for new document libraries and OneDrive accounts"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Version history limits > Automatically"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    note: "Today's alternative. Applies to new libraries only, does not trim existing versions and is ignored for items under a retention policy. Manual limits use -MajorVersionLimit and -ExpireVersionsAfterDays."
  - governs: "Trimming existing versions across the tenant (public preview)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "New-SPOTenantApplyFileVersionPolicyJob -TrimVersions"
      docs: "https://learn.microsoft.com/sharepoint/trim-versions"
    note: "Needs a SharePoint Advanced Management or Copilot licence. Retained or held versions get an expiration date instead of being deleted. For Multi-Geo tenants, run what-if analysis and trimming separately for each geo."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-09"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-11-20"
    note: "First briefing: planned Purview setting to permit version trimming under retention, with today's version-limit and trim controls."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Correction: narrowed the retention licence statement to policies without adaptive scopes, removed the audit-log checklist step and extended the version-limits path to Automatically."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-11-24"
    note: "Preview target moved from November to December CY2026 in the roadmap record; Learn still does not describe the setting, and the version-limit and trim controls were re-checked."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Roadmap targets moved to January (preview) and February CY2027 (GA); added notice MC1574655 and its 15 February 2027 act-by date (now act-now); noted the Multi-Geo trimming rule and the Learn pages' differing statements on tenant-level trimming."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-09"
    note: "Notice MC1574655 now sets no act-by date and moves rollout to January–March 2027, so the action is now review; Learn still does not describe the setting, and the version-limit and trim controls were re-checked."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
version: 5
verification:
  status: "verified"
  date: "2026-12-28"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 73
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9ceec61baff3ae627ad92cacb07305a9"
---

## What's changing

Microsoft plans a setting in Microsoft Purview Data Lifecycle Management that would let SharePoint's version management trim file versions in OneDrive and SharePoint even where retention policies apply. The roadmap item calls it a policy-scoped setting that "essentially overrides the default behavior where all versions are retained", says admins with appropriate Purview RBAC can enable it, and says that when turned on, versions would be trimmed "per the defined limits except for specific protected cases".

Microsoft Learn does not describe this setting yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Learn does document today's behaviour: for items under a retention policy or an eDiscovery hold, the document library's version limits are ignored until the retention period is reached or the hold is released. The SharePoint versions FAQ puts it as "the retention setting always wins".

The record lists the status as In development, with preview targeted for January CY2027 and general availability for February CY2027, on Worldwide (Standard Multi-Tenant) and Web. These are Microsoft's targets. Microsoft's notice MC1574655, last updated on 9 December 2026, gives public preview rolling out from early January 2027 to mid-February 2027, and general availability (global) from mid-February 2027 to mid-March 2027. The notice sets no act-by date and points administrators to the Trim existing versions guide on Microsoft Learn.

## Why it matters

Retained file versions are a storage cost that today's version limits do not reduce. Learn says that for items under a retention policy, old versions aren't automatically purged and users are prevented from deleting versions. The roadmap presents this setting as a way to reclaim that storage without removing the retention policy.

The roadmap describes the setting as one an admin turns on, so on that description nothing changes for retained content until someone enables it. The decision it brings is whether the storage saved is worth permitting deletion of versions a retention policy would otherwise keep. Versions SharePoint trims today do not come back: Learn says versions deleted by trimming jobs bypass the recycle bin and can't be recovered unless the data was previously backed up.

## Risk assessment

**Data exposure**
- No new data access is described. The change is to deletion: Learn says versions deleted by trimming jobs are permanently deleted and can't be recovered unless previously backed up, for example with Microsoft 365 Backup.
- The roadmap says legal-hold and records promises stay intact through "specific protected cases", which Microsoft has not yet listed. Today Learn says version deletion on documents marked as records is blocked; do not assume the protected cases match any list you hold.

**Security & identity**
- The roadmap says admins with appropriate Purview RBAC enable the setting; the role is not yet named. Whoever holds it could permit deletion of versions that retention currently keeps, so treat it as a compliance-sensitive assignment once it is known.

**Autonomy & actions**
- Once enabled, the roadmap says SharePoint's version management would trim versions "per the defined limits". Content that is exempt from those limits today because of a retention policy could then be trimmed without a decision per file.

**Change & support**
- Today a trim job that meets a version under a retention policy or eDiscovery hold stamps an expiration date on it instead of deleting it. How the setting changes that is not yet documented, so expect questions from records owners and users about versions missing from retained files.

## Cost and licensing

**Licence.** For organisation-wide, location-wide or include/exclude retention policies, the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Microsoft 365 E5/A5/G5/E3/A3/G3 and Business Premium among the licences providing user rights, with SharePoint Plan 2 also listed where the retention policy location is SharePoint or OneDrive for Business. Where the retention policy uses an adaptive policy scope, the same page requires one of a narrower list, including Microsoft 365 E5/A5/G5. The roadmap describes this setting as scoped to a retention policy, so that is the closest published licensing statement. A licence specific to this setting is not yet published.

**Meter.** The roadmap names no meter, and Microsoft publishes none for this setting at the time of writing (December 2026).

**Related requirement.** Tenant-level trimming of existing versions, in public preview, requires a SharePoint Advanced Management licence or Copilot licence, per [Trim existing versions](https://learn.microsoft.com/sharepoint/trim-versions). Learn states that for that trimming feature and does not say whether it applies to this setting.

**Indirect costs.** Admin time to agree the protected content with records and legal owners, and to estimate the saving. The tenant-level what-if analysis returns impact for both SharePoint sites and OneDrive accounts, and Learn's storage guidance notes that OneDrive savings don't free SharePoint capacity when those services have separate quotas. No storage saving figure is published for this setting.

## Scope

- **Workloads:** OneDrive and SharePoint content covered by retention policies, per the roadmap title and description.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant) and Web, as the roadmap record lists them. No other cloud is listed on the record; that is not a statement that it is unavailable.
- **Roles:** The roadmap says "appropriate Purview RBAC". The specific role is not yet documented.
- **Rollout:** The roadmap record targets preview for January CY2027 and general availability for February CY2027. Notice MC1574655 gives public preview from early January 2027 to mid-February 2027, and general availability (global) from mid-February 2027 to mid-March 2027.
- **Policy scope:** The roadmap calls it policy-scoped. Which policy types and locations it attaches to are not yet documented.

## Governance guidance

### Before rollout
- Read the Trim existing versions guide that Microsoft's notice MC1574655 points administrators to; the notice sets no act-by date.
- Record the current organisation version history limits in the SharePoint admin center (Settings > Version history limits). Learn gives the default as Manual with a 500 major version count limit and no expiration.
- Agree with records and legal owners which retained content must keep every version, since the roadmap's protected cases are not yet defined.
- Estimate the storage at stake with the what-if analysis for tenant-level trimming, if you hold a SharePoint Advanced Management or Copilot licence.
- Confirm your backup position for SharePoint and OneDrive versions, because trimmed versions are permanently deleted.

### At rollout
- Read the Learn page for the setting when it is published, and confirm the protected cases, the role required and the policy scope before turning it on.
- Enable it first on the narrowest retention policy scope the setting allows, and check the result before widening.
- Limit who holds the Purview role that can enable it, once Microsoft names it.

### After rollout
- Compare SharePoint and OneDrive storage use before and after, and report the saving to the finance owner.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether SharePoint may trim versions of files covered by a retention policy</strong><br><small class="controls__note">Planned per the roadmap as a policy-scoped setting. Learn documents no path or call for it at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default version history limits for new document libraries and OneDrive accounts</strong><br><small>Tenant</small><br><small class="controls__note">Today's alternative. Applies to new libraries only, does not trim existing versions and is ignored for items under a retention policy. Manual limits use -MajorVersionLimit and -ExpireVersionsAfterDays.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Version history limits › Automatically <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Trimming existing versions across the tenant (public preview)</strong><br><small>Tenant</small><br><small class="controls__note">Needs a SharePoint Advanced Management or Copilot licence. Retained or held versions get an expiration date instead of being deleted. For Multi-Geo tenants, run what-if analysis and trimming separately for each geo.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-SPOTenantApplyFileVersionPolicyJob -TrimVersions</code> <a href="https://learn.microsoft.com/sharepoint/trim-versions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The first row is the control this briefing is about, and Microsoft Learn documents neither an admin path nor a call for it at the time of writing (December 2026); the retention policy cmdlet Set-RetentionCompliancePolicy has no version trimming parameter. The other two rows are today's controls. They do not override retention: Learn says version limits are ignored for items under a retention policy, and a trim job stamps an expiration date on such versions instead of deleting them.

Organisation-level limits apply only to new libraries and new OneDrive accounts, and do not trim existing versions. Learn says global and SharePoint admins in Microsoft 365 can set them at the organisation level, and that a SharePoint Administrator can queue trim jobs. Tenant-level trimming is in public preview, allows one job per tenant at a time, excludes read-only, locked and archived sites and sites with broken version policy inheritance, and for Multi-Geo tenants is run separately for each geo location.

The two Learn pages differ: [Set default organization version limits](https://learn.microsoft.com/sharepoint/set-default-org-version-limits) still says the ability to trim existing versions at the organisation level is not supported, while [Trim existing versions](https://learn.microsoft.com/sharepoint/trim-versions) documents tenant-level trimming in public preview.

## Open questions

- Which "specific protected cases" will the setting exclude: eDiscovery holds, records, labelled items or others? Watch the Learn page on retention for SharePoint and OneDrive and notice MC1574655.
- Which Purview role enables it, where does the setting sit in the retention policy or Data Lifecycle Management settings, and will Set-RetentionCompliancePolicy or another cmdlet gain a parameter for it?
- Will it apply to versions already held in the Preservation Hold library, or only to versions created after it is enabled?
- Does it require a SharePoint Advanced Management or Copilot licence, as tenant-level trimming does, or only the retention policy licences?
- Are trims made under this setting audited as the version deletion events Learn lists today?

<!-- rationale
risk: Low. Left alone, today's behaviour continues: Microsoft Learn says version limits are ignored for items under a retention policy. The risk sits in enabling it, because trimmed versions are permanently deleted.
cost: Low. The only costs the sources show are admin time and a possible storage saving. Microsoft has not published a separate licence or meter for this setting; the Purview service description lists the licences that provide retention policy user rights.
impact: Low. Compliance and SharePoint administrators configure it. Users would notice only if an older version they expected to restore had been trimmed.
-->
