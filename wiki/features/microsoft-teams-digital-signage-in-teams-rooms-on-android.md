---
title: "Microsoft Teams Rooms on Android: digital signage on idle front-of-room displays"
slug: "microsoft-teams-digital-signage-in-teams-rooms-on-android"
roadmapId: 548647
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android can show digital signage on front-of-room displays when idle, set up in the Teams Rooms Pro Management portal. Nothing shows until an admin enables signage, adds a source and assigns it to rooms."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included with Teams Rooms Pro: the roadmap item says so, and Learn's digital signage prerequisites list a Teams Rooms Pro licence assigned to the resource accounts signed in to the devices. Appspace and XOGO require a separate subscription from the provider."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","digital-signage","pro-management-portal","android","teams","third-party-apps"]
sources:
  - title: "Configure digital signage on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
  - title: "Multitenant customer management for partners"
    url: "https://learn.microsoft.com/microsoftteams/rooms/multi-tenant-management-partner"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 548647"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548647"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-digital-signage-support-for-teams-panels","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana","microsoft-teams-improved-device-settings-experience-on-teams-rooms-on-android"]
controls:
  - governs: "Whether digital signage is enabled for the tenant"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Digital signage > Digital signage"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Needs the Digital signage tenant management permission (Global Admins and Teams Rooms Pro Managers by default)."
  - governs: "Which content sources signage can use (Appspace, XOGO or a web URL)"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Digital signage > Add source"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Providers receive the room name and room email address of devices assigned to them."
  - governs: "Whether signage is on for an individual room, and its source and settings"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > device > Settings > Digital signage > Digital signage"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Per device. The device must be online, connected and signed in for settings to apply."
  - governs: "Whether idle displays follow the operating system's screen timeout during signage"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Digital signage > Preferences > Allow screen timeout when device is idle"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Tenant default. Learn separately reports that some Android models do not go into sleep mode when signage is enabled."
  - governs: "Which admins can manage digital signage, and for which rooms or device groups"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > Create role > Role permissions > Digital signage room management: Modify"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "The same step offers Digital signage tenant management: View, Modify. Scope is set under Assign scope."
  - governs: "Health of signage from a third-party provider on a device"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > device > Status > Show all signals > Display > Digital signage"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Not available for devices with a web URL (custom) source."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-06"
    note: "New briefing: digital signage on Teams Rooms on Android, with the Pro Management portal settings, Teams Rooms Pro licensing and known Android limitations."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 78 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after the independent check: qualified the cost rationale for provider subscriptions, narrowed the autonomy and portal-only statements, replaced the Export all checklist step and cited the partner multitenant page."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 90 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 91 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 88 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 88
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8726de93ae91939219ac462a4dfe4456"
---

## What's changing

Teams Rooms on Android devices can now show digital signage (full-screen content such as company news, how-to guides and upcoming events) on the front-of-room display while the room is not in use for a meeting or presentation. This brings Android rooms the signage that Teams Rooms on Windows already has. Tapping the touch console returns the room to its home screen, and an admin can choose to show the Teams info banner (room name and calendar preview) alongside the content.

Signage is configured in the Teams Rooms Pro Management portal, at tenant level and per room or device group. Sources are either a supported third-party provider (Appspace or XOGO) or a web URL. Nothing appears until an admin turns on **Digital signage** for the tenant, adds a source and assigns it to devices, and signage mode activates only when content is available for the device; otherwise the room stays on its home screen.

The roadmap item is **Launched** (General Availability), with a target of April CY2026, for Worldwide (Standard Multi-Tenant) on Android. The Teams Rooms release notes list digital signage in Teams Rooms on Android version 1449/1.0.96.2026087210 (April 2026), and Learn names that version as the minimum for Android devices.

## Why it matters

Signage turns meeting-room screens into a communications channel, so whoever runs the room estate now decides what content appears in every room and which outside services supply it. The decisions are content ownership (who manages the Appspace or XOGO channel, or the web page behind a URL source), which rooms get it, and whether the screens should stay lit. If nobody acts, nothing changes: signage needs an admin to enable it and assign a source.

Two practical points matter for Android estates. Learn reports that some Teams Rooms on Android models do not go into sleep mode when signage is enabled, with no workaround, and that signage is not yet available on Cisco devices running Teams Rooms on Android. Check your device models before turning it on widely.

## Risk assessment

**Data exposure**
- Learn states that supported third-party providers receive the room name and room email address for devices assigned to their service. Assign a provider only to rooms whose names and addresses you are content to share with it.
- A web URL source must load without authentication in an InPrivate window, so the page must be reachable without signing in; SharePoint and OneDrive for Business URLs are not supported as sources.

**Security & identity**
- By default, Microsoft 365 Global Admins and Teams Rooms Pro Managers hold both signage permissions. Delegate signage to narrower roles in the portal's role-based access control rather than handing out either of those.
- Assigning a provider source automatically registers the device with that provider's content management system; content is then managed there, outside Microsoft's portal.

**Autonomy & actions**
- Signage displays content on idle screens.

**Change & support**
- On some Teams Rooms on Android and Teams panel models, devices do not go into sleep mode when signage is enabled, and Learn gives no workaround.
- Learn notes that with **Apply now**, settings for a room in use are retried at the maintenance window, and that the **Export all** report lags changes by two hours.
- Content problems are supported by the provider first; Microsoft support covers configuration in the Pro Management portal.

