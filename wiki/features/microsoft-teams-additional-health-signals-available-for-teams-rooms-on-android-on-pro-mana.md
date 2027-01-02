---
title: "Microsoft Teams Rooms on Android: new health signals in the Pro Management portal"
slug: "microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana"
roadmapId: 566856
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android devices now report storage, calendar sync and secondary display health signals to the Pro Management portal. Admins get new incidents to triage and route; Microsoft has not stated whether the signals are on by default."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams Rooms licences page includes Microsoft Teams Rooms Pro Management in Teams Rooms Pro, not in Teams Rooms Basic, and says devices without Pro or Premium licences lose access to pro management capabilities. No price specific to these signals is published."
audiences: ["m365-admin","service-owner"]
tags: ["teams","teams-rooms","pro-management-portal","monitoring","admin-controls","android","servicenow"]
sources:
  - title: "Microsoft 365 Roadmap 566856"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566856"
    kind: "roadmap"
  - title: "Health signals"
    url: "https://learn.microsoft.com/microsoftteams/rooms/signals"
    kind: "learn"
  - title: "Signal settings"
    url: "https://learn.microsoft.com/microsoftteams/rooms/signal-settings"
    kind: "learn"
  - title: "Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal"
    kind: "learn"
  - title: "Teams Rooms Pro Management Portal Incident Notification Webhook Integration"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pmp-incident-webhook-integration"
    kind: "learn"
  - title: "ServiceNow Incident Integration for Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/microsoft-teams-rooms-configure-servicenow"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
videos: []
related: ["microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-byod-space-peripheral-health-signals-and-reports-in-the-pro-management-por","microsoft-teams-enhanced-issue-detection-in-teams-rooms-on-windows-and-auto-remediation-wi","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p"]
controls:
  - governs: "Which health signals are enabled for all applicable devices"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Signals > signal > Disable"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/signal-settings"
    api: null
    note: "The same page also offers Enable and Reset to default. Disabling closes active tickets for the signal. Entra roles with Modify on Settings -> Signals: Global Administrator, Teams Administrator."
  - governs: "Which incidents are sent to an outside system by webhook"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Integrations > Create Incident Webhook > General > Event Subscription > Room group selection > Signals selection"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/pmp-incident-webhook-integration"
    api: null
    note: "Roles: Teams Rooms Pro Manager, Teams Administrator, Microsoft 365 Global Administrator. Up to 10 integrations per portal; Commercial and GCC only. The wizard selects device types, ticket states, severities, room groups and signals."
  - governs: "Whether incidents create ServiceNow tickets"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > ServiceNow > Do you want to enable ServiceNow?"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/microsoft-teams-rooms-configure-servicenow"
    api: null
    note: "Commercial Cloud only; needs an assigned Service Administrator role. The form needs a passing Test before Submit, then the enable toggle."
confidence: "medium"
created: "2026-11-22"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:04:54"
changes:
  - date: "2026-11-22"
    note: "New briefing: three Android health signals (Calendar sync, Storage health, Secondary display health) are documented in the Pro Management portal; network and Teams meeting app signals are not yet listed for Android."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 78 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Correction: licensing set to included (Teams Rooms Pro) with the published entitlement wording, default-state wording aligned with unknown, health-impact wording narrowed to Learn's descriptions, control paths extended, per-device suppression step removed from the checklist."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 85 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Correction: removed the 'portal-only' conclusion, extended the webhook path and noted the Add incident webhook label, and removed the role-membership checklist bullet."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 96 statements confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 95 statements confirmed"
  - date: "2026-12-17"
    note: "Status moved to Launched; re-checked the signal, licensing and integration pages, added how each severity affects room health, and corrected webhook availability to Commercial and GCC."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 117 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 117
  confirmed: 114
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "03e368948cd2db5843bc6191eee5c965"
---

## What's changing

