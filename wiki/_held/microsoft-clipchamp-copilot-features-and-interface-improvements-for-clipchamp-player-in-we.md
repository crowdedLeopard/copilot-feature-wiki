---
title: "Microsoft Clipchamp: Copilot enhancements and interface changes in the Clipchamp Player on the web"
slug: "microsoft-clipchamp-copilot-features-and-interface-improvements-for-clipchamp-player-in-we"
roadmapId: 580874
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "Microsoft plans to update Copilot in the Clipchamp video player on the web so people can ask questions about a video without leaving it. Licensing and the default are not published; tell users and check transcription policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The Microsoft Clipchamp service description lists the plans that include Clipchamp Standard but lists no Copilot feature, and the Copilot application card describes Copilot in the player without naming a licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["clipchamp","m365-copilot","transcripts","meeting-transcripts","meeting-policy"]
sources:
  - title: "Microsoft Clipchamp: Copilot features and interface improvements for Clipchamp Player in web app"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580874"
    kind: "roadmap"
  - title: "Application card: Microsoft Copilot (for organizations)"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-application-card"
    kind: "learn"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-copilot-video-creation-updates","m365-copilot-create-videos-in-the-clipchamp-start-page","meeting-transcripts","meeting-policy"]
controls:
  - governs: "Tenant-wide switch for Copilot in the Clipchamp player"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or API for this at the time of writing (December 2026)."
  - governs: "Whether users' Teams meeting recordings get a transcript"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Existing control. Governs Teams transcripts, which Copilot in the player works from; it does not switch Copilot itself. On by default for new policies."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing on planned Copilot enhancements in the Clipchamp Player on the web, targeted for December CY2026."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the data-access statement to Microsoft's published rule that Copilot only reaches data the user can already access, and reworded the tenant-switch gap as undocumented rather than impossible."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "5eb42e2f12e573a45465c71d08fe91ec"
---

## What's changing

Microsoft plans to change how Copilot works inside the Clipchamp Player, the video player Microsoft 365 uses for video files stored in SharePoint, OneDrive and Teams, so that people can get answers from a video without leaving it. The roadmap item states that users will be able to "ask questions, understand key information, and interact with video content through a familiar Microsoft 365 Copilot experience, all without leaving the player", and describes the change as Copilot features and interface improvements.

Copilot in the player already exists. Microsoft's application card for Microsoft Copilot (for organizations) says Copilot in the Clipchamp video player "helps get information from any video with a transcript" and can summarise a video, answer specific questions, jump to topics and identify calls to action. Microsoft Learn does not yet describe the new enhancements, so what follows about them is the roadmap's description. Microsoft has not stated whether they reach users automatically or need an administrator to act.

The roadmap item is **In development**, targeted for **December CY2026**, with a General Availability release phase, on the web, for the Worldwide (Standard Multi-Tenant) cloud. No Message center post for this item has been supplied.

## Why it matters

This is a change to what users see, not to what Copilot can reach as far as Microsoft has described it: the roadmap promises a closer match to the Microsoft 365 Copilot experience inside the player. Expect questions from people who use Copilot on meeting recordings and training videos, and expect the layout they know to change once the update reaches them.

The practical lever for administrators today is the transcript. Microsoft describes Copilot in the player as working on videos with a transcript, and in Teams a recording made with transcription turned off has no transcript stored next to it. Microsoft has not stated what happens on arrival, so plan communication rather than configuration, and confirm the licence position before promising the feature to anyone.

## Risk assessment

**Data exposure**
- Copilot in the player works from a video's transcript (application card). Teams transcripts are stored with meeting recordings in OneDrive and SharePoint. Microsoft states that Copilot only accesses data the individual user already has access to, based on existing Microsoft 365 role-based access controls; the roadmap describes no new data source.

**Security & identity**
- No change described. Microsoft has not said whether the enhanced experience uses any identity or permission other than the viewer's own access to the video file.

**Autonomy & actions**
- No change described: the roadmap describes asking questions and understanding content, not Copilot taking actions on the video or elsewhere.

**Change & support**
- The interface in the player changes for people who already use Copilot there. Microsoft Learn documents no admin setting specific to Copilot in the Clipchamp player at the time of writing (December 2026), and Microsoft has not documented a tenant switch for staging this change; brief the service desk before the December CY2026 target.

## Cost and licensing

**Licence.** Not yet published. The [Microsoft Clipchamp service description](https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description) says Clipchamp Standard is included with Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard, but its feature table lists no Copilot feature. The [Copilot application card](https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-application-card) describes Copilot in the Clipchamp video player without naming a licence.

