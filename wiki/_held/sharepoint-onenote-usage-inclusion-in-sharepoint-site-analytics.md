---
title: "SharePoint: OneNote notebook usage counted in site usage analytics"
slug: "sharepoint-onenote-usage-inclusion-in-sharepoint-site-analytics"
roadmapId: 537285
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint site usage now counts OneNote (.one) files in Unique viewers and Site visits, and busy notebooks can appear in popular content. Site owners will see different figures; there is nothing for administrators to configure."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Site and hub analytics is listed in the SharePoint service description among features available across all plans that include SharePoint. Nothing specific to OneNote usage counting is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["sharepoint","onenote","analytics"]
sources:
  - title: "SharePoint: OneNote usage inclusion in SharePoint site analytics"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537285"
    kind: "roadmap"
  - title: "View usage data for your SharePoint site"
    url: "https://support.microsoft.com/en-us/office/view-usage-data-for-your-sharepoint-site-2fa8ddc2-c4b3-4268-8d26-a772dc55779e"
    kind: "docs"
  - title: "Monitor agent usage in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/monitor-agent-usage"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Get itemAnalytics"
    url: "https://learn.microsoft.com/graph/api/itemanalytics-get?view=graph-rest-1.0"
    kind: "learn"
  - title: "View usage data for SharePoint app for Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-analytics"
    kind: "learn"
videos: []
related: ["sharepoint-support-for-click-through-rate-metric-in-page-analytics","sharepoint-ai-citations-analytics-for-documents-and-pages","sharepoint-sharepoint-agent-usage-statistics-across-all-sharepoint-sites"]
controls:
  - governs: "Whether OneNote file usage is counted in a site's usage analytics"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this at the time of writing (December 2026); the analytics switch it does document, Set-SPOTenant -DisableVivaConnectionsAnalytics, covers the SharePoint app for Teams."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-01T23:15:50"
changes:
  - date: "2026-12-11"
    note: "New briefing: OneNote files now count in SharePoint site usage metrics and popular content; no admin control is documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 34 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 30
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "ee309ace940b5886aa04763e7bd2a4f2"
---

## What's changing

SharePoint site usage analytics now counts activity on OneNote files (.one) stored in a site. The roadmap item states that OneNote usage is included in the **Unique viewers** and **Site visits** metrics, and that a OneNote file used heavily in the last 7 days can appear in the site's popular content section.

Site usage is the page opened from a site's settings gear. Microsoft Learn says site admins, owners, members and visitors can view site usage data, which includes a list of popular files on the site, and that the list can be sorted by visits or unique visitors. Microsoft Learn does not describe the OneNote change itself, so what follows about its behaviour is the roadmap's description. The roadmap item points to the Microsoft Support article on viewing usage data for a SharePoint site for the list of file types that are still excluded.

The roadmap item describes the inclusion as part of the release and mentions no admin step. Its status is Launched, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web, as General Availability.

## Why it matters

The effect is on numbers, not on access. Sites where teams keep shared notebooks (project, class or meeting notebooks) should show higher Unique viewers and Site visits from the release onwards, so any trend line or intranet target that spans the change compares two different measures. Expect questions from site owners and communications teams who see a step up in traffic without a matching change in behaviour.

The popular content list is the one place a new item becomes visible: a notebook's name can now be shown to everyone who can open Site usage. Notebook titles are usually harmless, but a notebook named after a confidential project on a site with broad visitor access would now be listed there when it is busy.

## Risk assessment

**Data exposure**
- Busy OneNote notebooks can now appear by name in popular content, which site visitors and above can view. Confirm on a test site whether a notebook a visitor cannot open is listed for that visitor before treating the list as harmless on sensitive sites.

**Security & identity**
- No change: the roadmap item describes no new permission, role or sign-in.

**Autonomy & actions**
- No change: the feature counts usage and takes no action on content.

**Change & support**
- Unique viewers and Site visits rise on sites with active notebooks, breaking comparisons with periods before the release. Expect support questions from site owners and intranet teams who report on these figures.

## Cost and licensing

The SharePoint service description lists **Site and hub analytics** and **Site usage reports** among the sites features that, unless otherwise noted, are available across all plans that include SharePoint and all SharePoint standalone plans. Users need a licence that includes SharePoint to access SharePoint at all.

No meter or add-on is published for this change, and nothing specific to OneNote usage counting appears on the licensing pages. The indirect cost is the time to explain changed figures to site owners and to re-baseline any reporting built on them.

## Scope

- **Who sees it:** anyone who can open a site's Site usage page; Microsoft Learn gives this as site admins, owners, members and visitors.
- **What is counted:** OneNote files (.one) stored in SharePoint, in Unique viewers, Site visits and popular content (last 7 days), as the roadmap item states.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Platforms:** Web.
- **Status:** Launched, target February CY2026, General Availability.
- **Out of scope:** file types Microsoft still excludes from site analytics, listed in the support article the roadmap item links.

## Governance guidance

### Before rollout
- Note that the roadmap item is already Launched, so the change is in effect; use the steps below to explain it rather than prepare for it.
- Identify sites whose owners report Unique viewers or Site visits to leadership, such as intranet home and hub sites.

### At rollout
- Tell those site owners that OneNote notebook activity is now counted, so traffic figures from the release (targeted February CY2026) onwards are not comparable with earlier periods.
- Check the popular content list on a few sites that hold notebooks with sensitive titles, from a visitor's account, to see what is shown.

