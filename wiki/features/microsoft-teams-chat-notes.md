---
title: "Microsoft Teams: Chat Notes, a shared notes page in every 1:1 and group chat"
slug: "microsoft-teams-chat-notes"
roadmapId: 498159
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Each Teams chat gets one Loop-based notes page that every current and future chat member can open. It is on by default, stored in tenant-owned SharePoint Embedded containers, and can only be switched off for the whole tenant."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Loop requirements page says users need a OneDrive or SharePoint licence for Loop components, and groups chat notes with Loop components in Teams. The Chat Notes admin page names no licence of its own."
audiences: ["m365-admin","compliance","end-user"]
tags: ["teams","microsoft-loop","sharepoint-embedded","retention","ediscovery"]
sources:
  - title: "Microsoft 365 Roadmap 498159"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498159"
    kind: "roadmap"
  - title: "Chat Notes in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoft-365/loop/chat-notes-in-microsoft-teams-for-admins"
    kind: "learn"
  - title: "Requirements for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-requirements"
    kind: "learn"
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Create and configure retention policies"
    url: "https://learn.microsoft.com/purview/create-retention-policies"
    kind: "learn"
  - title: "New-RetentionComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchange/new-retentioncompliancerule"
    kind: "learn"
  - title: "Whether Chat Notes is available in Teams chats for the tenant (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
videos: []
related: ["microsoft-teams-loop-meeting-notes-stored-in-the-meeting-organizer-s-onedrive","ediscovery","microsoft-teams-meeting-notes-now-available-for-instant-meetings"]
controls:
  - governs: "Whether Chat Notes is available in Teams chats for the tenant"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging > Messaging Settings > Notes > Messaging Notes"
      docs: "https://learn.microsoft.com/microsoft-365/loop/chat-notes-in-microsoft-teams-for-admins"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -MessagingNotes Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "On by default. Applies to the whole tenant; possible values are Enabled and Disabled."
  - governs: "Which users or groups can use Chat Notes"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft states Chat Notes can't be turned on for only a subset of users."
  - governs: "How long Chat Notes content is retained or deleted"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Static > Choose locations > SharePoint classic and communication sites > Decide if you want to retain content, delete it, or both"
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    api:
      kind: "powershell"
      call: "New-RetentionComplianceRule -Name <rule name> -Policy <policy name> -RetentionDuration <days> -RetentionComplianceAction <action>"
      docs: "https://learn.microsoft.com/powershell/module/exchange/new-retentioncompliancerule"
    note: "Chat Notes are included in SharePoint classic and communication sites. Add the rule to an existing policy covering the Chat Notes containers. RetentionDuration is in days; RetentionComplianceAction accepts Delete, Keep or KeepAndDelete."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-12"
    note: "New briefing: Chat Notes is on by default; covers the tenant-wide Messaging Notes switch, SharePoint Embedded storage, retention and eDiscovery."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the retention row: the command is now New-RetentionComplianceRule, which sets duration and action, and the Purview path reaches the retain-or-delete page; removed checklist steps for controls not in the table."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 73
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "3195d5a75b70594977232a337795a8d4"
---

## What's changing

Every 1:1 and group chat in Microsoft Teams gets a single shared notes page, called Chat Notes, that chat members can edit together. The roadmap item describes it as a collaborative space where members can add images, format text, share Loop components and @mention other chat members. Microsoft's Teams admin release notes list it as "Collaborative notes for chats".

Microsoft's admin page describes how it behaves. Chat Notes are built on Microsoft Loop. Every chat has exactly one Chat Note; users cannot create more and cannot delete the note itself, only its content. The note is locked to its chat and cannot be shared outside it. Every member can view it, and people added to the chat later can view it too. Chat Notes are stored in tenant-owned SharePoint Embedded containers (the API-only storage service behind several Microsoft 365 apps), whose names start with `IC3_TeamsContainerType_`, not in any user's OneDrive. A note survives its creator's account being deactivated, and is deleted once the last member leaves the chat.

