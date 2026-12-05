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
  notes: "Copilot Chat is available to users with an eligible Microsoft 365 subscription; licensed Microsoft Copilot capabilities need a Microsoft Copilot licence."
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
  - title: "File formats supported by Microsoft Copilot"
    url: "https://support.microsoft.com/topic/file-formats-supported-by-microsoft-365-copilot-1afb9a70-2232-4753-85c2-602c422af3a8"
    kind: "docs"
  - title: "How to store email outside the outlook?"
    url: "https://learn.microsoft.com/answers/a/12130055"
    kind: "learn"
  - title: "Set the default storage space for OneDrive users"
    url: "https://learn.microsoft.com/sharepoint/set-default-storage-space"
    kind: "learn"
  - title: "How data is protected and audited in Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Q&A: saving emails with embedded content"
    url: "https://learn.microsoft.com/answers/a/12251248"
    kind: "learn"
  - title: "Microsoft Information Protection SDK: email file processing"
    url: "https://learn.microsoft.com/information-protection/develop/concept-email"
    kind: "learn"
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
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview. API: applyOnce mode, resource microsoft.copilot.allowfileupload, value \"1\" blocks or \"2\" Work mode only; needs AI Administrator. UI: Cloud Policy, role such as Office Apps Administrator."
  - governs: "Whether the Microsoft Copilot app, including Copilot Chat, is available"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator only. Blocks the whole app, not just uploads."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-04"
    note: "New briefing: .eml and .msg uploads in Copilot Chat, with the existing file-upload and app-block controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Microsoft Support now cited as listing .eml and .msg; clouds stated as listed on the roadmap; dropped unsupported claims about other mail clients, attachment handling and Copilot in Teams; removed checklist steps without a control row."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: the file-upload control now gives its Microsoft 365 Apps admin center (Cloud Policy) route; removed an unsupported 'context only' claim; narrowed the impact rationale and the after-rollout step."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-05"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "edeb00e1d0c48d5ebc048a52d4a7e4c6"
---

## What's changing

Users can now upload .eml and .msg files, the formats Outlook uses for saved messages, and share them as context with Copilot Chat and the Microsoft Copilot app (formerly the Microsoft 365 Copilot app). Users can then ask Copilot to summarise, draft a reply to, or reason over a message that was saved to disk or received as an attachment.

The roadmap lists the feature as launched, with general availability from February 2026 in the worldwide (standard multi-tenant) cloud, on desktop and web. Uploads follow the existing pattern: users select the '+' button or drag a file into the chat box, and the file is stored in their OneDrive for Business under enterprise data protection.

