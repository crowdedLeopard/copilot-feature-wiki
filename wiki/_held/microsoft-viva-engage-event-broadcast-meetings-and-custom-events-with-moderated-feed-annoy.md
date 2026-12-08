---
title: "Viva Engage: broadcast, meeting-based and custom events with moderated questions and anonymous posting"
slug: "microsoft-viva-engage-event-broadcast-meetings-and-custom-events-with-moderated-feed-annoy"
roadmapId: 537280
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage events gain broadcast, meeting-based and custom event types, moderated questions and anonymous posting. Launched. The legacy live event creation option ends 7 December 2026 (MC1552394); organisers should move to Engage events."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Viva Engage Core comes with Microsoft 365; when licensing is enforced, each user needs a Microsoft 365 license and a Viva Engage Core Service Plan. Engage broadcast capacity follows Teams events capacity licensing, including Attendee Capacity Pack add-ons for larger events. A separate base licence specifically for Engage events is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["viva-engage","teams-events","ediscovery"]
sources:
  - title: "Microsoft 365 Roadmap item 537280"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537280"
    kind: "roadmap"
  - title: "MC1552394: (Updated) Microsoft Viva Engage: Retiring the legacy live event creation option in Engage"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1552394"
    kind: "message-center"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Viva Engage service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description"
    kind: "learn"
  - title: "Manage Q&A in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Send calendar invites for Engage events"
    url: "https://learn.microsoft.com/viva/engage/send-calendar-invites"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Organize a Microsoft Teams live event in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/organize-live-event"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy?view=teams-ps"
    kind: "learn"
  - title: "Broadcasts in Engage events"
    url: "https://support.microsoft.com/viva/engage/broadcasts-in-engage-events"
    kind: "docs"
  - title: "Meetings in Engage events"
    url: "https://support.microsoft.com/viva/engage/meetings-in-engage-events"
    kind: "docs"
  - title: "Organize an Engage event"
    url: "https://support.microsoft.com/viva/engage/organize-an-engage-event"
    kind: "docs"
  - title: "Engage events overview"
    url: "https://support.microsoft.com/viva/engage/engage-events-overview"
    kind: "docs"
  - title: "Attendee Capacity Pack for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack"
    kind: "learn"
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-viva-anonymous-comments-in-engage-events"]
controls:
  - governs: "Who can create Teams events optimised for a large audience, such as town halls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Teams town hall policies determine who can create Engage broadcast events, according to Microsoft Support. Changing to Off after scheduling stops the organiser running the event. The PowerShell reference still labels this policy as preview."
  - governs: "Whether organisers can use Q&A, including moderated questions, in meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting Engagement > Q&A"
      docs: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity Global -QnAEngagementMode Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    note: "Controls Q&A in Teams meetings and events. Engage meetings follow Teams meeting and webinar policies; the Engage feed is synchronised with Teams. Engage event moderation and anonymous engagement are organiser and co-organiser options."
confidence: "medium"
created: "2026-11-21"
updated: "2026-12-04"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-11-21"
    note: "New briefing: Engage events capabilities, the 7 December 2026 end of Teams town hall creation from Engage (MC1552394), and the Teams controls that may apply."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Licensing now states Viva Engage Core comes with Microsoft 365; attendee-policy, calendar-invitation and delivery-restriction checklist items removed (no control rows); retirement wording updated to the legacy live event option per updated MC1552394."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Correction: the large-audience events control now notes that the Set-CsTeamsEventsPolicy reference still labels the policy as preview, and cites that reference."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Correction: default state now user-opt-in and licensing mixed, citing Microsoft Support's Engage events pages and the Teams Attendee Capacity Pack; Teams town hall and webinar policies now stated to govern Engage broadcasts and meetings; anonymous-post compliance wording corrected."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 88 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Correction: cost rated medium for Teams Attendee Capacity Pack add-ons; the Teams Q&A mailbox-ingestion rule now stated for the Engage feed shown as Q&A in Teams; the Viva Engage sign-in prerequisite now stated for Engage experiences in Teams."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 84 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 84 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-08"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "3cf18fcfd09f48d3dc638c59f26b49e2"
