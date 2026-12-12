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
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 36
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "0afaba342621ab91ec58df11f5ad618a"
---

## What's changing

Teams users can select up to five messages in a chat or channel and forward them together as one message, with the messages kept in their original order. The roadmap item puts it this way: "You can now select up to five messages from a chat or channel and forward them together in one message—preserving both context and order."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The record does not say which destinations can receive the forwarded bundle, what the recipients see, or whether files, images and reactions in the selected messages go with it.

The roadmap item is marked **Rolling out**, with a target of January CY2026, for General Availability and Targeted Release. It lists the Desktop, Mac and Web platforms and the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds.

## Why it matters

Forwarding copies message content out of the conversation where it was written into another chat or channel, whose members may never have been in the original. Selecting five messages at once makes it easier to pass on a whole exchange, including the context around a decision or a sensitive remark. The roadmap describes this as something users can now do, and Microsoft Learn's messaging policy settings include no forwarding setting at the time of writing (December 2026), so users who receive the update can use it without an administrator acting.

The forwarding control Microsoft documents is narrower: a meeting policy setting that lets organisers restrict copying and forwarding of meeting chat messages, and a sensitivity label setting that enforces the same restriction. Organisations that rely on that restriction for sensitive meetings or labelled teams should test that it also applies to the multi-select forward before telling users it is covered.

## Risk assessment

**Data exposure**
- Up to five messages can be forwarded in one action into another chat or channel, so a sequence of messages can reach people who were not in the original conversation. Microsoft Learn's messaging policy settings include no setting that turns forwarding off at the time of writing (December 2026).
- For meeting chats, the meeting policy setting **Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts** lets organisers restrict forwarding. Its PowerShell parameter, `-CopyRestriction`, is described as covering "Forward message" for meeting chat messages.
- A sensitivity label with **Prevent copying and forwarding of meeting chat, live caption, and transcripts** lists "Forward messages" among the actions it prevents, and Microsoft Purview documents it as enforced for all channel chats, even outside channel meetings.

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
- Tell users they can select up to five messages and forward them together, and that everyone in the destination chat or channel will see the forwarded messages.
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
- Meetings with a sensitivity label that prevents copying chat content to the clipboard override the Teams admin policy. The label setting **Prevent copying and forwarding of meeting chat, live caption, and transcripts** is enforced for all channel chats, even outside channel meetings, and for non-channel meetings only in meetings; see [Use sensitivity labels to protect calendar items, Teams meetings, and chat](https://learn.microsoft.com/purview/sensitivity-labels-meetings).
- Neither control is described as covering 1:1 or group chats outside meetings. See [/concepts/meeting-policy/](/concepts/meeting-policy/) and [/concepts/teams-premium/](/concepts/teams-premium/).

## Open questions

- Does the meeting chat copy and forwarding restriction, set by an organiser, template or sensitivity label, also remove the multi-select forward for that chat? Watch the Teams meeting chat documentation.
- Which destinations can receive a multi-message forward: 1:1 chats, group chats, channels, chats with external users?
- Do files, images and Loop components in the selected messages travel with the forward, and with whose sharing permissions?
- How does a forwarded bundle appear in Microsoft Purview eDiscovery and retention: as one message or as copies of each original?
- Will the Teams mobile apps get multi-message forwarding? The record lists Desktop, Mac and Web only.

<!-- rationale
risk: Low. It bundles up to five messages into one forward, an action users already have; it adds no new data access, and meeting chats can still be restricted by the meeting policy setting.
cost: Low. No licence or meter specific to this feature is published; it is part of Microsoft Teams, and the only cost shown is user communication and helpdesk time.
impact: Medium. Users who forward messages on Teams desktop, Mac and web see a new multi-select option; nothing changes for people who do not use it.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Governance controls / applicability: A sensitivity label with this restriction is enforced for all channel chats, even outside channel meetings, without further qualification. | Found: the sensitivity label must be associated with a container label for the channel. ... If meeting participants or organizers don't use a Teams client that meets these requirements, the configured label meeting options can't be enforced for these users. | Fix: Replace the unconditional channel-enforcement statements with: 'For channel meetings and chats, the meeting sensitivity label must be associated with a container label for the channel; then all channel meetings and chats inherit it, including chats outside meetings. Label meeting options cannot be enforced for users whose Teams clients do not meet the documented requirements.' Cite https://learn.microsoft.com/purview/sensitivity-labels-meetings. | Source: https://learn.microsoft.com/purview/sensitivity-labels-meetings
- [unsupported, major] Why it matters; Risk assessment: Data exposure / behaviour: The five-message bundle can be forwarded into another chat or channel. | Found: Searched: Forward a message Microsoft Teams destination chat channel everyone forwarded multiple five messages. Read Graph chatMessage: forwardToChat, which documents forwarding one message to a chat; neither that page nor the roadmap establishes destinations for the five-message bundle. | Fix: Replace 'into another chat or channel' with 'to recipients' in these passages. Retain the Open questions item asking which destinations support a multi-message forward.
- [unsupported, major] Governance guidance: Before rollout / behaviour: Everyone in the destination chat or channel will see the forwarded messages. | Found: Searched: Forward a message Microsoft Teams destination chat channel everyone forwarded multiple five messages. Read the roadmap and Graph forwardToChat; neither establishes universal recipient visibility for the five-message bundle. | Fix: Replace the bullet with: 'Tell users they can select up to five messages and forward them together.' Remove the clause asserting that everyone in the destination will see them.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Cost and licensing: Related controls; Governance controls / licensing: Enforcement through sensitivity labels and custom meeting templates requires Teams Premium. | Found: Meeting options in sensitivity labels and custom meeting templates require Teams Premium. | Fix: Keep the Teams Premium requirement, and add: 'For assigning Microsoft Purview Information Protection sensitivity labels for meetings, the Teams Premium licensing page also requires a Microsoft 365 E5, E5 Compliance, F5 Compliance, or F5 Security + Compliance subscription.' Cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams. | Source: https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings
- [supported, minor] rationale: risk / behaviour: Forwarding a message is an existing Teams action. | Found: Forward a chat message, a channel message, or a channel message reply to a chat. | Fix: Cite https://learn.microsoft.com/graph/api/chatmessage-forwardtochat?view=graph-rest-beta for the existing single-message forwarding action; this beta API documents only one message ID and is not evidence for the multi-select UI. | Source: https://learn.microsoft.com/graph/api/chatmessage-forwardtochat?view=graph-rest-beta
- [unsupported, minor] rationale: risk / behaviour: Multi-message forwarding adds no new data access. | Found: Searched: Teams select multiple messages forward five admin switch forwarding policy licensing prerequisites; Teams forward messages chat channel multi select five original order destination. Read the roadmap and Graph forwardToChat; neither states the new feature's data-access boundaries. | Fix: Remove 'it adds no new data access' from the risk rationale. The roadmap documents the bundle size and order, not its data-access boundaries.
- [unsupported, minor] rationale: impact / behaviour: Nothing changes for people who do not use multi-message forwarding. | Found: Searched: Teams forward messages chat channel multi select five original order destination. Read the roadmap and Graph forwardToChat; neither establishes that non-users, including recipients of a forwarded bundle, experience no change. | Fix: Remove 'nothing changes for people who do not use it' from the impact rationale; retain the statement that users who forward messages see a new multi-select option.
-->
