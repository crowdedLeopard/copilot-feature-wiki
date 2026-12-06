---
title: "Microsoft Teams Rooms on Windows: nightly audio, camera and display checks with automatic fixes in Pro Management"
slug: "microsoft-teams-enhanced-issue-detection-in-teams-rooms-on-windows-and-auto-remediation-wi"
roadmapId: 557167
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Windows with a Teams Rooms Pro licence now test speaker audio, camera output and display layout overnight, and Pro Management fixes issues automatically. Admins should decide which of the new signals to keep on."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Teams and Surface Devices"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Microsoft Teams Rooms Pro: the release notes mark the feature as available only with a Teams Rooms Pro licence, and the Teams Rooms licensing page lists Teams Rooms Pro Management in the Pro service plans."
audiences: ["m365-admin","service-owner"]
tags: ["teams-rooms","pro-management-portal","monitoring","diagnostics","automation","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 557167"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557167"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Health signals"
    url: "https://learn.microsoft.com/microsoftteams/rooms/signals"
    kind: "learn"
  - title: "Signal settings"
    url: "https://learn.microsoft.com/microsoftteams/rooms/signal-settings"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal"
    kind: "learn"
  - title: "Microsoft Teams Rooms Pro Management Portal device update management"
    url: "https://learn.microsoft.com/microsoftteams/rooms/update-management"
    kind: "learn"
  - title: "Nightly reboot disabled signal"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/nightly-reboot-disabled-signal"
    kind: "learn"
videos: []
related: ["microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p","microsoft-teams-ai-assistant-for-admins-in-the-pro-management-portal"]
controls:
  - governs: "Whether each enhanced signal raises tickets and triggers automatic remediation on all applicable devices"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Signals > signal > Disable"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/signal-settings"
    api: null
    note: "Disabling closes the signal's active tickets and prevents further tickets or remediation. Needs Global Administrator or Teams Administrator."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-06"
    note: "New briefing: three enhanced nightly signals for Teams Rooms on Windows, their automatic remediation, Pro licensing and the tenant-wide signal switch."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 61 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 55
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "071062fb4db93efbcf5e22553b8108a0"
---

## What's changing

Teams Rooms on Windows devices with a Teams Rooms Pro licence now run extra health checks overnight, and Teams Rooms Pro Management tries to fix what they find without an administrator. Microsoft's release notes for Teams Rooms app version 5.6.135.0 (dated 5/27/2026) say the device assesses room audio output quality, black or empty camera output, and whether the Teams application is displayed correctly, during the nightly maintenance window, and that Pro Management "automatically remediates these issues through configuration changes or device resets". The roadmap item words the remediation slightly more broadly, as issues resolved "through software, configuration changes, or device resets".

The checks appear in the Pro Management portal as three new Windows health signals:

- **Camera (Enhanced)**, severity Important: triggers when the camera produces black or empty video output.
- **Audio (Enhanced)**, severity Important: a test tone is played through the conferencing speaker to verify playback.
- **Display (Enhanced)**, severity Warning: checks that Teams application windows are positioned and scaled correctly on front-of-room displays and the console.

Each is evaluated once a day (a 1,440-minute polling and watching period). As with other signals, an unhealthy result opens an incident with its own ID, and the output of any remediation is recorded in that incident.

The roadmap item is **Rolling out**, with a target of May CY2026, for General Availability on Teams and Surface Devices, in Worldwide (Standard Multi-Tenant), GCC and GCC High.

## Why it matters

With these signals, the Pro Management service tests for a silent speaker, a black camera feed or a mis-scaled front-of-room display overnight and may reconfigure or reset the device before the morning. For a room estate run by a small team, that means fewer "room is broken" calls, but also device resets and incidents the team did not start.

The release notes describe the checks and remediation as automatic for Pro-licensed rooms and name no step to turn them on, so expect new Camera (Enhanced), Audio (Enhanced) and Display (Enhanced) incidents to appear in the portal and in any incident feed built on it. Teams that route Pro Management incidents into a service desk should decide whether to keep all three signals, and should tell facilities staff that rooms may play a test tone during the night.

## Risk assessment

**Data exposure**
- No change identified: the checks test the room's own speaker, camera and display and report the result to the Pro Management portal, which already receives device telemetry.

**Security & identity**
- No change to identities identified: changing which signals run is limited to roles with modify rights on **Settings -> Signals** in the portal, which the role table gives to Global Administrator and Teams Administrator.

**Autonomy & actions**
- Pro Management can apply configuration changes or reset the device on its own after a failed check. The documented way to stop this for one signal across all devices is to disable it under Settings > Signals, which closes its active tickets and prevents further tickets or remediation.
- The Audio (Enhanced) check plays a test tone through the room's conferencing speaker during the nightly window, which anyone in or near the room at night will hear.

**Change & support**
- Remediation depends on the nightly maintenance window and on the device reporting telemetry. Microsoft says disabling the NightlyReboot scheduled task isn't supported and that doing so can affect the effectiveness of remediations; a device in the Monitoring signal state cannot have automatic remediations run on it. Microsoft lists an Intune policy or Group Policy setting that repeatedly disables the task as one cause.
- Rooms whose display scaling was set deliberately may raise Display (Enhanced) warnings if the layout falls outside the recommended configuration the signal checks against.

## Cost and licensing

**Licence.** The release notes mark this feature with the Pro icon, and state that features with that icon "are available only with Teams Rooms Pro license". The Microsoft Teams Rooms licenses page lists Microsoft Teams Rooms Pro Management among the services in Teams Rooms Pro and not in Teams Rooms Basic, and the signals page lists the Windows signals as available for devices with Teams Rooms Pro licences.

**Meter.** Microsoft documents no separate charge or meter for these signals.

**Indirect costs.** Admin time to triage the new incidents and adjust signal settings, and any service desk rules that consume Pro Management incidents.

Rooms licensed with Teams Rooms Basic do not get the capability; bringing them in scope means moving them to Teams Rooms Pro.

## Scope

- **Devices:** Teams Rooms on Windows with a Teams Rooms Pro licence. The Android tabs of the signals page do not list the enhanced signals.
- **Prerequisite:** automatic remediation needs the device to report telemetry to the Teams Rooms Pro Management portal; the Monitoring signal fires when it does not.
- **App version:** the feature appears in the Teams Rooms on Windows release notes under 5.6.135.0 (5/27/2026).
- **Roles:** Global Administrator and Teams Administrator can view and modify signal settings.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC, GCC High.
- **Platform (roadmap record):** Teams and Surface Devices.
- **Timing:** the update management page gives the nightly maintenance window, in which updates are typically applied, as 12:00am to 5:00am room local time.

## Governance guidance

### Before rollout
- Confirm which rooms hold a Teams Rooms Pro licence using the License Type column in the Pro Management portal's Rooms and Inventory views.
- Decide, with the room operations owner, whether to keep Camera (Enhanced), Audio (Enhanced) and Display (Enhanced) enabled under Settings > Signals.
- Tell facilities and security staff that rooms may play a test tone overnight and may restart during the maintenance window.

### At rollout
- Disable any of the three signals under Settings > Signals for which you do not want tickets or automatic remediation.
- Check that no Group Policy or Intune policy disables the NightlyReboot scheduled task on room devices, so that nightly checks and remediation can run.

### After rollout
- Review new Camera (Enhanced), Audio (Enhanced) and Display (Enhanced) incidents and the remediation output recorded in each.
- Investigate rooms that raise the same enhanced signal repeatedly, since remediation has not fixed them.
- Watch for Nightly Reboot disabled and Monitoring incidents, which mean remediation cannot run on that room.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether each enhanced signal raises tickets and triggers automatic remediation on all applicable devices</strong><br><small>Tenant</small><br><small class="controls__note">Disabling closes the signal's active tickets and prevents further tickets or remediation. Needs Global Administrator or Teams Administrator.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Signals › signal › Disable <a href="https://learn.microsoft.com/microsoftteams/rooms/signal-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Disabling a signal applies to all applicable devices in the tenant, closes that signal's active tickets and prevents further tickets or remediation; tickets closed this way cannot be reactivated when the signal is re-enabled. **Reset to default** on the same page returns a signal to the state the Pro service recommends.

For a single room, the portal's [Suppress ticket](https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal#room-detail-status-and-changes) function on the device's Status tab silences notifications about one signal; Microsoft describes it in terms of notifications, so do not rely on it to stop remediation.

Changing signal settings needs a role with modify rights on Settings -> Signals: the portal's role table gives this to Global Administrator and Teams Administrator. Microsoft Learn documents no PowerShell or API for enabling or disabling Pro Management signals at the time of writing (December 2026).

## Open questions

- Do Camera (Enhanced), Audio (Enhanced) and Display (Enhanced) start enabled in Settings > Signals for every Pro-licensed tenant, or only after the room runs app version 5.6.135.0? Watch the signal settings page.
- Which specific configuration changes or resets does Pro Management apply for each enhanced signal, and are they listed in the incident notes before or after they run?
- Does suppressing a ticket for one room also stop automatic remediation for that signal on that room?
- Will Microsoft publish PowerShell or an API for signal settings, so that changes can be scripted and audited?

<!-- rationale
risk: Low. The checks and fixes run on the room device during the nightly maintenance window and read no new organisational data; each signal can be disabled tenant-wide in the Pro Management portal.
cost: None. Microsoft documents the capability for rooms with a Teams Rooms Pro licence, which includes Teams Rooms Pro Management; rooms on Teams Rooms Basic would need Pro to get it.
impact: Low. Room administrators see new incidents and automatic remediation in the Pro Management portal; meeting room users only notice rooms that are fixed before the working day.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Risk assessment: Security & identity; Scope: Roles; Governance controls / role: Teams Administrator can view and modify signal settings without a qualification on its assignment scope. | Found: Teams Administrator or Teams Devices Administrator assigned to an Administrative Unit (AU), can't access the Teams Rooms Pro Management portal, as AUs aren't currently supported. | Fix: Qualify the Teams Administrator statements and control note: 'Teams Administrator assignments scoped to an Administrative Unit cannot access the Teams Rooms Pro Management portal.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [unsupported, major] rationale: risk; Risk assessment: Data exposure / behaviour: The new checks read no new organisational data. | Found: Searched: 'Teams Rooms enhanced health diagnostics reads no organizational data privacy camera output'. Read release notes, signals and returned privacy excerpts; none states that these enhanced checks read no new organisational data. | Fix: Remove 'and read no new organisational data' from the risk rationale. Retain the documented description of the speaker, camera and display checks without asserting a complete data-access boundary.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Anyone in or near the room at night will hear the Audio (Enhanced) test tone. | Found: Searched: 'Teams Rooms enhanced diagnostics organizational data camera audio test tone audible volume'. Read signals and returned audio excerpts; Microsoft documents speaker playback, not guaranteed audibility for everyone in or near the room. | Fix: Replace the sentence with: 'The Audio (Enhanced) check plays a test tone through the room's conferencing speaker during the nightly maintenance window.'
- [contradicted, blocker] Governance guidance: After rollout / behaviour: A Nightly Reboot disabled incident means remediation cannot run on the room. | Found: A Teams Rooms device has been running continuously for two or more days, and the nightly Reboot task is disabled. This can affect scheduling of updates or effectiveness of remediations by the agent. | Fix: Replace the final After rollout bullet with: 'Watch for Nightly Reboot disabled incidents, which can affect update scheduling or remediation effectiveness, and Monitoring incidents, which mean automatic remediation cannot operate on that room.' Cite https://learn.microsoft.com/microsoftteams/rooms/signals. | Source: https://learn.microsoft.com/microsoftteams/rooms/signals
- [contradicted, blocker] controls[0].note; Governance controls table / role: Changing signal settings requires Global Administrator or Teams Administrator. | Found: Teams Rooms Pro Manager: Has full access to the Microsoft Teams Rooms Pro Management portal. | Fix: Replace 'Needs Global Administrator or Teams Administrator' in the control note and rendered table with 'Requires a role with modify rights on Settings > Signals.' Retain the role-table examples with the Administrative Unit qualification, rather than treating those two roles as an exhaustive requirement. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; Why it matters / default: The enhanced diagnostics arrive enabled without an administrator turning them on. | Found: | Enhanced diagnostics | Toggle | Enabled by default. | | Fix: Add https://learn.microsoft.com/microsoftteams/rooms/device-settings-available to sources and cite its Device table for defaultState on; it explicitly states that Enhanced diagnostics is enabled by default. | Source: https://learn.microsoft.com/microsoftteams/rooms/device-settings-available
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist asks readers to check policy controls over NightlyReboot, but the controls table has no corresponding row. | Found: Check that no Group Policy or Intune policy disables the NightlyReboot scheduled task on room devices The sole controls-table row governs whether each enhanced signal raises tickets and triggers automatic remediation. | Fix: The At rollout checklist step about Group Policy or Intune disabling NightlyReboot has no corresponding controls-table row; remove that checklist step while retaining the documented NightlyReboot explanation in Risk assessment.
-->
