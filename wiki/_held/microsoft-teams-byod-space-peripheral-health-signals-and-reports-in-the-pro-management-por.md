---
title: "Microsoft Teams: peripheral health flags in Pro Management portal reports for BYOD rooms and desks"
slug: "microsoft-teams-byod-space-peripheral-health-signals-and-reports-in-the-pro-management-por"
roadmapId: 493319
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Pro Management portal reports for bring your own device (BYOD) rooms and desks now flag peripherals that look offline or moved. Admin-facing only; room reports need a Teams Shared Space licence on the room. Check licensing and data collection."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "on"
action: "review"
licensing:
  model: "add-on"
  notes: "BYOD room reports need a Teams Shared Space licence (called Teams Shared Devices before April 2026) on the room; rooms with Pro licences also appear. Microsoft's desk page says desk reports are in preview and need no licence."
audiences: ["m365-admin","service-owner","finops"]
tags: ["teams","byod-rooms","bookable-desks","pro-management-portal","teams-shared-space","monitoring"]
sources:
  - title: "Microsoft 365 Roadmap 493319"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=493319"
    kind: "roadmap"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Which room accounts hold a Teams Shared Space licence, and so appear in BYOD room reports (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which room accounts hold a Teams Shared Space licence, and so appear in BYOD room reports (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-teams-shared-display-mode-and-peripheral-detection-available-for-dod-envir","microsoft-teams-analytics-for-desk-utilization-on-teams-pro-management-portal","microsoft-teams-pro-management-portal-analytics-and-reports-design-refresh","microsoft-teams-speaker-attribution-now-on-by-default-in-byod-rooms-with-enhanced-admin-co","microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana"]
controls:
  - governs: "Whether peripheral data is ingested for BYOD room and desk reports and inventory"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General > BYOD Rooms and Desk management"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    api: null
    note: "Enabled by default. Turning it off stops BYOD room and desk reports and hides devices in Inventory."
  - governs: "Whether a user's Teams client sends peripheral data for BYOD and desk reports"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    note: "MicrosoftTeams module 6.5.0 or later. Assign the policy with Grant-CsTeamsBYODAndDesksPolicy."
  - governs: "How many unique user signals auto-association needs before linking a peripheral to a space"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    api: null
    note: "Minimum five signals for BYOD rooms, two for desks. Moved flags depend on auto-association."
  - governs: "Which portal users can view reports and manage peripheral inventory, and for which rooms"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > Create role > Permissions > Role permissions"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Needs Global Administrator, Teams Administrator or Teams Rooms Pro Manager. Rooms are chosen on the Scope page."
  - governs: "Which room accounts hold a Teams Shared Space licence, and so appear in BYOD room reports"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Assignment pages are written for users; the licensing page describes assigning the licence to room accounts."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-06"
    note: "New briefing: peripheral health flags in BYOD room and desk reports, with licensing, data-collection controls and portal roles."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 73 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 65
  unconfirmed: 2
  contradicted: 6
  attempts: 1
  hash: "bdc39a3a8d49b514a048b363b2204edc"
---

## What's changing

Reports in the Teams Rooms Pro Management portal for bring your own device (BYOD) rooms and desks now mark peripherals (cameras, speakerphones, displays, docks) that appear to have a problem. A BYOD room is, in Microsoft's definition for the portal, any room without a Microsoft Teams Rooms system or Surface Hub, where people plug their own laptop into shared equipment.

The roadmap item says the reports flag devices that are faulty, undetectable by a PC, missing or moved. The [BYOD rooms page](https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device) on Microsoft Learn describes a **Peripheral Status** column and a best-effort detection algorithm with two states: **offline**, when a peripheral usually seen with others in a room stops sending signals during use, and **moved**, when auto-association places it in a different room. Learn does not describe the faulty, undetectable and missing states separately at the time of writing (December 2026). The flags are built from data the Teams client sends: when a user reaches a meeting's prejoin screen, connected displays and USB audio and video peripherals are scanned and sent to the cloud.

The roadmap item states that room reports require a Teams Shared Devices licence for the room and that desk reports are in public preview. The item is **Rolling out**, General Availability, with a target of June CY2026, for Worldwide (Standard Multi-Tenant) on Teams and Surface Devices. Microsoft's Teams admin release notes list it under June 17, 2026.

## Why it matters

For organisations that run many huddle rooms and hot desks without a Teams Rooms system, nobody usually notices a dead speakerphone or a webcam carried to another room until a meeting fails. These flags give the service owner a list to work from, but only for rooms that are licensed, that have peripherals associated with them, and whose peripherals report unique serial numbers.

The Learn page says BYOD reports now run the detection, and the cloud data setting that feeds them is enabled by default, so licensed rooms with associated peripherals get the flags without admin action. Rooms without a Teams Shared Space or Pro licence do not appear in the BYOD usage report, so the decision this item raises is whether the rooms that matter are licensed.

## Risk assessment

**Data exposure**
- The reports reuse peripheral data crowdsourced from users' Teams clients. Microsoft's page states that no personally identifiable data is collected and applies a personal device filter: a peripheral must be used by at least five unique internal users before it is shown for management.
- The **BYOD Rooms and Desk management** setting and the `DeviceDataCollection` policy setting stop the flow (see the controls table).

**Security & identity**
- Anyone with the Reports view permission in the portal sees the flags; the Entra Global Reader role has that permission. Scope custom roles to room groups where facilities staff need only some sites.

**Autonomy & actions**
- No change: the flags are reported, and Learn describes no automatic action taken on a flagged peripheral.

**Change & support**
- Microsoft calls the detection best effort and warns that peripherals without unique serial numbers can cause errors or overcounting. Expect some false offline or moved flags, and check a flag before sending someone to the room.

## Cost and licensing

**Licence.** The [BYOD rooms page](https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device) says a Teams Shared Device licence is required to unlock the BYOD room usage report, and that only rooms with Teams Shared Devices or Pro licences are shown in it. Portal access needs at least one Pro, Premium or Teams Shared Device licence in the tenant.

**Price.** The [Teams Shared Space licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license) says the licence was called Microsoft Teams Shared Devices before April 2026, and that a single $8 Shared Space licence can be used to enable four bookable desks or BYOD rooms: provisioning it for a room shows three additional $0 Teams Shared Space - Single Space licences. The Single Space licence is only available with a Microsoft Customer Agreement (MCA) billing account. A room that already has a Teams Shared Space licensed device, such as a Teams panel, gets usage analytics with no additional Single Space licence.

**Desks.** The [bookable desks page](https://learn.microsoft.com/microsoftteams/rooms/bookable-desks) says desk usage reports are in preview and don't require a licence to access; its prerequisites say individual desks need Teams Shared Space or Single Space licences on the desk accounts. Licensing for desk reports after preview is not yet published.

**Indirect costs.** Admin time to associate peripherals with rooms and to check flags.

## Scope

- **Spaces:** BYOD rooms with a room account that is visible in the GAL, and bookable desks. A room hidden in the GAL does not appear and is not manageable in the portal.
- **Licences:** room reports cover rooms with Teams Shared Space (Teams Shared Devices) or Pro licences; desk reports are in preview.
- **Peripherals:** must be associated with a room or desk, manually or by auto-association, and report a unique serial number.
- **Roles:** to create or assign portal roles, Global Administrator, Teams Administrator or Teams Rooms Pro Manager.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant); Teams and Surface Devices, as the roadmap record lists them.

## Governance guidance

### Before rollout
- List the BYOD rooms where equipment failures cost most, and check in the Microsoft 365 admin center which room accounts hold a Teams Shared Space licence.
- Confirm the **BYOD Rooms and Desk management** setting under Settings > General in the Pro Management portal is on, or decide to leave it off.
- Decide whether any users or groups should be excluded from peripheral data collection with `Set-CsTeamsBYODAndDesksPolicy -DeviceDataCollection Disabled`, knowing that their sessions then stop feeding the reports.

### At rollout
- Open Planning > Inventory > Devices in the portal and associate unassociated peripherals with their rooms, so that status can be tracked.
- Review the auto-association threshold under Settings > General against how often rooms are booked.
- Create a custom portal role with the Reports permission, scoped to room groups, for facilities staff.

### After rollout
- Check the Peripheral Status column on the BYOD tab of Reports and confirm a sample of offline and moved flags in person before acting on them.
- Ask peripheral manufacturers about unique serial numbers for models that keep producing doubtful flags.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether peripheral data is ingested for BYOD room and desk reports and inventory</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Turning it off stops BYOD room and desk reports and hides devices in Inventory.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General › BYOD Rooms and Desk management <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user's Teams client sends peripheral data for BYOD and desk reports</strong><br><small>User</small><br><small class="controls__note">MicrosoftTeams module 6.5.0 or later. Assign the policy with Grant-CsTeamsBYODAndDesksPolicy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How many unique user signals auto-association needs before linking a peripheral to a space</strong><br><small>Tenant</small><br><small class="controls__note">Minimum five signals for BYOD rooms, two for desks. Moved flags depend on auto-association.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General <a href="https://learn.microsoft.com/microsoftteams/rooms/bookable-desks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which portal users can view reports and manage peripheral inventory, and for which rooms</strong><br><small class="controls__note">Needs Global Administrator, Teams Administrator or Teams Rooms Pro Manager. Rooms are chosen on the Scope page.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Create role › Permissions › Role permissions <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which room accounts hold a Teams Shared Space licence, and so appear in BYOD room reports</strong><br><small>User</small><br><small class="controls__note">Assignment pages are written for users; the licensing page describes assigning the licence to room accounts.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two data-collection controls interact: the portal's **BYOD Rooms and Desk management** setting stops peripheral data being ingested for the whole tenant and hides BYOD and desk reports and inventory, while `DeviceDataCollection` in `CsTeamsBYODAndDesksPolicy` stops data from the users the policy is assigned to. Policies are assigned with `Grant-CsTeamsBYODAndDesksPolicy`, as shown on the [bookable desks page](https://learn.microsoft.com/microsoftteams/rooms/bookable-desks). Disabling either removes the data the peripheral flags depend on.

The Pro Management portal settings and roles have no documented PowerShell or Graph equivalent at the time of writing (December 2026). The Teams Shared Space licence is assigned to the room account; Microsoft's assignment steps are written for users and groups.

## Open questions

- How do the roadmap's faulty, undetectable-by-PC and missing states map to the offline and moved states Learn documents? Watch the BYOD rooms page.
- Do desk reports show the same peripheral status, and when do they leave preview? Watch the bookable desks page.
- Will desk reports need a Teams Shared Space licence on each desk once out of preview?
- Can a peripheral flag raise an email notification or ticket, as Teams Rooms incidents do, or is it visible only in the report?

<!-- rationale
risk: Low. The flags are drawn from peripheral data that Teams clients already send for BYOD management, which Microsoft says contains no personally identifiable data, and the collection can be switched off per user or tenant.
cost: Medium. Room reports, where the flags appear, need a Teams Shared Space licence (formerly Teams Shared Devices) on the room; Microsoft lists one $8 licence as covering four BYOD rooms or bookable desks.
impact: Low. Only administrators and facilities staff with Pro Management portal access see the reports; meeting users see no change from this item.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary: offline or moved flags in desk reports / behaviour: Desk reports now flag peripherals specifically as offline or moved, like the documented BYOD room report. | Found: Searched: 'Teams bookable desks reports licensing after preview peripheral offline moved'. Opened bookable-desks and bring-your-own-device; the desk tables do not state these statuses, while the BYOD room section does. | Fix: Replace the summary's first sentence with 'BYOD room reports in the Pro Management portal flag peripherals that look offline or moved; the roadmap also describes peripheral health flags for desk reports in public preview.'
- [contradicted, blocker] What's changing: cameras, speakerphones, displays, docks / availability: The listed peripheral classes, including cameras and docks, are covered for desks as well as BYOD rooms. | Found: We currently support monitor and devices with both audio and video capabilities. Support for docking stations and webcams is coming soon. | Fix: Remove '(cameras, speakerphones, displays, docks)' from the first sentence of What's changing; the roadmap supports the generic term peripherals, but the desk page does not support this common device list for both space types. | Source: https://learn.microsoft.com/microsoftteams/rooms/bookable-desks
- [contradicted, blocker] summary; licensing.notes; Why it matters; Scope: Licences; rationale: cost / licensing: Room reports require a Teams Shared Space licence on the room, with Pro as the stated alternative, and rooms without either do not appear. | Found: Associating a Teams Shared Space license or Teams Shared Space – Single Space license to these room accounts enables valuable usage analytics in Teams Rooms Pro Management portal and Places Management Web app. | Fix: Replace the blanket requirement wherever it is asserted as the briefing's current rule with 'Room reports need qualifying licensing: Microsoft documents Teams Shared Space or Teams Shared Space - Single Space on the room account, and existing Shared Space licensed devices also confer room analytics; the BYOD page additionally lists Pro-licensed rooms.' Keep the accurately attributed roadmap and BYOD-page quotations. The existing licensed-device exception is already stated in Cost and licensing. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license
- [contradicted, blocker] Scope: Roles / role: Assigning portal roles requires one of those same three roles. | Found: To assign roles, you must be a Global Administrator/ Teams Administrator or Teams Rooms Pro Manager role or have a custom role with role management permissions. | Fix: Replace the Scope roles bullet with 'To create portal roles, Global Administrator, Teams Administrator or Teams Rooms Pro Manager; to assign roles, a custom role with role management permissions also suffices.' | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [contradicted, blocker] controls[3].api; Governance controls: settings and roles have no PowerShell or Graph equivalent / absence: There is no documented PowerShell or Graph way to control portal role access. | Found: Next, determine the name of the role. See Microsoft Entra built-in roles. New-MgDirectoryRoleMemberByRef -DirectoryRoleId $role.Id -BodyParameter $newRoleMember | Fix: Narrow controls[3].governs to 'Custom portal-role permissions and room-scoped assignments', retaining its null API side. Replace the broad prose absence with 'No PowerShell or Graph equivalent is documented for custom portal-role creation or room-scoped assignments, or for the portal cloud-data and auto-association settings, at the time of writing (December 2026).' Entra built-in role assignment is separately scriptable, and the cited RBAC page explicitly maps those roles to portal permissions. | Source: https://learn.microsoft.com/microsoft-365/enterprise/assign-roles-to-user-accounts-with-microsoft-365-powershell
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Meeting users see no change from this item. | Found: Searched: 'Microsoft Teams BYOD peripheral health reports 493319 end user experience client changes offline moved'. Opened BYOD rooms and Teams admin release notes; neither explicitly states that this item changes nothing for meeting users. | Fix: Remove 'meeting users see no change from this item' from the impact rationale; keep the supported statement that this is portal reporting for administrators.
- [supported, minor] controls[3].ui / admin-path: Custom role permissions are configured through Settings > Roles > Create role > Permissions > Role permissions. | Found: Select Create role. On the General settings page, under Role properties, enter a name for this role. On the Permissions page, under Role permissions, choose the permissions for this role | Fix: Expand the path to 'Settings > Roles > Create role > General settings > Permissions > Role permissions' to include the intervening wizard page. Its inputs and Next do not make the printed route incorrect. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [supported, minor] Governance guidance: At rollout, associate peripherals / admin-path: Planning > Inventory > Devices is the portal location from which peripherals can be manually associated. | Found: select Planning and then the Inventory option. There are two main tabs under Inventory: Rooms and Devices. Under the device information, the button "Add room or desk" can be used to associate the peripheral | Fix: Complete the checklist route as 'Planning > Inventory > Devices > device > Configuration > Add room or desk'. The printed route reaches the correct listing but stops before the association control. | Source: https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device
- [contradicted, minor] Governance guidance: At rollout versus Governance controls / consistency: The governance checklist tells the reader to associate peripherals, but the controls table has no peripheral-association row. | Found: Open Planning > Inventory > Devices in the portal and associate unassociated peripherals with their rooms The table covers data ingestion, user collection, auto-association threshold, portal roles and licence assignment, not manual association. | Fix: Remove the manual-association bullet from the governance checklist to align it with the existing controls table; this correction does not require adding a row.
- [contradicted, minor] front matter: action versus defaultState and Why it matters / consistency: The review action rating treats the change as optional despite the page saying existing eligible rooms get the flags without admin action. | Found: action: "review" defaultState: "on" cost: "medium" licensed rooms with associated peripherals get the flags without admin action. | Fix: Set action to 'act-now': the record is Rolling out, the page documents automatic reporting for eligible rooms, cost is medium, and it identifies licensing and collection decisions. The standard reserves review for changes that wait for a choice.
- [supported, minor] front matter: licensing.model / licensing: The room-report licensing model is add-on licensing. | Found: Microsoft Teams Shared Space - Single Space is an add-on license for Teams that can be used for bookable desks, BYOD rooms, and space analytics. | Fix: Keep licensing.model as 'add-on' and cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing, whose table explicitly identifies the licence as an add-on. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing
-->
