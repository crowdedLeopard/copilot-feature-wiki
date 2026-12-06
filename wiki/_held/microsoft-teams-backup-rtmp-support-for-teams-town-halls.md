---
title: "Microsoft Teams: backup RTMP stream with automatic failover for town halls"
slug: "microsoft-teams-backup-rtmp-support-for-teams-town-halls"
roadmapId: 554932
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Town hall organisers who stream from an external encoder over RTMP can add a backup stream that Teams fails over to automatically. Microsoft says no admin configuration is required; RTMP-In stays governed by meeting policy."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Each user needs a Teams licence to use Teams. The Teams events licensing page lists RTMP-In as an Advanced event feature (for example Office 365 E1, E3, E5; Microsoft 365 E3, E5, E7; Teams Premium Legacy). A licence specific to the backup stream is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","meeting-policy","powershell","resilience","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 554932"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554932"
    kind: "roadmap"
  - title: "MC1261595: (Updated) Microsoft Teams town halls now support backup Real-Time Messaging Protocol (RTMP) streams"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1261595"
    kind: "message-center"
  - title: "Manage RTMP-In for Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meetings-rtmp-in"
    kind: "learn"
  - title: "Use an encoder for streaming with Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-encoder-setup"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Manage SRT-In for Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-srt-in"
    kind: "learn"
videos: []
related: ["microsoft-teams-microsoft-teams-secure-reliable-transport-srt-support-for-teams-town-halls","meeting-policy","microsoft-teams-town-hall-usage-reports-in-tac-will-have-all-the-relevant-usage-data-relat"]
controls:
  - governs: "Whether organisers with a meeting policy can use RTMP-In to produce meetings and events from an external encoder"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Allowed streaming media input > RTMP"
      docs: "https://learn.microsoft.com/microsoftteams/meetings-rtmp-in"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowedStreamingMediaInput \"RTMP\""
      docs: "https://learn.microsoft.com/microsoftteams/meetings-rtmp-in"
    note: "Governs RTMP-In; Microsoft has not stated that it governs the backup stream. An empty value turns RTMP-In off. Shared with SRT-In (\"RTMP,SRT\")."
  - governs: "Separate admin switch for the backup RTMP stream"
    scope: "user"
    ui: null
    api: null
    note: "MC1261595 says the feature is available by default and no admin configuration is required."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-04-22T23:30:25"
changes:
  - date: "2026-12-06"
    note: "New briefing: backup RTMP stream for town halls per MC1261595, the RTMP-In meeting policy setting and cmdlet, and the ingest endpoints to allow."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 50
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "79020107bcc823cf1fc0d3ccc701744e"
---

## What's changing

Teams town halls gain a backup Real-Time Messaging Protocol (RTMP) stream: an organiser who produces the event from an external encoder can send a second stream, and Teams switches to it if the main stream is interrupted. Microsoft's notice MC1261595 says organisers configure the backup stream during event setup in **Meeting options** under **Production tools**, that Teams fails over to it automatically with no manual intervention, and that there is no change to the attendee experience.

The backup stream extends RTMP-In, the existing way to produce a Teams meeting or event from a hardware or software encoder. Microsoft Learn documents RTMP-In as something admins turn on for organisers through meeting policies, after which organisers get the RTMP link and key in their **Meeting options**. Learn does not yet describe the backup stream itself, so what follows about its behaviour is MC1261595's description. MC1261595 says the feature is available by default and that no admin configuration is required.

The roadmap item is **Rolling out**, targeted for April CY2026, for Teams desktop on Windows and Mac, in Worldwide (Standard Multi-Tenant) and GCC, at General Availability and Targeted Release. MC1261595 (updated 22 September 2026) gives General Availability (Worldwide, GCC) as beginning late April 2026 and completing by end of October 2026 (previously mid-September), and names Teams for the web as well as the Windows and Mac desktop apps. The post sets no act-by date and says no action is required.

## Why it matters

For organisations that run high-visibility town halls from a production desk, a broadcast fed by one RTMP stream depends on that one link. A backup stream with automatic failover lowers that risk without changing what attendees do. The admin work is small: confirm that producers' meeting policies allow RTMP-In, and that the network the encoders sit on can reach the RTMP ingest endpoints Learn lists.

If nobody acts, expect organisers who already use RTMP-In to find the backup option in their event setup, since MC1261595 says it is available by default with no admin configuration. Organisers whose meeting policy does not allow RTMP-In are a separate case: Learn says users need a meeting policy with RTMP-In or SRT-In enabled to stream from an encoder, and Microsoft has not said whether the backup stream follows the same setting.

## Risk assessment