---

## What's changing

The roadmap item adds capabilities to Events in Viva Engage: Broadcast for large-scale produced events, events based on meetings, and custom events. Organisers get support for moderating posted questions and conversations, attendees can post questions anonymously, and an Events landing page gives attendees and organisers one place for the "Before", "During" and "After" of an event. The item is Launched, General Availability, with a target of April CY2026, for Worldwide (Standard Multi-Tenant) on Android, iOS and Web.

Microsoft Learn has no page that describes these capabilities at the time of writing (November 2026), so their behaviour on this page is the roadmap's description. Learn does show the direction of travel: the Viva Engage service description says Engage will retire live events powered by Teams Live Events effective April 15, 2026, with already scheduled events supported through February 28, 2027, and encourages customers to move to events in Engage powered by Teams town hall.

Microsoft's notice MC1552394 (published 13 November 2026, updated 23 November 2026) sets a date. From December 7, 2026, users can no longer create new events with the legacy live event option in Viva Engage, which appears as the link "Want to schedule an event with the legacy live event feature? Click here." Previously scheduled legacy events run as planned. The notice says Engage events stay available from communities and storylines with no change to how they work: Broadcast events (powered by Teams town hall), Meeting events (powered by Teams webinar) and Async events. The notice gives an act-by date of 2026-12-07.

