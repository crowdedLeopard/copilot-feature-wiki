---
title: "Microsoft Teams: search for cloud files in the quick sharing experience"
slug: "microsoft-teams-search-in-quick-sharing-experience"
roadmapId: 560814
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams adds search to the quick sharing experience so users can find cloud files while attaching them in chats and channels. Rolling out; no new control is documented, so the main task is telling users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Chat for every plan. Nothing specific to this search is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","onedrive","sharepoint","sharing","channels","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Search in quick sharing experience"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560814"
    kind: "roadmap"
  - title: "Turn off Teams Native File Upload policy"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    kind: "learn"
  - title: "Share Files and Loop components in external (federated) chats"
    url: "https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats"
    kind: "learn"
  - title: "Intro to file collaboration in Microsoft 365, powered by SharePoint"
    url: "https://learn.microsoft.com/sharepoint/intro-to-file-collaboration"
    kind: "learn"
  - title: "Admin settings for file drag-drop to third-party storage"
    url: "https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Whether users see OneDrive and SharePoint entry points for attaching content in Teams chats and channels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-add-alternate-text-to-images-shared-from-onedrive-and-sharepoint","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari","guest-access"]
controls:
  - governs: "Whether the quick sharing search is available to users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this search at the time of writing (November 2026)."
  - governs: "Whether users see OneDrive and SharePoint entry points for attaching content in Teams chats and channels"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -NativeFileEntryPoints Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    note: "Enabled by default. Not stated whether the new search sits behind these entry points. The OneDrive app in the Teams left navigation is not affected."
  - governs: "Whether users can share files in chats with external (federated) users"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -FileSharingInChatswithExternalUsers Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    note: "Disabled by default per the reference. File access still follows OneDrive and SharePoint sharing settings."
confidence: "low"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-03T23:00:57"
changes:
  - date: "2026-11-30"
    note: "New briefing: search for cloud files when attaching in Teams chats and channels, with the Teams Files policy settings that sit around it."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 40
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "c6d6a35d3cd32cdd757565d53b226ac4"
---

## What's changing

Microsoft Teams is adding a search box to the quick sharing experience, the step where a user attaches a file to a chat or channel message. The roadmap item states that users can now locate cloud-based files while attaching content, so they no longer have to browse to a file before sharing it.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not name which cloud stores the search covers, how results are ranked, or whether results are limited to files the user can already open. Microsoft has not stated whether the search appears for every user on arrival or whether any setting turns it on.

The roadmap item lists the change as **Rolling out**, with a target of June CY2026, for General Availability and Targeted Release, on Desktop, Mac and Web. The target month has passed while the status still reads Rolling out. No Message Center post for this item was supplied.

## Why it matters

For most tenants this is a convenience change to a step users take many times a day, and the decisions it raises are about communication rather than configuration. Microsoft has not stated what happens on arrival, but no source says that what gets shared, or with whom, changes: attaching a file from a chat uploads it to the user's OneDrive, and from a channel to the team's SharePoint library, according to Microsoft's file collaboration guidance.

The one thing worth checking is reach. A search that finds files faster also makes it easier to attach the wrong file, or a file from a library the user rarely opens, into a large channel or an external chat. The controls that decide what a shared file exposes are the existing OneDrive, SharePoint and Teams Files policy settings, not anything new in this feature.

## Risk assessment

**Data exposure**
- The search makes cloud files quicker to find at the moment of sharing; Microsoft has not documented whether results are limited to files the user can already open. Confirm this in a pilot before rollout reaches the wider tenant.
- In chats with people outside the organisation, attaching files depends on the Teams Files policy setting **FileSharingInChatswithExternalUsers**, which its reference gives as disabled by default.

**Security & identity**
- No change described: the roadmap names no new sign-in, consent or identity.

**Autonomy & actions**
- No change: the search helps a user pick a file; the user still chooses to attach and send it.

**Change & support**
- Users see a new search box in a familiar step on desktop, Mac and web. Expect questions where a file the user expects to find does not appear, since Microsoft has not documented which locations are searched.

## Cost and licensing

**Licence.** The Microsoft Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature table lists Chat as available in every plan it covers. Microsoft publishes nothing specific to this search: no separate licence, add-on or meter is published for it at the time of writing (November 2026).

**Indirect costs.** Help-desk and adoption time to explain the new search box, and admin time to confirm how it behaves with your Teams Files policy settings.

## Scope

