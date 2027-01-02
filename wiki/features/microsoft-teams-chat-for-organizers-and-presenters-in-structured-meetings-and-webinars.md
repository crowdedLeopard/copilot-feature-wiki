---
title: "Microsoft Teams: private chat for organisers and presenters in webinars, structured meetings and town halls"
slug: "microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars"
roadmapId: 392328
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Organisers, co-organisers and presenters get a chat separate from attendees, before, during and after Teams events; town hall backroom chat becomes on by default. Now launched. Brief event teams; no act-by date is set."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's notice MC1188222 says the town hall backroom chat default applies regardless of licence type, and the Teams events licensing overview says all eligible Teams licences include the foundational event capabilities. For Teams Rooms on Android, the release notes mark this private chat as requiring Teams Rooms Pro."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","teams-events","meeting-policy","events-policy","ediscovery","teams-rooms","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 392328"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=392328"
    kind: "roadmap"
  - title: "MC1188222: (Updated) Microsoft Teams: Private chat for organizers and presenters in structured meetings, webinars, and town halls"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1188222"
    kind: "message-center"
  - title: "Manage chat for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/manage-event-chat"
    kind: "learn"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Manage chat in Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Finding content in Microsoft Teams in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-teams"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy?view=teams-ps"
    kind: "docs"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "docs"
videos: []
related: ["microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars-in","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webin-557165","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars-on","microsoft-teams-external-presenter-support-for-event-group-chat","meeting-policy"]
controls:
  - governs: "Whether town hall organisers, co-organisers and presenters get backroom (event group) chat"
    scope: "user"
    ui: null
    api: null
    note: "MC1188222 says this policy can be turned off in the Teams admin center but gives no path; Learn's Plan for Teams events lists \"No control.\" for admins on the event group chat."
  - governs: "Whether participants in meetings and events with up to 1,000 attendees can read and send chat (Meeting chat policy)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting engagement > Meeting chat"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -MeetingChatEnabledType Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-chat"
    note: "Covers webinar chat for organisers, presenters, co-organisers and attendees; Learn does not say whether the new separate chat follows it. The cmdlet reference says Disabled also needs LobbyChat set to disabled."
  - governs: "Whether town hall organisers can turn on attendee chat (not the event group chat)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience chat experience"
      docs: "https://learn.microsoft.com/microsoftteams/manage-event-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallChatExperience None"
      docs: "https://learn.microsoft.com/microsoftteams/manage-event-chat"
    note: "Manage chat for Teams events gives Optimized as the default; the Set-CsTeamsEventsPolicy reference lists None as the parameter default and marks the events policy as preview. Governs attendee chat only."
confidence: "medium"
created: "2026-11-27"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-27"
    note: "New briefing: private organiser and presenter chat for Teams webinars and structured meetings, and town hall backroom chat on by default, rolling out to Worldwide and GCC."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected the event group chat storage statement to cite Microsoft's Teams eDiscovery page; noted the events policy cmdlet is preview with a differing default; removed the eDiscovery checklist step."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected the town hall attendee chat PowerShell value to None and the Set-CsTeamsEventsPolicy reference's parameter default to None."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected the statement that Learn does not describe the webinar chat, citing the Teams Rooms on Android release notes, and replaced the licence-absence statement with the release notes' Teams Rooms Pro requirement for Teams Rooms on Android."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-12"
    note: "Roadmap status moved to Launched; re-checked the controls, licensing and storage statements against Microsoft Learn in December 2026, and Learn still documents no backroom chat setting."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 67
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dbab6a6455ac65f324d3ca4d2ed2f402"
---

## What's changing

Organisers, co-organisers and presenters in Teams structured meetings and webinars get a private chat of their own, separate from the attendees' chat and available before, during and after the event. Microsoft's notice [MC1188222](https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1188222) adds a second change under the same roadmap item: backroom chat in town halls is unified so that it behaves the same in every structured meeting, where today it varies with whether streaming chat is on and whether the organiser has a Teams Premium licence.

