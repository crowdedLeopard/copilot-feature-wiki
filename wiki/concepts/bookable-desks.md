---
kind: "concept"
title: "Bookable desks: how desks are set up, booked by plug-in and licensed"
slug: "bookable-desks"
summary: "A bookable desk is a desk or desk pool held as an Exchange resource mailbox and a Microsoft Places place, reserved from Outlook, Teams or Places or by plugging into its peripherals. Admins use its mode, booking policy and space licence to decide who sits where."
created: "2026-12-08"
updated: "2026-12-08"
version: 2
tags: ["bookable-desks","microsoft-places","teams-rooms","teams-shared-space","byod-rooms","exchange","licensing","powershell"]
covers: []
sources:
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Desks"
    url: "https://learn.microsoft.com/microsoft-365/places/configure-desk-booking"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Buy and set up Microsoft Teams Shared Space licenses for desks"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks"
    kind: "learn"
  - title: "Places Administration Web App"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    kind: "learn"
  - title: "Set-PlaceV3"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3"
    kind: "learn"
  - title: "Set-CalendarProcessing"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps"
    kind: "learn"
  - title: "Enable check in and autorelease (Desks)"
    url: "https://learn.microsoft.com/microsoft-365/places/room-desk-booking/enable-checkin-desks"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
  - title: "Configuring Places"
    url: "https://learn.microsoft.com/microsoft-365/places/configuring-places/buildings-floors-sections"
    kind: "learn"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Set-CsTeamsWorkLocationDetectionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy?view=teams-ps"
    kind: "learn"
  - title: "Set up your account as a Places Admin"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/set-up-your-account-places-admin"
    kind: "learn"
  - title: "desk resource type"
    url: "https://learn.microsoft.com/graph/api/resources/desk?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update place"
    url: "https://learn.microsoft.com/graph/api/place-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Accessing the Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service"
    kind: "learn"
related: ["microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices","microsoft-teams-byod-space-peripheral-health-signals-and-reports-in-the-pro-management-por","microsoft-teams-workplace-check-in-via-wi-fi-allows-easy-coordination-in-the-office","m365-new-profile-cards-for-buildings-rooms-and-desks","teams-premium","licensing"]
controls:
  - governs: "Whether a desk or desk pool can be booked, and how: Reservable, Drop-in, Assigned or Unavailable"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "desk or desk pool > ellipsis (...) > Edit properties > Mode"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-PlaceV3 -Identity <PlaceId> -Mode @{Name='DropIn'}"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3"
    note: "Assigned applies to individual desks only and needs an assigned user; desk pools support Reservable, DropIn and Unavailable."
  - governs: "Which users or groups can reserve a desk or desk pool"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "place > ellipsis (...) > Edit reservation settings > Restrict reservation to specific users or groups"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing -Identity <desk mailbox> -BookInPolicy <group> -AllBookInPolicy $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps"
    note: "Exchange Online PowerShell. Not available while the desk is Assigned or Unavailable."
  - governs: "Whether an unclaimed desk booking is released automatically"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "place > ellipsis (...) > Edit reservation settings > Enable automatic release if no one checks in"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing -Identity <desk mailbox> -EnableAutoRelease $true"
      docs: "https://learn.microsoft.com/microsoft-365/places/room-desk-booking/enable-checkin-desks"
    note: "Default window 10 minutes; -PostReservationMaxClaimTimeInMinutes changes it. Reservable desks and pools only; changes take up to 48 hours."
  - governs: "Whether users can use Places finder and book individual desks"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -PlacesFinderEnabled 'Default:false'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    note: "Scope parameters can target a subset of users. Not enabled automatically for newly onboarded tenants; changes take up to 12 hours."
  - governs: "Whether buildings, and so desks, are visible in Places and the Pro Management portal"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -EnableBuildings 'Default:true'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    note: "Buildings are not visible across Places experiences by default."
  - governs: "Whether a user's Teams client sends peripheral data for desk association and reports"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    note: "Teams PowerShell module 6.5.0 or later. Off by default in government clouds."
  - governs: "How many unique user signals are needed before a peripheral is linked to a desk automatically"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    api: null
    note: "Minimum two unique signals, no maximum. Individual desks only."
  - governs: "Whether users can have their work location updated when they connect to a bookable desk"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsWorkLocationDetectionPolicy -Identity <policy name> -EnableWorkLocationDetection $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy?view=teams-ps"
    note: "Makes the feature available; each user still opts in in Teams settings."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-08"
    note: "New concept page: how bookable desks are set up in Places and Exchange, booked by plug-in through Teams, licensed per desk since April 2026, and where their controls are."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 102 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: Places needs an Exchange Online mailbox in hybrid tenants; Pro Management portal roles and licence prerequisite now stated instead of left open; licence assignment path and differing Single Space wording clarified."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-17"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 111
  confirmed: 111
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6d99dd3ed5014922b4e45230da75acb3"
---

