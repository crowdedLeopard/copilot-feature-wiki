---
title: "SharePoint: Template Gallery with more than 50 Microsoft page templates"
slug: "sharepoint-modern-sharepoint-page-templates"
roadmapId: 490565
topic: "modern-work"
products: ["SharePoint"]
summary: "Page authors get a Template Gallery that lists templates saved on the site alongside more than 50 templates from Microsoft. Launched; no new data access is described, and Learn documents no admin switch for the gallery."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: "March CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Comes with SharePoint: the SharePoint service description says users need a licence that includes SharePoint. Nothing specific to the Template Gallery, such as a separate price or meter, is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-pages","page-templates","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: SharePoint: Modern SharePoint Page Templates"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490565"
    kind: "roadmap"
  - title: "Create and manage organization page templates in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/organization-page-templates"
    kind: "learn"
  - title: "Allow users to create modern pages"
    url: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "sharepointSettings resource type"
    url: "https://learn.microsoft.com/graph/api/resources/sharepointsettings?view=graph-rest-1.0"
    kind: "learn"
  - title: "pageTemplate resource type"
    url: "https://learn.microsoft.com/graph/api/resources/pagetemplate?view=graph-rest-beta"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "learn"
  - title: "Control settings for Microsoft Lists"
    url: "https://learn.microsoft.com/sharepoint/control-lists"
    kind: "learn"
  - title: "Whether users can create new modern pages across the organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/sharepointsettings-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["sharepoint-organization-wide-page-templates"]
controls:
  - governs: "Whether the Template Gallery or its From Microsoft templates are shown to page authors"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for the gallery is documented at the time of writing (December 2026)."
  - governs: "Whether users can create new modern pages across the organisation"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Pages > Allow users to create new modern pages"
      docs: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/sharepoint/settings"
      docs: "https://learn.microsoft.com/graph/api/sharepointsettings-update?view=graph-rest-1.0"
    note: "The request body sets isSitePagesCreationEnabled. Users can still add pages from other modern pages. At least SharePoint Administrator."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-26T23:45:10"
changes:
  - date: "2026-12-12"
    note: "First briefing for this roadmap item: the Template Gallery as the roadmap describes it, its licensing, and the page creation setting with its Graph call."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 46 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "d6b7c5a4602b1d269c5c0d45e9510597"
---

## What's changing

SharePoint gets a Template Gallery: one place where page authors find, preview and pick a template when they create a page. The roadmap item describes two sources in the gallery: **Saved on this site** (custom templates that people on the site have saved) and **From Microsoft** (more than 50 new out-of-the-box templates for common pages such as status updates, event announcements and team introductions).

Microsoft Learn does not describe this gallery on a page of its own, so what follows about its behaviour is the roadmap's description. Learn does name the gallery on a neighbouring feature's page: published organisation page templates, managed from the brand center, appear in a **From your organization** section of the SharePoint Templates gallery for authors who have access. That page says organisation page templates are still rolling out; they are covered in [their own briefing](/features/sharepoint-organization-wide-page-templates/).

The roadmap item is **Launched**, with a preview date and a target date of March CY2026, release phases General Availability and Targeted Release, on the web. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This changes what page authors see, not what they can reach. The gallery helps authors start pages from a consistent layout, which is useful where an intranet team wants news and team pages to look alike, and a source of mismatched pages where Microsoft's designs do not follow the organisation's house style. Microsoft Learn documents no admin setting that turns the gallery or its Microsoft templates on or off at the time of writing (December 2026), so each author chooses whether to start from a template.

The practical lever is the custom side. Templates saved on a site sit next to Microsoft's in the gallery, so an intranet or communications team that saves approved templates on key sites gives authors a house option alongside Microsoft's. Expect a few support questions from authors meeting the gallery for the first time.

## Risk assessment

**Data exposure**
- No new data access is described: a template is a page layout that an author fills in on a site where they can already create pages.

**Security & identity**
- No change: the roadmap item describes no new identity, connection or permission.

**Autonomy & actions**
- No change: nothing is created or published without an author choosing a template and publishing the page.

**Change & support**
- Authors see a new gallery when they create a page, with Microsoft designs that may not match the organisation's branding. Learn documents no admin setting to hide the **From Microsoft** templates at the time of writing (December 2026), so the response is communication and house templates, not a switch.
- Page creation itself can be turned off for the organisation (see the controls table), but the Learn page notes that users can still add pages from other modern pages, so this is not a way to remove the gallery.

## Cost and licensing

