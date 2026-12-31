---
title: "SharePoint: redesigned document library command bar, views and filters on the web"
slug: "sharepoint-updated-document-library-user-experience"
roadmapId: 500870
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint document libraries on the web get a OneDrive-style layout: views and filters up front, a redesigned command bar and one menu for view tools. Marked Launched. No admin setting is documented; prepare users and help desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The SharePoint service description lists document libraries among features available across all plans that include SharePoint, and users need a licence that includes SharePoint. Nothing specific to the updated experience is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["sharepoint","views","user-experience","adoption","gcc","gcc-high","dod"]
sources:
  - title: "SharePoint: Updated Document Library User Experience"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500870"
    kind: "roadmap"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Change the default list and library experience"
    url: "https://learn.microsoft.com/sharepoint/change-default-list-and-library-experience"
    kind: "learn"
  - title: "Opting out of the modern list and library experience"
    url: "https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout"
    kind: "learn"
videos: []
related: ["sharepoint-lists-refreshed-user-experience","onedrive-refreshed-file-browsing-and-filtering-experience-in-onedrive-web","onedrive-document-library-views-now-available-in-onedrive"]
controls:
  - governs: "Tenant-wide or site-wide switch to turn the updated document library experience on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting in the SharePoint admin center or Set-SPOTenant at the time of writing (December 2026)."
  - governs: "Whether a library opens in the new (modern) or the classic experience"
    scope: "other"
    ui:
      surface: "SharePoint library settings (site owner)"
      path: "List settings > Advanced settings"
      docs: "https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout"
    api:
      kind: "powershell"
      call: "$list.ListExperienceOptions = 2"
      docs: "https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout"
    note: "Existing setting, not a control over this update. Values 0 = Auto, 1 = modern, 2 = classic, set through PnP PowerShell. Classic loses new-experience features such as the Filters pane."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-06T23:00:47"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched redesign of SharePoint document libraries on the web, with licensing from the SharePoint service description and the existing classic opt-out setting."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 50 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 48
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "f6353ade33b6ef2592717a3dd1aa1aec"
---

## What's changing

Microsoft is redesigning the SharePoint document library page on the web so that it works more like OneDrive. Microsoft Learn does not describe this updated experience yet, so what follows about its behaviour is the roadmap item's description.

According to the roadmap item, custom views and filters are brought "front and center" in a document library, as they are in OneDrive, and the command bar is redesigned. The view customisation tools are grouped under one simplified menu, from which users apply conditional formatting or organise items by metadata. The item names no new capability and nothing that changes the files, permissions or metadata already in a library; it changes where existing tools sit.

The roadmap record gives the status as Launched, with a target of November CY2025, through Targeted Release and General Availability. It lists the web platform and the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds.

## Why it matters

This is a change to a page most SharePoint users open every day, so the cost lands on support and adoption rather than on security or budget. Users who have learned where views, filters, grouping and formatting live will find them moved, and training material, screenshots and help desk scripts that describe the old command bar go out of date. Expect a rise in "where has the button gone" questions from heavy library users such as records teams and project offices.

Microsoft has not stated whether the updated experience is applied to every library automatically or whether users or site owners can switch back to the previous layout. With the item marked Launched more than a year after its November CY2025 target, plan as if users already see it or soon will, and treat it as a communication task rather than a configuration task.

## Risk assessment

**Data exposure**
- No change described: the roadmap item moves existing view and filter tools and names no new access to files or metadata.

**Security & identity**
- No change described: the item says nothing about permissions, sharing or sign-in in document libraries.

**Autonomy & actions**
- No change: the item describes no automated or AI-driven action.

**Change & support**
- The redesigned command bar and the single menu for view tools move controls users rely on, so guides and help desk scripts need updating. Microsoft Learn documents no admin setting that turns the updated experience on or off at the time of writing (December 2026).
- Some libraries are shown in the classic experience, a separate page design: Microsoft says many sites with features or customisations that do not work in the new experience switch back to classic automatically. When a user reports a library that looks different from the rest, the library-level experience setting in the controls table shows which experience it uses.

## Cost and licensing

Users need a licence that includes SharePoint: the [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) says that to access SharePoint, users need to be assigned a licence that includes SharePoint, and it lists document libraries among the major features available across all plans that include SharePoint (Small Business, Enterprise, Education, GCC, GCC-High and DOD) and all SharePoint standalone plans.

The roadmap item and the service description publish no separate licence, price or meter for the updated experience. The cost an organisation can plan for is staff time: updating end-user guides and screenshots, briefing the help desk, and answering questions from heavy library users.

## Scope

- **Who**: users who work in SharePoint document libraries, with a licence that includes SharePoint.
- **Platforms**: web, as the roadmap record lists.
- **Clouds**: Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists.
- **Rollout**: Targeted Release and General Availability; status Launched; target November CY2025.
- **Roles**: no admin role is named for this change, because no admin setting for it is documented.

## Governance guidance

### Before rollout
- Open a document library in a browser with a pilot user and confirm whether the redesigned command bar and grouped view menu are already present in your tenant.
- Identify libraries whose owners depend on custom views, conditional formatting or grouping by metadata, and tell their site owners where the view tools now sit.
- Update end-user guides, screenshots and help desk scripts that describe the document library command bar.

