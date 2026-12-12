---
title: "Microsoft Teams: live meetings indicator in channels"
slug: "microsoft-teams-live-meetings-indicator-for-channels"
roadmapId: 513272
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac show an indicator in a channel when a meeting is live there, so members can find and join it. No admin action is documented; tell channel users and check who can start channel meetings."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Meetings and Channels - Standard as available in Teams Business and Enterprise plans. Nothing specific to the live meetings indicator is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","channels","meeting-policy"]
sources:
  - title: "Manage who can start instant meetings and schedule meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Live meetings indicator for channels"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513272"
    kind: "roadmap"
videos: []
related: ["meeting-policy","channels","microsoft-teams-facilitator-can-join-channel-meetings"]
controls:
  - governs: "Whether users can start instant meetings in a channel"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Meet now in channel meetings"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetNow $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "Per-user policy setting; governs channel meetings existing at all, not the indicator itself."
  - governs: "Whether users can schedule meetings in a channel"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Channel meeting scheduling"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowChannelMeetingScheduling $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "When off, users can't create new channel meetings, but the organiser can edit existing ones."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-03T00:00:03"
changes:
  - date: "2026-12-12"
    note: "New briefing: live meetings indicator in Teams channels, with the meeting policy settings that decide who can start or schedule channel meetings."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 35 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 35
  confirmed: 31
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "63c3dfa95ffeb818cef5f0f492d86eb5"
---

## What's changing

Microsoft plans a new indicator in Teams channels that shows when a meeting is taking place live in the channel, so that channel members can find it and join. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item does not say how the indicator looks, where in the channel it appears, or whether it can be hidden. Microsoft has not stated whether it appears for users without any admin action.

The roadmap item lists the status as Rolling out, with a target of March CY2026, release phases General Availability and Targeted Release, the Worldwide (Standard Multi-Tenant) cloud, and the Desktop and Mac platforms. The March CY2026 target has passed while the status still reads Rolling out (record last modified 3 March 2026).

## Why it matters

The indicator is meant to make a meeting in progress in a channel easier to spot and join. Expect more late joiners in recurring channel meetings such as stand-ups, and questions from users who see the indicator on desktop but not on mobile or web, which are not listed on the roadmap item.

Microsoft has not stated what happens on arrival. The indicator only has something to show where channel meetings exist, and whether users can start or schedule them is decided today by two meeting policy settings, described below.

## Risk assessment

**Data exposure**
- No new data access is described: the roadmap item points users to meetings within a channel they are already in. Who can reach a channel is unchanged.

**Security & identity**
- No change described: the roadmap item describes a way to find and join meetings, not a change to who may join them.

**Autonomy & actions**
- No change: the indicator helps a person find and join a meeting; nothing acts on its own.

**Change & support**
- Users may join meetings they would previously have missed, including ones the organiser meant for a few channel members. Brief channel owners that, once the indicator arrives, a live meeting in a channel is signposted in that channel.
- The roadmap item lists only Desktop and Mac, so users on other clients may not see the indicator; expect help desk questions.

## Cost and licensing

The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Meetings** and **Channels - Standard** as available in Teams Business plans and Teams Enterprise plans. The indicator works on channel meetings, so it falls under those plans; Microsoft has published nothing specific to the indicator itself.

No meter or add-on is mentioned on the roadmap item. The cost the sources show is the time to tell users and channel owners about the change.

## Scope

- **Users:** members of Teams channels where meetings are held, according to the roadmap item.
- **Platforms:** Desktop and Mac, as the roadmap item lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target March CY2026.
- **Prerequisites:** channel meetings must exist. Whether a user can start or schedule them is set in the user's meeting policy (see the controls table).

## Governance guidance

### Before rollout
- Check which meeting policies have **Meet now in channel meetings** and **Channel meeting scheduling** turned on, since these decide who can create the channel meetings the indicator shows.
- Tell channel owners that meetings started in a channel are signposted to channel members, so private conversations belong in a private meeting.

### At rollout
- Confirm in a pilot channel on Teams desktop and Mac where the indicator appears and how a member joins from it.
- Add a help desk note that the indicator is listed for Desktop and Mac on the roadmap item.

### After rollout
- Watch for requests to hide the indicator and check Message center and the Teams meeting policy documentation for any setting that governs it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can start instant meetings in a channel</strong><br><small>User</small><br><small class="controls__note">Per-user policy setting; governs channel meetings existing at all, not the indicator itself.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Meet now in channel meetings <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowMeetNow $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can schedule meetings in a channel</strong><br><small>User</small><br><small class="controls__note">When off, users can't create new channel meetings, but the organiser can edit existing ones.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Channel meeting scheduling <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowChannelMeetingScheduling $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two settings below are existing per-user meeting policy settings. Microsoft documents them as governing whether a user can start or schedule channel meetings, and does not describe them as settings for the indicator. Turning one off has a wider effect than hiding a cue: Microsoft states that after a setting is turned off, users assigned to the policy can't start or schedule meetings of that type, and the join links and conference IDs of existing meetings of that type they started or scheduled stop working. Meeting content such as recordings and transcripts is retained. Microsoft states the meeting scheduling settings are all turned on by default.

## Open questions

- Does the indicator appear for all users as soon as it reaches their client, or does it depend on a setting? Watch Message center and the Teams meeting policy documentation.
- Is there an admin or user setting to hide the indicator in a channel?
- Does the indicator appear in private and shared channels, and does it show meetings to channel members who were not invited?
- Will the indicator come to Teams on the web and mobile, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap describes a visual cue for meetings already happening in a channel; it surfaces meetings to people who can already see the channel and adds no new data access.
cost: Low. Meetings and standard channels are listed in Teams Business and Enterprise plans; the only cost the sources show is communication to users. Nothing specific to the indicator is published.
impact: Medium. Members of channels where meetings are held on Teams desktop and Mac notice it; it may draw more people into live channel meetings.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Governance controls: first table row note / applicability: The Meet now in channel meetings setting governs channel meetings existing at all. | Found: Channel meeting scheduling: Controls whether a user can schedule a meeting in a channel. Meet now in channel meetings: Controls whether a user can start an instant meeting in a channel. | Fix: Replace the note in controls[0] and its rendered table row with: "Per-user policy setting; controls whether assigned users can start instant meetings in a channel." The cited page documents scheduling separately; this setting is not a switch for whether channel meetings exist at all. | Source: https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings
- [unsupported, major] Risk assessment: Data exposure / behaviour: Who can reach a channel is unchanged by the indicator. | Found: Searched: Teams "live meetings" "indicator" "permissions"; "live meetings indicator" "channels". Read the roadmap, meeting scheduling guidance and returned permission excerpts; none states that this indicator leaves channel access unchanged. | Fix: Remove "Who can reach a channel is unchanged." Keep the narrower statement that the roadmap describes no new data access.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing associated with the indicator acts on its own. | Found: Searched: "live meetings indicator" "channels"; Teams "live meetings indicator" "automatically". Read the roadmap and meeting scheduling guidance; neither states the categorical absence of autonomous actions. | Fix: Replace the bullet with: "The roadmap describes a person finding and joining a live channel meeting; it does not describe autonomous actions."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The indicator adds no new data access. | Found: Searched: Teams "live meetings" "indicator" "permissions"; "live meetings indicator" "channels". Read the roadmap and permission search results; none states that the indicator adds no new data access. | Fix: Replace the risk rationale with: "Low. The roadmap describes an indicator for finding and joining live meetings within a channel; it describes no new data access."
-->
