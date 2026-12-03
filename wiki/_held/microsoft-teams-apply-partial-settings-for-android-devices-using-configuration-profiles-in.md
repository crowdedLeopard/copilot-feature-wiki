---
title: "Microsoft Teams: apply only changed settings to Android devices with Teams admin center configuration profiles"
slug: "microsoft-teams-apply-partial-settings-for-android-devices-using-configuration-profiles-in"
roadmapId: 313800
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams admin center configuration profiles can apply selected settings to Android-based Teams devices without overriding the rest. Device admins should note that Microsoft is moving this work to the Teams Rooms Pro Management portal."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for configuration profiles in the Teams admin center, whose page names admin roles only. The Pro Management portal, where profiles move, needs at least one Teams Rooms Pro, Basic or Standard licence, a Teams Shared Space licence, or an already enrolled Teams device."
audiences: ["m365-admin","service-owner"]
tags: ["teams","android","pro-management-portal","teams-rooms","teams-panels","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 313800"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=313800"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Release notes for Government Channel releases"
    url: "https://learn.microsoft.com/officeupdates/governmentchannel"
    kind: "learn"
  - title: "Manage Teams phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones"
    kind: "learn"
  - title: "Transitioning Teams Android Device Management from Teams Admin Center to the Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-line-key-configuration-on-teams-phone-devices-from-teams-admin-center-tac","microsoft-teams-improved-device-settings-experience-on-teams-rooms-on-android"]
controls:
  - governs: "Which settings a Teams phone configuration profile applies"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams Devices > Phone > Configuration profiles > Add"
      docs: "https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones"
    api: null
    note: "Teams Service admin or Teams Device admin. Being deprecated in the Teams admin center under Microsoft's move to the Pro Management portal."
  - governs: "Which Teams phones a configuration profile is assigned to"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams Devices > Phones > device > Assign configuration"
      docs: "https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones"
    api: null
    note: "Teams Service admin or Teams Device admin. One or more devices can be selected at once."
  - governs: "Import of Teams admin center configuration profiles as Pro Management portal settings templates"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Device settings > Templates (Preview) > Import Configuration Profiles"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    api: null
    note: "Templates are in preview. Only devices enrolled in the portal are pre-selected for assignment."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-02-03T00:15:51"
changes:
  - date: "2026-12-03"
    note: "New briefing: partial apply of configuration profiles to Android Teams devices, and the move of profiles to the Pro Management portal."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 46
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "597edc8deb4ea7a746f8176377345b93"
---

## What's changing

Configuration profiles in the Teams admin center can now apply just the settings an admin changes to Android-based Teams devices, leaving the device's other settings as they are. Microsoft's Teams admin release notes for August 13, 2025 describe it this way: admins "can now modify, review, and apply configuration settings to Android devices without overriding other settings". A configuration profile is a named set of device settings that an admin creates in the Teams admin center and assigns to one or more devices.

Microsoft Learn does not describe how a partial apply works beyond that sentence: it does not say which Android device types it covers or what it means for profiles created earlier. Microsoft has not stated whether applying an existing profile behaves differently on arrival.

The roadmap item is **Launched**, with a target of July CY2025, as General Availability for Worldwide, GCC, GCC High and DoD, on Teams and Surface Devices and Web. Microsoft's Government Channel release notes list the feature for GCC, GCC High and DoD customers.

The bigger change for the same admins is that Microsoft is moving Android device management out of the Teams admin center. Its transition page says device inventory, monitoring and management for Teams Rooms on Android, Teams phones, Teams panels and SIP devices move to the Teams Rooms Pro Management portal, including "Device settings and configuration profiles", and that the overlapping functions in the Teams admin center are retired in phases from November 2026. Existing profiles can be imported there as settings templates.

## Why it matters

Applying only the changed settings lets a device admin push one fix across a fleet of rooms, phones or panels without overriding other settings on each device, which is what Microsoft's release note describes. Because Microsoft has not said whether profiles created before the change now apply differently, test one profile on one device before reusing old profiles.

In practice the capability has a short life in the Teams admin center. Microsoft's transition plan (phase 4, starting November 2026) schedules Teams admin center administration to finish deprecating by the end of November for Rooms on Android, panels and SIP devices in public clouds, and by December 15th for phones in public clouds. In GCC High and DoD, device administration completes by December 15th; in GCC, by January 30th; and phone administration in all three government clouds by January 30th. Admins who keep device settings in Teams admin center profiles should import the ones they want to keep into the Pro Management portal before those dates.

## Risk assessment

**Data exposure**
- No change: profiles set device settings and read no new organisational data.

