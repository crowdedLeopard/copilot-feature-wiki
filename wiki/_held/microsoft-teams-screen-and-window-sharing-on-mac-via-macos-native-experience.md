---
title: "Microsoft Teams on Mac: share a screen or window through the native macOS sharing experience"
slug: "microsoft-teams-screen-and-window-sharing-on-mac-via-macos-native-experience"
roadmapId: 502523
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Mac lets users share their screen or a single window through the built-in macOS sharing experience. Microsoft describes it as user opt-in; no admin action is required, but existing screen sharing policy still applies."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Teams service description lists Screen sharing PowerPoint Audio/Video Desktop as available in Teams Business, Enterprise, GCC, GCC High, DOD and Education plans. Nothing specific to the macOS sharing experience is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","macos","meeting-policy","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 502523"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502523"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Teams for Mac - Overview and prerequisites"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-mac-install-prerequisites"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari"]
controls:
  - governs: "Whether a user can share a desktop or window in Teams meetings (Screen sharing mode)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy. Values: Entire screen, Single application, Not enabled (EntireScreen, SingleApplication, Disabled in PowerShell)."
  - governs: "Tenant or policy switch for the native macOS sharing experience"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting specific to this experience at the time of writing (November 2026); the roadmap describes it as user opt-in."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-11-30"
    note: "New briefing: native macOS screen and window sharing in Teams on Mac, with the Screen sharing mode policy that still governs it."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 38 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 34
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "82c3638070e524800fae5f2b0d50d4e5"
---

## What's changing

Microsoft Teams on Mac gains an option to share the whole screen or a specific window using the sharing experience built into macOS. The roadmap item describes it as "Mac only, user opt-in experience", so each Mac user chooses whether to use it.