Microsoft Learn already describes this chat for events optimised for large audiences (town halls), where it is called the event group chat: organisers, co-organisers and presenters chat with each other in it, it is available before, during and after the event, and it is "a separate experience from the chat with attendees" ([Manage chat for Teams events](https://learn.microsoft.com/microsoftteams/manage-event-chat)). That article does not yet describe a separate chat for webinars: it says chat in events with up to 1,000 attendees uses the same experience as chat in Teams meetings. The November 2026 Teams Rooms on Android [release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) describe the webinar and structured meeting chat as the Event Group chat.

The notice says the backroom chat default will be ON for all town halls, regardless of streaming chat availability or licence type. Existing town halls adopt the new policy once their meeting options are updated, and town halls without a Teams Premium licence where backroom chat was off switch to on after rollout and a meeting options update. If an administrator turns the backroom chat policy off, any already scheduled town hall that had backroom chat on loses it once its meeting options are updated.

The roadmap status is now Launched, with a target of October CY2026, for General Availability and Targeted Release. MC1188222 (updated 1 September 2026) gave Targeted Release from mid-October 2026 to late October 2026, and General Availability (Worldwide and GCC) from late October 2026, expected to complete by late November 2026. The notice sets no act-by date.

## Why it matters

This moves the back-channel event teams already improvise (a side Teams chat, a call, email) into the event itself, and keeps attendees out of it. Because the town hall default becomes on for every licence type, organisers of town halls without Teams Premium will find a chat they did not have before, and helpdesk should expect questions about which chat attendees can see. Records teams have a narrower question. The [Manage chat for Teams events](https://learn.microsoft.com/microsoftteams/manage-event-chat) article excludes event group chat from its attendee-chat storage rule. Microsoft's general Teams group-chat documentation places messages in the Exchange Online mailboxes of all chat participants ([Finding content in Microsoft Teams in eDiscovery](https://learn.microsoft.com/purview/edisc-search-teams)).

If nobody acts, the notice says town hall backroom chat will be on by default once meeting options are updated, and the chat for webinars and structured meetings arrives with the rollout. The one decision is whether any group of town hall organisers should not have backroom chat; the notice says that is a Teams admin center policy, but Learn does not yet document where it sits.

## Risk assessment

**Data exposure**
- Event planning content (running orders, speaker notes, last-minute changes) now lives in the event group chat. The Manage chat for Teams events article excludes event group chat from its attendee-chat storage rule. Microsoft's general Teams group-chat documentation stores group chat messages in the Exchange Online mailbox of all chat participants ([Finding content in Microsoft Teams in eDiscovery](https://learn.microsoft.com/purview/edisc-search-teams)), so test with an eDiscovery search before relying on it.
- Presenters who post in the wrong chat could show backstage messages to attendees; the two chats are separate, which limits but does not remove this.

**Security & identity**
- No change documented: the chat is among the event's organisers, co-organisers and presenters. Whether external presenters can join is covered by a separate roadmap item ([external presenters in event group chat](/features/microsoft-teams-external-presenter-support-for-event-group-chat/)).

**Autonomy & actions**
- No change: the feature is person-to-person chat and takes no actions of its own.

**Change & support**
- Town halls without Teams Premium switch backroom chat on after rollout and a meeting options update, per MC1188222; organisers will see a new chat without asking for it.
- Turning the backroom chat policy off later removes it from already scheduled town halls once their options are updated, per the notice, which could surprise event teams mid-preparation.

## Cost and licensing

Microsoft's notice MC1188222 says the unified town hall backroom chat default applies "regardless of streaming chat availability or license type". The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) states that all eligible Teams licences include the foundational capabilities needed to create and run events; that page does not list the event group chat by name. For Teams Rooms on Android, the [release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) mark private chat for organisers and presenters in webinars and structured meetings as available only with a Teams Rooms Pro licence.

Indirect costs are admin and communications time: briefing organisers, presenters and helpdesk, and an eDiscovery test of where the chat is kept.

## Scope

- **Who:** organisers, co-organisers and presenters of Teams structured meetings, webinars and town halls. Attendees keep their own, separate chat.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** the roadmap record lists Desktop and Mac; MC1188222 says the change applies to Teams for Windows desktop, Mac desktop, web, iOS/Android, MTR-W and MTR-A devices.
- **Release phase:** General Availability and Targeted Release; status Launched, target October CY2026.
- **Configuration:** the notice says backroom chat can be turned off in the Teams admin center; see Governance controls for what Learn documents.

## Governance guidance

### Before rollout
- Tell event organisers, co-organisers and presenters that the private chat is separate from attendee chat, so planning notes go in one and audience messages in the other.
- Brief helpdesk staff that town halls without Teams Premium gain backroom chat by default after rollout, as MC1188222 describes.
- Check the Meeting chat value in the meeting policies assigned to webinar organisers (Teams admin center > Meetings > Meeting policies), remembering Learn does not say whether it governs the new separate chat.

### At rollout
- Run a test webinar and a test town hall with an organiser, a co-organiser and a presenter to see where the private chat appears and whether attendees can see it.
- Decide whether any town hall organisers should not have backroom chat before turning the policy off, since the notice says scheduled town halls then lose it on their next options update.

### After rollout
- Watch the Manage chat for Teams events page for webinar coverage of the separate chat and a documented backroom chat setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether town hall organisers, co-organisers and presenters get backroom (event group) chat</strong><br><small>User</small><br><small class="controls__note">MC1188222 says this policy can be turned off in the Teams admin center but gives no path; Learn's Plan for Teams events lists &quot;No control.&quot; for admins on the event group chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether participants in meetings and events with up to 1,000 attendees can read and send chat (Meeting chat policy)</strong><br><small>User</small><br><small class="controls__note">Covers webinar chat for organisers, presenters, co-organisers and attendees; Learn does not say whether the new separate chat follows it. The cmdlet reference says Disabled also needs LobbyChat set to disabled.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting engagement › Meeting chat <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -MeetingChatEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-chat" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether town hall organisers can turn on attendee chat (not the event group chat)</strong><br><small>User</small><br><small class="controls__note">Manage chat for Teams events gives Optimized as the default; the Set-CsTeamsEventsPolicy reference lists None as the parameter default and marks the events policy as preview. Governs attendee chat only.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience chat experience <a href="https://learn.microsoft.com/microsoftteams/manage-event-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallChatExperience None</code> <a href="https://learn.microsoft.com/microsoftteams/manage-event-chat" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's notice and Microsoft Learn disagree on the town hall control. MC1188222 says "If you want to disable backroom chat, adjust the policy in the Teams admin center", without naming the policy or path. Learn's [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) reference table lists the admin control for the event group chat in events optimised for large audiences as "No control." Microsoft Learn documents no admin path or PowerShell parameter for backroom chat at the time of writing (December 2026); the Set-CsTeamsEventsPolicy reference lists -TownhallChatExperience, which governs attendee chat, and no parameter for the event group chat.

For events with up to 1,000 attendees, the same reference table says administrators can manage whether organisers, presenters, co-organisers and attendees can read and write chat messages through the Meeting chat policy. That policy is per user and per organiser and does not apply to channel meetings; Learn does not say whether the new separate chat for webinars follows it. The town hall attendee chat setting governs attendee chat only, which Learn describes as separate from the event group chat.

## Open questions

- Where in the Teams admin center is the backroom chat policy that MC1188222 says administrators can turn off, and is there a PowerShell parameter for it? Watch the Manage chat for Teams events page.
- Does the Meeting chat policy (Off, or In-meeting only) also govern the new separate chat in webinars and structured meetings?
- Can our compliance staff retrieve a test event group chat from its participants' mailboxes?
- Does the separate chat for webinars appear for every webinar automatically, or does the organiser choose it? Watch Message center for updates to MC1188222.

<!-- rationale
risk: Low. The chat is among the people running an event and Microsoft describes it as separate from attendee chat; the main change is that town hall backroom chat turns on by default where it was off.
cost: Low. Microsoft's notice says the town hall default applies regardless of licence type; for Teams Rooms on Android, the release notes mark private chat for organisers and presenters in webinars and structured meetings as requiring Teams Rooms Pro. The cost is briefing event teams and helpdesk.
impact: Medium. Organisers, co-organisers and presenters of webinars, structured meetings and town halls notice a new chat, and town halls without Teams Premium gain backroom chat by default.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / record: External presenter support for event group chat is covered by a separate roadmap item. | Found: "id": 573706; "title": "Microsoft Teams: External presenter support for event group chat"; "description": "Event group chat, the private chat for organizers, co-organizers, and presenters in an event or structured meeting, will support external presenters." | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=573706 for the sentence about external presenter support being a separate roadmap item; retain the internal related-briefing link.
-->
