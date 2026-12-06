---
title: "Microsoft Teams: workplace check-in updates users' work location from corporate Wi-Fi"
slug: "microsoft-teams-workplace-check-in-via-wi-fi-allows-easy-coordination-in-the-office"
roadmapId: 488800
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop can set a user's work location to the office building whose Wi-Fi they join. It is off by default; Teams administrators turn it on by PowerShell policy and choose whether users opt in or opt out."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Places lists automatic update of work location as a core feature for users with Microsoft 365 Business Basic, Standard or Premium, Microsoft 365 or Office 365 E1/E3/E5, A1/A3/A5, F1/F3, or Teams Enterprise, Essentials or standalone."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","microsoft-places","work-location","presence","privacy","powershell","bookable-desks"]
sources:
  - title: "Microsoft 365 Roadmap 488800"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488800"
    kind: "roadmap"
  - title: "Configure workplace check-in"
    url: "https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "New-CsTeamsWorkLocationDetectionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamsworklocationdetectionpolicy"
    kind: "learn"
  - title: "Set-CsTeamsWorkLocationDetectionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy"
    kind: "learn"
  - title: "Grant-CsTeamsWorkLocationDetectionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsworklocationdetectionpolicy"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether workplace check-in (Wi-Fi and peripheral) runs for users assigned a policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsWorkLocationDetectionPolicy -Identity <policy name> -EnableWorkLocationDetection $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy"
    note: "Teams administrator. New-CsTeamsWorkLocationDetectionPolicy creates a policy instance; $false disables both signals."
  - governs: "Whether Wi-Fi check-in starts in Ask mode (opt-in) or Inform mode (opt-out)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsWorkLocationDetectionPolicy -Identity <policy name> -UserSettingsDefault Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy"
    note: "Disabled (default) is Ask mode; Enabled is Inform mode. Applies to Wi-Fi only."
  - governs: "Which users, groups or the whole tenant a workplace check-in policy applies to"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsWorkLocationDetectionPolicy -PolicyName <policy name> -Group <group id> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsworklocationdetectionpolicy"
    note: "Use -Identity <user> for one user or -Global for the tenant."
  - governs: "Which Wi-Fi networks (SSIDs) count as workplace networks"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -Collection Presence -WorkplaceWifiNetworkSSIDList 'Default:<SSID-1>;<SSID-2>'"
      docs: "https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location"
    note: "Exchange administrator per the check-in page; the cmdlet reference names Exchange MailRecipients and Places TenantPlacesManagement roles."
  - governs: "Which Wi-Fi access points (BSSIDs) map to which Places building"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-WifiDevices -Action UploadEntries -InputFilePath <bssid-file.csv> -BuildingMappingFile <mapping-file.csv>"
      docs: "https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location"
    note: "Without the BSSID list, users show only as In the office."
  - governs: "Admin view of users' check-in locations or history"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states workplace check-in gives admins no monitoring or reporting views and no historical location data."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-25T23:15:45"
changes:
  - date: "2026-12-06"
    note: "New briefing: workplace check-in via Wi-Fi, its Ask and Inform modes, licensing as a core Places feature, and the PowerShell controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 66
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "943b3c4a165decf13a46d884cfa475ad"
---

## What's changing

Workplace check-in lets the Teams desktop app update a user's *actual* work location (in the office, a specific building, or remote) when the device joins one of the organisation's Wi-Fi networks. It extends the existing check-in by desk peripheral, and both signals are governed by one Teams policy, the TeamsWorkLocationDetectionPolicy. Planned work location, which users set in their work plan, is not changed.

Microsoft Learn states that workplace check-in is always off by default and must be explicitly enabled and configured for the organisation. For Wi-Fi, the administrator picks one of two modes: **Ask mode**, where users see a banner and their location is not shared unless they opt in, or **Inform mode**, where users see a banner and their location is shared with colleagues unless they opt out. In both modes users can change the setting later in Teams Settings. Users must also allow Teams to use the operating system's location service.

