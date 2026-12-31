---
title: "Microsoft Edge: Summarize and Explain Copilot actions in the built-in PDF reader"
slug: "microsoft-edge-v-145-add-summarize-and-explain-copilot-actions-in-pdf-reader"
roadmapId: 498641
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge's built-in PDF reader adds Summarize and Explain actions that ask Copilot to summarise a PDF or explain a selection. Launched; existing Copilot in Edge page-content controls apply, and no separate switch is documented."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Copilot Chat (Basic) is included with eligible Microsoft 365 licences, and Microsoft states a Microsoft Copilot license isn't required for Copilot Chat. No licence or meter specific to these actions is published; some Copilot Chat features are subject to fair use limits."
audiences: ["m365-admin","security","end-user"]
tags: ["microsoft-edge","edge-for-business","pdf-viewer","copilot-chat","edge-management-service","group-policy","dlp"]
sources:
  - title: "Microsoft 365 Roadmap 498641"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498641"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft 365 Copilot Chat in Edge and Access to Page Content"
    url: "https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Whether Copilot in Edge can read page content, browsing history and video transcripts (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features"
    kind: "learn"
  - title: "Whether Copilot in Edge can read page content, browsing history and video transcripts (API)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    kind: "learn"
  - title: "Whether Edge opens PDF files in its built-in reader (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    kind: "learn"
videos: []
related: ["microsoft-edge-ground-m365-copilot-chat-in-edge-for-business","microsoft-edge-ask-copilot-about-an-image","microsoft-edge-built-in-pdf-reader-powered-by-adobe-engine","microsoft-edge-allow-users-to-translate-pdf-documents-into-their-preferred-language","microsoft-edge-v-144-contextual-nudges-on-address-bar-offering-help-summarizing-webpages"]
controls:
  - governs: "Whether Copilot in Edge can read page content, browsing history and video transcripts"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Copilot > Access to browser context"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features"
    api:
      kind: "other"
      call: "Registry value EdgeEntraCopilotPageContext (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    note: "Entra profiles using Copilot in the side pane. Unconfigured: on outside the EU, off in the EU, user can change. Microsoft does not name it as the PDF actions' control."
  - governs: "Whether Edge opens PDF files in its built-in reader"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Always open PDF files externally"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    api:
      kind: "other"
      call: "Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally"
    note: "Blunt alternative: disables the internal PDF viewer, not just the Copilot actions. If Edge is the default PDF reader, PDFs continue to open in Edge."
  - governs: "Separate switch for the Summarize and Explain actions in the PDF reader"
    scope: "tenant"
    ui: null
    api: null
    note: "No policy or admin centre setting for these actions alone is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-07"
    note: "New briefing: Summarize and Explain Copilot actions in the Edge PDF reader, governed by the existing page-content policy, with no separate switch documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "80bb9853d4fc94f8fd9aac7450de89c3"
---

## What's changing

Microsoft Edge's built-in PDF reader gains two Copilot actions, **Summarize** and **Explain**, next to the existing **Ask Copilot** integration. Summarize gives a short overview of a PDF; Explain simplifies a selected paragraph or section. The roadmap item states that the actions build on Ask Copilot and "follow the same enterprise controls and policies".

The Microsoft 365 Copilot release notes for March 2026 describe the change as live: the Ask Copilot experience in the Edge PDF reader "now includes two additional actions", and these "follow the same enterprise controls and policies already applied to Copilot in Edge". Microsoft's page on Microsoft 365 Copilot Chat in Edge lists PDFs among the document types where Copilot in the Edge for Business side pane can access page content. Microsoft documents no policy for the two actions on their own at the time of writing (December 2026).

The roadmap item, titled for Edge version 145, has the status Launched, with a target of February CY2026, release phase General Availability, platform Web and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The actions put Copilot one click away inside the PDFs users read in Edge, so more PDF content is likely to reach Microsoft 365 Copilot Chat than when users had to open the side pane and ask. The deciding control is the one that already governs Copilot's access to page content in Edge; tenants that never set it explicitly are relying on its unconfigured behaviour.

