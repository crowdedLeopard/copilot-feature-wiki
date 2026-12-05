---
title: "SharePoint: page authors create interactive charts with AI from a chat on the page"
slug: "sharepoint-create-charts-on-pages-with-ai"
roadmapId: 560076
topic: "m365-copilot"
products: ["SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "Authors editing SharePoint pages can describe a chart in a chat and Copilot in SharePoint adds an interactive chart to the page. Launched; check which sites should keep AI authoring off and who holds Microsoft 365 Copilot licences."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Copilot in SharePoint needs a Microsoft 365 Copilot licence, and creating and editing pages is listed as included with it. Advanced work consumes Copilot Credits; a credit rate or classification for chart creation is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","m365-copilot","restricted-content-discovery","oversharing","spending-policies","copilot-credits","licensing"]
sources:
  - title: "SharePoint: Create charts on pages with AI"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560076"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "SharePoint Showcase: AI-Forward Content Creation & Curation for the Modern Intranet"
    url: "https://techcommunity.microsoft.com/blog/spblog/sharepoint-showcase-ai-forward-content-creation--curation-for-the-modern-intrane/4515947"
    kind: "blog"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/security-microsoft-copilot"
    kind: "learn"
  - title: "sitePage: publish"
    url: "https://learn.microsoft.com/graph/api/sitepage-publish?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that brings Copilot in SharePoint (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that brings Copilot in SharePoint (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether users can spend Copilot Credits on advanced work in SharePoint (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","sharepoint-page-agent","restricted-content-discovery","spending-policies","copilot-credits"]
controls:
  - governs: "Whether Copilot in SharePoint and AI actions, including AI page authoring, appear on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Also limits the site's content in organisation-wide search and Copilot. Needs a Copilot licence and SharePoint Advanced Management; SharePoint administrators manage it by default."
  - governs: "Which users hold the Microsoft 365 Copilot licence that brings Copilot in SharePoint"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The licence is the prerequisite for all of Copilot in SharePoint, not only charts."
  - governs: "Whether users can spend Copilot Credits on advanced work in SharePoint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > all users or specific security groups > Agents and services > Advanced work in SharePoint"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "The request body sets serviceId and state. Whether chart creation counts as advanced work is not yet published. This is a beta API; Microsoft does not support its use in production applications."
  - governs: "Tenant or site switch for AI chart creation on pages alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Availability is managed for Copilot in SharePoint as a whole, through Site AI settings and Restricted Content Discovery."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-21T23:04:49"
changes:
  - date: "2026-11-30"
    note: "New briefing: AI chart creation on SharePoint pages, its licence, the Copilot in SharePoint availability controls and the open questions on data sources and credits."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: Copilot's permission model now cited from Microsoft's security page; removed the unsupported claim that chart values reach the page's whole audience; noted the Learn page's public preview label and the beta API status; completed the spending policy path."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "be2fb54e75cdb5a5aec9ddfcbec0541d"
---

## What's changing

Page authors can add charts to SharePoint pages by describing them in plain language. The roadmap item states that authors "can describe the chart they want to create in plain language within a chat on a SharePoint page" while editing it, and that the result is a rich, interactive chart.

Microsoft's SharePoint blog (April 2026) adds that charts "can be grounded in existing documents" and refined over several turns of the chat. Microsoft Learn has no page for chart creation itself at the time of writing (November 2026); it documents the product it belongs to, Copilot in SharePoint, which works on pages through the same chat. On that page, everyday Copilot in SharePoint capabilities, including creating and editing pages, are included with the Microsoft 365 Copilot licence and need no opt-in step.

The roadmap record lists the item as **Launched**, target **May CY2026**, for Web, in General Availability and Targeted Release, Worldwide (Standard Multi-Tenant). The sources differ on timing: the April 2026 blog described the page-authoring AI as public preview, and the Learn page says general availability of Copilot in SharePoint began rolling out on September 30, 2026, with capabilities appearing in tenants as the rollout progresses. The Learn page also still labels Copilot in SharePoint as currently in public preview; its documented behaviour and limits should be read with that qualification.

## Why it matters

A chart on a page is a summary of data that readers may never open at source. Before publishing a chart grounded in documents, confirm who can see its values and whether source permissions are enforced. Expect charts built from finance, HR or project files to appear on news and intranet pages, and plan for authors to check the numbers Copilot produced before publishing.

