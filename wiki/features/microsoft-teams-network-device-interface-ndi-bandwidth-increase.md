---
title: "Microsoft Teams: more bandwidth for NDI feeds in meetings, webinars and town halls"
slug: "microsoft-teams-network-device-interface-ndi-bandwidth-increase"
roadmapId: 529854
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams raises bandwidth automatically when a Network Device Interface (NDI) feed is subscribed in a meeting or event, up to eight 1080p streams. Only users allowed broadcast production are affected; check producers' network capacity."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The NDI admin page names no licence for broadcast production, and no licence or price specific to the bandwidth increase is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","ndi","meeting-policy","network-quality","teams-events","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 529854"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529854"
    kind: "roadmap"
  - title: "Allow broadcast production in Teams meetings with NDI and SDI hardware"
    url: "https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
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
related: ["microsoft-teams-streaming-switchboard-for-network-device-interface-ndi-sources","meeting-policy","microsoft-teams-network-strength-icon-to-understand-strength-of-your-network","events-policy"]
controls:
  - governs: "Who can use NDI and SDI broadcast production in meetings, and so receive the increased NDI bandwidth"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Broadcast production with NDI and SDI hardware"
      docs: "https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowNDIStreaming $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Off by default. Microsoft advises not turning it on in the global policy. Users must also turn on Production capabilities in their client."
  - governs: "Media bit rate for each user's audio, video and app sharing in calls and meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Media bit rate (Kbps)"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -MediaBitRateKb <UInt32>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Existing bandwidth setting; Microsoft Learn does not say whether it applies to NDI feeds. Does not affect the Teams web client."
  - governs: "Separate switch for the NDI bandwidth increase"
    scope: "tenant"
    ui: null
    api: null
    note: "Only the broadcast production policy is documented; turning it off removes NDI altogether."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-24T00:15:57"
changes:
  - date: "2026-12-12"
    note: "New briefing: automatic NDI bandwidth increase in Teams meetings and events, with the broadcast production and media bit rate policy controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 41
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dde5192078c61fc372e00e789f4862c8"
---

## What's changing

Teams gives NDI feeds more bandwidth when they are used in meetings, webinars and town halls. NDI (Network Device Interface) is the broadcast standard that lets Teams send each participant's audio and video to production software and hardware such as mixers, over a local network or on the same machine.

Microsoft Learn does not describe this bandwidth change yet, so what follows about its behaviour is the roadmap's description. The roadmap item states that when an NDI feed is subscribed within the meeting, the bandwidth increases automatically, without the producer having to pin or spotlight particular people to prioritise them. Customers can experience up to 8 distinct 1080p NDI streams, depending on network conditions. No admin setting for the increase itself is described.

The increase applies to NDI use, which administrators already control. NDI is available only to users whose meeting policy has **Broadcast production with NDI and SDI hardware** turned on, which is Off by default, and those users must also turn on **Production capabilities** in their own Teams client.

The roadmap item is **Launched** for General Availability, with a target of January CY2026, on Desktop and Mac in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For most tenants this is a quality improvement for a small production team: producers get sharper feeds for more participants without juggling pins and spotlights during a live event. The service-owner question is network capacity. A producer's machine that subscribes to several NDI feeds now pulls more media from the meeting, up to eight 1080p streams, and NDI then carries that video across the local network to the production kit. A machine on Wi-Fi or a shared site link that coped before may now struggle or slow other traffic.

If nobody acts, the higher bandwidth reaches every user already allowed to use NDI, with no further switch. Tenants that have never enabled broadcast production see no change. Microsoft Learn does not say whether the per-user **Media bit rate (Kbps)** meeting policy setting limits these NDI feeds, so do not rely on it as a ceiling until that is confirmed.

## Risk assessment

**Data exposure**
- No change in who can reach meeting media: NDI output is already limited to users whose meeting policy allows broadcast production. Microsoft's NDI page advises: "For the most secure solution, don't turn on this policy as a global setting." Keep it on a dedicated policy for producers.

**Security & identity**
- No change: the roadmap describes no new identity, permission or sign-in behaviour.

**Autonomy & actions**
- The increase happens automatically once an NDI feed is subscribed, according to the roadmap. Microsoft Learn documents no setting that turns it off while leaving NDI on (December 2026); the only documented switch is the broadcast production policy itself.

**Change & support**
- More downlink traffic on producers' machines and, through NDI, on the local production network. Expect support calls about dropped frames or congestion at event venues if production machines are on wireless or shared links.
- Producers who built routines around pinning or spotlighting people to get a good NDI feed should be told that this is no longer needed.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) states that Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The [NDI admin page](https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings) sets out the policy and client steps for broadcast production and names no licence. No licence or price specific to the bandwidth increase is published.

**Meter.** Microsoft documents no meter for this change at the time of writing (December 2026).

**Indirect costs.** Network capacity for production machines and venues that receive NDI feeds, and admin time to tell producers about the change.

**Not yet published.** The bandwidth an NDI feed uses after the increase.

## Scope

