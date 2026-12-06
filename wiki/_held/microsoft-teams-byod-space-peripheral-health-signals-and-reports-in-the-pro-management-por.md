---
title: "Microsoft Teams: peripheral health flags in Pro Management portal reports for BYOD rooms and desks"
slug: "microsoft-teams-byod-space-peripheral-health-signals-and-reports-in-the-pro-management-por"
roadmapId: 493319
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "BYOD room reports in the Pro Management portal flag peripherals that look offline or moved; the roadmap also describes peripheral health flags for desk reports in public preview. Admin-facing only; room reports need qualifying room licensing."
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
action: "act-now"
licensing:
  model: "add-on"
  notes: "Room reports need qualifying licensing: Microsoft documents Teams Shared Space or Teams Shared Space - Single Space on the room account, and existing Shared Space licensed devices also confer room analytics; the BYOD page additionally lists Pro-licensed rooms. Microsoft's desk page says desk reports are in preview and need no licence."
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
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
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
  - governs: "Custom portal-role permissions and room-scoped assignments"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > Create role > General settings > Permissions > Role permissions"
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
  - date: "2026-12-06"
    note: "Corrected room-report licensing (Shared Space, Single Space, licensed devices, Pro), the peripheral list, portal role requirements and the API absence; desk flags now attributed to the roadmap; action set to act-now."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-06"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 72
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "bb1a3fb0a7f37d29e05c995d553b3de1"
---

## What's changing

Reports in the Teams Rooms Pro Management portal for bring your own device (BYOD) rooms and desks now mark peripherals that appear to have a problem. A BYOD room is, in Microsoft's definition for the portal, any room without a Microsoft Teams Rooms system or Surface Hub, where people plug their own laptop into shared equipment.

The roadmap item says the reports flag devices that are faulty, undetectable by a PC, missing or moved. The [BYOD rooms page](https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device) on Microsoft Learn describes a **Peripheral Status** column and a best-effort detection algorithm with two states: **offline**, when a peripheral usually seen with others in a room stops sending signals during use, and **moved**, when auto-association places it in a different room. Learn does not describe the faulty, undetectable and missing states separately at the time of writing (December 2026). The flags are built from data the Teams client sends: when a user reaches a meeting's prejoin screen, connected displays and USB audio and video peripherals are scanned and sent to the cloud.

The roadmap item states that room reports require a Teams Shared Devices licence for the room and that desk reports are in public preview. The item is **Rolling out**, General Availability, with a target of June CY2026, for Worldwide (Standard Multi-Tenant) on Teams and Surface Devices. Microsoft's Teams admin release notes list it under June 17, 2026.

## Why it matters

For organisations that run many huddle rooms and hot desks without a Teams Rooms system, nobody usually notices a dead speakerphone or a webcam carried to another room until a meeting fails. These flags give the service owner a list to work from, but only for rooms that are licensed, that have peripherals associated with them, and whose peripherals report unique serial numbers.

The Learn page says BYOD reports now run the detection, and the cloud data setting that feeds them is enabled by default, so licensed rooms with associated peripherals get the flags without admin action. Room reports need qualifying licensing: Microsoft documents Teams Shared Space or Teams Shared Space - Single Space on the room account, and existing Shared Space licensed devices also confer room analytics; the BYOD page additionally lists Pro-licensed rooms. So the decision this item raises is whether the rooms that matter are licensed.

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
- **Licences:** room reports need qualifying licensing: Microsoft documents Teams Shared Space or Teams Shared Space - Single Space on the room account, and existing Shared Space licensed devices also confer room analytics; the BYOD page additionally lists Pro-licensed rooms. Desk reports are in preview.
- **Peripherals:** must be associated with a room or desk, manually or by auto-association, and report a unique serial number.
- **Roles:** to create portal roles, Global Administrator, Teams Administrator or Teams Rooms Pro Manager; to assign roles, a custom role with role management permissions also suffices.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant); Teams and Surface Devices, as the roadmap record lists them.

## Governance guidance

### Before rollout
- List the BYOD rooms where equipment failures cost most, and check in the Microsoft 365 admin center which room accounts hold a Teams Shared Space licence.
- Confirm the **BYOD Rooms and Desk management** setting under Settings > General in the Pro Management portal is on, or decide to leave it off.
- Decide whether any users or groups should be excluded from peripheral data collection with `Set-CsTeamsBYODAndDesksPolicy -DeviceDataCollection Disabled`, knowing that their sessions then stop feeding the reports.

