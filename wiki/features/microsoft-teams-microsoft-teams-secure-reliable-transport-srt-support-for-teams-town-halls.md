---
title: "Microsoft Teams: stream town halls from an external encoder with Secure Reliable Transport (SRT-In)"
slug: "microsoft-teams-microsoft-teams-secure-reliable-transport-srt-support-for-teams-town-halls"
roadmapId: 554931
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Town hall organisers can stream from an external encoder over SRT as well as RTMP, with a backup stream. Admins allow SRT per meeting policy; Microsoft's notice also says no policy change is needed."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The Teams events licensing page lists RTMP-In as an Advanced event feature (for example Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7) but does not list SRT-In. Which licence covers SRT-In is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","meeting-policy","powershell","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 554931"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554931"
    kind: "roadmap"
  - title: "MC1323270: (Updated) Microsoft Teams: Secure Reliable Transport (SRT) support for Teams meetings and events"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1323270"
    kind: "message-center"
  - title: "Manage SRT-In for Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-srt-in"
    kind: "learn"
  - title: "Manage RTMP-In for Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meetings-rtmp-in"
    kind: "learn"
  - title: "Use an encoder for streaming with Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-encoder-setup"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-town-hall-usage-reports-in-tac-will-have-all-the-relevant-usage-data-relat"]
controls:
  - governs: "Whether organisers with a meeting policy can use SRT-In to stream from an external encoder"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Allowed streaming media input > SRT"
      docs: "https://learn.microsoft.com/microsoftteams/meetings-events-srt-in"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowedStreamingMediaInput \"RTMP,SRT\""
      docs: "https://learn.microsoft.com/microsoftteams/meetings-events-srt-in"
    note: "Same setting as RTMP-In. \"SRT\" allows SRT only; an empty value turns SRT-In off. Applies to organisers assigned the policy."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-30T22:57:58"
changes:
  - date: "2026-12-06"
    note: "New briefing: SRT-In for town halls, the Allowed streaming media input meeting policy setting and its PowerShell parameter, and the conflicting default in MC1323270."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "4671596c3311451982ad00daf51264bd"
---

## What's changing

Teams town halls gain a second protocol for taking video in from an external hardware or software encoder: Secure Reliable Transport (SRT), alongside the existing Real-Time Messaging Protocol (RTMP). Microsoft Learn calls the capability SRT-In and documents it for meetings and events: 'SRT-In creates an SRT endpoint, which is provided with an SRT URL. The encoder uses the URL to connect to the SRT endpoint for the scheduled event.' The organiser turns SRT-In on in the event's **Meeting options**.

Microsoft's notice MC1323270 says events can be configured with a primary and a backup SRT stream with automatic failover, that existing RTMP workflows remain supported and unchanged, and that there is no impact to users attending events. The Learn page states the incoming feed must deliver H.264 (AVC) and H.265 (HEVC) video, constant or variable bitrate for 1080p, at least 29.97 or 30 frames per second, and square pixel aspect ratio.

The sources disagree on what happens on arrival. MC1323270 says 'The feature is available by default; no admin policy changes are required', and later in the same post that 'IT admins must explicitly allow the “SRT” setting in the AllowedStreamingMediaInput parameter within CsTeamsMeetingPolicy.' The Learn page says admins use meeting policies to turn on SRT-In, and the Teams settings reference lists the default of **Allow streaming media input** as blank. This briefing treats SRT-In as off until an admin selects it.

The roadmap item is **Rolling out**, targeted for June CY2026, for Teams desktop on Windows and Mac, in Worldwide and GCC. MC1323270 (updated 3 November 2026) gives Targeted Release from early June to mid-June 2026 and General Availability (Worldwide, GCC) from late June 2026, expected to complete by end of November 2026. The post sets no act-by date.

## Why it matters

For organisations that run large town halls from a production desk, SRT and its backup stream give a second route in if the primary encoder link drops. The admin work is small but real: one meeting policy setting, and outbound access to port 49891 and the domain *.rtmpingest.mcr.teams.cloud.microsoft from wherever the encoder sits.

