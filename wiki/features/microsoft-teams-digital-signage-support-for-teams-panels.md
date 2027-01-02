---
title: "Microsoft Teams panels: show digital signage on idle panels"
slug: "microsoft-teams-digital-signage-support-for-teams-panels"
roadmapId: 558852
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Idle Teams panels can now show digital signage, set up in the Teams Rooms Pro Management portal. Panels show nothing until an admin turns signage on and changes the panel setting from its default of No."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Teams and Surface Devices"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's August 2026 Teams devices release notes say the feature is included with a Teams Rooms Pro licence or a Teams Shared Space licence. Third-party signage providers require a separate subscription, priced by the provider."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-panels","digital-signage","teams-rooms","pro-management-portal","teams"]
sources:
  - title: "Configure digital signage on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    kind: "learn"
  - title: "What's new in Microsoft Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/devices/devices-release-notes"
    kind: "learn"
  - title: "Microsoft Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/teams-panels"
    kind: "learn"
  - title: "Overview of Microsoft Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/overview-teams-panels"
    kind: "learn"
  - title: "teamworkDevice resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdevice?view=graph-rest-beta"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558852"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558852"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-hide-organizer-name-in-calendar-view-on-teams-panels","microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana","microsoft-teams-analytics-for-desk-utilization-on-teams-pro-management-portal"]
controls:
  - governs: "Whether digital signage is enabled for the tenant"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Digital signage > Digital signage"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Requires the digital signage tenant management permission (Global Administrators and Teams Rooms Pro Managers by default)."
  - governs: "Whether signage shows on Teams panels, front-of-room displays or panels only"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Digital signage > Preferences > Show signage on Teams panels"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Values: Yes, No (default), Show only on Teams panels. Preferences is on the digital signage tenant management page."
  - governs: "Which content sources signage can show (Appspace, XOGO or a web URL)"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Digital signage > Add source"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Third-party providers receive the room name and room email address of assigned devices."
  - governs: "Whether signage is on for an individual panel, and its source and settings"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > device > Settings > Digital signage > Digital signage"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/digital-signage"
    api: null
    note: "Per device. The device must be online and signed in for settings to apply."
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
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-11-29"
    note: "New briefing: digital signage on idle Teams panels, with the Pro Management portal settings, licensing and known device issues."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 71 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 88 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 94 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 101 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 89 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 86
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "174f2503d43960b042d95414354f0a57"
---

## What's changing

Teams panels (the small booking screens mounted outside meeting rooms) can now show digital signage while they are idle, similar to the signage Teams Rooms front-of-room displays already support. Microsoft's guidance says panels outside rooms "can also show signage with their own display behaviors".

Signage is set up in the Teams Rooms Pro Management portal. An admin turns on **Digital signage** for the tenant, adds a signage source (Appspace, XOGO or a web URL), and assigns it to devices or device groups. A tenant preference, **Show signage on Teams panels**, then decides whether panels take part: **Yes** shows signage on panels as well as on front-of-room displays, **No** (the default) keeps it off panels, and **Show only on Teams panels** shows it on panels alone. Signage starts after the device has been idle for the activation timer (default 1 minute) and leaves a panel a set time before a scheduled meeting (default 5 minutes for panels). On panels the Teams info banner, with the room name and calendar preview, stays visible beside the signage even when **Show Teams info banner** is turned off. If no content is available for a device, it stays on its home screen rather than showing a blank screen.

Panels need app version 1449/1.0.97.2026286706 or later, which Microsoft's release notes list under August 2026. The roadmap item is Launched, in General Availability, with a target of August CY2026, for Worldwide (Standard Multi-Tenant) on Android and Teams and Surface Devices.

## Why it matters

Panels sit in corridors and outside bookable spaces, so whatever source an admin assigns is seen by everyone who passes, including visitors. The decision is therefore about content ownership: who chooses the source, who can change what a third-party provider plays, and whether a web page shown on a panel is suitable for public areas. Microsoft states that whoever adds a source is responsible for the content and for meeting the organisation's privacy and compliance requirements.

If nobody acts, panels do not show signage: the panel setting defaults to **No**, and Microsoft's setup steps start with an admin turning signage on for the tenant. Tenants that already run signage on Teams Rooms displays should agree panel content before changing the preference, because **Yes** shows signage on panels in addition to front-of-room displays.

## Risk assessment

**Data exposure**
- Supported third-party providers receive the room name and room email address of each device assigned to them. Check that sharing room mailbox addresses with Appspace or XOGO is acceptable before assigning panels to them.
- A web URL source must load without authentication from the resource account, and SharePoint and OneDrive for Business URLs are not supported, so internal intranet pages that need sign-in cannot be used. Anything published on a reachable URL is shown in public areas.
- On panels the Teams info banner (room name and calendar preview) stays on screen during signage even with **Show Teams info banner** turned off.

**Security & identity**
- Global Administrators and Teams Rooms Pro Managers hold both digital signage permissions by default. Custom Pro Management portal roles can grant **Digital signage tenant management** or **Digital signage room management** to other admins, scoped to rooms, devices or device groups.

