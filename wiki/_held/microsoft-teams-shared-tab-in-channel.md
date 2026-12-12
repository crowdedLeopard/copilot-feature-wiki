---
title: "Microsoft Teams: Shared tab replaces the Files tab in channels"
slug: "microsoft-teams-shared-tab-in-channel"
roadmapId: 470597
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The channel Files tab is now called Shared and lists files and links posted in channel conversations as well as the channel's SharePoint library. It launched in November CY2025, and Microsoft documents no admin switch specific to it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "The Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature table lists standard channels in every plan. Microsoft publishes no licensing that applies to the Shared tab alone."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["teams","channels","sharepoint","teams-files-policy","sharing","gcc"]
sources:
  - title: "Share files in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/teams/files/share-files-in-microsoft-teams"
    kind: "docs"
  - title: "Use a tab in a channel or chat in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/teams/teams-channels/use-a-tab-in-a-channel-or-chat-in-microsoft-teams"
    kind: "docs"
  - title: "Collaborate on files in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/teams/files/collaborate-on-files-in-microsoft-teams"
    kind: "docs"
  - title: "Overview of Teams and SharePoint integration"
    url: "https://learn.microsoft.com/sharepoint/teams-connected-sites"
    kind: "learn"
  - title: "Errors when selecting the Files tab on a Teams channel"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/files/access-files-tab-errors"
    kind: "learn"
  - title: "Turn off Teams Native File Upload policy"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    kind: "learn"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Shared tab in channel"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=470597"
    kind: "roadmap"
  - title: "Which channel files tab users see (Teams Files policy, SPChannelFilesTab) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    kind: "learn"
videos: []
related: ["channels","microsoft-teams-organize-important-resources-in-chats-and-channels"]
controls:
  - governs: "Whether the Shared tab, or its In Post list of files and links, is shown in channels"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's support pages say Posts and Shared are default tabs that can't be removed."
  - governs: "Which channel files tab users see (Teams Files policy, SPChannelFilesTab)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity <policy name> -SPChannelFilesTab <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    note: "Existing control; neither reference says it affects the Shared tab. The Graph TCM reference lists Enabled and Disabled as its values. Teams admin center can't change this policy."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-20T23:15:06"
changes:
  - date: "2026-12-12"
    note: "New briefing: the channel Files tab is renamed Shared, with In Post and In library views. No admin switch specific to the tab is documented."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "1796c1d36cec95aa32f26cd1db03b479"
---

## What's changing

In Teams channels, the tab that used to be called **Files** is now called **Shared**. The roadmap item states that in addition to the files currently shown from the document library, the new experience also shows all the files and links shared in the channel conversations.

Microsoft's support article *Share files in Microsoft Teams* describes how the tab works. Each channel and chat has a **Shared** tab listing the files and links shared in posts and conversations. In a channel the tab has two views. **In Post** searches what was shared in posts, with **Recent**, **Files** and **Links** filters. **In library** searches the channel's SharePoint document library. Channel file tasks such as **Sync** and **Open in SharePoint** now start from the **Shared** tab. Microsoft's support pages say **Posts** and **Shared** are default tabs in channels and chats that can't be removed.

The roadmap item is **Launched**. Its target date was November CY2025, with release phases General Availability and Targeted Release, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) and GCC clouds. No Message Center post was supplied with this item.

## Why it matters

In the wiki's view this is mainly a change to what users see. Standard channel files are still stored in a folder of the team site's default document library, and private and shared channel files are still stored in the channel site's library. The Shared tab adds a view of what was posted in the conversation. The tab is on for users as soon as it reaches them, and Microsoft documents no admin switch to keep the old Files tab. Any effect therefore falls on support, not on configuration.

Two things will reach the help desk. First, users who are told to "open the Files tab" will not find it, and instructions, training material and internal how-to pages that use the old name are now out of date. Second, the In Post view lists links shared in the conversation alongside library files. Users may take a link in that list for a file stored in the channel, when the link may point to a OneDrive file or a site the channel does not own.

## Risk assessment

**Data exposure**
- The In Post view lists files and links that were shared in the channel's posts, in one place. Content that was hard to find in a long conversation becomes easy to find. Microsoft's support page does not say whether the list leaves out items a viewer has no permission to open, so confirm this in a test channel before relying on it.
- When a file is attached to a message, Teams checks the recipients' permissions and offers **Give access**. Files shared that way stay in the list wherever they are stored.

**Security & identity**
- No change: the roadmap item and the support pages describe no new identity, sign-in or sharing permission for the tab.

**Autonomy & actions**
- No change: the tab lists and searches content that users have shared. Microsoft describes nothing that the tab does on its own.

