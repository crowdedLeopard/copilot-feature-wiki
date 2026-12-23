---
kind: "concept"
title: "Teams Files policy: which file upload and sharing options does each Teams user get?"
slug: "teams-files-policy"
summary: "A Teams policy, managed only in Teams PowerShell, that decides whether users see OneDrive and SharePoint upload points, which app takes drag-and-drop uploads, which channel files tab they get and whether they can share files in external chats."
created: "2026-12-23"
updated: "2026-12-23"
version: 1
tags: ["teams-files-policy","teams","powershell","onedrive","sharepoint","file-upload","third-party-apps","external-access"]
covers: []
sources:
  - title: "Turn off Teams Native File Upload policy"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    kind: "learn"
  - title: "Set-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    kind: "learn"
  - title: "Grant-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsfilespolicy?view=teams-ps"
    kind: "learn"
  - title: "Share Files and Loop components in external (federated) chats"
    url: "https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats"
    kind: "learn"
  - title: "Admin settings for file drag-drop to third-party storage"
    url: "https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage"
    kind: "learn"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "learn"
related: ["microsoft-teams-shared-tab-in-channel","microsoft-teams-unified-attachment-flow-on-teams-mobile","messaging-policy","external-access","sharing","app-management"]
controls:
  - governs: "Whether users see the options to upload from OneDrive or SharePoint in Teams chats and channels"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity <policy name> -NativeFileEntryPoints Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    note: "Enabled by default. -Identity Global applies to all users. Not available in the Teams admin center."
  - governs: "Whether users can attach files in external (federated) chats"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -FileSharingInChatsWithExternalUsers Enabled"
      docs: "https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats"
    note: "Off by default. OneDrive and SharePoint sharing settings still apply."
  - governs: "Whether files shared in external chats are automatically shared with the chat's participants"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity Global -AutoShareFilesInExternalChats Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats"
    note: "Teams messaging policy setting, public preview; on by default. No effect while external file sharing is disabled."
  - governs: "Which third-party app receives files dragged and dropped into chats and channels"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -DefaultFileUploadAppId \"<appId>\""
      docs: "https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage"
    note: "Teams desktop only; the app must support it. Set to \"\" to revert."
  - governs: "Which channel files tab users get"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity <policy name> -SPChannelFilesTab <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    note: "Reference: whether the Iframe channel files tab is enabled; if not, the integrated tab is."
  - governs: "A custom Files policy for a subset of users"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "New-CsTeamsFilesPolicy -Identity <policy name> -NativeFileEntryPoints Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    note: "Assign it with Grant-CsTeamsFilesPolicy."
  - governs: "Which group of users a custom Files policy applies to"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsFilesPolicy -Group <group ID> -PolicyName <policy name> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsfilespolicy?view=teams-ps"
    note: "Use -Identity <user> for one user or -Global for the tenant."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-23"
    note: "New concept page explaining the Teams Files policy, its four settings, how it is assigned and what it does not govern."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-23"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 61
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "639dfdd0db06807a1f34cc9eaa5957fc"
---

## What it is

The Teams Files policy is a Teams policy type that holds file-related settings for Microsoft Teams users. It decides how files reach chats and channels: from OneDrive and SharePoint, from a third-party storage app, or, in chats with people outside the organisation, not at all.

### How it works

Like other Teams policies, it exists as a **Global** instance that applies to everyone, plus any custom instances an administrator creates and assigns to users or groups. Microsoft states that it can't currently be changed in the Teams admin center; it is managed with the `*-CsTeamsFilesPolicy` cmdlets in the MicrosoftTeams PowerShell module (`New`, `Set`, `Get`, `Grant`, `Remove`).

| Setting | What it decides | Documented default |
| --- | --- | --- |
| `NativeFileEntryPoints` | Whether users see the options to upload from OneDrive or SharePoint in chats and channels | Enabled |
| `DefaultFileUploadAppId` | Which third-party app receives files dragged and dropped into a chat or channel on Teams desktop | None (OneDrive and SharePoint) |
| `SPChannelFilesTab` | Which channel files tab is used | Not yet documented |
| `FileSharingInChatsWithExternalUsers` | Whether users can attach files in external (federated) chats | Disabled |

The policy controls entry points in the Teams client. Where the files live, and who may open them, stays with OneDrive and SharePoint: see [Sharing in SharePoint and OneDrive](/concepts/sharing/).

## Why it matters

The policy is how an organisation that stores content with a third-party provider removes the OneDrive and SharePoint upload options from Teams and points drag-and-drop uploads at its chosen app. It is also the switch for file attachments in chats with external organisations, which Microsoft documents as off until an administrator enables it.