## What it is

A bookable desk is a desk, or a pool of desks, that exists as a resource mailbox in Exchange Online and as a place in the Microsoft Places directory, so that people can reserve it from Outlook, Teams or the Places app. Microsoft Teams adds a second route: when a user plugs their laptop into a monitor or other peripheral linked to the desk, Teams reserves the desk for them.

### Two kinds of desk

| | Individual desk | Desk pool |
|---|---|---|
| Name in Exchange | desk | workspace |
| What a booking reserves | One specific seat | One of the pool's seats, until the capacity the admin sets is taken |
| Modes | Reservable, DropIn, Assigned, Unavailable | Reservable, DropIn, Unavailable |
| Automatic peripheral association | Supported | Manual association only |

### How the parts fit together

- **Places directory.** Desks sit in a strict hierarchy: Building > Floor > Section > Desk. Setting a desk's mode to Reservable or Drop-in makes it bookable, and Places creates a desk mailbox if none is given. Building visibility (`EnableBuildings`) must be on, or desks do not show in the Teams Rooms Pro Management portal.
- **Exchange calendar processing.** The desk mailbox's booking settings decide who may book it and whether an unclaimed booking is released.
- **Teams Rooms Pro Management portal.** Holds the peripheral inventory that links monitors and other devices to desks, and the desk usage reports. Peripherals are identified by product ID, vendor ID and serial number, using data crowdsourced from users' Teams desktop clients.
- **Teams policies.** One decides whether a user's Teams client sends that peripheral data; another lets users opt in to having their work location set to the office when they connect to a desk.

## Why it matters

A desk's mode and its mailbox's booking settings decide who can sit where, and the peripheral link decides whether plugging in creates a reservation without anyone opening a calendar. A Drop-in desk with linked peripherals is reserved for whoever connects first, so the peripheral inventory is part of the booking system: a monitor linked to the wrong desk books the wrong desk.

The same crowdsourced peripheral signal feeds the desk usage reports and, for users who opt in, their work location. Microsoft states that no personally identifiable data is collected and that the collection policy is off by default in government clouds.

## Cost and licensing

- **Core, with a user licence.** Users with one of the plans on the Places licence requirements page (for example Microsoft 365 or Office 365 E1, E3, E5, Microsoft 365 Business Basic, Standard, Premium, or Microsoft 365 F1, F3) get booking of rooms and workspaces (desk pools) and desk assignment as core features. In Exchange hybrid environments, Places features require the user's mailbox to be managed in Exchange Online; users with an on-premises mailbox cannot access the Places app or Places finder.
- **Space licence for individual desks.** Individual desk booking, autorelease and occupancy reports for an individual desk need a space licence on the desk: Microsoft Teams Shared Space (MTSS) or Microsoft Teams Shared Space – Single Space (MTSS-SS). Each desk needs exactly one licence, which unlocks reservation, auto-release/check-in and analytics. The licence is assigned in the Microsoft 365 admin center under **Users > Active users > desk account > Assign licenses**, choosing Microsoft Teams Shared Space or, for the free plan, Microsoft Teams Shared Space - Single.
- **Ratio and price.** Each purchased MTSS licence entitles the organisation to three MTSS-SS licences at no cost; they are not provisioned automatically and must be acquired. The Teams Shared Space licensing overview instead says the admin will see three additional $0 licences once the paid licence is provisioned. Using an MTSS licence for a Teams common area phone forfeits the three free licences. The desk licence purchase guide lists MTSS at $8 per desk per month and MTSS-SS at $0, about $2 per desk per month in effect, excluding taxes and fees.
- **Teams Premium transition.** Configure desk booking says that for a limited time users with a Teams Premium licence can also book desks without a space licence; the licence requirements page says customers with active Teams Premium subscriptions keep premium features until renewal.
- **Reports.** Desk usage reports in the Pro Management portal are in preview and need no licence. Opening the portal itself needs at least one pro, premium or Teams Shared Device licence; no desk-only exception is stated.

Teams desk hub devices carry their own licensing; see [/features/microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices/](/features/microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices/).

## Risks and limits