### At rollout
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
<tr><td data-label="Control"><strong>Custom portal-role permissions and room-scoped assignments</strong><br><small class="controls__note">Needs Global Administrator, Teams Administrator or Teams Rooms Pro Manager. Rooms are chosen on the Scope page.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Create role › General settings › Permissions › Role permissions <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which room accounts hold a Teams Shared Space licence, and so appear in BYOD room reports</strong><br><small>User</small><br><small class="controls__note">Assignment pages are written for users; the licensing page describes assigning the licence to room accounts.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two data-collection controls interact: the portal's **BYOD Rooms and Desk management** setting stops peripheral data being ingested for the whole tenant and hides BYOD and desk reports and inventory, while `DeviceDataCollection` in `CsTeamsBYODAndDesksPolicy` stops data from the users the policy is assigned to. Policies are assigned with `Grant-CsTeamsBYODAndDesksPolicy`, as shown on the [bookable desks page](https://learn.microsoft.com/microsoftteams/rooms/bookable-desks). Disabling either removes the data the peripheral flags depend on.

No PowerShell or Graph equivalent is documented for custom portal-role creation or room-scoped assignments, or for the portal cloud-data and auto-association settings, at the time of writing (December 2026). The Teams Shared Space licence is assigned to the room account; Microsoft's assignment steps are written for users and groups.

## Open questions

- How do the roadmap's faulty, undetectable-by-PC and missing states map to the offline and moved states Learn documents? Watch the BYOD rooms page.
- Do desk reports show the same peripheral status, and when do they leave preview? Watch the bookable desks page.
- Will desk reports need a Teams Shared Space licence on each desk once out of preview?
- Can a peripheral flag raise an email notification or ticket, as Teams Rooms incidents do, or is it visible only in the report?

<!-- rationale
risk: Low. The flags are drawn from peripheral data that Teams clients already send for BYOD management, which Microsoft says contains no personally identifiable data, and the collection can be switched off per user or tenant.
cost: Medium. Room reports, where the flags appear, need qualifying licensing such as a Teams Shared Space or Teams Shared Space - Single Space licence on the room account; Microsoft lists one $8 Shared Space licence as enabling four BYOD rooms or bookable desks.
impact: Low. Only administrators and facilities staff with Pro Management portal access see the reports.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].note; Scope: Roles / role: Global Administrator, Teams Administrator or Teams Rooms Pro Manager is sufficient to create portal roles, without a scope qualification. | Found: Teams Administrator or Teams Devices Administrator assigned to an Administrative Unit (AU), can't access the Teams Rooms Pro Management portal, as AUs aren't currently supported. | Fix: Add to controls[3].note and the Scope Roles bullet: 'A Teams Administrator assigned to an Administrative Unit cannot access the portal; use an eligible tenant-level role or a portal role instead.' Keep the existing creation-role list. See https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac#built-in-roles. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: A peripheral must be used by five unique internal users before being shown for management. | Found: This filter requires that each peripheral be used by at least five unique users internal to the same organization before making the peripheral available for management. | Fix: Narrow to 'The BYOD rooms page describes a five-unique-internal-user personal device filter; the bookable desks FAQ instead says desk devices surface after two unique users plug in.' Cite https://learn.microsoft.com/microsoftteams/rooms/bookable-desks#frequently-asked-questions alongside the BYOD page. | Source: https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device
- [supported, minor] Cost and licensing: Price / licensing: Provisioning the paid space licence shows three additional $0 Single Space licences. | Found: When a Teams Shared Space license is provisioned for a bookable desk or BYOD room, the admin will see three additional $0 Microsoft Teams Shared Space - Single Space licenses | Fix: Replace with 'The Shared Space licensing page describes three additional $0 Single Space licences; the desk purchasing guide clarifies that these must be actively acquired and are not generated or provisioned automatically.' Cite https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks#the-process-at-a-glance. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license
- [supported, minor] Cost and licensing: Price / licensing: The cited licensing page says Single Space is available only with an MCA billing account. | Found: the Single Space license is only available for purchase with an MCA billing account. | Fix: Replace with 'The Shared Space licensing page says Single Space requires an MCA billing account; Microsoft's desk purchasing guide also documents acquiring Single Space licences through an Enterprise Agreement in the Volume Licensing Center.' Cite https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks#purchasing-through-volume-licensing-enterprise-agreement. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license
- [supported, minor] controls[3].ui / admin-path: Custom permissions and room-scoped assignments are reached through Settings > Roles > Create role > General settings > Permissions > Role permissions. | Found: go to Settings > Roles. Select Create role. On the General settings page ... On the Permissions page, under Role permissions, choose the permissions for this role | Fix: Keep the existing permission path and append to the note: 'For the room-scoped assignment, continue through Assignments > Members > Scope > Search for room or room group.' The existing path reaches permissions but stops before the room scope. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist asks readers to check the Peripheral Status report, but the controls table has no report-viewing row. | Found: Check the Peripheral Status column on the BYOD tab of Reports; the five controls rows cover ingestion, client collection, auto-association, roles and licensing, not report viewing. | Fix: Remove the 'Check the Peripheral Status column on the BYOD tab of Reports' navigation instruction from the checklist; retain 'Confirm a sample of offline and moved flags in person before acting on them.' No additional control row is required for this correction.
-->