With only the SSID list configured, users show as **In the office**; building-level location needs the access-point (BSSID) list mapped to buildings in Microsoft Places. Actual location is cleared at the end of the user's working hours, and a manual change overrides check-in for the rest of the day.

The roadmap item is **Launched**, General Availability, with a target of June CY2026, for Worldwide (Standard Multi-Tenant) on Desktop and Mac.

## Why it matters

Location becomes a signal Teams can set for people, so the choice between Ask and Inform mode is a privacy decision, not just a setting. In Inform mode a user's building is shared with colleagues on the day they join the Wi-Fi unless they act. Expect works councils, privacy officers and HR to ask whether this tracks attendance: Microsoft's page states that workplace check-in gives administrators no monitoring or reporting views and no historical location data, and users can set or clear their location manually at any time.

If nobody acts, nothing changes: the feature stays off. The work for administrators who want it is mostly Places set-up (buildings, SSIDs, BSSID mapping) and communications, and all of it is done in PowerShell.

## Risk assessment

**Data exposure**
- In Inform mode, a user's building is shared with colleagues until they opt out; Ask mode shares nothing until the user opts in. The `-UserSettingsDefault` parameter sets the mode and defaults to `Disabled` (Ask).
- Microsoft states work location can only be shared inside the user's organisation and is not visible to Microsoft.

**Security & identity**
- Teams needs operating-system location permission on Windows or macOS. Expect users to ask why Teams wants location access; tell them before enabling.
- Check-in only reacts to networks and peripherals configured in your tenant; another organisation's networks are ignored.

**Autonomy & actions**
- Teams sets the location automatically on network changes such as joining or switching Wi-Fi or waking the device; it does not poll continuously. Users can override it, and a manual change stops further check-ins that day.

**Change & support**
- Not supported on Teams web or mobile, or on devices connected by Ethernet, including through a docking station. Expect tickets from docked laptop users.
- Users whose mailbox is in Exchange on-premises can set a work location in Teams, but it is visible only to them.

## Cost and licensing

The [Places licence requirements page](https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements) lists "Automatic update of work location" ("Automatically check in when connecting to corporate WiFi or a supported peripheral", in the Teams desktop app) as a **Core** feature, available to users with Microsoft 365 Business Basic, Standard or Premium; Microsoft 365 or Office 365 E1, E3 or E5; A1, A3 or A5; F1 or F3; or Microsoft Teams Enterprise, Essentials or standalone. It was Core before 1 April 2026 and remains Core.

No meter is documented for this feature. The indirect cost is admin time: configuring buildings in Places, collecting SSIDs and BSSIDs, mapping access points to buildings, and briefing users and staff representatives.

## Scope

- **Users:** those assigned a workplace check-in policy with `EnableWorkLocationDetection` set to `$true`, by user, group or the whole tenant.
- **Clients:** Teams desktop app on Windows or macOS only; web and mobile are not supported. The roadmap lists Desktop and Mac.
- **Roles:** Microsoft Learn says a Teams administrator enables the policy and an Exchange administrator configures the SSID and BSSID lists. The `Set-PlacesSettings` reference states it needs both the Exchange MailRecipients role and the Places TenantPlacesManagement role.
- **Prerequisites:** buildings configured in Microsoft Places, then the SSID list and the BSSID list; mailboxes in Exchange Online for location to be shared.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.

## Governance guidance

### Before rollout
- Decide with privacy, HR and staff representatives whether Wi-Fi check-in runs in Ask mode (opt-in) or Inform mode (opt-out), and record the decision.
- Confirm buildings exist in Microsoft Places and collect the SSIDs and per-building BSSIDs from the network team.
- Check which pilot users have Exchange Online mailboxes, since location is not shared for on-premises mailboxes.
- Prepare user guidance on granting Teams location permission and on **Settings > Privacy > Manage my work location** in Teams.

