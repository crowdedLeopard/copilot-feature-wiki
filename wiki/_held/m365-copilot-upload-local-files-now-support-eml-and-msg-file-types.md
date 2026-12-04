---
title: "Microsoft Copilot Chat: upload .eml and .msg email files as chat context"
slug: "m365-copilot-upload-local-files-now-support-eml-and-msg-file-types"
roadmapId: 552591
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users can upload saved Outlook messages (.eml and .msg) to Copilot Chat and the Microsoft Copilot app as context. The tenant file-upload control already covers it, so review whether email files should reach Copilot."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Copilot Chat is available to users with an eligible Microsoft 365 subscription; licensed Microsoft Copilot capabilities need a Microsoft Copilot licence. Microsoft has not stated licensing specific to email-file uploads."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["copilot-chat","microsoft-copilot-app","file-upload","m365-copilot","dlp","onedrive","enterprise-data-protection","outlook"]
sources:
  - title: "Microsoft 365 Roadmap 552591"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552591"
    kind: "roadmap"
  - title: "Privacy and protections for Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "docs"
  - title: "Whether users can upload files, including email files, to Copilot and Copilot Chat (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether the Microsoft Copilot app, including Copilot Chat, is available (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
videos: []
related: ["enterprise-data-protection","m365-copilot-copilot-extensibility-users-will-be-able-to-upload-files-stored-locally-or-in","m365-copilot-image-upload-in-copilot-chat-for-government-cloud","sensitivity-labels","oversharing"]
controls:
  - governs: "Whether users can upload files, including email files, to Copilot and Copilot Chat"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview. Create in applyOnce mode with resource microsoft.copilot.allowfileupload, value \"1\" to block or \"2\" for Work mode only. Signed-in user needs AI Administrator."
  - governs: "Whether the Microsoft Copilot app, including Copilot Chat, is available"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator only. Blocks the whole app, not just uploads; Teams is managed separately in the Teams admin center."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-04"
    note: "New briefing: .eml and .msg uploads in Copilot Chat, with the existing file-upload and app-block controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 53
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "8f2fa429823cd6592eaed58577778619"
---

## What's changing

Users can now upload .eml and .msg files, the formats Outlook and other mail clients use for saved messages, and share them as context with Copilot Chat and the Microsoft Copilot app (formerly the Microsoft 365 Copilot app). Users can then ask Copilot to summarise, draft a reply to, or reason over a message that was saved to disk or received as an attachment.

The roadmap lists the feature as launched, with general availability from February 2026 in the worldwide (standard multi-tenant) cloud, on desktop and web. Uploads follow the existing pattern: users select the '+' button or drag a file into the chat box, and the file is stored in their OneDrive for Business under enterprise data protection.

At the time of writing (December 2026), no Microsoft Learn page lists .eml or .msg among the file types Copilot Chat accepts. The roadmap entry is the only source for the change.

## Why it matters

Email is a common route for external and sensitive content. A saved message can contain an outside sender's text, embedded links, and attachments, and the user can now pass all of it to Copilot without opening Outlook. Purview DLP checks only the text typed into the prompt, not the uploaded file, so label and sensitive-information controls that protect mailbox content do not inspect an uploaded .msg.

The tenant setting that turns off file uploads in Copilot Chat already exists. Organisations that left uploads on should decide whether email files change that decision.

## Risk assessment

**Data exposure**
- Uploaded email files are stored in the user's OneDrive for Business, and prompts and responses are logged in Exchange for audit and eDiscovery.
- Purview DLP cannot scan the contents of files uploaded directly into prompts; only the typed prompt text is evaluated.
- Terms from uploaded files may be sent to Bing to ground a response when web search is allowed, although whole files are not sent.

**Security & identity**
- Saved emails from outside senders can carry untrusted instructions (prompt injection). The Purview rule that excludes external email from grounding evaluates mailbox metadata; Microsoft has not said whether it applies to uploaded files.

**Autonomy & actions**
- The feature adds context only. Copilot reads the uploaded message; Microsoft has not described any action taken on the mailbox.

**Change & support**
- Users may expect attachments inside a .msg file to be read too. Microsoft has not documented how embedded attachments are handled.

## Cost and licensing

