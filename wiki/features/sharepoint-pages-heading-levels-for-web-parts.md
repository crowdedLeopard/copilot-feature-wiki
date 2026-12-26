---
title: "SharePoint pages: page authors choose the heading level for web parts"
slug: "sharepoint-pages-heading-levels-for-web-parts"
roadmapId: 387500
topic: "modern-work"
products: ["SharePoint"]
summary: "Page authors can choose the heading level a web part uses, to give pages a clearer structure. Launched; Microsoft documents no admin switch. No admin action is needed beyond telling page authors."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "April CY2024"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Pages and web parts are part of SharePoint, and the SharePoint service description says users need a licence that includes SharePoint. Nothing specific to heading levels is published."
audiences: ["service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-pages","accessibility","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 387500"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=387500"
    kind: "roadmap"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Allow users to create modern pages"
    url: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    kind: "learn"
  - title: "IPropertyPaneHeadingProps interface"
    url: "https://learn.microsoft.com/javascript/api/sp-property-pane/ipropertypaneheadingprops"
    kind: "learn"
  - title: "Landmarks and Headings - Windows apps"
    url: "https://learn.microsoft.com/windows/apps/design/accessibility/landmarks-and-headings"
    kind: "learn"
  - title: "Introduction to SharePoint information architecture"
    url: "https://learn.microsoft.com/sharepoint/information-architecture-modern-experience"
    kind: "learn"
videos: []
related: ["sharepoint-design-ideas-for-quick-links-webpart"]
controls:
  - governs: "Tenant-wide switch for the web part heading level option"
    scope: "tenant"
    ui: null
    api: null
    note: "The SharePoint admin center Pages settings cover page creation and commenting, not heading levels."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-24T23:15:57"
changes:
  - date: "2026-12-11"
    note: "New briefing: launched option for page authors to set web part heading levels; no admin control documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 36 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the risk assessment: removed unsupported statements about data access, permissions and automatic behaviour, and restated what the Pages setting hides; added accessibility and information architecture sources."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 33 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 39
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "0908212460e245d936982aeae31b3dc4"
---

## What's changing

Page authors in SharePoint can choose which heading level a web part uses. The roadmap item states that, when authoring pages, this creates "the ability to choose heading level for webparts to help define the hierarchy of information on a page".

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap presents it as a choice each author makes while editing a page. Microsoft has not stated which heading level a web part uses when the author leaves the choice alone, or whether existing pages change.

The roadmap item's status is Launched, with a target of April CY2024, for SharePoint on the web, in General Availability and Targeted Release.

## Why it matters

Headings give a page its outline. When web part titles sit at the right level beneath the page title and section headings, the page reads in a sensible order for people who scan it, and for people who navigate by headings with assistive technology. This option gives authors a way to fix a heading order that does not match the page's structure, which is useful for organisations that check intranet pages for accessibility.

No source says existing pages change. It is a matter for page-authoring guidance rather than configuration.

## Risk assessment

**Data exposure**
- No change: the option affects how a web part heading is presented on a page.

**Security & identity**
- The SharePoint admin center Pages setting hides certain page-creation entry points; Microsoft notes that users can still add pages from other modern pages or modern web parts such as News.

**Autonomy & actions**
- The roadmap describes an author choosing the heading level while authoring a page.

**Change & support**
- Authors who are not told about the option may leave heading levels inconsistent across sites, which undermines accessibility checks on intranet pages.
- Microsoft has not stated the default level or whether existing pages are affected, so expect occasional questions from authors about why headings look or behave differently.

## Cost and licensing

Pages and web parts are SharePoint features. The SharePoint service description lists Pages and Web parts among the features available to Small Business, Enterprise, Education, GCC, GCC-High and DOD plans, and says users need to be assigned a licence that includes SharePoint. A licence or meter specific to heading levels is not yet published.

The indirect cost is the time to add heading guidance to page-authoring standards and to tell site owners.

## Scope

- **Who:** page authors in SharePoint on the web, as the roadmap item describes it.
- **Licence:** a licence that includes SharePoint (SharePoint service description).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Web.
- **Rollout:** General Availability and Targeted Release; status Launched, target April CY2024.
- **Custom web parts:** Microsoft has not said whether custom SharePoint Framework web parts get the same choice.

## Governance guidance

### Before rollout
- Confirm with a test page that authors in your tenant can see the heading level choice on web parts, since the item is Launched.
- Decide which heading levels page authors should use beneath the page title and section headings, and record it in your intranet authoring standards.

### At rollout
- Tell site owners and page authors about the option and the agreed heading levels, through your intranet or communication-site owners channel.
- Add a heading-order check to any accessibility review you run on key communication sites.

### After rollout
- Spot-check high-traffic pages for heading order when they are next edited.
- Watch Message center and the Learn pages for SharePoint pages for documentation of the default heading level.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the web part heading level option</strong><br><small>Tenant</small><br><small class="controls__note">The SharePoint admin center Pages settings cover page creation and commenting, not heading levels.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting for this option at the time of writing (December 2026). The SharePoint admin center Pages settings document two choices: whether users can create new modern pages, and whether commenting on modern pages is allowed; neither governs heading levels. Heading order is therefore a matter for authoring guidance.

## Open questions

- Which heading level does a web part use when the author does not choose one, and did the change alter headings on existing pages? Watch the SharePoint pages documentation on Microsoft Learn.
- Which first-party web parts offer the heading level choice? Watch Message center and the Learn page for SharePoint pages.
- Will custom SharePoint Framework web parts get the same choice? The SharePoint Framework reference lists a preview `headingLevel` property described as the heading level of the web part title header; Microsoft has not linked it to this roadmap item.

<!-- rationale
risk: Low. It is an authoring option that changes how a web part heading is marked up on a page.
cost: Low. It sits inside SharePoint, which needs a licence that includes SharePoint; the only cost the sources show is the time to update page-authoring guidance.
impact: Medium. Page authors and site owners who build pages see the new choice; Microsoft has not stated whether existing page headings change.
-->
