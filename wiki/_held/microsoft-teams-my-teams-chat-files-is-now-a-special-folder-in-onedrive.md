---
title: "Microsoft Teams: users can rename the Microsoft Teams chat files folder in OneDrive"
slug: "microsoft-teams-my-teams-chat-files-is-now-a-special-folder-in-onedrive"
roadmapId: 582563
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to make the OneDrive folder that holds files shared in Teams chats a special folder that users can rename. Target February CY2027. Update helpdesk guidance; Microsoft documents no admin setting for the rename."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft states that sharing files in private chats requires OneDrive for Business, which is tied to the SharePoint licence. Microsoft publishes no licence specific to this folder change."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","onedrive","teams-files-policy","ediscovery","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 582563"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582563"
    kind: "roadmap"
  - title: "Finding content in Microsoft Teams in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-teams"
    kind: "learn"
  - title: "Intro to file collaboration in Microsoft 365, powered by SharePoint"
    url: "https://learn.microsoft.com/sharepoint/intro-to-file-collaboration"
    kind: "learn"
  - title: "Limits and specifications for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/limits-specifications-teams"
    kind: "learn"
  - title: "Get a special folder by name"
    url: "https://learn.microsoft.com/graph/api/drive-get-specialfolder?view=graph-rest-1.0"
    kind: "learn"
  - title: "Turn off Teams Native File Upload policy"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    kind: "learn"
  - title: "Set-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-share-file-in-chat-with-external-users","ediscovery","sharing"]
controls:
  - governs: "Whether users can rename the Microsoft Teams chat files folder in OneDrive"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this in the admin centres or in the Teams, SharePoint or Graph references at the time of writing (December 2026)."
  - governs: "Whether users see OneDrive and SharePoint upload points in Teams chats and channels (Teams Files policy)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -NativeFileEntryPoints Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    note: "Existing control, enabled by default; not a control over the folder name. Assign a named policy to specific users with Grant-CsTeamsFilesPolicy. The page states it cannot be changed in the Teams admin center."
confidence: "low"
created: "2026-12-23"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:11:16"
changes:
  - date: "2026-12-23"
    note: "New briefing: the Microsoft Teams chat files folder in OneDrive becomes a special folder users can rename, targeted for February CY2027."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 34 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-23"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 33
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "de169c76e9598d6f0b8f237428a78114"
---

## What's changing

Microsoft plans to make the **Microsoft Teams chat files** folder, under **My Files** in each user's OneDrive, a special folder that users can rename as they want. The roadmap item states that files users share in Teams chats are stored in that folder.

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. Microsoft Learn does document where chat files live: files shared in one-to-one and group chats are stored in the OneDrive account of the person who shared them, and a file attached to a chat is uploaded to the user's OneDrive automatically. In Microsoft Graph, a special folder is reached through an alias that keeps finding the folder if it is renamed or moved within the drive; the Graph list of special folder names at the time of writing (December 2026) does not include a Teams chat files folder.

The roadmap item is **In development**, targeted for **February CY2027**, for General Availability in the Worldwide (Standard Multi-Tenant) cloud, on Desktop. Microsoft has not stated whether the change reaches all users automatically.

## Why it matters

The folder is where every user's chat attachments end up, so it is the place helpdesk staff, records managers and users themselves are told to look when a chat file goes missing. Once users can rename it, "open OneDrive and go to Microsoft Teams chat files" stops being reliable guidance, and any runbook or script that finds the folder by its name may miss it for users who renamed it.

Microsoft has not stated what happens on arrival, so plan on the assumption that the folder becomes renamable for users without an admin choosing it, and expect the first renamed folders to show up as "where did my Teams files go" tickets. Nothing in the sources says the files move out of the user's OneDrive or change their sharing.

## Risk assessment

**Data exposure**
- No new exposure is described: chat files stay in the sharer's OneDrive, and the roadmap item describes a rename, not a move or a change to sharing.

**Security & identity**
- No change: the roadmap item describes nothing about permissions or identity.

**Autonomy & actions**
- No change: nothing acts on its own; each rename is a user's choice.

**Change & support**
- A renamed folder breaks helpdesk instructions and scripts that find chat files by the folder name. Microsoft Learn documents no admin setting that stops or reverses the rename at the time of writing (December 2026); see the first row of the controls table.
- Microsoft has not said whether Teams keeps uploading new chat files into the renamed folder. Confirm this in a pilot before telling users they may rename it.