Microsoft states that Chat Notes are turned on by default for each tenant. The roadmap item is **Launched**, with a target of October CY2025, for Teams on desktop, in General Availability and Targeted Release. The record lists the Worldwide cloud only; Microsoft's Loop requirements page shows Loop components in Teams, including chat notes, as available in the US government clouds (GCC, GCC High, DoD) as well.

## Why it matters

This adds a new place where people write organisational content, beside the chat messages that retention and eDiscovery policies are usually built around. Because Chat Notes are stored as SharePoint content in tenant-owned containers rather than as chat messages, the policy that governs them is the one on SharePoint locations, not the Teams chats location. A tenant whose records plan covers Teams chats but not SharePoint classic and communication sites may have Chat Notes that no retention policy reaches.

If nobody acts, the feature is already on for every chat. The decision to take is whether to keep it, because the only switch Microsoft documents is tenant-wide: it cannot be piloted with a group. Expect questions from users who add a colleague to a long-running chat and find that the newcomer can read the whole note.

## Risk assessment

**Data exposure**
- Anyone added to a chat can view that chat's note, including everything written before they joined. Microsoft documents no per-note or per-chat control over this; the switch it documents is the tenant-wide Messaging Notes setting.
- Notes cannot be shared outside the chat they belong to, which keeps them out of link sharing.

**Security & identity**
- Teams administrators cannot open a Chat Note unless they are a member of its chat, and Microsoft states that admins cannot use SharePoint Embedded APIs to manage the containers. Oversight of content runs through Microsoft Purview: eDiscovery admins can search, hold and export Chat Notes content.
- The Chat Notes admin page does not say whether guests or people from external organisations in a chat can open its note.

**Autonomy & actions**
- No change: Microsoft describes Chat Notes as a canvas edited by chat members and describes no automated actions.

**Change & support**
- Once the last member leaves a chat, its note is deleted and cannot be recovered by the user. Records teams should rely on a retention policy covering the **SharePoint classic and communication sites** location, which Microsoft says includes Chat Notes.
- Users can clear a note's content but not delete the note, which may generate help-desk requests.

## Cost and licensing

**Licence.** Microsoft's [Loop requirements page](https://learn.microsoft.com/microsoft-365/loop/loop-requirements) lists a OneDrive or SharePoint licence as the requirement for Loop components, and its availability table groups chat notes with Loop components in Teams. The [Chat Notes admin page](https://learn.microsoft.com/microsoft-365/loop/chat-notes-in-microsoft-teams-for-admins) names no licence of its own.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** The Loop requirements page says storage for Loop content, which it places in OneDrive, SharePoint or SharePoint Embedded, counts against the organisation's SharePoint quota. Chat Notes containers are created as needed: the first note creates one, and later notes use an existing container with space or create a new one. Plan admin time to add the SharePoint location to retention policies and to brief eDiscovery managers.

## Scope

- **Who:** members of any 1:1 or group chat in Microsoft Teams; the roadmap record lists the Desktop platform.
- **Rollout:** Launched, General Availability and Targeted Release, target October CY2025.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Microsoft's Loop requirements page lists Loop components in Teams (chat, channels, chat notes, meeting notes) as available in commercial, US government (GCC, GCC High, DoD) and Bleu clouds, and not available in Delos or air-gapped clouds.
- **Switch:** tenant-wide only; Microsoft states Chat Notes cannot be turned on for only a subset of users.
- **Storage:** tenant-owned SharePoint Embedded containers prefixed `IC3_TeamsContainerType_`, listed under **Active containers** in the SharePoint admin center.

## Governance guidance

### Before rollout
- Decide with the Teams and records owners whether to keep Chat Notes on, knowing the Messaging Notes switch applies to the whole tenant.
- Check that a retention policy in the Microsoft Purview portal includes the **SharePoint classic and communication sites** location, which Microsoft says covers Chat Notes.
- Tell eDiscovery managers that Chat Notes content is found through the SharePoint workload, not the Teams chats location.

