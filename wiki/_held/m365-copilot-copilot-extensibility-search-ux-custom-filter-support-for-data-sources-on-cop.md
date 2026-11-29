---
title: "Microsoft 365 Copilot Search: filters specific to each data source"
slug: "m365-copilot-copilot-extensibility-search-ux-custom-filter-support-for-data-sources-on-cop"
roadmapId: 502534
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Search shows filters that match the data source a user picks, such as Outlook, SharePoint or a connector. Launched; Microsoft documents no admin setup for the automatic filters, and no steps yet for admins to add or delete them."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "review"
licensing:
  model: "included"
  notes: "Copilot Search is included in the Microsoft Copilot licence at no additional cost, according to the Copilot Search FAQ; it is not included with Microsoft Copilot Chat. Nothing specific to the filters is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-search","m365-copilot","copilot-connectors","m365-admin-center","admin-controls"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot Search admin experience"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Google Drive connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/google-drive-overview"
    kind: "learn"
  - title: "Manage filters"
    url: "https://learn.microsoft.com/microsoftsearch/custom-filters"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 502534"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502534"
    kind: "roadmap"
  - title: "Which users get Copilot Search, through an eligible Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users get Copilot Search, through an eligible Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-extensibility-improved-discovery-of-copilot-connector-sources-in-m365","copilot-connectors","m365-admin-center-authoritative-content-management-for-m365-copilot-search","restricted-content-discovery","sharepoint-copilot-search-in-sharepoint-and-onedrive"]
controls:
  - governs: "Which filters Copilot Search shows for each data source (admin add or delete)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Search"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    api: null
    note: "The page lists customising search results and filters in this admin experience but gives no steps for data-source filters."
  - governs: "Which users get Copilot Search, through an eligible Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Users without an eligible Microsoft Copilot licence see Microsoft Search instead of Copilot Search."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-11-29"
    note: "New briefing: data-source filters in Copilot Search, launched; admin steps to add or delete filters not yet documented."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 46
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "a503b98b2e47dc06ee387b874d7b8afc"
---

## What's changing

Copilot Search (the search module in the Microsoft Copilot app) now shows filters that depend on the data source a user selects. Microsoft's release notes for this roadmap item, dated February 24, 2026, say that when users select a source such as Outlook, SharePoint, Teams, Azure DevOps, Google Drive, Jira or Confluence, relevant filters automatically appear in the right rail, without any admin setup or changes to existing policies. Some connector pages list the filter they add: the Google Drive connector, for example, includes a **Folder** filter for Copilot Search.

The roadmap item describes a different emphasis: it plans to let IT admins customise filters at data source level and add or delete a filter for a data source. The release notes headline repeats that IT admins can customise filters for data sources in Copilot Search without additional development work, but neither the release notes nor the Copilot Search admin pages give steps for adding or deleting a filter. The Copilot Search admin experience page lists "Customize search results and filters" among what admins can do under **Copilot > Search** in the Microsoft 365 admin center, while the Copilot Search FAQ says Copilot Search is designed to work without the need for complex customisation. The sources disagree on how much admins can change, and this page reports both.

The roadmap item is **Launched**, General Availability, with a target of December CY2025, for the Web platform in Worldwide (Standard Multi-Tenant).

## Why it matters

For most tenants this is a user-facing improvement that has already arrived: Microsoft describes the per-source filters as appearing automatically for Copilot Search users, so nothing needs switching on. The governance interest is in the admin half of the roadmap item. If you curate Copilot Search (bookmarks, acronyms, connectors), you will want to know whether you can remove a filter that confuses users or add one on a connector property, and Microsoft Learn does not yet document how.

Expect questions from users who previously relied on Microsoft Search verticals and filters: Copilot Search is a separate experience, and Microsoft Learn does not say whether filters an admin built on Microsoft Search verticals carry over.

## Risk assessment

**Data exposure**
- No change: filters narrow the results a user already gets. Microsoft states that Copilot Search only returns information the user already has access to, respecting existing permissions. The Copilot Search FAQ names Restricted Content Discovery as a way to keep SharePoint sites from surfacing in organisation-wide search and Copilot.

**Security & identity**
- No change: the release notes describe no new permission, identity or sign-in for the filters.

**Autonomy & actions**
- No change: filters refine a list of results and take no action.

**Change & support**
- Users with an eligible Microsoft Copilot licence see filters change as they switch data source in the right rail; brief the service desk so the behaviour is not reported as a fault.
- Admin steps to add or delete a filter for a data source are not yet documented, so plan no change process around them until Microsoft publishes the steps.

## Cost and licensing

- **Licence.** The Copilot Search FAQ states there is no additional cost for Copilot Search itself and that it is included as part of the Microsoft Copilot licence. Users without an eligible Microsoft Copilot licence see Microsoft Search instead. The FAQ also states that Copilot Search is not included with Microsoft Copilot Chat.
- **Meter.** No meter is documented for Copilot Search filters at the time of writing (November 2026).
- **Indirect costs.** The FAQ notes that Microsoft 365 Copilot connectors, which supply third-party sources such as Jira or Confluence, are licensed separately and may require Microsoft 365 E5, Microsoft Viva, or additional capacity units depending on the volume and type of data indexed.
- **Not yet published.** Nothing licensing-specific to the data-source filters.

## Scope