## Cost and licensing

**Licence.** The roadmap item says the feature is included with Teams Rooms Pro, and the prerequisites on Learn's *Configure digital signage on Teams Rooms* page list a Teams Rooms Pro licence assigned to the resource accounts signed in to the devices, plus access to the Teams Rooms Pro Management portal.

**Third-party providers.** Learn states that the supported providers (Appspace and XOGO) require a separate subscription, and directs customers to the provider for licensing and pricing.

**Indirect costs.** Admin time to set up sources, roles and assignments; content production; and, on affected Android models, screens that stay on because they do not sleep.

**Not yet published.** Microsoft publishes no separate meter or charge for signage itself.

## Scope

- **Devices:** Teams Rooms on Android at version 1449/1.0.96.2026087210 or later. Learn states signage is not available on Cisco devices for Teams Rooms on Android or Teams panels.
- **Licence:** Teams Rooms Pro on the room's resource account.
- **Roles:** Global Admins and Teams Rooms Pro Managers by default; custom roles with **Digital signage tenant management** or **Digital signage room management** permissions can be created and scoped to rooms, devices or device groups.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). Learn states signage is not yet available in GCC, GCC High or DoD, nor in the Multitenant Management portal (MTMA).
- **Prerequisites for settings to apply:** the device must be online, connected and signed in to the Teams Rooms app.
- **Related:** signage on Teams panels is covered in [its own briefing](/features/microsoft-teams-digital-signage-support-for-teams-panels/).

## Governance guidance

### Before rollout
- Check which Android room devices are Cisco models, which Learn lists as unsupported, and which run version 1449/1.0.96.2026087210 or later.
- Confirm each target room's resource account holds a Teams Rooms Pro licence.
- Decide who owns signage content and whether to use Appspace, XOGO or a web URL, and get privacy sign-off for sharing room names and email addresses with a provider.
- Create a Pro Management portal role with only the digital signage permissions needed, scoped to the rooms or device groups that team manages.

### At rollout
- Turn on **Digital signage** under Settings in the Pro Management portal and add the approved sources.
- Assign signage to a pilot device group first, choosing a maintenance-window apply where rooms are busy.
- Set **Allow screen timeout when device is idle** to match your power and screen-burn policy, and test whether pilot Android models still sleep.

### After rollout
- Watch the **Digital signage** health signal and **Incidents** for provider-sourced rooms; it is not available for web URL sources.
- Recheck each device at Rooms > device > Settings > Digital signage to view its latest settings.
- Review the known issues on Learn for fixes to the sleep-mode and Cisco limitations before extending signage further.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether digital signage is enabled for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Digital signage tenant management permission (Global Admins and Teams Rooms Pro Managers by default).</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Digital signage › Digital signage <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which content sources signage can use (Appspace, XOGO or a web URL)</strong><br><small>Tenant</small><br><small class="controls__note">Providers receive the room name and room email address of devices assigned to them.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Digital signage › Add source <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether signage is on for an individual room, and its source and settings</strong><br><small class="controls__note">Per device. The device must be online, connected and signed in for settings to apply.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › device › Settings › Digital signage › Digital signage <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether idle displays follow the operating system's screen timeout during signage</strong><br><small>Tenant</small><br><small class="controls__note">Tenant default. Learn separately reports that some Android models do not go into sleep mode when signage is enabled.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Digital signage › Preferences › Allow screen timeout when device is idle <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which admins can manage digital signage, and for which rooms or device groups</strong><br><small class="controls__note">The same step offers Digital signage tenant management: View, Modify. Scope is set under Assign scope.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Create role › Role permissions › Digital signage room management: Modify <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Health of signage from a third-party provider on a device</strong><br><small class="controls__note">Not available for devices with a web URL (custom) source.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › device › Status › Show all signals › Display › Digital signage <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents signage configuration in the Teams Rooms Pro Management portal. Tenant-level settings (enable, sources, defaults, preferences) need the **Digital signage tenant management** permission; per-room settings need **Digital signage room management**, which selects from the sources already added to the tenant. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph API for signage settings at the time of writing (December 2026); the Graph beta `teamworkDevice` device management APIs are marked for deprecation. Once a provider source is assigned, which content plays is managed in the provider's own system, not in the portal.

## Open questions

- When will digital signage be supported on Cisco devices running Teams Rooms on Android? Watch the known issues table on the Learn digital signage page.
- When will the sleep-mode issue on affected Android models be fixed, and which models are affected? Learn does not list them.
- Will signage come to GCC, GCC High and DoD tenants, or to the Multitenant Management portal used by partners?
- Will Microsoft publish an API or PowerShell support for bulk signage configuration in the Pro Management portal?

<!-- rationale
risk: Low. Signage stays off until an admin enables it and assigns a source; the main exposure is that Appspace or XOGO receive each assigned room name and email address, and some Android models do not go into sleep mode.
cost: Low for web URL deployments using existing Teams Rooms Pro licences: admin setup and content production. Appspace and XOGO deployments require a separate provider subscription, with pricing supplied by the provider.
impact: Low. Only rooms an admin assigns signage to change; people in those rooms see signage on the idle display and tap the console to return to the home screen.
-->
