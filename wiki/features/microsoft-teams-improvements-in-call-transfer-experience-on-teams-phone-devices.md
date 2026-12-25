---
title: "Microsoft Teams: redesigned call transfer flow on Teams Phone devices"
slug: "microsoft-teams-improvements-in-call-transfer-experience-on-teams-phone-devices"
roadmapId: 502521
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams phones (Android) get a reworked call transfer flow on touch and non-touch models, delivered through a Teams app update. Launched; no admin switch is documented, so administrators only need to know which phones have the update."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Teams Calling features page lists call transfer with the Microsoft Teams Enterprise licence; transfers to PSTN numbers require a Teams Phone licence, a PSTN connection and a phone number, and the PSTN solution is separate from the Teams Phone licence. Nothing specific to the new transfer flow is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-phone","android","pro-management-portal","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 502521"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502521"
    kind: "roadmap"
  - title: "What's new in Microsoft Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/devices/devices-release-notes"
    kind: "learn"
  - title: "Remotely update firmware and software on Teams phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/remote-update-teams-phones"
    kind: "learn"
  - title: "Manage updates for Teams Android devices in Pro Management Portal (PMP)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/androidupdatemanagementinpmp"
    kind: "learn"
  - title: "Teams Calling features"
    url: "https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "docs"
  - title: "When a specific phone receives the Teams app version with the new flow (manual update) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/teamworkdevice-updatesoftware?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-teams-copilot-summary-for-transferred-calls","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-line-key-configuration-on-teams-phone-devices-from-teams-admin-center-tac","calling-policy"]
controls:
  - governs: "Whether the new transfer flow is available, or the earlier flow kept, for a tenant or user"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the transfer flow at the time of writing (December 2026); the flow arrives with the Teams app update."
  - governs: "Whether automatic Android updates, which carry the new flow, roll out across the tenant for now"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Updates > Update management > Android updates > Pause updates"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/androidupdatemanagementinpmp"
    api: null
    note: "Pauses auto-update rollouts for all Android devices for two weeks, then updates resume. Mandatory updates to the minimum Admin Agent version are not pausable. Needs 'Global - Grant all'; logged as TenantUpdatesPaused."
  - governs: "When a specific phone receives the Teams app version with the new flow (manual update)"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams devices > Phones > device > Update > Manual updates"
      docs: "https://learn.microsoft.com/microsoftteams/phones/remote-update-teams-phones"
    api:
      kind: "graph"
      call: "POST /beta/teamwork/devices/{teamworkDeviceId}/updateSoftware"
      docs: "https://learn.microsoft.com/graph/api/teamworkdevice-updatesoftware?view=graph-rest-beta"
    note: "Global admin, Teams Service admin or Teams Device admin. The Graph beta teamworkDevice APIs were to be deprecated by November 2025 and unsupported after that date."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-07"
    note: "New briefing: redesigned call transfer flow on Teams phones, launched with the November 4, 2025 app version, and the update controls that decide when phones get it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: Admin Agent updates cannot be paused; PSTN transfers also need a PSTN connection and number; Teams admin center auto-updates stopped except for the Admin Agent; no-meter claim narrowed; audit-log step removed."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-25"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "f4624838d42d88ae570b94aea9004522"
---

## What's changing

Teams phones get a reworked flow for transferring a call. The roadmap item states that "new call controls and streamlined transitions" make transfers simpler for Teams Phone users on Android devices.

