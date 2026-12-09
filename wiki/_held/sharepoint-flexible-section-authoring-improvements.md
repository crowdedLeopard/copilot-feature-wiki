---
title: "SharePoint: Flexible Section layout guides, persistent gridlines and one-click conversion"
slug: "sharepoint-flexible-section-authoring-improvements"
roadmapId: 567889
topic: "modern-work"
products: ["SharePoint"]
summary: "Page authors get column layout guides, a gridline toggle and one-click conversion of standard sections to Flexible Sections. No admin switch is documented; tell intranet authors what changes in the page editor."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "The SharePoint service description lists Pages and Web parts among features available across all plans that include SharePoint and all SharePoint standalone plans. Nothing specific to these Flexible Section improvements is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["sharepoint","sharepoint-pages","user-experience","adoption"]
sources:
  - title: "SharePoint Flexible Sections just got more predictable and easier to use"
    url: "https://techcommunity.microsoft.com/blog/spblog/sharepoint-flexible-sections-just-got-more-predictable-and-easier-to-use/4548566"
    kind: "blog"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Allow users to create modern pages"
    url: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "SharePoint: Flexible Section Authoring Improvements"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567889"
    kind: "roadmap"
videos: []
related: []
controls:
  - governs: "Tenant-wide switch for Flexible Sections or their new authoring tools"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents neither an admin centre setting nor a Set-SPOTenant parameter for Flexible Sections at the time of writing (December 2026)."
  - governs: "Whether users can create new modern pages from Site Pages, Site contents and the Settings menu"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Pages > Allow users to create new modern pages"
      docs: "https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages"
    api: null
    note: "Today's nearest control, not a control over Flexible Sections: it governs page creation, and users can still add pages from other modern pages. Requires at least SharePoint Administrator."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-20T22:37:15"
changes:
  - date: "2026-12-09"
    note: "New briefing: Flexible Section layout guides, grid toggle and one-click conversion, with the status difference between the roadmap and Microsoft's September 2026 blog."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 50 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 45
  unconfirmed: 5
  contradicted: 0
  attempts: 1
  hash: "5e2f14c3115207eb3438f5a4286f4826"
---

## What's changing

SharePoint page authors get three changes to Flexible Sections, the page section type that lets web parts be resized, moved and overlapped without a fixed column structure. Microsoft Learn does not describe this feature at the time of writing (December 2026); what follows comes from the roadmap item and Microsoft's SharePoint blog post of 1 September 2026.

- **Column layout guides.** Flexible Sections show visual guides that mirror the column structures of standard sections. The blog says a web part added to the canvas "automatically matches the layout guide's column width", and that authors can still resize, reposition or overlap it.
- **Persistent grid layout guides.** A toggle in the page command bar keeps gridlines and layout guides visible while authoring, and the blog describes it as a page-level setting.
- **Convert to Flexible Section.** Authors can convert a standard section into a Flexible Section in a single click from the section property pane. The blog calls the conversion non-destructive: the 1, 2 or 3 column structure, or a 1/3 to 2/3 split, is preserved along with the placement and stacking order of every web part.

The roadmap record lists the item as In development, targeted for August CY2026, for General Availability and Targeted Release, on the Web, in the Worldwide (Standard Multi-Tenant) cloud. The blog post of 1 September 2026 says "Today we're shipping" these improvements. The two sources disagree on status; check your own tenant's page editor.

## Why it matters

This is an authoring change, not a data or security change. Its effect is on how intranet pages look and how consistently they render: the roadmap and the blog both say the aim is layouts that hold up across desktop, mobile and email. Expect page authors to start converting existing standard sections now that it no longer means rebuilding a page, which can change how a published page looks to readers.

The tools sit in the page editor and each author chooses whether to use them; Microsoft documents no admin switch for them. If nobody acts, authors who use Flexible Sections will see the guides, and any author who edits a page can convert its sections. Intranet owners with page design standards or templates will want to say whether conversion is welcome.

## Risk assessment

**Data exposure**
- No change: the improvements alter page layout only and read or share nothing new.

**Security & identity**
- No change: Microsoft describes no new permission or identity. Who can edit a page is still decided by the site's permissions.

**Autonomy & actions**
- No change: nothing runs without an author acting. Web parts snapping to the guide's column width happens only when an author adds one.

**Change & support**
- Converting a standard section changes the section type on a published page. Microsoft says placement and stacking order are preserved, but has not said whether a converted section can be turned back into a standard section.
- Authors used to the earlier Flexible Section behaviour will see new guides and automatic column widths, which may prompt questions to the intranet team.

## Cost and licensing

The SharePoint service description lists Pages and Web parts among the features available across all plans that include SharePoint and all SharePoint standalone plans, and Flexible Sections are a section type in SharePoint pages. Microsoft publishes nothing specific to these improvements: no separate licence or meter is documented for them at the time of writing (December 2026). The indirect cost is the time to update author guidance and page templates.

## Scope

