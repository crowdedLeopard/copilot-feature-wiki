---
title: "SharePoint: fewer, consolidated versions when lists and libraries are edited in grid view"
slug: "sharepoint-optimizing-version-history-for-lists-and-libraries"
roadmapId: 511800
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans to consolidate several grid view edits to a SharePoint list item or library file into one version where possible, and says flows will trigger more efficiently. No admin switch is documented; tell list owners and flow makers."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Users need a licence that includes SharePoint; the SharePoint service description lists Lists and Document libraries among features in all plans that include SharePoint. Nothing specific to this change is published."
audiences: ["m365-admin","service-owner","maker","change-adoption"]
tags: ["sharepoint","sharepoint-lists","version-history","power-automate"]
sources:
  - title: "SharePoint: Optimizing Version History for lists and libraries"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511800"
    kind: "roadmap"
  - title: "Version history overview"
    url: "https://learn.microsoft.com/sharepoint/version-overview"
    kind: "learn"
  - title: "Overview of version history limits for document libraries and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/document-library-version-history-limits"
    kind: "learn"
  - title: "Enable and configure versioning for a list or library"
    url: "https://support.microsoft.com/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37"
    kind: "docs"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Generate version storage usage report for a SharePoint site"
    url: "https://learn.microsoft.com/sharepoint/version-storage-report-site"
    kind: "learn"
  - title: "Set-SPOListVersionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spolistversionpolicy"
    kind: "learn"
  - title: "Whether a list or library keeps versions and how many it retains (PowerShell)"
    url: "https://learn.microsoft.com/sharepoint/library-version-limits"
    kind: "learn"
  - title: "Default version history limits for new document libraries in the organisation (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-lifecycle-management-enable-version-trimming-for-data-covered-by-re","sharepoint-lists-refreshed-user-experience","m365-paygo-consumption-based-meter-for-your-extra-sharepoint-storage-needs"]
controls:
  - governs: "Whether grid view edits are consolidated into one version (opt-out switch)"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting documented at the time of writing (December 2026). Behaviour known only from the roadmap item."
  - governs: "Whether a list or library keeps versions and how many it retains"
    scope: "other"
    ui:
      surface: "SharePoint (list or library settings)"
      path: "list or library > Settings > List Settings or Library Settings > Versioning settings"
      docs: "https://support.microsoft.com/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37"
    api:
      kind: "powershell"
      call: "Set-SPOListVersionPolicy -Site $siteUrl -List $libName -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/sharepoint/library-version-limits"
    note: "Set by site owners per list or library. The PowerShell side sets the version policy on a document library, not a list."
  - governs: "Default version history limits for new document libraries in the organisation"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Version history limits"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    note: "Global and SharePoint admins. Configures libraries only; lists are configured individually."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-10-10T22:00:01"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned consolidation of grid view edits into fewer versions, with the existing version history controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-17"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 50
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "365a9a66b6001dac0dcbc5db58f87ca3"
---

## What's changing

Microsoft plans to change how version history is recorded when people edit SharePoint lists and document libraries in grid view (the spreadsheet-style editing view). The roadmap item states that multiple edits will be consolidated into one version "where possible", and that automation rules and flows configured with item-level edits "will also now trigger more efficiently". Microsoft gives the aims as better reliability, less storage and a simpler user experience.

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said which edits are combined, over what time window, how the consolidated version is attributed when several people edit, or whether it can be turned off. It has not stated whether the change is on by default.

The roadmap item is **In development** with a target of **November CY2025**, for General Availability and Targeted Release, on the web, in the Worldwide (Standard Multi-Tenant) cloud. That target has passed and the record still shows In development, so treat the date as out of date rather than as a sign the change has shipped.

## Why it matters

