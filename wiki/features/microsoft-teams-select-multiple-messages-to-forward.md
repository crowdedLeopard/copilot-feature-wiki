---
title: "Microsoft Teams: select up to five messages and forward them together"
slug: "microsoft-teams-select-multiple-messages-to-forward"
roadmapId: 536997
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users on desktop, Mac and web can select up to five chat or channel messages and forward them as one message, in order. No admin switch is documented; tell users and check the meeting chat forwarding restriction."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Microsoft Teams, which the Teams service description says can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No licence, add-on or meter specific to multi-message forwarding is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["teams","user-experience","messaging-policy","meeting-policy","sensitivity-labels","teams-premium","adoption","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft Teams: Select multiple messages to forward"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536997"
    kind: "roadmap"
  - title: "Manage chat for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    kind: "learn"
  - title: "Use sensitivity labels to protect calendar items, Teams meetings, and chat"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "chatMessage: forwardToChat"
    url: "https://learn.microsoft.com/graph/api/chatmessage-forwardtochat?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether meeting organisers can restrict participants from copying or forwarding meeting chat messages (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["meeting-policy","sensitivity-labels","teams-premium"]
controls:
  - governs: "Whether meeting organisers can restrict participants from copying or forwarding meeting chat messages"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts"
      docs: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -CopyRestriction $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Meeting chat only. On by default. Lets organisers restrict; enforcing it needs a meeting template or sensitivity label (Teams Premium)."
  - governs: "Whether users can forward chat and channel messages, including several at once"
    scope: "user"
    ui: null
    api: null
    note: "The messaging policy settings and Set-CsTeamsMessagingPolicy list no forwarding setting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-01-09T23:15:50"
changes:
  - date: "2026-12-12"
    note: "New briefing: multi-message forwarding in Teams, with the meeting chat forwarding restriction and the absence of a messaging policy switch."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: channel sensitivity label enforcement now states the container label and Teams client requirements; forwarding destinations narrowed to recipients; unsupported claims dropped from the risk and impact rationales."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "204a5d116f7197853f585ba9368ba094"
---

## What's changing

Teams users can select up to five messages in a chat or channel and forward them together as one message, with the messages kept in their original order. The roadmap item puts it this way: "You can now select up to five messages from a chat or channel and forward them together in one message—preserving both context and order."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The record does not say which destinations can receive the forwarded bundle, what the recipients see, or whether files, images and reactions in the selected messages go with it.

The roadmap item is marked **Rolling out**, with a target of January CY2026, for General Availability and Targeted Release. It lists the Desktop, Mac and Web platforms and the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds.

## Why it matters

Forwarding copies message content out of the conversation where it was written to recipients who may never have been in the original. Selecting five messages at once makes it easier to pass on a whole exchange, including the context around a decision or a sensitive remark. The roadmap describes this as something users can now do, and Microsoft Learn's messaging policy settings include no forwarding setting at the time of writing (December 2026), so users who receive the update can use it without an administrator acting.

The forwarding control Microsoft documents is narrower: a meeting policy setting that lets organisers restrict copying and forwarding of meeting chat messages, and a sensitivity label setting that enforces the same restriction. Organisations that rely on that restriction for sensitive meetings or labelled teams should test that it also applies to the multi-select forward before telling users it is covered.

## Risk assessment

**Data exposure**
- Up to five messages can be forwarded in one action to recipients, so a sequence of messages can reach people who were not in the original conversation. Microsoft Learn's messaging policy settings include no setting that turns forwarding off at the time of writing (December 2026).
- For meeting chats, the meeting policy setting **Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts** lets organisers restrict forwarding. Its PowerShell parameter, `-CopyRestriction`, is described as covering "Forward message" for meeting chat messages.
- A sensitivity label with **Prevent copying and forwarding of meeting chat, live caption, and transcripts** lists "Forward messages" among the actions it prevents. For channel meetings and chats, the meeting sensitivity label must be associated with a container label for the channel; then all channel meetings and chats inherit it, including chats outside meetings. Label meeting options cannot be enforced for users whose Teams clients do not meet the documented requirements.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: forwarding is an action a user takes; the roadmap describes nothing that forwards on its own.

**Change & support**
- Expect questions about the five-message limit and about mobile: the record lists Desktop, Mac and Web, and does not list the mobile apps.

## Cost and licensing

