---
title: "Microsoft Teams: test your microphone and speaker on the meeting pre-join screen"
slug: "microsoft-teams-test-your-microphone-before-you-join"
roadmapId: 560074
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac users get a Test mic and speaker option before joining a meeting, which records a short clip and plays it back. Launched; no admin action is needed beyond telling users and the helpdesk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Teams meetings. The Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Meetings in every plan; nothing specific to this feature is published."
audiences: ["service-owner","end-user","change-adoption"]
tags: ["teams","user-experience","adoption","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 560074"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560074"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-select-camera-in-pre-join-and-during-meeting","meeting-policy"]
controls:
  - governs: "Whether users see Test mic and speaker on the meeting pre-join screen"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin switch for this test in the Teams admin center or the MicrosoftTeams PowerShell module at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-12-08"
    note: "New briefing for the launched pre-join Test mic and speaker option in Teams desktop and Mac."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 26 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 29 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 29 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 30 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 30
  confirmed: 30
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a1d58f4a94d9fd52513338d198dfa282"
---

## What's changing

Teams adds a **Test mic and speaker** option to the meeting pre-join screen, so people can check their audio devices before they enter a meeting.

The roadmap item states that selecting **Test mic and speaker** records a short audio clip and plays it back, so the user can confirm that the right devices are selected and that they will be heard, and hear others, once the meeting starts. Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item is marked Launched, with a target of May CY2026, for General Availability and Targeted Release on Desktop and Mac. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This is a self-service check that can take some pressure off the helpdesk: "nobody can hear me" is a common first-minute meeting problem, and users can now catch a wrong microphone or speaker before they join. The option is there for users to select; Microsoft Learn documents no admin setting for it, so there is nothing to configure.

The one thing worth knowing is that the test records the user's voice. The roadmap does not say where that clip is processed or whether it is kept, so organisations with strict rules on audio capture may want that answered before they point users at the feature.

## Risk assessment

**Data exposure**
- The test records a short audio clip of the user, according to the roadmap item. Where the clip is processed and whether it is retained is not described by Microsoft; see Open questions.

**Security & identity**
- No change described: the roadmap presents a device check on the user's own pre-join screen and mentions no new permission or sharing.

**Autonomy & actions**
- No change: the roadmap describes the test as starting when the user selects **Test mic and speaker**.

**Change & support**
- Helpdesk scripts for audio problems can point desktop and Mac users to **Test mic and speaker** before they join. The roadmap item lists Desktop and Mac only, so web and mobile clients are not listed on this item.

## Cost and licensing

The feature is part of Teams meetings. The [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) states that Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature table lists Meetings as available in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Microsoft publishes no separate licence, meter or price for pre-join device testing. The only indirect cost is updating end-user and helpdesk guidance.

## Scope

- **Users:** people joining Teams meetings from the Teams desktop app on Desktop and Mac, as the roadmap item lists the platforms.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Release phase:** General Availability and Targeted Release.
- **Roles:** not applicable while Microsoft Learn documents no admin setting for this feature.
- **Out of scope on the record:** web and mobile clients are not listed on the roadmap item.

## Governance guidance

### Before rollout
- Confirm with your data protection lead whether a voice test that records the user needs any note in user guidance, given that Microsoft has not described where the clip is processed.

### At rollout
- Add **Test mic and speaker** on the pre-join screen to helpdesk scripts for "cannot hear" and "cannot be heard" tickets from desktop and Mac users.
- Mention the option in end-user meeting guidance or adoption material.

### After rollout
- Watch the Teams Learn documentation and Message center for a description of how the test clip is handled, and update guidance if it is published.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see Test mic and speaker on the meeting pre-join screen</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin switch for this test in the Teams admin center or the MicrosoftTeams PowerShell module at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting or MicrosoftTeams PowerShell parameter for the pre-join microphone and speaker test at the time of writing (December 2026). The meeting policy setting **Mode for IP audio** controls whether audio can be turned on in meetings and group calls; Microsoft does not describe whether it affects the pre-join test.

## Open questions

- Is the test clip processed only on the device, or sent to the Teams service, and is it kept anywhere after playback? Watch the Teams Learn documentation.
- Will a Teams admin center or PowerShell setting be added to hide **Test mic and speaker**? Watch Message center.
- Will the option reach the Teams web and mobile clients, which the roadmap item does not list?

<!-- rationale
risk: Low. The test is an option each user chooses on their own pre-join screen; the roadmap describes it as recording a short audio clip and playing it back to check device selection.
cost: Low. It is part of Teams meetings, which the Teams service description lists in every plan; Microsoft publishes no separate licence or charge for it. The only cost is updating helpdesk guidance.
impact: Low. Only people who select Test mic and speaker use it, and the roadmap describes it as an option on the pre-join screen rather than a change to how people join.
-->
