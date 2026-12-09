---
title: "OneDrive and SharePoint: thumbnail view for PDFs in the web viewer"
slug: "thumbnail-view-for-pdfs-is-available-in-onedrive-and-sharepoint-on-the-web"
roadmapId: 566696
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "Microsoft plans a thumbnail panel in the OneDrive and SharePoint PDF viewer on the web for browsing pages and jumping to one. No admin setting is documented for it; the August CY2026 target has passed and the status is In development."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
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
updated: "2026-12-09"
roadmapModified: "2026-07-09T23:00:39"
changes:
  - date: "2026-12-09"
    note: "First briefing for roadmap item 566696: a planned thumbnail panel in the OneDrive and SharePoint web PDF viewer, with no admin setting documented."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "4651733d735847fa6aa8bd882be67388"
---

## What's changing

Microsoft plans to add a thumbnail view to the PDF viewer in OneDrive and SharePoint on the web. According to the roadmap item, users will be able to open a thumbnail panel to browse the pages of a PDF visually and jump directly to a selected page, which Microsoft says helps people find a section, chart, image or form page in a long PDF without scrolling page by page.

Microsoft Learn does not describe this web panel yet, so what follows about its behaviour is the roadmap's description. Learn's page on PDF features in OneDrive already documents a **Thumbnail** icon in the OneDrive app for iOS and Android that shows a thumbnail view of a PDF's pages, and says that when a user extracts pages from a PDF in a web browser, the pages are displayed in "thumbnail" view. Neither the roadmap item nor that page states whether the new panel is on by default or needs admin action.

The roadmap record shows the status as In development, with a target of August CY2026, for General Availability and Targeted Release. That target month has passed at the time of writing (December 2026), and the record, last modified on 9 July 2026, still shows In development. The record lists the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds and the Web platform.

## Why it matters

This is a reading aid, not a new route to data. The roadmap describes a panel inside a PDF that a user has already opened, so the people and files in reach do not change. The practical effect is on users and the help desk: a new way to move around long PDFs, and questions about where the panel is and how it differs from the thumbnail view in the OneDrive mobile apps.

Microsoft has not stated what happens on arrival, and no source says existing viewer behaviour changes. With no admin setting documented for the panel, the decision for a service owner is when to tell users, and whether to see it first through Targeted release in tenants that can still use it.

## Risk assessment

**Data exposure**

- No change described: the roadmap item describes a panel that shows the pages of the PDF being viewed and names no new access to files. Check with a pilot user what the panel shows for a sensitivity-label protected PDF before telling users to rely on it for such files.

**Security & identity**

- No change described: the roadmap item names no new app, permission or identity.

**Autonomy & actions**

- No change described: the panel is navigation a person chooses to use, with no automated action.

**Change & support**

- Microsoft Learn documents no tenant setting for the panel at the time of writing (December 2026), so once it ships, preparation is communication rather than configuration.
- The thumbnail view Learn documents for the OneDrive mobile apps shows **All Pages**, **Bookmarked** and **Annotated** options. The roadmap item does not say whether the web panel offers the same options, so expect users who know the mobile view to ask.

## Cost and licensing

**Licence.** The thumbnail view is part of the OneDrive and SharePoint web viewer. The SharePoint service description says that to access SharePoint, users in your organisation need to be assigned a licence that includes SharePoint. The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and can also be purchased as a standalone plan.

**Feature-specific terms.** The roadmap item names no licence, meter or price for the thumbnail view. Learn's page on PDF features in OneDrive lists some PDF features as available free of cost and others (Extract PDF pages, Merge PDFs) as premium, but does not list the web thumbnail panel in either table, so a licence statement specific to this feature is not yet published.

**Indirect costs.** User communication and help desk time.

## Scope

- **Products and platform:** OneDrive and SharePoint, on the Web platform, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the record.
- **Release phases:** General Availability and Targeted Release, per the record.
- **Targeted release:** Microsoft's release options page says that in November 2026 commercial clouds will no longer be able to enrol additional users or tenants in Targeted release, and that Targeted release will be retired in January 2027. The same page says Targeted release is available for customers with the Office 365 GCC plan or the Office 365 GCC High plan and DoD plan for services including OneDrive and SharePoint in Microsoft 365.
- **Roles:** configuring Targeted release options needs the Office Apps Admin, Security Admin or AI Admin role in the Microsoft 365 admin center.
- **Not covered:** the roadmap item describes the web viewer only, and does not mention the OneDrive mobile or desktop apps.

## Governance guidance

### Before rollout

- Check roadmap item 566696 and Message center for a rollout notice, because the August CY2026 target has passed and the status is still In development.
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

- Will the thumbnail panel be on by default for all users when it reaches General Availability, or does it need admin action? Watch Message center and roadmap item 566696.
- What is the new target date, now that August CY2026 has passed with the status still In development?
- Does the web panel offer the same All Pages, Bookmarked and Annotated options as the OneDrive mobile thumbnail view? Watch the Learn page on PDF features in OneDrive.
- Does the panel apply the same restrictions as the viewer to sensitivity-label protected PDFs?
- Will the panel roll out to Targeted release users individually, or only per organisation?

<!-- rationale
risk: Low. The roadmap describes a navigation panel for PDFs a user has already opened, with no new data access, permission or automated action.
cost: Low. Users need a licence that includes SharePoint or OneDrive; no licence, meter or price specific to the thumbnail view is published. The known cost is user communication and help desk time.
impact: Low. People who read PDFs in OneDrive or SharePoint on the web gain a panel they choose to open; the roadmap describes no change to existing viewer behaviour.
-->

<!-- verifier-findings (2026-12-09, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph; rationale: risk / behaviour: The new panel is not a new route to data and does not change the people or files in reach. | Found: Searched: "PDF" "thumbnail" "permissions" OneDrive SharePoint. Read the roadmap and PDF features page; they describe page navigation, but do not state that the new panel preserves all access boundaries. | Fix: Replace the first two sentences of Why it matters with: 'The roadmap describes a reading aid inside a PDF and does not describe new access to files.' Set the risk rationale to: 'Low. The roadmap describes page navigation within a PDF and names no new data access, permission or automated action.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance guidance: Before rollout; Governance controls / availability: Government cloud customers can use the documented steps to manage Targeted release and add help desk users before retirement. | Found: Government cloud customers can manage Targeted release preferences for Microsoft 365 updates by following these steps: Retirement page: In November 2026, administrators can no longer add users to, remove users from, or modify Targeted release enrollment. | Fix: Retain the government-cloud qualification and add after the Before rollout recommendation: 'Microsoft's FAQ explicitly permits government clouds to add, remove or modify Targeted release assignments until retirement, although its retirement page states the November enrolment freeze without that exception.' Cite and add to sources https://learn.microsoft.com/microsoft-365/admin/manage/release-options-faq and https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365
-->
