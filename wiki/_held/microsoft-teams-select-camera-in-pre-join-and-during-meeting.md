---
title: "Microsoft Teams for iOS: choose an internal or external camera before and during meetings"
slug: "microsoft-teams-select-camera-in-pre-join-and-during-meeting"
roadmapId: 485713
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users on iOS can pick an internal or external camera, or keep video off, on the pre-join screen and during a meeting. Microsoft Learn documents no camera-selection admin setting; existing meeting video policies still apply."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Teams service description says all supported Teams subscription plans are eligible for the mobile apps and lists Meetings as available in every plan column. Microsoft publishes nothing specific to camera selection."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","ios","mobile","meeting-policy","meeting-controls"]
sources:
  - title: "Microsoft 365 Roadmap 485713"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485713"
    kind: "roadmap"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsMobilityPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Apple device restriction settings in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/ref-device-restrictions-apple"
    kind: "learn"
videos: []
related: ["meeting-policy"]
controls:
  - governs: "Which camera, internal or external, a Teams user on iOS may select"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for camera selection at the time of writing (December 2026); the roadmap describes it as the user's choice."
  - governs: "Whether a user can turn on and view video in meetings and group calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Mode for IP video"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -IPVideoMode Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user and per-organiser; the most restrictive policy applies. Not available in GCC, GCC High or DoD. Governs all video, not which camera is used."
  - governs: "Whether mobile users can use video over a cellular data connection"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMobilityPolicy -Identity <policy name> -IPVideoMobileMode WifiOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy"
    note: "WifiOnly prohibits enabling video in meetings on the mobile device while on cellular data. Does not govern camera choice."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-25"
roadmapModified: "2025-08-19T23:15:40"
changes:
  - date: "2026-12-07"
    note: "New briefing: camera selection in Teams for iOS, with the meeting and mobility policy settings that govern video."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 44 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-25"
    note: "Corrected statements the check could not confirm: the summary, service-desk step, data exposure and autonomy bullets, and risk and impact rationales now give only what the roadmap and Learn state."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "bf29232455947e0e3c9505ba1f9bb318"
---

## What's changing

Teams on iOS gets a camera choice. According to the roadmap item, users can select an internal or external camera, or keep the camera turned off, both before joining a meeting and during it.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what is said here about its behaviour is the roadmap's description. The record does not say which external cameras are supported, which iOS devices or versions are needed, or whether the camera chosen before joining carries into the meeting.

The roadmap item lists the change as **Rolling out**, General Availability, for iOS in the Worldwide (Standard Multi-Tenant) cloud, with a target of August CY2025. The item still shows Rolling out more than a year after that target.

## Why it matters

For a service owner this is mostly a support and expectations change. Users who join from iOS and plug in an external camera now have a documented way, according to the roadmap, to pick it and to keep video off before they enter a meeting, which can reduce "wrong camera" and "camera came on unexpectedly" calls to the service desk.

The feature does not change who may use video. That stays with the meeting policy: the **Mode for IP video** setting controls outgoing and incoming video for meetings and group calls a user organises or attends, and organisers can use **Allow camera for attendees** in Meeting Options. The roadmap describes camera selection as a choice each user makes, and Microsoft Learn documents no admin setting for it, so expect the option to reach iOS users without an admin step.

## Risk assessment

**Data exposure**
- The roadmap describes a choice of camera source; the Mode for IP video policy controls outgoing and incoming meeting video.

**Security & identity**
- No change: the roadmap describes nothing about identity, permissions or sign-in. A camera the user connects is a device-level matter; on supervised iOS devices, Intune's **Block camera** restriction prevents access to the camera on the device.

**Autonomy & actions**
- The roadmap describes users choosing an internal or external camera, or keeping it turned off.

**Change & support**
- Users on iOS see a new camera choice on the pre-join screen and in the meeting. Expect questions about which external cameras work; the roadmap and Learn do not list supported cameras or devices.

## Cost and licensing

- **Licence:** the Teams service description says "All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps", and its feature table lists Meetings and audio/video screen sharing as available in Teams Business and Enterprise plans. Camera selection is an option inside the Teams mobile app.
- **Meter:** Microsoft publishes no meter or charge for this feature at the time of writing.
- **Indirect costs:** service desk time for camera questions, and any external cameras the organisation chooses to buy.
- **Not yet published:** any licence requirement specific to camera selection.

## Scope