**Change & support**
- The Files tab name is gone from channels, and the library has moved behind **In library**. Microsoft's troubleshooting article for channel file errors is still written for the **Files** tab. One of the errors it describes follows from renaming the default "Shared Documents" library, so expect the same causes to appear under the new tab name.
- Microsoft's support pages say **Shared** is a default tab that can't be removed, so channel owners can't remove it the way they can remove other tabs.

## Cost and licensing

- **Licence:** The *Microsoft Teams service description* says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature availability table lists **Channels - Standard** in every plan column. The Shared tab is part of channels. That page publishes no licensing that applies to the Shared tab alone.
- **Meter:** none is documented for this tab.
- **Indirect costs:** help-desk time for the rename, and updates to internal guides and training that refer to the Files tab.

## Scope

- **Users:** everyone who uses Teams channels. The roadmap item lists Desktop and Mac. The support article also describes a Shared tab in chats.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap item lists them.
- **Release phases:** General Availability and Targeted Release, as the roadmap item lists them.
- **Channel types:** the support article describes the tab for channels without singling out a type. The In library view opens the library that each channel type already uses: a folder in the team site's library for standard channels, and the channel site's library for private and shared channels.
- **Prerequisites:** none are named in the roadmap item or the support article.

## Governance guidance

### Before rollout
- Replace "Files tab" with "Shared tab" (and "In library" for the document library) in help-desk scripts, onboarding material and intranet how-to pages.
- Check the SPChannelFilesTab value in any custom Teams Files policy (row 2) so that you know what it is set to before anyone changes it to troubleshoot the new tab.

### At rollout
- Tell channel owners that **Shared** is a default tab that cannot be removed, and that files are still stored in the same SharePoint library.
- Show users the **In Post** and **In library** views, and the **Recent**, **Files** and **Links** filters.

### After rollout
- Test in a pilot channel whether the In Post view lists links that a member cannot open, and update user guidance with what you find.
- Route reports of an empty or failing Shared tab to the channel file troubleshooting article. Check first whether the default "Shared Documents" library was renamed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Shared tab, or its In Post list of files and links, is shown in channels</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's support pages say Posts and Shared are default tabs that can't be removed.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which channel files tab users see (Teams Files policy, SPChannelFilesTab)</strong><br><small>User</small><br><small class="controls__note">Existing control; neither reference says it affects the Shared tab. The Graph TCM reference lists Enabled and Disabled as its values. Teams admin center can't change this policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity &lt;policy name&gt; -SPChannelFilesTab &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off the Shared tab, its In Post view or its links list, and none that restores the Files tab, at the time of writing (December 2026). The Teams Files policy can't be changed in the Teams admin center. It is managed with the MicrosoftTeams PowerShell module. Two Microsoft pages describe its SPChannelFilesTab parameter differently. The cmdlet reference says it chooses between an Iframe channel files tab and an integrated channel files tab. The Microsoft Graph Tenant Configuration Management reference says it specifies whether users see the Teams Files channel tab in any channel or in Teams chat. Neither page mentions the Shared tab, so test any change in a pilot policy first.

## Open questions

- Does the In Post view leave out files and links that the viewer has no permission to open? Watch the *Share files in Microsoft Teams* support article.
- Does the Teams Files policy's SPChannelFilesTab parameter affect the Shared tab, and with which values? Watch the Set-CsTeamsFilesPolicy reference.
- Will Microsoft add an admin setting to turn off the In Post view or its links list for sensitive channels? Watch Message center and the Teams admin documentation.
- Will the Files tab troubleshooting article be updated for the Shared tab? Watch the article *Errors when selecting the Files tab on a Teams channel*.

<!-- rationale
risk: Low. The Shared tab gathers files and links that were already shared in the channel's posts and shows them beside the channel's existing SharePoint library. The roadmap and support pages describe no new storage, sharing permission or identity.
cost: Low. The Shared tab is part of channels in Microsoft Teams, which the Teams service description lists in every Teams plan. The cost is help-desk time and user communication. Microsoft publishes no licensing that applies to the tab alone.
impact: High. Every Teams desktop and Mac user who opens a channel sees the renamed tab, and the channel's library now sits behind an In library view.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary / date: The feature launched in November CY2025. | Found: Searched: Microsoft Teams Shared tab channels 470597 launched November 2025. Read the roadmap record and the cited Share files, Use a tab and Collaborate on files support pages. The record gives a targetDate, not an actual launch date; no passage read establishes this launch month. | Fix: Replace 'It launched in November CY2025' with 'The roadmap marks it Launched and lists November CY2025 as its target date'.
-->