- **Who:** page authors in SharePoint on the web; the roadmap lists Web as the only platform.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability and Targeted Release, per the roadmap record.
- **Sections covered:** the conversion applies to standard sections with 1, 2 or 3 columns or a 1/3 to 2/3 split, per Microsoft's blog.
- **Admin role:** at least SharePoint Administrator is needed to change the organisation-level page creation setting in the controls table.

## Governance guidance

### Before rollout
- Check the page editor on a test site to see whether the grid layout guides toggle and the convert option have arrived, given that the roadmap and the blog disagree on status.
- Decide with intranet owners whether authors may convert sections on high-traffic pages such as the home site, and write it into author guidance.
- Update any page templates or design standards that assume standard sections only.

### At rollout
- Tell page authors about the column layout guides, the grid layout guides toggle in the page command bar and the conversion option in the section property pane.
- Ask authors to preview converted pages on mobile and in email before republishing.

### After rollout
- Review key intranet pages after conversion for layout problems on narrow screens.
- Collect author questions and feed recurring issues back through Microsoft's SharePoint blog or support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Flexible Sections or their new authoring tools</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents neither an admin centre setting nor a Set-SPOTenant parameter for Flexible Sections at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create new modern pages from Site Pages, Site contents and the Settings menu</strong><br><small>Tenant</small><br><small class="controls__note">Today's nearest control, not a control over Flexible Sections: it governs page creation, and users can still add pages from other modern pages. Requires at least SharePoint Administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Pages › Allow users to create new modern pages <a href="https://learn.microsoft.com/sharepoint/let-users-create-modern-site-pages" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no tenant or site setting that turns Flexible Sections or these authoring tools on or off at the time of writing (December 2026). The SharePoint admin center Pages settings cover creating modern pages and commenting on them. The page creation setting needs at least the SharePoint Administrator role; it hides the New > Page and Add a page options, and Microsoft notes that users can still add pages from other modern pages. It governs page creation, not which section types authors use. To stop site members creating or modifying any page on one site, Microsoft's guidance is to set the Members group to Read in the Site Pages library permissions.

## Open questions

- Has the rollout reached your tenant, given the roadmap still shows In development while Microsoft's blog of 1 September 2026 says the improvements shipped? Watch the roadmap item and Message center.
- Can a converted Flexible Section be turned back into a standard section, or is version history the only way back?
- Does a converted section render on mobile and in email exactly as the standard section did?
- Will Microsoft add an admin or site setting to limit Flexible Sections or conversion on key pages such as the home site?

<!-- rationale
risk: Low. These are page-editor tools for authors; Microsoft describes conversion to a Flexible Section as non-destructive, and nothing new is read, shared or run.
cost: Low. Pages are listed in the SharePoint service description as available in every plan that includes SharePoint; the only cost is the time to brief page authors.
impact: Medium. Page and news authors notice the new guides and the conversion option; people who only read pages see no change unless an author converts a section.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The improvements read no new data. | Found: Searched: SharePoint Flexible Sections new permissions data security automatic author layout guides. Opened feature blog and modern-page settings; read security excerpts. No passage states that no new data is read. | Fix: Replace the Data exposure bullet with 'Microsoft describes these as layout-authoring usability improvements.' Remove the assertion that nothing new is read from the risk rationale, and replace 'not a data or security change' in Why it matters with 'focused on page layout'.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The improvements share no new data. | Found: Searched: SharePoint flexible sections authoring improvements data access sharing autonomous actions existing pages rendering. Opened the feature blog; read returned authoring and sharing excerpts. No passage states that these improvements share nothing new. | Fix: Replace the Data exposure bullet with 'Microsoft describes these as layout-authoring usability improvements.' Remove the assertion that nothing new is shared from the risk rationale; retain its supported statement that conversion is non-destructive.
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: Nothing runs without an author acting. | Found: Searched: SharePoint flexible sections authoring improvements data access sharing autonomous actions existing pages rendering. Opened feature blog; read Authoring pages excerpts. No passage excludes all execution without an author's action. | Fix: Replace 'No change: nothing runs without an author acting' with 'The blog describes authors choosing the grid toggle and section conversion'. Remove 'or run' from the risk rationale's unsupported assurance.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Snapping to the layout guide's column width happens only when an author adds a web part. | Found: Searched: SharePoint "flexible sections" "guides". Opened feature blog and read returned section-authoring walkthroughs. The blog says 'When you add a web part', not that addition is the only possible trigger. | Fix: Replace the sentence with: When an author adds a web part to the canvas, it automatically matches the layout guide's column width.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: People who only read pages see no change unless an author converts a section. | Found: Searched: SharePoint flexible sections authoring improvements data access sharing autonomous actions existing pages rendering. Opened feature blog; read Authoring pages excerpts. No passage makes conversion the exclusive condition for reader-visible layout changes. | Fix: Replace the impact rationale with 'Medium. Page and news authors notice the new guides and the conversion option.'
-->
