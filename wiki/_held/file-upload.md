---
kind: "concept"
title: "File upload to Copilot and agents: what happens to a file a user attaches, and who can switch it off?"
slug: "file-upload"
summary: "File upload lets users attach a file to a Copilot Chat prompt or a Copilot Studio agent conversation so the AI reads it. Administrators decide whether uploads are allowed, where uploaded files are kept and what DLP can and cannot see."
created: "2026-12-11"
updated: "2026-12-11"
version: 1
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
  - title: "New-MgBetaAdminConfigurationManagementConfigurationMonitor"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.configurationmanagement/new-mgbetaadminconfigurationmanagementconfigurationmonitor?view=graph-powershell-beta"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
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
      kind: "powershell"
      call: "New-MgBetaAdminConfigurationManagementConfigurationMonitor"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.configurationmanagement/new-mgbetaadminconfigurationmanagementconfigurationmonitor?view=graph-powershell-beta"
    note: "Cloud Policy (OCPS) setting; Tenant Configuration Management resource microsoft.copilot.allowfileupload, values 0, 1, 2. Preview; AI Administrator for remediation and applyOnce"
  - governs: "Whether users of a Copilot Studio agent can attach files in conversations"
    scope: "agent"
    ui:
      surface: "Copilot Studio"
      path: "Settings > Generative AI > File processing capabilities > File uploads"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis"
    api: null
    note: "Maker-side setting, per agent"
confidence: "medium"
dependents: 14
changes:
  - date: "2026-12-11"
    note: "New page: how file upload works in Copilot Chat and Copilot Studio agents, its limits, and the Cloud Policy and maker settings that control it."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 63 statements contradicted, 3 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 55
  unconfirmed: 3
  contradicted: 5
  attempts: 1
  hash: "741b701d78c85636fb0cc1b6cb997c66"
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

The tenant setting stops uploads to Copilot and Copilot Chat as a whole. For Copilot Studio agents the decision sits with each maker, so an administrator who wants to know which agents accept files has to look agent by agent. Microsoft does not document the default value of either setting.

## Cost and licensing

Not yet documented: Microsoft publishes no licence, add-on or meter specific to file upload. Copilot Studio agent usage is billed through that product's own model; see [Copilot Credits](/concepts/copilot-credits/). Uploaded Copilot Chat files are stored in the user's OneDrive; Microsoft does not say whether they count towards the user's OneDrive storage.

## Risks and limits

- **DLP does not see uploaded content.** Purview DLP cannot scan files uploaded directly into Copilot prompts, so sensitive-information and label rules do not stop them. Blocking uploads with the tenant setting keeps such files out of Copilot and Copilot Chat.
- **Group-level Cloud Policy breaks automation.** Tenant Configuration Management supports the Copilot upload setting only in tenant-level policies. If the setting is also configured in a group-level policy, monitoring, snapshots, remediation and applyOnce fail for it.
- **Labelled files fail in Copilot Studio agents.** Files with encryption, sensitivity labels or password protection are not supported; the agent reports that it cannot read the file or returns a generic error. Copilot Chat supports sensitivity-labelled files.
- **Customer-managed keys.** In a Copilot Studio environment with customer-managed keys, users can add files but the agent does not process them.
- **Silent truncation.** Without code interpreter a Copilot Studio agent reads up to 30,000 characters per file and in total; beyond that it discards the file's content and may answer as though nothing was uploaded. Files are limited to 15 MB, and PDFs to 40 pages.
- **Context build-up.** Files uploaded earlier in a conversation keep counting towards what the model processes, so several large files can make an agent stop responding or return an error.
- **Uploaded files persist.** Copilot Chat uploads stay in the user's OneDrive under your retention policies; they are not discarded when the chat ends.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can upload files to Microsoft 365 Copilot and Copilot Chat (allow, block, or allow only in Work mode)</strong><br><small>Tenant</small><br><small class="controls__note">Cloud Policy (OCPS) setting; Tenant Configuration Management resource microsoft.copilot.allowfileupload, values 0, 1, 2. Preview; AI Administrator for remediation and applyOnce</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-MgBetaAdminConfigurationManagementConfigurationMonitor</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.beta.configurationmanagement/new-mgbetaadminconfigurationmanagementconfigurationmonitor?view=graph-powershell-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users of a Copilot Studio agent can attach files in conversations</strong><br><small>Agent</small><br><small class="controls__note">Maker-side setting, per agent</small></td><td data-label="Admin UI"><strong>Copilot Studio</strong><br>Settings › Generative AI › File processing capabilities › File uploads <a href="https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The two controls do not interact: the Cloud Policy setting governs Microsoft 365 Copilot and Copilot Chat, not Copilot Studio agents, and the Copilot Studio switch is set per agent by its maker. No tenant-wide administrator switch for file input to Copilot Studio agents is documented.

