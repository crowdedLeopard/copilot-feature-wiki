---
title: "OneDrive and SharePoint: thumbnail view for PDFs in the web viewer"
slug: "thumbnail-view-for-pdfs-is-available-in-onedrive-and-sharepoint-on-the-web"
roadmapId: 566696
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "The roadmap item, now marked Launched, describes a thumbnail panel in the OneDrive and SharePoint PDF viewer on the web for browsing pages and jumping to one. No admin setting is documented for it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Comes with the OneDrive and SharePoint licences users already hold: to access SharePoint, users need a licence that includes SharePoint, and OneDrive is included in Microsoft 365, Office 365 and SharePoint plans. No licence terms specific to the PDF thumbnail view are published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["onedrive","sharepoint","pdf-viewer","targeted-release","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 566696"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566696"
    kind: "roadmap"
  - title: "Features available for PDFs in OneDrive in Web and mobiles/iPads"
    url: "https://learn.microsoft.com/sharepoint/onedrive-pdf-features"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Set up the Standard or Targeted release options for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["onedrive-anchored-comments-in-the-pdf-viewer","onedrive-pdf-annotation-for-sensitivity-label-protected-pdfs-in-onedrive-sharepoint-web-vi","onedrive-block-screen-capture-for-sensitivity-labeled-pdfs-in-the-onedrive-and-sharepoint","microsoft-copilot-microsoft-m365-review-pdfs-using-copilot-context-menu-and-ai-actions"]
controls:
  - governs: "Tenant-wide switch for the PDF thumbnail panel in the web viewer"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this panel at the time of writing (December 2026)."
  - governs: "Which users get OneDrive and SharePoint updates early through Targeted release"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Release preferences > Targeted release for selected users"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365"
    api: null
    note: "Steps given for government cloud customers. Commercial clouds cannot enrol more users from November 2026; retirement is planned for January 2027. Needs Office Apps Admin, Security Admin or AI Admin."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-16"
roadmapModified: "2026-12-16T17:17:08"
changes:
  - date: "2026-12-09"
    note: "First briefing for roadmap item 566696: a planned thumbnail panel in the OneDrive and SharePoint web PDF viewer, with no admin setting documented."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Corrected Why it matters and the risk rationale so they no longer say the panel leaves the people and files in reach unchanged; status updated to Launched (General Availability) per the roadmap record, removing stale target-date and Targeted Release statements."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 51 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-23"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "f5b127d0ff1527d3211493fb11a4c72d"
---

## What's changing

Microsoft is adding a thumbnail view to the PDF viewer in OneDrive and SharePoint on the web. According to the roadmap item, users will be able to open a thumbnail panel to browse the pages of a PDF visually and jump directly to a selected page, which Microsoft says helps people find a section, chart, image or form page in a long PDF without scrolling page by page.

Microsoft Learn does not describe this web panel yet, so what follows about its behaviour is the roadmap's description. Learn's page on PDF features in OneDrive already documents a **Thumbnail** icon in the OneDrive app for iOS and Android that shows a thumbnail view of a PDF's pages, and says that when a user extracts pages from a PDF in a web browser, the pages are displayed in "thumbnail" view. Neither the roadmap item nor that page states whether the new panel is on by default or needs admin action.

The roadmap record shows the status as Launched, with a target of August CY2026, for General Availability. The record was last modified on 16 December 2026. It lists the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds and the Web platform.

## Why it matters

The roadmap describes a reading aid inside a PDF and does not describe new access to files. The practical effect is on users and the help desk: a new way to move around long PDFs, and questions about where the panel is and how it differs from the thumbnail view in the OneDrive mobile apps.

Microsoft has not stated what happens on arrival, and no source says existing viewer behaviour changes. With no admin setting documented for the panel, the decision for a service owner is when to tell users.

## Risk assessment

**Data exposure**

- No change described: the roadmap item describes a panel that shows the pages of the PDF being viewed and names no new access to files. Check with a pilot user what the panel shows for a sensitivity-label protected PDF before telling users to rely on it for such files.

**Security & identity**

- No change described: the roadmap item names no new app, permission or identity.

**Autonomy & actions**

- No change described: the panel is navigation a person chooses to use, with no automated action.

**Change & support**

- Microsoft Learn documents no tenant setting for the panel at the time of writing (December 2026), so preparation is communication rather than configuration.
- The thumbnail view Learn documents for the OneDrive mobile apps shows **All Pages**, **Bookmarked** and **Annotated** options. The roadmap item does not say whether the web panel offers the same options, so expect users who know the mobile view to ask.

## Cost and licensing

**Licence.** The thumbnail view is part of the OneDrive and SharePoint web viewer. The SharePoint service description says that to access SharePoint, users in your organisation need to be assigned a licence that includes SharePoint. The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and can also be purchased as a standalone plan.

**Feature-specific terms.** The roadmap item names no licence, meter or price for the thumbnail view. Learn's page on PDF features in OneDrive lists some PDF features as available free of cost and others (Extract PDF pages, Merge PDFs) as premium, but does not list the web thumbnail panel in either table, so a licence statement specific to this feature is not yet published.

