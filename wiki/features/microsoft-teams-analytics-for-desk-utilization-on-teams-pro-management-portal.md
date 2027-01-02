---
title: "Microsoft Teams: desk utilisation analytics in the Teams Rooms Pro Management portal"
slug: "microsoft-teams-analytics-for-desk-utilization-on-teams-pro-management-portal"
roadmapId: 570648
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Utilisation analytics for bookable desks are rolling out in the Teams Pro Management portal. A desk reports only with an associated peripheral and a Teams Shared Space licence, so admins decide which desks to license and instrument."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Per the roadmap item and MC1490906, a desk needs a Microsoft Teams Shared Space or Shared Space - Single Space licence for analytics. Microsoft Learn lists $8 per desk per month for the paid licence and $0 for single-space licences, three per paid licence."
audiences: ["m365-admin","finops","service-owner"]
tags: ["teams","bookable-desks","pro-management-portal","teams-shared-space","analytics","usage-reports","telemetry","licensing","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 570648"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570648"
    kind: "roadmap"
  - title: "MC1490906: (Updated) Microsoft Teams: Analytics for desk utilization in Teams Pro Management portal"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1490906"
    kind: "message-center"
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Buy and set up Microsoft Teams Shared Space licenses for desks"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Add peripherals to inventory"
    url: "https://learn.microsoft.com/microsoftteams/rooms/get-peripheral-information"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["bookable-desks","microsoft-teams-pro-management-portal-analytics-and-reports-design-refresh","microsoft-teams-byod-space-peripheral-health-signals-and-reports-in-the-pro-management-por","microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices","licensing"]
controls:
  - governs: "Which desks are licensed to produce analytics"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > desk account > Assign licenses > Microsoft Teams Shared Space"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Choose Microsoft Teams Shared Space - Single for a single-space licence. MCA: buy under Marketplace (billing account administrator or billing profile contributor). EA: Volume Licensing Center."
  - governs: "Whether peripheral data is ingested for BYOD rooms and desks"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General > BYOD Rooms and Desk management"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    api: null
    note: "Enabled by default per Learn. Disabling it stops reports for BYOD rooms and desks and hides inventory devices. General control, not a dedicated analytics switch."
  - governs: "Portal-specific role assignments, including who can view reports"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > role > Assignments > Add assignment"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Assign roles: Global Administrator, Teams Administrator, Teams Rooms Pro Manager, or a custom role with role management permissions. Administrative-unit-scoped Teams admins can't access the portal."
  - governs: "Which peripherals are linked to each desk"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Planning > Inventory > Devices > Import"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/get-peripheral-information"
    api: null
    note: "Imports the file prepared with the downloadable Get-TeamsBYODSpaceDevices.ps1 script; its first sheet must be titled PERIPHERALS."
  - governs: "Whether Teams clients send peripheral and desk usage data"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CSTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    note: "Apply with Grant-CSTeamsBYODAndDesksPolicy. Needs MicrosoftTeams 6.5.0 or higher. Feeds BYOD and Bookable Desks reports; not a dedicated analytics switch. Off by default in government clouds."
  - governs: "Whether users can see buildings, on which individual desks in the portal depend (enableBuildings)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -EnableBuildings 'Default:true'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    note: "Needs the Exchange MailRecipients and Places TenantPlacesManagement roles. Building experiences are not automatically enabled for newly onboarded tenants."
  - governs: "Dedicated switch to turn the new desk analytics on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "No such control is documented at the time of writing (December 2026); the rows above are the nearest existing controls."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-16"
    note: "First briefing for this roadmap item: rollout now targeted early December 2026 to mid-January 2027 per MC1490906."
  - date: "2026-11-16"
    note: "Corrected licence purchase routes (MCA and EA) and portal role requirements, added the portal's BYOD Rooms and Desk management setting and the enableBuildings check, and added a PowerShell route for licence assignment. Rollout dates are unchanged."
  - date: "2026-11-17"
    note: "Corrected two command lines in the controls table: the licence assignment call now includes -RemoveLicenses @(), and the enableBuildings change now uses -EnableBuildings 'Default:true'."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected the peripheral script and Get-PlacesSettings commands in the controls table, and replaced the claim that Microsoft has not said whether the portal cloud-data setting and DeviceDataCollection affect desk reports with what the BYOD Learn page states."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 94 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 111 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected the portal path for BYOD Rooms and Desk management, removed the peripheral script as an automation call, switched the enableBuildings call to Set-PlacesSettings and replaced the unsupported onboarding-date default with Learn's wording."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 103 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Narrowed the portal role row to portal-specific role assignments with the full assignment path, and corrected the Get-PlacesSettings and Set-PlacesSettings role requirements."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Status now Rolling out per the roadmap record; licence-assignment path completed to the licence choice, the Teams Shared Space page's wording on single-space licences added, and two checklist steps without matching control rows narrowed or removed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 100 statements confirmed"
  - date: "2026-12-09"
    note: "Status now Launched per the roadmap record; added the Desks usage report path and metrics, the April 2026 per-space licensing change, and a confirmed licence-assignment command."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 120 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
version: 8
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 106
  confirmed: 105
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "0a24eed80cdd9d3b39329a040b1c279a"
---

## What's changing

Microsoft is adding utilisation analytics for Teams bookable desks to the Teams Pro Management portal, alongside the analytics the portal already gives for meeting rooms. Microsoft's notice MC1490906 says the insights cover desk utilisation, reservations, occupancy and peak usage patterns, with desk-specific filters including location and desk mode. Microsoft Learn calls the portal the Teams Rooms Pro Management portal.

The roadmap item and MC1490906 both say that, for analytics to be enabled, a desk must have one or more peripheral devices associated and be licensed with a Microsoft Teams Shared Space or Microsoft Teams Shared Space - Single Space licence. The notice asks for those two conditions and sets no act-by date. Microsoft has not stated whether the analytics appear for qualifying desks without an administrator turning anything on.

The roadmap item is Launched, targeted for December CY2026, General Availability, Worldwide (Standard Multi-Tenant), Web. MC1490906, updated 28 October 2026, says rollout begins in early December 2026 (previously early November) and is expected to complete by mid-January 2027 (previously mid-December 2026), so expect some tenants not to see it until then.

Microsoft Learn's bookable desks page already documents a Desks usage report under Analytics & Reports > Reports > Desks usage, with utilisation, reservations, reservation occupancy and a peak utilisation table by day and hour. Its metrics only measure usage between 8:00 AM and 5:00 PM on weekdays. The same page's FAQ says these reports are currently in preview and don't require a licence to access, while the roadmap lists General Availability and a licence per desk. Microsoft has not said whether that report is the analytics this item announces.

## Why it matters

This gives workplace and IT teams a measured view of which desks are used, and ties that view to a per-desk licence. Because analytics need a licensed desk with an associated peripheral, the desks you license and instrument decide which desks you can see. Expect an unlicensed or uninstrumented desk to be a blind spot in the reports.

Microsoft has not stated what happens on arrival, and no source says desk booking changes for users. The rollout runs to mid-January 2027, so decide now which buildings you want measured and what the licences will cost, and confirm that the Teams client data collection that feeds the reports is not switched off for the people who sit at those desks.

## Risk assessment

**Data exposure**

- The reports draw on desk reservations and on peripheral data crowdsourced from the Teams desktop client; the bookable desks page says no personally identifiable data is collected. The detailed view for a desk also counts the Teams meetings held at it and the share rated Good for quality. Anyone with a portal role that can view reports sees the results; the role assignment path is a row in the controls table.

**Security & identity**

- Portal access is role-based. Site Lead has access to reports, and the RBAC page gives Reports view to Global Administrator, Teams Administrator, Teams Devices Administrator and Global Reader. A Teams Administrator or Teams Devices Administrator assigned to an administrative unit can't access the portal.

**Autonomy & actions**

- No change: the roadmap item and MC1490906 describe reporting only, and neither says the analytics release, reassign or change a desk.

**Change & support**

- Missing data is the likely support issue. A peripheral is not supported if its serial number cannot be collected, is not unique or contains special characters, and individual desks don't show in the portal if enableBuildings is not enabled for the tenant.
- Disabling the portal's BYOD Rooms and Desk management setting stops reports for BYOD rooms and desks, and disabling DeviceDataCollection for some users stops BYOD and desk information flowing to the service. Neither is a dedicated analytics switch, so check the reports after changing either.

## Cost and licensing

Each analysed desk needs a Microsoft Teams Shared Space or Microsoft Teams Shared Space - Single Space licence, according to the roadmap item and MC1490906. The [Places desk licensing page](https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks) says each desk needs exactly one licence to unlock reservation, auto-release/check-in and analytics. The [Teams Shared Space licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license) says individual desk booking changed from a per-user to a per-space licensing model in April 2026, and that IT admins can view usage analytics for bookable desks in the Teams Rooms Pro Management portal and the Places Management Web app.

The Places page lists the paid Shared Space licence at $8 per desk per month and the Single Space licence at $0, three per paid licence, for an effective rate of about $2 per desk per month. Costs shown exclude applicable taxes, fees and other charges. The Places page says the single-space licences are not generated or provisioned automatically and must be acquired; the Teams Shared Space page instead says the admin will see three additional $0 Single Space licences once a Shared Space licence is provisioned for a bookable desk. Single-space licences are for desks, and Teams devices will not accept them. The Teams Shared Space page also says a Shared Space licence used for a device, such as a desk dock, can't be used to acquire Single Space licences.

The purchase route depends on your agreement. For a Microsoft Customer Agreement (MCA), the Places page documents Marketplace in the Microsoft 365 admin center, which needs billing account administrator or billing profile contributor permissions. For an Enterprise Agreement (EA), it says to use the Volume Licensing Center. The Teams Shared Space page says the Single Space licence is only available for purchase with an MCA billing account, so confirm the route with your reseller.

The bookable desks page says the desk usage reports are currently in preview and don't require a licence to access; Microsoft has not reconciled that with the roadmap's licensing condition. The Places licensing pages publish no separate meter or charge for desk analytics at the time of writing (December 2026). Indirect costs are admin time for peripheral association and licence assignment, and procurement lead time: the Places page says reseller orders can take several weeks.

## Scope

The roadmap item lists Microsoft Teams, Worldwide (Standard Multi-Tenant), the Web platform and General Availability. MC1490906 gives a rollout window of early December 2026 to mid-January 2027.

The analytics apply to desks. Microsoft Learn describes individual desks and desk pools, and Microsoft recommends individual desks for more detailed utilisation analytics. Automatic peripheral association is supported only for individual desks at this time, and individual desks also need enableBuildings for the tenant to appear in the portal. The bookable desks prerequisites include the new Teams desktop app on Windows or Mac for users.

Portal roles and licence purchase need the permissions listed in the controls table.

## Governance guidance

### Before rollout

- Decide which buildings and desks you want measured, and count them against the one-paid-to-three-single-space licence ratio before ordering.
- Confirm which agreement (MCA or EA) your organisation buys on, and who holds the billing permissions that purchase route needs.
- Check that enableBuildings is on for the tenant, because individual desks don't appear in the portal otherwise.
- Review who can view reports in the portal (Teams Rooms Pro Manager, Site Lead and the Microsoft Entra roles), and add assignments under Settings > Roles where needed.

### At rollout

- Assign a Shared Space or Shared Space - Single Space licence to each desk account in the Microsoft 365 admin center.
- Associate peripherals with each desk by importing a PERIPHERALS file or by letting the portal auto-associate them, and confirm each peripheral reports a unique serial number.
- Confirm that BYOD Rooms and Desk management is enabled in the portal and that DeviceDataCollection is not disabled for the users who sit at measured desks.

### After rollout

- Open Analytics & Reports > Reports > Desks usage and compare figures with bookings for a sample of desks, allowing for the 8:00 AM to 5:00 PM weekday window.
- Reconcile assigned licences against desks that report, and remove licences from desks you retire.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which desks are licensed to produce analytics</strong><br><small class="controls__note">Choose Microsoft Teams Shared Space - Single for a single-space licence. MCA: buy under Marketplace (billing account administrator or billing profile contributor). EA: Volume Licensing Center.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › desk account › Assign licenses › Microsoft Teams Shared Space <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether peripheral data is ingested for BYOD rooms and desks</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default per Learn. Disabling it stops reports for BYOD rooms and desks and hides inventory devices. General control, not a dedicated analytics switch.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General › BYOD Rooms and Desk management <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Portal-specific role assignments, including who can view reports</strong><br><small>Tenant</small><br><small class="controls__note">Assign roles: Global Administrator, Teams Administrator, Teams Rooms Pro Manager, or a custom role with role management permissions. Administrative-unit-scoped Teams admins can't access the portal.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › role › Assignments › Add assignment <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which peripherals are linked to each desk</strong><br><small class="controls__note">Imports the file prepared with the downloadable Get-TeamsBYODSpaceDevices.ps1 script; its first sheet must be titled PERIPHERALS.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Planning › Inventory › Devices › Import <a href="https://learn.microsoft.com/microsoftteams/rooms/get-peripheral-information" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Teams clients send peripheral and desk usage data</strong><br><small>User</small><br><small class="controls__note">Apply with Grant-CSTeamsBYODAndDesksPolicy. Needs MicrosoftTeams 6.5.0 or higher. Feeds BYOD and Bookable Desks reports; not a dedicated analytics switch. Off by default in government clouds.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CSTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bookable-desks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can see buildings, on which individual desks in the portal depend (enableBuildings)</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Exchange MailRecipients and Places TenantPlacesManagement roles. Building experiences are not automatically enabled for newly onboarded tenants.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -EnableBuildings 'Default:true'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Dedicated switch to turn the new desk analytics on or off</strong><br><small>Tenant</small><br><small class="controls__note">No such control is documented at the time of writing (December 2026); the rows above are the nearest existing controls.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no dedicated switch for the new desk analytics at the time of writing (December 2026), so the practical levers are licensing, peripheral association, the portal's BYOD Rooms and Desk management setting and the Teams client policy. Both also affect BYOD room reports, not only the new desk analytics.

For portal roles, the RBAC page says creating or editing roles needs Global Administrator or Teams Administrator in Microsoft Entra ID, or Teams Rooms Pro Manager in the portal; assigning roles also works with a custom role that has role management permissions.

The DeviceDataCollection policy needs the MicrosoftTeams module at version 6.5.0 or higher, and the bookable desks page says the policy is off by default for government clouds. Set-PlacesSettings needs both the Exchange MailRecipients role and the Places TenantPlacesManagement role, and changes can take up to 12 hours to take effect. Places analytics has its own -SpaceAnalyticsEnabled parameter, which the reference says controls whether users have access to Analytics; that page does not mention the Pro Management portal.

## Open questions

- Is the new analytics view the Desks usage report that Learn describes as in preview, or a separate release? Watch MC1490906 and the bookable desks page on Learn.
- Do people who view the reports need a licence (Learn's FAQ says the preview reports need none), or only the desks (the roadmap item)?
- Do desk pools get the new analytics, given that the licensing condition is worded for a desk? Watch the bookable desks page.
- Will desks without a licence or peripheral show as unused or be left out, and where will the location and desk mode filters be documented?
- Will a tenant setting or API specific to desk analytics in the Pro Management portal be published?

<!-- rationale
risk: Low. The change adds admin-facing reports on desk use, and neither the roadmap item nor MC1490906 says it changes any desk or user; the data feeding it is the existing Teams client peripheral collection.
cost: Medium. Each analysed desk needs a Microsoft Teams Shared Space or Shared Space - Single Space licence; Microsoft Learn lists the paid licence at $8 per desk per month with three $0 single-space licences per paid one.
impact: Low. Administrators and portal role holders see the analytics; the roadmap item and Microsoft's notice describe no change for people who book desks.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: The Places purchasing page says each desk needs exactly one licence to unlock reservation, auto-release/check-in and analytics. | Found: each desk needs exactly one license to unlock three capabilities: reservation, auto-release/check-in, and analytics. | Fix: After this sentence add: 'The separate Places license requirements page says that when a building meets its Places analytics licensing requirements, occupancy reports work for all rooms, desk pools and desks in that building without each space needing its own licence.' Cite https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements#places-analytics-license-requirements. Keep the roadmap's separate Pro Management portal licensing condition. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [supported, minor] Cost and licensing / licensing: The Places purchasing guidance describes Single Space licences as for desks and not accepted by Teams devices. | Found: A free sub-SKU, three per paid license. Assignable only to desks; Teams devices will not accept it. | Fix: Replace 'Single-space licences are for desks' with 'The Places desk purchasing page describes single-space licences as assignable only to desks; the Teams Shared Space licensing page and the Places license requirements page also allow them for BYOD rooms.' Cite the already listed https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license and https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements. Keep 'Teams devices will not accept them.' | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells readers to check Desks usage, but the controls table has no corresponding report row. | Found: Open Analytics & Reports > Reports > Desks usage and compare figures with bookings for a sample of desks. The table covers licensing, ingestion, role assignments, peripheral import, client collection, buildings and a dedicated-switch gap, but not that report. | Fix: Remove the After rollout bullet 'Open Analytics & Reports > Reports > Desks usage and compare figures with bookings for a sample of desks, allowing for the 8:00 AM to 5:00 PM weekday window.' Keep the verified report path and measurement window in What's changing; do not add a controls-table row.
-->
