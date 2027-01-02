---
title: "Microsoft Teams: detect third-party apps capturing meeting audio on participants' devices"
slug: "microsoft-teams-detect-third-party-applications-capturing-teams-meeting-audio"
roadmapId: 582982
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams plans an admin-enabled detection that tells meeting participants when another app on a desktop or Mac device is capturing meeting audio. Targeted for March CY2027; nothing to do yet beyond deciding where to use it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Except for joining Teams meetings anonymously, each user in the organisation needs a Teams licence to use Teams. Microsoft has not published a licence requirement specific to external recording detection."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["teams","meeting-policy","privacy","third-party-apps","threat-detection","powershell","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 582982"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582982"
    kind: "roadmap"
  - title: "Set-CsTeamsMeetingPolicy (MicrosoftTeams)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage Teams recording policies for meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
videos: []
related: ["microsoft-teams-third-party-synthetic-audio-and-video-detection-in-microsoft-teams","external-meeting-bots","recording-consent","teams-premium"]
controls:
  - governs: "Whether third-party applications capturing audio on the user's device during a meeting are detected"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -EnableExternalRecordingDetection $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Boolean, default False. When True, the user's client runs external recording detection and participants are notified when a third-party application is detected capturing audio."
confidence: "medium"
created: "2026-12-15"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-15"
    note: "New briefing: planned admin-enabled detection of third-party apps capturing Teams meeting audio, targeted for March CY2027."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 40 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected: EnableExternalRecordingDetection is now given as the detection switch, as the Set-CsTeamsMeetingPolicy reference describes it (default False, participants notified when True); meeting recording scope narrowed to meetings; licensing set to the Teams licence."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 44
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fc50d034a1c74065dcc147a61345620b"
---

## What's changing

Microsoft plans a Teams capability that detects third-party applications capturing Teams meeting audio on participants' devices. The roadmap item states that Teams admins can enable it, and that it helps meeting participants identify potential unauthorised audio capture, so that organisations can better protect sensitive meeting conversations.

The roadmap describes the planned capability; Microsoft Learn also documents its meeting-policy parameter, EnableExternalRecordingDetection, its False default, and participant notification when detection is enabled. The Set-CsTeamsMeetingPolicy reference describes EnableExternalRecordingDetection as controlling detection of third-party applications capturing audio on the user's device during a meeting; setting it to True runs detection on the user's client and notifies participants when an application is detected capturing audio. The reference gives screen recorders, audio recorders and AI note-takers as examples of third-party applications. Microsoft has not said how detection works on the device, what participants see, or whether anything happens beyond the notice.

The roadmap record gives the status as In development, with General Availability targeted for March CY2027, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) and GCC clouds. The date is a target, not a commitment.

## Why it matters

A participant's own device can run recording or transcription software that captures meeting audio outside the recordings that Teams makes itself. This feature is aimed at that gap: the roadmap describes detection that makes the capture visible to the people in the meeting, not a block on it.

Because the roadmap describes this as something admins enable, expect no change until an administrator turns it on. The decision for service owners is where to use it (for example, meeting policies for staff who run board, legal or HR meetings) and how to tell users what a detection means and what to do about it, before participants start seeing notices about colleagues' or guests' software.

## Risk assessment

**Data exposure**
- No new data access is described: the roadmap presents this as detection and awareness. Microsoft has not said what the detection reads on the device or whether detection events are recorded anywhere, so confirm both before enabling it for regulated users.

**Security & identity**
- Detection relies on the Teams desktop client on the participant's device (Desktop and Mac in the record). Participants joining on other platforms are outside the roadmap's listed platforms, so an absence of a notice does not mean an absence of capture.

**Autonomy & actions**
- The roadmap describes helping participants identify capture, not blocking it. Microsoft has not said whether an organiser can act on a detection, for example by removing the participant, so plan on detection as a prompt for people to respond.

**Change & support**
- Participants may see notices about software their colleagues use legitimately, such as accessibility or transcription tools. Expect help desk questions and prepare guidance before enabling it widely.

## Cost and licensing

Except for joining Teams meetings anonymously, each user in the organisation needs a Teams licence to use Teams ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). Microsoft has not published a licence requirement specific to external recording detection. The [Microsoft Teams Premium licensing](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) page compares advanced meeting protection features between Teams and Teams Premium and does not list this detection at the time of writing (December 2026); neighbouring protections on that table, such as preventing screen capture in meetings, are listed under Teams Premium.

No meter is described for the feature. Indirect costs are admin time to choose and assign the meeting policies that enable it, and communication and help desk time when participants start seeing detections.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Desktop and Mac, per the record.
- **Who configures it:** Teams admins, according to the roadmap description. The admin centre setting is not yet documented.
- **Who sees it:** meeting participants, according to the roadmap description. Microsoft has not said whether organisers, all participants or the person whose device is capturing are notified.
- **Release:** General Availability, targeted for March CY2027; status In development.
- **Licence:** each user needs a Teams licence to use Teams, except to join meetings anonymously; Microsoft has not published a licence requirement specific to external recording detection.

## Governance guidance

### Before rollout
- Identify the meeting policies that cover users who host sensitive meetings (board, legal, HR, mergers), as the first candidates for detection.
- Inventory the recording, transcription and accessibility tools your own staff are permitted to use, so that guidance can say which detections are expected.
- Draft participant guidance on what a detection notice means and whom to contact, ready to publish when the setting arrives.

### At rollout
- Enable detection in a pilot meeting policy first and assign it to a small group of organisers on desktop and Mac.
- Confirm with pilot users what participants see, who sees it, and whether the notice names the application.
- Publish the participant guidance to users in the policies where detection is turned on.

### After rollout
- Review help desk tickets about detection notices to find legitimate tools that need explanation in the guidance.
- Extend detection to further meeting policies once the pilot shows the notices are understood.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether third-party applications capturing audio on the user's device during a meeting are detected</strong><br><small>User</small><br><small class="controls__note">Boolean, default False. When True, the user's client runs external recording detection and participants are notified when a third-party application is detected capturing audio.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -EnableExternalRecordingDetection $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting for this detection at the time of writing (December 2026). EnableExternalRecordingDetection controls external recording detection in a meeting policy; setting it to True runs detection on the user's client and notifies participants when an application is detected capturing audio. The Meeting recording setting in meeting policies controls whether users can record Teams meetings; Microsoft does not describe it as covering other software on a participant's device.

## Open questions

- Which Teams admin center setting, if any, exposes this control? Watch the Teams meeting policy documentation.
- Which licence covers the detection: Teams, Teams Premium or another add-on? Watch the Teams Premium licensing page.
- Who sees a detection (the organiser, all participants or only the user whose device is capturing), and does it name the application?
- Are detections recorded in the audit log or in Teams admin center reports, so security teams can follow up?
- Can the organisation exempt approved tools, such as accessibility software, from detection?

<!-- rationale
risk: Low. The roadmap describes a detection that Teams admins enable, so today's behaviour continues until someone turns it on; it adds awareness of audio capture rather than new data access.
cost: Low. Each user needs a Teams licence to use Teams, and Microsoft has published no licence requirement specific to this detection; the only costs the sources show are admin time to decide the policy scope and to brief users on what a detection means.
impact: Medium. Once enabled, meeting participants on desktop and Mac in the policies where it is enabled are the people who see detections, and some will ask the help desk what to do.
-->