**Autonomy & actions**
- No change: signage is displayed content; the panel takes no new actions. Content from a third-party provider is managed in that provider's content management system once a device is registered there.

**Change & support**
- On some Teams Rooms on Android and Teams panel models, devices with signage enabled do not go into sleep mode as expected, and Microsoft lists no workaround.
- Signage is not available on Cisco devices for Teams panels.
- Content designed for front-of-room screens may not be legible on a panel's smaller screen.

## Cost and licensing

**Licence.** Microsoft's Teams devices release notes for August 2026 say the feature "is included with a Teams Rooms Pro license or a Teams Shared Space license". The Teams panels planning page says each panel needs a Teams Rooms Pro licence or a Teams Shared Device licence. The digital signage page's prerequisites list a Teams Rooms Pro licence on the resource accounts signed in to Teams Rooms devices and access to the Pro Management portal.

**Meter.** Microsoft documents no meter for digital signage.

**Indirect costs.** Appspace and XOGO "require a separate subscription"; Microsoft refers customers to the provider for licensing and pricing. A web URL source avoids that subscription but needs a site that allows embedding from https://teams.microsoft.com/. Expect time from whoever produces content to make versions sized for panel screens.

## Scope

- **Devices:** Teams panels on app version 1449/1.0.97.2026286706 or later that appear in the Pro Management portal; the portal shows Teams Shared Device or Pro licensed panels in its **Rooms** and **Inventory** pages. Cisco devices are not supported yet.
- **Who configures:** Global Administrators and Teams Rooms Pro Managers by default, or admins given the digital signage permissions through a custom role.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The digital signage page says signage is not yet available in GCC, GCC High or DoD, or in the Multitenant Management portal.
- **Applying settings:** the device must be online, connected and signed in to the Teams panel app for settings to apply.

## Governance guidance

### Before rollout
- Decide who owns signage content for panels and give them a scoped Pro Management portal role with **Digital signage room management** rather than Teams Rooms Pro Manager.
- Check with privacy or compliance owners that Appspace or XOGO may receive room names and room email addresses before assigning panels to them.
- Confirm that each web URL source loads without sign-in and allows https://teams.microsoft.com/ in its Content-Security-Policy frame-ancestors directive.
- Test your panel models for the documented sleep-mode issue, and exclude Cisco panels, before planning a wide rollout.

### At rollout
- Leave **Show signage on Teams panels** at **No** until panel-sized content exists, then change it to **Yes** or **Show only on Teams panels**.
- Assign sources to a pilot device group of panels first, using the tenant-level **Assign to devices** flow.
- Set **Deactivation timer for Teams panels** so signage clears early enough for people arriving for the next booking.

### After rollout
- Watch the **Digital signage** health signal under each device's **Display** signals for third-party sources; it is not available for web URL sources.
- Check application results with **Rooms > Export all**, allowing for the documented two-hour delay.
- Review who holds the digital signage permissions when panel content owners change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether digital signage is enabled for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Requires the digital signage tenant management permission (Global Administrators and Teams Rooms Pro Managers by default).</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Digital signage › Digital signage <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether signage shows on Teams panels, front-of-room displays or panels only</strong><br><small>Tenant</small><br><small class="controls__note">Values: Yes, No (default), Show only on Teams panels. Preferences is on the digital signage tenant management page.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Digital signage › Preferences › Show signage on Teams panels <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which content sources signage can show (Appspace, XOGO or a web URL)</strong><br><small>Tenant</small><br><small class="controls__note">Third-party providers receive the room name and room email address of assigned devices.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Digital signage › Add source <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether signage is on for an individual panel, and its source and settings</strong><br><small class="controls__note">Per device. The device must be online and signed in for settings to apply.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › device › Settings › Digital signage › Digital signage <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which admins can manage digital signage, and for which rooms or device groups</strong><br><small class="controls__note">The same step offers Digital signage tenant management: View, Modify. Scope is set under Assign scope.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Create role › Role permissions › Digital signage room management: Modify <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Health of signage from a third-party provider on a device</strong><br><small class="controls__note">Not available for devices with a web URL (custom) source.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › device › Status › Show all signals › Display › Digital signage <a href="https://learn.microsoft.com/microsoftteams/rooms/digital-signage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All digital signage settings are in the Teams Rooms Pro Management portal. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation for them at the time of writing (November 2026); the Graph teamworkDevice reference covers reading devices, restarting them, running diagnostics and updating software.

Microsoft's setup steps are: manage permissions, enable signage for the tenant, add sources, then assign a source and settings to devices or device groups; the panel preference decides whether panels show signage. The room management permission lets delegated admins enable, disable and reset signage, choose an existing source and modify settings for specific rooms, devices or device groups. When **Apply now** is chosen while a room is in use, settings are retried in the maintenance window.

## Open questions

