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
  - title: "Present content in Microsoft Teams meetings"
    url: "https://support.microsoft.com/en-us/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8"
    kind: "docs"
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
  - date: "2026-11-30"
    note: "Corrected: removed the claim that Screen sharing mode is the only applicable policy, narrowed unsupported picker, sharing-initiation and cost statements, and qualified the macOS screen recording path to Ventura and Sonoma."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 36 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: removed the statement that Microsoft has not documented where users opt in, and replaced that open question with the documented Teams setting, Use macOS content sharing, citing the Teams support article."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 37 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 37 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "34578d98a7df7fdeee3cd0ff764861d1"
---

## What's changing

Microsoft Teams on Mac gains an option to share the whole screen or a specific window using the sharing experience built into macOS. The roadmap item describes it as "Mac only, user opt-in experience", so each Mac user chooses whether to use it.

Microsoft Learn does not describe this feature yet at the time of writing (November 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not documented what the macOS experience looks like inside Teams, or whether it changes what can be shared compared with the Teams picker.

The roadmap item is marked Launched, with a target of December CY2025, for General Availability and Targeted Release, on Mac, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For most tenants this is a change in how Mac users present, not in what they may present. Whether a user can share a screen or a window in a Teams meeting is still decided by the per-user **Screen sharing mode** meeting policy, which describes itself as controlling whether a user can share a desktop and window. If nobody acts, the roadmap's description is that the experience is available for Mac users to opt in to.

The practical effect is on support. Check whether help desk guidance and training screenshots need updating for Mac users who opt in. Teams on Mac also needs the macOS screen recording permission to share, so Mac sharing guidance should cover granting it.

## Risk assessment

**Data exposure**
- Users can already share a whole screen or a window where the Screen sharing mode policy allows it. Microsoft has not said the native experience widens that. The control is the **Screen sharing mode** setting in meeting policies, set per user.

**Security & identity**
- No change described: the roadmap item mentions no new sign-in, identity or permission. Teams on Mac already needs the macOS screen recording permission to share, which the user grants on the device.

**Autonomy & actions**
- The roadmap describes this as a user-opt-in experience and describes no autonomous action.

**Change & support**
- Check whether internal how-to guides and help desk scripts for Mac users need updating.
- Microsoft Learn documents no setting that turns the macOS experience on or off for users at the time of writing (November 2026); the general Screen sharing mode policy applies.

## Cost and licensing

The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists "Screen sharing PowerPoint Audio/Video Desktop" as available in Teams Business plans, Teams Enterprise plans, GCC, GCC - High, DOD and Education, and this feature is a new way to start desktop screen sharing in the Teams client on Mac.

That page publishes no meter for screen sharing. The indirect cost is support and communication time for Mac users. Microsoft has not published anything about licensing specific to the macOS sharing experience.

## Scope

- **Users:** Mac users of Teams who choose to use the macOS sharing experience, according to the roadmap item.
- **Platforms:** Mac only, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release; status Launched, target December CY2025.
- **Prerequisites:** Teams on Mac needs permission to record the screen. [Teams for Mac - Overview and prerequisites](https://learn.microsoft.com/microsoftteams/teams-client-mac-install-prerequisites) says users can grant it through the in-app flow the first time they share, which requires restarting Teams, or, on macOS Ventura and Sonoma, in system settings under Privacy & Security > Screen Recording > Microsoft Teams.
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

- Microsoft documents user opt-in in Teams under Settings and more > Settings > General > Screen sharing > Use macOS content sharing ([Present content in Microsoft Teams meetings](https://support.microsoft.com/en-us/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8)).
- Will Microsoft add a tenant or policy setting to turn the macOS sharing experience on or off? Watch Message center and the meeting policies documentation.
- When a user is assigned **Single application** screen sharing mode, does the macOS experience offer only individual windows? Watch the content sharing policy page.
- Does the macOS experience change which macOS permissions Teams needs, such as screen recording? Watch the Teams for Mac prerequisites page.

<!-- rationale
risk: Low. It changes how Mac users pick what to share, not what Teams lets them share: the per-user Screen sharing mode meeting policy still decides whether they can share a desktop or window.
cost: Low. The known indirect cost is support and communication time for Mac users who opt in. Microsoft has not published licensing specific to the macOS sharing experience.
impact: Low. Only Mac users notice, and only those who choose to use the new experience, according to the roadmap item.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing, second paragraph / absence: Microsoft Learn does not describe the feature, so its behaviour is presented as known from the roadmap. | Found: Searched: site:learn.microsoft.com/microsoftteams "native macOS" "sharing". Read content sharing policies and Teams for Mac prerequisites; neither describes the option. The cited Microsoft Support article does describe the native option and opt-in setting. | Fix: Replace the first sentence of this paragraph with 'Microsoft Support also describes the native macOS sharing experience as opt-in and documents its Use macOS content sharing setting.' Cite https://support.microsoft.com/en-us/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8.
- [supported, minor] Risk assessment: Change & support, second bullet / absence: Microsoft Learn documents no setting that turns the macOS sharing experience on or off for users. | Found: Searched: "Teams" "Use macOS content sharing"; site:learn.microsoft.com/microsoftteams "native macOS" "sharing". Read content sharing policies and Mac prerequisites. The cited Support article, rather than Learn, documents the user opt-in setting. | Fix: Replace this bullet with 'Microsoft Learn documents no admin setting specific to this experience at the time of writing (November 2026); users opt in through Use macOS content sharing, and the general Screen sharing mode policy applies.' Cite https://support.microsoft.com/en-us/office/share-content-in-microsoft-teams-meetings-fcc2bf59-aecd-4481-8f99-ce55dd836ce8.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: Every control the governance checklist asks readers to address appears in the controls table. | Found: Checklist: 'Remind Mac users that Teams needs the macOS screen recording permission and a Teams restart after granting it.' Table: Screen sharing mode; Tenant or policy switch for the native macOS sharing experience. No screen-recording permission row appears. | Fix: Remove the At rollout bullet 'Remind Mac users that Teams needs the macOS screen recording permission and a Teams restart after granting it.' Retain the permission guidance in Scope; do not add a controls-table row.
-->
