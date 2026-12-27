---
title: "Microsoft Copilot app: person and source filter suggestions in the Search box"
slug: "m365-copilot-find-exactly-what-you-need-faster"
roadmapId: 508529
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Typing \"person\" or \"source\" in the Search box of Microsoft Copilot (Microsoft 365) now suggests filters that narrow results as you type. Launched; no admin setting is documented and no action is required beyond telling users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "February CY2026"
previewDate: "January CY2026"
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost, and is not included with Microsoft Copilot Chat. Microsoft publishes nothing specific to these filter suggestions."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["copilot-search","m365-copilot","restricted-content-discovery","copilot-connectors","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 508529"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=508529"
    kind: "roadmap"
  - title: "Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-overview"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Microsoft Copilot Search admin experience"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Which users get Copilot Search, and with it the in-box filter suggestions (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users get Copilot Search, and with it the in-box filter suggestions (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-search-helps-you-discover-people","m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search","m365-admin-center-authoritative-content-management-for-m365-copilot-search","restricted-content-discovery","copilot-connectors"]
controls:
  - governs: "Which users get Copilot Search, and with it the in-box filter suggestions"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Copilot Search needs an eligible Microsoft Copilot licence; users without one get Microsoft Search. Not a switch for the suggestions alone."
  - governs: "Whether a SharePoint site's content can surface in organisation-wide search and Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management. By default only SharePoint administrators manage it."
  - governs: "Tenant switch for person and source filter suggestions in the Search box"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-03T23:00:57"
changes:
  - date: "2026-12-04"
    note: "New briefing: launched person and source filter suggestions in the Search box, with Copilot Search licensing and the related controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "6daae3e08ef59d0f626fce26744b7458"
---

## What's changing

The Search box in Microsoft Copilot (Microsoft 365) now offers filters while the user types. According to the roadmap item, typing "person" or "source" brings up a list of filter suggestions that completes the filter expression, and once a filter is applied, every further suggestion in the box is refined by it.

Microsoft Learn does not describe this feature yet at the time of writing (December 2026), so what is said here about its behaviour is the roadmap's description. Microsoft documents the Search module of the Microsoft Copilot app as Copilot Search for users with an eligible Microsoft Copilot licence, and documents a data source filter that already sits in the right rail of Copilot Search. The new suggestions put person and source scoping in the box itself.

The roadmap item is **Launched**, with General Availability and Targeted Release listed as release phases, a preview date of January CY2026 and a target date of February CY2026. It lists Desktop, Mac and Web, and the Worldwide (Standard Multi-Tenant) cloud only.

## Why it matters

This is a usability change, not a data change. Microsoft states that Copilot Search returns only information the user already has access to, so a person or source filter narrows what a user could already find rather than widening it.

The roadmap item describes the suggestions as appearing when a user types, names no admin step, and is Launched; Microsoft's Copilot Search pages say admins and users don't need to take any action to set up Copilot Search. Expect licensed users to have the suggestions already. Nothing needs configuring, but a short tip in Copilot adoption material helps people find them.

## Risk assessment

**Data exposure**
- No new reach. Microsoft states Copilot Search respects existing permissions. Keeping an oversharing-prone SharePoint site out of organisation-wide search and Copilot is the job of Restricted Content Discovery, turned on site by site, not of this feature.
- Microsoft has not described which people the person suggestions draw on, so a user may see colleagues' names suggested; confirm this matches what the directory already shows in Copilot Search.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: the suggestions refine a search the user runs; nothing acts on the user's behalf.

**Change & support**
- Users who rely on the right-rail data source filter will meet a second way to scope results. Expect a few "what is this list?" questions rather than incidents.
- Microsoft Learn documents no setting to turn the suggestions off, so a complaint cannot be answered by a switch (see the controls table).

## Cost and licensing

- **Licence.** The Copilot Search overview and FAQ state that Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost and is included as part of that licence. The FAQ also states that Copilot Search is not included with Microsoft Copilot Chat. Users without an eligible licence get the Microsoft Search experience in the Search module instead.
- **Meter.** Microsoft publishes no meter or separate charge for these filter suggestions.
- **Indirect costs.** Sources that appear in the source filter can include Copilot connectors, which the Copilot Search FAQ says are licensed separately and may need Microsoft 365 E5, Microsoft Viva or additional capacity depending on the data indexed. The suggestions themselves add no connector.
- **Not yet published.** Anything specific to the person and source suggestions.