### At rollout
- Tell users, through your usual adoption channel, that document libraries on the web now follow the OneDrive layout, with views and filters at the top and view tools under one menu.
- Brief the help desk to check a library's experience setting (List settings > Advanced settings) when a user reports that a library looks different from the rest.

### After rollout
- Review libraries set to the classic experience and keep classic only where customisations do not work in the new experience, as Microsoft's opt-out guidance describes.
- Watch Message center for a post about this roadmap item and re-check whether Microsoft has added a setting or published its default behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or site-wide switch to turn the updated document library experience on or off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting in the SharePoint admin center or Set-SPOTenant at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a library opens in the new (modern) or the classic experience</strong><br><small class="controls__note">Existing setting, not a control over this update. Values 0 = Auto, 1 = modern, 2 = classic, set through PnP PowerShell. Classic loses new-experience features such as the Filters pane.</small></td><td data-label="Admin UI"><strong>SharePoint library settings (site owner)</strong><br>List settings › Advanced settings <a href="https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>$list.ListExperienceOptions = 2</code> <a href="https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting for this redesign at the time of writing (December 2026), so the first row records that gap. The [Change the default list and library experience](https://learn.microsoft.com/sharepoint/change-default-list-and-library-experience) page also says it is no longer possible to select the classic experience as the default for all sites in an organisation.

The second row is an existing setting, not a control over this update: it chooses between the new (modern) and classic experiences for one library. Microsoft's [opt-out guidance](https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout) presents it for lists whose customisations do not work in modern, and the classic experience lacks capabilities of the new one, including the Filters pane and column formatting. The same page opts out a whole site collection with `Enable-PnPFeature -Identity E3540C7D-6BEA-403C-A224-1A12EAFEE4C4 -Scope Site`; the library-level setting overrides the web and site collection settings. PnP PowerShell is an open-source tool with community support and no Microsoft SLA. Users can also choose the default experience for an individual list or library, overriding what an administrator sets.

## Open questions

- Is the updated layout applied to every modern document library automatically, or can users or site owners switch back to the previous layout? Watch Message center and the SharePoint documentation.
- Will Microsoft add a tenant or site setting to defer or turn off the redesign, in the SharePoint admin center or in Set-SPOTenant?
- Do SharePoint Framework command set extensions and other customisations keep their place in the redesigned command bar?
- Does the redesign also reach SharePoint lists, or only document libraries, and does it change any public or personal views already saved in a library?

<!-- rationale
risk: Low. The roadmap item describes a change to how document libraries look and where commands sit; it describes no new data access, sharing or automated action.
cost: Low. Document libraries are listed among SharePoint features in all plans that include SharePoint, so the only cost shown is admin and support time to update guides and answer user questions.
impact: High. Everyone who works in SharePoint document libraries in a browser meets a redesigned command bar and a new place for views, filters and formatting tools.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Most SharePoint users open the document library page every day. | Found: Searched: SharePoint "most users" "document libraries" "every day". Read returned Customize your SharePoint team site for file storage and sharing and Intro to file collaboration excerpts, roadmap and service description; none establishes daily page use by most users. | Fix: Replace 'This is a change to a page most SharePoint users open every day' with 'This is a change to the page used to work in SharePoint document libraries'.
- [unsupported, major] Governance guidance: At rollout / behaviour: The redesign places views and filters at the top. | Found: Searched: SharePoint "500870" views filters top; SharePoint "updated document library user experience" views filters command bar. Read roadmap, results and cited experience pages; the roadmap says 'front and center', not 'at the top'. | Fix: Replace 'with views and filters at the top' with 'with custom views and filters brought front and center, as the roadmap describes'.
- [contradicted, blocker] rationale: impact; Why it matters; Risk assessment: Change & support / consistency: Every person working in SharePoint document libraries in a browser encounters the redesigned command bar and relocated tools. | Found: Everyone who works in SharePoint document libraries in a browser meets a redesigned command bar ... Microsoft has not stated whether the updated experience is applied to every library automatically ... Some libraries are shown in the classic experience | Fix: Keep the impact rating, but replace its rationale with 'High. The roadmap describes a redesigned command bar and regrouped view tools for document library users on the web; Microsoft has not stated whether every library receives this layout automatically.' This removes the factual assertion of universal application.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance guidance: At rollout; rendered controls table / admin-path: The library experience setting is reached through List settings > Advanced settings. | Found: To control the experience at the library level, you can go to List settings > Advanced settings, and change the behavior. | Fix: Extend the path to 'List settings > Advanced settings > List experience' in the front matter, rendered table and checklist. Add https://learn.microsoft.com/troubleshoot/sharepoint/lists-and-libraries/modern-view-compatibility-checklist to sources for the List experience section; retain the existing docs link. | Source: https://learn.microsoft.com/sharepoint/dev/transform/modernize-userinterface-lists-and-libraries-optout
- [supported, minor] controls[1].ui.surface; rendered controls table / role: A SharePoint site owner can manage the library experience setting. | Found: Site owners have full control of the SharePoint site. | Fix: Add https://learn.microsoft.com/sharepoint/site-permissions to sources to support the site-owner role named on the control surface. | Source: https://learn.microsoft.com/sharepoint/site-permissions
-->