### At rollout
- Have an Exchange administrator set the SSID list with `Set-PlacesSettings` and upload the BSSID-to-building mapping with `Add-WifiDevices`.
- Have a Teams administrator create a policy with `EnableWorkLocationDetection` set to `$true` and the agreed `UserSettingsDefault` value.
- Grant the policy to a pilot group with `Grant-CsTeamsWorkLocationDetectionPolicy` before any tenant-wide (`-Global`) assignment.

### After rollout
- Test from a pilot laptop on Wi-Fi, not docked to Ethernet, that the location changes to the right building.
- Review support tickets about docked or Ethernet-connected devices and incorrect buildings, and correct the BSSID mapping.
- Re-run `Get-PlacesSettings` after network changes so the SSID list matches current corporate networks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether workplace check-in (Wi-Fi and peripheral) runs for users assigned a policy</strong><br><small>User</small><br><small class="controls__note">Teams administrator. New-CsTeamsWorkLocationDetectionPolicy creates a policy instance; $false disables both signals.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsWorkLocationDetectionPolicy -Identity &lt;policy name&gt; -EnableWorkLocationDetection $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Wi-Fi check-in starts in Ask mode (opt-in) or Inform mode (opt-out)</strong><br><small>User</small><br><small class="controls__note">Disabled (default) is Ask mode; Enabled is Inform mode. Applies to Wi-Fi only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsWorkLocationDetectionPolicy -Identity &lt;policy name&gt; -UserSettingsDefault Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups or the whole tenant a workplace check-in policy applies to</strong><br><small>Group</small><br><small class="controls__note">Use -Identity &lt;user&gt; for one user or -Global for the tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsWorkLocationDetectionPolicy -PolicyName &lt;policy name&gt; -Group &lt;group id&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsworklocationdetectionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Wi-Fi networks (SSIDs) count as workplace networks</strong><br><small>Tenant</small><br><small class="controls__note">Exchange administrator per the check-in page; the cmdlet reference names Exchange MailRecipients and Places TenantPlacesManagement roles.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -Collection Presence -WorkplaceWifiNetworkSSIDList 'Default:&lt;SSID-1&gt;;&lt;SSID-2&gt;'</code> <a href="https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Wi-Fi access points (BSSIDs) map to which Places building</strong><br><small>Tenant</small><br><small class="controls__note">Without the BSSID list, users show only as In the office.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-WifiDevices -Action UploadEntries -InputFilePath &lt;bssid-file.csv&gt; -BuildingMappingFile &lt;mapping-file.csv&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin view of users' check-in locations or history</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states workplace check-in gives admins no monitoring or reporting views and no historical location data.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All documented controls are PowerShell: the Teams policy in the MicrosoftTeams module, and the network lists in the MicrosoftPlaces module. Microsoft Learn documents no Teams admin center or Places management portal page for workplace check-in at the time of writing (December 2026).

- `EnableWorkLocationDetection` switches peripheral and Wi-Fi check-in together; set to `$false`, both are disabled and `UserSettingsDefault` is ignored. A new policy created without it has it set to `False`.
- `UserSettingsDefault` applies only to Wi-Fi check-in.
- The policy decides who may be checked in; the SSID and BSSID lists decide which networks count and which building is shown.
- Users keep the last word: they can set or clear their location manually, and in Ask or Inform mode can switch check-in on or off in Teams Settings. In Off mode they cannot enable it themselves.

## Open questions

- Will the workplace check-in policy be added to the Teams admin center, or does it stay PowerShell-only? Watch the Configure workplace check-in page.
- In which cases does Teams clear or retain a Wi-Fi location when the user moves to Ethernet? Microsoft says this depends on the scenario without listing them.
- Will workplace check-in reach GCC, GCC High or DoD tenants? The roadmap item lists Worldwide only; watch the roadmap and Message center.

