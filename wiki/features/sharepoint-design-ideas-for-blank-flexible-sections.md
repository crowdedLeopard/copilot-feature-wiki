---
title: "SharePoint: Design Ideas suggestions for blank flexible sections"
slug: "sharepoint-design-ideas-for-blank-flexible-sections"
roadmapId: 484054
topic: "modern-work"
products: ["SharePoint"]
summary: "Page authors will be able to open the Design Ideas panel for a blank flexible section, as for standard sections. Microsoft documents no admin switch for Design Ideas; tell intranet authors what to expect."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "March CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The SharePoint service description lists Pages and Web parts among the features available across all plans that include SharePoint and all SharePoint standalone plans. Nothing specific to Design Ideas is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["sharepoint","sharepoint-pages","user-experience","adoption","gcc","gcc-high","dod"]
sources:
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Allow users to create modern pages"
    url: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    kind: "learn"
  - title: "Update settings"
    url: "https://learn.microsoft.com/graph/api/sharepointsettings-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "SharePoint: Design Ideas for Blank Flexible Sections"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=484054"
    kind: "roadmap"
videos: []
related: ["sharepoint-flexible-section-authoring-improvements"]
controls:
  - governs: "Tenant-wide or site switch for Design Ideas"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, Set-SPOTenant parameter or Graph SharePoint setting for Design Ideas at the time of writing (December 2026)."
  - governs: "Whether users can create new modern pages from Site Pages, Site contents and the Settings menu"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Pages > Allow users to create new modern pages"
      docs: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/sharepoint/settings"
      docs: "https://learn.microsoft.com/graph/api/sharepointsettings-update?view=graph-rest-1.0"
    note: "Today's nearest control, not a control over Design Ideas. The request body sets isSitePagesCreationEnabled. Requires at least SharePoint Administrator."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-03-06T22:45:53"
changes:
  - date: "2026-12-09"
    note: "New briefing: Design Ideas suggestions for blank flexible sections, with the nearest page creation control and the passed March CY2025 target."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 34
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "cbabaff1e588d139a04ffd1c7fd43999"
---

## What's changing

SharePoint page authors who add a blank flexible section to a page will be able to open the Design Ideas panel and get suggestions for that blank section, just as they can for standard sections, according to the roadmap item. Microsoft Learn does not describe Design Ideas or flexible sections at the time of writing (December 2026), so what follows about the feature's behaviour is the roadmap's description.

The roadmap describes the panel as something the author opens. It does not say what the suggestions contain, what they are based on, or what happens to the section when an author picks one. Microsoft Learn documents no admin setting for Design Ideas at the time of writing, so this briefing treats it as a choice each author makes in the page editor.

The roadmap record lists the item as In development, targeted for March CY2025, for General Availability and Targeted Release, on Desktop, in the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds. The target month has passed while the status still reads In development, and the record was last modified on 6 March 2025, so check your own tenant's page editor to see whether the option has arrived.

## Why it matters

This is a page-authoring convenience. Its effect is on how intranet pages are laid out: authors who start from a blank flexible section get suggested designs to pick from, as the roadmap says they already can for standard sections. Expect pages built this way to follow Microsoft's suggested layouts rather than your own templates unless your author guidance says otherwise.

If nobody acts, authors who use flexible sections will be able to open Design Ideas for a blank one; the roadmap describes no change to existing pages. Intranet owners who keep page design standards will want to say whether suggested layouts are welcome on key pages.

## Risk assessment

**Data exposure**
- The roadmap describes layout suggestions for an empty section and names no new data source. Microsoft has not described what the suggestions are based on; see Open questions.

**Security & identity**
- No change described: the roadmap names no new permission or identity. Microsoft's guidance for stopping site members creating or modifying any page on a site is to set the Members group to Read on the Site Pages library.

**Autonomy & actions**
- The roadmap describes a panel the author opens to get suggestions; it describes nothing done without the author.

**Change & support**
- Authors may apply suggested layouts that depart from the organisation's page templates or design standards on intranet pages.
- Because the March CY2025 target has passed while the status reads In development, authors may ask why the option is missing; confirm its arrival on a test site before announcing it.

## Cost and licensing

The [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) lists Pages and Web parts among the major features available across all plans (Small Business, Enterprise, Education, GCC, GCC-High and DOD plans) that include SharePoint, and all SharePoint standalone plans. Design Ideas is an option in the page editor. Microsoft publishes no licence, price or meter specific to Design Ideas at the time of writing (December 2026).

The indirect cost is the time to update author guidance and any page design standards.

## Scope

- **Who:** SharePoint page authors who add a blank flexible section to a page.
- **Platforms:** Desktop, as the roadmap record lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Release phase:** General Availability and Targeted Release, per the roadmap record.
- **Admin role:** at least SharePoint Administrator is needed to change the organisation-level page creation setting in the controls table.

## Governance guidance

### Before rollout
- Check the page editor on a test site for the Design Ideas option on a blank flexible section, since the roadmap's March CY2025 target has passed while the status reads In development.
- Decide with intranet owners whether suggested layouts are acceptable on high-traffic pages such as the home site, and write it into author guidance.

### At rollout
- Tell page authors that Design Ideas can be opened for a blank flexible section as well as for standard sections.
- Ask authors to preview pages built from a suggestion before publishing them.

### After rollout
- Review key intranet pages for layouts that depart from your design standards.
- Watch the roadmap item and Message center for a status change or a notice that names an admin setting for Design Ideas.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or site switch for Design Ideas</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, Set-SPOTenant parameter or Graph SharePoint setting for Design Ideas at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create new modern pages from Site Pages, Site contents and the Settings menu</strong><br><small>Tenant</small><br><small class="controls__note">Today's nearest control, not a control over Design Ideas. The request body sets isSitePagesCreationEnabled. Requires at least SharePoint Administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Pages › Allow users to create new modern pages <a href="https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/sharepoint/settings</code> <a href="https://learn.microsoft.com/graph/api/sharepointsettings-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting that turns Design Ideas on or off at the time of writing (December 2026): the Set-SPOTenant reference lists no such parameter, and the Microsoft Graph SharePoint settings update lists no such property. The page creation setting needs at least the SharePoint Administrator role; clearing it hides New > Page on the Site Pages and Site contents pages and Settings > Add a page, and Microsoft notes that users can still add pages from other modern pages. It governs page creation, not Design Ideas. To stop site members creating or modifying any page on one site, Microsoft's guidance is to set the Members group to Read in the Site Pages library permissions.

## Open questions

- Has the option reached tenants, given that the March CY2025 target has passed while the roadmap still shows In development? Watch the roadmap item and Message center.
- What does Design Ideas base its suggestions for a blank flexible section on, and does it read content from the page or site?
- What happens to the blank flexible section when an author picks a suggestion, and can the author undo it?
- Will Microsoft document an admin or site setting to turn Design Ideas off on key pages such as the home site?

<!-- rationale
risk: Low. The roadmap describes layout suggestions that an author opens for an empty section in the page editor; it names no new data source or permission.
cost: Low. The SharePoint service description lists Pages among the features in every plan that includes SharePoint; the only known cost is the time to brief page authors.
impact: Low. Only page authors who add a blank flexible section and choose to open Design Ideas notice the change.
-->
