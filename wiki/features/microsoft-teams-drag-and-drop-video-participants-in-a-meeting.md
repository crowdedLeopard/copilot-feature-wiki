---
title: "Microsoft Teams: drag and drop video tiles to reorder the meeting stage"
slug: "microsoft-teams-drag-and-drop-video-participants-in-a-meeting"
roadmapId: 582831
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams meeting participants on desktop and Mac will be able to drag video tiles to reorder the main stage, for their own view only. Microsoft documents no admin setting; telling users is the only step."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Manage Teams licenses says each user must have a Teams licence before they can use Teams, except when joining meetings anonymously. No licence or charge specific to rearranging video tiles is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","user-experience","meeting-policy","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 582831"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582831"
    kind: "roadmap"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-meeting-toolbar-redesigned","microsoft-teams-pop-out-sign-language-interpreter-meeting-video-for-continuous-visibility"]
controls:
  - governs: "Whether users can drag and drop video tiles to reorder their meeting stage"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no meeting policy setting or Set-CsTeamsMeetingPolicy parameter for this at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-12-10T00:09:47"
changes:
  - date: "2026-12-10"
    note: "New briefing for roadmap item 582831: drag and drop video tiles to reorder the Teams meeting stage, targeted for March CY2027."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 31 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected two statements: the page now says Microsoft Learn documents no setting, and no admin role, specifically for tile reordering, rather than that none exists."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 41
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "75861629643411b9efb71c1261e76f0a"
---

## What's changing

Teams meeting participants will be able to drag and drop video tiles on the main meeting stage to change the order in which people appear. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap item's description.

The roadmap item says the purpose is to keep the people who matter most to the conversation in view, and that the changes apply only to the participant's own view and do not affect what other attendees see. It describes this as something each participant does for themselves; it names no admin setting and no organiser option.

The roadmap item is **In development**, with a General Availability target of **March CY2027**. It lists the Desktop and Mac platforms and the Worldwide (Standard Multi-Tenant) and GCC clouds.

## Why it matters

For a service owner this is a support and communication change, not a data or spend change. Because the roadmap item says a rearranged stage is private to the person who arranged it, the likely questions are from presenters and facilitators who expect others to see the order they set, and from users who may look for the option on Teams for the web or mobile, which the record does not list.

If nobody acts, the roadmap item describes participants being able to rearrange their own view when the feature arrives; Microsoft Learn documents no meeting policy setting that turns it off at the time of writing (December 2026), so the decision for administrators is only what to tell users.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes reordering the tiles on a participant's own stage, and says other attendees' views are unaffected.

**Security & identity**
- No change described: the roadmap item names no new permission, role or sign-in.

**Autonomy & actions**
- No change: the reorder is a manual action by the participant, and the roadmap item describes no automatic arrangement.

**Change & support**
- Presenters may assume attendees see the order they set. The roadmap item says they do not, so meeting guidance should say so.
- Microsoft has not said whether a custom order persists after a participant leaves and rejoins, or across meetings, which shapes the answers the helpdesk gives.
- Microsoft Learn documents no setting specifically for tile reordering at the time of writing (December 2026); see the controls table.

## Cost and licensing

The feature is part of Teams meetings. Manage Teams licenses says that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams licence before they can use Teams (https://learn.microsoft.com/microsoftteams/user-access). That page names no add-on for individual meeting view features, and Microsoft has not published a licence, price or meter specific to rearranging video tiles.

The cost the sources point to is indirect: time to update meeting guidance and brief the helpdesk.

## Scope

- **Users:** meeting participants, per the roadmap item. Organisational users need a Teams licence, as above.
- **Platforms:** Desktop and Mac, as the roadmap record lists them. Teams on the web, mobile and Teams Rooms are not listed on the record.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them. GCC High and DoD are not listed.
- **Roles:** Microsoft Learn has not documented an admin role for configuring tile reordering at the time of writing (December 2026).
- **Rollout:** In development, General Availability targeted for March CY2027.

## Governance guidance

### Before rollout
- Add a line to Teams meeting guidance saying that dragging video tiles changes only your own view, as the roadmap item states.
- Brief presenters and facilitators that the order they set on their stage is not what attendees see.
- Watch Message center for a post on roadmap item 582831 that states the default, the rollout window and any admin policy.

### At rollout
- Check on the Teams desktop app and on Mac that tiles can be dragged, before the helpdesk answers user questions.
- Tell users on Teams for the web or mobile that the roadmap item lists Desktop and Mac only.

### After rollout
- Record helpdesk questions about tile order resetting or not being shared, and compare them with what Microsoft later documents.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can drag and drop video tiles to reorder their meeting stage</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no meeting policy setting or Set-CsTeamsMeetingPolicy parameter for this at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for rearranging video tiles at the time of writing (December 2026). The Audio & video section of a Teams meeting policy covers Mode for IP audio, Mode for IP video, Video conferencing, Media rate (Kbps) and Participants can use video effects, and the Set-CsTeamsMeetingPolicy reference lists no parameter for the order of tiles on the stage. The table therefore records the gap rather than a setting.

## Open questions

- Will the feature be available to every desktop and Mac user when it arrives, or will Microsoft add a meeting policy setting for it? Watch Message center and the roadmap item.
- Does a custom tile order persist after a participant leaves and rejoins, or across meetings?
- How does a dragged order interact with participants who are pinned or spotlighted?
- Will Teams for the web, mobile or Teams Rooms get the feature, given that the record lists Desktop and Mac only?
- Will GCC follow the same March CY2027 target as Worldwide?

<!-- rationale
risk: Low. The roadmap item says the new order applies only to the participant's own view and does not change what other attendees see.
cost: Low. The feature sits inside Teams meetings, which need a Teams licence; no charge specific to it is published, so the cost is the time to brief users and the helpdesk.
impact: Low. Only a participant who chooses to drag tiles sees a different layout, and the roadmap item says other attendees' views do not change.
-->
