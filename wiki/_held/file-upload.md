---
kind: "concept"
title: "File upload to Copilot and agents: what happens to a file a user attaches, and who can switch it off?"
slug: "file-upload"
summary: "File upload lets users attach a file to a Copilot Chat prompt or a Copilot Studio agent conversation so the AI reads it. Tenant administrators and agent makers control whether uploads are allowed; Copilot Chat uploads are stored in the user's OneDrive, and Copilot prompt DLP does not inspect uploaded file content."
created: "2026-12-11"
updated: "2026-12-11"
version: 2
tags: ["file-upload","copilot-chat","copilot-studio","m365-copilot","cloud-policy","dlp","sensitivity-labels","retention","onedrive"]
covers: []
sources:
  - title: "Allow file input from users"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Privacy and protections"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Known issues"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/known-issues"
    kind: "learn"
related: ["m365-copilot-upload-local-files-now-support-eml-and-msg-file-types","copilot-studio-purview-information-protection-labelled-files","m365-copilot-copilot-extensibility-users-will-be-able-to-upload-files-stored-locally-or-in","microsoft-purview-inline-data-security-controls-dlp-for-file-uploads-to-unmanaged-genai-ap","cloud-policy","data-policies","endpoint-dlp","retention"]
controls:
  - governs: "Whether users can upload files to Microsoft 365 Copilot and Copilot Chat (allow, block, or allow only in Work mode)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Request body sets mode to applyOnce and baseline.resources with resourceType microsoft.copilot.allowfileupload, properties.value \"0\", \"1\" or \"2\". Preview; AI Administrator"
  - governs: "Whether users of a Copilot Studio agent can attach files in conversations"
    scope: "agent"
    ui:
      surface: "Copilot Studio (maker)"
      path: "Settings > Generative AI > File processing capabilities > File uploads"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis"
    api: null
    note: "Maker-side setting, per agent, for agents powered by the standard harness"
confidence: "medium"
dependents: 14
changes:
  - date: "2026-12-11"
    note: "New page: how file upload works in Copilot Chat and Copilot Studio agents, its limits, and the Cloud Policy and maker settings that control it."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 63 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the summary, licensing, the Graph call for the upload setting, encrypted-file and character-limit wording, OneDrive retention and TCM cloud availability; removed an unsupported agent-discovery claim and a checklist item."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 62 statements contradicted, 2 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 60
  unconfirmed: 2
  contradicted: 0
  attempts: 2
  hash: "2a62ec1ff5d69fab3957aac471f2c106"
---

## What it is

File upload is the paperclip or **+** in a chat box: a user attaches a file from their device to a prompt, and Copilot or an agent reads the file's content to answer. The file does not need to be stored in SharePoint or OneDrive first.

There are two separate implementations, each with its own switch:

| Where the user uploads | Who decides | Where the setting lives |
| --- | --- | --- |
| Microsoft 365 Copilot and Copilot Chat | Tenant administrator | A Cloud Policy (OCPS) setting in the Microsoft 365 Apps admin center |
| An agent built in Copilot Studio | The agent's maker | **File uploads** in the agent's Generative AI settings |

### Copilot and Copilot Chat

The Copilot file-upload setting has three values: allow uploads in both Microsoft 365 Copilot and Copilot Chat, prevent uploads in both, or prevent them in Web mode and Copilot Chat while allowing them in Work mode. Files users upload to Copilot Chat are stored in a folder in the user's OneDrive, and their retention and deletion follow the Microsoft Purview retention policies you configure.

### Copilot Studio agents

A maker turns on **File uploads** per agent. The agent accepts DOCX, CSV, PDF, TXT, JPG, PNG, WebP and non-animated GIF files on channels including Microsoft Teams, web chat and Microsoft Copilot, but not on voice and telephony channels or SharePoint, where an attached file is ignored.

Custom engine agents in Microsoft 365 Copilot do not support file or image attachments today; [the planned change](/features/m365-copilot-copilot-extensibility-users-will-be-able-to-upload-files-stored-locally-or-in/) is tracked separately.

**Other senses of the tag.** Attachments in Teams chats, Viva Engage posts and SharePoint document libraries are governed by each product's own settings and are covered in their briefings. Blocking uploads to third-party AI websites is a Purview DLP matter: see [Endpoint DLP](/concepts/endpoint-dlp/) and [the Edge for Business briefing](/features/microsoft-purview-inline-data-security-controls-dlp-for-file-uploads-to-unmanaged-genai-ap/).

## Why it matters

An uploaded file is outside the controls administrators usually rely on for Copilot. Purview DLP for Microsoft 365 Copilot does not scan the contents of files uploaded into prompts; it checks only the text the user types. A user can therefore give Copilot a spreadsheet of personal data from their desktop that a label-based DLP rule would have kept out had it been stored in SharePoint.

The tenant setting stops uploads to Copilot and Copilot Chat as a whole. For Copilot Studio agents the decision sits with each maker. Microsoft does not document the default value of either setting.

## Cost and licensing

Copilot Chat (Basic), which supports file upload, is included with eligible Microsoft 365 licences; some features are subject to fair-use limits. Copilot Studio agent usage is billed through that product's own model; see [Copilot Credits](/concepts/copilot-credits/). Uploaded Copilot Chat files are stored in the user's OneDrive; Microsoft does not say whether they count towards the user's OneDrive storage.

## Risks and limits