- **Users:** Teams users on iOS, as the roadmap item lists the platform. The record does not mention Android, desktop or web.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, status Rolling out, target August CY2025.
- **Prerequisites:** not stated by the roadmap or Microsoft Learn; whether a user can use video at all depends on the meeting policy assigned to them and to the organiser.
- **Configuration:** Microsoft Learn documents no admin role or setting for camera selection itself.

## Governance guidance

### Before rollout
- Check the **Mode for IP video** value in the meeting policies assigned to iOS users (Teams admin center > Meetings > Meeting policies), since camera choice only matters where video is allowed.
- Decide whether iOS users should be limited to video over Wi-Fi, and if so set a Teams mobility policy with `IPVideoMobileMode` set to `WifiOnly`.

### At rollout
- Tell iOS users, through your usual Teams adoption channel, that they can choose an internal or external camera or keep video off before joining.
- Brief the service desk that the roadmap describes a user camera choice and Microsoft Learn documents no admin setting for it at the time of writing (December 2026).

### After rollout
- Watch the roadmap item and Message center for a change of status, because the item has stayed at Rolling out well past its August CY2025 target.
- Record service desk reports of external cameras that do not appear in Teams for iOS, so they can be raised with Microsoft support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which camera, internal or external, a Teams user on iOS may select</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn documents no admin setting for camera selection at the time of writing (December 2026); the roadmap describes it as the user's choice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user can turn on and view video in meetings and group calls</strong><br><small>User</small><br><small class="controls__note">Per-user and per-organiser; the most restrictive policy applies. Not available in GCC, GCC High or DoD. Governs all video, not which camera is used.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Mode for IP video <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -IPVideoMode Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mobile users can use video over a cellular data connection</strong><br><small>User</small><br><small class="controls__note">WifiOnly prohibits enabling video in meetings on the mobile device while on cellular data. Does not govern camera choice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMobilityPolicy -Identity &lt;policy name&gt; -IPVideoMobileMode WifiOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The controls in the table govern video in general, not which camera a user picks. Microsoft Learn documents no admin setting that limits iOS users to the built-in camera or to particular external cameras at the time of writing (December 2026).
- **Mode for IP video** is a per-user and per-organiser setting, and the most restrictive policy between organiser and participant applies. Its default is **Outgoing and incoming video enabled**.
- Organisers can also use **Allow camera for attendees** in their Meeting Options to control video access in their meetings and events.
- On supervised iOS devices managed by Intune, the device restriction **Block camera** prevents access to the camera on the device; it is a device-wide setting, not a Teams one. See [Apple device restriction settings in Microsoft Intune](https://learn.microsoft.com/intune/device-configuration/templates/ref-device-restrictions-apple).

## Open questions

- Which external cameras and which iOS devices and versions does Teams support for this selection? Watch the Teams for iOS documentation and Message center.
- Does the camera chosen on the pre-join screen persist into later meetings, or is it chosen each time?
- Will Microsoft add an admin setting to restrict camera selection on mobile, for example for shared or kiosk devices? Watch the meeting policy documentation.
- Why is the item still listed as Rolling out more than a year after its August CY2025 target, and when will it reach all iOS users?

<!-- rationale
risk: Low. The roadmap describes a camera-source choice, and the Mode for IP video meeting policy controls whether users can turn on or view meeting video.
cost: Low. The Teams service description says all supported Teams plans can use the mobile apps; no licence or meter specific to camera selection is published, so the only known cost is service desk time.
impact: Low. Only Teams users on iOS notice it, and mainly those who connect an external camera; the roadmap describes an additional camera choice.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Governance controls: mobility policy row; Governance guidance: Before rollout / command: Set-CsTeamsMobilityPolicy -Identity <policy name> -IPVideoMobileMode WifiOnly can be relied on to set the policy to Wi-Fi-only mobile video. | Found: This SalesPolicy will not have IPVideoMobileMode equal to "WifiOnly". | Fix: Keep the documented call, but append to controls[2].note and its rendered row: 'The current cmdlet reference is internally inconsistent: Example 1 says this WifiOnly command will not set WifiOnly, although the syntax and parameter description document that value. Confirm the resulting policy value before relying on enforcement.' Replace the Before rollout mobility bullet with: 'If Wi-Fi-only mobile video is required, confirm the resulting IPVideoMobileMode policy value before relying on enforcement; the current Set-CsTeamsMobilityPolicy example contradicts its parameter description.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy for this qualification; do not infer that the cmdlet is broken or report the API as undocumented. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy
-->