If nobody acts, expect producers who read about SRT to find it missing from **Meeting options**, because the Learn page and the later part of MC1323270 both put it behind the **Allowed streaming media input** policy setting. Settle the contradiction in the notice by checking the setting on the policies your producers hold, rather than relying on 'available by default'.

## Risk assessment

**Data exposure**
- The encoder sends the town hall's video into Teams over the public internet to the SRT ingest endpoint; the same direction of flow as RTMP-In. Learn describes no new access to Microsoft 365 content.
- Learn describes RTMP-In as providing a URL and a stream key, and SRT-In as providing an SRT URL that the encoder uses to connect. Treat the SRT URL as a secret held by the production team, and confirm with Microsoft how the SRT endpoint authenticates the encoder.

**Security & identity**
- Firewall teams have a new outbound rule to approve: port 49891 to *.rtmpingest.mcr.teams.cloud.microsoft, per the Learn page. Scope the rule to the encoder's network segment rather than the whole client estate.

**Autonomy & actions**
- No change: SRT-In does nothing on its own; a person schedules the event, turns SRT-In on and starts the encoder.

**Change & support**
- The policy value is shared with RTMP-In. The Learn pages for both protocols give the same command, with an empty value, to turn each off, so clearing the setting to remove SRT will also remove RTMP for that policy unless RTMP is set again.
- Not every validated encoder supports SRT: Microsoft's encoder table marks some (for example Blackmagic Web Presenter HD, Telestream Wirecast) as RTMP only.

## Cost and licensing

**Licence.** The Teams events licensing page lists RTMP-In among the Advanced event features, which come with licences such as Office 365 E1, E3, E5, Microsoft 365 E3, E5, E7, Office 365 and Microsoft 365 A3 and A5 for Faculty, and Teams Premium Legacy. SRT-In does not appear in either feature table on that page, so which licence covers SRT-In is not yet published.

**Meter.** None is documented for SRT-In.