If nobody acts, licensed authors can use it: Microsoft states no opt-in step is required for everyday Copilot in SharePoint capabilities. The preview controls have also gone. The `KnowledgeAgentScope` PowerShell settings that let tenants keep Copilot in SharePoint off were honoured only until November 1, 2026; Microsoft now directs administrators to Site AI settings and Restricted Content Discovery. A tenant that relied on `NoSites` during preview should check where AI authoring now appears.

## Risk assessment

**Data exposure**
- Charts can be grounded in existing documents. Restricted Content Discovery removes Copilot in SharePoint and AI actions from a site.
- Microsoft has not described which documents an author can ground a chart in, or whether a published chart stays linked to its source or holds a copy of the values.

**Security & identity**
- Microsoft states that Copilot only accesses data users are authorised to access; chart-specific retrieval details are not yet documented.

**Autonomy & actions**
- The roadmap describes an author asking for the chart in a chat while editing the page, so a person is in the loop for each chart; readers see it once the page is published.

**Change & support**
- Charts produced from a description can misread or misrepresent data. Expect questions from readers who find a chart's figures differ from the source file.
- The retirement of the preview PowerShell controls on November 1, 2026 changes how availability is managed, which may surprise teams that scripted it.

## Cost and licensing

**Licence.** Users must have an active Microsoft 365 Copilot licence to use Copilot in SharePoint, and Microsoft lists "Create and edit pages, libraries, or lists" among the everyday capabilities included with it at no extra cost ([Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started)).

**Meter.** Advanced work in Copilot in SharePoint, such as creating and editing files, pages, libraries and lists at scale, consumes Copilot Credits through usage-based billing, enabled by a spending policy that selects **Advanced work in SharePoint** (controls table, row 3). Users with credits are asked to confirm before Copilot moves into advanced work, and users without credits are told what Copilot cannot complete. When a user reaches the monthly credit limit, usage-based features pause until the next month.

**Not yet published.** Whether creating a chart, including one grounded in many documents, can count as advanced work, and any credit rate for it. Copilot Credit consumption varies with the task, according to the same page.

**Indirect costs.** Restricted Content Discovery needs a Copilot licence and SharePoint Advanced Management. Expect author guidance and review time for data-heavy pages.

## Scope

- **Users:** page authors with a Microsoft 365 Copilot licence, working in SharePoint on the web, as the record lists Web only.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant). The Copilot in SharePoint page states that GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Rollout:** the record lists General Availability and Targeted Release with status Launched; Learn gives September 30, 2026 as the start of general availability rollout for Copilot in SharePoint.
- **Sites:** sites with Restricted Content Discovery turned on don't show Copilot in SharePoint or AI actions.
- **Roles:** by default, only SharePoint administrators can manage Restricted Content Discovery.

## Governance guidance

### Before rollout
- List the sites whose pages should not carry AI-authored content, and turn on **Restrict content from Microsoft Copilot** for them in the SharePoint admin center, knowing it also removes those sites from Copilot and organisation-wide search discovery.
- Check which users hold a Microsoft 365 Copilot licence, since that licence is what brings chart creation to authors.
- Confirm whether any tenant script still sets `KnowledgeAgentScope`, and replace that reliance with Restricted Content Discovery, because the preview settings stopped being honoured on November 1, 2026.

### At rollout
- Ask authors to confirm who can see a grounded chart before publishing.
- Ask intranet and news owners to check chart figures against the source before publishing.
- Review spending policies that include **Advanced work in SharePoint**, and their limits, so any credit use by page authors is expected.

