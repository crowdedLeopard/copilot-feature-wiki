---
title: "SharePoint: forms in document libraries for collecting files and metadata"
slug: "sharepoint-document-libraries-a-new-forms-experience-for-streamlined-document-collection"
roadmapId: 489834
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans forms inside SharePoint document libraries that people in the organisation can use to upload files and metadata through a link. No admin switch is documented, so check where uploads land and brief site owners."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The SharePoint service description says users need a licence that includes SharePoint. Nothing specific to library forms is published. Document generation forms, a separate Copilot-based form type, need a Microsoft Copilot licence for form creators."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","file-upload","sharing","power-automate","document-generation","gcc","gcc-high","dod"]
sources:
  - title: "SharePoint: Document Libraries - A new forms experience for streamlined document collection"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489834"
    kind: "roadmap"
  - title: "Microsoft SharePoint Connector in Power Automate"
    url: "https://learn.microsoft.com/sharepoint/dev/business-apps/power-automate/sharepoint-connector-actions-triggers"
    kind: "learn"
  - title: "Generate structured documents in a SharePoint document library"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-structured-document-generation"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Control settings for Microsoft Lists"
    url: "https://learn.microsoft.com/sharepoint/control-lists"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["sharepoint-power-automate-trigger-and-action-for-forms-in-sharepoint","m365-copilot-structured-document-generation-with-forms","m365-copilot-generate-documents-using-forms-in-sharepoint-with-power-automate"]
controls:
  - governs: "Whether forms in document libraries are available in the tenant or on a site"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for library forms at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-10-15T22:45:29"
changes:
  - date: "2026-12-09"
    note: "New briefing: forms in SharePoint document libraries, with the form type as Microsoft Learn names it and the admin settings it does not yet document."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 39
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "223164f5bc735783c3b5083a6291f29a"
---

## What's changing

Microsoft plans to add forms to SharePoint document libraries, so that a library can collect files and their metadata through a form instead of people uploading directly. The roadmap item states that users can create custom forms in a library for file uploads and metadata submission, and that forms can be shared as links within the organisation, "facilitating document collection without additional access".

Microsoft Learn does not describe this feature on a page of its own yet, so what follows about its behaviour is the roadmap's description. Learn does name the form type: the SharePoint connector article for Power Automate lists "list forms, file upload forms, and document generation forms" as the supported form types for its **When a form is submitted** trigger, and says list forms and file upload forms are not part of the AI in SharePoint preview. The page on document generation forms describes a **Forms** command on the document library command bar and says conditional field visibility is also available for file upload forms.

The roadmap record lists the item as In development, for general availability on the web, with a target of November CY2025. That target is now more than a year past and the status has not moved, so treat the timing as open. The record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft has not stated whether forms are available to site users on arrival or need an administrator to turn them on.

## Why it matters

This gives every library a front door that people outside the library's membership can walk through. A site owner who today would have to give people access to the library can instead send them a form link. That is convenient for collecting CVs, invoices or evidence, and it also means files can arrive in a library from people the site owner never added. Where those files go, who can see them once they arrive, and whether the library's labels and retention apply are not yet documented.

Microsoft has not stated what happens on arrival, and no source says existing libraries change. Because Microsoft Learn documents no tenant or site setting for library forms at the time of writing (December 2026), the practical lever is guidance to site owners rather than a switch.

## Risk assessment

**Data exposure**
- The roadmap says forms collect documents "without additional access", so people who cannot open a library can still put files into it. Whether a submitter can see their own or others' uploads afterwards is not documented for file upload forms; for document generation forms, Microsoft says submitters do not automatically get access to the destination library.
- Confirm in a pilot who can read files submitted by form before sensitive collections (HR, legal) move to forms.

**Security & identity**
- The roadmap describes sharing as links within the organisation. Microsoft has not stated whether a form link can be opened by guests or people outside the tenant, or which sharing setting governs it.

**Autonomy & actions**
- The Power Automate trigger **When a form is submitted** supports file upload forms and passes metadata about uploaded documents, so a maker's flow can route, copy or approve submissions automatically.

**Change & support**
- Site owners get a new way to collect files, and people receive form links in Teams or email. Expect questions about where a submitted file went and why the submitter cannot see it.

## Cost and licensing

- **Licence:** the SharePoint service description states that users need a licence that includes SharePoint to access SharePoint. It publishes no licence or meter specific to forms in document libraries.
- **Related form type:** the document generation forms page lists a Microsoft Copilot licence as a prerequisite for people who create and configure those forms. The SharePoint connector article says file upload forms are not part of the AI in SharePoint preview, so that requirement is documented for document generation forms only.
- **Indirect costs:** admin and site owner time to test forms and write guidance.
- **Not yet published:** whether forms in libraries carry any licence condition of their own.

## Scope

