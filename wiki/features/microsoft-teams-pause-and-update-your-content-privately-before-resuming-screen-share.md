---
title: "Microsoft Teams: pause a screen share, update content privately and resume"
slug: "microsoft-teams-pause-and-update-your-content-privately-before-resuming-screen-share"
roadmapId: 582049
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters in Teams meetings on desktop and Mac will be able to pause a screen share while attendees see the last frame, then resume. No admin setting is documented; tell presenters and the service desk before the January CY2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists screen sharing as available in Teams Business plans and Teams Enterprise plans. Microsoft has not published anything specific to pausing a share."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","screen-sharing","meeting-policy"]
sources:
  - title: "Microsoft Teams: Pause and update your content privately before resuming screen share"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582049"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Whether a user can share a desktop or window in meetings (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari","microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin","microsoft-teams-screen-and-window-sharing-on-mac-via-macos-native-experience"]
controls:
  - governs: "Whether presenters can pause and resume a screen share"
    scope: "other"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or parameter for pausing a share at the time of writing (December 2026)."
  - governs: "Whether a user can share a desktop or window in meetings (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode SingleApplication"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy; default Entire screen. Values: EntireScreen, SingleApplication, Disabled. Decides whether a user can share at all, not whether they can pause."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "New briefing: presenters can pause a screen share in Teams meetings on desktop and Mac, targeted for January CY2027."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 34 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "d3cd65727aa1c63ded120bded70dc62f"
---

## What's changing

Microsoft plans to let presenters pause a screen share during a Teams meeting, change what they are showing in private, and resume without stopping and restarting the share. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

According to the roadmap item, while a share is paused attendees see the last frame that was shared, so they can keep reading the paused content. The presenter resumes sharing from the sharing toolbar. The item presents pausing as something the presenter chooses during a meeting.

The roadmap item lists the change as In development, with a General Availability target of January CY2027, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Mac. No Message Center post about it has been supplied.

## Why it matters

The roadmap item frames this as a way to make changes "without attendees seeing every step" and without stopping and restarting the share. For presenters who switch files, find a tab or tidy a document mid-meeting, that keeps those steps off attendees' screens, which matters most for anyone who presents a desktop with mail, chat or other documents open.

The operational risk is confusion rather than exposure. Attendees looking at a frozen frame may assume the share or their connection has failed, and a presenter who forgets that a share is paused may talk over content attendees cannot see. Because Microsoft Learn documents no admin setting for pausing at the time of writing (December 2026), the work for administrators is communication: tell presenters how pausing behaves and give the service desk a line to answer "the presenter's screen has frozen" calls.

## Risk assessment

**Data exposure**
- Pausing reduces exposure: per the roadmap item, attendees see only the last frame while the presenter updates content privately. Whatever is on screen when the presenter resumes is shared, so the usual care before sharing still applies.
- Who may share a whole screen, a single application or nothing is still decided by the per-user **Screen sharing mode** meeting policy setting (controls table, row 2).

**Security & identity**
- No change described: the roadmap item mentions no new identity, permission or data store.

**Autonomy & actions**
- No change: pausing and resuming are actions the presenter takes from the sharing toolbar, per the roadmap item.

**Change & support**
- Attendees who see a still frame may report a frozen meeting to the service desk; the roadmap item does not say whether attendees are told that the share is paused.
- Presenters on Teams desktop and Mac get a new option; the roadmap item lists Desktop and Mac as its platforms, so confirm what presenters on other clients will see before writing guidance.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description#feature-availability) lists "Screen sharing PowerPoint Audio/Video Desktop" as available in Teams Business plans and Teams Enterprise plans. Pausing is a step within a screen share; Microsoft has not published anything about licensing specific to it.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Admin and change-management time to brief presenters and update service desk scripts.

## Scope

- **Users:** presenters in Teams meetings, per the roadmap item. Who can be a presenter is set separately by meeting organisers and by the **Who can present** meeting policy setting.
- **Platforms:** Desktop and Mac, as the roadmap item lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Release:** General Availability, targeted for January CY2027; status In development.
- **Prerequisite:** the presenter must be allowed to share a screen or window under the **Screen sharing mode** setting of their meeting policy.

## Governance guidance

### Before rollout
- Tell presenters, before January 2027, that a paused share leaves the last frame on attendees' screens and that they resume from the sharing toolbar.
- Add a service desk answer for attendees who report a frozen shared screen during a meeting.
- Check which meeting policies set **Screen sharing mode** to Entire screen, Single application or Not enabled, since that setting still decides who can share at all.

### At rollout
- Confirm on a Teams desktop client and a Mac client that the pause and resume options appear on the sharing toolbar when the feature reaches your tenant.
- Watch Message center for a post on this item that gives the rollout window or any admin setting.

### After rollout
- Review service desk tickets about frozen or stalled screen shares in meetings and adjust guidance to presenters.
- Recheck the content sharing meeting policy page for a setting that governs pausing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether presenters can pause and resume a screen share</strong><br><small class="controls__note">Microsoft Learn documents no setting or parameter for pausing a share at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share a desktop or window in meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user policy; default Entire screen. Values: EntireScreen, SingleApplication, Disabled. Decides whether a user can share at all, not whether they can pause.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode SingleApplication</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or PowerShell parameter for pausing a screen share at the time of writing (December 2026), so there is nothing to turn the option on or off on its own. The existing **Screen sharing mode** setting is a per-user meeting policy setting that controls whether a user can share a desktop and window in a Teams meeting; Microsoft does not describe it as governing pausing.

## Open questions

- Will attendees see an indicator that the share is paused, or only the still frame? Watch the roadmap item and Message center.
- Will there be a meeting policy setting or Set-CsTeamsMeetingPolicy parameter for pausing? Watch the [content sharing meeting policy page](https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing).
- Does [Detect sensitive content during screen sharing](https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience) (Teams Premium) check content while a share is paused, or only after it resumes?
- Will pausing reach Teams on the web, mobile or Teams Rooms, which the roadmap item does not list?
- How does a paused share appear in a meeting recording?

<!-- rationale
risk: Low. Pausing hides the presenter's edits from attendees, who keep seeing the last shared frame, and screen sharing itself stays governed by the existing Screen sharing mode meeting policy setting.
cost: Low. Screen sharing is listed in the Teams Business and Enterprise plans in the Teams service description; the only cost the sources show is the time to brief presenters and the service desk. No licence specific to pausing is published.
impact: Medium. Presenters on Teams desktop and Mac get a new choice on the sharing toolbar, and attendees in their meetings will see a still frame while a share is paused.
-->

<!-- verifier-findings (2026-12-04, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions; Governance guidance: At rollout; rationale: impact / behaviour: The pause action, as well as resume, is on the sharing toolbar. | Found: Searched: "Teams" "pause" "sharing toolbar"; "Teams" "pause" "screen sharing". Read roadmap, content-sharing, settings reference and presentation-experience pages. Only resume is placed on the toolbar by the roadmap; no source locates pause there. | Fix: Replace the Autonomy & actions bullet with 'No change: pausing and resuming are actions the presenter chooses; the roadmap places resuming on the sharing toolbar.' Replace the first At rollout bullet with 'Confirm on a Teams desktop client and a Mac client that presenters can pause a screen share and resume from the sharing toolbar when the feature reaches your tenant.' In the impact rationale, replace 'a new choice on the sharing toolbar' with 'a new choice to pause a screen share'.
-->