- **DLP does not see uploaded content.** Purview DLP cannot scan files uploaded directly into Copilot prompts, so sensitive-information and label rules do not stop them. Blocking uploads with the tenant setting keeps such files out of Copilot and Copilot Chat.
- **Group-level Cloud Policy breaks automation.** Tenant Configuration Management supports the Copilot upload setting only in tenant-level policies. If the setting is also configured in a group-level policy, monitoring, snapshots, remediation and applyOnce fail for it.
- **Encrypted files fail in Copilot Studio agents.** Files encrypted by sensitivity labels or protected by passwords are not supported; the agent reports that it cannot read the file or returns a generic error. Copilot Chat supports sensitivity-labelled files.
- **Customer-managed keys.** In a Copilot Studio environment with customer-managed keys, users can add files but the agent does not process them.
- **Silent truncation.** Without code interpreter, the extracted text from Office documents is limited to 30,000 characters per file and 30,000 in total across files; this character limit does not apply to PDFs. Beyond that it discards the file's content and may answer as though nothing was uploaded. Files are limited to 15 MB, and PDFs to 40 pages.
- **Context build-up.** Files uploaded earlier in a conversation keep counting towards what the model processes, so several large files can make an agent stop responding or return an error.
- **Uploaded files persist.** Copilot Chat uploads are stored in the user's OneDrive and follow configured Purview retention policies. Microsoft's Privacy and protections example separately says the document is no longer retained by Copilot Chat after the chat session ends.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can upload files to Microsoft 365 Copilot and Copilot Chat (allow, block, or allow only in Work mode)</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets mode to applyOnce and baseline.resources with resourceType microsoft.copilot.allowfileupload, properties.value &quot;0&quot;, &quot;1&quot; or &quot;2&quot;. Preview; AI Administrator</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users of a Copilot Studio agent can attach files in conversations</strong><br><small>Agent</small><br><small class="controls__note">Maker-side setting, per agent, for agents powered by the standard harness</small></td><td data-label="Admin UI"><strong>Copilot Studio (maker)</strong><br>Settings › Generative AI › File processing capabilities › File uploads <a href="https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The two controls do not interact: the Cloud Policy setting governs Microsoft 365 Copilot and Copilot Chat, not Copilot Studio agents, and the Copilot Studio switch is set per agent by its maker. No tenant-wide administrator switch for file input to Copilot Studio agents is documented.

The Cloud Policy setting can be scoped to all users or to specific groups, but Tenant Configuration Management only works with it in a tenant-level policy. Tenant Configuration Management is in preview in Microsoft Graph beta and needs **AI Administrator** for the signed-in user to remediate or apply the setting. The TCM remediation resource guide says TCM is global-service only; the configurationMonitor creation reference separately lists Global, US Government L4 and US Government L5 availability.

With Purview auditing on, changes to Cloud Policy configurations and their settings are recorded in the audit log. For retention of uploaded Copilot Chat files, see [Retention](/concepts/retention/).

## What to check

- Open your Cloud Policy configurations and find the Copilot file-upload setting; note whether it is set and at which scope.
- Check that the setting is not configured in a group-level policy if you plan to monitor it with Tenant Configuration Management.
- Decide between allowing uploads everywhere, blocking them, or allowing them only in Work mode.
- Review the Copilot Studio agents published in your environments and ask makers which have **File uploads** turned on.
- Tell users that DLP does not inspect files they upload to Copilot.

## Open questions

- What is the display name of the Copilot file-upload setting in the Cloud Policy settings list, and what is its default?
- Is Copilot Studio's **File uploads** setting on by default for new agents?
- Will Microsoft provide a tenant or environment-level switch for file input to Copilot Studio agents?
- Do uploaded Copilot Chat files count towards the user's OneDrive quota?
- Will Purview DLP scan the contents of files uploaded into Copilot prompts?

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What it is: Custom engine agents, linked text / behaviour: Support for uploading files to these agents is a planned change. | Found: Searched: 'custom engine agents Microsoft 365 Copilot file attachments planned support upload'; opened Known issues and read returned extensibility history and release-note excerpts. They establish the current limitation, not the asserted plan; the linked wiki briefing is not evidence. | Fix: Replace the link text 'the planned change' with 'the related briefing', retaining the existing link and the supported sentence about the current limitation.
- [unsupported, blocker] Governance controls: first paragraph / applicability: The two upload controls do not interact, and the Cloud Policy upload setting does not govern Copilot Studio agents. | Found: Searched: 'Copilot Studio Cloud Policy file' and 'allowfileupload agents'; opened the Copilot TCM resource and Studio file-input article. Neither states that the controls cannot interact or excludes Studio agents hosted in Microsoft Copilot from the host's upload policy. | Fix: Replace the first sentence with: 'The Cloud Policy setting governs Microsoft 365 Copilot and Copilot Chat, and the Copilot Studio File uploads switch is set per agent by its maker.' Remove 'The two controls do not interact' and 'not Copilot Studio agents'; the documented product scopes do not establish that blanket exclusion.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The Cloud Policy configuration path is Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings in the Microsoft 365 Apps admin center. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Configure Settings page, select the policies that you want to include in the policy configuration. | Fix: Include the omitted page heading in both representations of the path: Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings. The cited article ends at selecting policies on this page and does not give the upload policy's exact UI label. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] Cost and licensing; sources / cost: Copilot Studio agent usage follows Copilot Studio's own billing model. | Found: This article describes the rates for the different features and capabilities used in agents that Copilot Studio bills through the pay-as-you-go meter or Copilot Credit packs. | Fix: Add the Microsoft sources supporting this statement and the Other senses of the tag background to sources: https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management ; https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats ; https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings ; https://learn.microsoft.com/sharepoint/intro-to-file-collaboration ; https://learn.microsoft.com/purview/deploymentmodels/depmod-data-leak-shadow-ai-step3 . This is the combined finding for relied-on but uncited Microsoft pages. | Source: https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management
-->