<!-- rationale
risk: Low. Workplace check-in is off by default in every tenant and does nothing until an administrator enables a policy; the decision that matters is Ask (opt-in) versus Inform (opt-out) mode for Wi-Fi.
cost: Low. Automatic update of work location is a core Microsoft Places feature for the listed Microsoft 365, Office 365 and Teams plans; the cost is admin time to map buildings, SSIDs and access points.
impact: Low. Nobody notices until an administrator assigns a policy; then users in its scope on Teams desktop see a banner and, if they share their location, colleagues see their building.
-->

<!-- verifier-findings (2026-12-06, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: releasePhase; What's changing / record: The roadmap lists General Availability. | Found: "releasePhase": ["General Availability"] | Fix: Keep the roadmap phase, but append: 'The separate Enable work plans page still labels wireless automatic updates as preview, whereas the roadmap lists this item as Launched, General Availability.' Cite https://learn.microsoft.com/microsoft-365/places/configuring-places/enable-work-plans, whose note says 'Automatic Update via wireless networks is currently in preview and is expected to be generally available soon.'
- [supported, minor] controls[3].api; Governance guidance: At rollout; Governance controls table / command: Set-PlacesSettings -Collection Presence -WorkplaceWifiNetworkSSIDList 'Default:<SSID-1>;<SSID-2>' configures the tenant's corporate SSIDs. | Found: Set-PlacesSettings -Collection Presence -WorkplaceWifiNetworkSSIDList 'Default:SSID-1;SSID-2' | Fix: Keep the command and append to its note: 'The check-in guide documents this SSID command, but the Set-PlacesSettings reference omits these parameters and cautions that additional parameters not covered there are unsupported.' The disagreeing reference is https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings. | Source: https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location
- [supported, minor] controls[1].note; Governance controls / applicability: UserSettingsDefault applies only to Wi-Fi, not peripheral detection. | Found: This parameter specifies the default user consent behavior when automatic update of work location is enabled and only applies to WiFi, and has no impact on device-based detection. | Fix: Retain the Wi-Fi-only statement but append in Governance controls: 'Microsoft documentation is inconsistent here: the Set reference says UserSettingsDefault has no impact on device-based detection, while the New reference also says peripheral and Wi-Fi signals follow the same consent model.' The latter statement appears under Notes on behavior at https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamsworklocationdetectionpolicy. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy
- [supported, minor] Governance guidance: After rollout / command: Get-PlacesSettings can be used to inspect tenant Places settings after network changes. | Found: You can use Get-PlacesSettings to view all Microsoft Places features settings configured on your tenant. | Fix: Cite https://learn.microsoft.com/microsoft-365/places/powershell/get-placessettings in sources. Replace the final After rollout bullet with: 'Re-run Get-PlacesSettings -ReadFromPrimary after network changes to inspect the current tenant settings and check the SSID list against current corporate networks.' The reference explains that without -ReadFromPrimary the response comes from cache and might not reflect current information. | Source: https://learn.microsoft.com/microsoft-365/places/powershell/get-placessettings
- [supported, minor] Why it matters; Governance controls / behaviour: Places setup and workplace check-in administration are done in PowerShell. | Found: Manual setup for the floor can be done in two ways: 1. Using Places management portal 2. Using PowerShell | Fix: Narrow the final sentence of Why it matters to: 'The workplace check-in policy and Wi-Fi network lists are configured in PowerShell.' This preserves the documented route without implying that building setup or communications are PowerShell-only. The buildings reference also documents portal setup; no additional control row or setup procedure is needed. | Source: https://learn.microsoft.com/microsoft-365/places/get-started/quick-setup-buildings-floors
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks readers to check Places buildings and prepare guidance on OS location permission and Manage my work location, but those controls have no table rows. | Found: Confirm buildings exist in Microsoft Places ... Prepare user guidance on granting Teams location permission and on Settings > Privacy > Manage my work location ... Controls rows cover policy, mode, assignment, SSIDs, BSSIDs and admin reporting only. | Fix: The Before rollout steps about confirming Places buildings and preparing guidance on OS permission and Teams Manage my work location have no corresponding controls rows. Record this checklist/table mismatch; do not add rows or expand the briefing as part of the correction.
-->
