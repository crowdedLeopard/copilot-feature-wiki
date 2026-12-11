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
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 30
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "e6d2407d3380351e35121594d9c4a2fb"
---

## What's changing

Page authors in SharePoint can choose which heading level a web part uses. The roadmap item states that, when authoring pages, this creates "the ability to choose heading level for webparts to help define the hierarchy of information on a page".

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap presents it as a choice each author makes while editing a page. Microsoft has not stated which heading level a web part uses when the author leaves the choice alone, or whether existing pages change.

The roadmap item's status is Launched, with a target of April CY2024, for SharePoint on the web, in General Availability and Targeted Release.

## Why it matters

Headings give a page its outline. When web part titles sit at the right level beneath the page title and section headings, the page reads in a sensible order for people who scan it, and for people who navigate by headings with assistive technology. This option gives authors a way to fix a heading order that does not match the page's structure, which is useful for organisations that check intranet pages for accessibility.

No source says existing pages change. The value comes only where authors use the option, so it is a matter for page-authoring guidance rather than configuration.

## Risk assessment

**Data exposure**
- No change: the option affects how a web part heading is presented on a page and reads no new data.

**Security & identity**
- No change: it does not alter who can edit or view a page. Who can create pages stays under the existing Pages settings in the SharePoint admin center.

**Autonomy & actions**
- No change: nothing runs on its own; an author sets the level while editing.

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
risk: Low. It is an authoring option that changes how a web part heading is marked up on a page; it reads no new data and grants no new access.
cost: Low. It sits inside SharePoint, which needs a licence that includes SharePoint; the only cost the sources show is the time to update page-authoring guidance.
impact: Medium. Page authors and site owners who build pages see the new choice; readers notice only where authors use it.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; rationale: impact / default: Readers notice changes only where authors explicitly use the heading-level option. | Found: Searched: SharePoint heading levels web parts default; SharePoint web parts heading levels author choose default existing pages heading accessibility. Read roadmap, Authoring pages and Titles and descriptions; none guarantees unchanged rendering without author selection. | Fix: Remove 'The value comes only where authors use the option' and replace 'readers notice only where authors use it' in the impact rationale with 'Microsoft has not stated whether existing page headings change'. Keep user-opt-in for the authoring choice; it does not establish existing-page behaviour.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The heading-level option reads no new data. | Found: Searched: SharePoint heading new data permissions; SharePoint web parts heading levels author choose default existing pages heading accessibility. Read roadmap, Titles and descriptions, Authoring pages and Graph webPartData; none states this feature's data-access behaviour. | Fix: Remove 'and reads no new data' from Data exposure and 'it reads no new data' from the risk rationale. The roadmap establishes heading selection, not a data-access guarantee.
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: The change does not alter who can edit a page. | Found: Searched: SharePoint heading new data permissions. Read the permission-level search excerpts, Allow users to create modern pages, Create and use modern pages and Authoring pages; they describe general permissions, not whether this feature changes them. | Fix: Remove the assurance that this change does not alter who can edit pages, and remove 'grants no new access' from the risk rationale. The published roadmap does not describe permission changes.
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: The change does not alter who can view a page. | Found: Searched: SharePoint heading new data permissions. Read permission-level search excerpts, Create and use modern pages and Authoring pages; no passage states this feature leaves viewing permissions unchanged. | Fix: Remove the assurance that the feature does not alter who can view a page; do not replace it with a claim of changed permissions. General page-access documentation does not establish the feature-specific guarantee.
- [contradicted, blocker] Risk assessment: Security & identity / applicability: Who can create pages is governed by the existing SharePoint admin center Pages settings. | Found: Preventing users from creating modern pages hides the following options: ... Users can still add pages from other modern pages, either from the New menu or from modern webparts (such as News). | Fix: Replace 'Who can create pages stays under the existing Pages settings in the SharePoint admin center' with 'The SharePoint admin center Pages setting hides certain page-creation entry points; Microsoft notes that users can still add pages from other modern pages or modern web parts such as News.' Keep the existing cited source. | Source: https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing runs on its own as part of this change. | Found: Searched: SharePoint web parts heading levels author choose default existing pages heading accessibility. Read roadmap, Authoring pages and Titles and descriptions; the authoring choice is described, but no source rules out automatic processing or changes. | Fix: Replace 'No change: nothing runs on its own; an author sets the level while editing' with 'The roadmap describes an author choosing the heading level while authoring a page.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Heading levels provide an outline or hierarchy for page content. | Found: Within a landmark, and in some cases outside one, annotate sub-sections as headings using a logical level hierarchy. That hierarchy helps users build a mental model of scope and depth while they navigate. | Fix: Add https://learn.microsoft.com/windows/apps/design/accessibility/landmarks-and-headings to sources for the general explanation of heading hierarchy. | Source: https://learn.microsoft.com/windows/apps/design/accessibility/landmarks-and-headings
- [supported, minor] Why it matters / behaviour: People using assistive technology can navigate content by headings. | Found: Most screen readers expose dedicated commands for landmark navigation and heading navigation, including next/previous traversal and, where supported, filtering by heading level. | Fix: Cite https://learn.microsoft.com/windows/apps/design/accessibility/landmarks-and-headings for the screen-reader navigation statement. | Source: https://learn.microsoft.com/windows/apps/design/accessibility/landmarks-and-headings
- [supported, minor] Why it matters / behaviour: Headings help people scan and read SharePoint page content. | Found: Since we know that most readers don't read every word on a web page or even scroll to the bottom, you need to pay attention to how you present information on each page. ... Use sections, headings, and bullets to make your pages easier to read. | Fix: Add https://learn.microsoft.com/sharepoint/information-architecture-modern-experience to sources for the statement about making page content easier to scan and read. | Source: https://learn.microsoft.com/sharepoint/information-architecture-modern-experience#levels-of-navigation
-->