### After rollout
- Re-baseline any intranet traffic targets or dashboards that use Unique viewers or Site visits.
- Rename notebooks whose titles reveal confidential projects on sites with broad visitor access, if the check above shows them in popular content.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether OneNote file usage is counted in a site's usage analytics</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this at the time of writing (December 2026); the analytics switch it does document, Set-SPOTenant -DisableVivaConnectionsAnalytics, covers the SharePoint app for Teams.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting that excludes OneNote files from site usage analytics at the time of writing (December 2026). Who sees a site's usage data follows site membership: site admins, owners, members and visitors can view it, so who sees a notebook's name in popular content follows who has access to the site. The Microsoft Graph itemAnalytics API (GET /sites/{site-id}/analytics/lastSevenDays) reads a site's activity statistics; it changes no setting.

## Open questions

- Does the popular content list show a OneNote notebook to a site visitor who has no permission to open it? Watch the support article linked from the roadmap item.
- Do the Microsoft Graph itemAnalytics figures for a site now include OneNote activity, matching the Site usage page? Watch the Graph itemAnalytics reference.
- Is OneNote usage counted only from the date of the release, or was earlier notebook activity added to the site's usage history? Watch the support article on site usage data.
- Will a tenant or site setting to exclude OneNote files from analytics be offered? Watch Message center and the SharePoint admin documentation.

<!-- rationale
risk: Low. The change adds OneNote files to an existing report that site visitors and above can already see; it opens no new access to notebook content.
cost: None. The SharePoint service description lists site and hub analytics among features available in all plans that include SharePoint.
impact: Low. Only people who read a site's Site usage page notice, mainly site owners and intranet teams tracking traffic, whose figures may rise.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; rationale: risk / behaviour: The change opens no new access to notebook content. | Found: Searched: 'SharePoint OneNote usage inclusion site analytics 537285 permissions content access changes'; opened Monitor agent usage and View usage data for your SharePoint site. Neither states the content-access guarantees of this OneNote change. | Fix: Replace 'The effect is on numbers, not on access' with 'The roadmap describes a change to usage reporting.' Replace 'it opens no new access to notebook content' in the risk rationale with 'the roadmap describes usage inclusion, not a change to notebook permissions'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on content. | Found: Searched: '"SharePoint" "OneNote" "site analytics" "modify"'; opened Monitor agent usage and View usage data for your SharePoint site. The roadmap describes counting usage but no source explicitly states a no-content-action guarantee. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes counting OneNote usage and displaying popular files; it describes no action on notebook content.'
- [contradicted, blocker] Cost and licensing / licensing: Users need a licence that includes SharePoint to access SharePoint at all. | Found: Because these guests don't have a license in your organization, they're limited to basic collaboration tasks: ... They can also view, add, update, and delete list items and files. | Fix: Replace the sentence with the cited service description's qualified statement: 'To access SharePoint, users in your organization need to be assigned a license that includes SharePoint.' The organizational qualification must not be dropped or replaced by 'at all'. | Source: https://learn.microsoft.com/sharepoint/external-sharing-overview
- [unsupported, blocker] Why it matters; Governance controls / role: Who sees a notebook's name in popular content follows who has access to the site. | Found: Searched: 'SharePoint OneNote site usage analytics popular content permissions security trimmed notebook names'; opened Monitor agent usage and the site usage support article. Access to Site usage is documented, but visibility of each OneNote title regardless of item permissions is not. | Fix: Remove 'so who sees a notebook's name in popular content follows who has access to the site' from Governance controls. Replace Why it matters' assertion that a name can be shown to everyone who can open Site usage with 'The roadmap says busy OneNote files can appear in popular content; it does not explain how item permissions affect title visibility.' Keep the existing advice to test with a visitor account and the corresponding open question.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Scope; Governance guidance / record: The launched change includes usage from OneNote (.one) files in Unique viewers. | Found: With this release, usage from OneNote files (.one) in SharePoint will be included in SharePoint site analytics metrices "Unique viewers" and "Site visits". | Fix: Add: 'The launched roadmap item says .one usage is included, but the linked Microsoft Support article still lists .one among excluded extensions as of December 2026.' Cite https://support.microsoft.com/en-us/office/view-usage-data-for-your-sharepoint-site-2fa8ddc2-c4b3-4268-8d26-a772dc55779e. Qualify Scope's excluded-file statement with this same disagreement rather than implying the sources agree.
- [supported, minor] What's changing; Risk assessment; Scope; Governance controls; rationale: risk / role: Site admins, owners, members and visitors can view site usage data. | Found: Site admins, owners, members, and visitors can view site usage data, which includes a list of popular files on the sites. | Fix: Add the qualification from the already-cited support article: 'Guest users with Site Owner permissions will not have access to site analytics or site usage data.' Source: https://support.microsoft.com/en-us/office/view-usage-data-for-your-sharepoint-site-2fa8ddc2-c4b3-4268-8d26-a772dc55779e. | Source: https://learn.microsoft.com/sharepoint/monitor-agent-usage
- [supported, minor] Governance controls / command: GET /sites/{site-id}/analytics/lastSevenDays retrieves a site's activity statistics. | Found: GET /sites/{site-id}/analytics/lastSevenDays | Fix: Make the API version explicit as required by the standard: 'GET /v1.0/sites/{site-id}/analytics/lastSevenDays'. The cited reference is the v1.0 reference. | Source: https://learn.microsoft.com/graph/api/itemanalytics-get?view=graph-rest-1.0
-->
