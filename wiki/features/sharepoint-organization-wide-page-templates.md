---
title: "SharePoint: organisation-wide page templates managed from the brand center"
slug: "sharepoint-organization-wide-page-templates"
roadmapId: 581865
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans central page templates that authors can use across sites in a tenant, managed in the brand center site. Learn says an enabled brand center is required and editors must publish templates before authors see them."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "To access SharePoint, users in your organisation need to be assigned a licence that includes SharePoint. Requirements specific to organisation-wide page templates are not yet published at the time of writing (December 2026), and no price or meter is documented for this feature."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","brand-center","page-templates"]
sources:
  - title: "Create and manage organization page templates in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/organization-page-templates"
    kind: "learn"
  - title: "SharePoint brand center"
    url: "https://learn.microsoft.com/sharepoint/brand-center-overview"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Admin center site permissions reference"
    url: "https://learn.microsoft.com/sharepoint/site-permissions"
    kind: "learn"
  - title: "Remove-SPOOrgAssetsLibrary"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/remove-spoorgassetslibrary?view=sharepoint-ps"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: SharePoint: Organization-wide page templates"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581865"
    kind: "roadmap"
videos: []
related: []
controls:
  - governs: "Activation of the brand center, the site where the roadmap says organisation-wide page templates are managed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Brand center"
      docs: "https://learn.microsoft.com/sharepoint/brand-center-overview"
    api:
      kind: "powershell"
      call: "Remove-SPOOrgAssetsLibrary -BrandCenter"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/remove-spoorgassetslibrary?view=sharepoint-ps"
    note: "Global Administrator sets up the brand center. The cmdlet deactivates Brand Center features for the tenant. Whether this affects page templates is not documented."
  - governs: "A separate switch or setting for organisation-wide page templates"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn documents no separate tenant switch for organisation page templates at the time of writing (December 2026); they require an enabled brand center."
confidence: "medium"
created: "2026-11-25"
updated: "2026-12-14"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-11-25"
    note: "First briefing for this roadmap item: records the roadmap description and the brand center controls Learn documents; Learn has no page for the feature yet."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected: Learn now documents organisation page templates; the brand center is a stated prerequisite, templates must be published, default set to admin-opt-in and licensing to included with SharePoint."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 43 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected: removed the multi-geo open question and stated, from Learn, that organisation page templates support Multi-Geo; removed an after-rollout step about reviewing and removing templates."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 58
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d043483c00e10ab4240d9f741bae1ffc"
---

## What's changing

The roadmap item states that Microsoft is introducing organisation-wide page templates in SharePoint: reusable, approved starting points for page creation across sites within a tenant. It says the templates are managed centrally in the SharePoint site associated with the organisation's brand center, and that they help authors reduce repetitive setup and create pages with consistent content.

