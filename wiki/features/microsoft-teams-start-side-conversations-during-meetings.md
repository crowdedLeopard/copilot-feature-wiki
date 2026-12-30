---
title: "Microsoft Teams: start side conversations from the meeting chat"
slug: "microsoft-teams-start-side-conversations-during-meetings"
roadmapId: 573156
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams plans to let meeting participants start one-to-one or small-group chats from the meeting chat. Microsoft's notice says no admin action is required and names no new admin policy, so the work is user communication."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Manage Teams licenses states that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams license before using Teams. No requirement specific to side conversations is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","meeting-policy","user-experience","mobile","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Start side conversations during meetings"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573156"
    kind: "roadmap"
  - title: "MC1523090: (Updated) Microsoft Teams: Initiate side conversations within the meeting chat window"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1523090"
    kind: "message-center"
  - title: "Manage chat in Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    kind: "learn"
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["meeting-policy"]
controls:
  - governs: "Whether meeting participants can read and send meeting chat (nearest existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting engagement > Meeting chat"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -MeetingChatEnabledType Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    note: "Governs meeting chat; Learn does not say whether it covers side conversations. Per-user and per-organiser policy; not applied to channel meetings. Off also removes ordinary meeting chat."
  - governs: "Tenant switch for side conversations"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's notice MC1523090 says the feature introduces no admin policy and that users can turn off the side-chat tab experience."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-11-20"
    note: "First briefing for this item: covers Microsoft's notice MC1523090, the nearest meeting chat controls, and the licensing and policy questions Microsoft has not yet answered."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Corrected licensing to the Teams licence requirement, added the LobbyChat qualification and the roles that manage meeting policies, fixed the row reference, and updated rollout dates to MC1523090's 1 December timeline."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Raised impact to high, since the change reaches meeting participants by default; aligned the roadmap target (January CY2027), preview date (December CY2026) and release phases with the current record."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 58
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "771884924a159d3f4710c25c4b07d62a"
---

## What's changing

Microsoft Teams plans to let meeting participants start and continue one-to-one or small-group conversations directly from the meeting chat, without leaving the meeting. The roadmap item describes this as a way to ask questions, coordinate next steps, share information and collaborate in parallel while the main discussion carries on.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap item's and Microsoft's notice MC1523090 (Stay informed, updated 1 December 2026). The notice says users will be able to start or continue private 1:1 and group chats from the meeting chat experience, that existing chat history is preserved, and that the conversations remain part of the user's regular Teams chat history. It also says users can turn off the side-chat tab experience if they prefer not to use it.

The notice states that the feature does not introduce a new chat surface, admin policy or meeting option, and that no admin action is required. Its rollout schedule is a Public Preview beginning in early December 2026 and expected to complete in mid-December 2026, then General Availability for Worldwide, GCC, GCC High and DoD, beginning in early January 2027 (previously early December 2026) and expected to complete in mid-February 2027 (previously mid-January).

The roadmap item is In development, with a target of January CY2027 and a preview date of December CY2026, release phases General Availability and Preview, and platforms Android, Desktop, iOS, Mac and Web. These dates are Microsoft's targets, not commitments.

## Why it matters

This is a user-facing change that reaches people without an administrator turning anything on, so the practical work is communication and support readiness rather than configuration. Microsoft's notice names no admin policy for it, which means the controls you already have for meeting chat are the nearest levers, and Microsoft Learn does not say whether they cover side conversations.

If nobody acts, the notice indicates users will get the capability on Microsoft's schedule, with General Availability from early January 2027 after a Public Preview in December 2026. Expect questions about where side conversations appear, who can see them, and whether they count as meeting chat or as ordinary chats for retention and discovery purposes.

## Risk assessment

**Data exposure**

- Microsoft's notice says side conversations remain part of the user's regular Teams chat history and identifies no compliance considerations. Confirm that your retention, DLP and eDiscovery settings for Teams chats already cover ordinary 1:1 and group chats, since that is where the notice says these conversations sit.

**Security & identity**

- The notice describes no new permissions, admin policy or chat surface. Whether external, guest or anonymous meeting participants can be included in side conversations is not stated in the sources; see Open questions.

**Autonomy & actions**

- No change described: the notice and the roadmap item describe conversations that users start and continue themselves.

**Change & support**