Microsoft Learn describes the change in one line of the [Teams devices release notes](https://learn.microsoft.com/microsoftteams/devices/devices-release-notes): the Teams phones app version 1449/1.0.94.2025325103 (Yealink, Poly, AudioCodes), dated November 4, 2025, brought a new call transfer flow with "streamlined actions for both touch and non-touch devices" for all users. The same release fixed the incoming call screen reappearing during a consult transfer.

The flow arrives with the Teams app update rather than a setting. Later releases build on it: the March 24, 2026 app version adds **Safe Transfer**, which rings the person transferring back when the recipient does not answer and can be turned on or off for each call with a toggle in the transfer flow.

The roadmap item is **Launched**, with a target of October CY2025, for General Availability on Android in Worldwide, GCC, GCC High and DoD. The release notes date the app version a month later, November 4, 2025.

## Why it matters

This is a change to a task that front-desk staff, receptionists and assistants do many times a day, on hardware they rarely get training for. Because the flow ships inside the Teams app and the app updates automatically by default, phones pick it up as the update reaches them, without an administrator turning anything on. Expect a short burst of "where has the button gone" calls to the service desk, and plan for it most on non-touch phones, where users rely on fixed keys.

The administrator's only lever is the update itself: which ring or phase a phone is in, pausing the rollout, or updating a phone by hand. Microsoft Learn documents no setting that switches the new flow off, so once a phone runs the new app version its users have the new flow.

## Risk assessment

**Data exposure**
- No change: Microsoft describes the update as a reworked transfer flow and documents no new data that the phone reads or sends.

**Security & identity**
- No change: who may transfer calls, and to PSTN numbers, is still decided by licensing (transfers to PSTN numbers require a Teams Phone licence, a PSTN connection and a phone number, per the Teams Calling features page), not by this update.

**Autonomy & actions**
- No change: transfers are still started by the person on the call. Safe Transfer, added in a later app version, rings that person back if the transfer is not answered; it is a per-call toggle in the transfer flow.

**Change & support**
- Users meet new transfer steps when their phone takes the app update, with no admin opt-in. Pausing Android updates in the Teams Rooms Pro Management portal holds the rollout for two weeks, after which updates resume automatically. Mandatory updates to the minimum Admin Agent version are not pausable.
- Learn documents no setting to revert to the earlier flow, so support has to coach users through the new one.

## Cost and licensing

Microsoft's [Teams Calling features](https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system) page lists call transfer with the Microsoft Teams Enterprise licence. Users do not need a Teams Phone licence to receive transferred calls from another user. Transfers to PSTN numbers require a Teams Phone licence, a PSTN connection and a phone number; the PSTN solution is separate from the Teams Phone licence. That page publishes no separate charge for the transfer flow, and the release notes name no licence for it.

Microsoft documents no separate meter for the redesigned transfer flow at the time of writing (December 2026). The indirect cost is user communication and service desk time while users learn the new steps.

## Scope

- **Users:** people who transfer calls on certified Teams phones running Teams app version 1449/1.0.94.2025325103 or later (the release notes name Yealink, Poly and AudioCodes), on touch and non-touch models.
- **Platforms:** Android, as the roadmap record lists.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists. The release notes say this app version is also available for GCC High and DoD. The Teams Calling features page lists transfer to voicemail mid call as not yet available in GCC High and DoD.
- **Rollout:** through the Teams app update. Automatic updates of Teams devices through the Teams admin center are not available in GCC High and DoD, where the page says organisations can update manually.
- **Roles:** managing phone updates in the Teams admin center needs Global admin, Teams Service admin or Teams Device admin. Pausing updates in the Pro Management portal needs a role with the 'Global - Grant all' permission, which Global administrator and Teams administrator hold by default.

## Governance guidance

### Before rollout
- Check which Teams app version a phone runs on its update pane in the Teams admin center (Teams devices > Phones > device > Update), and compare it with 1449/1.0.94.2025325103.
- Brief receptionists, assistants and other heavy transfer users on the new steps before their phones update, with extra attention to non-touch models.
- Confirm where your Android phone updates are managed now: Microsoft is moving update management from the Teams admin center to the Teams Rooms Pro Management portal.

### At rollout
- Pause Android updates for the tenant in the Pro Management portal (Updates > Update management > Android updates > Pause updates) if the new flow causes a problem, knowing updates resume automatically after two weeks and mandatory updates to the minimum Admin Agent version are not pausable.
- Update phones in GCC High and DoD by hand from the Teams admin center, as automatic updates there are not available.

### After rollout
- Tell users about the Safe Transfer toggle once their phones reach the March 24, 2026 app version.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the new transfer flow is available, or the earlier flow kept, for a tenant or user</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the transfer flow at the time of writing (December 2026); the flow arrives with the Teams app update.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether automatic Android updates, which carry the new flow, roll out across the tenant for now</strong><br><small>Tenant</small><br><small class="controls__note">Pauses auto-update rollouts for all Android devices for two weeks, then updates resume. Mandatory updates to the minimum Admin Agent version are not pausable. Needs 'Global - Grant all'; logged as TenantUpdatesPaused.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Updates › Update management › Android updates › Pause updates <a href="https://learn.microsoft.com/microsoftteams/rooms/androidupdatemanagementinpmp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>When a specific phone receives the Teams app version with the new flow (manual update)</strong><br><small class="controls__note">Global admin, Teams Service admin or Teams Device admin. The Graph beta teamworkDevice APIs were to be deprecated by November 2025 and unsupported after that date.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams devices › Phones › device › Update › Manual updates <a href="https://learn.microsoft.com/microsoftteams/phones/remote-update-teams-phones" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/teamwork/devices/{teamworkDeviceId}/updateSoftware</code> <a href="https://learn.microsoft.com/graph/api/teamworkdevice-updatesoftware?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No admin setting for the transfer flow itself is documented: the Teams calling policy reference (Set-CsTeamsCallingPolicy) has no transfer parameter at the time of writing (December 2026), and the release notes describe the flow as available to all users. The only control is over when the app update reaches a phone.

The two update pages disagree. The Teams admin center page still describes automatic update phases and a pause there; the Pro Management portal page says automatic app and firmware updates have moved to PMP, except that updates to the minimum required Admin Agent can still be delivered through Teams admin center, pauses must be set in the portal, and manual updates through the Teams admin center still work until that experience is retired. Confirming the move to portal update rings is irreversible.

The Microsoft Graph teamworkDevice device-management beta APIs, including the software update call, were to be deprecated by November 2025 and no longer supported after that date, so do not build new automation on them. Since November 19, 2026 admins can also assign a call transfer line key from the Pro Management portal ([release notes](https://learn.microsoft.com/microsoftteams/devices/devices-release-notes)).

## Open questions

- What exactly changed in the transfer steps on touch and on non-touch phones? Watch the Teams devices release notes and Teams phone support articles.
- Will Microsoft add a setting to keep the earlier transfer flow, or to set Safe Transfer on or off for users by default? Watch Message center and the Teams calling policy reference.
- Will the Teams Rooms Pro Management portal offer an API for pausing Android updates, now that the Graph teamworkDevice beta APIs are deprecated? Watch the Pro Management portal documentation.

<!-- rationale
risk: Low. The change reworks the on-screen steps for transferring a call on Teams phones; Microsoft describes no new data access, and who can transfer, and to where, is unchanged.
cost: Low. Microsoft lists call transfer with the Microsoft Teams Enterprise licence (transfers to PSTN numbers need a Teams Phone licence, a PSTN connection and a phone number) and publishes no charge for the new flow; the cost is user familiarisation.
impact: Medium. Everyone who transfers calls on a Teams desk phone notices, with receptionists and front-desk staff affected most.
-->

<!-- verifier-findings (2026-12-25, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: The redesign leaves who may transfer calls and to which destinations unchanged. | Found: Searched: Teams phone new call transfer flow licensing price meter data permissions; "Teams phone" "call transfer" "redesigned". Read devices-release-notes and Teams Calling features; neither compares transfer entitlements before and after the redesign. | Fix: Replace the Security & identity bullet with 'Transfers to PSTN numbers require a Teams Phone licence, a PSTN connection and a phone number, per the Teams Calling features page.' Remove ', and who can transfer, and to where, is unchanged' from the risk rationale.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Teams admin center > Teams devices > Phones > device > Update > Manual updates is the documented legacy route to the manual-update pane. | Found: Navigate to Teams Devices and then select Phones. Select one or more devices and then select Update. Under Manual updates, select Schedule if you want to schedule the update | Fix: Extend controls[2].ui.path and the rendered route to 'Teams devices > Phones > device > Update > Manual updates > update type > Update'. The existing route stops on the correct pane before choosing the software update. Identify this as a legacy TAC route with the retirement qualification described in the availability finding. | Source: https://learn.microsoft.com/microsoftteams/phones/remote-update-teams-phones
- [supported, minor] controls[2].ui; Governance guidance: Before rollout; Governance controls / availability: Manual phone updates through Teams admin center remain available until its device-management experience is retired. | Found: Yes, until the TAC device management experience is deprecated completely, admins can still apply manual updates via TAC. | Fix: Add https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1 to sources and qualify the TAC row and guidance: 'This is a legacy TAC route, available only until device management is retired. The migration guide schedules public-cloud phone retirement to complete December 15, 2026, and sovereign-cloud phone retirement January 30, 2027; as of December 25, 2026, the public-cloud date has passed.' The cited legacy update page still gives the TAC route, so report the documentation discrepancy rather than presenting it as an unqualified current route. | Source: https://learn.microsoft.com/microsoftteams/rooms/androidupdatemanagementinpmp
- [supported, minor] controls[2].api; Governance controls table / command: POST /beta/teamwork/devices/{teamworkDeviceId}/updateSoftware updates software on the selected Teams device. | Found: POST https://graph.microsoft.com/beta/teamwork/devices/0f3ce432-e432-0f3c-32e4-3c0f32e43c0f/updateSoftware Content-Type: application/json Content-length: 64 { "softwareType": "teamsClient", "softwareVersion": "1.0.96.22" } | Fix: Keep the call unchanged. Append to controls[2].note and the rendered note: 'The request body sets softwareType to teamsClient and softwareVersion to the available Teams app version to install.' | Source: https://learn.microsoft.com/graph/api/teamworkdevice-updatesoftware?view=graph-rest-beta
-->