- **Licence.** The Microsoft Teams service description says "Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU." Neither the roadmap item nor Microsoft Learn publishes a licence, add-on or meter specific to multi-message forwarding at the time of writing (December 2026).
- **Related controls.** The meeting policy setting that lets organisers restrict forwarding is part of the meeting policy (row 1 of the controls table). Enforcing the restriction through meeting templates or sensitivity labels needs Teams Premium: the Teams page states that "Meeting options in sensitivity labels and custom meeting templates require Teams Premium."
- **Indirect cost.** User communication and helpdesk time.

## Scope

- **Users:** Teams users on the platforms the record lists: Desktop, Mac and Web. The record does not list iOS or Android.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Rollout:** General Availability and Targeted Release; status Rolling out, target January CY2026.
- **Limit:** up to five messages per forward, from one chat or channel, per the roadmap description.
- **Prerequisites:** none are published for this feature.

## Governance guidance

### Before rollout
- Tell users they can select up to five messages and forward them together.
- Check the setting **Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts** in the meeting policies assigned to people who run sensitive meetings (Teams admin center > Meetings > Meeting policies); it is On by default.
- Test, in a meeting where the organiser has restricted copying and forwarding, whether the multi-select forward is still offered for that meeting's chat.

### At rollout
- Brief the helpdesk that the roadmap record lists Desktop, Mac and Web, so users of the Teams mobile apps may not see the option.
- Tell meeting organisers who handle sensitive content where to find the copy and forwarding restriction in their meeting options.

### After rollout
- Watch Message center and roadmap item 536997 for a Microsoft article describing which destinations, attachments and compliance records the multi-message forward involves.
- Re-check the messaging policy settings page for a forwarding setting when Microsoft publishes documentation for this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meeting organisers can restrict participants from copying or forwarding meeting chat messages</strong><br><small>User</small><br><small class="controls__note">Meeting chat only. On by default. Lets organisers restrict; enforcing it needs a meeting template or sensitivity label (Teams Premium).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts <a href="https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -CopyRestriction $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can forward chat and channel messages, including several at once</strong><br><small>User</small><br><small class="controls__note">The messaging policy settings and Set-CsTeamsMessagingPolicy list no forwarding setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The meeting policy setting decides whether organisers may restrict copying and forwarding; the Teams page says the admin policy can "allow or prevent meeting organizers from using" the feature "but can't enforce the use of the feature". To require it, use a meeting template or a sensitivity label, both of which need Teams Premium.
- Meetings with a sensitivity label that prevents copying chat content to the clipboard override the Teams admin policy. For channel meetings and chats, the meeting sensitivity label must be associated with a container label for the channel; then all channel meetings and chats inherit it, including chats outside meetings. For non-channel meetings, the label setting **Prevent copying and forwarding of meeting chat, live caption, and transcripts** is enforced only for meetings. Label meeting options cannot be enforced for users whose Teams clients do not meet the documented requirements; see [Use sensitivity labels to protect calendar items, Teams meetings, and chat](https://learn.microsoft.com/purview/sensitivity-labels-meetings).
- Neither control is described as covering 1:1 or group chats outside meetings. See [/concepts/meeting-policy/](/concepts/meeting-policy/) and [/concepts/teams-premium/](/concepts/teams-premium/).

## Open questions

- Does the meeting chat copy and forwarding restriction, set by an organiser, template or sensitivity label, also remove the multi-select forward for that chat? Watch the Teams meeting chat documentation.
- Which destinations can receive a multi-message forward: 1:1 chats, group chats, channels, chats with external users?
- Do files, images and Loop components in the selected messages travel with the forward, and with whose sharing permissions?
- How does a forwarded bundle appear in Microsoft Purview eDiscovery and retention: as one message or as copies of each original?
- Will the Teams mobile apps get multi-message forwarding? The record lists Desktop, Mac and Web only.

<!-- rationale
risk: Low. It bundles up to five messages into one forward, an action users already have, and meeting chats can still be restricted by the meeting policy setting.
cost: Low. No licence or meter specific to this feature is published; it is part of Microsoft Teams, and the only cost shown is user communication and helpdesk time.
impact: Medium. Users who forward messages on Teams desktop, Mac and web see a new multi-select option.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure; controls[0].note; rationale: risk / applicability: The documented organizer option can restrict copying and forwarding of meeting chat messages. | Found: This parameter enables a setting that controls a meeting option which allows users to disable right-click or Ctrl+C to copy, Copy link, Forward message, and Share to Outlook for meeting chat messages. | Fix: After the meeting-chat restriction description, add: "The Teams guidance also contains a conflicting note: 'Currently, prevent copy meeting option only applies to live captions, transcript and recap content inside of Teams.' The PowerShell reference explicitly includes meeting chat messages, so confirm meeting-chat enforcement before relying on it." Cite https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings and https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
-->