- **Who:** users assigned a meeting policy with **Broadcast production with NDI and SDI hardware** turned on, who have also turned on **Production capabilities** in their client. The roadmap names meetings, webinars and town halls.
- **Configured by:** Teams administrators, through meeting policies in the Teams admin center or `Set-CsTeamsMeetingPolicy`.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Desktop and Mac.
- **Rollout:** Launched, General Availability, target January CY2026. No client version is published.

## Governance guidance

### Before rollout
- List the meeting policies that have **Broadcast production with NDI and SDI hardware** turned on, and the users assigned to them, to know who receives the higher bandwidth.
- Confirm the global meeting policy leaves broadcast production off, as Microsoft's NDI page advises.
- Check that production machines in those users' hands are on wired connections with capacity for up to eight 1080p feeds.

### At rollout
- Tell event producers that NDI feeds now get more bandwidth without pinning or spotlighting participants.
- Ask producers to run a test meeting with the number of NDI feeds they use in live events and report any dropped frames.

### After rollout
- Review whether any users still need broadcast production, and remove them from the NDI-enabled meeting policy if not.
- Watch for network complaints from event venues and production sites after large town halls.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use NDI and SDI broadcast production in meetings, and so receive the increased NDI bandwidth</strong><br><small>User</small><br><small class="controls__note">Off by default. Microsoft advises not turning it on in the global policy. Users must also turn on Production capabilities in their client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Broadcast production with NDI and SDI hardware <a href="https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowNDIStreaming $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Media bit rate for each user's audio, video and app sharing in calls and meetings</strong><br><small>User</small><br><small class="controls__note">Existing bandwidth setting; Microsoft Learn does not say whether it applies to NDI feeds. Does not affect the Teams web client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Media bit rate (Kbps) <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -MediaBitRateKb &lt;UInt32&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the NDI bandwidth increase</strong><br><small>Tenant</small><br><small class="controls__note">Only the broadcast production policy is documented; turning it off removes NDI altogether.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Broadcast production is a per-policy setting: assign an NDI-enabled meeting policy only to producers rather than turning it on in the global policy. Users still have to turn on **Production capabilities** in their client before NDI works. The **Media bit rate (Kbps)** setting is a per-user policy that applies to audio, video and video-based app sharing in calls and meetings, and does not affect the Teams web client; Microsoft Learn does not say whether it applies to NDI feeds.

## Open questions

- How much bandwidth does each NDI feed use after the increase, per 1080p stream? Watch the [NDI admin page](https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings).
- Does the per-user **Media bit rate (Kbps)** meeting policy setting limit NDI feeds, or does the increase bypass it?
- Will Microsoft add a setting to keep NDI available but turn off the higher bandwidth, for sites with constrained networks?
- Which Teams desktop and Mac client versions carry the increase?

<!-- rationale
risk: Low. The change only reaches users whose meeting policy allows broadcast production with NDI and SDI hardware, a setting that is Off by default, and it adds bandwidth rather than new data access.
cost: Low. The feature comes with the Teams licence users already hold and no separate licence is published; the cost is network capacity on the machines and sites that receive NDI feeds.
impact: Low. Only event producers and broadcast staff who use NDI in Teams notice, through higher-quality feeds and more network traffic on their machines.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Risk assessment: Change & support; Governance guidance / record: Producers no longer need to pin or spotlight particular participants to prioritise their NDI feeds. | Found: without the need to pin or spotlight select users for prioritization. | Fix: After the roadmap description, add: "Microsoft's existing NDI support guidance still recommends pinning a video stream and trying two or three NDI-out streams per computer for stability; the roadmap describes the newer automatic increase to up to eight streams." Cite and add to sources https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3. Its Technical limitations section says to first "pin" a video stream and to try limiting NDI-out video streams to two or three on any single computer.
- [supported, minor] What's changing: NDI definition; Why it matters / behaviour: Teams can send each participant's audio and video to NDI production software and hardware. | Found: Individual users: Each user will have a stream available over NDI®. The incoming audio for a meeting is mixed together and will be the same for all individual user streams. | Fix: Replace "lets Teams send each participant's audio and video to production software and hardware such as mixers" with "lets Teams send individual participants' video streams, each with the same mixed incoming meeting audio, to production software and hardware such as mixers". Add https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3 to sources. | Source: https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3
- [supported, minor] controls[0].note; What's changing; Scope: Who; Governance controls / behaviour: Policy-enabled users must also turn on Production capabilities in their Teams client. | Found: Users with an enabled Broadcast production with NDI and SDI hardware policy must turn on Production capabilities from Settings > App Permissions in their specific client. | Fix: After the client prerequisite in What's changing, add: "The Learn admin page calls the client setting Production capabilities; Microsoft's linked NDI support instructions call the NDI toggle Production tools." Cite https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3, which says "After installing, turn on the Production tools toggle", and add it to sources. | Source: https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings
- [supported, minor] Scope: Configured by / role: Teams administrators can configure meeting policies through the Teams admin center and associated PowerShell controls. | Found: Teams Administrator ... Everything in the Microsoft Teams admin center and associated PowerShell controls, including: ... Manage meetings, including meeting policies, configurations, and conference bridges. | Fix: Add https://learn.microsoft.com/microsoftteams/using-admin-roles to sources for the Teams administrator role statement. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
-->