At the time of writing (December 2026), no Microsoft Learn page lists .eml or .msg among the file types Copilot Chat accepts. [Microsoft Support](https://support.microsoft.com/topic/file-formats-supported-by-microsoft-365-copilot-1afb9a70-2232-4753-85c2-602c422af3a8) also lists .eml and .msg for summarizing information in Microsoft Copilot Chat for work or school users with a Copilot licence.

## Why it matters

Email is a common route for external and sensitive content. A saved message can contain an outside sender's text, embedded links, and attachments, and the user can now upload the saved message as context without opening Outlook; handling of its embedded attachments is not documented. Purview DLP checks only the text typed into the prompt, not the uploaded file, so label and sensitive-information controls that protect mailbox content do not inspect an uploaded .msg.

The tenant setting that turns off file uploads in Copilot Chat already exists. Organisations that left uploads on should decide whether email files change that decision.

## Risk assessment

**Data exposure**
- Uploaded email files are stored in the user's OneDrive for Business, and prompts and responses are logged in Exchange for audit and eDiscovery.
- Purview DLP cannot scan the contents of files uploaded directly into prompts; only the typed prompt text is evaluated.
- Terms from uploaded files may be sent to Bing to ground a response when web search is allowed, although whole files are not sent.

**Security & identity**
- Saved emails from outside senders can carry untrusted instructions (prompt injection). The preview Purview rule that excludes external email from grounding evaluates mailbox metadata; Microsoft has not said whether it applies to uploaded files.

**Autonomy & actions**
- The roadmap describes uploading .eml and .msg files as chat context. Copilot reads the uploaded message; Microsoft has not described any action taken on the mailbox.

**Change & support**
- Users may expect attachments inside a .msg file to be read too. Microsoft has not documented how embedded attachments are handled.

## Cost and licensing

Copilot Chat is included with eligible Microsoft 365 subscriptions and some features are subject to fair use limits. Licensed Microsoft Copilot capabilities need a Microsoft Copilot licence on top of a qualifying prerequisite licence. Microsoft has not published file-size or count limits specific to email files. Uploaded files use the user's OneDrive for Business storage. Purview DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat; DLP that stops Copilot processing labelled files and emails needs E5, A5 or a related Purview suite.

## Scope

- **Users:** Copilot Chat users with an eligible Microsoft 365 subscription, and Microsoft Copilot app users.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the cloud listed in the roadmap.
- **Platforms:** Desktop and web.
- **Rollout:** General availability, February 2026; the roadmap status is Launched.
- **Roles:** AI Administrator can manage Copilot settings; the Integrated Apps block needs Global Administrator.

## Governance guidance

### Before rollout
- Review whether the current file-upload setting for Copilot Chat suits email files carrying external or regulated content.
- Brief the service desk on how users attach .eml and .msg files and where those files are stored.

### At rollout
- Set the allowfileupload value through Tenant Configuration Management if you need to restrict uploads tenant-wide.
- Tell users that uploaded emails are stored in their OneDrive and remain subject to retention and eDiscovery.

### After rollout
- Revisit the decision when Microsoft documents email-specific limits and embedded attachment handling.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can upload files, including email files, to Copilot and Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Preview. API: applyOnce mode, resource microsoft.copilot.allowfileupload, value &quot;1&quot; blocks or &quot;2&quot; Work mode only; needs AI Administrator. UI: Cloud Policy, role such as Office Apps Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Microsoft Copilot app, including Copilot Chat, is available</strong><br><small>App</small><br><small class="controls__note">Global Administrator only. Blocks the whole app, not just uploads.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The file-upload control is tenant-wide and applies to all file types, so it cannot allow documents while blocking email files. Its Tenant Configuration Management form is in preview on the Graph beta endpoint; it fails if the same setting is configured in a group-level Cloud Policy. The UI route opens the Cloud Policy settings list in the Microsoft 365 Apps admin center; configure the file-upload policy there. Microsoft identifies the corresponding Tenant Configuration Management resource as microsoft.copilot.allowfileupload. Blocking the Copilot app in Integrated Apps removes the whole app, not only uploads. Purview DLP evaluates prompt text but not uploaded file contents.

## Open questions

- Does Copilot read attachments embedded in an uploaded .msg or .eml file, and with what limits?
- Was email-file upload on by default for tenants that already allow file uploads, or did it need any change?
- Does the Purview rule that excludes external email from grounding also apply to uploaded email files?
- What file-size and per-chat limits apply to email files?
- Will the feature reach government clouds, and when?

<!-- rationale
risk: Medium. Saved emails can carry external content and attachments into a prompt, and Purview DLP cannot scan the contents of files uploaded directly into prompts.
cost: Low. Copilot Chat is included with eligible Microsoft 365 subscriptions and subject to fair use limits; uploaded files are stored in the user's OneDrive for Business and count against that storage.
impact: Medium. Users who work with saved email messages gain a new upload option; service desks and compliance teams may need to explain it.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing / behaviour: Users can ask Copilot to draft a reply to an uploaded saved email message. | Found: Searched: Copilot Chat draft uploaded email; Copilot Chat eml msg attachments limits reply. Opened the cited file-formats, privacy, overview and release-notes pages; generic generation and Outlook drafting do not document replies to uploaded email. | Fix: Replace 'summarise, draft a reply to, or reason over a message' with 'summarise or reason over a message'.
- [contradicted, blocker] Cost and licensing / licensing: The Microsoft Copilot licence is required on top of a qualifying prerequisite licence. | Found: You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: Replace 'on top of a qualifying prerequisite licence' with 'with licences for the Microsoft 365 apps and services where users plan to use Copilot'. Add: 'Microsoft documentation differs: the service description calls Copilot an add-on with prerequisites, while the requirements and licence-options pages permit purchase without a qualifying Microsoft 365 subscription.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options and https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: Purview DLP for prompts is available to all Copilot and Copilot Chat users. | Found: Purview DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat | Fix: Add after this sentence: 'Prompt blocking is in preview and rolling out to tenants with access to Microsoft 365 Copilot and Copilot Chat; check whether rollout has reached your tenant.' This qualification is at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#block-sensitive-information-types-in-prompts. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
- [supported, minor] controls[0].ui; Governance controls: UI route / admin-path: The Cloud Policy route is Microsoft 365 Apps admin center > Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings. | Found: Under Customization, select Policy Management. ... select Create. ... Start with the basics ... Choose the scope ... On the Configure Settings page, select the policies that you want to include in the policy configuration. | Fix: Extend the route to 'Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > policy', where policy is the file-upload policy selected from the list. The cited page documents selecting policies on Configure Settings. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[1].governs and note; Governance controls / applicability: Blocking the Copilot app removes access to the whole app including Copilot Chat, rather than just uploads. | Found: If you block the Copilot app using the Integrated app control, you block the Copilot app tenant-wide across the Microsoft Copilot app, Outlook, and the web, including for users assigned a Microsoft 365 Copilot license. | Fix: Add https://learn.microsoft.com/copilot/manage/manage-copilot-chat to sources for the Copilot-specific scope of the existing app-block row. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
-->