**Security & identity**
- Changing device configuration in the Teams admin center needs the Teams Service admin or Teams Device admin role, according to the Manage Teams phones page; no new role is documented for partial apply.

**Autonomy & actions**
- Nothing happens until an admin applies a profile. After assignment the device list shows **Config Update** in the **Action** column, so the push is visible.

**Change & support**
- The Teams admin center workflow is being retired for Android devices. The transition page says existing profiles can be imported as settings templates by admins who wish to carry them over.
- Imported templates pre-select only devices enrolled in the Pro Management portal; devices not enrolled there are excluded, so check enrolment before relying on an imported template.

## Cost and licensing

**Licence.** Not yet published for this feature. The Manage Teams phones page lists the Teams Service admin and Teams Device admin roles as the requirement for changing device configuration and names no licence for configuration profiles.

**Pro Management portal.** The transition page sets the licence condition for access to the portal where configuration moves: the organisation has at least one Teams Rooms Pro, Teams Rooms Basic or Teams Rooms Standard licence, or at least one Teams Shared Space licence (formerly Shared devices), or at least one Teams device already enrolled in the portal.

**Meter.** Microsoft documents no meter for applying profiles in the Teams admin center or templates in the portal.

**Indirect cost.** Admin time to test partial apply, import profiles as settings templates and check that devices are enrolled and on the minimum Admin Agent version the portal needs.

## Scope

- **Devices:** the roadmap says Android devices. Teams admin center configuration profiles exist for Teams Rooms on Android, IP phones and Teams panels, according to the Pro Management portal settings page.
- **Roles:** Teams Service admin or Teams Device admin in the Teams admin center. In the Pro Management portal, a Microsoft Entra ID role (Global Administrator, Teams Administrator, Teams Device Administrator, Global Reader) or a portal role such as Teams Rooms Pro Manager.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Platforms:** Teams and Surface Devices; Web.
- **Out of scope:** Teams Displays are not migrated to the Pro Management portal, according to the transition page.

## Governance guidance

### Before rollout
- List the configuration profiles held in the Teams admin center for Android devices (Teams Devices > Phone > Configuration profiles for phones) and note which devices each is assigned to.
- Test a partial apply on one device per device type and confirm that settings outside the profile change keep their values.
- Confirm that each Android device appears and is manageable in the Teams Rooms Pro Management portal before the Teams admin center deprecation dates for your cloud.

### At rollout
- Import the profiles you need as settings templates (Settings > Device settings > Templates (Preview) > Import Configuration Profiles) and review the mapped settings.
- Check the room assignments in each imported template, since devices not enrolled in the portal are excluded.
- Apply templates during the maintenance window rather than immediately where rooms are in use.

### After rollout
- Review the Settings Job History for each device in the Pro Management portal to confirm settings applied.
- Retire the old Teams admin center profiles from your runbooks once templates replace them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which settings a Teams phone configuration profile applies</strong><br><small class="controls__note">Teams Service admin or Teams Device admin. Being deprecated in the Teams admin center under Microsoft's move to the Pro Management portal.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams Devices › Phone › Configuration profiles › Add <a href="https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Teams phones a configuration profile is assigned to</strong><br><small class="controls__note">Teams Service admin or Teams Device admin. One or more devices can be selected at once.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams Devices › Phones › device › Assign configuration <a href="https://learn.microsoft.com/microsoftteams/phones/manage-teams-phones" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Import of Teams admin center configuration profiles as Pro Management portal settings templates</strong><br><small class="controls__note">Templates are in preview. Only devices enrolled in the portal are pre-selected for assignment.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Device settings › Templates (Preview) › Import Configuration Profiles <a href="https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Changing Teams phone configuration in the Teams admin center needs the Teams Service admin or Teams Device admin role. Microsoft Learn documents no Microsoft Graph or PowerShell operation that sets a configuration profile at the time of writing (December 2026): the Graph teamworkDeviceConfiguration resource offers only a Get method, and Microsoft states that the beta teamworkDevice device management APIs were to be deprecated by November 2025. Settings templates in the Pro Management portal are marked Preview on their page, and the portal's import and templates are documented as portal steps only.

## Open questions

- Which Android device types (Teams Rooms on Android, phones, panels) does partial apply cover? Watch the Teams admin release notes.
- Do configuration profiles created before the change now apply only their changed settings, or does that need a profile to be edited and re-applied?
- Do Pro Management portal settings templates apply only the settings they contain, as partial apply does? Watch the Managing settings for Teams devices page.
- When the Teams admin center device pages are retired for your cloud, can existing profiles still be imported? Watch the transition page and Message center.