- Participants can hold private chats during a meeting, which changes what a meeting looks like to the organiser. Brief meeting-heavy teams and the service desk before General Availability begins in early January 2027.
- The notice says users can turn off the side-chat tab experience. It documents no tenant-level switch, so user guidance is the main lever.

## Cost and licensing

Manage Teams licenses states that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams license before using Teams. No requirement specific to side conversations is published. The roadmap item and Microsoft's notice MC1523090 name no licence, and the Microsoft Teams add-on licenses page lists no add-on for this feature.

No meter, credit rate or storage charge is documented for it at the time of writing (November 2026). The only cost the sources show is indirect: communication and support time. Watch Message center and the Learn pages on meeting chat for any licensing statement.

## Scope

**Users.** Meeting participants, per the notice. Manage Teams licenses states that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams license before using Teams. No licence or role requirement specific to side conversations is published.

**Clouds.** The roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, and the notice gives General Availability for all four.

**Platforms.** The roadmap record lists Android, Desktop, iOS, Mac and Web.

**Rollout.** Microsoft's notice gives a Public Preview from early to mid-December 2026 and General Availability from early January 2027 to mid-February 2027. The roadmap item lists General Availability and Preview as release phases. Microsoft Learn names no prerequisites for the feature.

## Governance guidance

### Before rollout

- Tell meeting organisers and the service desk what is coming, using the wording of Microsoft's notice MC1523090: private 1:1 and group chats started from the meeting chat, kept in regular chat history.
- Check which meeting policy assignments use the **Meeting chat** setting, and note that Microsoft Learn does not say whether it governs side conversations.

### At rollout

- Pilot the feature with a small group once it appears for your tenant, and note which platforms show it.
- Test whether a meeting policy with **Meeting chat** set to a restricted value changes what pilot users see, and record the result.
- Tell users that they can turn off the side-chat tab experience, as the notice describes.

### After rollout

- Collect service desk questions in the first weeks and update user guidance.
- Re-read the Learn page on meeting chat and Message center for any admin control added after the notice.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meeting participants can read and send meeting chat (nearest existing control)</strong><br><small>User</small><br><small class="controls__note">Governs meeting chat; Learn does not say whether it covers side conversations. Per-user and per-organiser policy; not applied to channel meetings. Off also removes ordinary meeting chat.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting engagement › Meeting chat <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -MeetingChatEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-chat" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for side conversations</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's notice MC1523090 says the feature introduces no admin policy and that users can turn off the side-chat tab experience.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft's notice says the feature introduces no new admin policy, so the second row records that no dedicated tenant switch is documented. The **Meeting chat** meeting policy setting is the nearest existing control: Learn describes it as controlling whether participants in meetings can read and send chat messages, as a per-user and per-organiser policy that does not apply to channel meetings. Learn does not say whether it governs side conversations, so test it before relying on it.

Setting **Meeting chat** to **Off** turns meeting chat off for all participants and organisers cannot override it, so it also removes ordinary meeting chat. The [Set-CsTeamsMeetingPolicy cmdlet reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps) additionally says that setting MeetingChatEnabledType to Disabled requires LobbyChat to be Disabled during a feature rollout; the meeting-chat guide omits that qualification. Changing the policy needs a role that can edit Teams meeting policies: [Use Microsoft Teams administrator roles](https://learn.microsoft.com/microsoftteams/using-admin-roles) lists Teams Administrator and Teams Communications Administrator as able to manage meetings, including meeting policies.

## Open questions

- Does the **Meeting chat** meeting policy, including its **In-meeting only** values, apply to side conversations started from the meeting chat? Watch the Learn page on managing meeting chat.
- Will Microsoft publish any additional requirement specific to side conversations? Watch the Teams licensing pages and Message center.
- Can external, guest or anonymous participants take part in side conversations, and does **Chat in external meetings** apply?
- How will side conversations appear in retention, eDiscovery and audit results compared with ordinary chats? Watch Message center post MC1523090 for updates.

<!-- rationale
risk: Low. Microsoft's notice says the feature adds no new chat surface, admin policy or meeting option, and that the conversations stay in users' regular Teams chat history.
cost: Low. The only cost the sources show is admin and communication time; no additional licensing requirement or meter specific to side conversations is published.
impact: High. Meeting participants will see a new way to start private chats from inside a meeting, and Microsoft plans General Availability for Worldwide, GCC, GCC High and DoD from early January 2027.
-->