Because there is no Teams admin center page for it, the policy is easy to overlook in a policy review, and briefings that mention a new file experience in Teams often have it as the nearest existing control. Examples are [the Shared tab in channels](/features/microsoft-teams-shared-tab-in-channel/) and [the Android attach picker](/features/microsoft-teams-unified-attachment-flow-on-teams-mobile/).

## Cost and licensing

Licence requirement, add-on or meter for the Teams Files policy itself: not yet documented. Microsoft’s pages on the policy describe its settings and cmdlets but state no licensing for it, and do not describe what third-party storage apps used with DefaultFileUploadAppId cost.

## Risks and limits

- **Hiding the upload points does not stop SharePoint storage.** With the entry points turned off, creating teams and channels still generates matching SharePoint libraries, and the OneDrive app in the Teams left navigation is not affected. An organisation moving to third-party storage still has SharePoint content to govern.
- **Changes are slow to show.** Microsoft says to allow up to 12 hours for Files policy changes to reach Teams clients, and several hours for the external-chat setting. Test before announcing a change.
- **A misconfigured upload app breaks drag-and-drop.** Users see errors when the app in `DefaultFileUploadAppId` is configured but not installed, or does not support drag-drop. The setting does not apply to Teams mobile, and pasted images and media are not affected.
- **Turning off external file sharing does not stop links.** With `FileSharingInChatsWithExternalUsers` disabled, the paperclip is hidden in external chats, but users can still paste file links.
- **Enabling external file sharing does not override OneDrive and SharePoint.** Their sharing settings, sensitivity labels and domain restrictions still apply, so external recipients may not have access by default and senders may need to adjust permissions.
- **`SPChannelFilesTab` is described inconsistently.** The cmdlet reference and the Tenant Configuration Management reference give different meanings for it; test its effect on a custom policy before changing Global.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the options to upload from OneDrive or SharePoint in Teams chats and channels</strong><br><small>User</small><br><small class="controls__note">Enabled by default. -Identity Global applies to all users. Not available in the Teams admin center.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity &lt;policy name&gt; -NativeFileEntryPoints Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can attach files in external (federated) chats</strong><br><small>User</small><br><small class="controls__note">Off by default. OneDrive and SharePoint sharing settings still apply.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -FileSharingInChatsWithExternalUsers Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether files shared in external chats are automatically shared with the chat's participants</strong><br><small>User</small><br><small class="controls__note">Teams messaging policy setting, public preview; on by default. No effect while external file sharing is disabled.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity Global -AutoShareFilesInExternalChats Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which third-party app receives files dragged and dropped into chats and channels</strong><br><small>User</small><br><small class="controls__note">Teams desktop only; the app must support it. Set to &quot;&quot; to revert.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -DefaultFileUploadAppId &quot;&lt;appId&gt;&quot;</code> <a href="https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which channel files tab users get</strong><br><small>User</small><br><small class="controls__note">Reference: whether the Iframe channel files tab is enabled; if not, the integrated tab is.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity &lt;policy name&gt; -SPChannelFilesTab &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A custom Files policy for a subset of users</strong><br><small>User</small><br><small class="controls__note">Assign it with Grant-CsTeamsFilesPolicy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsTeamsFilesPolicy -Identity &lt;policy name&gt; -NativeFileEntryPoints Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which group of users a custom Files policy applies to</strong><br><small>Group</small><br><small class="controls__note">Use -Identity &lt;user&gt; for one user or -Global for the tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsFilesPolicy -Group &lt;group ID&gt; -PolicyName &lt;policy name&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsfilespolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft describes the cmdlets as run by the organisation's tenant administrator; it does not name a narrower Teams role for this policy on the pages for it. A custom instance can be assigned to a user, to the whole tenant, or to a group with a rank relative to other group assignments of the same policy type; Microsoft does not describe precedence between these on the policy’s own pages. Use `Get-CsTeamsFilesPolicy -Identity Global` to read the current settings.

To surface a third-party storage app in Teams, the *Allow third-party apps* org-wide setting in the Teams admin center must also be on; that is an app setting, not part of this policy ([app management](/concepts/app-management/)). Automatic permission granting for files shared in external chats is a messaging policy setting in public preview, listed here because it works with `FileSharingInChatsWithExternalUsers`; see [Teams messaging policy](/concepts/messaging-policy/). Microsoft Graph Tenant Configuration Management has a `filesPolicy` resource for tracking the policy's configuration.

## What to check