Version history on a list item is what people use to see who changed a value and when, and to restore an earlier one ([Version history overview](https://learn.microsoft.com/sharepoint/version-overview)). If several grid edits collapse into one version, intermediate values may no longer appear as separate versions. For lists used as trackers or registers, that is a change in the trail users rely on, and it needs communicating before people notice it during a restore.

The second effect is on automation. Flows that start when an item is created or modified may run a different number of times once edits are consolidated. Flows that send one notification per change or compare before-and-after values are the ones to test. Microsoft has not stated what happens on arrival, and no source describes a way to opt out, so plan as if the change could reach every grid view user.

## Risk assessment

**Data exposure**
- No change: the roadmap describes fewer versions of existing content, not new access to it.

**Security & identity**
- No change described. Microsoft has not said how a consolidated version records the editor when more than one person edits in grid view; confirm this before relying on version history to attribute changes.

**Autonomy & actions**
- Flows and rules configured with item-level edits are expected to trigger "more efficiently" (roadmap wording). A flow that assumed one run per cell edit may run fewer times. Microsoft Learn documents no setting to keep the previous behaviour at the time of writing (December 2026).

**Change & support**
- Users restoring a list item may find fewer versions than before. Version history limits still apply: when versions exceed a library's limits they are permanently deleted and bypass the recycle bin, and for items under a retention policy or eDiscovery hold the library's versioning limits are ignored ([version history limits overview](https://learn.microsoft.com/sharepoint/document-library-version-history-limits)).

## Cost and licensing

- **Licence.** "To access SharePoint, users in your organization need to be assigned a license that includes SharePoint", and the [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) lists Lists and Document libraries among the features available across all plans that include SharePoint. Microsoft publishes no separate licence, charge or meter for this change.
- **Storage.** The roadmap item says the change reduces storage. The version history limits in the controls table are the existing way to manage how many versions are kept.
- **Indirect cost.** Time for flow owners to test item-triggered flows and for list owners to brief users.

## Scope

- **Who:** anyone who edits SharePoint lists or document libraries in grid view, and owners of flows or rules configured with item-level edits.
- **Where:** web, Worldwide (Standard Multi-Tenant) cloud, per the roadmap record; General Availability and Targeted Release.
- **Roles:** global and SharePoint admins set organisation-level version history limits; site owners can override organisation or site settings by configuring version settings for libraries and lists they own ([version history limits overview](https://learn.microsoft.com/sharepoint/document-library-version-history-limits)).
- **Prerequisites:** none published for this change. Version settings, including whether a version is created on each edit, are set per list and library.

## Governance guidance

### Before rollout
- Identify lists where owners rely on version history to see each individual change, and ask those owners whether consolidated versions would affect that use.
- Ask flow makers to list flows triggered by item creation or modification on lists that are edited in grid view, especially flows that send one notification per change.
- Check versioning settings on those lists (list > Settings > List Settings > Versioning settings) so owners know what they keep today.
- Brief the service desk that fewer versions after grid edits is expected once the change arrives.

### At rollout
- Watch Message center for a post about this roadmap item; it is the likeliest place for the default and timing to be confirmed.
- Test a grid edit of several cells on a test list and record how many versions and flow runs result.

### After rollout
- Compare version storage on a busy site before and after, using New-SPOSiteFileVersionExpirationReportJob to generate a version storage usage report.
- Revisit organisation and library version history limits if the reduction in versions changes how much history you want to keep.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether grid view edits are consolidated into one version (opt-out switch)</strong><br><small>Tenant</small><br><small class="controls__note">No setting documented at the time of writing (December 2026). Behaviour known only from the roadmap item.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a list or library keeps versions and how many it retains</strong><br><small class="controls__note">Set by site owners per list or library. The PowerShell side sets the version policy on a document library, not a list.</small></td><td data-label="Admin UI"><strong>SharePoint (list or library settings)</strong><br>list or library › Settings › List Settings or Library Settings › Versioning settings <a href="https://support.microsoft.com/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOListVersionPolicy -Site $siteUrl -List $libName -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/sharepoint/library-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default version history limits for new document libraries in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global and SharePoint admins. Configures libraries only; lists are configured individually.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Version history limits <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns consolidation off or keeps one version per grid edit at the time of writing (December 2026); the first row records that gap. The other rows are existing version history controls: they decide whether versions are kept and how many, not how grid edits are grouped.

Organisation-level limits can configure version settings on libraries only; list version settings are configured on each list. Organisation-level changes apply to new libraries, and do not update existing libraries or trim existing versions. Set-SPOListVersionPolicy is documented as setting the version policy on a document library. The version storage usage report (New-SPOSiteFileVersionExpirationReportJob) lists every file version on a site and is run after connecting as a SharePoint Administrator.

## Open questions

- Will consolidation be on by default, and will there be a tenant, site or list setting to keep one version per grid edit? Watch Message center and the roadmap item.
- Which grid edits are combined into one version, over what time window, and how is the editor recorded when several people edit the same item?
- Will flows triggered on item modification run once per consolidated version, and can a flow still see each intermediate value?
- Does the change apply to Microsoft Lists and to lists opened in Teams as well as SharePoint on the web?
- What is the new target date, given that November CY2025 has passed and the item still shows In development?

<!-- rationale
risk: Low. The change alters how many versions grid view edits create, not who can see or reach the content; the exposure is a coarser edit trail and flows that may run differently.
cost: Low. Lists and document libraries come with plans that include SharePoint, and Microsoft publishes no separate licence or charge for this change; the cost is time spent checking flows and telling users.
impact: Medium. People who edit lists and libraries in grid view, and owners of flows triggered by item edits, are the ones who notice.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls; Scope: Prerequisites / admin-path: The list or library > Settings > List Settings or Library Settings > Versioning settings UI decides whether a list or library keeps versions as well as how many it retains. | Found: SharePoint in Microsoft 365 requires versioning for Libraries; SharePoint Server allows you to select No Versioning as an option. | Fix: Keep the documented path and its working docs URL, but change controls[1].governs to 'Versioning for lists and version history limits for lists and libraries'. Add to its note: 'In SharePoint in Microsoft 365, Library Settings does not offer No Versioning; that UI option is for SharePoint Server.' Cite https://support.microsoft.com/office/how-versioning-works-in-lists-and-libraries-0f6cd105-974f-44a4-aadb-43ac5bdfd247. Replace the Scope prerequisite sentence with 'Version history settings are configured per list or library; list settings also control whether versions are created.' Narrow the sentence below the table to 'The other rows are existing version history controls: they govern list versioning and version history limits, not how grid edits are grouped.' | Source: https://support.microsoft.com/office/how-versioning-works-in-lists-and-libraries-0f6cd105-974f-44a4-aadb-43ac5bdfd247
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Governance guidance: Before rollout / behaviour: SharePoint flows can start when a list item is created. | Found: When an item is created Triggers the flow when you create an item in a SharePoint list. | Fix: Cite https://learn.microsoft.com/sharepoint/dev/business-apps/power-automate/sharepoint-connector-actions-triggers for the existing item-created and item-modified trigger background in Why it matters, and add that page to sources. | Source: https://learn.microsoft.com/sharepoint/dev/business-apps/power-automate/sharepoint-connector-actions-triggers
-->