- **Unsupported peripherals.** A peripheral is not supported if its serial number cannot be collected, is not unique or contains special characters, so plugging into that device will not book the desk.
- **Desk pools need manual mapping.** Automatic association works only for individual desks; peripherals on desk pools must be mapped by hand.
- **Association threshold.** The minimum is two unique user signals. A low threshold links peripherals sooner; a higher one waits for more users before a desk becomes bookable by plug-in.
- **Switching off data collection.** Disabling `DeviceDataCollection` for users stops BYOD and desk information from those users reaching the service, which the solution needs to activate plug-in experiences and build Bookable Desks reports.
- **Booking policy overwrites.** Setting `BookInPolicy` with a list overwrites any existing values on the mailbox, so a script can silently remove groups that were allowed to book.
- **Locked modes.** Reservation settings cannot be changed while a desk is Assigned or Unavailable, and Drop-in desks have no advance booking or autorelease.
- **Reports cover office hours only.** Usage metrics count only 8:00 AM to 5:00 PM on weekdays.
- **Delays.** A new desk account takes 24 to 48 hours to appear in Outlook, Teams and the Pro Management portal; Places settings take up to 12 hours; autorelease changes up to 48 hours.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a desk or desk pool can be booked, and how: Reservable, Drop-in, Assigned or Unavailable</strong><br><small class="controls__note">Assigned applies to individual desks only and needs an assigned user; desk pools support Reservable, DropIn and Unavailable.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>desk or desk pool › ellipsis (...) › Edit properties › Mode <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlaceV3 -Identity &lt;PlaceId&gt; -Mode @{Name='DropIn'}</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can reserve a desk or desk pool</strong><br><small class="controls__note">Exchange Online PowerShell. Not available while the desk is Assigned or Unavailable.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>place › ellipsis (...) › Edit reservation settings › Restrict reservation to specific users or groups <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing -Identity &lt;desk mailbox&gt; -BookInPolicy &lt;group&gt; -AllBookInPolicy $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an unclaimed desk booking is released automatically</strong><br><small class="controls__note">Default window 10 minutes; -PostReservationMaxClaimTimeInMinutes changes it. Reservable desks and pools only; changes take up to 48 hours.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>place › ellipsis (...) › Edit reservation settings › Enable automatic release if no one checks in <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing -Identity &lt;desk mailbox&gt; -EnableAutoRelease $true</code> <a href="https://learn.microsoft.com/microsoft-365/places/room-desk-booking/enable-checkin-desks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Places finder and book individual desks</strong><br><small>Tenant</small><br><small class="controls__note">Scope parameters can target a subset of users. Not enabled automatically for newly onboarded tenants; changes take up to 12 hours.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -PlacesFinderEnabled 'Default:false'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether buildings, and so desks, are visible in Places and the Pro Management portal</strong><br><small>Tenant</small><br><small class="controls__note">Buildings are not visible across Places experiences by default.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -EnableBuildings 'Default:true'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user's Teams client sends peripheral data for desk association and reports</strong><br><small>User</small><br><small class="controls__note">Teams PowerShell module 6.5.0 or later. Off by default in government clouds.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How many unique user signals are needed before a peripheral is linked to a desk automatically</strong><br><small>Tenant</small><br><small class="controls__note">Minimum two unique signals, no maximum. Individual desks only.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General <a href="https://learn.microsoft.com/microsoftteams/rooms/bookable-desks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can have their work location updated when they connect to a bookable desk</strong><br><small>User</small><br><small class="controls__note">Makes the feature available; each user still opts in in Teams settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsWorkLocationDetectionPolicy -Identity &lt;policy name&gt; -EnableWorkLocationDetection $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsworklocationdetectionpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Places has three built-in roles: Places Administrator, Places Building Administrator and Places Desk Administrator. Managing Places in PowerShell needs the Exchange Online management roles TenantPlacesManagement and MailRecipient; the Exchange administrator role covers mail recipients. The Places management web app needs `EnablePlacesWebApp` on for the tenant, and the admin account needs an Exchange licence and a mailbox. In the Pro Management portal, roles created under **Settings > Roles** grant access to the inventory and to peripheral association. Portal access comes from the Teams Administrator, Teams Devices Administrator or Global Reader Entra roles, or direct portal role assignments, but not from those Teams roles scoped to an Administrative Unit.

**How they interact.** The mode comes first: restricting reservation to users or groups works on Reservable and Drop-in desks, while advance-booking limits and autorelease work on Reservable desks only. Microsoft Graph's desk resource also carries a `mode` property, which the Update place operation can change.