**Data exposure**
- No new access to Microsoft 365 content is described: the encoder pushes the event's audio and video into Teams, the same direction of flow as RTMP-In today.
- RTMP-In gives organisers a link and key through **Meeting options**. Microsoft has not described what credentials the backup stream uses; treat any backup link and key as secrets held by the production team.

**Security & identity**
- Firewall owners may need outbound rules for the RTMP ingest endpoints. Learn's RTMP-In page lists *.rtmpingest.mcr.teams.microsoft.com on ports 1935/1936 for a "Single RTMP Stream" and *.rtmpingest.mcr.teams.cloud.microsoft on ports 50118/50119 for an "Additional RTMP Stream", and says both will move to the latter domain and ports by the end of 2026. Scope the rules to the encoders' network.

**Autonomy & actions**
- MC1261595 says Teams fails over to the backup stream automatically, with no manual intervention. The organiser configures the backup stream during event setup.

**Change & support**
- Production teams need an encoder set-up that can push two RTMP streams; Microsoft's validated encoder list does not say which encoders support a backup stream, so confirm with the encoder vendor.
- Add the backup stream to producers' event run-books and rehearsals, so a failover during a live town hall is expected rather than escalated to the support desk.

## Cost and licensing

**Licence.** Learn's [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access) page says each user must have a Teams licence before they can use Teams, except for joining meetings anonymously. The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) lists RTMP-In among the Advanced event features, which come with licences such as Office 365 E1, E3, E5, Microsoft 365 E3, E5, E7, Office 365 and Microsoft 365 A3 and A5 for Faculty, and Teams Premium Legacy. The backup stream does not appear separately on that page, so a licence specific to it is not yet published.

**Meter.** Microsoft documents no meter for RTMP-In or the backup stream at the time of writing (December 2026).

**Indirect costs.** Admin time for meeting policy and firewall changes. Depending on how the production team sends the backup stream, it may also need a second encoder or more upload bandwidth.

## Scope

- **Who:** organisers and producers hosting town halls with RTMP-based production workflows, per MC1261595. Learn says users must have a Teams meeting policy with RTMP-In or SRT-In enabled to stream from an encoder.
- **Where:** Teams town halls, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Teams desktop on Windows and Mac per the roadmap record; MC1261595 also names Teams for the web.
- **Rollout:** General Availability from late April 2026, completing by end of October 2026, per MC1261595.
- **Prerequisites:** RTMP-In allowed in the organiser's meeting policy; network access to the RTMP ingest domains and ports on Learn's RTMP-In page.

## Governance guidance

### Before rollout
- Identify the meeting policies your town hall producers hold and run Get-CsTeamsMeetingPolicy -Identity <policy name>|fl AllowedStreamingMediaInput to confirm RTMP is allowed.
- Ask network owners to allow outbound traffic from the encoders' network to *.rtmpingest.mcr.teams.cloud.microsoft on ports 50118/50119, and to *.rtmpingest.mcr.teams.microsoft.com on 1935/1936 until the move Learn describes for the end of 2026.
- Confirm with the production team and encoder vendor that their set-up can push a second RTMP stream.

### At rollout
- Tell producers that the backup stream is set up in **Meeting options** under **Production tools**, as MC1261595 describes, and update event run-books.
- Keep **RTMP** selected under **Allowed streaming media input** on producer policies; clearing it turns RTMP-In off for that policy.

### After rollout
- Rehearse a failover in a test town hall by stopping the primary encoder before the first high-visibility event.
- Re-check AllowedStreamingMediaInput on producer policies after any meeting policy change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers with a meeting policy can use RTMP-In to produce meetings and events from an external encoder</strong><br><small>User</small><br><small class="controls__note">Governs RTMP-In; Microsoft has not stated that it governs the backup stream. An empty value turns RTMP-In off. Shared with SRT-In (&quot;RTMP,SRT&quot;).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Allowed streaming media input › RTMP <a href="https://learn.microsoft.com/microsoftteams/meetings-rtmp-in" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowedStreamingMediaInput &quot;RTMP&quot;</code> <a href="https://learn.microsoft.com/microsoftteams/meetings-rtmp-in" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate admin switch for the backup RTMP stream</strong><br><small>User</small><br><small class="controls__note">MC1261595 says the feature is available by default and no admin configuration is required.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting specific to the backup stream at the time of writing (December 2026), and MC1261595 says no admin configuration is required. The documented admin control is the RTMP-In meeting policy setting, which applies to organisers assigned the policy; the cmdlet reference says -AllowedStreamingMediaInput enables RTMP-In or SRT-In in Teams meetings, webinars and town halls. Microsoft has not stated that it also governs the backup stream. The same setting holds SRT-In (see [SRT-In for town halls](/features/microsoft-teams-microsoft-teams-secure-reliable-transport-srt-support-for-teams-town-halls/)), so set "RTMP,SRT" where producers use both.

