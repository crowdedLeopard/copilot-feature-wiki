---
title: "Microsoft Teams: preview files shared in chats and channels without leaving the conversation"
slug: "microsoft-teams-inline-preview-of-files-shared"
roadmapId: 421188
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac users can select Preview on a file shared in a chat or channel and scroll through it in place. Microsoft Learn documents no admin switch for it; no action is needed beyond telling users."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Teams licence: the Teams service description lists Chat and standard channels as available in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Nothing specific to this preview is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["teams","microsoft-365-files","onedrive","sharepoint","teams-files-policy","messaging-policy","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 421188"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=421188"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Overview of Teams and SharePoint integration"
    url: "https://learn.microsoft.com/microsoftteams/sharepoint-onedrive-interact"
    kind: "learn"
  - title: "Error when opening a file in Teams: You don't have access to this file"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/files/do-not-have-access-to-this-file-teams"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Turn off Teams Native File Upload policy"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    kind: "learn"
  - title: "Whether users see OneDrive and SharePoint options to attach files in Teams chats and channels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-standardized-preview-experience-for-word-powerpoint-and-excel-files","microsoft-teams-sharepoint-thumbnail-previews","sharing"]
controls:
  - governs: "Whether users can preview shared files inline in Teams chats and channels"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this preview at the time of writing (December 2026)."
  - governs: "Whether users see OneDrive and SharePoint options to attach files in Teams chats and channels"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity <policy name> -NativeFileEntryPoints Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    note: "Governs attach entry points, not the preview. The policy can't be changed in the Teams admin center. The OneDrive app in the Teams left navigation pane isn't affected."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-02-04T00:15:04"
changes:
  - date: "2026-12-12"
    note: "New briefing: inline preview of shared files in Teams chats and channels, rolling out; no admin switch documented."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 51 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 50
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "b8ab7e3157475182fd8ec5e3838d63e2"
---

## What's changing

Teams adds a **Preview** option to files shared in chats and channels, so a user can scroll through a file's content without leaving the conversation. The roadmap item states: "Select 'preview' and scroll through the file's content without leaving the chat or channel."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. It names Teams on Desktop and Mac as the platforms, and describes the preview as something a user selects. Microsoft Learn documents no admin setting for the preview at the time of writing (December 2026).

The roadmap item's status is **Rolling out**, with a target of February CY2025, in the General Availability and Targeted Release phases. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For most tenants this is a convenience change: people read a shared file where the conversation about it happens instead of opening it in another window. The files themselves do not move. Microsoft documents that a file shared in a chat is stored on the sender's OneDrive site, and that the files on a team's Files tab are stored in a SharePoint site, and the roadmap describes the preview only as a way to view a file already shared. Microsoft has not described how the preview applies OneDrive and SharePoint permissions, so confirm that in a pilot before assuming it behaves exactly like opening the file.

The roadmap describes the preview as an option users choose, and Microsoft documents no switch to turn it off. Expect some helpdesk questions about the new option and about files that will not preview; plan a line in your Teams change communications rather than a configuration task.

## Risk assessment

**Data exposure**
- The preview shows a file that has already been shared into the chat or channel; the roadmap does not describe it reaching any other content. Whether the preview applies the same OneDrive or SharePoint permission check as opening the file is not described by Microsoft, so confirm it in a pilot with a file the viewer cannot open.

**Security & identity**
- No change described: the roadmap names no new sign-in, consent or app.

**Autonomy & actions**
- No change: the preview is started by the user and the roadmap describes no automated action.

**Change & support**
- Users on Desktop and Mac see a new **Preview** option. Expect questions from users about which files preview and how this differs from opening the file.

## Cost and licensing

The preview is part of Teams chat and channels. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists **Chat** and **Channels - Standard** as available in Teams Business, Enterprise, GCC, GCC - High, DOD and Education plans.

No meter is documented for this feature, and the service description lists no separate licence or charge for previewing files. The only indirect cost is user communication and helpdesk time.

## Scope

