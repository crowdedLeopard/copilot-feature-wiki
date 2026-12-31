---
title: "Microsoft Teams: users choose whether Enter sends a chat message or starts a new line"
slug: "microsoft-teams-choose-your-enter-key-behavior-in-teams-chat"
roadmapId: 537279
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on desktop and Mac lets each user choose whether Enter sends a message or starts a new line. Microsoft documents no admin setting for it; no administrator action is needed beyond telling users and the service desk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "The Teams service description lists Chat as available in Teams Business, Teams Enterprise, GCC, GCC High, DoD and Education plans. Nothing specific to the Enter key option is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","personal-settings","user-experience","macos","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Choose Your Enter Key Behavior in Teams Chat"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537279"
    kind: "roadmap"
  - title: "Keyboard shortcuts for Microsoft Teams"
    url: "https://support.microsoft.com/en-us/office/keyboard-shortcuts-for-microsoft-teams-2e8e2a70-e8d8-4a19-949b-4c36dd5292d2"
    kind: "docs"
  - title: "Send and read messages in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/teams/chat/send-and-read-messages-in-microsoft-teams"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-unblock-users-to-send-message-while-file-is-uploading-in-the-background"]
controls:
  - governs: "Admin setting that sets or locks users' Enter key behaviour in Teams chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting in Teams messaging policies or Teams PowerShell at the time of writing (December 2026); the roadmap describes a choice each user makes."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-05T00:15:18"
changes:
  - date: "2026-12-07"
    note: "New briefing: a per-user choice of Enter key behaviour in Teams chat on desktop and Mac, with no documented admin control."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 36 statements contradicted, 8 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after the independent check: removed unsupported statements about data, sharing, permissions, identity and autonomy from the risk assessment and risk rationale; the meter statement now says no meter is documented; added the Send and read messages support page as a source."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 29 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 32
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7a799f64c677df17829858b4bcbbc460"
---

## What's changing

Microsoft Teams adds a choice of what the Enter key does when a user writes a message: send the message, or start a new line. The roadmap item states that the aim is to make longer messages easier to write without sending them by accident.

Microsoft Learn and Microsoft Support do not describe this option yet, so what follows about its behaviour is the roadmap's description. The roadmap presents it as a choice each user makes. Microsoft has not stated where the option sits in the Teams client, or which behaviour a user has before choosing.

For reference, the Microsoft Support page on Teams keyboard shortcuts already lists **Shift+Enter** (Shift+Return on Mac) to start a new line, and **Ctrl+Enter** (Command+Return on Mac) to send from the expanded compose box.

The roadmap item lists the status as Rolling out, with a target of February CY2026, for General Availability and Targeted Release. That target month has passed; the record was last modified on 5 March 2026 and still shows Rolling out.

## Why it matters

For a service owner this is a support and communication change, not a governance one. Once some users switch Enter to start a new line, people in the same organisation will have Teams clients that behave differently at the same keystroke, and the most likely support call is "Enter no longer sends my message" from someone who changed the option and forgot. Expect that the answer is the user's own setting, not a client fault.

The roadmap lists only Desktop and Mac. A user who also writes messages in Teams on the web or on mobile may meet different Enter behaviour there, which is worth a line in any user communication.

## Risk assessment

**Data exposure**
- The option changes what the Enter key does when a user composes a message.

**Security & identity**
- The roadmap item describes this as a choice about what the Enter key does; it mentions no security or identity change.

**Autonomy & actions**
- If anything, choosing Enter for a new line reduces messages sent before they are finished.

**Change & support**
- Users who switch Enter to start a new line will need another key or the Send button to send; Microsoft has not documented which key sends in that mode, so confirm it before briefing the service desk.
- Microsoft Learn documents no admin setting to set or lock the behaviour at the time of writing (December 2026), so there is no documented way to standardise it centrally.

## Cost and licensing

The Teams service description lists Chat as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. This option sits inside Teams chat, so it comes with whichever Teams plan a user already holds. Nothing specific to the Enter key option is published.

No meter is documented for this Enter key option at the time of writing (December 2026). The indirect cost is the time to update user guidance and brief the service desk.

## Scope

- **Users:** the roadmap describes a choice for each Teams user writing messages.
- **Platforms:** Desktop and Mac, as the roadmap record lists them. Web, Android and iOS are not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Release phase:** General Availability and Targeted Release.
- **Admin roles:** not applicable while Microsoft Learn documents no admin setting for this option.
- **Prerequisites:** not stated beyond access to Teams chat.

## Governance guidance

### Before rollout
- Confirm with one pilot user on Teams for Windows and one on Mac where the Enter key option appears and which behaviour it starts with.
- Brief the service desk on the existing shortcuts: Shift+Enter (Shift+Return on Mac) starts a new line, and Ctrl+Enter (Command+Return on Mac) sends from the expanded compose box.

### At rollout
- Tell users, through the channel used for Teams changes, that what Enter does in the compose box is now a personal choice and may differ between colleagues.
- Update internal Teams quick-reference guides and training that describe what Enter does when writing a message.

### After rollout
- Route "Enter no longer sends my message" calls to the user's own setting before treating them as a client fault.
- Watch the roadmap item and Message center for an admin setting or documentation of the starting behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting that sets or locks users' Enter key behaviour in Teams chat</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting in Teams messaging policies or Teams PowerShell at the time of writing (December 2026); the roadmap describes a choice each user makes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for this option at the time of writing (December 2026): neither Teams admin center messaging policies nor the Teams PowerShell messaging and client configuration cmdlets list an Enter key setting. The option is, on the roadmap's description, set by each user in their own Teams client, and Microsoft documents no way for an administrator to enforce one behaviour; what an administrator can do is communicate the change.

## Open questions

- Which Enter key behaviour does Teams on desktop and Mac use for a user who never changes the option? Watch the roadmap item and Microsoft Support's Teams keyboard shortcuts page.
- Where in the Teams client is the option, and does the choice follow the user to other devices?
- Will Teams on the web, Android or iOS get the same choice, given that the roadmap lists only Desktop and Mac?
- Does the choice apply to channel posts and meeting chat as well as chats?
- Will Microsoft add a messaging policy setting or cmdlet parameter to set or lock the behaviour for an organisation? Watch Message center and the Set-CsTeamsMessagingPolicy reference.

<!-- rationale
risk: Low. A personal keyboard preference in the message compose box that changes what Enter does when writing a message.
cost: Low. Chat is listed as available in every Teams plan in the Teams service description; the only cost the sources show is the time to brief users and the service desk.
impact: Low. The roadmap describes a choice each user makes for themselves; users who change it notice, and Microsoft has not stated that the behaviour changes for anyone who does not.
-->
