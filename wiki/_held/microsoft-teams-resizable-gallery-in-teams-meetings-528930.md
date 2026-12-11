---
title: "Microsoft Teams: resize the video gallery in meetings while content is shared (Worldwide and GCC)"
slug: "microsoft-teams-resizable-gallery-in-teams-meetings-528930"
roadmapId: 528930
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams meeting users on desktop and Mac can resize the video gallery to see more people while content is shared, in Worldwide and GCC. Microsoft Learn documents no admin setting for it; administrators only need to tell users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Included with Teams meetings: the Teams service description lists Meetings as available in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Nothing licence-specific to the resizable gallery is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","user-experience","screen-sharing","macos","gcc"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Resizable Gallery in Teams Meetings (528930)"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=528930"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Resizable Gallery in Teams Meetings (554925)"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554925"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-expand-presenter-visibility-in-manage-what-attendees-see-for-teams-events","screen-sharing","meeting-policy"]
controls:
  - governs: "Whether users can resize the meeting video gallery while content is shared"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no meeting policy setting or Set-CsTeamsMeetingPolicy parameter for gallery size at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-21T23:00:01"
changes:
  - date: "2026-12-11"
    note: "New briefing: launched resizable meeting gallery for desktop and Mac in Worldwide and GCC, with no documented admin setting."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 33 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected after the independent check: reworded the roadmap description attribution, the data and spending statement, the autonomy bullet and the roles line; added roadmap item 554925 to sources."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 40 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 39
  unconfirmed: 1
  contradicted: 0
  attempts: 2
  hash: "8824afa21159221a69422846fffb5818"
---

## What's changing

People in a Teams meeting can resize the video gallery so that they see more participants while someone is sharing content. The roadmap item describes the change as follows: "Resize the video gallery in Teams meetings to see more people when content is being shared". Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap lists the item as **Launched**, with a target of January CY2026, for the Desktop and Mac platforms, in the Worldwide (Standard Multi-Tenant) and GCC clouds, under the General Availability and Targeted Release phases.

Microsoft lists the same feature under a second roadmap item, 554925, which is also Launched but covers Worldwide only, with a target of April CY2026. This page covers item 528930, the entry that includes GCC.

## Why it matters

The roadmap describes a layout option for meeting participants and does not describe new data access. The roadmap presents resizing as something a user does in a meeting, and Microsoft Learn documents no admin setting for it at the time of writing (December 2026), so each user decides whether to use it.

The practical effect for a service owner is on guidance and support: training material, screenshots or help-desk scripts that describe where the gallery sits and how many people show while a screen is shared may now be out of date for users on desktop and Mac.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes resizing the video gallery that the meeting already shows, not access to any new content.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or identity for this feature.

**Autonomy & actions**
- No autonomous action is described: the roadmap describes resizing the video gallery during a meeting.

**Change & support**
- Users can now change the gallery size while content is shared, so expect questions from people whose meeting window no longer matches training screenshots. Microsoft Learn documents no admin setting to fix the gallery size at the time of writing (December 2026); see the controls table.

## Cost and licensing

Teams meetings are part of the Teams plans: the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Meetings** as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education, and says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU.

The resizable gallery is a view inside Teams meetings. No licence, add-on or price specific to it is published. The only cost the sources show is the time to update user guidance.

## Scope

- **Users:** people who join Teams meetings on the platforms the roadmap lists.
- **Platforms:** Desktop and Mac, as the roadmap lists them. The roadmap lists no web or mobile platform for this item.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap lists them. Roadmap item 554925 lists the same feature for Worldwide only.
- **Release phase:** General Availability and Targeted Release.
- **Roles:** Microsoft Learn documents no feature-specific admin setting or required admin role at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Check training material and help-desk scripts that show the meeting layout during screen sharing, and mark the gallery size as something users can now change on desktop and Mac.
- Track both roadmap items, 528930 (Worldwide and GCC) and 554925 (Worldwide), when you follow this feature, as Microsoft lists it under both.

### At rollout
- Tell meeting users on desktop and Mac that they can resize the video gallery while content is shared to see more people.
- Brief the service desk that a gallery of unexpected size during content sharing may be one the user resized, before treating it as a display fault.

### After rollout
- Watch Message center and the Teams meeting policy documentation for any admin setting that governs gallery size, which would add a row to the controls table.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can resize the meeting video gallery while content is shared</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no meeting policy setting or Set-CsTeamsMeetingPolicy parameter for gallery size at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

There is nothing to configure. The audio and video section of a Teams meeting policy lists Mode for IP audio, Mode for IP video, Video conferencing, Media rate (Kbps) and Participants can use video effects; none of them concerns gallery size. The Set-CsTeamsMeetingPolicy reference's one gallery-related parameter, -AllowAvatarsInGallery, governs avatars in the Gallery view, not its size.

## Open questions

- Does resizing the gallery change only the resizing user's own view, or what other participants see? Watch the roadmap item and Teams support articles.
- Does Teams remember a user's gallery size between meetings, or reset it each time content is shared?
- Is the resizable gallery available in meetings that apply a watermark to shared content or video?
- Will Microsoft add a meeting policy setting for gallery size? Watch Message center and the Set-CsTeamsMeetingPolicy reference.

<!-- rationale
risk: Low. The change is to the size of the video gallery in a meeting that is already showing people's video; the roadmap describes no new data, sharing or permission.
cost: Low. Meetings are part of the Teams plans listed in the Teams service description; the only cost the sources show is the time to tell users and update guidance.
impact: Low. Meeting users notice an option they can choose to use while content is shared; the roadmap does not describe a change to the default meeting layout.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls: opening sentence after table / absence: There is nothing to configure. | Found: Searched: Teams resizable gallery admin setting role Set-CsTeamsMeetingPolicy; "Teams" "gallery" "resize" "policy". Read meeting-policies-audio-and-video; searched settings-policies-reference and Set-CsTeamsMeetingPolicy. No source states there is no configuration. | Fix: Replace 'There is nothing to configure.' with 'Microsoft Learn documents no feature-specific admin setting for gallery size at the time of writing (December 2026).' The searches support a documentation gap, not an absolute statement that no configuration exists.
-->
