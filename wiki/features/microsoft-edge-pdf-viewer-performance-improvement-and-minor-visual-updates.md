---
title: "Microsoft Edge: faster PDF viewer with minor visual updates"
slug: "microsoft-edge-pdf-viewer-performance-improvement-and-minor-visual-updates"
roadmapId: 516043
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Microsoft plans a more responsive Edge PDF viewer with small visual changes, targeted for January CY2027, and says workflows stay the same. No policy for it is documented; plan user communication and check existing PDF policies."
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
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The Learn page for the Edge PDF reader says the reader is deployed and updated with the rest of Edge, and names a licence only for opening Microsoft Purview Information Protection (MIP) protected files."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["microsoft-edge","pdf-viewer","performance","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 516043"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516043"
    kind: "roadmap"
  - title: "PDF reader in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-pdf"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge release notes for Stable and Extended Stable Channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Whether Edge opens PDF files in its built-in viewer (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    kind: "learn"
  - title: "Whether Edge uses the Adobe Acrobat powered built-in PDF reader (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled"
    kind: "learn"
  - title: "Whether the PDF viewer uses the out-of-process iframe (OOPIF) or GuestView architecture (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pdfvieweroutofprocessiframeenabled"
    kind: "learn"
videos: []
related: ["microsoft-edge-adding-support-for-viewing-sensitivity-labels-applied-to-a-microsoft-inform","microsoft-edge-organize-and-merge-pdf-files-in-the-built-in-pdf-reader","microsoft-edge-allow-users-to-translate-pdf-documents-into-their-preferred-language"]
controls:
  - governs: "Policy to delay or turn off this PDF viewer update"
    scope: "other"
    ui: null
    api: null
    note: "The roadmap item names no policy, and the Edge policy reference lists none for this update at the time of writing (December 2026)."
  - governs: "Whether Edge opens PDF files in its built-in viewer"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Always open PDF files externally"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    api:
      kind: "other"
      call: "Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    note: "Disables the internal viewer as a whole, not this update. Where Edge is the default PDF reader, PDFs continue to open in Edge. Per profile."
  - governs: "Whether Edge uses the Adobe Acrobat powered built-in PDF reader"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Microsoft Edge built-in PDF reader powered by Adobe Acrobat enabled (deprecated)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled"
    api:
      kind: "other"
      call: "Registry value NewPDFReaderEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled"
    note: "Deprecated from Edge 156 and planned to become obsolete from 162, after which it can no longer opt users out of the new reader. Per profile."
  - governs: "Whether the PDF viewer uses the out-of-process iframe (OOPIF) or GuestView architecture"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Use out-of-process iframe PDF Viewer"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pdfvieweroutofprocessiframeenabled"
    api:
      kind: "other"
      call: "Registry value PdfViewerOutOfProcessIframeEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pdfvieweroutofprocessiframeenabled"
    note: "Requires a browser restart. To be removed after the OOPIF viewer has fully rolled out. Per profile."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:12:53"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned performance and visual update to the Edge PDF viewer, with the existing PDF viewer policies and no policy yet documented for the update."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-19"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 71
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "179fc815f779b7ae8a797d597de7b94d"
---

## What's changing

Microsoft plans to make the PDF viewer in Microsoft Edge more responsive and to give it a series of small visual changes. Microsoft Learn does not describe this update yet, so what follows about its behaviour is the roadmap's description. The roadmap item calls the update a migration that brings the viewer's interface in line with the rest of the browser while keeping the same user experience, and says it does not alter any existing workflows for users.

The viewer is Edge's built-in PDF reader, which Microsoft Learn describes as opening local PDF files, online PDF files and PDF files embedded in web pages. Edge is already moving users to a newer reader: the Stable channel release notes say version 156 deprecates the NewPDFReaderEnabled policy "as part of the transition to the new PDF viewer experience". Microsoft has not said whether this roadmap item applies to that newer reader, the older one, or both.

The roadmap item is In development, with a General Availability target of January CY2027, for the Worldwide (Standard Multi-Tenant) cloud and the Web platform. Microsoft has not stated whether the update is on by default, which Edge version carries it, or how it rolls out.

## Why it matters

For most tenants this is a communication and support item rather than a governance one. The PDF viewer is where many users open contracts, forms and reports, so even subtle changes to its look bring helpdesk questions and leave screenshots in internal how-to guides out of date. If the roadmap's statement that workflows are unchanged holds, retraining should be minimal.

Microsoft has not stated what happens on arrival or whether an administrator can hold the update back, and no source says PDF handling changes beyond responsiveness and appearance. Organisations that keep users on an older viewer with NewPDFReaderEnabled or PdfViewerOutOfProcessIframeEnabled should expect to lose that option: the first is deprecated and planned to become obsolete from Edge version 162, and the second will be removed once the out-of-process iframe (OOPIF) viewer has fully rolled out.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers performance and appearance and names no new data the viewer reads or sends. Learn documents opening Microsoft Purview Information Protection and Information Rights Management (IRM) protected PDFs in the reader today; the roadmap does not say that changes.

**Security & identity**
- No change described. Learn says PDFs opened from different web sites are process isolated; the roadmap item does not mention security behaviour.

**Autonomy & actions**
- No change: the roadmap describes no new action the viewer takes.

**Change & support**
- Users see a refreshed viewer. Expect questions about the new look and outdated screenshots in training material.
- Microsoft Edge documents no policy for this update at the time of writing (December 2026). AlwaysOpenPdfExternally disables the internal viewer as a whole, which is a heavy trade for a visual change.
- NewPDFReaderEnabled and PdfViewerOutOfProcessIframeEnabled, which select between viewer versions, are deprecated or due for removal, so neither is a long-term way to keep an older viewer.

## Cost and licensing

The roadmap item names no licence, meter or price. The Learn page "PDF reader in Microsoft Edge" says the PDF reader is deployed and updated with the rest of the Microsoft Edge browser, and mentions a licence only for Microsoft Purview Information Protection (MIP) protected files. Licensing specific to this update is not yet published, so the licensing model is recorded as not yet published.

The cost the sources show is indirect: updating user guidance and screenshots of the PDF viewer, and helpdesk time for questions about the new look.

## Scope

- **Users:** anyone who opens PDF files in Edge's built-in viewer. Learn says the PDF reader works across the Windows and macOS desktop platforms; the roadmap item lists the Web platform.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release:** General Availability, status In development, target January CY2027.
- **Edge version and channel:** Not yet published.
- **Viewer disabled by policy:** where AlwaysOpenPdfExternally is enabled, Learn says Edge treats PDF files as downloads and lets users open them with the default application, unless Edge is itself the default PDF reader, in which case PDFs continue to open in Edge.

## Governance guidance

### Before rollout
- Check whether your Edge policies set AlwaysOpenPdfExternally, NewPDFReaderEnabled or PdfViewerOutOfProcessIframeEnabled, so you know which PDF viewer your users have today.
- Plan to remove NewPDFReaderEnabled before Edge version 162 if you still set it, as its policy reference asks.
- List internal guides, training material and helpdesk scripts that show the Edge PDF viewer, so they can be refreshed.
- Watch the Edge Beta channel release notes for this update, to test it on pilot devices before it reaches Stable.

### At rollout
- Open a sample of the PDFs your organisation depends on (forms, protected files, signed documents) in the updated viewer on a pilot device and confirm they behave as before.
- Tell users the PDF viewer has a new look and that Microsoft says workflows are unchanged.

### After rollout
- Review helpdesk tickets about PDF viewing for regressions in forms, printing or protected files.
- Check the Edge policy reference each release for a policy that governs this update.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Policy to delay or turn off this PDF viewer update</strong><br><small class="controls__note">The roadmap item names no policy, and the Edge policy reference lists none for this update at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Edge opens PDF files in its built-in viewer</strong><br><small class="controls__note">Disables the internal viewer as a whole, not this update. Where Edge is the default PDF reader, PDFs continue to open in Edge. Per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Always open PDF files externally <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge uses the Adobe Acrobat powered built-in PDF reader</strong><br><small class="controls__note">Deprecated from Edge 156 and planned to become obsolete from 162, after which it can no longer opt users out of the new reader. Per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Microsoft Edge built-in PDF reader powered by Adobe Acrobat enabled (deprecated) <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value NewPDFReaderEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the PDF viewer uses the out-of-process iframe (OOPIF) or GuestView architecture</strong><br><small class="controls__note">Requires a browser restart. To be removed after the OOPIF viewer has fully rolled out. Per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Use out-of-process iframe PDF Viewer <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pdfvieweroutofprocessiframeenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PdfViewerOutOfProcessIframeEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pdfvieweroutofprocessiframeenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Edge documents no policy for this update at the time of writing (December 2026): the policy reference lists PDF policies, none of them for the viewer's performance or visual refresh. The other rows are existing PDF viewer policies, and Microsoft has not said whether any of them affects this update.

All three are Edge browser policies set through Group Policy (MSEdge.admx) or the registry. Each reference page lists the policy as per profile and as not applying to a profile signed in with a Microsoft account. AlwaysOpenPdfExternally does not target this update: it disables the internal PDF viewer as a whole. NewPDFReaderEnabled is deprecated from Edge version 156 and planned to become obsolete from version 162. PdfViewerOutOfProcessIframeEnabled needs a browser restart to take effect.

## Open questions

- Does the update apply to the Adobe Acrobat powered reader, the earlier reader, or both, and does it depend on the out-of-process iframe (OOPIF) viewer? Watch the Edge release notes.
- Which Edge version and channel will first carry the update, against the January CY2027 target?
- Will a policy let administrators delay or turn off the visual changes? Watch the Edge policy reference.
- Do protected PDFs (MIP and IRM), forms and digital signatures behave the same in the updated viewer?
- The roadmap lists only the Web platform: does the update reach Edge on Windows and macOS desktops, where Learn says the reader works?

<!-- rationale
risk: Low. The roadmap describes performance and visual changes to the existing PDF viewer that alter no workflow and name no new data the viewer reads or sends.
cost: Low. The only cost the sources show is time to refresh user guidance and answer helpdesk questions. The roadmap names no licence or meter, and licensing for the update is not yet published.
impact: Medium. People who open PDFs in Edge will see a refreshed viewer, but the roadmap says their existing workflows do not change.
-->

<!-- verifier-findings (2026-12-19, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Cost and licensing; rationale: cost / licensing: The licensing model is unknown because licensing specific to this update is not published. | Found: The built-in Microsoft Edge PDF solution will continue to be free. | Fix: Set licensing.model to "included". Replace licensing.notes with "The built-in Microsoft Edge PDF reader is free. Licensing specific to this performance and visual update is not yet published. A licence is required for MIP protected files." Cite https://techcommunity.microsoft.com/blog/microsoftedgeinsider/microsoft-edge-and-adobe-partner-to-improve-the-pdf-experience/3733481 alongside the existing PDF reader page. Use that distinction in Cost and licensing and the cost rationale; retain cost low for communication and support time. The update-specific absence is true, but unknown understates the published product-level entitlement. | Source: https://techcommunity.microsoft.com/blog/microsoftedgeinsider/microsoft-edge-and-adobe-partner-to-improve-the-pdf-experience/3733481
- [supported, minor] controls[2].governs; Why it matters; Change & support; Governance guidance / behaviour: NewPDFReaderEnabled selects between the Adobe-powered built-in reader and the existing reader. | Found: If you enable this policy, Microsoft Edge will use the new Adobe Acrobat powered built-in PDF reader to open all PDF files. If you disable or don't configure this policy, Microsoft Edge will use the existing PDF reader to open all PDF files. | Fix: Keep the policy-reference description. Append to the paragraph about retaining the older viewer: "Microsoft's PDF partnership FAQ separately schedules legacy-engine removal for Edge version 156, whereas the policy reference plans opt-out policy obsolescence from Edge version 162; those timelines differ." Cite https://techcommunity.microsoft.com/blog/microsoftedgeinsider/microsoft-edge-and-adobe-partner-to-improve-the-pdf-experience/3733481, whose legacy-engine-removal answer says "scheduled to be removed in Edge version 156". Both conflicting Microsoft sources were read in this run. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled
-->
