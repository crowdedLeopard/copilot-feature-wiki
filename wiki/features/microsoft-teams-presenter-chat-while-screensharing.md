---
title: "Microsoft Teams: open the meeting chat from the presenter toolbar while screen sharing"
slug: "microsoft-teams-presenter-chat-while-screensharing"
roadmapId: 467445
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters in Teams on Windows desktop and Mac get a chat entry point in the presenter toolbar while sharing their screen. No new admin setting is documented; the existing meeting chat policy still governs chat. Tell presenters."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Covered by the Teams licence: the Teams service description lists Meetings, Chat and Screen sharing as available in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","screen-sharing","meeting-policy","meeting-controls","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Presenter Chat while screensharing"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=467445"
    kind: "roadmap"
  - title: "Present content in Microsoft Teams meetings"
    url: "https://support.microsoft.com/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8"
    kind: "docs"
  - title: "Manage chat in Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    kind: "learn"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft Teams client"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-desktop-admin"
    kind: "learn"
videos: []
related: ["screen-sharing","meeting-policy","microsoft-teams-prevent-presence-transition-to-do-not-disturb-setting-when-screen-sharing","microsoft-teams-resizable-gallery-in-teams-meetings-528930"]
controls:
  - governs: "Whether participants can read and send meeting chat messages, and when"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting engagement > Meeting chat"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -MeetingChatEnabledType Disabled -LobbyChat Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Governs the meeting chat that the toolbar opens, not the toolbar button. Per-user and per-organizer; does not apply to channel meetings."
  - governs: "What a user can share: entire screen, a single application, or nothing"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode SingleApplication"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Existing control over what presenters share; it does not govern the chat entry point."
  - governs: "Whether the chat entry point appears in the presenter toolbar"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for the entry point is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-05-16T22:15:06"
changes:
  - date: "2026-12-12"
    note: "New briefing: presenter toolbar chat entry point, with the meeting chat and screen sharing mode policies that govern it today."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: Microsoft's support page documents the presenter toolbar Chat control and says the audience won't see the chat window in a shared screen; removed that open question, reworded the autonomy line and added -LobbyChat Disabled to the meeting chat cmdlet."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 50
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "654344b688db2d29ad93e68d59295025"
---

## What's changing

Microsoft plans to add an entry point to the meeting chat in the presenter toolbar, so that a presenter who is sharing their screen in a Teams meeting can reach the chat more easily. The roadmap item describes it as a way to "more easily access the meeting chat while screensharing by adding an entry point in the presenter toolbar".

Microsoft's [Present content in Microsoft Teams meetings](https://support.microsoft.com/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8) support page documents the Chat control in the presenter toolbar, while the roadmap record still lists Rolling out. The page says that selecting **Chat** lets the presenter view and participate in a compact view of the meeting chat while presenting, and that the audience won't see the chat window in the shared screen. The roadmap does not say whether the entry point appears by default.

The roadmap item lists the status as Rolling out, with a target of May CY2025, for General Availability and Targeted Release. It lists the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds, and the Desktop and Mac platforms. The record was last modified on 16 May 2025, so the rollout has been under way for some time.

## Why it matters