### After rollout
- Watch for reader reports of chart figures that differ from the source documents, and feed them back to authors.
- Recheck the Copilot in SharePoint Learn page for a chart-specific setting or credit rule.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions, including AI page authoring, appear on a site</strong><br><small>Site</small><br><small class="controls__note">Also limits the site's content in organisation-wide search and Copilot. Needs a Copilot licence and SharePoint Advanced Management; SharePoint administrators manage it by default.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that brings Copilot in SharePoint</strong><br><small>User</small><br><small class="controls__note">The licence is the prerequisite for all of Copilot in SharePoint, not only charts.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can spend Copilot Credits on advanced work in SharePoint</strong><br><small>Group</small><br><small class="controls__note">The request body sets serviceId and state. Whether chart creation counts as advanced work is not yet published. This is a beta API; Microsoft does not support its use in production applications.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › all users or specific security groups › Agents and services › Advanced work in SharePoint <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or site switch for AI chart creation on pages alone</strong><br><small>Tenant</small><br><small class="controls__note">Availability is managed for Copilot in SharePoint as a whole, through Site AI settings and Restricted Content Discovery.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting dedicated to AI chart creation is documented. The controls that reach it are those of Copilot in SharePoint as a whole: the licence (row 2) decides who can use it, and Restricted Content Discovery (row 1) removes Copilot in SharePoint and AI actions site by site. Restricted Content Discovery also hides the site's content from organisation-wide search and Copilot discovery, so it is a broad tool rather than a chart switch, and for sites with more than 500,000 items a change could take more than a week to fully take effect. By default only SharePoint administrators manage it; a SharePoint administrator can delegate it to site administrators.

The **Site AI settings** panel (site **Settings** > **Site AI**) lets site owners hide the Copilot button on site pages for site visitors only, so it is not a control over authors. The spending policy (row 3) governs advanced work in SharePoint; it governs chart creation only where that counts as advanced work, which Microsoft has not stated.

## Open questions

- Which documents can an author ground a chart in, and does a published chart stay linked to its source or keep a copy of the values? Watch the Copilot in SharePoint pages on Microsoft Learn.
- Does creating a chart from many documents ever count as advanced work billed in Copilot Credits, and at what rate?
- Will Microsoft add a tenant or site setting for AI chart creation separate from Copilot in SharePoint as a whole? Watch Message center.
- How are source permissions handled when a grounded chart is published?

<!-- rationale
risk: Medium. Charts can be grounded in existing documents and published on a page, so review the sensitivity of the figures before publishing; site permissions and Restricted Content Discovery are the controls, and no chart-specific switch is documented.
cost: Low. Creating and editing pages is listed as everyday Copilot in SharePoint work included with the Microsoft 365 Copilot licence; whether a chart ever counts as advanced work billed in Copilot Credits is not yet published.
impact: Medium. Page authors with a Microsoft 365 Copilot licence notice it; readers see the charts they publish.
-->

<!-- verifier-findings (2026-12-05, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; What's changing; Why it matters; Governance controls / default: Everyday capabilities are available to licensed users without an opt-in step, supporting defaultState on. | Found: Everyday Copilot in SharePoint capabilities are included with this license at no extra cost, and no opt-in step is required. | Fix: Keep defaultState on. Add to What's changing: 'The Microsoft Support overview still describes public-preview access as requiring tenant or site opt-in, while Learn's get-started page says everyday capabilities require no opt-in.' Cite https://support.microsoft.com/en-us/topic/ai-in-sharepoint-an-overview-c0b1efc3-81d0-4981-8be9-7ba3a75fae15, which states: 'your organization's IT admin must opt into the Copilot in SharePoint Public Preview (at the tenant or site level)'. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[0].note; Governance guidance; Governance controls / applicability: Restricted Content Discovery also limits site content in organisation-wide search and Copilot discovery. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses | Fix: Add to Governance controls: 'The SharePoint service description still describes Restricted Content Discovery with an exception for recent interaction, whereas the dedicated Restricted Content Discovery page says recently interacted files are included.' Cite https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description#sharepoint-advanced-management, whose RCD row says 'unless a user had a recent interaction'. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] rationale: risk / applicability: Site permissions are a control over access to SharePoint pages. | Found: Site permissions apply generally across a SharePoint site. ... Read | View pages and items in existing lists and document libraries and download documents. | Fix: Add https://learn.microsoft.com/sharepoint/understanding-permission-levels#site-permissions-and-permission-levels to sources for the rationale's reference to site permissions. | Source: https://learn.microsoft.com/sharepoint/understanding-permission-levels
- [contradicted, minor] Governance guidance: At rollout; controls[2] / consistency: The checklist asks readers to review spending-policy limits, but the controls table only shows service access selection. | Found: Review spending policies that include Advanced work in SharePoint, and their limits ... Whether users can spend Copilot Credits on advanced work in SharePoint | Fix: Remove ', and their limits' from the At rollout checklist item; the printed spending-policy row ends at Advanced work in SharePoint and does not show the limits control.
-->