## Open questions

- Does the backup stream follow the RTMP-In meeting policy setting, or can an organiser without RTMP-In use it? Watch MC1261595 and Learn's RTMP-In page.
- Which ingest endpoint and port does the backup stream use: the "Additional RTMP Stream" entry on Learn's RTMP-In page, or another?
- Does the backup stream have its own link and key, and can an organiser reset them if they leak?
- Is the backup stream an Advanced event feature like RTMP-In? Watch the Teams events licensing overview.
- Will Teams event insights or usage reports show when a failover occurred during an event?

<!-- rationale
risk: Low. The backup stream adds resilience to an existing RTMP-In workflow; Microsoft's notice says attendees see no change, and RTMP-In itself is still allowed per meeting policy.
cost: Low. RTMP-In is listed as an Advanced event feature of licences such as Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7; the visible cost is admin and firewall time. A licence specific to the backup stream is not yet published.
impact: Low. Organisers and producers who run town halls from an external RTMP encoder notice it; MC1261595 says there is no change to the attendee experience.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Governance controls; Open questions: first question / absence: Microsoft has not said whether RTMP-In policy restrictions cover the backup stream or whether users without RTMP-In can use it. | Found: "" - this setting will not allow the user access to any streaming encoders. RTMP - this setting will allow the user access to RTMP-In streaming encoders during a Teams meeting, webinar or town hall. | Fix: Replace the prose caveats with 'RTMP-In access is controlled by AllowedStreamingMediaInput; an empty value prevents access to streaming encoders. Microsoft Support describes the backup as an additional RTMP-In source.' Remove the first open question and cite https://support.microsoft.com/office/use-rtmp-in-in-microsoft-teams-789d6090-8511-4e2e-add6-52a9f551be7f alongside the cited policy reference. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [contradicted, blocker] Open questions: ingest endpoint / absence: It remains unknown whether the backup uses the documented Additional RTMP Stream ingest endpoint. | Found: Teams RTMP-In can support an additional RTMP source that will automatically failover if the first RTMP stream drops from the meeting or event. | Fix: Remove the endpoint open question. Microsoft Support identifies the failover stream as the additional RTMP source, and https://learn.microsoft.com/microsoftteams/meetings-rtmp-in supplies its endpoint. If replacing the question with prose, use: 'The additional RTMP stream uses *.rtmpingest.mcr.teams.cloud.microsoft on ports 50118/50119 (RTMP/RTMPS).' Cite both pages. | Source: https://support.microsoft.com/office/use-rtmp-in-in-microsoft-teams-789d6090-8511-4e2e-add6-52a9f551be7f
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Autonomy & actions; summary / record: MC1261595 says Teams automatically fails over to the backup if the primary stream fails, without manual intervention. | Found: If the primary RTMP stream fails, Teams will automatically fail over to the backup stream with no manual intervention. | Fix: Keep the notice attribution, then add: 'Microsoft Support clarifies that failover occurs only when the primary RTMP-In source completely drops from the meeting or event, not when streaming quality deteriorates.' Cite https://support.microsoft.com/office/use-rtmp-in-in-microsoft-teams-789d6090-8511-4e2e-add6-52a9f551be7f.
- [supported, minor] controls[0].note / applicability: The correctly documented RTMP-In policy row caveats its applicability to backup streaming. | Found: "" - this setting will not allow the user access to any streaming encoders. | Fix: Replace 'Microsoft has not stated that it governs the backup stream' in the row note with 'An empty value prevents access to streaming encoders, including RTMP-In sources.' Microsoft Support identifies the backup as an additional RTMP-In source: https://support.microsoft.com/office/use-rtmp-in-in-microsoft-teams-789d6090-8511-4e2e-add6-52a9f551be7f. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist tells producers to configure backup streaming in Production tools, but the controls table has no organiser-side row. | Found: Tell producers that the backup stream is set up in Meeting options under Production tools ... [Table rows: RTMP-In meeting policy; Separate admin switch for the backup RTMP stream.] | Fix: The At rollout step concerning organiser configuration of backup streaming has no controls-table row. Remove that configuration instruction from the checklist, retaining 'Update event run-books'; do not add a new control row as part of this correction.
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: The checklist asks network owners to set outbound firewall rules, but the controls table has no firewall-control row. | Found: Ask network owners to allow outbound traffic from the encoders' network ... [Table rows: RTMP-In meeting policy; Separate admin switch for the backup RTMP stream.] | Fix: The Before rollout firewall-setting step has no controls-table row. Remove that checklist bullet; retain the documented ingest endpoint facts in Risk assessment. Do not add an unverified firewall-control row.
-->