- **Users:** people who attach files in Teams chats and channels; the roadmap does not narrow this further.
- **Platforms:** Desktop, Mac and Web, as the roadmap record lists them. Mobile is not listed on the record.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Rollout:** General Availability and Targeted Release; status Rolling out, target June CY2026.
- **Prerequisites:** the roadmap record states none.

## Governance guidance

### Before rollout
- Check each Teams Files policy with Get-CsTeamsFilesPolicy, so you know which users have OneDrive and SharePoint entry points enabled and whether file sharing in external chats is on.
- Brief the help desk that a search box appears when attaching files in chats and channels on desktop, Mac and web.
- Pilot the search with Targeted Release users and confirm whether results include files the user cannot already open.

### At rollout
- Tell users, through your usual Teams adoption channel, that they can search for cloud files while attaching them and should check the file and the audience before sending.
- Confirm that users with NativeFileEntryPoints disabled in their Teams Files policy do not see the new search.

### After rollout
- Watch help-desk tickets for files that users expect to find but cannot, and raise them with Microsoft support.
- Check the Microsoft 365 Roadmap item for a change of status from Rolling out, and Microsoft Learn for an admin page on the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the quick sharing search is available to users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this search at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users see OneDrive and SharePoint entry points for attaching content in Teams chats and channels</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Not stated whether the new search sits behind these entry points. The OneDrive app in the Teams left navigation is not affected.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -NativeFileEntryPoints Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can share files in chats with external (federated) users</strong><br><small>User</small><br><small class="controls__note">Disabled by default per the reference. File access still follows OneDrive and SharePoint sharing settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -FileSharingInChatswithExternalUsers Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch, at tenant or user level, for the search itself at the time of writing (November 2026). The Teams Files policy is the nearest control: its reference says that when **NativeFileEntryPoints** is disabled, users won't see access points for OneDrive and SharePoint in Teams. The roadmap says "cloud based files" without naming OneDrive or SharePoint, so whether the new search sits behind those entry points is not stated.

Microsoft states that the Teams Files policy can't currently be changed in the Teams admin center; a tenant administrator changes it with the MicrosoftTeams PowerShell module. For external chats, Microsoft states that file access is governed by existing OneDrive and SharePoint sharing settings, and enabling file sharing in Teams doesn't override them.

## Open questions

- Does the search return only files the user can already open, and which locations (OneDrive, SharePoint, others) does it cover? Watch for a Microsoft Learn page on the feature.
- Is the search hidden for users whose Teams Files policy has NativeFileEntryPoints disabled?
- Will Microsoft add a setting to turn the search off, and will a Message Center post give rollout dates now that the June CY2026 target has passed?
- Does the search work in external (federated) chats where file sharing has been enabled?

<!-- rationale
risk: Low. The roadmap describes a search box for finding cloud files while attaching them; it describes no new sharing permission, storage location or automated action.
cost: Low. The only cost the sources show is communication and help-desk time; Teams is licensed through qualifying Microsoft 365 offerings or a standalone SKU, and no separate licence or meter for this search is published.
impact: Medium. Users notice it when they attach cloud files in chats and channels on Teams desktop, Mac and web; it adds to an existing step rather than changing what is shared.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / behaviour: Attaching a file in a channel uploads it to the team's SharePoint library, without distinguishing channel types. | Found: Each private and shared channel has its own SharePoint site for file storage and collaboration. | Fix: Add the qualification immediately after the channel-storage statement: 'Private and shared channels each have their own SharePoint site for file storage and collaboration.' Cite https://learn.microsoft.com/sharepoint/intro-to-file-collaboration. | Source: https://learn.microsoft.com/sharepoint/intro-to-file-collaboration
- [unsupported, blocker] Governance guidance: At rollout / applicability: Users with NativeFileEntryPoints disabled do not see the new quick sharing search. | Found: Searched: Teams quick sharing search enable disable admin center TeamsFilesPolicy NativeFileEntryPoints PowerShell Graph. Read Set-CsTeamsFilesPolicy and native-upload guidance; neither establishes that this setting hides the new search. The page itself calls this relationship unstated. | Fix: Replace 'Confirm that users with NativeFileEntryPoints disabled in their Teams Files policy do not see the new search.' with 'Check whether users with NativeFileEntryPoints disabled in their Teams Files policy see the new search.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout / command: Get-CsTeamsFilesPolicy without a selector retrieves all configured Teams Files policies for inspection. | Found: the Get-CsTeamsFilesPolicy cmdlet is called without any additional parameters; this returns a collection of all the teams files policies configured for use in your organization. | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsfilespolicy to sources; it documents the unqualified command used to inspect every configured policy. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsfilespolicy
-->
