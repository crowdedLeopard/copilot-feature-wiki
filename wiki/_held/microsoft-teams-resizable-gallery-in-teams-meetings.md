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
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 33
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "24828c6ed888eb36bc85792198e3ff63"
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
- Check internal Teams meeting guides that describe the **Gallery size** option and add a line on resizing the top gallery once you have tested it.

### At rollout
- Test in a meeting with shared content on a Teams desktop client and a Mac client to see how the resize works before answering user questions.
- Point users who want more people on screen to the existing **Gallery size** option in the support article as well.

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

The resizable gallery is presented by the roadmap as a participant's own choice. The meeting policy settings for audio and video (Mode for IP audio, Mode for IP video, Video conferencing, Media bit rate and Participants can use video effects) govern whether video and audio are used at all, not how the gallery is laid out. The one Gallery parameter in the Set-CsTeamsMeetingPolicy reference, AllowAvatarsInGallery, governs whether users can appear as avatars in Gallery view.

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

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: sentence listing existing audio/video policies / applicability: Video conferencing governs whether video is used at all in meetings. | Found: Currently, the Video conferencing setting doesn't turn off video for meetings and events. Your organizers should instead use the Allow camera for attendees setting in their Meeting Options to control video access in their meetings and events. | Fix: Remove the sentence beginning 'The meeting policy settings for audio and video' and ending 'not how the gallery is laid out.' It is unnecessary background and misstates several controls, including omitting Microsoft's current warning about Video conferencing. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video
- [contradicted, blocker] Governance controls: sentence listing existing audio/video policies / applicability: Media bit rate governs whether video and audio are used at all. | Found: This setting determines the media bit rate for audio, video, and video-based app-sharing transmissions in calls and meetings for the user. | Fix: Remove the sentence beginning 'The meeting policy settings for audio and video' and ending 'not how the gallery is laid out.' Media bit rate controls transmission bandwidth, not whether audio or video is enabled. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video
- [contradicted, blocker] Governance controls: sentence listing existing audio/video policies / applicability: Participants can use video effects governs whether video and audio are used at all. | Found: This is a per-user policy. This setting controls whether users can customize their video background in a meeting. | Fix: Remove the sentence beginning 'The meeting policy settings for audio and video' and ending 'not how the gallery is laid out.' Participants can use video effects controls video background customisation, not whether audio or video is enabled. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / record: Roadmap item 528930 lists the same resizable gallery capability. | Found: "id": 528930, "title": "Microsoft Teams: Resizable Gallery in Teams Meetings", "description": "Resize the video gallery in Teams meetings to see more people when content is being shared" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=528930 to sources for the statements about that second roadmap item.
- [supported, minor] What's changing; Governance guidance: Before rollout and At rollout / behaviour: The support article documents Gallery size choices of 4, 9, 16 or 49 people in Teams for desktop. | Found: In Teams for desktop, you can choose to view 4, 9, 16, or 49 people at a time, depending on how many people are in your meeting. In Teams for web, you can see 4 or 9 people at a time. Devices might show fewer participant videos based on hardware capabilities. | Fix: After the Gallery size choices, add: 'Devices may show fewer participant videos depending on hardware capabilities, bandwidth or device memory.' The cited support article gives these qualifications. | Source: https://support.microsoft.com/en-us/office/using-video-in-microsoft-teams-3647fc29-7b92-4c26-8c2d-8a596904cdae
- [contradicted, minor] Governance guidance: Before rollout and At rollout; controls / consistency: The checklist directs readers to review or use Gallery size, but that control has no row in the controls table. | Found: Check internal Teams meeting guides that describe the Gallery size option ... Point users ... to the existing Gallery size option ... The sole controls row is Whether users can resize the top video gallery during content sharing. | Fix: Remove the checklist bullet beginning 'Check internal Teams meeting guides' and the bullet beginning 'Point users who want more people on screen'. They concern an existing control not represented in the table; do not add a control row as part of this correction.
-->
