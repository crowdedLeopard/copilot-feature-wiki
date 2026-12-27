---
title: "Microsoft Teams: configure line keys on Teams phones from the Teams admin center"
slug: "microsoft-teams-line-key-configuration-on-teams-phone-devices-from-teams-admin-center-tac"
roadmapId: 493320
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Admins can assign line keys (contacts, shared lines, call queues) to personal and common area Teams phones through configuration profiles. Admin-assigned line keys appear after a profile with line keys is applied."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC High","DoD"]
platforms: ["Teams and Surface Devices"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states the configuration is available for common area phones with a Teams Shared Device License and personal phones with a Teams Phone License. No separate price for this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-phone","call-queues","delegation","admin-center","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 493320"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=493320"
    kind: "roadmap"
  - title: "Configuring Line Keys from Teams Admin Center (TAC)"
    url: "https://learn.microsoft.com/microsoftteams/phones/configuring-line-keys-tac"
    kind: "learn"
  - title: "Line keys issues on Teams phones"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/line-keys-issues-teams-phones"
    kind: "learn"
  - title: "Manage Teams phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
  - title: "Line keys on Microsoft Teams certified phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/line-keys"
    kind: "learn"
  - title: "Plan your deployment for Teams Phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/plan-device-deployment"
    kind: "learn"
videos: []
related: ["microsoft-teams-teams-phone-user-multi-line","microsoft-teams-multi-line-call-history-tabs-in-the-calls-app","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management"]
controls:
  - governs: "Which line keys a phone configuration profile assigns, per position and device model"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams Devices > Phones > Configuration Profile > Add Profile > Line Keys > Configure line keys"
      docs: "https://learn.microsoft.com/microsoftteams/phones/configuring-line-keys-tac"
    api: null
    note: "Applies only to phones with Allow admin override on. Teams Service admin or Teams Device admin."
  - governs: "Which phones receive a configuration profile"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams Devices > Phones > device > Assign configuration"
      docs: "https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones"
    api: null
  - governs: "Whether a phone accepts admin-configured line keys over user-set keys"
    scope: "other"
    ui:
      surface: "Teams phone device settings"
      path: "Device Settings > Admin Settings > Calling > Line Keys settings > Allow admin override"
      docs: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/line-keys-issues-teams-phones"
    api: null
    note: "Set on the device; on by default per Learn. Learn pages disagree on whether a configuration profile can set it."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-20"
roadmapModified: "2026-02-20T23:15:06"
changes:
  - date: "2026-12-02"
    note: "New briefing: line key configuration from Teams admin center configuration profiles, with licences, roles, device prerequisites and the Allow admin override dependency."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected the summary to say admin-assigned line keys appear once a profile is applied, removed an unsupported sign-in statement, and reworded the app version check to the documented Teams admin center path."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 77
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "b6b74878b3492985b8ce94f145f8d710"
---

## What's changing

Administrators can set the line keys (the programmable buttons or on-screen keys that give one-press access to a contact or calling action) on Teams-certified phones centrally, from a configuration profile in the Teams admin center, rather than on each device. The [Learn page](https://learn.microsoft.com/microsoftteams/phones/configuring-line-keys-tac) covers both common area phones and personal phones, touch and non-touch devices, and sidecars (key expansion modules).

An admin turns on **Configure line keys** in a phone configuration profile, assigns a key to each position and applies the profile to selected devices; the keys then appear on those phones. With the **Device Profile Template** option, keys are set per device or sidecar model: touch devices and sidecars connected to them accept a contact (directory contact or PSTN number), shared line or call queue, while non-touch devices accept only a contact. A contact assigned to a key is not saved as a speed dial in the user's contacts. The phone's **Allow admin override** setting must be on for admin keys to apply; Learn says it is on by default, and that when it is on, admin configuration takes precedence over keys users set on the device.

The roadmap item lists speed dial, shared line, collaborative call delegation and call transfers as supported scenarios, and says the rollout was paused and would begin in 2026. Its status is Launched, with a target of January CY2026. The Teams admin center configuration page lists contact, shared line and call queue as assignable; a separate troubleshooting page says supported options vary by phone model and can include circular delegation, blind transfer and consult transfer.

## Why it matters

Line keys configured only on a device do not survive sign-out, sign-in or a factory reset, according to Microsoft's troubleshooting page, which recommends configuring them from the Teams admin center instead. For organisations running reception, front-desk or boss-and-delegate phones, this moves line key layouts from a per-device task into a profile that can be reapplied after a reset or device swap.

Line keys appear on a phone once an admin applies a profile with line keys. Where one is applied, the admin layout takes precedence in the positions it sets, including over auto-synced speed dials, so users who arranged their own keys may see them replaced. Tell those users before assigning profiles to personal phones.

## Risk assessment

**Data exposure**
- Keys show directory contacts, PSTN numbers, shared lines and call queues chosen by the admin. Learn states shared-line keys apply only to phones signed in with the boss or delegate accounts associated with that line, and call queue keys only to accounts with the required queue permissions, so a key on its own does not open a line to an account outside it.

**Security & identity**
- Configuring profiles is a device management task; Learn lists Teams Service admin and Teams Device admin as the roles that can change device configuration.

**Autonomy & actions**
- No change: pressing a key starts a call or calling action that the user chooses.

**Change & support**
- Admin keys take precedence over user-set keys and auto-synced speed dials in the positions the admin configures while **Allow admin override** is on. Learn advises configuring only the positions you want to control if you want auto-synced speed dials to remain.
- Two Microsoft pages disagree on where **Allow admin override** is set: the configuration page's FAQ says admins can allow or restrict user overrides in the configuration profile, while the troubleshooting page says the setting is device-based and that not being able to set it in a configuration profile is by design.
- Line keys are not supported in the meeting room or hotline interfaces, or in the basic common area phone interface unless a sidecar is used.

## Cost and licensing

- **Licence:** the [Learn page](https://learn.microsoft.com/microsoftteams/phones/configuring-line-keys-tac) states the configuration is available for common area phones with a Teams Shared Device License and personal phones with a Teams Phone License.
- **Meter:** the page documents no meter for this feature.
- **Indirect costs:** admin time to build profiles per device and sidecar model, and to update phones to Teams Phone App 1449/1.0.94.2025443703 or later.
- A separate price for line key configuration is not published.

## Scope

- **Devices:** Teams-certified touch and non-touch phones and sidecars, personal and common area. Not supported in the meeting room or hotline interfaces, or the basic common area phone interface unless a sidecar is used.
- **Software:** Teams Phone App 1449/1.0.94.2025443703 or later.
- **Roles:** Teams Service admin or Teams Device admin to change phone configuration.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Teams and Surface Devices.

## Governance guidance

### Before rollout
- Check Teams admin center > Teams Devices > Phones > phone, then Software type > Teams > Current version, for Teams Phone App 1449/1.0.94.2025443703 or later; plan updates for phones below that version.
- Identify phones that need shared-line or call queue keys, and confirm the signed-in accounts are the boss or delegate for that line or have the queue permissions.
- Decide per device type whether admin layouts should replace user-set keys, and tell users of affected personal phones.

### At rollout
- Create a phone configuration profile with **Configure line keys** on, using **Device Profile Template** where models differ.
- Check **Allow admin override** is on for target phones, on the device under Calling > Line Keys settings.
- Assign the profile to a pilot set of phones with **Assign configuration** before wider assignment.

### After rollout
- Check the **Configuration profile** column for assigned phones, and investigate any phone where keys do not appear.
- Reapply the profile after device resets or replacements rather than reconfiguring keys on the device.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which line keys a phone configuration profile assigns, per position and device model</strong><br><small class="controls__note">Applies only to phones with Allow admin override on. Teams Service admin or Teams Device admin.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams Devices › Phones › Configuration Profile › Add Profile › Line Keys › Configure line keys <a href="https://learn.microsoft.com/microsoftteams/phones/configuring-line-keys-tac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which phones receive a configuration profile</strong></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams Devices › Phones › device › Assign configuration <a href="https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a phone accepts admin-configured line keys over user-set keys</strong><br><small class="controls__note">Set on the device; on by default per Learn. Learn pages disagree on whether a configuration profile can set it.</small></td><td data-label="Admin UI"><strong>Teams phone device settings</strong><br>Device Settings › Admin Settings › Calling › Line Keys settings › Allow admin override <a href="https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/line-keys-issues-teams-phones" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Line key layouts are set through configuration profiles in the Teams admin center. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation that sets line keys or assigns phone configuration profiles at the time of writing (December 2026); the Graph beta teamworkDeviceConfiguration resource lists only a Get method and is marked for deprecation. A profile's line keys apply only where the phone's **Allow admin override** setting is on. Teams Service admin or Teams Device admin is required to change device configuration.

## Open questions

- Can delegation and call transfer keys, listed on the roadmap item and the troubleshooting page, be assigned from the Teams admin center? Watch the Learn page for line key configuration.
- Can **Allow admin override** be set from a configuration profile, or only on the device? The two Learn pages disagree.
- Will Microsoft publish a PowerShell or Graph method to manage line key layouts at scale?
- Are any line key options limited in GCC High or DoD, which the roadmap record lists?

<!-- rationale
risk: Low. Line keys reach a phone only through a configuration profile an admin creates and applies, and shared-line and call queue keys work only for accounts already associated with that line or queue.
cost: Low. Microsoft Learn ties the feature to licences the phones already need (Teams Shared Device License or Teams Phone License); the cost is admin time to build and assign profiles.
impact: Low. Only users of Teams-certified desk phones on supported software notice, and only on phones where an admin applies line keys.
-->

<!-- verifier-findings (2026-12-27, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: At rollout / admin-path: The checklist gives the device route to Allow admin override starting at Calling > Line Keys settings. | Found: On the phone, open Device Settings. Open Admin Settings. Open Calling > Line Keys settings. Turn on Allow admin override. | Fix: Replace the At rollout bullet with: 'Check Allow admin override is on for target phones under Device Settings > Admin Settings > Calling > Line Keys settings > Allow admin override.' This is the full route documented at https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/line-keys-issues-teams-phones. | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/line-keys-issues-teams-phones
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: A phone sidecar is an expansion module. | Found: Your phone sidecar (expansion module) shows the normal boot screen during startup. | Fix: Add https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/phone-sidecar-screen-black to sources for the sidecar expansion-module definition, or remove the parenthetical '(key expansion modules)'. | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/phone-sidecar-screen-black#summary
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The line-key configuration route is Teams admin center > Teams Devices > Phones > Configuration Profile > Add Profile > Line Keys > Configure line keys. | Found: Go to Teams Devices > Phones > Configuration Profile > Add Profile. Scroll to the Line Keys section. Toggle Configure line keys to ON. | Fix: Keep the cited line-key path. Add to controls[0].note: 'The Manage Teams phones guide uses Teams Devices > Phone > Configuration profiles > Add for profile creation.' Reference https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones for this documented label difference. | Source: https://learn.microsoft.com/microsoftteams/phones/configuring-line-keys-tac
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist's software-version check has no corresponding control row. | Found: Checklist: Check Teams admin center > Teams Devices > Phones > phone, then Software type > Teams > Current version. Table: only line key configuration, profile assignment and Allow admin override. | Fix: Remove the Before rollout bullet beginning 'Check Teams admin center > Teams Devices > Phones > phone'; the software prerequisite already remains in Scope. Do not add a control row.
-->