Microsoft documents moderation and anonymous posting for Q&A in Teams meetings and events: organisers and co-organisers can turn on moderation to review and approve questions before they appear in the Q&A feed. Microsoft Support says the Engage broadcast event feed appears as Q&A in Teams, with posts, comments and reactions synchronised between Engage and Teams ([Broadcasts in Engage events](https://support.microsoft.com/viva/engage/broadcasts-in-engage-events)).

## Why it matters

The date in MC1552394 is the one change that lands without anyone choosing it: an organiser who still creates events with the legacy live event option in Viva Engage loses that option on 7 December 2026 and needs Engage events instead. Organisers choose to create an Engage event: any user can create one on their own storyline, and community admins can create one for their community. Async is the default event type; broadcast or meeting is selected by turning on the **Enable broadcast or meeting** toggle, subject to Teams policies ([Organize an Engage event](https://support.microsoft.com/viva/engage/organize-an-engage-event), [Meetings in Engage events](https://support.microsoft.com/viva/engage/meetings-in-engage-events)). Expect the retirement to produce most of the support questions.

Anonymous posting and large audiences also change what an organiser can be asked and who can ask it. Microsoft documents that for Teams Q&A, questions posted anonymously are ingested into the organiser's mailbox for eDiscovery. Compliance and communications owners should confirm what applies to Engage events before the first large event, not after it.

## Risk assessment

**Data exposure**

- Anonymous questions: for Q&A in Teams meetings and events, Microsoft documents that when the organiser enables anonymous posting, the questions attendees post are ingested into the organiser's mailbox for eDiscovery. Microsoft Support says anonymous Engage event posts and comments are not associated with the user all through compliance ([Organize an Engage event](https://support.microsoft.com/viva/engage/organize-an-engage-event)), and its Engage events overview says data storage, export, eDiscovery and retention policies adhere to the Engage service description ([Engage events overview](https://support.microsoft.com/viva/engage/engage-events-overview)). For the event feed presented as Q&A within Teams, the documented Teams Q&A mailbox-ingestion rule applies; Microsoft does not separately describe mailbox ingestion for questions posted directly in Engage.
- Calendar invitations: Engage can send invitations to subscribed internal and external community members, subject to their preferences and organisational policies. The **Send calendar invitations** option is off by default and is set per event by the organiser.

**Security & identity**

- Attendee access: for Teams events, both attendee settings in the Teams events policy default to Everyone, so any user can attend unless the policy is changed. Microsoft Support says Teams town hall policies and settings apply to Engage broadcasts, and Teams webinar policies govern Engage meetings; the Engage event page also follows its community or storyline access rules ([Organize an Engage event](https://support.microsoft.com/viva/engage/organize-an-engage-event)).

**Autonomy & actions**

- No change documented: the roadmap describes organisers moderating questions and attendees posting them, and describes no automated actions.

**Change & support**

- Retirement: the legacy live event creation option in Engage ends on 7 December 2026. Organisers with saved guidance, templates or training that point to the old route will raise tickets that day.
- Groups above 5,000 members: Microsoft says an administrator must update the group's delivery restrictions in Microsoft Entra before invitations to that group can be delivered.

## Cost and licensing

Viva Engage Core comes with Microsoft 365; when Engage licensing is enforced, users need a Microsoft 365 license and a Viva Engage Core Service Plan, according to the [Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup). A separate base licence specifically for Engage events is not yet published. The Viva Engage service description points to the Microsoft 365 plan comparisons for the subscriptions that enable users, and to the Product Terms site for licensing terms, and does not name a licence for these event types. The Teams events licensing overview states that "Event capabilities and attendee capacity vary based on the organizer's license" for Teams events; it does not itself mention events created in Viva Engage. Microsoft Support nevertheless aligns Engage broadcast capacity with Teams events and links to the Attendee Capacity Pack requirements ([Broadcasts in Engage events](https://support.microsoft.com/viva/engage/broadcasts-in-engage-events)).

According to [Attendee Capacity Pack for Teams events](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack), Teams Attendee Capacity Packs are add-on licenses for Teams Enterprise that let event organisers host events for up to 100,000 attendees. With Teams Enterprise, organisers can host events with audience engagement for up to 3,000 attendees, and events for up to 10,000 attendees in view-only mode (with Q&A). After April 1, 2026, when a Teams Premium term expires, events with audience engagement for more than 3,000 attendees require an attendee pack sized to the desired attendee capacity.

No consumption meter for the new event types is published at the time of writing (December 2026). Indirect costs include admin policy checks, organiser migration before 7 December 2026 and guidance updates; larger broadcasts can also require Teams Attendee Capacity Pack add-on licences.

## Scope

Roadmap record: Worldwide (Standard Multi-Tenant), on Android, iOS and Web, General Availability. The record lists no other cloud.

People affected are event organisers, co-organisers and communications teams who create events in Viva Engage, and attendees who use the moderated feed. MC1552394 names event organisers who still create events with the legacy live event option in Engage as the affected group, on Microsoft Viva Engage.

For Q&A in Teams meetings and events, Microsoft's page says sign-ins for the Office 365 Viva Engage service must be enabled in Microsoft Entra ID. This prerequisite also applies to Engage event participation through Teams: Microsoft requires enabled Office 365 Viva Engage sign-ins for Viva Engage experiences in Teams ([Manage Viva Engage experiences in Microsoft Teams](https://learn.microsoft.com/microsoftteams/teams-viva-experiences)).

## Governance guidance

### Before rollout

- Tell event organisers and communications teams before the act-by date of 2026-12-07 in MC1552394 that the legacy live event creation option in Viva Engage is removed that day, and that previously scheduled legacy events run as planned.
- Identify who still creates events with the legacy live event option in Viva Engage and have them create new events with Engage events from communities and storylines.
- Check the Teams events policy setting for events optimised for a large audience, since Teams town halls are created under that policy.
- Check the Q&A setting in Teams meeting policies, which controls whether organisers can use Q&A in their meetings and events.

### At rollout

- Update internal documentation and training that mention the legacy live event option in Viva Engage, as MC1552394 recommends.
- Run a small pilot event to see how moderation and anonymous posting appear to organisers and attendees, and who can see an anonymous poster's name.

### After rollout

- Confirm with compliance owners how questions from Engage events, including anonymous ones, appear in eDiscovery and retention.
- Review support tickets from organisers after 7 December 2026 and correct guidance that still points to the retired route.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can create Teams events optimised for a large audience, such as town halls</strong><br><small>User</small><br><small class="controls__note">Teams town hall policies determine who can create Engage broadcast events, according to Microsoft Support. Changing to Off after scheduling stops the organiser running the event. The PowerShell reference still labels this policy as preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can use Q&amp;A, including moderated questions, in meetings and events</strong><br><small>User</small><br><small class="controls__note">Controls Q&amp;A in Teams meetings and events. Engage meetings follow Teams meeting and webinar policies; the Engage feed is synchronised with Teams. Engage event moderation and anonymous engagement are organiser and co-organiser options.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting Engagement › Q&amp;A <a href="https://learn.microsoft.com/microsoftteams/manage-qna-for-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity Global -QnAEngagementMode Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-qna-for-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Support says Teams town hall policies and settings apply to Engage broadcasts, and Teams meeting and webinar policies govern Engage meetings. Engage adds the event page and conversation layer ([Broadcasts in Engage events](https://support.microsoft.com/viva/engage/broadcasts-in-engage-events), [Meetings in Engage events](https://support.microsoft.com/viva/engage/meetings-in-engage-events)).

The events policy setting decides who can create Teams events optimised for a large audience; the meeting policy Q&A setting decides whether organisers can use Q&A. Microsoft documents moderation and anonymous posting as organiser choices within Q&A, and does not document a separate admin setting for either in the pages read. Calendar invitations are set by the organiser on each event.

## Open questions

- Is a separate base licence required specifically for Engage events, beyond the Microsoft 365 license and Viva Engage Core Service Plan? Watch the Viva Engage service description and the Teams events licensing page.
- Does an admin setting in the Viva Engage admin center switch Engage events on or off, or limit who can create async events? Watch Microsoft Learn and Message center.
- How are anonymous Engage event questions represented in eDiscovery exports and storage? Watch the Engage events overview and the Viva Engage service description.

<!-- rationale
risk: Medium. Attendees can post questions anonymously and events can reach large audiences, and Teams policies govern the live event layer while organisers manage feed engagement; the legacy live event creation option in Engage also ends on 7 December 2026.
cost: Medium. Larger broadcasts can require Teams Attendee Capacity Pack add-on licences for organisers; migration and guidance updates also take admin and organiser time.
impact: Medium. Event organisers and communications teams notice first, because the legacy live event option in Engage is removed on 7 December 2026; attendees notice moderation and anonymous posting.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn has no page describing these capabilities, so their behaviour here is the roadmap description. | Found: Where Q&A content is stored, and which policies govern it, depends on whether Q&A is used in a Teams meeting or event (Teams Q&A) or in a Viva Engage event. | Fix: Remove the outdated sentence beginning 'Microsoft Learn has no page'. Current https://learn.microsoft.com/microsoftteams/manage-qna-for-teams explicitly documents Viva Engage event storage, anonymous posting, moderation and retention; the November 2026 caveat no longer describes the documentation available for this run. | Source: https://learn.microsoft.com/microsoftteams/manage-qna-for-teams
- [unsupported, blocker] Risk assessment: Anonymous questions, sentence beginning 'For the event feed' / applicability: Presenting the Engage event feed as Q&A within Teams makes the Teams Q&A organiser-mailbox ingestion rule apply to that feed. | Found: Searched: Engage event feed mailbox Q&A; Engage events anonymous Exchange. Read manage-qna-for-teams and Support's broadcasts-in-engage-events, meetings-in-engage-events, organize-an-engage-event and engage-events-overview; synchronization does not establish this mailbox rule. | Fix: Replace 'For the event feed presented as Q&A within Teams, the documented Teams Q&A mailbox-ingestion rule applies' with 'Microsoft Learn says Viva Engage event content is stored as messages in Viva Engage storage and is ingested for eDiscovery and retained through Exchange-based compliance copies using Microsoft Purview.' Cite https://learn.microsoft.com/microsoftteams/manage-qna-for-teams. Its current guidance distinguishes Viva Engage events from Teams Q&A; neither that distinction nor the synchronization statement establishes an organiser-mailbox destination for this feed.
-->