**Peripheral mapping.** Besides automatic association, an admin can link a device in the Pro Management portal under **Planning > Inventory > Devices**, selecting a device tagged **Needs action** and then **Add device to a room or desk**.

**Not enforced.** The work location policy only makes the feature available; each user opts in under **Settings > Privacy > Manage my work location** in Teams.

## What to check

- Check that `EnableBuildings` and `PlacesFinderEnabled` are set for the users who book individual desks.
- Review each desk's mode in the Places management web app and confirm Assigned desks name the right person and Drop-in desks have linked peripherals.
- Count individually bookable desks against MTSS and MTSS-SS licences held, and note when any Teams Premium subscription renews.
- Review `BookInPolicy` on desk mailboxes in restricted areas.
- Check the `DeviceDataCollection` value in each Teams BYOD and desks policy and who it is granted to.
- Review the association threshold under **Settings > General** in the Pro Management portal.

## Open questions

- Outside government clouds, what is the default of `DeviceDataCollection` in the Global Teams BYOD and desks policy?
- What happens to existing reservations on an individual desk when a Teams Premium subscription renews and the desk has no space licence?
- Will automatic peripheral association be extended to desk pools?

<!-- verifier-findings (2026-12-17, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Space licence for individual desks / licensing: Occupancy reports for an individual desk require a space licence on that desk. | Found: Both plans are assigned the same way, and each desk needs exactly one license to unlock three capabilities: reservation, auto-release/check-in, and analytics. | Fix: Remove 'and occupancy reports for an individual desk' from the per-desk licence requirement. Add: 'The purchase guide groups analytics with per-desk licensing, but the Places licence requirements page says occupancy reports cover all rooms, desk pools and desks in an eligible building without a licence on each reported space. Building eligibility requires a Teams Premium subscription purchased before April 1, 2026, until renewal, or a Microsoft Teams Shared Space subscription and at least 10 individually licensed desks in that building.' Cite the already-listed https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements#places-analytics-license-requirements. This is a disagreement between Microsoft pages, not an unsupported licensing assertion. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [supported, minor] Cost and licensing: Space licence for individual desks / licensing: The desk space licence unlocks check-in as part of auto-release/check-in. | Found: each desk needs exactly one license to unlock three capabilities: reservation, auto-release/check-in, and analytics. | Fix: Replace 'auto-release/check-in' with 'autorelease' in the sentence listing licence benefits. Add: 'Although the purchase guide groups autorelease and check-in together, the Places FAQ says checking in to a building, room or desk requires no additional licence; a space licence enables the autorelease policy.' Add https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions#licensing to sources; this also supplies the transition qualification noted elsewhere in this verdict. The FAQ states: 'Checking in to a building, a room, or a desk doesn't require any additional license.' | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [supported, minor] Cost and licensing: Space licence for individual desks / licensing: Assigning one desk space licence unlocks analytics. | Found: each desk needs exactly one license to unlock three capabilities: reservation, auto-release/check-in, and analytics. | Fix: Narrow 'which unlocks reservation, auto-release/check-in and analytics' to 'for individual desk booking and autorelease'. Explain the purchase guide's differing analytics wording using the building-eligibility sentence specified for the occupancy-report finding. The already-cited licence requirements page says Places generates analytics only with qualifying pre-April 2026 Teams Premium coverage until renewal, or a Shared Space subscription and at least 10 licensed individual desks in the building; one licensed desk alone does not establish that eligibility. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [supported, minor] Cost and licensing: Teams Premium transition / licensing: The licence requirements page says customers with active Teams Premium subscriptions keep premium features until renewal. | Found: To ensure a smooth transition, customers with active Teams Premium subscriptions continue to enjoy premium features until renewal. | Fix: After the existing attribution add: 'The Places FAQ specifies that this transition applies to customers who purchased Teams Premium before April 1, 2026.' The FAQ at https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions#licensing states: 'Customers who purchased Teams Premium before April 1, 2026 can continue using Places premium capabilities until renewal.' Include that URL with the source addition specified for the check-in finding. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
- [supported, minor] Governance controls: Peripheral mapping / admin-path: Manual association uses Pro Management portal > Planning > Inventory > Devices > device tagged Needs action > Add device to a room or desk. | Found: Navigate to Planning > Inventory > Devices > select an unassociated device (one with a Needs action tag). Select Add device to a room or desk | Fix: Keep the supported path and add: 'The BYOD inventory guide labels the association button Add room or desk on the selected peripheral group's Configuration tab.' The already-cited https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device states this alternative label in Device detailed view. | Source: https://learn.microsoft.com/microsoftteams/rooms/bookable-desks
-->