- **Users:** Teams users on the platforms the roadmap lists, Desktop and Mac. The roadmap does not list web or mobile.
- **Content:** files shared in chats (stored on the sender's OneDrive site) and in channels (stored in the team's or channel's SharePoint site).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release phases; status Rolling out, target February CY2025.

## Governance guidance

### Before rollout
- Tell users in your Teams change communications that a **Preview** option now appears on files shared in chats and channels on Desktop and Mac.
- Brief the helpdesk that Microsoft Learn documents no Teams admin center or PowerShell setting for the preview at the time of writing, so route requests to turn it off to the Teams service owner.

### At rollout
- Test the preview in a pilot chat with a file the recipient has no OneDrive or SharePoint permission to open, and record whether the preview shows any content.
- Test the preview on a file with a sensitivity label that applies encryption, and record what the recipient sees.

### After rollout
- Check the Teams Files policy (`Set-CsTeamsFilesPolicy`) only if you also want to change whether users see OneDrive and SharePoint attach options in chats and channels; it does not govern the preview.
- Watch Message center and the Teams admin documentation for an admin setting for the preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can preview shared files inline in Teams chats and channels</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this preview at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users see OneDrive and SharePoint options to attach files in Teams chats and channels</strong><br><small>User</small><br><small class="controls__note">Governs attach entry points, not the preview. The policy can't be changed in the Teams admin center. The OneDrive app in the Teams left navigation pane isn't affected.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity &lt;policy name&gt; -NativeFileEntryPoints Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting in the Teams admin center or the Teams PowerShell module that turns the inline file preview on or off at the time of writing (December 2026). The **URL previews** messaging policy setting turns "automatic URL previewing on or off in messages"; Microsoft does not describe it as covering file previews, so do not rely on it for this feature.

The Teams Files policy row governs whether users see OneDrive and SharePoint entry points for attaching files in Teams, not whether a shared file can be previewed. Its own reference notes that the OneDrive app in the Teams left navigation pane is not affected by the policy, and the policy cannot be changed in the Teams admin center.

## Open questions

- Does the inline preview check the viewer's OneDrive or SharePoint permissions in the same way as opening the file? Watch the Teams files documentation on Microsoft Learn.
- Which file types does the preview support, and what does it show for a file protected by a sensitivity label with encryption?
- Will Microsoft add a Teams admin center or PowerShell setting to turn the preview off? Watch Message center.
- Is a preview recorded in the audit log in the same way as opening the file?
- Will the preview reach Teams on the web and mobile, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap describes a new way to view files already shared in a chat or channel; those files stay in OneDrive and SharePoint, and no new data reach or automated action is described.
cost: Low. The preview is part of Teams chat and channels, which the Teams service description lists in every Teams plan; Microsoft publishes no separate licence or meter for it, so the only cost is telling users.
impact: Medium. Teams desktop and Mac users who receive files in chats and channels can use the new Preview option, but their existing way of opening files is not described as changing.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; rationale: risk / behaviour: Using the inline preview does not move files, which stay in OneDrive and SharePoint. | Found: Searched: "Teams" "inline preview" "move" "storage"; Teams inline preview files shared chat channels admin disable permissions license pricing 421188. Read roadmap, Teams/SharePoint integration and file-access troubleshooting; none states previewing leaves files unmoved. | Fix: Remove 'The files themselves do not move.' from Why it matters. Remove 'those files stay in OneDrive and SharePoint, and' from the risk rationale. Retain the sourced statements about normal chat and channel storage.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: At rollout; Open questions / behaviour: A sensitivity label can apply encryption to a file, providing the premise for the proposed pilot. | Found: When a document, email, or meeting invite is encrypted, access to the content is restricted, so that it: - Can be decrypted only by users authorized by the label's encryption settings. | Fix: Cite https://learn.microsoft.com/purview/encryption-sensitivity-labels for the encrypted-file pilot and add it to sources. Keep this inline preview's handling of encrypted files as a question. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
-->
