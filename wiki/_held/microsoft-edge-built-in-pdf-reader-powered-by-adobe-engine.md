---
title: "Microsoft Edge: built-in PDF reader now runs on Adobe's PDF engine, and the opt-out policy is deprecated"
slug: "microsoft-edge-built-in-pdf-reader-powered-by-adobe-engine"
roadmapId: 489231
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge's built-in PDF reader now uses Adobe's Acrobat PDF engine by default for enterprise users on Windows. The NewPDFReaderEnabled opt-out is deprecated from version 156; tenants still using it should plan to remove it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Edge and Adobe FAQ says the built-in Edge PDF solution will continue to be free. Adobe Acrobat's advanced features in Edge need the Acrobat extension and a paid Adobe Acrobat subscription."
audiences: ["m365-admin","security","end-user"]
tags: ["microsoft-edge","pdf-viewer","webview2","group-policy","edge-for-business","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 489231"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489231"
    kind: "roadmap"
  - title: "NewPDFReaderEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled"
    kind: "learn"
  - title: "Microsoft Edge and Adobe partner to improve the PDF experience"
    url: "https://techcommunity.microsoft.com/blog/microsoftedgeinsider/microsoft-edge-and-adobe-partner-to-improve-the-pdf-experience/3733481"
    kind: "blog"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft Edge release notes for Stable and Extended Stable Channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel"
    kind: "learn"
  - title: "Microsoft Edge WebView2 - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies"
    kind: "learn"
  - title: "ShowAcrobatSubscriptionButton"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showacrobatsubscriptionbutton"
    kind: "learn"
  - title: "AlwaysOpenPdfExternally"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    kind: "learn"
videos: []
related: ["microsoft-edge-pdf-viewer-performance-improvement-and-minor-visual-updates","microsoft-edge-adding-support-for-viewing-sensitivity-labels-applied-to-a-microsoft-inform","microsoft-edge-organize-and-merge-pdf-files-in-the-built-in-pdf-reader","microsoft-edge-review-your-pdf-notes-and-annotations-in-the-notes-pane","group-policy"]
controls:
  - governs: "Whether Edge uses the Adobe-powered PDF reader or the legacy reader (deprecated opt-out)"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Microsoft Edge built-in PDF reader powered by Adobe Acrobat enabled (deprecated)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled"
    api:
      kind: "other"
      call: "Registry value NewPDFReaderEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled"
    note: "Deprecated from Edge 156; planned to become obsolete from Edge 162."
  - governs: "Whether WebView2 apps use the Adobe-powered PDF reader (deprecated opt-out)"
    scope: "app"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge WebView2 > Enable built-in PDF reader powered by Adobe Acrobat for WebView2 (deprecated)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies"
    api:
      kind: "other"
      call: "Registry key SOFTWARE\\Policies\\Microsoft\\Edge\\WebView2\\NewPDFReaderWebView2List (list of REG_SZ)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies"
    note: "Name-value pairs per app (executable or Application User Model ID). Deprecated from WebView2 156; planned obsolete from 162."
  - governs: "Whether the PDF viewer shows the button to sign up for an Adobe Acrobat subscription"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Shows button on native PDF viewer in Microsoft Edge that allows users to sign up for Adobe Acrobat subscription"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showacrobatsubscriptionbutton"
    api:
      kind: "other"
      call: "Registry value ShowAcrobatSubscriptionButton (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showacrobatsubscriptionbutton"
    note: "Shown when enabled or not configured; disabling hides it."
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
    note: "Treats PDFs as downloads; if Edge is the default PDF reader, PDFs still open in Edge. Does not choose the engine."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-06"
    note: "New briefing: Adobe-engine PDF reader is the default for enterprise Edge on Windows; NewPDFReaderEnabled opt-out deprecated from version 156, planned obsolete from 162."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 73 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 68
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "bea05815fc0df033f5cc8b41de0c84c0"
---

## What's changing

Microsoft Edge's built-in PDF reader now renders PDF files with Adobe Acrobat's PDF rendering engine instead of Edge's legacy engine. Microsoft's FAQ describes this as an integration of a new PDF engine, not of the Adobe Acrobat or Adobe Reader applications, and says the new reader will have full feature parity with the legacy one: "No functionality will be lost."

The Microsoft Edge Stable release notes for version 141 (October 2, 2025) say the Adobe-powered PDF viewer is now the default experience for enterprise users on Windows, through a phased rollout, and point tenant admins to Message center post MC1154300. Microsoft's FAQ, updated September 29, 2026, says the commercial rollout has completed and shipped to all enterprise customers. Users see an Adobe brand mark in the bottom corner of the PDF view (not a watermark, and not added to saved or printed PDFs) and an option to try Adobe's paid advanced features.

The opt-out is ending. Edge version 156 (Stable, October 22, 2026) marks the NewPDFReaderEnabled policy as deprecated, and its policy page says it is planned to become obsolete starting in Edge version 162, after which organisations can no longer use it to opt out. The WebView2 equivalent, NewPDFReaderWebView2List, follows the same timetable. Two Microsoft pages differ on when the legacy engine goes: the FAQ says it is scheduled to be removed in Edge version 156, and its timeline table says removal is planned approximately three months after the opt-out policy is deprecated, with exact timing subject to change.

The roadmap item is Launched, General Availability, with a target of October CY2025, for Worldwide (Standard Multi-Tenant).

## Why it matters

For most tenants this has already happened: PDFs that users open in Edge on Windows are rendered by Adobe's engine unless the organisation set the opt-out. The policy page still says that if NewPDFReaderEnabled is disabled or not configured, Edge uses the existing reader, which conflicts with the release notes and the FAQ; treat the release notes and the FAQ as describing current behaviour, and confirm on a test device.

The decision now sits with tenants that disabled NewPDFReaderEnabled to keep the legacy reader, usually because of a line-of-business PDF, a form or a WebView2 app that renders PDFs. That opt-out is deprecated and planned to stop working from version 162, so those PDFs need testing on the new engine before then. Separately, the Acrobat subscription button is shown unless an admin disables it, which invites users to buy Adobe subscriptions and install the Acrobat extension with their own Adobe account.

## Risk assessment

**Data exposure**
- Microsoft's FAQ says using the free built-in reader with the Adobe engine will not result in organisational documents being stored on Adobe servers.
- The Acrobat subscription button leads users to sign in to Adobe and use the Acrobat extension for advanced features. Microsoft's FAQ does not describe what the extension sends to Adobe; disable the button with ShowAcrobatSubscriptionButton if that route is not approved.

**Security & identity**
- Microsoft describes the new engine as bringing strong security for PDF handling. Adobe account sign-in through the extension is separate from the user's work account; govern it through the extension and subscription-button policies, not Microsoft Entra.

**Autonomy & actions**
- No change: the reader renders and annotates documents and takes no action on its own.

**Change & support**
- Rendering, search speed and form behaviour may differ from the legacy engine on specific documents; test business-critical PDFs before the opt-out becomes obsolete.
- Users cannot switch back themselves: the FAQ says general users will be unable to revert to the legacy engine.
- WebView2 apps are governed by a separate policy, applied to every WebView2 app that shares the same user data folder.

## Cost and licensing

**Licence.** Microsoft's FAQ ("Microsoft Edge and Adobe partner to improve the PDF experience") says the built-in Microsoft Edge PDF solution will continue to be free.

**Paid add-on from Adobe.** The same FAQ says advanced features such as editing text and images, converting PDFs and combining files need the Adobe Acrobat extension and a paid Adobe Acrobat subscription; existing Acrobat subscribers can use the extension at no extra cost. Adobe Acrobat Pro and Standard customers can use the premium features in the extension; Adobe Acrobat 2020 cannot, as it offers no online services.

**Spend control.** The ShowAcrobatSubscriptionButton policy (row 3 of the controls table) hides the button through which users discover and buy Adobe subscriptions in the viewer. It is shown unless an admin disables it.

**Indirect cost.** Admin time to test PDF-dependent processes and WebView2 apps on the new engine, and to remove the deprecated opt-out policies.

## Scope

- **Users:** enterprise users of Edge on Windows. Microsoft's FAQ says the Adobe-engine reader is released for Windows 10 and 11 and that macOS availability is coming in the future. The roadmap record lists the platform as Web.
- **Managed devices:** the FAQ defines these as any device that is domain-joined or MDM-enrolled.
- **WebView2 apps:** covered by NewPDFReaderWebView2List. The FAQ says the paid Acrobat option and the Adobe brand mark are not shown in WebView2.
- **IE mode:** the FAQ says the change has no effect on IE mode.
- **Policy delivery:** the FAQ says NewPDFReaderEnabled is available in Intune, Group Policy and SCCM.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.

## Governance guidance

### Before rollout
- Check Group Policy and Intune for NewPDFReaderEnabled or NewPDFReaderWebView2List set to disabled or false, and list the devices and apps that still use the legacy engine.
- Test the PDFs those opt-outs protect (forms, line-of-business documents, PDFs rendered inside WebView2 apps) with the Adobe-powered reader on a pilot device.
- Decide whether users may see the Adobe Acrobat subscription button, and set ShowAcrobatSubscriptionButton to disabled if buying Adobe subscriptions in the browser is not approved.

### At rollout
- Remove NewPDFReaderEnabled and NewPDFReaderWebView2List from policy once testing passes, before Edge version 162, when they are planned to become obsolete.
- Tell users about the Adobe brand mark and the advanced-features option so the helpdesk is not asked whether Adobe software was installed.
- Set Always open PDF files externally only where a separate PDF application must handle PDFs instead of Edge.

### After rollout
- Watch the Edge Stable release notes and the Microsoft FAQ for the release that removes the legacy engine.
- Track helpdesk tickets about PDF rendering, search or forms in Edge, and test the affected documents on the new engine.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge uses the Adobe-powered PDF reader or the legacy reader (deprecated opt-out)</strong><br><small class="controls__note">Deprecated from Edge 156; planned to become obsolete from Edge 162.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Microsoft Edge built-in PDF reader powered by Adobe Acrobat enabled (deprecated) <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value NewPDFReaderEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newpdfreaderenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether WebView2 apps use the Adobe-powered PDF reader (deprecated opt-out)</strong><br><small>App</small><br><small class="controls__note">Name-value pairs per app (executable or Application User Model ID). Deprecated from WebView2 156; planned obsolete from 162.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge WebView2 › Enable built-in PDF reader powered by Adobe Acrobat for WebView2 (deprecated) <a href="https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\WebView2\NewPDFReaderWebView2List (list of REG_SZ)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the PDF viewer shows the button to sign up for an Adobe Acrobat subscription</strong><br><small class="controls__note">Shown when enabled or not configured; disabling hides it.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Shows button on native PDF viewer in Microsoft Edge that allows users to sign up for Adobe Acrobat subscription <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/showacrobatsubscriptionbutton" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ShowAcrobatSubscriptionButton (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/showacrobatsubscriptionbutton" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge opens PDF files in its built-in viewer</strong><br><small class="controls__note">Treats PDFs as downloads; if Edge is the default PDF reader, PDFs still open in Edge. Does not choose the engine.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Always open PDF files externally <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All four controls are Edge browser or WebView2 policies, deployable through Group Policy, Intune or other device management. The first two are deprecated from version 156 and planned to become obsolete from version 162; at the time of writing (December 2026), Microsoft's Edge policy list documents no other policy that keeps the legacy engine. Always open PDF files externally does not change the engine: it stops Edge rendering PDFs at all, and the policy page says that if Edge is the default PDF reader, PDF files continue to open in Edge. NewPDFReaderEnabled does not apply to a profile signed in with a Microsoft account.

## Open questions

- On a device that still has NewPDFReaderEnabled disabled, does Edge 156 and later still render with the legacy engine, given the FAQ says the legacy engine is scheduled for removal in version 156? Watch the FAQ and the Edge Stable release notes.
- When will the Adobe-engine reader become the default on managed Macs, given the FAQ says macOS availability is coming in the future? Watch the Edge release notes.
- What does the Adobe Acrobat extension send to Adobe when a user signs in from the Edge viewer? Watch the Microsoft FAQ and the extension's documentation.
- In which release will the legacy engine actually be removed, given the FAQ's "approximately three months" after deprecation? Watch the Edge Stable release notes and Message center.

<!-- rationale
risk: Medium. Every PDF opened in Edge now renders through a new engine, and by default the viewer shows a button inviting users to buy an Adobe Acrobat subscription; existing Edge policies cover both, but need setting.
cost: Low. Microsoft says the built-in Edge PDF solution will continue to be free; the cost is admin time to test PDF workflows and retire the opt-out policy. Advanced features need a paid Adobe Acrobat subscription.
impact: High. The Adobe-powered viewer is the default for enterprise users on Windows, so anyone who opens a PDF in Edge sees it, including an Adobe brand mark in the corner of the view.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: Adobe account sign-in through the Acrobat extension is separate from the user's work account. | Found: Searched: 'Microsoft Edge Adobe Acrobat extension Microsoft Entra not work account sign in' and 'Adobe Acrobat Microsoft Entra ID single sign on enterprise application gallery'; read the FAQ and Adobe Identity Management SAML tutorial. Neither establishes this for the Edge extension. | Fix: Replace 'Adobe account sign-in through the extension is separate from the user's work account' with 'The FAQ says users can sign into their existing Adobe Acrobat subscription to use the advanced features.'
- [unsupported, blocker] Risk assessment: Security & identity / applicability: Administrators should govern Adobe extension sign-in through extension and subscription-button policies, not Microsoft Entra. | Found: Searched: 'Microsoft Edge PDF Adobe Acrobat extension sign in work account Microsoft Entra enterprise single sign on' and the Adobe Entra queries; read FAQ, ShowAcrobatSubscriptionButton and Adobe Identity Management SAML tutorial. No source excludes Entra governance for this sign-in. | Fix: Remove 'govern it through the extension and subscription-button policies, not Microsoft Entra'. Replace it with 'Use ShowAcrobatSubscriptionButton to hide the advanced-features option if that route is not approved.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no change to autonomy and the reader takes no action on its own. | Found: Searched: 'Microsoft Edge PDF reader autonomous actions annotations Adobe engine'; read the FAQ, NewPDFReaderEnabled, PDF reader feature excerpts and release-note results. They document rendering and user annotation, not the blanket absence of autonomous actions. | Fix: Replace 'No change: the reader renders and annotates documents and takes no action on its own' with 'The built-in reader renders PDFs and lets users annotate them with ink and highlighting.'
- [unsupported, blocker] Governance controls: policy delivery / applicability: The controls are Edge browser or WebView2 device policies deployable using Group Policy, Intune or device management. | Found: Searched: 'Microsoft Edge WebView2 policies Intune configure NewPDFReaderWebView2List registry' and 'Microsoft Edge WebView2 configure policies Intune MDM administrative templates'; read WebView2 reference, Edge Intune/MDM excerpts and ADMX-import excerpts. No passage states WebView2 Intune delivery | Fix: Replace 'All four controls are Edge browser or WebView2 policies, deployable through Group Policy, Intune or other device management' with 'All four controls have documented Group Policy and registry settings. Microsoft's FAQ additionally lists Intune, Group Policy and SCCM for NewPDFReaderEnabled.'
- [contradicted, blocker] Governance controls: it stops Edge rendering PDFs at all / behaviour: AlwaysOpenPdfExternally stops Edge rendering PDFs at all. | Found: If Microsoft Edge is the default PDF reader, PDF files aren't downloaded and continue to open in Microsoft Edge. | Fix: Replace the sentence beginning 'Always open PDF files externally does not change the engine' with 'Always open PDF files externally treats PDFs as downloads for the default application; if Microsoft Edge is the default PDF reader, PDFs are not downloaded and continue to open in Edge.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Two Microsoft pages differ / behaviour: Microsoft gives differing legacy-engine removal timings, described as a disagreement between two pages. | Found: scheduled to be removed in Edge version 156; approximately three months after the opt-out policy is deprecated. Exact removal timing is subject to change. | Fix: Replace 'Two Microsoft pages differ on when the legacy engine goes' with 'Microsoft's FAQ gives two different timings for legacy-engine removal'. Both passages are in the same FAQ. | Source: https://techcommunity.microsoft.com/blog/microsoftedgeinsider/microsoft-edge-and-adobe-partner-to-improve-the-pdf-experience/3733481
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The built-in reader renders and annotates documents. | Found: Microsoft Edge comes with a built-in PDF reader that lets you open your local pdf files, online pdf files, or pdf files embedded in web pages. You can annotate these files with ink and highlighting. | Fix: Add https://learn.microsoft.com/deployedge/microsoft-edge-pdf to sources for the reader's annotation functionality. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-pdf
-->