Copilot Chat is included with eligible Microsoft 365 subscriptions and some features are subject to fair use limits. Licensed Microsoft Copilot capabilities need a Microsoft Copilot licence on top of a qualifying prerequisite licence. Microsoft has not published file-size or count limits specific to email files. Uploaded files use the user's OneDrive for Business storage. Purview DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat; DLP that stops Copilot processing labelled files and emails needs E5, A5 or a related Purview suite.

## Scope

- **Users:** Copilot Chat users with an eligible Microsoft 365 subscription, and Microsoft Copilot app users.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, per the roadmap.
- **Platforms:** Desktop and web.
- **Rollout:** General availability, February 2026; the roadmap status is Launched.
- **Roles:** AI Administrator can manage Copilot settings; the Integrated Apps block needs Global Administrator.

## Governance guidance

### Before rollout
- Review whether the current file-upload setting for Copilot Chat suits email files carrying external or regulated content.
- Check whether Purview DLP for prompts and sensitivity-label rules cover your risk, given that uploaded file contents are not scanned.
- Brief the service desk on how users attach .eml and .msg files and where those files are stored.

### At rollout
- Set the allowfileupload value through Tenant Configuration Management if you need to restrict uploads tenant-wide.
- Tell users that uploaded emails are stored in their OneDrive and remain subject to retention and eDiscovery.

### After rollout
- Audit Copilot interactions in Purview for prompts that reference uploaded email files.
- Revisit the decision when Microsoft documents supported file types, limits and attachment handling.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can upload files, including email files, to Copilot and Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Create in applyOnce mode with resource microsoft.copilot.allowfileupload, value &quot;1&quot; to block or &quot;2&quot; for Work mode only. Signed-in user needs AI Administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Microsoft Copilot app, including Copilot Chat, is available</strong><br><small>App</small><br><small class="controls__note">Global Administrator only. Blocks the whole app, not just uploads; Teams is managed separately in the Teams admin center.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The file-upload control is tenant-wide and applies to all file types, so it cannot allow documents while blocking email files. Its Tenant Configuration Management form is in preview on the Graph beta endpoint; it fails if the same setting is configured in a group-level Cloud Policy. Blocking the Copilot app in Integrated Apps removes the whole app, not only uploads, and does not affect Copilot in Teams. Purview DLP evaluates prompt text but not uploaded file contents.

## Open questions

- Does Copilot read attachments embedded in an uploaded .msg or .eml file, and with what limits?
- Was email-file upload on by default for tenants that already allow file uploads, or did it need any change?
- Does the Purview rule that excludes external email from grounding also apply to uploaded email files?
- What file-size and per-chat limits apply to email files?
- Will the feature reach government clouds, and when?