**Indirect costs.** User communication and help desk time.

## Scope

- **Products and platform:** OneDrive and SharePoint, on the Web platform, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the record.
- **Release phase:** General Availability, per the record.
- **Targeted release:** Microsoft's release options page says that in November 2026 commercial clouds will no longer be able to enrol additional users or tenants in Targeted release, and that Targeted release will be retired in January 2027. The same page says Targeted release is available for customers with the Office 365 GCC plan or the Office 365 GCC High plan and DoD plan for services including OneDrive and SharePoint in Microsoft 365.
- **Roles:** configuring Targeted release options needs the Office Apps Admin, Security Admin or AI Admin role in the Microsoft 365 admin center.
- **Not covered:** the roadmap item describes the web viewer only, and does not mention the OneDrive mobile or desktop apps.

## Governance guidance

### Before rollout

- Check Message center for a rollout notice for roadmap item 566696, which the roadmap now marks as Launched.
- Review, in GCC, GCC High and DoD tenants, who is set to **Targeted release for selected users** under Release preferences, and add help desk staff, which Microsoft's release options page recommends.
- Draft a short user note that explains the thumbnail panel and how it differs from the thumbnail view in the OneDrive mobile apps.

### At rollout

- Open a long PDF in OneDrive on the web and in a SharePoint document library with a pilot user, and confirm the panel opens and jumps to a selected page as the roadmap describes.
- Open a sensitivity-label protected PDF with a pilot user and check that the panel shows no more than the viewer does.
- Send the user note and brief the help desk on where the panel is.

### After rollout

- Collect help desk questions about the panel for the first weeks and update the user note.
- Record whether the web panel offers the Bookmarked and Annotated options the mobile view has, and correct the guidance if it differs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the PDF thumbnail panel in the web viewer</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this panel at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users get OneDrive and SharePoint updates early through Targeted release</strong><br><small>User</small><br><small class="controls__note">Steps given for government cloud customers. Commercial clouds cannot enrol more users from November 2026; retirement is planned for January 2027. Needs Office Apps Admin, Security Admin or AI Admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Targeted release for selected users <a href="https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting that turns the PDF thumbnail panel on or off at the time of writing (December 2026). The lever shown here is timing: Targeted release decides who sees OneDrive and SharePoint updates early. Microsoft's release options page gives the admin centre steps for government cloud customers; commercial clouds can view existing Targeted release users through the unified release experience but cannot enrol more from November 2026. The page also says some features roll out to the whole organisation at once, in which case selected users do not get them early.

## Open questions

- Is the thumbnail panel on by default for all users now that the roadmap marks it Launched, or does it need admin action? Watch Message center and roadmap item 566696.
- Does the web panel offer the same All Pages, Bookmarked and Annotated options as the OneDrive mobile thumbnail view? Watch the Learn page on PDF features in OneDrive.
- Does the panel apply the same restrictions as the viewer to sensitivity-label protected PDFs?

<!-- rationale
risk: Low. The roadmap describes page navigation within a PDF and names no new data access, permission or automated action.
cost: Low. Users need a licence that includes SharePoint or OneDrive; no licence, meter or price specific to the thumbnail view is published. The known cost is user communication and help desk time.
impact: Low. People who read PDFs in OneDrive or SharePoint on the web gain a panel they choose to open; the roadmap describes no change to existing viewer behaviour.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The panel has no automated action. | Found: Searched: "PDF" "thumbnail" "web" "panel" OneDrive; OneDrive SharePoint PDF thumbnail panel web viewer admin setting default licensing Set-SPOTenant. Read roadmap and onedrive-pdf-features; neither explicitly rules out automated actions. | Fix: Replace the bullet with 'No change described: the roadmap describes navigation a person chooses to use and names no automated action.'
- [contradicted, blocker] controls[1].note; Scope: Targeted release; Governance controls table / date: Targeted release retirement is planned for January 2027 without a different date for government clouds. | Found: Microsoft is retiring Targeted release for Microsoft 365 services in January 2027 for commercial clouds and February 2027 for government clouds. ... This enrollment restriction takes effect in government clouds in January 2027. | Fix: In Scope, replace the retirement clause with 'Targeted release retires in January 2027 for commercial clouds and February 2027 for government clouds; government clouds cannot add, remove or modify enrollment from January 2027.' Replace controls[1].note and its rendered note with 'Steps given for government cloud customers, whose enrollment changes stop in January 2027 and retirement follows in February 2027. Commercial enrollment changes stopped in November 2026; retirement is January 2027. Needs Office Apps Admin, Security Admin or AI Admin.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Government-cloud admins reach selected-user Targeted release through Settings > Org settings > Organization profile > Release preferences > Targeted release for selected users in the Microsoft 365 admin center. | Found: To enable Targeted release for some people in your organization, select Targeted release for selected users, then select Save. ... Choose Select users to add users one at a time, or Upload users to add them in bulk. | Fix: Extend controls[1].ui.path and the corresponding rendered path to 'Settings > Org settings > Organization profile > Release preferences > Targeted release for selected users > Select users'. This reaches the documented control for adding individual users. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365
-->
