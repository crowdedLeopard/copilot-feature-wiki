---
title: "Microsoft 365 Copilot: column metadata used when a prompt is scoped to a SharePoint library or folder"
slug: "m365-copilot-metadata-understanding-support-for-queries-scoped-to-sharepoint-document-libr"
roadmapId: 516044
topic: "m365-copilot"
products: ["SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "When a user attaches a SharePoint document library or folder, or pastes its URL, Copilot on the web now also reads the library's column values to ground answers. Launched; no admin switch is documented. Check what sensitive columns hold."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Part of Microsoft 365 Copilot. Microsoft says the semantic index is generated for users with a paid Microsoft Copilot license, and that Copilot Chat (Basic) can't use organisational data via Microsoft Graph. No separate licence or charge is published for this feature."
audiences: ["m365-admin","service-owner","security"]
tags: ["m365-copilot","sharepoint","semantic-index","oversharing","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 516044"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516044"
    kind: "roadmap"
  - title: "Semantic indexing for Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoftsearch/semantic-index-for-copilot"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Enable content on a site to be searchable"
    url: "https://learn.microsoft.com/sharepoint/make-site-content-searchable"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Web.NoCrawl Property"
    url: "https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.nocrawl?view=sharepoint-csom"
    kind: "learn"
  - title: "IODataWeb interface"
    url: "https://learn.microsoft.com/javascript/api/sp-odata-types/iodataweb?view=sp-typescript-latest"
    kind: "learn"
  - title: "List.NoCrawl Property"
    url: "https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.list.nocrawl?view=sharepoint-csom"
    kind: "learn"
  - title: "Field.NoCrawl Property"
    url: "https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.field.nocrawl?view=sharepoint-csom"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","oversharing","sharepoint-authoritative-sites"]
controls:
  - governs: "Whether a library's items appear in search, and so are available when the library is attached"
    scope: "site"
    ui:
      surface: "SharePoint site settings"
      path: "library > Settings > Site settings > Site Administration > Site Libraries and lists > Customize library > General Settings > Advanced settings > Search > Allow items from this document library to appear in search results"
      docs: "https://learn.microsoft.com/sharepoint/make-site-content-searchable"
    api: null
    note: "Needs Manage Lists. The List.NoCrawl reference documents a Boolean property but does not describe its effect."
  - governs: "Which columns are excluded from search indexing"
    scope: "site"
    ui:
      surface: "SharePoint site settings"
      path: "site > Settings > Site settings > Search > Searchable columns > Excluded Columns from Search Indexing > Excluded"
      docs: "https://learn.microsoft.com/sharepoint/make-site-content-searchable"
    api: null
    note: "Needs Manage Permissions. Option shows only on sites with the classic publishing feature; otherwise use /_layouts/15/NoCrawlSettings.aspx. Effect on Copilot's scoped queries is not stated."
  - governs: "Whether a site's content is discoverable by Microsoft Copilot and its agent features show"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management. Aimed at organisation-wide discovery; whether it covers an explicitly attached library is not stated."
  - governs: "Tenant-wide switch for column metadata use in library- or folder-scoped Copilot queries"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft describes semantic indexing as automatically enabled and not able to be disabled."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-16T22:57:03"
changes:
  - date: "2026-11-30"
    note: "New briefing: Copilot uses SharePoint column metadata in library- and folder-scoped prompts on the web, with the search settings that govern it."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected after the independent check: removed the unsupported NoCrawl API calls from the three search-setting rows, the claim that column filters in prompts help, and the permissions clause with no matching control."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected after the independent check: the site search setting's automation is no longer shown as not documented; its path and role now sit in the controls notes, which say Microsoft documents Web.NoCrawl and what it decides."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "ea37431c528bf826230a59899f9935b8"
---

## What's changing

When a user attaches a SharePoint document library or folder to a Microsoft 365 Copilot prompt, or provides its URL, Copilot now uses the library's column metadata as well as file content to find and rank what it answers from. Microsoft's semantic indexing page says this applies to queries scoped to a specific library or folder and is available on the web experience.

Microsoft's release notes say that previously Copilot did not use this metadata. In practice, expect answers about an attached library to reflect what its columns record (for example a status or an owner), not only the text inside the files.

The change sits in semantic indexing, which Microsoft describes as automatically enabled and not something that can be disabled. No admin step is described. The roadmap item lists the change as Launched, with a target of November CY2025, for Worldwide (Standard Multi-Tenant) on the Web, at General Availability.

## Why it matters

Column values are now part of what Copilot reasons over when a user points it at a library. Libraries with well-kept columns (status, owner, client, expiry date) should give more precise answers; libraries with stale or wrong values can produce wrong ones. Sensitive values kept in columns (salary bands, case outcomes, risk ratings) can now shape an answer for anyone who can open that library, even when the same fact is not written in the files.

If nobody acts, the behaviour is already live for users who scope prompts this way. Permissions do not change. Search settings now matter more: Microsoft says a site or library must remain searchable for its content and column metadata to be available to Copilot when it is attached.

## Risk assessment

**Data exposure**
- Column values in an attached library now feed Copilot's answer. Microsoft says the index only surfaces results to a user who already has access to the content, so exposure follows library and item permissions. Where those are too broad, see [Oversharing](/concepts/oversharing/).

**Security & identity**
- No change: Microsoft says Copilot presents only data each user can access, using the same data access controls as other Microsoft 365 services.

**Autonomy & actions**
- No change: the feature affects how answers are grounded; Microsoft describes no new action Copilot takes in the library.

**Change & support**
- Users may report different answers for the same prompt once column values count. Libraries excluded from search can return less than users expect, because Microsoft says the site or library must remain searchable for this to work.

## Cost and licensing

Microsoft 365 Copilot licence: Microsoft's semantic indexing page says it generates a semantic index for users with a paid Microsoft Copilot license, and the [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) can't use organisational data via Microsoft Graph, while Microsoft 365 Copilot (Premium) can, and lets users specify the files to focus on.

No meter is documented for this feature at the time of writing (November 2026). The semantic indexing page says indexing doesn't affect storage quotas. The indirect cost is site owners' time to review columns and search settings in the libraries people attach.

## Scope

- **Users:** people who attach a SharePoint document library or folder, or give its URL, in Microsoft 365 Copilot.
- **Platform:** the web experience, per Microsoft's semantic indexing page and the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Prerequisite:** the site or library must remain searchable (Search and offline availability set to allow search).
- **Roles:** changing site or column search settings needs the Manage Permissions permission level; library search settings need Manage Lists. Restricted Content Discovery is managed by SharePoint administrators by default.

## Governance guidance

### Before rollout
- Identify libraries where columns hold sensitive values.
- Check that libraries users rely on are not set to No for **Allow items from this document library to appear in search results**, or the site for **Allow this site to appear in Search results**.
- Ask site owners of key libraries to correct stale or wrong column values, since Copilot now ranks on them.

### At rollout
- Tell Copilot users that attaching a library or folder, or pasting its URL, lets Copilot use its columns.
- Consider Restricted Content Discovery for sites still under permissions review, noting it is aimed at organisation-wide discovery (see [Restricted Content Discovery](/concepts/restricted-content-discovery/)).

### After rollout
- Review helpdesk reports of unexpected answers from scoped prompts and trace them to column values or search settings.
- Repeat the column review when site owners add columns that hold personal or confidential values.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a library's items appear in search, and so are available when the library is attached</strong><br><small>Site</small><br><small class="controls__note">Needs Manage Lists. The List.NoCrawl reference documents a Boolean property but does not describe its effect.</small></td><td data-label="Admin UI"><strong>SharePoint site settings</strong><br>library › Settings › Site settings › Site Administration › Site Libraries and lists › Customize library › General Settings › Advanced settings › Search › Allow items from this document library to appear in search results <a href="https://learn.microsoft.com/sharepoint/make-site-content-searchable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which columns are excluded from search indexing</strong><br><small>Site</small><br><small class="controls__note">Needs Manage Permissions. Option shows only on sites with the classic publishing feature; otherwise use /_layouts/15/NoCrawlSettings.aspx. Effect on Copilot's scoped queries is not stated.</small></td><td data-label="Admin UI"><strong>SharePoint site settings</strong><br>site › Settings › Site settings › Search › Searchable columns › Excluded Columns from Search Indexing › Excluded <a href="https://learn.microsoft.com/sharepoint/make-site-content-searchable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a site's content is discoverable by Microsoft Copilot and its agent features show</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management. Aimed at organisation-wide discovery; whether it covers an explicitly attached library is not stated.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for column metadata use in library- or folder-scoped Copilot queries</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft describes semantic indexing as automatically enabled and not able to be disabled.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide or per-user switch for column metadata use in scoped queries at the time of writing (November 2026); semantic indexing is described as an improvement to Microsoft 365 Search that can't be disabled. The controls that bear on it are SharePoint's search settings. At site level, the setting is in SharePoint site settings at site > Settings > Site settings > Search > Search and offline availability > Indexing Site Content > **Allow this site to appear in Search results** ([Enable content on a site to be searchable](https://learn.microsoft.com/sharepoint/make-site-content-searchable)); changing it needs the Manage Permissions permission level. Setting No excludes the site from both Microsoft Search and the semantic index; Microsoft says there is no option to exclude from one only. Microsoft documents [Web.NoCrawl](https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.nocrawl?view=sharepoint-csom) as a writable Boolean property; the [IODataWeb reference](https://learn.microsoft.com/javascript/api/sp-odata-types/iodataweb?view=sp-typescript-latest) describes NoCrawl as determining whether a web is crawled by search. Microsoft does not say whether excluding a single column from search indexing removes it from Copilot's scoped queries.

## Open questions

- Does excluding a column from search indexing (Searchable columns) keep its values out of Copilot's library-scoped answers? Watch the semantic indexing page.
- Does Restricted Content Discovery apply when a user explicitly attaches a library from a restricted site, or only to organisation-wide discovery?
- Is library- and folder-scoped grounding available to Copilot Chat (Basic) users, or only to Microsoft 365 Copilot licence holders?
- Which column types are used as signals (for example managed metadata, person, lookup)? Microsoft lists none for this feature.
- Will the behaviour come to the desktop and mobile apps, which the roadmap item does not list?

<!-- rationale
risk: Low. Copilot reads column values only from libraries the user can already open, under the same permission trimming as file content; nothing new is shared.
cost: Low. Microsoft publishes no separate licence or meter for this feature; it is part of Microsoft 365 Copilot. The cost is the time to tidy library columns and search settings.
impact: Low. Only users who attach a library or folder, or give its URL, in Copilot on the web notice, as better-targeted answers.
-->

<!-- verifier-findings (2026-12-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Restricted Content Discovery is at SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. 2. Select the site you want to configure. 3. Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the cited path. Add to controls[2].note: 'Microsoft's readiness guide instead calls this setting Restrict content discovery.' Cite https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management#step-3-prevent-accidental-oversharing, which says 'Under Restrict content discovery, select On.' | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] controls[2].governs and note; Governance guidance: At rollout; Governance controls table / applicability: Restricted Content Discovery limits site-content discovery in organization-wide search and Microsoft Copilot responses. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses while those reviews are taking place. | Fix: Add to controls[2].note: 'The Restricted Content Discovery page includes recently interacted files, but Microsoft's Copilot Search management page says an exception applies when a user owns or has recently interacted with content on those sites.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-manage#manage-access-to-files-and-sites. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks readers to check site search visibility, but that control has no row in the controls table. | Found: Checklist: 'or the site for Allow this site to appear in Search results'. Table: library search visibility; column search exclusions; Restricted Content Discovery; tenant-wide metadata switch. | Fix: Remove ', or the site for **Allow this site to appear in Search results**' from the Before rollout checklist bullet. Keep the existing site-setting explanation in Governance controls; do not add a row.
-->