Microsoft Learn now documents creating, managing and publishing organisation page templates in the brand center site ([Create and manage organization page templates in SharePoint](https://learn.microsoft.com/sharepoint/organization-page-templates), December 2026). To create organisation page templates, an administrator must first enable the SharePoint brand center. Learn describes the brand center as an app in a designated site in the tenant, of which the page says the organisation can have only one, set up by a Global Administrator, with the site owners of the brand center site able to use the app. In the brand center app, the SharePoint branding experience has an **Organization page templates** section with **New template** and **See all templates**. Authors with access find published templates in the **From your organization** section of the SharePoint Templates gallery and use them to create pages on their sites.

The roadmap record gives the status as In development, with a target date of December CY2026, release phase General Availability, Worldwide (Standard Multi-Tenant) cloud and the Web platform. No preview date is given. These are Microsoft's targets, not commitments. Microsoft Learn says organisation page templates are currently rolling out and might not yet be available for your organisation; this differs from the roadmap record's In development status.

## Why it matters

For a service owner this is a consistency tool: approved starting points mean authors on different sites begin from the same page layout and content, instead of each site building its own. The roadmap places template management in the associated SharePoint site; site owners have full control of that site ([site permissions reference](https://learn.microsoft.com/sharepoint/site-permissions)).

Creating organisation page templates requires an enabled SharePoint brand center. Brand center site editors must create and publish templates before authors with access can discover and use them. The practical decision is whether your brand center is set up and who owns it, because the roadmap places template management there.

## Risk assessment

**Data exposure**

- The roadmap describes templates as reusable starting points for pages. It does not say what content they can hold or who can read them across sites. Treat template content as visible to every author who can start a page, until Microsoft states otherwise, and keep confidential text out of templates.

**Security & identity**

- Template management sits in the brand center site, where the brand center page says site permissions decide who can use the brand center app. Whoever is a site owner there is likely to control what authors across the tenant start from; review that owner list before the feature arrives.

**Autonomy & actions**

- No change: the roadmap describes no agent, automation or background action in this feature.

**Change & support**

- Authors may ask why new pages start with content they did not write. Plan a short note to site owners and authors once the feature reaches your tenant.
- Learn documents one brand center per organisation, created in the primary geo of a tenant. Organisation page templates support Microsoft 365 Multi-Geo: templates are created and managed in the brand center in the tenant's primary geography, and authors with access can use published templates to create pages on sites in other geographies ([organisation page templates](https://learn.microsoft.com/sharepoint/organization-page-templates#use-organization-page-templates-across-geographies)).

## Cost and licensing

To access SharePoint, users in your organisation need to be assigned a licence that includes SharePoint ([SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description)). Requirements specific to organisation-wide page templates are not yet published at the time of writing (December 2026).

No price or meter specific to organisation-wide page templates is published at the time of writing. The roadmap item names none, and the brand center setup steps on Learn name the Global Administrator role and list no licence.

The cost the sources do show is people's time: a Global Administrator to activate the brand center if it is not already set up, and brand managers or site owners to build and maintain the templates. The brand center page documents setup in the Microsoft 365 admin center, and does not describe a charge for it.

## Scope

The roadmap lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform, and the release phase General Availability. It does not list other clouds; that is a record fact, not a statement that the feature is unavailable elsewhere.

The roadmap says the templates are managed in the SharePoint site associated with the organisation's brand center and are offered across sites within a tenant. On Learn, the brand center is set up by a Global Administrator, its app is used by the site owners of the brand center site, and a tenant has a single brand center created in its primary geo. To create organisation page templates, an administrator must first enable the SharePoint brand center.

## Governance guidance

### Before rollout

- Check whether your tenant already has an activated brand center, and note which site hosts it (Microsoft 365 admin center > Settings > Org settings > Brand center).
- Name a brand manager or content owner who will approve what becomes an organisation-wide template.

### At rollout

- Watch Message center and the Microsoft 365 Roadmap item for a rollout notice, since the roadmap shows only a December CY2026 target.
- Tell site owners and authors where templates will come from and who to ask for a new one.

### After rollout

- Test page creation on a site, with a standard author account, and confirm which templates appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Activation of the brand center, the site where the roadmap says organisation-wide page templates are managed</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator sets up the brand center. The cmdlet deactivates Brand Center features for the tenant. Whether this affects page templates is not documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Brand center <a href="https://learn.microsoft.com/sharepoint/brand-center-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-SPOOrgAssetsLibrary -BrandCenter</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/remove-spoorgassetslibrary?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A separate switch or setting for organisation-wide page templates</strong><br><small>Tenant</small><br><small class="controls__note">Learn documents no separate tenant switch for organisation page templates at the time of writing (December 2026); they require an enabled brand center.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The brand center row documents tenant enablement; creating organisation page templates requires an enabled brand center ([organisation page templates](https://learn.microsoft.com/sharepoint/organization-page-templates)). Microsoft Learn does not say whether deactivating the brand center removes published templates.

On the brand center page, a Global Administrator activates the app and, after setup, the site permissions of the brand center site control who can access the app. That page names the SharePoint admin center for permissions but gives no step-by-step path, so it is not a table row. Learn documents no separate setting that turns organisation-wide page templates on or off, and no automation for them, at the time of writing (December 2026).

## Open questions

- Does deactivating the brand center affect organisation-wide page templates? Watch the SharePoint brand center page on Microsoft Learn.
- Do authors or template managers need anything beyond a licence that includes SharePoint? Watch the roadmap item and the SharePoint licensing pages.
- Who decides which authors have access to published templates, and can an administrator limit them to certain sites or audiences? Watch the organisation page templates page on Microsoft Learn.

<!-- rationale
risk: Low. The roadmap describes approved starting points for page creation; nothing in the record or on Learn says the feature reaches new data or acts on its own, and templates reach authors only after an administrator enables the brand center and brand center site editors publish them.
cost: Low. The only cost the sources show is administrator and brand-manager time to set up and maintain templates; a price or meter specific to this feature is not yet published.
impact: Medium. Page authors and the brand managers who would maintain the templates notice it; the roadmap does not say that existing pages or default behaviour change.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / behaviour: Authors with access can use published templates to create pages on sites in other geographies. | Found: Authors with access can use published templates to create pages on sites in other geographies. ... Some web parts might not display as expected in the preview or on pages created from a template in another geography. | Fix: After the cross-geography sentence, add: 'Some web parts might not display as expected in the preview or on pages created from a template in another geography.' Keep the existing organization page templates link. | Source: https://learn.microsoft.com/sharepoint/organization-page-templates
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Brand center activation is reached through Microsoft 365 admin center > Settings > Org settings > Brand center. | Found: In the admin center, go to Settings > Org settings. ... Select Brand center. ... Confirm the existing organization assets site that the brand center recognizes. ... Activate the brand center app. | Fix: Keep the path, which reaches the setup page, and append to controls[0].note and the rendered row: 'On the Brand center page, create the site if the tenant does not use organization assets; otherwise confirm the recognized organization assets site and activate the brand center app.' | Source: https://learn.microsoft.com/sharepoint/brand-center-overview
- [supported, minor] controls[0].note; Governance controls table; Open questions / applicability: Whether deactivating Brand Center features affects organization page templates is undocumented. | Found: When used with the -BrandCenter parameter, this cmdlet removes Brand Center related organization assets libraries and deactivates Brand Center features for the tenant. | Fix: Replace the final two sentences of controls[0].note and its rendered counterpart with: 'The cmdlet removes Brand Center related organization assets libraries and deactivates Brand Center features for the tenant. The reference does not state whether published organization page templates are removed.' Replace the first Open question with: 'Does deactivating the brand center remove published organisation page templates? Watch the SharePoint brand center page on Microsoft Learn.' | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/remove-spoorgassetslibrary?view=sharepoint-ps
-->