Teams Rooms on Android devices now report more health signals to the Teams Rooms Pro Management portal (PMP), the portal in which Teams Rooms Pro customers monitor their room devices. The roadmap item names storage health, the Teams meeting app, calendar sync, secondary display health and network, and states that PMP will automatically generate actionable alerts and support ticket creation workflows when it detects an issue.

Microsoft's Health signals page lists three of these for Android at the time of writing (December 2026). **Calendar sync** (Critical) and **Storage health** (Important) appear on both the Android (Video bar) and Android (Touch Console) tabs; **Secondary display health** (Warning) appears on the video bar tab only. The Android tabs list no signal named Network or Teams meeting app: Network, Meeting app version and Meeting app (heartbeat) appear on the Windows tab only.

When a signal activates, the portal creates an incident with a unique incident ID. Calendar sync is polled every 5 minutes with a 30-minute watching period; Storage health and Secondary display health are polled every 120 minutes, also with a 30-minute watching period. When the underlying property returns to a healthy state the ticket is marked resolved, and it is closed if the signal stays healthy for 7 consecutive days.

The roadmap record shows the item as Launched, General Availability, with a target of November CY2026, for Worldwide (Standard Multi-Tenant) on Android. No Message Center post was supplied for this item.

## Why it matters

These signals turn faults that room users would otherwise report into portal incidents. Microsoft's page says a Calendar sync failure can leave scheduled meetings missing or out of date on the room, and that insufficient storage can prevent operating system and Teams app updates and affect device stability or meeting reliability. The webhook data dictionary says Critical and Important incidents mark the room as unhealthy in the portal and Warning incidents do not, so Calendar sync and Storage health failures will change an Android room's health status, while Secondary display health will not.

Microsoft has not stated whether the new signals are enabled on arrival. Decide now who triages Android room incidents and whether they should flow into ServiceNow or a webhook, so that new incidents have an owner if they appear.

## Risk assessment

**Data exposure**

- Incident data leaves the portal through an integration you set up. The incident notification webhook sends incident details to an endpoint you choose, and its data dictionary includes the device display name, hostname and the resource account user principal name (roomAccount). Microsoft says customers host their own endpoint and that Microsoft isn't responsible for data transferred to it. Check which device types, room groups and signals each subscription sends.

**Security & identity**

- Changing signal settings needs the Settings -> Signals permission. The Entra built-in roles table ticks View and Modify for Global Administrator and Teams Administrator, and not for Teams Devices Administrator or Global Reader. Check who holds those roles before the new signals are enabled or disabled tenant-wide.

**Autonomy & actions**

- Microsoft says some signals support automatic diagnostics or remediation workflows after activation. The Android descriptions of Calendar sync, Storage health and Secondary display health mention no remediation; confirm before relying on a room fixing itself.

**Change & support**

- Expect new incidents on Android rooms, especially Calendar sync (Critical) and Storage health (Important), which mark the room unhealthy. A ServiceNow or webhook route that subscribes to Android devices will carry the extra volume.
- Disabling a signal in Settings > Signals turns it off for all applicable devices and closes its active tickets; Microsoft says tickets closed through disabling can't be reactivated.

## Cost and licensing

**Licence.** Microsoft's [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) lists Microsoft Teams Rooms Pro Management in the Teams Rooms Pro service plan and not in Teams Rooms Basic. Its feature comparison lists Peripheral health management, Custom health alerts and ITSM integration under Pro only, and Pro Management Portal enrollment and inventory under both. The same page says devices without Pro or Premium licences lose access to the pro management capabilities until valid licences are assigned, and that Teams Rooms devices should only be assigned Teams Rooms Basic or Teams Rooms Pro licences (legacy licences are also valid). The [portal page](https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal) says generating incidents is available with a Teams Rooms Pro or Teams Shared Device license.

**Meter.** The Health signals page publishes no separate price or meter for these signals at the time of writing.

**Indirect costs.** Admin time to triage incidents and to maintain ServiceNow or webhook integrations, and the hosting of any webhook endpoint, which Microsoft says customers host themselves.