<!-- rationale
risk: Medium. Saved emails can carry external content and attachments into a prompt, and Purview DLP cannot scan the contents of files uploaded directly into prompts.
cost: Low. Copilot Chat is included with eligible Microsoft 365 subscriptions and subject to fair use limits; uploaded files are stored in the user's OneDrive for Business and count against that storage.
impact: Medium. Every Copilot Chat and Microsoft Copilot app user on desktop and web notices a new kind of file they can attach; service desks and compliance teams will field questions.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Scope: Clouds / availability: The feature is available in Worldwide (Standard Multi-Tenant) only. | Found: Searched: supplied roadmap record, including description and clouds. It lists Worldwide (Standard Multi-Tenant), but does not state that other clouds are excluded. | Fix: Replace the Clouds bullet with 'Worldwide (Standard Multi-Tenant) is the cloud listed in the roadmap.' Keep the government-cloud question open.
- [unsupported, major] What's changing / behaviour: Other mail clients also use the stated saved-message formats. | Found: Searched: 'Outlook save eml msg' and Outlook client-developer MSG EML; read saved-message Q&A excerpts and the supported-formats page. No passage establishing the additional other-mail-client assertion was located. | Fix: Remove 'and other mail clients' from the first paragraph.
- [contradicted, blocker] What's changing / behaviour: The roadmap entry is the only source for the email-file support change. | Found: These file formats apply to Microsoft Copilot Chat, Pages, Notebooks, and Create. Summarizing Information | .docx, .doc, .pptx, .pdf, .html, .loop, .md, .eml, .msg | Fix: Replace 'The roadmap entry is the only source for the change' with 'Microsoft Support also lists .eml and .msg for summarizing information in Microsoft Copilot Chat for work or school users with a Copilot license.' Cite the supported-formats URL. | Source: https://support.microsoft.com/topic/file-formats-supported-by-microsoft-365-copilot-1afb9a70-2232-4753-85c2-602c422af3a8
- [unsupported, major] Why it matters / behaviour: Users can pass all of a saved message's text, embedded links and attachments to Copilot as usable context. | Found: Searched: 'Copilot Chat embedded attachments', 'Copilot Chat email files attachments summarize reply', and email-upload supported-types queries; read roadmap, privacy and Microsoft Support formats. None states that embedded attachments become usable context. | Fix: Replace 'and the user can now pass all of it to Copilot without opening Outlook' with 'and the user can now upload the saved message as context without opening Outlook; handling of its embedded attachments is not documented.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance controls / applicability: Integrated Apps blocking does not affect Copilot in Teams, which is managed separately. | Found: The app is only be blocked in the Microsoft Copilot application and Outlook. Teams continues to honor the current setting for Teams Apps made in the Teams admin center | Fix: Qualify the Teams statement: 'The Integrated Apps reference says Teams is managed separately, but https://learn.microsoft.com/copilot/manage/manage-copilot-chat says the Copilot-specific Integrated Apps block also blocks Teams; Microsoft documentation disagrees.' Cite that second page. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365
- [supported, minor] What's changing / behaviour: .eml and .msg are saved email-message formats used with Outlook. | Found: You can also save individual messages as .eml or .msg files (classic Outlook supports this), or by saving emails as PDF via the Print function if you want standalone documents. | Fix: Cite https://learn.microsoft.com/answers/a/12130055 for the saved-message format explanation, or remove that explanatory clause. | Source: https://learn.microsoft.com/answers/a/12130055
- [supported, minor] What's changing / behaviour: Uploaded messages can be used for summarization, reasoning and generating reply text. | Found: Just upload a file, and Copilot can help you summarize, rewrite text, analyze information, or generate new content based on what you shared. | Fix: Add https://support.microsoft.com/topic/file-formats-supported-by-microsoft-365-copilot-1afb9a70-2232-4753-85c2-602c422af3a8 to sources for supported email formats and uploaded-content tasks. | Source: https://support.microsoft.com/topic/file-formats-supported-by-microsoft-365-copilot-1afb9a70-2232-4753-85c2-602c422af3a8
- [supported, minor] Risk assessment: Security & identity / behaviour: The external-email exclusion rule evaluates sender-domain metadata rather than email body content. | Found: The policy evaluates email metadata only - specifically, the sender domain compared against your tenant's accepted domains. The body of the email isn't inspected. | Fix: Change 'The Purview rule that excludes external email from grounding' to 'The preview Purview rule that excludes external email from grounding'. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Cost and licensing; rationale: cost / cost: Uploaded files consume the user's OneDrive storage. | Found: If you decrease the storage limit and a user is over the new limit, their OneDrive will become read-only. | Fix: Add https://learn.microsoft.com/sharepoint/set-default-storage-space to sources for OneDrive storage accounting; the cited privacy page establishes that uploads are stored there. | Source: https://learn.microsoft.com/sharepoint/set-default-storage-space
- [supported, minor] Cost and licensing / licensing: Purview DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat. | Found: Purview DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat | Fix: Append 'Blocking sensitive prompts is in preview and rolling out; check availability in your tenant.' The cited DLP feature page states this qualification. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
- [supported, minor] Governance guidance: At rollout / applicability: Uploaded email files stored in OneDrive remain within retention and eDiscovery governance. | Found: Microsoft 365 services store Copilot interaction data. You can audit, discover, and retain this data by using Microsoft Purview. | Fix: Add https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing to sources for uploaded-file retention, discovery and the audit guidance. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [contradicted, minor] Governance guidance; controls / consistency: The checklist asks readers to check DLP and sensitivity-label rules and audit interactions, but neither control appears in the table. | Found: Check whether Purview DLP for prompts and sensitivity-label rules cover your risk; Audit Copilot interactions in Purview. The table contains only file-upload and app-availability controls. | Fix: Remove the checklist bullets beginning 'Check whether Purview DLP' and 'Audit Copilot interactions' if retaining the current two-row table; those steps have no corresponding control row.
-->