<!-- rationale
risk: Low. An admin-only way of applying device settings in the Teams admin center; it reads no new data and acts only when a device admin applies a profile.
cost: Low. The only cost the sources show is admin time, mainly moving profiles to the Pro Management portal; Microsoft publishes no licence for configuration profiles in the Teams admin center.
impact: Low. Teams device administrators notice it; people using the rooms, phones and panels see only the settings an admin chooses to change.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters, first paragraph / applicability: Partial apply lets an administrator push a fix across a fleet of rooms, phones or panels without overriding other settings. | Found: Searched: "Apply partial settings" "Rooms" "panels"; Teams Android configuration profiles partial settings default existing profiles device types new data access. Read Teams admin release notes and Managing settings for Teams devices; neither enumerates partial-apply device types. | Fix: Replace the first sentence with: 'Microsoft describes partial apply as changing configuration settings on Android devices without overriding other settings.' Do not extend the partial-apply guarantee to an enumerated list of device types.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: Partial apply reads no new organisational data. | Found: Searched: "Teams" "partial settings" "data"; Teams Android configuration profiles partial settings default existing profiles device types new data access. Opened Teams admin release notes, Manage Teams phones and Managing settings for Teams devices; no data-access guarantee found. | Fix: Remove 'read no new organisational data' and 'it reads no new data'. Replace the Data exposure bullet with: 'Microsoft describes this change as applying selected device settings without overriding other settings; it does not describe data-access changes.'
- [unsupported, blocker] Risk assessment: Autonomy & actions; rationale: risk / default: Nothing happens until an administrator applies a profile. | Found: Searched: "Teams" "partial" "configuration profiles" "default"; "Teams" "configuration profiles" "existing" "partial". Read Manage Teams phones and Teams admin release notes; manual assignment steps do not state what happens to existing profiles on arrival. | Fix: Replace 'Nothing happens until an admin applies a profile' with 'Microsoft has not stated whether existing profiles behave differently when partial apply arrives.' Replace the risk rationale with 'Low. The documented change concerns administrator-managed device settings; this rating assumes today's behaviour continues because Microsoft has not stated the arrival behaviour.'
- [contradicted, blocker] front matter: licensing.model; Cost and licensing: Licence; rationale: cost / licensing: Licensing for configuration profiles is unpublished, so the entitlement model is unknown. | Found: The remote administration tasks you perform on a Teams Rooms system or device in the Teams admin center depend on the license ... Device management ... Remote configuration | [Basic: blank] | [Pro: check] | Fix: Set licensing.model to 'included'. Replace the broad unpublished-licensing statements in the notes, Licence paragraph and cost rationale with: 'For Teams Rooms systems, Microsoft lists Remote configuration with Teams Rooms Pro, not Teams Rooms Basic. A separate entitlement specific to partial apply is not published.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing. Retain the distinct portal-access conditions rather than treating access as entitlement to every management capability. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing
- [contradicted, blocker] Scope: Roles / role: The listed Entra roles provide portal access without a stated scope restriction. | Found: Administrative units (AU): If an admin is scoped to an Administrative Unit in Entra ID, they won't be able to access the portal. In that case, have an administrator with full access create custom roles in the Pro Management Portal | Fix: Qualify the portal-role sentence: 'These are portal-access roles; an administrator scoped to an Administrative Unit in Entra ID cannot access the portal through that assignment and needs a portal custom role created by an administrator with full access.' | Source: https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters / date: The transition plan starts phased TAC deprecation in November 2026. | Found: The deprecation of Teams device management capabilities in TAC will begin in November 2026 ... FAQ: The phased deprecation ... will begin in October 2026 and is expected to be completed by the end of October 2026. | Fix: After the transition dates, add: 'The same page's FAQ still gives an October 2026 completion date, which conflicts with its detailed phase-4 schedule; the dates above follow that schedule.' | Source: https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1
- [supported, minor] Governance guidance: At rollout / behaviour: The import wizard lets administrators review mapped settings and room assignments. | Found: When you select a single profile, you can review and configure ... Settings - review the settings mapped from the TAC profile. ... When you select multiple profiles, the wizard skips the intermediate configuration steps | Fix: Change the instruction to: 'Import profiles one at a time to review mapped settings and room assignments in the wizard; multi-profile import skips those intermediate steps.' | Source: https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings
- [contradicted, minor] Governance guidance; Governance controls / consistency: Every control the governance checklist asks the reader to use is represented in the controls table. | Found: Checklist: 'Apply templates during the maintenance window' and 'Review the Settings Job History'. Table: phone profile creation, phone profile assignment and profile import only. | Fix: The maintenance-window scheduling instruction and Settings Job History instruction have no corresponding control rows. Remove these two checklist bullets rather than adding unverified rows.
-->