This is a convenience change for presenters, and it does not widen who can read the meeting chat: that is still decided by the **Meeting chat** setting in Teams meeting policies. Microsoft documents that the compact meeting-chat window opened from the presenter toolbar is not visible to the audience in the shared screen ([Present content in Microsoft Teams meetings](https://support.microsoft.com/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8)). The practical concern is the rest of the screen: Microsoft notes that sharing the entire screen can increase the chances of accidentally sharing inappropriate information such as an email or open document ([Manage the meeting presentation experience for sensitive Teams meetings](https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience)). Confirm the chat behaviour in a pilot meeting in your own tenant before telling presenters to rely on it.

Microsoft has not stated what happens on arrival. With the item listed as Rolling out and no admin setting documented for the entry point, expect presenters on Teams desktop for Windows and Mac to come across it, and expect a few helpdesk questions about where chat sits while sharing.

## Risk assessment

**Data exposure**
- The entry point opens the meeting chat, whose availability is set by the **Meeting chat** meeting policy (On, Off or In-meeting only, with variants that exclude anonymous users). No new data source is described.
- Microsoft documents that the compact meeting-chat window opened from the presenter toolbar is not visible to the audience in the shared screen. An entire-screen share can still show other open content, such as an email or open document; the **Screen sharing mode** policy can limit presenters to sharing a single application.

**Security & identity**
- No change described: the roadmap item names no new identity, permission or external access.

**Autonomy & actions**
- No autonomous action is described in the roadmap item: it describes a user interface entry point to the meeting chat.

**Change & support**
- Presenters on Windows desktop and Mac see a new control in the presenter toolbar. Expect questions from people who present often, and update any presenting guide that tells them how to reach chat while sharing.

## Cost and licensing

- **Licence:** the Teams service description lists Meetings, Chat and Screen sharing as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. This feature works inside those capabilities, and Microsoft publishes no separate licence for it.
- **Meter:** none is documented for this feature.
- **Indirect costs:** a short note to presenters and any update to presenting guidance.

## Scope

- **Users:** meeting presenters who share their screen, according to the roadmap item.
- **Platforms:** Desktop and Mac, as the roadmap item lists them. Web and mobile are not listed on the item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Release phase:** General Availability and Targeted Release.
- **Policy dependency:** what presenters can do in the chat follows the **Meeting chat** setting, which Microsoft describes as a per-user and per-organizer policy that does not apply to channel meetings.

## Governance guidance

### Before rollout
- Check which meeting policies set **Meeting chat** to **Off** or an **In-meeting only** value (Teams admin center > Meetings > Meeting policies > policy > Meeting engagement > Meeting chat), so you know which presenters will find chat available from the toolbar.
- Confirm in a pilot meeting on Teams for Windows and Mac that the compact chat window opened from the presenter toolbar stays out of an entire-screen share, as Microsoft's support page states.
- Decide whether presenters who handle sensitive meetings should have **Screen sharing mode** set to **Single application** in their meeting policy, to keep other open windows such as email out of what they share.

### At rollout
- Tell frequent presenters that a chat entry point is arriving in the presenter toolbar, and repeat the advice to share a single window when other open windows may show private content.
- Update internal presenting guides and helpdesk scripts with where chat sits while sharing.

### After rollout
- Review helpdesk tickets for reports of private content showing in shared screens, and adjust **Screen sharing mode** for the affected policies if they recur.
- Watch Message center and the Teams meeting chat page on Microsoft Learn for an admin setting for the entry point.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether participants can read and send meeting chat messages, and when</strong><br><small>User</small><br><small class="controls__note">Governs the meeting chat that the toolbar opens, not the toolbar button. Per-user and per-organizer; does not apply to channel meetings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting engagement › Meeting chat <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -MeetingChatEnabledType Disabled -LobbyChat Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What a user can share: entire screen, a single application, or nothing</strong><br><small>User</small><br><small class="controls__note">Existing control over what presenters share; it does not govern the chat entry point.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode SingleApplication</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the chat entry point appears in the presenter toolbar</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for the entry point is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The **Meeting chat** setting governs the meeting chat itself, not the toolbar button. Microsoft describes it as a per-user and per-organizer policy that does not apply to channel meetings. When it is set to **Off**, organisers cannot turn chat on in their meeting options. Microsoft has not documented how the toolbar entry point behaves when chat is off.
- The cmdlet reference adds that, because of a feature rollout, setting `MeetingChatEnabledType` to `Disabled` also requires `LobbyChat` to be set to disabled; the meeting chat management page does not mention this, so check both.
- **Screen sharing mode** is a per-user policy. Microsoft notes that **Single application** works as **Not enabled** for users on Teams in a web browser.
- Microsoft Learn documents no setting or cmdlet parameter that shows or hides the chat entry point in the presenter toolbar at the time of writing (December 2026).

## Open questions

- Does the entry point disappear for presenters whose meeting policy sets **Meeting chat** to **Off**?
- Will Microsoft add an admin setting or meeting policy parameter for the entry point? Watch Message center and the Set-CsTeamsMeetingPolicy reference.
- Will the entry point reach Teams on the web or mobile, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap item describes a new way into the existing meeting chat, and the Meeting chat policy still decides whether participants can read and send messages.
cost: Low. Microsoft publishes no licence for this feature; the Teams service description lists meetings, chat and screen sharing in every Teams plan. The cost is telling presenters.
impact: Medium. Presenters who share their screen in Teams on Windows desktop and Mac notice the new toolbar entry point; the roadmap item describes no change for attendees.
-->