- **Who:** the roadmap says users can create forms in libraries and share them as links within the organisation. Which library permission is needed to create a file upload form is not documented; for document generation forms, Microsoft requires **Edit** permissions on the library.
- **Clouds (from the record):** Worldwide (Standard Multi-Tenant), GCC, GCC High, DoD.
- **Platform:** Web.
- **Release phase:** General Availability, status In development, target November CY2025.
- **Out of scope:** document generation forms, which build a Word or PDF document from a template with Copilot, are a separate form type with their own briefing: /features/m365-copilot-structured-document-generation-with-forms/.

## Governance guidance

### Before rollout
- Watch Message center for a post on roadmap item 489834 that states the default and any admin setting.
- Identify the sites that collect documents from many people today (HR, procurement, finance) and name the site owners who will be asked about forms.
- Decide whether forms may be used for sensitive collections before Microsoft documents who can see submitted files.

### At rollout
- Test a file upload form on a pilot site: submit as a user with no library access and confirm where the file lands, who can see it and whether the library's sensitivity label and retention apply.
- Test whether a form link opens for a guest account, and record the result for site owners.
- Brief site owners on what a form link allows, and on the receipt and access questions submitters will raise.

### After rollout
- Ask makers who build flows on the **When a form is submitted** trigger to document where those flows copy submitted files.
- Review the pilot findings against Microsoft's documentation once a Learn page for file upload forms is published.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether forms in document libraries are available in the tenant or on a site</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for library forms at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide or site-level setting that turns forms in document libraries on or off at the time of writing (December 2026). The Set-SPOTenant reference lists no parameter for library forms, and the Microsoft Lists control page covers only personal list creation and built-in list templates. Until Microsoft documents a setting, control rests on what site owners choose to collect by form and on the guidance administrators give them.

## Open questions

- Is the forms experience available to every site user on arrival, or does an administrator or site owner turn it on? Watch Message center and the SharePoint admin documentation.
- Which library permission is needed to create a file upload form, and can a site owner stop members creating them?
- Who can see a file after it is submitted through a form: the submitter, the form creator, or only people with library access?
- Can a form link be opened by guests or people outside the organisation, and which sharing setting governs it?
- Does a library's default sensitivity label, retention label or data loss prevention policy apply to files submitted through a form?

<!-- rationale
risk: Medium. The roadmap says forms let people upload files to a library through a link without additional access, and Microsoft Learn documents no tenant setting for library forms at the time of writing.
cost: Low. Using SharePoint needs a licence that includes SharePoint; Microsoft has published no separate licence or meter for library forms, so the known cost is admin and site owner time.
impact: Medium. Site owners and teams that collect documents (HR, procurement, project offices) will build forms; people sent a form link see a new way to submit files.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Open questions: sensitivity labels / absence: Whether a library's default sensitivity label applies to files uploaded through a form is not documented. | Found: Then, any new files uploaded to that library, or existing files edited in the library will have that label applied if they don't already have a sensitivity label, or they have a sensitivity label but with [lower priority](sensitivity-labels#label-priority-order-matters). | Fix: Replace the last sentence of the first Why it matters paragraph with 'The precise upload destination and post-submission access for file upload forms are not yet documented.' Remove the final Open questions bullet rather than presenting library-default labeling applicability as unpublished. Microsoft's library-default labeling rule covers newly uploaded supported files, subject to its labeling prerequisites and override rules, at https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-default-label. | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-default-label
- [contradicted, blocker] Why it matters; Open questions: retention / absence: Whether a library's retention labeling applies to files submitted through a form is not documented. | Found: You can apply a default retention label to all content in a SharePoint library, folder, or document set. Documents in that location then inherit your selected default retention label. | Fix: Use the same narrowed Why it matters sentence: 'The precise upload destination and post-submission access for file upload forms are not yet documented.' Remove the final Open questions bullet. The published default retention rule covers all new unlabeled items, with inheritance from the nearest folder and an exception for subsequently migrated files; no form-specific exemption is stated at https://learn.microsoft.com/purview/create-apply-retention-labels. | Source: https://learn.microsoft.com/purview/create-apply-retention-labels
- [contradicted, blocker] Open questions: data loss prevention / absence: Whether data loss prevention applies to form-submitted files stored in the library remains an unpublished applicability question. | Found: In SharePoint and OneDrive, DLP scans existing items as well as new ones and generates an alert whenever a match is found. | Fix: Remove the final Open questions bullet. Microsoft documents DLP for data at rest in SharePoint sites, including new items; what a particular configured policy detects or blocks can still be tested, but the general applicability of DLP to stored library files is not unpublished. Reference: https://learn.microsoft.com/purview/dlp-learn-about-dlp. | Source: https://learn.microsoft.com/purview/dlp-learn-about-dlp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Related form type / licensing: Creators and configurators of the separate document generation form type need a Microsoft Copilot licence. | Found: Content managers, or users who create and configure forms, must have a [Microsoft Copilot license](/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing) assigned. | Fix: Qualify the related form type in licensing.notes and the Related form type bullet as 'document generation forms in the AI in SharePoint public preview'. The cited SharePoint connector article states 'Document generation forms are part of AI in SharePoint Public Preview'; do not present these neighbouring requirements as final or apply them to file upload forms. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-structured-document-generation
-->
