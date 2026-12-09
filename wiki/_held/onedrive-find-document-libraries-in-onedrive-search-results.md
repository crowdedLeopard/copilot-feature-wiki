---
title: "OneDrive on the web: SharePoint document libraries appear in search results"
slug: "onedrive-find-document-libraries-in-onedrive-search-results"
roadmapId: 566204
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft plans to show relevant SharePoint document libraries alongside files and folders when users search OneDrive on the web. No admin switch is documented; check which libraries and sites are excluded from search before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description states that OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and is sold as a standalone plan. Nothing specific to library search results is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["onedrive","sharepoint","oversharing","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 566204"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566204"
    kind: "roadmap"
  - title: "Enable content on a site to be searchable"
    url: "https://learn.microsoft.com/sharepoint/make-site-content-searchable"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Web.NoCrawl Property"
    url: "https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.nocrawl?view=sharepoint-csom"
    kind: "docs"
  - title: "List.NoCrawl Property"
    url: "https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.list.nocrawl?view=sharepoint-csom"
    kind: "docs"
  - title: "IODataWeb interface"
    url: "https://learn.microsoft.com/javascript/api/sp-odata-types/iodataweb?view=sp-typescript-latest"
    kind: "docs"
videos: []
related: ["onedrive-refreshed-libraries-view-in-onedrive-web","sharepoint-copilot-search-in-sharepoint-and-onedrive","restricted-content-discovery","oversharing","onedrive-improved-finding-and-browsing-document-libraries-on-iphone-and-ipad"]
controls:
  - governs: "Tenant-wide switch for document library results in OneDrive search"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting for this feature is documented at the time of writing (December 2026)."
  - governs: "Whether items in a document library are included in search results"
    scope: "site"
    ui:
      surface: "SharePoint site settings"
      path: "Settings > Site settings > Site Administration > Site Libraries and lists > library > General Settings > Advanced settings > Search > Allow items from this document library to appear in search results"
      docs: "https://learn.microsoft.com/sharepoint/make-site-content-searchable"
    api: null
    note: "Needs the Manage Lists permission level. Default is Yes. Not documented whether it hides the library itself from OneDrive results."
  - governs: "Whether a site's content can appear in search results"
    scope: "site"
    ui:
      surface: "SharePoint site settings"
      path: "Settings > Site settings > Search > Search and offline availability > Indexing Site Content > Allow this site to appear in Search results"
      docs: "https://learn.microsoft.com/sharepoint/make-site-content-searchable"
    api:
      kind: "other"
      call: "web.NoCrawl = <boolean>"
      docs: "https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.nocrawl?view=sharepoint-csom"
    note: "Needs the Manage Permissions permission level. CSOM exposes a settable Web.NoCrawl property; Microsoft describes NoCrawl as determining whether the web is crawled by search."
  - governs: "Whether a SharePoint site's content is discoverable in organisation-wide search and Microsoft Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management. Its page names SharePoint home, Office.com and Bing, not OneDrive search; not supported for OneDrive sites."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-06-18T23:00:06"
changes:
  - date: "2026-12-09"
    note: "New briefing: library results in OneDrive web search, with the SharePoint search exclusion settings and Restricted Content Discovery as today's controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: the site search setting now gives the CSOM Web.NoCrawl property as its automation; reworded the search-result and no-actions statements to what the roadmap says."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-09"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "2075fa2608a475251ccb6c4cc5d23dca"
---

## What's changing

Microsoft plans to add SharePoint document libraries to the search results in OneDrive on the web. According to the roadmap item, when users search in OneDrive, "relevant SharePoint document libraries may appear alongside files and folders", so that people can get back to shared team content without navigating site by site.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said how a library is judged relevant, whether a library appears only when the user can open it, or whether it needs any admin action to turn on.

The roadmap record lists the item as In development, with a target of August CY2026, for the Web platform, in the Worldwide (Standard Multi-Tenant) cloud, as a General Availability release. The target month has passed while the record still says In development, and the record was last modified on 18 June 2026. No Message center post for this item was supplied.

## Why it matters

Search is where oversharing shows. A library shared with a whole department is reachable today, but people rarely browse to it; a library result in OneDrive search could make it easier to find. Expect library names themselves to become visible to people who can open them, which matters where a library's name reveals a project, a customer or a restructuring.

Microsoft has not stated what happens on arrival or whether an administrator can turn the results off. The controls that exist today are the SharePoint search settings that keep a site's or a library's content out of the search index, and Restricted Content Discovery for organisation-wide search. Whether OneDrive's library results honour each of them is not documented, so test before relying on them.

## Risk assessment

**Data exposure**
- Library names and links become easier to find for people who already have permission. Microsoft's SharePoint search guidance states that "search results are always security trimmed"; how OneDrive selects libraries is not described, so confirm with a test account that libraries a user cannot open do not appear.
- A site owner can set **Allow items from this document library to appear in search results** to No, which keeps that library's items out of search results. Microsoft has not said whether this also hides the library itself from OneDrive's results.

**Security & identity**
- No change described: the roadmap item adds no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- The roadmap describes a search-results change; it does not describe actions on content.

**Change & support**
- Users may ask why a library they did not know about appears, or why one they use does not. Expect requests to change library permissions once people see what they can reach.

## Cost and licensing

The OneDrive service description states that OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and can be purchased as a standalone plan. The roadmap item describes this as a change to OneDrive search, so it falls under that entitlement; Microsoft has not published a licence, price or meter specific to library search results.

The control that limits organisation-wide discovery, Restricted Content Discovery, has its own prerequisites: the Restricted Content Discovery page says an organisation can configure it "if your organization is licensed for Copilot and has SharePoint Advanced Management available". Indirect costs are admin and site owner time to review search exclusions, and user communication.

## Scope

- **Users:** people who search in OneDrive on the web, per the roadmap item. The roadmap lists Web as the only platform.
- **Cloud:** the record lists Worldwide (Standard Multi-Tenant).
- **Content:** SharePoint document libraries; the roadmap does not say whether libraries in Teams-connected or hub sites are treated differently.
- **Roles:** changing a library's search setting needs the Manage Lists permission level; changing a site's search setting needs the Manage Permissions permission level. Restricted Content Discovery is managed by SharePoint administrators by default.
- **Prerequisites and default:** not stated by Microsoft.

## Governance guidance

### Before rollout
- Identify SharePoint sites that hold sensitive libraries and confirm with their owners whether **Allow this site to appear in Search results** or the library's **Allow items from this document library to appear in search results** should be set to No.
- Decide, if the organisation is licensed for Copilot and has SharePoint Advanced Management, whether high-risk sites should have **Restrict content from Microsoft Copilot** turned on while their permissions are reviewed; see /concepts/restricted-content-discovery/.
- Brief the service desk that OneDrive search on the web may list document libraries, and that a result reflects the user's existing access.

### At rollout
- Search OneDrive on the web with a test account that lacks access to a restricted library, and confirm that library does not appear.
- Check whether a library set to No under **Allow items from this document library to appear in search results**, and a site under Restricted Content Discovery, still appear in OneDrive's library results.
- Watch Message center for a post on roadmap item 566204 that states the default and rollout dates.

### After rollout
- Run Start-SPORestrictedContentDiscoverabilityReport to list sites with Restricted Content Discovery on, and remove it from sites whose permissions have been fixed.
- Revisit libraries set to No for search, because that setting also keeps their items out of search results for the people who use them; see /concepts/oversharing/.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for document library results in OneDrive search</strong><br><small>Tenant</small><br><small class="controls__note">No setting for this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether items in a document library are included in search results</strong><br><small>Site</small><br><small class="controls__note">Needs the Manage Lists permission level. Default is Yes. Not documented whether it hides the library itself from OneDrive results.</small></td><td data-label="Admin UI"><strong>SharePoint site settings</strong><br>Settings › Site settings › Site Administration › Site Libraries and lists › library › General Settings › Advanced settings › Search › Allow items from this document library to appear in search results <a href="https://learn.microsoft.com/sharepoint/make-site-content-searchable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a site's content can appear in search results</strong><br><small>Site</small><br><small class="controls__note">Needs the Manage Permissions permission level. CSOM exposes a settable Web.NoCrawl property; Microsoft describes NoCrawl as determining whether the web is crawled by search.</small></td><td data-label="Admin UI"><strong>SharePoint site settings</strong><br>Settings › Site settings › Search › Search and offline availability › Indexing Site Content › Allow this site to appear in Search results <a href="https://learn.microsoft.com/sharepoint/make-site-content-searchable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>web.NoCrawl = &lt;boolean&gt;</code> <a href="https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.nocrawl?view=sharepoint-csom" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a SharePoint site's content is discoverable in organisation-wide search and Microsoft Copilot</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management. Its page names SharePoint home, Office.com and Bing, not OneDrive search; not supported for OneDrive sites.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting for library results in OneDrive search at the time of writing (December 2026). The site and library search settings are site-owner controls in classic site settings: if a site is set not to appear in search results, the library and column settings on that site have no effect. The SharePoint client object model (CSOM) reference lists a settable NoCrawl property on List and Web objects. The List.NoCrawl reference does not describe its purpose; Microsoft separately describes Web.NoCrawl as controlling whether the web is crawled by search.

Restricted Content Discovery does not change permissions or remove content from the search index. Its page lists the organisation-wide search experiences it affects as SharePoint home, Office.com and Bing, plus Microsoft Copilot; it does not name OneDrive search, and it does not apply to OneDrive sites or to searches that start from site context. For sites with more than 500,000 items, a change can take more than a week to take effect.

## Open questions

- Is the feature on for all users when it reaches a tenant, or does an administrator enable it? Watch Message center for a post on item 566204.
- Do OneDrive's library results honour the library setting **Allow items from this document library to appear in search results** and the site setting **Allow this site to appear in Search results**?
- Does Restricted Content Discovery remove a site's libraries from OneDrive search results, given its page names SharePoint home, Office.com and Bing?
- How does OneDrive decide which libraries are "relevant": recent activity, followed sites, or text matches on the library name?
- With the August CY2026 target passed and the status still In development, when does rollout now start?

<!-- rationale
risk: Low. The roadmap describes a shortcut back to shared team content, and Microsoft's SharePoint search documentation says results are security trimmed; the exposure is that broadly permissioned libraries become easier to find.
cost: Low. The feature is part of OneDrive on the web and no separate licence or meter is published for it; the known cost is admin time to review search exclusions and brief users.
impact: Medium. Users who search in OneDrive on the web will see library results mixed with files and folders; administrators and site owners notice only if a library they expected to stay hidden appears.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft has not said whether a library appears only when the user can open it. | Found: Search results are always security trimmed, so users will only see content they have permission to see. | Fix: Remove 'whether a library appears only when the user can open it' from the list of undocumented facts. Keep the existing security-trimming statement in Risk assessment and the advice to test with a restricted account; uncertainty about ranking does not establish an absence of permission-trimming guidance. | Source: https://learn.microsoft.com/sharepoint/make-site-content-searchable
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].governs; Why it matters; Governance controls / applicability: Restricted Content Discovery limits a site's content in organisation-wide search and Microsoft Copilot. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses | Fix: Add after the description of Restricted Content Discovery: 'Microsoft's Manage Microsoft Copilot Search page describes an exception for content a user owns or has recently interacted with, whereas the Restricted Content Discovery page says it includes recently interacted files.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-manage#manage-access-to-files-and-sites. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks readers to take stock of restricted sites using a report operation that has no corresponding controls-table row. | Found: Run Start-SPORestrictedContentDiscoverabilityReport to list sites with Restricted Content Discovery on ... The controls table lists the tenant switch, library search setting, site search setting and Restricted Content Discovery toggle, but no report operation. | Fix: Replace the first After rollout bullet with 'Remove Restricted Content Discovery from sites whose permissions have been fixed.' This retains the existing recommendation about the control already represented in the table without adding a control row.
-->