- Run `Get-CsTeamsFilesPolicy` to list every instance and its settings, starting with Global.
- Confirm whether `FileSharingInChatsWithExternalUsers` is enabled, and that this matches your OneDrive and SharePoint external sharing settings.
- Check `DefaultFileUploadAppId` points at an app that is installed for the users the policy covers.
- Review group assignments and their ranks with your other Teams policy assignments.
- Decide whether automatic sharing in external chats (`AutoShareFilesInExternalChats`) should stay on.

## Open questions

- What does each value of `SPChannelFilesTab` do now that the channel Files tab has become the Shared tab?
- Which audit event, if any, records a change to a Teams Files policy or its assignment?
- Will the Teams Files policy appear in the Teams admin center?
- Does `NativeFileEntryPoints` hide OneDrive and SharePoint options in the Teams mobile apps as well as desktop and web?

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: paragraph after settings table / behaviour: Where files live stays with OneDrive and SharePoint when using this policy. | Found: Teams admins can change the default storage backend of Teams (for OneDrive and SharePoint) to a third-party storage-provider app of their choice. | Fix: Replace 'Where the files live, and who may open them, stays with OneDrive and SharePoint' with 'DefaultFileUploadAppId can redirect drag-and-drop uploads to third-party storage. For files shared from OneDrive and SharePoint, their existing sharing settings continue to govern access.' These statements are documented at https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage and https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats. | Source: https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage
- [contradicted, blocker] What it is: first paragraph, 'not at all' / behaviour: The policy can prevent files from reaching external chats at all. | Found: If file sharing is disabled, users do not see the paperclip (Attach) icon in external chats but can still paste links and share it. Teams treats these links like any other link. | Fix: Replace 'It decides how files reach chats and channels: from OneDrive and SharePoint, from a third-party storage app, or, in chats with people outside the organisation, not at all.' with 'It controls OneDrive and SharePoint upload entry points, the app used for drag-and-drop uploads and whether users can upload attachments in external chats. Disabling external-chat file sharing does not prevent users from pasting file links.' | Source: https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats
- [unsupported, major] Open questions: Files tab becoming Shared / behaviour: The channel Files tab has been renamed Shared. | Found: Searched: Microsoft Teams Shared tab replaces Files tab channels; "Shared tab" "Files tab" "channels". The cited policy pages do not state the rename. Opened learn.microsoft.com/answers/a/2017621, but its accepted answer is anonymous, not identifiable Microsoft-authored documentation. | Fix: Replace the first Open questions bullet with 'How does each value of SPChannelFilesTab affect the current channel tab experience?' This removes the unsupported historical premise without changing the question about this policy.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; How it works: Global instance / applicability: The Global instance applies to everyone, and -Identity Global applies settings to all users. | Found: Setting the -Identity parameter to Global applies the policy settings to all users in your organization. | Fix: The cited article says all users, but https://learn.microsoft.com/microsoftteams/policy-assignment-overview documents direct and group assignment precedence. Replace both universal statements with 'Global supplies the default policy; directly assigned policies and applicable group assignments take precedence.' | Source: https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy
- [supported, minor] summary: managed only in Teams PowerShell; How it works / behaviour: The policy is managed only in Teams PowerShell. | Found: Your organization's tenant administrator has to make the changes using the PowerShell cmdlets detailed later in this article. | Fix: Remove 'only' from the summary. The already cited https://learn.microsoft.com/graph/utcm-teams-resources#filespolicy-resource-type also documents a resource that 'configures a Teams Files Policy', writable NativeFileEntryPoints and SPChannelFilesTab, and Update permissions; the absolute wording does not acknowledge that documentation. | Source: https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy
- [contradicted, minor] What to check: OneDrive and SharePoint external sharing settings / consistency: The checklist asks readers to review OneDrive and SharePoint external sharing settings, but those settings have no controls row. | Found: What to check: 'Confirm whether FileSharingInChatsWithExternalUsers is enabled, and that this matches your OneDrive and SharePoint external sharing settings.' The seven rows cover Files and messaging policy settings and assignments, not OneDrive or SharePoint sharing settings. | Fix: Narrow that checklist bullet to 'Confirm whether FileSharingInChatsWithExternalUsers is enabled.' The surrounding prose already explains that OneDrive and SharePoint controls still apply; do not add a new control row.
- [supported, minor] sources: additional pages supporting checked facts / command: The unparameterized Get command is documented on a reference page missing from sources. | Found: If this parameter is omitted, all teams files policies available for use are returned. | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsfilespolicy?view=teams-ps to sources. Also cite https://learn.microsoft.com/microsoftteams/policy-assignment-overview if applying the Global-precedence wording correction. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsfilespolicy?view=teams-ps
-->