## Scope

- **Users.** The roadmap item places the change in the Search box of Microsoft Copilot (Microsoft 365). Microsoft documents that box as Copilot Search for users with an eligible Microsoft Copilot licence; the roadmap item does not say whether the suggestions also appear in the Microsoft Search experience that unlicensed users see there.
- **Roles.** No admin role is involved in the feature itself. Restricted Content Discovery, the related data control, is managed by default only by SharePoint administrators.
- **Clouds.** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms.** Desktop, Mac and Web, as the roadmap item lists them.
- **Rollout.** General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout
- Confirm which users hold an eligible Microsoft Copilot licence in the Microsoft 365 admin center, since that decides who gets Copilot Search and these suggestions.
- Check that SharePoint sites still under permissions review have Restricted Content Discovery turned on, so that narrowing a search by source does not surface them.

### At rollout
- Add a line to Copilot adoption material showing users how to type "person" or "source" in the Search box to scope results.
- Tell the service desk that the suggestions are a Microsoft change with no tenant setting documented to turn them off.

### After rollout
- Collect user reports of unexpected people or sources in the suggestions and raise them with Microsoft support.
- Watch the Copilot Search admin pages on Microsoft Learn for a setting covering these suggestions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users get Copilot Search, and with it the in-box filter suggestions</strong><br><small>User</small><br><small class="controls__note">Copilot Search needs an eligible Microsoft Copilot licence; users without one get Microsoft Search. Not a switch for the suggestions alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a SharePoint site's content can surface in organisation-wide search and Copilot</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management. By default only SharePoint administrators manage it.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for person and source filter suggestions in the Search box</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The licence decides who has Copilot Search; it is not a switch for the filter suggestions. Removing a user's eligible licence moves them to the Microsoft Search experience.
- Restricted Content Discovery needs a Copilot licence and SharePoint Advanced Management. It changes discoverability, not permissions, and for sites with more than 500,000 items an update could take more than a week to reflect in search and Copilot.
- The Copilot Search FAQ also names Restricted SharePoint Search, an allowed list of sites for organisation-wide search and Copilot, which is off by default with an empty list ([Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq)).
- The Copilot Search admin experience (Microsoft 365 admin center > Copilot > Search) lists customising search results and filters among its capabilities, but documents no setting for the person and source suggestions in the Search box.

## Open questions

- Do the person and source suggestions also appear for users without a Microsoft Copilot licence, in the Microsoft Search experience? Watch the Copilot Search FAQ.
- Which people does the person filter suggest: anyone in the directory, or people related to the user? Watch the Copilot Search overview page.
- Does the source list include every Copilot connector visible to the user, and do admin-customised filters change it? Watch the Copilot Search admin experience page.
- Will Microsoft add a tenant setting for in-box filter suggestions? Watch Message center and the Copilot Search admin pages.

<!-- rationale
risk: Low. The change is a quicker way to narrow search results; Microsoft states Copilot Search returns only information the user already has access to, so it reaches no new data.
cost: None. Microsoft states there is no additional cost for Copilot Search itself and that it is included in the Microsoft Copilot licence; nothing separate is published for these suggestions.
impact: Medium. People who use the Search box in the Microsoft Copilot app see filter suggestions when they type "person" or "source"; administrators have nothing new to manage.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Cost and licensing: Indirect costs / behaviour: The suggestions themselves add no connector. | Found: Searched: Copilot Search person source filter suggestions licensing price meter connector provisioning; opened Search overview, FAQ and admin experience and read connector results. Neither these pages nor the roadmap states connector provisioning behaviour for the suggestions. | Fix: Remove the sentence 'The suggestions themselves add no connector.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].governs; Risk assessment: Data exposure; Governance guidance: Before rollout / applicability: Restricted Content Discovery limits a SharePoint site's content surfacing in organisation-wide search and Copilot. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses | Fix: Add to the Restricted Content Discovery explanation: 'Microsoft's Restricted Content Discovery page includes recently interacted files, while the Copilot Search FAQ states an exception for recent interaction; the pages disagree.' Cite https://learn.microsoft.com/sharepoint/restricted-content-discovery and https://learn.microsoft.com/copilot/manage/copilot-search-faq. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