- **Users:** people with an eligible Microsoft Copilot licence, in the Search module of the Microsoft Copilot app.
- **Sources:** the release notes name Outlook, SharePoint, Teams, Azure DevOps, Google Drive, Jira and Confluence as examples; filters for third-party sources depend on the matching Copilot connector being deployed.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record; no US Government cloud is listed.
- **Platforms:** Web, per the roadmap record.
- **Admin surface:** the Copilot Search admin experience under **Copilot > Search** in the Microsoft 365 admin center.

## Governance guidance

### Before rollout
- Confirm which users hold an eligible Microsoft Copilot licence, since Copilot Search and its filters go to users with that licence.
- List the Copilot connectors deployed in the tenant, because third-party sources such as Jira or Confluence bring their own filters.

### At rollout
- Tell users that the right-rail filters change with the data source they select, with one example such as Outlook or SharePoint.
- Open **Copilot > Search** in the Microsoft 365 admin center and check whether a filter setting for data sources has appeared.

### After rollout
- Collect user feedback on filters that are missing or confusing for a given source, to act on once admin steps are documented.
- Watch the Microsoft 365 Copilot release notes and the Copilot Search admin experience page for steps to add or delete data-source filters.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which filters Copilot Search shows for each data source (admin add or delete)</strong><br><small>Tenant</small><br><small class="controls__note">The page lists customising search results and filters in this admin experience but gives no steps for data-source filters.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Search <a href="https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users get Copilot Search, through an eligible Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">Users without an eligible Microsoft Copilot licence see Microsoft Search instead of Copilot Search.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents the entry point to the Copilot Search admin experience but no steps or API for adding or deleting a data-source filter at the time of writing (November 2026). The Microsoft Graph search answers API covers acronyms, bookmarks and Q&As, not filters. Microsoft Search has its own filter settings on search verticals (see Manage filters on Microsoft Learn); Microsoft Learn does not say they apply to Copilot Search. Licence assignment decides who sees Copilot Search at all.

## Open questions

- Where in the Microsoft 365 admin center do admins add or delete a filter for a data source, and which role is needed? Watch the Copilot Search admin experience page.
- Can admins remove the filters that Copilot Search shows automatically for Microsoft 365 sources such as Outlook or Teams, or only for connector sources?
- Will Microsoft Graph or PowerShell expose data-source filter settings, as the Graph search API does for bookmarks and acronyms?
- Do filters built on Microsoft Search verticals carry over to Copilot Search?

<!-- rationale
risk: Low. The filters narrow results a user can already see; Microsoft states Copilot Search only returns information the user already has access to.
cost: None. Microsoft states there is no additional cost for Copilot Search, which is included in the Microsoft Copilot licence; connectors that feed it may cost extra.
impact: Medium. Users with an eligible Microsoft Copilot licence see new filters in the right rail of Copilot Search; unlicensed users keep Microsoft Search.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / applicability: Restricted Content Discovery keeps SharePoint sites from surfacing in organisation-wide search and Copilot, without mentioning an exception. | Found: Enabling Restricted Content Discovery for each site prevents the sites from surfacing in organization-wide search and Microsoft Copilot Business Chat, unless a user had a recent interaction. | Fix: Replace the Restricted Content Discovery sentence with: 'The Copilot Search FAQ says enabling Restricted Content Discovery for each site prevents the sites from surfacing in organisation-wide search and Microsoft Copilot Business Chat, unless a user had a recent interaction.' Retain the FAQ citation. | Source: https://learn.microsoft.com/copilot/manage/copilot-search-faq
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The filters take no action. | Found: Searched: "Copilot Search" "filters" "actions". Read the FAQ data-source filter passage and release-notes entry 502534, which describe narrowing results; neither explicitly states that filters take no action. | Fix: Remove 'and take no action'; retain 'No change: filters refine a list of results.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: sources disagree / behaviour: The admin documentation and FAQ give different emphases on customisation. | Found: Currently, Copilot Search is designed to deliver a seamless and intuitive experience without the need for complex customization. | Fix: Replace 'The sources disagree on how much admins can change, and this page reports both.' with 'The sources describe admin customisation but do not give steps for editing data-source filters.' Avoid treating 'no need for complex customization' as a denial of admin customisation. | Source: https://learn.microsoft.com/copilot/manage/copilot-search-faq
- [supported, minor] Governance controls; Open questions: Graph / behaviour: Microsoft Graph's administrative search answers API manages acronyms, bookmarks and Q&As rather than filter configuration. | Found: available search answer resource types: acronym, bookmark, and qna resources | Fix: Add 'https://learn.microsoft.com/graph/search-concept-answers' to sources as the citation for the administrative search answers API statement. | Source: https://learn.microsoft.com/graph/search-concept-answers
- [contradicted, minor] front matter: impact; rationale: impact / consistency: Impact medium conflicts with the scale's high category for a change to default behaviour. | Found: impact: "medium"; defaultState: "on"; Users with an eligible Microsoft Copilot licence see new filters in the right rail of Copilot Search. | Fix: Set impact to 'high' and change the impact rationale to 'High. Users with an eligible Microsoft Copilot licence see new filters automatically in the right rail of Copilot Search; unlicensed users keep Microsoft Search.' The scale classifies changes to default behaviour as high.
- [contradicted, minor] front matter: action; Governance guidance / consistency: Action review conflicts with the scale because the page describes an automatic change that calls for communication. | Found: action: "review"; relevant filters automatically appear in the right rail; brief the service desk so the behaviour is not reported as a fault. | Fix: Set action to 'prepare': the documented filters arrive automatically, and the page calls for user and service-desk communication. The scale reserves review for changes that do nothing until an administrator or maker chooses them.
-->