If nobody acts, users have the actions as the release notes describe, under the Copilot in Edge settings the tenant already has. For page content, an unconfigured EdgeEntraCopilotPageContext policy leaves access enabled outside the EU, disabled in the EU, and lets users turn it on or off themselves.

## Risk assessment

**Data exposure**
- Summarize and Explain have Copilot read a PDF or a selected part of it. The EdgeEntraCopilotPageContext policy (row 1) controls whether Copilot in the Edge side pane can access page content, and its page states that Copilot can't access page content on pages protected by data loss prevention (DLP) policies, even if the policy is enabled.
- Microsoft's page on Copilot Chat and page content lists Microsoft Purview Endpoint DLP, Intune MAM and Purview DLP settings that block Copilot from page content, such as Copy set to Block or override for sensitive service domain groups.

**Security & identity**
- The page-context policy applies to users signed in to Edge with a Microsoft Entra account and using Copilot in the side pane; its page marks it as not applying to profiles signed in with a Microsoft account.

**Autonomy & actions**
- No change: Microsoft describes both as actions the user selects in the reader to get an overview or an explanation.

**Change & support**
- Users see new options in the PDF reader. Where page-content access is off, Microsoft has not documented whether the actions are hidden or fail, so expect help desk questions from users in tenants or regions where it is off.

## Cost and licensing

**Licence.** The Microsoft Copilot overview describes Copilot Chat (Basic) as included with eligible Microsoft 365 licences and lists Copilot Chat in Edge as one way to reach it, used to summarise website content and some document types displayed in Edge. The Microsoft Copilot requirements page states that a Microsoft Copilot license isn't required for Copilot Chat. The release notes list these actions under Microsoft 365 Copilot Chat.

**Meter and limits.** The overview page says some Copilot Chat features are subject to fair use limits. Neither the roadmap item nor the release notes name a licence, meter or charge specific to Summarize and Explain.

**Indirect costs.** Admin time to confirm the page-content setting and to brief users.

## Scope

- **Users:** people using Copilot Chat in Edge; the page-context policy covers users signed in to Edge with a Microsoft Entra account.
- **Regions:** with the page-context policy unconfigured, access is enabled by default outside the EU and disabled by default in the EU.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only. GCC, GCC High and DoD are not listed.
- **Platforms:** the record lists Web. The EdgeEntraCopilotPageContext policy is supported on Windows and macOS from version 130 and not on Android or iOS.
- **Prerequisite:** PDFs must open in Edge's built-in reader; the AlwaysOpenPdfExternally policy (row 2) disables it.

## Governance guidance

### Before rollout
- Check the **Access to browser context** setting in the Microsoft 365 admin center (Settings > Microsoft Edge > Copilot) or the EdgeEntraCopilotPageContext policy in Group Policy, and decide whether Copilot should read PDF content in your tenant.
- Set EdgeEntraCopilotPageContext to Enabled or Disabled explicitly if you need the same result for every user, because unconfigured it differs between EU and non-EU regions and users can change it.
- Test on one device whether Summarize and Explain still appear with page-content access disabled, before telling users what to expect.

### At rollout
- Tell users that Summarize and Explain let Copilot read the open PDF or the selected text, and which kinds of document they should not use them on.
- Brief the help desk on why the actions may be missing or not work where page-content access is turned off.