**Indirect costs.** Admin time to change a meeting policy and a firewall rule; for teams whose encoder lacks SRT, a new or updated encoder (see the validated list on [Use an encoder for streaming with Microsoft Teams](https://learn.microsoft.com/microsoftteams/teams-encoder-setup)).

## Scope

- **Who:** meeting and event organisers whose Teams meeting policy has SRT selected under **Allowed streaming media input**. Learn's encoder page says users must have a meeting policy with RTMP-In or SRT-In enabled.
- **Where:** town halls per the roadmap; Learn's SRT-In page applies to meetings and events. MC1323270 also names live events, which Learn records as retired on 30 June 2026.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Teams desktop for Windows and Mac.
- **Prerequisites:** an encoder that outputs SRT with the feed format Learn specifies; network access to port 49891 and *.rtmpingest.mcr.teams.cloud.microsoft.

## Governance guidance

### Before rollout
- Identify which meeting policies your town hall producers hold, and decide whether SRT-In is allowed on them or on a dedicated producer policy.
- Ask network and firewall owners to allow outbound port 49891 to *.rtmpingest.mcr.teams.cloud.microsoft from the encoder's network.
- Check the production team's encoder against the SRT column of Microsoft's validated encoder list.

### At rollout
- Select **SRT** under **Allowed streaming media input** in the chosen meeting policy, keeping **RTMP** selected where existing RTMP workflows rely on it.
- Tell producers that SRT-In is turned on in the event's **Meeting options**, that MC1323270 describes a backup stream with automatic failover, and update internal production run-books.

### After rollout
- Run Get-CsTeamsMeetingPolicy -Identity <policy name>|fl AllowedStreamingMediaInput to confirm each policy holds the intended value.
- Rehearse a failover from the primary to the backup SRT stream before the first high-visibility town hall.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers with a meeting policy can use SRT-In to stream from an external encoder</strong><br><small>User</small><br><small class="controls__note">Same setting as RTMP-In. &quot;SRT&quot; allows SRT only; an empty value turns SRT-In off. Applies to organisers assigned the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Allowed streaming media input › SRT <a href="https://learn.microsoft.com/microsoftteams/meetings-events-srt-in" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowedStreamingMediaInput &quot;RTMP,SRT&quot;</code> <a href="https://learn.microsoft.com/microsoftteams/meetings-events-srt-in" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

SRT-In and RTMP-In share one setting: **Allowed streaming media input** in the Teams admin center, and the -AllowedStreamingMediaInput parameter in PowerShell, for which the Learn pages give the values "RTMP", "SRT" and "RTMP,SRT". Setting it to "SRT" alone leaves RTMP out of that policy; Learn gives an empty value ("") to turn either protocol off. The setting applies to organisers who hold the meeting policy.

## Open questions

- Is SRT-In available by default, as the first part of MC1323270 says, or only once an admin selects **SRT** in a meeting policy, as Learn and the later part of the post say? Watch MC1323270 and the SRT-In Learn page.
- Which licence covers SRT-In for town hall organisers, and is it an Advanced event feature like RTMP-In? Watch the Teams events licensing page.
- How does the SRT endpoint authenticate an encoder, and can an organiser rotate the SRT URL if it leaks?
- Will the backup stream with automatic failover appear in Learn with its own setting or limits?

<!-- rationale
risk: Low. SRT-In is a new way for event producers to send video into Teams; Learn and MC1323270 say an admin turns it on in a meeting policy, and attendees are unaffected.
cost: Low. The only cost the sources show is admin time, firewall changes and possibly an SRT-capable encoder. Licensing for SRT-In is not yet published; RTMP-In is an Advanced event feature.
impact: Low. Only organisers and production teams who run town halls from an external encoder notice; MC1323270 says there is no impact to users attending events.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: SRT-In does nothing on its own. | Found: Searched: "SRT-In" "automatically" "content"; site:learn.microsoft.com/microsoftteams "SRT-In" automatically access content authentication rotate. Read meetings-events-srt-in, teams-encoder-setup and use-srt-teams; setup instructions do not establish this unrestricted absence. | Fix: Replace 'No change: SRT-In does nothing on its own' with 'The organiser must turn SRT-In on in Meeting options', as documented at https://learn.microsoft.com/microsoftteams/teams-encoder-setup.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: Licensing is marked unknown because an SRT-In-specific entitlement has not been published. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Set licensing.model to 'included'. Replace the unqualified licensing gap in licensing.notes, Cost and licensing and the cost rationale with 'Organisers must have a Teams licence to use Teams; Microsoft has not published an SRT-In-specific entitlement.' Add https://learn.microsoft.com/microsoftteams/user-access to sources. | Source: https://learn.microsoft.com/microsoftteams/user-access
- [supported, minor] controls[0].note; Governance controls / command: Setting AllowedStreamingMediaInput to SRT alone permits SRT-In rather than RTMP-In. | Found: SRT - this setting will allow the user access to SRT-In streaming encoders during a Teams meeting, webinar or town hall. RTMP, SRT - this setting will allow the user access to RTMP-In or SRT-In streaming encoders during a Teams meeting, webinar or town hall. | Fix: Add https://learn.microsoft.com/powershell/module/teams/set-csteamsmeetingpolicy to sources for the parameter's complete allowed-value definitions. | Source: https://learn.microsoft.com/en-us/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: A person schedules the event. | Found: To schedule an event with SRT-In: 1. Select **Calendar** in Teams. 2. Select **New** or select an event type in the dropdown menu. 3. Enter your event details. | Fix: Add https://support.microsoft.com/teams/meetings/use-srt-teams to sources for the organiser scheduling workflow. | Source: https://support.microsoft.com/teams/meetings/use-srt-teams
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: A person starts streaming from the encoder. | Found: After you join the meeting, start streaming from your encoder using the ingest URL to display the stream to attendees. | Fix: Add https://support.microsoft.com/teams/meetings/use-srt-teams to sources for the encoder-start workflow. | Source: https://support.microsoft.com/teams/meetings/use-srt-teams
-->
