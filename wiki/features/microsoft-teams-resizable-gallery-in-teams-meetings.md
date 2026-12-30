---
title: "Microsoft Teams: resize the top video gallery in meetings while content is shared (Worldwide)"
slug: "microsoft-teams-resizable-gallery-in-teams-meetings"
roadmapId: 554925
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac users in the Worldwide cloud can resize the video gallery above shared content to see more people. Microsoft documents no admin setting for it; tell the help desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Included with the Teams licence: the Teams service description says Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU and lists Meetings across plans. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","user-experience","screen-sharing","macos"]
sources:
  - title: "Microsoft Teams: Resizable Gallery in Teams Meetings"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554925"
    kind: "roadmap"
  - title: "Microsoft Teams: Resizable Gallery in Teams Meetings (528930)"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=528930"
    kind: "roadmap"
  - title: "Use video in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/office/using-video-in-microsoft-teams-3647fc29-7b92-4c26-8c2d-8a596904cdae"
    kind: "docs"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["screen-sharing","meeting-policy"]
controls:
  - governs: "Whether users can resize the top video gallery during content sharing"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin or policy setting for this feature at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-11"
    note: "New briefing for roadmap item 554925 (Worldwide), launched with a target of April CY2026."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 37 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: removed an inaccurate sentence describing the Teams audio and video meeting policy settings, and two checklist steps about the separate Gallery size option; added roadmap item 528930 as a source."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 38
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fb50d3bcf332d23e9595d6aa1afa8c77"
---

## What's changing

Meeting participants can resize the video gallery shown along the top of a Teams meeting while someone is sharing content, so that more people's video fits on screen. The roadmap item states: "Resize the top video gallery in Teams meetings to see more people when content is being shared."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap presents it as something each participant does, and Microsoft Learn documents no admin setting for it at the time of writing (December 2026). Microsoft's support article [Use video in Microsoft Teams](https://support.microsoft.com/en-us/office/using-video-in-microsoft-teams-3647fc29-7b92-4c26-8c2d-8a596904cdae) documents the existing **Gallery size** choice (4, 9, 16 or 49 people at a time in Teams for desktop) but does not yet describe resizing the top gallery during content sharing.

The roadmap item (554925) is **Launched**, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud, on Desktop and Mac, through Targeted Release and General Availability. Microsoft lists the same feature under a second roadmap item, 528930, which covers Worldwide and GCC with a target of January CY2026.

## Why it matters

For a service owner this is a user-facing layout change with no governance surface. It touches nothing an administrator configures: no policy, no licence and no data path that Microsoft has described. What it changes is what users can do with the meeting window, which tends to show up as "how do I see more people while someone presents?" questions to the help desk.

If nobody acts, the option is there for participants on Teams desktop and Mac to use or ignore. The useful step is to make sure support staff know it exists and that it is a user choice, not something IT can set for them.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes a layout adjustment to video already shown in the meeting, not new access to content or recordings.

**Security & identity**
- No change described: the feature introduces no new sign-in, permission or external connection in the roadmap's description.

**Autonomy & actions**
- No change: participants resize the gallery themselves; nothing acts on their behalf.

**Change & support**
- Users may ask how to resize the gallery; Microsoft's support article does not yet describe the control, so the help desk has no Microsoft page to point to at the time of writing (December 2026).
- Organisations that want a standard meeting layout have no setting for it: the Teams meeting policy reference documents no gallery-layout parameter (see the controls table).

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) states that Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Meetings among the major Teams features available across plans. The resizable gallery is a view inside Teams meetings, so it comes with that licence; Microsoft publishes no separate licence, add-on or meter for this feature.

**Indirect cost.** A short note to help desk staff and, if your organisation keeps one, an update to internal Teams meeting guidance.

## Scope

- **Users:** meeting participants using Teams on Desktop and Mac, as the roadmap record lists the platforms. Web and mobile are not listed on this item.
- **Cloud:** Worldwide (Standard Multi-Tenant) on this item; roadmap item 528930 lists the same feature for Worldwide and GCC.
- **Rollout:** Targeted Release and General Availability; status Launched, target April CY2026.
- **Roles:** none; Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026).
- **Prerequisites:** content being shared in the meeting, per the roadmap description.

## Governance guidance

### Before rollout
- Brief help desk staff that Teams desktop and Mac users can resize the video gallery above shared content, and that it is a user choice with no admin setting.

### At rollout
- Test in a meeting with shared content on a Teams desktop client and a Mac client to see how the resize works before answering user questions.

### After rollout
- Watch Message center and the Use video in Microsoft Teams support article for Microsoft's own description of the resizable gallery.
- Recheck the Set-CsTeamsMeetingPolicy reference for a gallery-layout parameter if your organisation needs to standardise meeting layouts.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can resize the top video gallery during content sharing</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin or policy setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The resizable gallery is presented by the roadmap as a participant's own choice. The one Gallery parameter in the Set-CsTeamsMeetingPolicy reference, AllowAvatarsInGallery, governs whether users can appear as avatars in Gallery view.

## Open questions

- Does resizing the top gallery change only the participant's own view, or what others see? Watch the Use video in Microsoft Teams support article.
- Is the chosen gallery size remembered between meetings or reset each time content sharing starts?
- Will Microsoft add a meeting policy or organiser option to fix the layout, for example for board meetings or training? Watch Message center and the Set-CsTeamsMeetingPolicy reference.
- Will the feature reach Teams for web or mobile, which this item does not list?

<!-- rationale
risk: Low. It changes how participants arrange video tiles on their screen while content is shared; the roadmap describes no new data, sharing or recording behaviour.
cost: None. It is part of Teams meetings, which the Teams service description lists among the features available across Teams plans; Microsoft publishes no separate licence or meter for it.
impact: Low. Meeting participants on Teams desktop and Mac notice a new way to resize the gallery during shared content; admins have no setting to change.
-->