**Meter.** No meter or Copilot Credits charge is documented for Copilot in the Clipchamp player at the time of writing.

**Indirect costs.** Admin and service-desk time to explain the changed interface.

## Scope

- **Users:** people who watch videos in the Clipchamp Player on the web; which licence they need for Copilot there is not yet published.
- **Content:** the existing feature works on videos with a transcript. Clipchamp can generate transcripts automatically for the language spoken in a video, and the player plays Teams meeting recordings.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists.
- **Platforms:** Web.
- **Rollout:** In development, targeted for December CY2026, General Availability.

## Governance guidance

### Before rollout
- Check the **Transcription** setting in Teams meeting policies (Teams admin center > Meetings > Meeting policies) so you know which meeting recordings will carry a transcript for Copilot in the player to use.
- Confirm with your Microsoft account team which licence covers Copilot in the Clipchamp player before promising the enhanced experience to any group.
- Prepare a short service-desk note describing the changed Copilot interface in the player and where users find it.

### At rollout
- Open a transcribed Teams meeting recording in the Clipchamp Player on the web with a test account and record what the Copilot pane shows.
- Watch Message center for a post on this roadmap item that states the rollout window and default.

### After rollout
- Review service-desk tickets about Copilot in the player during the first weeks and update the user note.
- Recheck the configure-Copilot settings page in the Microsoft 365 admin center for a setting specific to Clipchamp, and add it to your runbook if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot in the Clipchamp player</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or API for this at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users' Teams meeting recordings get a transcript</strong><br><small>User</small><br><small class="controls__note">Existing control. Governs Teams transcripts, which Copilot in the player works from; it does not switch Copilot itself. On by default for new policies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or API that turns Copilot in the Clipchamp player on or off at the time of writing (December 2026): the Copilot settings page in the Microsoft 365 admin center lists none for Clipchamp, and the Microsoft Graph Copilot admin settings resource exposes only the Teams meetings limited-mode setting.

The Teams meeting policy **Transcription** setting governs whether meeting recordings get a transcript, not Copilot itself. Transcription is both a per-organiser and per-user setting, and the page says the setting is On by default for new policies. Changing it affects every Teams meeting transcript for the users the policy covers, so treat it as a meeting decision, not a Copilot switch.

## Open questions

- Which licence covers Copilot in the Clipchamp Player: a Microsoft 365 Copilot licence, Copilot Chat, or Clipchamp itself? Watch the Copilot application card and the Clipchamp service description.
- Will the enhancements reach existing users automatically in December CY2026, or will an administrator need to act? Watch Message center for a post on roadmap item 580874.
- Will administrators get a setting to turn Copilot in the player off for some or all users? Watch the Copilot settings page in the Microsoft 365 admin center.
- Does the enhanced experience still answer only from a video's transcript, or does it draw on other Microsoft 365 content? Watch the Clipchamp documentation on Microsoft Learn.
- Are Copilot interactions in the player recorded in the unified audit log? Watch Microsoft Purview Audit documentation.

<!-- rationale
risk: Low. The roadmap describes changes to an existing Copilot experience in the player, which Microsoft documents as working on videos that have a transcript; no new data source or action is described.
cost: Low. The only known cost is admin and support time; the licence that covers Copilot in the Clipchamp player is not yet published on Microsoft Learn.
impact: Medium. People who already use Copilot when watching videos in the Clipchamp player on the web will see a changed interface; other users are not described as affected.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing; summary; Cost and licensing; Scope; Open questions; rationale: cost / licensing: The licence covering Copilot in the Clipchamp player is not yet published, so the licensing model is unknown. | Found: To use Copilot in Clipchamp through the player page, you need to have a Microsoft 365 Copilot license and the Microsoft 365 Copilot for SharePoint service plan. | Fix: Set licensing.model to 'add-on'. Replace the repeated claim that player licensing is unpublished with: 'Copilot in the Clipchamp player requires a Microsoft 365 Copilot licence and the Microsoft 365 Copilot for SharePoint service plan. Requirements specific to the planned enhancements are not yet published.' Cite https://support.microsoft.com/clipchamp/stream-pages/ask-questions-get-summaries-of-any-video-with-microsoft-copilot-in-the-clipchamp-player and the Microsoft Copilot service description at https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot, which identifies Microsoft 365 Copilot as an add-on plan. Apply the same distinction in the summary, licensing notes, Scope, the licensing open question and cost rationale; do not infer a new charge for existing licensed users from this interface update. | Source: https://support.microsoft.com/clipchamp/stream-pages/ask-questions-get-summaries-of-any-video-with-microsoft-copilot-in-the-clipchamp-player
-->
