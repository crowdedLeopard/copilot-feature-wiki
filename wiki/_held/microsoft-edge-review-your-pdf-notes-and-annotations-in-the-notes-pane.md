---
title: "Microsoft Edge: Notes pane lists PDF highlights, notes, ink and comments in the built-in PDF viewer"
slug: "microsoft-edge-review-your-pdf-notes-and-annotations-in-the-notes-pane"
roadmapId: 577542
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Microsoft plans a Notes pane in the Edge PDF viewer that lists a document's highlights, notes, ink and comments in page order. It is a user-facing change; no admin setting for it is documented, so communication is the main task."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "The PDF reader is built into Microsoft Edge and is deployed and updated with the browser. Microsoft has not yet published any licence or meter for the Notes pane."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["microsoft-edge","pdf-viewer","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap 577542"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577542"
    kind: "roadmap"
  - title: "PDF reader in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-pdf"
    kind: "learn"
  - title: "AlwaysOpenPdfExternally"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge release notes for Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
videos: []
related: ["microsoft-edge-organize-and-merge-pdf-files-in-the-built-in-pdf-reader","microsoft-edge-allow-users-to-translate-pdf-documents-into-their-preferred-language","microsoft-edge-pdf-viewer-performance-improvement-and-minor-visual-updates","microsoft-edge-adding-support-for-viewing-sensitivity-labels-applied-to-a-microsoft-inform"]
controls:
  - governs: "Whether PDFs open in the Edge built-in viewer, and so whether users reach the Notes pane"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Always open PDF files externally"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    api:
      kind: "other"
      call: "Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    note: "Disables the whole internal PDF viewer, not only the Notes pane. If Edge is the default PDF reader, PDFs continue to open in Edge. macOS preference key: AlwaysOpenPdfExternally."
  - governs: "Policy that turns off the Notes pane or PDF annotations"
    scope: "other"
    ui: null
    api: null
    note: "The Edge policy reference lists no such policy at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-22T22:58:40"
changes:
  - date: "2026-12-05"
    note: "New briefing on the planned Notes pane in the Edge PDF viewer, targeted for January CY2027."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "91552a90ccada80250fb4573cf0705f7"
---

## What's changing

Microsoft plans to add a Notes pane to the built-in PDF viewer in Microsoft Edge. According to the roadmap item, the pane lists highlights, text notes, ink notes and comments in page order, so users can revisit them without paging through the document. From the pane, users can search and filter their annotations, jump to each one in the document, and edit, delete or add comments.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The existing PDF reader page already documents inking, highlighting and text notes (added through the **Add Comment** option on the right-click menu). The Notes pane, as the roadmap describes it, gathers these annotation types in one list.

The roadmap item is **In development**, with a target of **January CY2027** for General Availability, Worldwide (Standard Multi-Tenant) cloud. The record lists the platform as Web, and its description says the feature is available for Windows and macOS devices. Microsoft has not stated whether the pane appears by default or is a controlled feature rollout.

## Why it matters

This is a reading and review aid. The roadmap describes the pane as a list of the annotations in the open document, so it changes how quickly people find comments rather than naming anything new they can reach. The service-owner concern is support: users who review contracts or reports in Edge will ask where the pane is and how it relates to the existing comment icons and highlight menu.

Microsoft has not stated what happens on arrival, and no source says existing PDF behaviour changes. If the pane appears with an Edge update around the January CY2027 target, user guidance will need a line about it. Expect one side effect: comments left in a PDF before it is shared become easier for the recipient to find, if the pane lists every author's annotations (an open question below).

## Risk assessment

**Data exposure**
- The roadmap describes the pane as listing annotations in the open document; it names no new data source or service. Microsoft has not said whether the pane shows annotations by other authors in a received PDF. If it does, reviewers' comments left in a shared file become easier to find, so consider reminding staff to check a PDF's comments before sending it outside the organisation.

**Security & identity**
- No change: the roadmap names no sign-in, account or permission change. Protected PDFs keep the existing behaviour documented for the reader: the actions users can take are determined by the permissions assigned to them.

**Autonomy & actions**
- No change: the roadmap describes editing, deleting and adding comments as things users do from the pane, and describes no automated action.