### After rollout
- Check edge://policy on a sample of managed devices to confirm EdgeEntraCopilotPageContext arrives with the value you set.
- Watch the Microsoft Edge policy reference and release notes for a policy specific to Copilot actions in the PDF reader.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in Edge can read page content, browsing history and video transcripts</strong><br><small>User</small><br><small class="controls__note">Entra profiles using Copilot in the side pane. Unconfigured: on outside the EU, off in the EU, user can change. Microsoft does not name it as the PDF actions' control.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Copilot › Access to browser context <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeEntraCopilotPageContext (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge opens PDF files in its built-in reader</strong><br><small>User</small><br><small class="controls__note">Blunt alternative: disables the internal PDF viewer, not just the Copilot actions. If Edge is the default PDF reader, PDFs continue to open in Edge.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Always open PDF files externally <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AlwaysOpenPdfExternally (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alwaysopenpdfexternally" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the Summarize and Explain actions in the PDF reader</strong><br><small>Tenant</small><br><small class="controls__note">No policy or admin centre setting for these actions alone is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft says the actions follow the enterprise controls and policies already applied to Copilot in Edge, without naming them. EdgeEntraCopilotPageContext is the documented control over Copilot's access to page content, and Microsoft lists PDFs as content it covers; how disabling it changes the PDF reader's buttons is not documented. AlwaysOpenPdfExternally removes the built-in reader altogether, so use it only where that is acceptable. The DLP settings that block Copilot from page content are listed on [Microsoft 365 Copilot Chat in Edge and Access to Page Content](https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results).

## Open questions

- Does disabling EdgeEntraCopilotPageContext, or Access to browser context, hide Summarize and Explain in the PDF reader, or do they remain and fail? Watch the policy page.
- Do the Purview DLP block settings that stop Copilot reading page content also apply to PDFs opened from local files in the reader?
- Will Microsoft add a separate Edge policy for Copilot actions in the PDF reader? Watch the Edge release notes.
- What governs the actions for users signed in to Edge with a Microsoft account, which the page-context policy does not cover?

<!-- rationale
risk: Medium. One click lets Copilot read a whole PDF. Microsoft says the actions follow the existing Copilot in Edge controls, and the page-content policy and DLP govern that access, but Microsoft documents no switch for these actions alone.
cost: None. Copilot Chat in Edge is included with eligible Microsoft 365 licences, and Microsoft states that a Microsoft Copilot license isn't required for Copilot Chat. No charge specific to these actions is published.
impact: Medium. Users who read PDFs in Edge with Copilot Chat available see two new options in the reader; administrators see no new setting.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Before these actions, users had to open the side pane and ask for PDF summaries or explanations. | Found: Searched: Edge PDF Ask Copilot before Summarize Explain open sidebar type prompt. Read page-content guidance, release notes and search results; existing Ask Copilot is established, but no mandatory previous workflow is stated. | Fix: Replace the first sentence with: 'The actions put Copilot one click away inside the PDFs users read in Edge, so more PDF content is likely to reach Microsoft 365 Copilot Chat.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: row 1; Governance guidance: Before rollout / admin-path: Access to browser context is at Microsoft 365 admin center > Settings > Microsoft Edge > Copilot > Access to browser context. | Found: In the Microsoft Edge management service, select the Copilot tab, then use each dropdown to select Enabled or Disabled and assign the changes to either a new or existing configuration policy. Access to browser context: | Fix: Add https://learn.microsoft.com/deployedge/microsoft-edge-management-service to sources; its Access the experience section supplies Settings > Microsoft Edge in the Microsoft 365 admin center. Keep the existing path and docs URL. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features
- [supported, minor] controls[0].note; Governance controls: row 1 / applicability: The row accurately describes the general page-content policy but says Microsoft does not name it as the PDF actions' control. | Found: | PDFs | Copilot access to page content is supported | Please use our EdgeEntraCopilotPageContext group policy to block Copilot’s access to page content in your tenant. | Fix: Replace the final sentence of controls[0].note and its rendered copy with: 'Microsoft documents this policy for blocking Copilot Chat in Edge access to page content, including PDFs.' | Source: https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results
- [supported, minor] Governance guidance: After rollout / admin-path: Administrators can inspect active browser policies at edge://policy. | Found: To view all active policies, open Microsoft Edge, and go to `edge://policy`. | Fix: Add https://learn.microsoft.com/troubleshoot/microsoft-edge/experience/copilot-icon-missing-sidebar to sources to support the edge://policy check. | Source: https://learn.microsoft.com/troubleshoot/microsoft-edge/experience/copilot-icon-missing-sidebar
-->