## Scope

- **Record:** Worldwide (Standard Multi-Tenant), Android, General Availability.
- **Devices:** Calendar sync and Storage health are listed for Teams Rooms on Android video bars and touch consoles; Secondary display health for video bars only. The Android (Teams panel) tab lists none of the three.
- **Licences:** rooms need Teams Rooms Pro for Pro Management capabilities (see Cost and licensing).
- **Roles:** the portal accepts the Entra roles Global Administrator, Teams Administrator, Teams Device Administrator and Global Reader, and its own roles Teams Rooms Pro Manager, Site Lead and Site Technician. Microsoft says a Teams Administrator or Teams Devices Administrator assigned to an administrative unit can't access the portal.
- **Integrations:** the incident webhook is available in Commercial and GCC, not in GCC-High or DoD and not in the Teams Rooms Multitenant Management Portal; the ServiceNow integration is available in the Commercial Cloud only.

## Governance guidance

### Before rollout

- Check which Android rooms hold Teams Rooms Pro licences, using the License Type column in the portal's Rooms or Inventory view.
- Identify which Android rooms are video bars and which are touch consoles, because Secondary display health is listed for video bars only.
- Decide where Critical and Important incidents should go: the portal, the ServiceNow integration (Settings > ServiceNow) or an incident notification webhook (Settings > Integrations).

### At rollout

- Open Settings > Signals in the Pro Management portal and check that Calendar sync, Storage health and Secondary display health are listed for Android devices and in the signal state you want.
- Include the Android device types and the three signals in any webhook subscription that should carry them.
- Test a ServiceNow configuration before relying on it; the form requires a passing Test before it can be submitted.

### After rollout

- Review incident volume per signal, and disable a signal only if it is not useful, since disabling closes its active tickets for all applicable devices.
- Brief room support on what each signal means, using the descriptions on the Health signals page.
- Check the Health signals page again for the Network and Teams meeting app signals the roadmap names for Android.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which health signals are enabled for all applicable devices</strong><br><small>Tenant</small><br><small class="controls__note">The same page also offers Enable and Reset to default. Disabling closes active tickets for the signal. Entra roles with Modify on Settings -&gt; Signals: Global Administrator, Teams Administrator.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Signals › signal › Disable <a href="https://learn.microsoft.com/microsoftteams/rooms/signal-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which incidents are sent to an outside system by webhook</strong><br><small>Tenant</small><br><small class="controls__note">Roles: Teams Rooms Pro Manager, Teams Administrator, Microsoft 365 Global Administrator. Up to 10 integrations per portal; Commercial and GCC only. The wizard selects device types, ticket states, severities, room groups and signals.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Integrations › Create Incident Webhook › General › Event Subscription › Room group selection › Signals selection <a href="https://learn.microsoft.com/microsoftteams/rooms/pmp-incident-webhook-integration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether incidents create ServiceNow tickets</strong><br><small>Tenant</small><br><small class="controls__note">Commercial Cloud only; needs an assigned Service Administrator role. The form needs a passing Test before Submit, then the enable toggle.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › ServiceNow › Do you want to enable ServiceNow? <a href="https://learn.microsoft.com/microsoftteams/rooms/microsoft-teams-rooms-configure-servicenow" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Signal settings apply to all applicable devices; they are not a per-room control. Microsoft's portal page describes a separate Suppress ticket function on a room's Status tab that silences notifications about one signal on that device. Microsoft Learn documents no API or PowerShell for signal settings, the ServiceNow integration or webhook subscriptions at the time of writing (December 2026).

The webhook route is limited to the Teams Rooms Pro Manager, Teams Administrator and Microsoft 365 Global Administrator roles and to 10 integrations per portal. The ServiceNow integration requires an assigned Service Administrator role.

## Open questions