- **Licence:** the [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) says that to access SharePoint, users need to be assigned a licence that includes SharePoint. The Template Gallery is part of SharePoint page creation.
- **Meter:** neither the roadmap item nor the service description publishes a separate price or meter for the gallery or its templates.
- **Indirect costs:** time to tell page authors about the gallery, and for an intranet or communications team to save approved templates on the sites that matter.
- **Not yet published:** anything licensing-specific to this feature.

## Scope

- **Who:** people who create pages on SharePoint sites. Templates saved on a site appear under **Saved on this site** for that site, according to the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Platforms:** web.
- **Rollout:** release phases General Availability and Targeted Release; status Launched, target March CY2026.
- **Configuration role:** the organisation-wide page creation setting needs at least the SharePoint Administrator role, according to the Learn page for that setting.
- **Related:** organisation page templates from the brand center appear in a separate **From your organization** section; creating them requires the brand center to be enabled first.

## Governance guidance

### Before rollout
- Confirm with the intranet or communications team whether Microsoft's templates suit the organisation's branding on communication and news sites.
- Check the organisation-wide page creation setting (SharePoint admin center > Settings > Pages) so you know who can reach the gallery today.
- Decide whether approved templates will be saved on key sites, or managed centrally as organisation page templates through the brand center.

### At rollout
- Tell page authors where the gallery appears and which templates the organisation prefers.
- Save approved templates on the sites where authors publish most, so they appear under **Saved on this site**.

### After rollout
- Review new pages on high-traffic sites for template designs that do not match house style, and replace them with saved templates where needed.
- Watch Message center for an admin setting covering the gallery or the **From Microsoft** templates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Template Gallery or its From Microsoft templates are shown to page authors</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for the gallery is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create new modern pages across the organisation</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets isSitePagesCreationEnabled. Users can still add pages from other modern pages. At least SharePoint Administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Pages › Allow users to create new modern pages <a href="https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/sharepoint/settings</code> <a href="https://learn.microsoft.com/graph/api/sharepointsettings-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting that hides the Template Gallery or the **From Microsoft** templates at the time of writing (December 2026). For comparison, built-in Microsoft Lists templates can be disabled with `Set-SPOTenant -DisableModernListTemplateIds`, and the Set-SPOTenant reference lists no equivalent parameter for page templates.

The page creation setting is the nearest control. It hides **New > Page** on the Site Pages and Site contents pages and **Settings > Add a page**, but users can still add pages from other modern pages, either from the New menu or from modern web parts such as News. The Graph call needs the SharePoint Administrator role when made on behalf of a user.

On a single site, the Learn page says that to stop members creating or modifying any pages, a site owner goes to Site Pages > Settings > Library settings > Permissions for this document library and sets the Members group to Read.

Microsoft Graph beta documents a [pageTemplate resource](https://learn.microsoft.com/graph/api/resources/pagetemplate?view=graph-rest-beta) for page templates in a site's templates folder, with List, Create, Get, Update and Delete operations, which helps when taking stock of templates saved on sites. Beta APIs are not supported for production use.

## Open questions

- Will Microsoft add a tenant or site setting to hide the **From Microsoft** templates or the gallery as a whole? Watch Message center and the SharePoint admin documentation.
- Can administrators choose which of the 50-plus Microsoft templates appear, as they can for built-in list templates?
- Will Microsoft publish a Learn page for the Template Gallery itself, describing where templates saved on a site are stored and who can save them?
- How will the **Saved on this site**, **From Microsoft** and **From your organization** sections be ordered once organisation page templates finish rolling out?

<!-- rationale
risk: Low. Templates are starting points for pages that authors already have rights to create; the roadmap item describes no new data access or automated action.
cost: Low. The gallery is part of SharePoint, which users reach with a licence that includes SharePoint; the only cost the sources show is time to brief page authors.
impact: Medium. Page authors and site owners notice a new gallery when they create pages; site visitors see only the pages that result.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The gallery does not change what authors can reach and stays within their existing page-creation permission boundaries. | Found: Searched: SharePoint modern page template gallery permissions create publish draft. Read roadmap, organization-page-templates and let-users-create-modern-site-pages; none establishes a permission-boundary or data-access guarantee for the new gallery. | Fix: Replace 'This changes what page authors see, not what they can reach' with 'The roadmap describes a new template-selection experience, not new data access.' Replace the Data exposure bullet with 'No new data access is described in the roadmap item.' Replace the risk rationale with 'Low. The roadmap describes template selection, not new data access or automated action.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is created or published without an author choosing a template and publishing the page. | Found: Searched: SharePoint modern page template gallery permissions create publish draft. Read roadmap, organization-page-templates and let-users-create-modern-site-pages; none establishes this exclusive creation-and-publication sequence for the gallery. | Fix: Replace the bullet with 'The roadmap item describes authors discovering, previewing and selecting templates; it describes no new automated creation or publishing action.'
-->