Microsoft Learn does not describe this feature yet at the time of writing (November 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not documented what the macOS experience looks like inside Teams, where the opt-in is offered to users, or whether it changes what can be shared compared with the Teams picker.

The roadmap item is marked Launched, with a target of December CY2025, for General Availability and Targeted Release, on Mac, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For most tenants this is a change in how Mac users present, not in what they may present. Whether a user can share a screen or a window in a Teams meeting is still decided by the per-user **Screen sharing mode** meeting policy, which describes itself as controlling whether a user can share a desktop and window. If nobody acts, the roadmap's description is that the experience is available for Mac users to opt in to.

The practical effect is on support. Mac users who switch to the macOS experience will see a different picker from colleagues on Windows, and help desk guidance and training screenshots written for the Teams picker may no longer match. Teams on Mac also needs the macOS screen recording permission to share, so Mac sharing guidance should cover granting it.

## Risk assessment

**Data exposure**
- Users can already share a whole screen or a window where the Screen sharing mode policy allows it. Microsoft has not said the native experience widens that. The control is the **Screen sharing mode** setting in meeting policies, set per user.

**Security & identity**
- No change described: the roadmap item mentions no new sign-in, identity or permission. Teams on Mac already needs the macOS screen recording permission to share, which the user grants on the device.

**Autonomy & actions**
- No change: sharing still starts only when a user chooses to share.

**Change & support**
- Mac users who opt in see the macOS sharing interface instead of the Teams one, so internal how-to guides and help desk scripts for Mac may need a second version.
- Microsoft Learn documents no setting that turns the macOS experience on or off for users at the time of writing (November 2026); only the general Screen sharing mode policy applies.

## Cost and licensing

The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists "Screen sharing PowerPoint Audio/Video Desktop" as available in Teams Business plans, Teams Enterprise plans, GCC, GCC - High, DOD and Education, and this feature is a new way to start desktop screen sharing in the Teams client on Mac.

That page publishes no meter for screen sharing. The indirect cost is support and communication time for Mac users. Microsoft has not published anything about licensing specific to the macOS sharing experience.

## Scope

- **Users:** Mac users of Teams who choose to use the macOS sharing experience, according to the roadmap item.
- **Platforms:** Mac only, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release; status Launched, target December CY2025.
- **Prerequisites:** Teams on Mac needs permission to record the screen. [Teams for Mac - Overview and prerequisites](https://learn.microsoft.com/microsoftteams/teams-client-mac-install-prerequisites) says users can grant it through the in-app flow the first time they share, which requires restarting Teams, or in macOS under Privacy & Security > Screen Recording.
- **Policy:** sharing stays subject to the user's Screen sharing mode meeting policy.

## Governance guidance

### Before rollout
- Check the **Screen sharing mode** value in the meeting policies assigned to Mac users (Teams admin center > Meetings > Meeting policies), so you know whether they may share an entire screen, a single application, or nothing.
- Decide whether help desk guides for Mac users need a version that shows the macOS sharing experience.

### At rollout
- Tell Mac users that the macOS sharing experience is optional and that existing sharing rules still apply.
- Remind Mac users that Teams needs the macOS screen recording permission and a Teams restart after granting it.

### After rollout
- Watch help desk tickets from Mac users about sharing, and test how the macOS experience behaves for users assigned **Single application** mode.
- Watch the roadmap item and Message center for an admin setting for this experience.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can share a desktop or window in Teams meetings (Screen sharing mode)</strong><br><small>User</small><br><small class="controls__note">Per-user policy. Values: Entire screen, Single application, Not enabled (EntireScreen, SingleApplication, Disabled in PowerShell).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or policy switch for the native macOS sharing experience</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting specific to this experience at the time of writing (November 2026); the roadmap describes it as user opt-in.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Screen sharing mode is a per-user meeting policy setting. Its values are **Entire screen**, **Single application** and **Not enabled**, and the PowerShell parameter accepts EntireScreen, SingleApplication and Disabled. The content sharing page describes it as controlling whether a user can share a desktop and window in a Teams meeting, which is what this feature shares; Microsoft has not documented how **Single application** interacts with the macOS sharing experience. The macOS screen recording permission is granted on each Mac, not in the Teams admin center.

## Open questions

- Where in Teams on Mac does a user opt in to the macOS sharing experience, and can they switch back? Watch the Teams for Mac Learn page.
- Will Microsoft add a tenant or policy setting to turn the macOS sharing experience on or off? Watch Message center and the meeting policies documentation.
- When a user is assigned **Single application** screen sharing mode, does the macOS experience offer only individual windows? Watch the content sharing policy page.
- Does the macOS experience change which macOS permissions Teams needs, such as screen recording? Watch the Teams for Mac prerequisites page.

<!-- rationale
risk: Low. It changes how Mac users pick what to share, not what Teams lets them share: the per-user Screen sharing mode meeting policy still decides whether they can share a desktop or window.
cost: Low. The Teams service description lists desktop screen sharing in every Teams plan; the only cost is support and communication time for Mac users who opt in.
impact: Low. Only Mac users notice, and only those who choose to use the new experience, according to the roadmap item.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Sharing still starts only when a user chooses to share. | Found: Searched: Teams Mac native macOS screen window sharing experience opt in picker admin policy PowerShell ScreenCaptureKit SingleApplication; "Share content in Microsoft Teams meetings" "Mac" "macOS". Read roadmap and Mac prerequisites; opt-in does not specify every sharing-initiation behavior. | Fix: Replace the bullet with 'The roadmap describes this as a user-opt-in experience and describes no autonomous action.' The record supports that narrower statement, not an exhaustive claim about how every share starts.
- [unsupported, major] Why it matters; Risk assessment: Change & support / behaviour: Opted-in Mac users see a different picker from Windows colleagues and the macOS interface replaces the Teams picker. | Found: Searched: "Teams" "macOS" "native" "sharing"; Teams Mac "native" "screen sharing" "opt". Read roadmap and Mac prerequisites; neither describes the Teams-versus-Windows picker comparison or replacement. An optional Support-page fetch was denied; Learn search supplied no such passage. | Fix: Replace the picker-comparison sentence in Why it matters with 'Check whether help desk guidance and training screenshots need updating for Mac users who opt in.' Replace the first Change & support bullet with 'Check whether internal how-to guides and help desk scripts for Mac users need updating.' Keep the roadmap-supported statement that users can choose the native macOS experience.
- [contradicted, blocker] Risk assessment: Change & support / applicability: Only the general Screen sharing mode policy applies. | Found: Who can present lets organizers choose who can be presenters in a meeting or event. ... The Who can present policy setting affects all meetings and events, including Meet Now meetings. | Fix: Replace 'only the general Screen sharing mode policy applies' with 'the general Screen sharing mode policy applies'. Do not claim that it is the sole applicable meeting control; Microsoft also documents Who can present at https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control. | Source: https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control
- [unsupported, blocker] rationale: cost / cost: The only cost is support and communication time for Mac users who opt in. | Found: Searched: Teams native macOS sharing experience licensing price meter screen recording permissions. Opened Teams service description and Mac prerequisites; the availability table supports inclusion but neither page states that support and communication are the only costs. | Fix: Replace the cost rationale with 'Low. The known indirect cost is support and communication time for Mac users who opt in. Microsoft has not published licensing specific to the macOS sharing experience.' Keep the supported included licensing model and the service-description plan availability statement.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Prerequisites / admin-path: The macOS screen-recording permission is under Privacy & Security > Screen Recording. | Found: Screen sharing for macOS Ventura and Sonoma ... Go to Privacy & Security > Screen Recording. ... Switch the toggle for Microsoft Teams to Allow recording of the content of your screen. | Fix: Qualify the system-settings clause as 'or, on macOS Ventura and Sonoma, in system settings under Privacy & Security > Screen Recording > Microsoft Teams', matching https://learn.microsoft.com/microsoftteams/teams-client-mac-install-prerequisites rather than presenting those version-specific labels as universal. | Source: https://learn.microsoft.com/microsoftteams/teams-client-mac-install-prerequisites
-->