**Change & support**
- A new pane in a viewer many staff use daily will generate how-to questions. The Edge policy reference lists no policy for this pane at the time of writing (December 2026), so the closest documented lever is to stop PDFs opening in Edge altogether with **Always open PDF files externally**, which removes the whole viewer.

## Cost and licensing

The PDF reader page on Microsoft Learn describes the reader as built into Microsoft Edge and says it is deployed and updated with the rest of the browser. It names no licence for the reader or its annotation features.

Microsoft documents no meter or charge for the Notes pane. The indirect cost is the time to update user guidance and brief the helpdesk. A licence or meter specific to the Notes pane is not yet published.

## Scope

- **Users:** anyone who opens PDFs in the Edge built-in PDF viewer. The roadmap description names Windows and macOS devices; the record's platform field lists Web.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it. No US Government cloud is listed on the roadmap item.
- **Rollout:** the roadmap target is January CY2027 for General Availability. The Edge version and whether it is a controlled feature rollout are not yet published.
- **Prerequisites:** the built-in PDF viewer must be in use. The **Always open PDF files externally** policy disables it, but if Edge is the default PDF reader, PDF files continue to open in Edge.

## Governance guidance

### Before rollout
- Check whether the **Always open PDF files externally** policy is set on your devices, so you know which users will see the Notes pane at all.
- Draft a short help article for the Notes pane, covering where it sits beside the existing highlight, ink and **Add Comment** options.
- Decide whether document-handling guidance should remind staff to check a PDF's comments and highlights before sharing it externally.

### At rollout
- Watch the Microsoft Edge Stable Channel release notes for the version that ships the Notes pane and any policy added with it.
- Brief the helpdesk on the pane once it appears, using a test device on the Beta channel if one is available.

### After rollout
- Re-check the Edge policy reference for a policy covering the Notes pane or PDF annotations, and add it to your baseline if one appears.
- Review helpdesk tickets about PDF comments for confusion between the pane and the in-page comment icons.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether PDFs open in the Edge built-in viewer, and so whether users reach the Notes pane</strong><br><small class="controls__note">Disables the whole internal PDF viewer, not only the Notes pane. If Edge is the default PDF reader, PDFs continue to open in Edge. macOS preference key: AlwaysOpenPdfExternally.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Always open PDF files externally <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Policy that turns off the Notes pane or PDF annotations</strong><br><small class="controls__note">The Edge policy reference lists no such policy at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Edge policies are set through Group Policy on Windows, the registry values each policy page lists, or preference keys on macOS. **Always open PDF files externally** is a blunt control: it disables the whole internal PDF viewer and treats PDFs as downloads, not just the Notes pane, and it does not apply where Edge is itself the default PDF reader. The policy page also notes that it does not apply to a profile signed in with a Microsoft account.

## Open questions

- Will the Notes pane appear for every user by default, or arrive as a controlled feature rollout? Watch the Edge Stable Channel release notes.
- Will Microsoft add an Edge policy to turn off the Notes pane or PDF annotations? Watch the Microsoft Edge policy reference.
- Does the pane list annotations made by other authors in a received PDF, or only the current user's?
- Which Edge version will ship the pane in the Stable channel?

<!-- rationale
risk: Low. The roadmap describes a pane that lists annotations already in the open PDF and names no new data source, service or automated action.
cost: Low. The only cost the sources show is time to update user guidance; Microsoft has published no licence or meter for the Notes pane.
impact: Medium. People who annotate PDFs in Edge on Windows and macOS would notice the pane; other users see no change.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support / applicability: Always open PDF files externally stops PDFs opening in Edge altogether and removes the whole viewer. | Found: If Microsoft Edge is the default PDF reader, PDF files aren't downloaded and continue to open in Microsoft Edge. | Fix: Replace 'so the closest documented lever is to stop PDFs opening in Edge altogether with **Always open PDF files externally**, which removes the whole viewer' with 'so the closest documented lever is **Always open PDF files externally**, which treats PDFs as downloads for the default application; if Edge is the default PDF reader, PDFs continue to open in Edge'. The exception is documented at https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally
-->