### At rollout
- Set **Messaging Notes** in the Teams admin center, or run `Set-CsTeamsMessagingConfiguration -MessagingNotes Disabled` if the decision is to turn it off.
- Brief users that people added to a chat can read its whole note, and that the note is deleted when everyone leaves the chat.

### After rollout
- Watch Message center and the Chat Notes admin page for per-user controls or changes to guest access.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Chat Notes is available in Teams chats for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Applies to the whole tenant; possible values are Enabled and Disabled.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging › Messaging Settings › Notes › Messaging Notes <a href="https://learn.microsoft.com/microsoft-365/loop/chat-notes-in-microsoft-teams-for-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -MessagingNotes Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can use Chat Notes</strong><br><small>User</small><br><small class="controls__note">Microsoft states Chat Notes can't be turned on for only a subset of users.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long Chat Notes content is retained or deleted</strong><br><small>Tenant</small><br><small class="controls__note">Chat Notes are included in SharePoint classic and communication sites. Add the rule to an existing policy covering the Chat Notes containers. RetentionDuration is in days; RetentionComplianceAction accepts Delete, Keep or KeepAndDelete.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Policies › Retention policies › New retention policy › Static › Choose locations › SharePoint classic and communication sites › Decide if you want to retain content, delete it, or both <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-RetentionComplianceRule -Name &lt;rule name&gt; -Policy &lt;policy name&gt; -RetentionDuration &lt;days&gt; -RetentionComplianceAction &lt;action&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/new-retentioncompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft states that Chat Notes can only be enabled or disabled for the whole tenant, so there is no pilot path through policy assignment. Turning Messaging Notes off is a tenant-wide setting in the Teams admin center; the reference describes it as enabling or disabling MessagingNotes integration across the whole tenant.

Retention needs no extra setup where an existing policy covers **SharePoint classic and communication sites**: Microsoft says Chat Notes are included in that location. To give Chat Notes a different policy, use that location's include or exclude settings with the Chat Notes container URLs. eDiscovery admins can search all SharePoint Embedded content through the "All Sharepoint Sites" workload, or name specific Chat Notes containers, and can hold and export the content.

The Loop admin policies page documents `Set-SPOTenant -IsLoopEnabled` for Loop components in Teams but does not mention Chat Notes; the Chat Notes admin page names Messaging Notes as the way to turn the feature off.

## Open questions

- Can guests and members from external organisations in a chat open and edit its Chat Note? Watch the Chat Notes admin page.
- Does a retention policy on SharePoint classic and communication sites keep a note's content after the last member leaves and the note is deleted for users?
- Does `Set-SPOTenant -IsLoopEnabled $false` affect Chat Notes, or only Loop components posted in chat messages?
- Will Microsoft add a per-user or per-policy control so Chat Notes can be piloted with a group? Watch Message center.
- Where can administrators see how much SharePoint quota the Chat Notes containers use?

<!-- rationale
risk: Medium. Chat Notes is on by default and anyone added to a chat later can read its note, but the content sits in tenant-owned storage that Purview retention and eDiscovery reach.
cost: Low. Microsoft's Loop requirements page lists a OneDrive or SharePoint licence for Loop components; the cost is admin time and storage that counts against the SharePoint quota.
impact: High. It is on by default for the tenant and appears in every 1:1 and group chat in Teams on desktop.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed Purview retention route reaches static SharePoint location selection and the retain-or-delete configuration. | Found: For the Assign admin units page, keep the default of Full directory. ... For the Choose the type of retention policy to create page, select Adaptive or Static ... If you chose Static: On the Choose locations page | Fix: Replace controls[2].ui.path and the rendered route with 'Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Assign admin units > Full directory > Choose the type of retention policy to create > Static > Choose locations > SharePoint classic and communication sites > Decide if you want to retain content, delete it, or both'. The omitted admin-units page keeps its default, and the other omission is a wizard page heading. Source: https://learn.microsoft.com/purview/create-retention-policies. | Source: https://learn.microsoft.com/purview/create-retention-policies
-->