## Cost and licensing

- **Licence:** the Teams limits page states that sharing files in private chats requires OneDrive for Business, which is tied to the SharePoint licence. That is the existing requirement for the folder this change affects. Microsoft publishes no licence specific to this change.
- **Meter:** none is documented for this change.
- **Indirect costs:** helpdesk time and updates to user guidance, runbooks and scripts that refer to the folder by name.

## Scope

- **Users:** the roadmap item names users who share files in Teams chats; their chat files are stored in their own OneDrive.
- **Platforms:** Desktop, as the roadmap record lists it. Whether the rename shows in OneDrive on the web or mobile is not stated.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** target February CY2027, General Availability. Microsoft has not stated whether admins must enable it.
- **Prerequisites:** OneDrive for Business, which Microsoft states is required to share files in private chats.

## Governance guidance

### Before rollout
- Find helpdesk articles, user guides and runbooks that tell people to look in the Microsoft Teams chat files folder, and reword them so they still work after a rename.
- List scripts and tools that locate chat attachments by the folder name in OneDrive, and have their owners plan for a renamed folder.
- Check whether any users are on a Teams Files policy with NativeFileEntryPoints disabled (Get-CsTeamsFilesPolicy); those users do not see OneDrive and SharePoint upload points in Teams, so this change matters less to them.

### At rollout
- Confirm with a pilot account that, after renaming the folder, files shared in a new chat still land in it, before telling users they may rename it.
- Tell users the folder can be renamed and that a renamed folder still holds their shared chat files.

### After rollout
- Watch helpdesk tickets for missing chat files and add the renamed-folder check to the triage steps.
- Brief eDiscovery staff that Microsoft documents chat files as stored in the sharer's OneDrive account, so searches should target that account rather than a folder name.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can rename the Microsoft Teams chat files folder in OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this in the admin centres or in the Teams, SharePoint or Graph references at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users see OneDrive and SharePoint upload points in Teams chats and channels (Teams Files policy)</strong><br><small>User</small><br><small class="controls__note">Existing control, enabled by default; not a control over the folder name. Assign a named policy to specific users with Grant-CsTeamsFilesPolicy. The page states it cannot be changed in the Teams admin center.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -NativeFileEntryPoints Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or user setting for renaming this folder at the time of writing (December 2026). The Teams Files policy is an existing control over whether users see OneDrive and SharePoint upload points in Teams chats and channels; it does not govern the folder name. Microsoft's page states it cannot be changed in the Teams admin center, and changes can take up to 12 hours to show in users' Teams clients. The OneDrive app in the Teams left navigation pane is not affected by it.

## Open questions

- After a user renames the folder, do new files shared in Teams chats keep going into it, or does Teams create a new Microsoft Teams chat files folder? Watch the roadmap item and Message center.
- Will Microsoft add an admin setting to stop users renaming the folder or to reset its name? Watch the SharePoint and OneDrive admin documentation.
- Will Microsoft Graph add a special folder name for the Teams chat files folder, so scripts can find it after a rename?
- Does the change reach all users automatically in February CY2027, and does it apply in OneDrive on the web and mobile as well as Desktop?

<!-- rationale
risk: Low. The files stay in the sharer's OneDrive, where Microsoft says chat files are stored; the change lets users rename the folder that holds them, which affects findability rather than access.
cost: Low. The only cost the sources show is helpdesk and communication time; Microsoft publishes no licence or meter specific to this change.
impact: Low. Only users who choose to rename the folder, and the helpdesk staff who later look for their chat files, are likely to notice.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout, third bullet / command: Get-CsTeamsFilesPolicy checks whether users are on a policy with NativeFileEntryPoints disabled. | Found: In Example 1, the Get-CsTeamsFilesPolicy cmdlet is called without any additional parameters; this returns a collection of all the teams files policies configured for use in your organization. | Fix: Replace the third Before rollout bullet with: 'Review the configured Teams Files policies with Get-CsTeamsFilesPolicy and note those with NativeFileEntryPoints disabled; these policies hide OneDrive and SharePoint upload points in Teams.' The cmdlet lists policy configurations, not user assignments; the existing cited Native File Upload policy page supports this narrower instruction. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsfilespolicy?view=teams-ps
-->