- Will Network and Teams meeting app signals be added to the Android tabs of the Health signals page? The roadmap names them; the page lists neither for Android today.
- Are Calendar sync, Storage health and Secondary display health enabled on arrival, and what is each one's default value in Settings > Signals?
- Does any of the three Android signals run automatic diagnostics or remediation, and what does it change on the device?
- Will Microsoft document an API for signal settings and incident integrations? Watch the Signal settings page and Message center.

<!-- rationale
risk: Low. The change adds admin-side health monitoring and incidents in the Pro Management portal; it does not change what meeting participants see or what the room device can do.
cost: Low. Pro Management is part of the Teams Rooms Pro licence rooms already need for it; the known cost is admin time to triage incidents and maintain integrations. No price specific to these signals is published.
impact: Low. Room administrators and IT support see the new signals and incidents; meeting participants are not described as affected.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Scope: Integrations / availability: The incident webhook is available in GCC. | Found: Only available in Commercial and Government Community Cloud (GCC). | Fix: Append to controls[1].note and the Scope webhook sentence: "The webhook guide lists Commercial and GCC, but the Teams Device feature comparison marks Webhook Incident Integration unavailable for both Windows and Android in its GCC tab." Cite https://learn.microsoft.com/microsoftteams/rooms/teams-devices-feature-comparison#tab/GCC. | Source: https://learn.microsoft.com/microsoftteams/rooms/pmp-incident-webhook-integration
- [supported, minor] controls[2].note; Governance controls / role: The ServiceNow integration article requires an assigned Service Administrator role. | Found: You must have an assigned Service Administrator role. | Fix: Replace the ServiceNow role wording in controls[2].note and Governance controls with: "The ServiceNow article names an assigned Service Administrator role; the portal RBAC table instead lists Global Administrator and Teams Administrator with View and Modify for Settings > ServiceNow." Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/microsoft-teams-rooms-configure-servicenow
- [supported, minor] controls[1].ui; Governance controls; Governance guidance / admin-path: The webhook path is Settings > Integrations > Create Incident Webhook > General > Event Subscription > Room group selection > Signals selection in the Pro Management portal. | Found: select Settings then Integrations. ... Select Create Incident Webhook. ... Under General ... Event Subscription ... Room group selection ... Signals selection | Fix: Keep the supported path and append to controls[1].note: "The webhook authentication guide calls the create button 'Add incident webhook' and names the endpoint step 'Endpoint configuration'." Cite https://learn.microsoft.com/microsoftteams/rooms/pmp-webhook-auth. Fields and Next buttons need not be added to the path. | Source: https://learn.microsoft.com/microsoftteams/rooms/pmp-incident-webhook-integration
- [unsupported, minor] rationale: risk / behaviour: The change does not change what meeting participants see. | Found: Searched: Teams Rooms Android Storage health remediation device participants; read roadmap record, signals and managed-meeting-rooms-portal. They describe monitoring and incidents but do not state that participant-facing behavior is unchanged. | Fix: Remove "it does not change what meeting participants see or what the room device can do" from the risk rationale. Retain: "Low. The change adds admin-side health monitoring and incidents in the Pro Management portal."
- [unsupported, minor] rationale: risk / behaviour: The change does not change what the room device can do. | Found: Searched: Teams Rooms Android Storage health remediation device participants; read roadmap record, signals and managed-meeting-rooms-portal. None promises unchanged device capabilities; the Android descriptions do not specify any remediation. | Fix: Remove "it does not change what meeting participants see or what the room device can do" from the risk rationale. Retain: "Low. The change adds admin-side health monitoring and incidents in the Pro Management portal."
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The licensing-inventory checklist check has no corresponding control row. | Found: Checklist: "Check which Android rooms hold Teams Rooms Pro licences, using the License Type column". Controls table: signal enablement, webhook incident subscriptions and ServiceNow enablement only. | Fix: Remove the Before rollout bullet "Check which Android rooms hold Teams Rooms Pro licences, using the License Type column in the portal's Rooms or Inventory view." Do not add a control row.
-->