- Does a standalone panel licensed with Teams Shared Space meet the digital signage page's prerequisites, which name only a Teams Rooms Pro licence on resource accounts? Watch the digital signage Learn page.
- When will signage reach Cisco panels, and when will the sleep-mode issue on affected panel models be fixed, and which models are they? Watch the Teams devices release notes.
- When will signage be available in GCC and GCC High, where Teams panels are already supported? Watch the roadmap and the digital signage page.
- Will Microsoft publish an API or PowerShell support for signage settings, for tenants managing many panels? Watch the Pro Management portal documentation.

<!-- rationale
risk: Low. Signage on panels is off by default (Show signage on Teams panels defaults to No), and an admin chooses every content source; third-party providers receive only the room name and room email address.
cost: Low. Microsoft's release notes say the feature is included with a Teams Rooms Pro or Teams Shared Space licence, which a panel needs anyway; Appspace or XOGO content needs a separate subscription with the provider.
impact: Low. Nothing changes on panels until a Pro Management portal admin opts in; once enabled, everyone who walks past an idle panel sees the signage.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Enabling signage introduces no new panel actions. | Found: Searched: Teams panels digital signage only room name email address no new actions. Read digital-signage, devices-release-notes and overview-teams-panels; none states that signage introduces no new panel actions. | Fix: Replace 'No change: signage is displayed content; the panel takes no new actions.' with 'Signage displays content from an assigned source.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Risk assessment: Security & identity; Scope: Who configures / role: Global Administrators and Teams Rooms Pro Managers have both digital signage permissions by default. | Found: By default, Microsoft 365 Global Admins and Teams Rooms Pro Managers have the digital signage tenant management and digital signage room management permissions | Fix: Keep the cited default-role statement, but add: 'The portal RBAC reference also lists Digital signage tenant management and Digital signage room management Modify permissions for Teams Administrators and Teams Devices Administrators.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/digital-signage
- [supported, minor] Cost and licensing: Licence; rationale: cost / licensing: The panels planning page says each panel needs a Teams Rooms Pro licence or a Teams Shared Device licence. | Found: Each Teams panel needs a Microsoft Teams Rooms Pro license or a Teams Shared Device license. | Fix: Replace the planning-page sentence with 'The current Teams panels overview says standalone panels can use Teams Shared Space; a Teams Rooms Pro licence can cover a room containing a Teams Rooms device or Surface Hub and its panel.' The already-cited https://learn.microsoft.com/microsoftteams/devices/overview-teams-panels states this. https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license identifies Shared Devices as the name before April 2026. | Source: https://learn.microsoft.com/microsoftteams/devices/teams-panels
- [supported, minor] Scope: Devices / behaviour: Pro Management displays Teams Shared Device or Pro licensed panels in its Rooms and Inventory pages. | Found: License Type | Type of license assigned to the room (e.g., Pro, Premium, Basic, Standard, Shared Device License, or Unlicensed) ... Type | Type of device (for example, Microsoft Teams Rooms, TeamsPanel, camera.) | Fix: Replace 'the portal shows Teams Shared Device or Pro licensed panels in its Rooms and Inventory pages' with 'Teams panel inventory can be managed centrally through Teams Rooms Pro Management', as the already-cited https://learn.microsoft.com/microsoftteams/devices/overview-teams-panels states. This avoids relying on the uncited BYOD inventory page and its room-detail Inventory tab. | Source: https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device
- [supported, minor] Governance controls: paragraph after table / behaviour: The teamworkDevice reference lists device-reading methods. | Found: Get a list of all Microsoft Teams-enabled devices provisioned for a tenant. ... The Microsoft Graph beta APIs related to device management under the teamworkDevice resource type will be deprecated by November 2025 and will no longer be supported after that date. | Fix: Replace the Graph reference description with 'The cited teamworkDevice beta reference lists read, restart, diagnostics and software-update methods, but says these device-management APIs are no longer supported after November 2025.' | Source: https://learn.microsoft.com/graph/api/resources/teamworkdevice?view=graph-rest-beta
- [unsupported, minor] rationale: risk / behaviour: Third-party providers receive only the room name and room email address. | Found: Searched: Teams panels digital signage only room name email address no new actions. Read digital-signage, devices-release-notes and overview-teams-panels; the two disclosures are documented, but no passage establishes an exhaustive limit on provider data. | Fix: Replace 'third-party providers receive only the room name and room email address' with 'third-party providers receive the room name and room email address'.
- [contradicted, minor] Governance guidance: At rollout, After rollout; Governance controls table / consistency: Every control the governance checklist asks administrators to use has a controls-table row. | Found: using the tenant-level Assign to devices flow. ... Set Deactivation timer for Teams panels ... Check application results with Rooms > Export all ... The six control rows do not include source assignment, the panel timer or application-results export. | Fix: Remove the At rollout bullet beginning 'Assign sources to a pilot device group', the At rollout bullet beginning 'Set Deactivation timer for Teams panels', and the After rollout bullet beginning 'Check application results with Rooms > Export all'. Do not add control rows.
-->
