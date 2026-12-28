---
title: "OneDrive for iOS: add blank pages, reorder and delete pages in PDFs"
slug: "onedrive-add-blank-pages-reorder-and-delete-pages-in-pdfs-on-ios-devices"
roadmapId: 582960
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft plans to let OneDrive app users on iOS devices add blank pages, reorder pages and delete pages in PDFs, targeted for February CY2027. Microsoft Learn documents no admin setting for it; check fit and brief helpdesk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, or bought as a standalone plan. Whether these page tools will be freemium or premium PDF features is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","pdf-viewer","ios","mobile","intune-app-protection","auditing"]
sources:
  - title: "OneDrive: Add blank pages, reorder and delete pages in PDFs on iOS devices"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582960"
    kind: "roadmap"
  - title: "Features available for PDFs in OneDrive in Web and mobiles/iPads"
    url: "https://learn.microsoft.com/sharepoint/onedrive-pdf-features"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Which apps an Intune app protection policy protects on iOS, including OneDrive (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Which apps an Intune app protection policy protects on iOS, including OneDrive (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["onedrive-annotate-with-apple-pencil-experience-on-onedrive-for-ios","onedrive-presentation-mode-for-pdfs-in-the-ios-app-on-ipad","onedrive-pdf-annotation-for-sensitivity-label-protected-pdfs-in-the-onedrive-apps-ios-and","auditing"]
controls:
  - governs: "Tenant switch for the PDF page tools in the OneDrive app on iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for OneDrive PDF features at the time of writing (December 2026)."
  - governs: "Which apps an Intune app protection policy protects on iOS, including OneDrive"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    note: "Existing control. Applies data protection (cut, copy, paste, save-as) to work data in OneDrive; not a switch for page editing. The request body sets apps."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:03:28"
changes:
  - date: "2026-12-11"
    note: "New briefing: PDF page tools (add blank, reorder, delete pages) planned for the OneDrive app on iOS, targeted for February CY2027."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 48
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "96afdd6f03a75eff2bc7134ff0e56db1"
---

## What's changing

Microsoft plans to let users of the OneDrive app on iOS devices manage the pages of a PDF: add blank pages, reorder existing pages and delete pages, directly within the PDF. The roadmap item says this reduces the need to switch to a separate editing app.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The Learn page on PDF features in OneDrive lists the page tools the mobile app has today, among them rotating pages and bookmarking pages, and, as premium features, extracting pages and merging PDFs. Adding, reordering and deleting pages are not on that page at the time of writing (December 2026). Microsoft has not stated whether the new tools are on by default, or whether an edit is saved over the original file or as a copy.

The roadmap item is In development, targeted for February CY2027, for General Availability on iOS in Worldwide (Standard Multi-Tenant).

## Why it matters

For most tenants this is a convenience for people who handle PDFs on iOS devices rather than a new data path: the roadmap describes editing a PDF inside the OneDrive app, where the file already lives. The point to watch is that deleting pages removes content from a file that colleagues may share or rely on, and Microsoft has not described whether the edit replaces the original. Expect helpdesk questions about pages removed by mistake.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes for people who do not use the new tools, so the work is to check fit, confirm how edits are saved once Microsoft documents it, and tell helpdesk and PDF-heavy teams.

## Risk assessment

**Data exposure**
- No new data path is described: the roadmap describes page edits within a PDF in the OneDrive app. Where an Intune app protection policy targets OneDrive, its data protection settings (cut, copy, paste and save-as restrictions) continue to apply to work data in the app, and those settings are enforced only when the app is used in the work context.

**Security & identity**
- No change described: the roadmap mentions no new sign-in, sharing or permission step.

**Autonomy & actions**
- The roadmap describes edits the user makes; it describes no automated action. Deleting pages is destructive, and Microsoft has not said whether the edit replaces the original file or saves a copy.

**Change & support**
- Helpdesk may be asked to recover pages deleted by mistake; how that is done depends on how the edit is saved.
- The roadmap lists iOS only, so user guidance should not promise the same tools on Android or the web.

## Cost and licensing

OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can also be purchased as a standalone plan, according to the [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description).

The [Learn page on PDF features in OneDrive](https://learn.microsoft.com/sharepoint/onedrive-pdf-features) splits PDF tools into freemium features, available free of cost, and premium features, which are accessible to all OneDrive commercial users with SharePoint in their subscription plan. Which group adding, reordering and deleting pages will fall into is not yet published.

No meter is documented for OneDrive PDF features at the time of writing (December 2026). The known cost is indirect: admin time to update user guidance and brief helpdesk.

## Scope

**Users and devices:** users of the OneDrive app on iOS devices, as the roadmap record describes.

**Clouds:** Worldwide (Standard Multi-Tenant), as the record lists. The record lists no other cloud.

**Status and target:** In development, General Availability targeted for February CY2027.

**Configuration:** Microsoft Learn documents no admin setting for the OneDrive PDF page tools at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Confirm which Intune app protection policies target OneDrive on iOS/iPadOS (Microsoft Intune admin center > Apps > Protection), and that their save-as and copy restrictions match how edited PDFs may leave the app.
- Brief helpdesk that the roadmap targets February CY2027 for the OneDrive app on iOS devices and lists no other platform.
- Identify teams that reorganise PDFs on iOS devices, such as field or sales staff, and plan a short note for them.

### At rollout
- Test with a pilot iOS user, on a copy of a shared PDF, whether deleting or reordering pages changes the original file or saves a new one.
- Check whether the Learn PDF features page lists the new tools as freemium or premium, and update your licensing notes.
- Publish the user note, including how to get pages back if they are deleted by mistake, based on what the pilot shows.

### After rollout
- Search the audit log for Modified file (FileModified) events on a PDF when a user reports lost pages.
- Add recurring helpdesk questions about the page tools to user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant switch for the PDF page tools in the OneDrive app on iOS</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for OneDrive PDF features at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which apps an Intune app protection policy protects on iOS, including OneDrive</strong><br><small>User</small><br><small class="controls__note">Existing control. Applies data protection (cut, copy, paste, save-as) to work data in OneDrive; not a switch for page editing. The request body sets apps.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or user setting that turns the OneDrive PDF page tools on or off at the time of writing (December 2026), and the Set-SPOTenant reference has no parameter for them. Intune app protection policies are the existing control over the OneDrive app on iOS: the Core Microsoft Apps target includes OneDrive, and the settings are enforced only when the app is used in the work context. They govern how work data leaves the app, not whether a user can edit PDF pages. The Graph targetApps action needs the DeviceManagementApps.ReadWrite.All permission, and the Microsoft Graph API for Intune requires an active Intune licence for the tenant. The Microsoft 365 audit log records file activities in SharePoint and OneDrive, including Modified file (FileModified); see [Microsoft Purview Audit](/concepts/auditing/).

## Open questions

- Will adding, reordering and deleting pages be freemium or premium features? Watch the Learn PDF features page.
- Does deleting or reordering pages save over the original PDF in OneDrive or create a new file, and can the earlier version be restored?
- Will the page tools work on PDFs protected by sensitivity labels?
- Will the tools be on by default, and will Microsoft add an admin setting to turn them off? Watch Message center and the roadmap item.

<!-- rationale
risk: Low. The roadmap describes users editing the pages of a PDF inside the OneDrive app, where the file already lives, and describes no new sharing, sign-in or data path.
cost: Low. OneDrive comes with Microsoft 365, Office 365 and SharePoint plans; whether these page tools will be free or premium PDF features is not yet published, so the known cost is admin time.
impact: Low. The roadmap scopes it to PDF editing in the OneDrive app on iOS devices, so it reaches people who work on PDFs on those devices.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist asks readers to check save-as and copy restrictions, but the controls table only documents app targeting. | Found: and that their save-as and copy restrictions match how edited PDFs may leave the app. / Which apps an Intune app protection policy protects on iOS, including OneDrive | Fix: Replace the first Before rollout bullet with 'Confirm which Intune app protection policies target OneDrive on iOS/iPadOS (Microsoft Intune admin center > Apps > Protection).' The removed restrictions check has no corresponding control row.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist asks readers to search audit records, but the controls table has no audit-search row. | Found: Search the audit log for Modified file (FileModified) events on a PDF when a user reports lost pages. / Table rows: Tenant switch for the PDF page tools; Which apps an Intune app protection policy protects on iOS. | Fix: Remove the After rollout bullet 'Search the audit log for Modified file (FileModified) events on a PDF when a user reports lost pages.' It has no corresponding control row; retain the documented FileModified background in Governance controls.
-->