The Cloud Policy setting can be scoped to all users or to specific groups, but Tenant Configuration Management only works with it in a tenant-level policy. Tenant Configuration Management is in preview in Microsoft Graph beta, is available only in the global service, and needs **AI Administrator** for the signed-in user to remediate or apply the setting.

With Purview auditing on, changes to Cloud Policy configurations and their settings are recorded in the audit log. For retention of uploaded Copilot Chat files, see [Retention](/concepts/retention/).

## What to check

- Open your Cloud Policy configurations and find the Copilot file-upload setting; note whether it is set and at which scope.
- Check that the setting is not configured in a group-level policy if you plan to monitor it with Tenant Configuration Management.
- Decide between allowing uploads everywhere, blocking them, or allowing them only in Work mode.
- Review the Copilot Studio agents published in your environments and ask makers which have **File uploads** turned on.
- Confirm your Purview retention policies cover users' OneDrive, where Copilot Chat uploads are kept.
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
- [unsupported, blocker] summary / applicability: Administrators decide where uploaded files are kept. | Found: Searched: Copilot Chat uploaded files change storage location administrator. Opened architecture-data-protection-auditing and privacy-and-protections; they specify the user's OneDrive, not an administrator-selectable upload destination. | Fix: Remove 'where uploaded files are kept' from the summary's list of administrator decisions. The cited storage documentation identifies the user's OneDrive but does not document a control for choosing the upload destination.
- [unsupported, blocker] summary / applicability: Administrators decide what DLP can and cannot see in uploaded files. | Found: Searched: Purview Endpoint DLP block file uploads third party AI websites; Copilot file upload allowfileupload Cloud Policy default File uploads Copilot Studio. Read the cited Copilot DLP page; no switch enabling inspection of prompt-uploaded file content was documented. | Fix: Replace the summary's second sentence with 'Tenant administrators and agent makers control whether uploads are allowed; Copilot Chat uploads are stored in the user's OneDrive, and Copilot prompt DLP does not inspect uploaded file content.'
- [contradicted, blocker] controls[0].api / command: New-MgBetaAdminConfigurationManagementConfigurationMonitor, as printed without setting parameters, changes whether users can upload files. | Found: The monitor mode. The possible values are: monitorOnly, applyOnce, unknownFutureValue. Optional; defaults to monitorOnly. | Fix: Replace this side with kind 'graph', call 'POST /beta/admin/configurationManagement/configurationMonitors', and docs 'https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta'. State in the note: 'The request body sets mode to applyOnce and supplies baseline.resources with resourceType microsoft.copilot.allowfileupload, resourceVersion 1, and properties.value set to the string "0", "1", or "2".' Update both rendered and front-matter copies. The existing PowerShell reference verifies the cmdlet exists, but the bare cmdlet does not select applyOnce or the upload setting. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [unsupported, major] Why it matters, second paragraph / behaviour: An administrator must inspect agents individually to discover which accept uploaded files. | Found: Searched: "Copilot Studio" "file uploads" inventory agents administrator report. Read image-input-analysis and admin-agent-inventory; the former documents a per-agent switch, but neither establishes that individual inspection is the only discovery method. | Fix: Remove 'so an administrator who wants to know which agents accept files has to look agent by agent'. Keep the documented statement that makers configure the switch per agent and the checklist's advice to ask makers.
- [contradicted, blocker] Cost and licensing, opening sentence / licensing: Licensing for file upload is not yet documented. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. To use organizational content with Copilot Chat: Copy and paste content, upload a file, or select a file when creating your prompt. | Fix: Replace 'Not yet documented: Microsoft publishes no licence, add-on or meter specific to file upload.' with 'Copilot Chat (Basic), which supports file upload, is included with eligible Microsoft 365 licences; some features are subject to fair-use limits.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview. The education comparison also explicitly lists File upload in both Chat and Copilot at https://learn.microsoft.com/microsoft-365/education/guide/1-addons/addons-copilot. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [contradicted, blocker] Risks and limits, Labelled files / applicability: Files with sensitivity labels are unsupported in Copilot Studio irrespective of encryption. | Found: Files with encryption, such as sensitivity labels or password protection, aren't supported. | Fix: Change the bullet heading to 'Encrypted files fail in Copilot Studio agents' and its first clause to 'Files encrypted by sensitivity labels or protected by passwords are not supported'. The source's restriction is encryption, not the mere presence of any sensitivity label. | Source: https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis
- [contradicted, blocker] Risks and limits, Silent truncation / behaviour: Without code interpreter the 30,000-character per-file and aggregate limit applies to uploaded files without exception. | Found: This character limit applies to the text that the agent extracts from Office documents, such as Word, PowerPoint, and Excel files. PDF files are processed as the file itself rather than as extracted text, so this character limit doesn't apply to them. | Fix: Replace the first sentence of this bullet with 'Without code interpreter, the extracted text from Office documents is limited to 30,000 characters per file and 30,000 in total across files; this character limit does not apply to PDFs.' Retain the separately documented file-size and PDF-page limits. | Source: https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The maker enables an agent's uploads at Settings > Generative AI > File processing capabilities > File uploads. | Found: Go to the Settings page for your agent, and select Generative AI. Navigate to the File processing capabilities section. Turn on File uploads. | Fix: Use surface 'Copilot Studio (maker)' and path 'Agents > agent > Settings > Generative AI > File processing capabilities > File uploads' in both copies. Qualify the note with 'For agents powered by the standard harness'. The Agents > agent entry route is documented at https://learn.microsoft.com/copilot/manage/copilot-admin-reports#power-platform-reports-and-copilot-studio-analytics. | Source: https://learn.microsoft.com/microsoft-copilot-studio/image-input-analysis
- [supported, minor] Risks and limits, Uploaded files persist / behaviour: Copilot Chat upload copies persist in OneDrive under retention policies rather than being discarded at chat end. | Found: This folder in the user's OneDrive stores files that users upload to Copilot Chat. Retention and deletion of this data follow your configured Microsoft Purview retention policies. | Fix: Replace the bullet with 'Copilot Chat uploads are stored in the user's OneDrive and follow configured Purview retention policies. Microsoft's Privacy and protections example separately says the document is no longer retained by Copilot Chat after the chat session ends.' Cite https://learn.microsoft.com/copilot/plan/privacy-and-protections alongside the architecture page; do not conflate session processing with the OneDrive copy. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [supported, minor] Governance controls, second paragraph / availability: TCM is available only in the global service, not national clouds. | Found: TCM is available only in the global service, not in national clouds. | Fix: Qualify this as 'The TCM remediation resource guide says TCM is global-service only; the configurationMonitor creation reference separately lists Global, US Government L4 and US Government L5 availability.' Cite https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta for the conflicting API availability table, without claiming the Copilot workload is confirmed in those government clouds. | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
- [contradicted, minor] What to check, fifth bullet; Governance controls table / consistency: Every control that What to check asks readers to review has a corresponding controls-table row. | Found: Confirm your Purview retention policies cover users' OneDrive, where Copilot Chat uploads are kept. The table contains only the Copilot upload policy and the agent File uploads setting. | Fix: The checklist's Purview retention-policy review has no table row. Remove this checklist bullet and retain the existing Retention concept link; do not add an unverified control row.
- [supported, minor] sources; What it is; Cost and licensing / behaviour: Several factual statements are supported by Microsoft pages that the concept page does not cite. | Found: Users upload a file by selecting the '+' button in the chat box. They can also drag and drop a file into the chat box. Uploaded files are stored in a user's OneDrive for Business as part of enterprise data protection. | Fix: Add the Microsoft sources relied on for existing statements and these corrections: https://learn.microsoft.com/copilot/plan/privacy-and-protections ; https://learn.microsoft.com/copilot/plan/copilot-overview ; https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management ; https://learn.microsoft.com/purview/ai-other-apps ; https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats ; https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings ; https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage ; https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta ; https://learn.microsoft.com/copilot/manage/copilot-admin-reports . | Source: https://learn.microsoft.com/copilot/plan/privacy-and-protections
-->
