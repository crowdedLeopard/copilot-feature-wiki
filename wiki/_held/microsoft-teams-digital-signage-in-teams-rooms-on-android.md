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
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 74
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "ddf97f22e5039d58f2b0cdd02fd0b1e2"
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
- No change: signage displays content on idle screens and takes no actions.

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
- Recheck assignments with **Export all**, allowing for its two-hour delay.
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

All signage settings live in the Teams Rooms Pro Management portal. Tenant-level settings (enable, sources, defaults, preferences) need the **Digital signage tenant management** permission; per-room settings need **Digital signage room management**, which selects from the sources already added to the tenant. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph API for signage settings at the time of writing (December 2026); the Graph beta `teamworkDevice` device management APIs are marked for deprecation. Once a provider source is assigned, which content plays is managed in the provider's own system, not in the portal.

## Open questions

- When will digital signage be supported on Cisco devices running Teams Rooms on Android? Watch the known issues table on the Learn digital signage page.
- When will the sleep-mode issue on affected Android models be fixed, and which models are affected? Learn does not list them.
- Will signage come to GCC, GCC High and DoD tenants, or to the Multitenant Management portal used by partners?
- Will Microsoft publish an API or PowerShell support for bulk signage configuration in the Pro Management portal?

<!-- rationale
risk: Low. Signage stays off until an admin enables it and assigns a source; the main exposure is that Appspace or XOGO receive each assigned room name and email address, and some Android models do not go into sleep mode.
cost: Low. Learn lists a Teams Rooms Pro licence on the room resource account as a prerequisite; Appspace and XOGO need a separate subscription, priced by the provider.
impact: Low. Only rooms an admin assigns signage to change; people in those rooms see signage on the idle display and tap the console to return to the home screen.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Signage takes no actions. | Found: Searched: 'Teams Rooms digital signage autonomous actions web content scripts configuration only Pro Management portal'; opened Configure digital signage on Teams Rooms and its release notes. Neither states that signage takes no actions. | Fix: Replace 'No change: signage displays content on idle screens and takes no actions.' with 'Signage displays content on idle screens.'
- [unsupported, major] Governance controls / behaviour: All signage settings live in the Teams Rooms Pro Management portal. | Found: Searched: 'Teams Rooms digital signage autonomous actions web content scripts configuration only Pro Management portal'; read digital-signage, release-note passages and Graph configuration references. They document portal configuration but do not state this universal exclusivity. | Fix: Replace 'All signage settings live in the Teams Rooms Pro Management portal.' with 'Microsoft documents signage configuration in the Teams Rooms Pro Management portal.'
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The unqualified low cost rating means indirect costs only, despite the rationale naming separate provider subscriptions. | Found: cost: "low" Cost rationale: 'Appspace and XOGO need a separate subscription, priced by the provider.' The standard defines low as 'indirect cost only: admin time, communications, training.' | Fix: Keep cost low only by qualifying its rationale: 'Low for web URL deployments using existing Teams Rooms Pro licences: admin setup and content production. Appspace and XOGO deployments require a separate provider subscription, with pricing supplied by the provider.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks readers to inspect Export all, but the controls table has no reporting row for it. | Found: Checklist: 'Recheck assignments with Export all, allowing for its two-hour delay.' The six table rows cover tenant enablement, sources, room settings, screen timeout, roles and signage health, not Export all. | Fix: The 'Recheck assignments with Export all' checklist step has no corresponding table row. Replace that bullet with 'Recheck each device at Rooms > device > Settings > Digital signage to view its latest settings.' This uses the existing per-device control row.
- [supported, minor] Scope; Open questions / behaviour: The Multitenant Management portal is used by partners to manage customers. | Found: Multitenant management (MTM) in the Teams Rooms Pro Management helps partner organizations manage multiple customers in one place with their own domain credentials. | Fix: Add 'Multitenant customer management for partners' at https://learn.microsoft.com/microsoftteams/rooms/multi-tenant-management-partner to sources to support the reference to the portal being used by partners. | Source: https://learn.microsoft.com/microsoftteams/rooms/multi-tenant-management-partner
-->
