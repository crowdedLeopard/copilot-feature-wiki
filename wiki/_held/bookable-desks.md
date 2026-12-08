---
kind: "concept"
title: "Bookable desks: how desks are set up, booked by plug-in and licensed"
slug: "bookable-desks"
summary: "A bookable desk is a desk or desk pool held as an Exchange resource mailbox and a Microsoft Places place, reserved from Outlook, Teams or Places or by plugging into its peripherals. Admins use its mode, booking policy and space licence to decide who sits where."
created: "2026-12-08"
updated: "2026-12-08"
version: 1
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
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 102
  confirmed: 99
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "47b27e8f34b87e17d61fcc89d9bd839e"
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

A booking made by plugging in also appears as the user's desk booking for the day in Places.

## Why it matters

A desk's mode and its mailbox's booking settings decide who can sit where, and the peripheral link decides whether plugging in creates a reservation without anyone opening a calendar. A Drop-in desk with linked peripherals is reserved for whoever connects first, so the peripheral inventory is part of the booking system: a monitor linked to the wrong desk books the wrong desk.

The same crowdsourced peripheral signal feeds the desk usage reports and, for users who opt in, their work location. Microsoft states that no personally identifiable data is collected and that the collection policy is off by default in government clouds.

## Cost and licensing

- **Core, with a user licence.** Users with one of the plans on the Places licence requirements page (for example Microsoft 365 or Office 365 E1, E3, E5, Microsoft 365 Business Basic, Standard, Premium, or Microsoft 365 F1, F3) get booking of rooms and workspaces (desk pools) and desk assignment as core features.
- **Space licence for individual desks.** Individual desk booking, autorelease and occupancy reports for an individual desk need a space licence on the desk: Microsoft Teams Shared Space (MTSS) or Microsoft Teams Shared Space – Single Space (MTSS-SS). Each desk needs exactly one licence, which unlocks reservation, auto-release/check-in and analytics. The licence is assigned to the desk account in the Microsoft 365 admin center under **Users > Active users > Assign licenses**.
- **Ratio and price.** Each purchased MTSS licence entitles the organisation to three MTSS-SS licences at no cost; they are not provisioned automatically and must be acquired. Using an MTSS licence for a Teams common area phone forfeits the three free licences. [Buy and set up Microsoft Teams Shared Space licenses for desks](https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks) lists MTSS at $8 per desk per month and MTSS-SS at $0, about $2 per desk per month in effect, excluding taxes and fees.
- **Teams Premium transition.** Two pages word this differently. Configure desk booking says that for a limited time users with a Teams Premium licence can also book desks without a space licence; the licence requirements page says customers with active Teams Premium subscriptions keep premium features until renewal.
- **Reports.** Desk usage reports in the Pro Management portal are in preview and need no licence.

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

**Roles.** Places has three built-in roles: Places Administrator, Places Building Administrator and Places Desk Administrator. Managing Places in PowerShell needs the Exchange Online management roles TenantPlacesManagement and MailRecipient; the Exchange administrator role covers mail recipients. The Places management web app needs `EnablePlacesWebApp` on for the tenant, and the admin account needs an Exchange licence and a mailbox. In the Pro Management portal, roles created under **Settings > Roles** grant access to the inventory and to peripheral association.

**How they interact.** The mode comes first: restricting reservation to users or groups works on Reservable and Drop-in desks, while advance-booking limits and autorelease work on Reservable desks only. Microsoft documents both the Places management web app and `Set-CalendarProcessing` for these settings. Microsoft Graph's desk resource also carries a `mode` property, which the Update place operation can change.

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
- Which licence or role does an administrator need to open the Teams Rooms Pro Management portal for desks alone?
- Will automatic peripheral association be extended to desk pools?

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Core / licensing: Users with one of the supported plans get core desk-pool booking and desk assignment, without a mailbox-location qualification. | Found: In Exchange hybrid environments, Places features are only available for users with a mailbox managed in Exchange Online. Users with an on-premises mailbox can't access the Places app, Places finder, or other Places features such as work plans. | Fix: Append to the Core bullet: 'In Exchange hybrid environments, Places features require the user's mailbox to be managed in Exchange Online; users with an on-premises mailbox cannot access Places app or Places finder.' Keep the existing supported-plan examples and core-feature statement. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
- [contradicted, blocker] Open questions: Pro Management portal access / absence: Which administrator role grants Pro Management portal access for desks is an open question. | Found: Microsoft Entra built-in roles: Global Administrator, Teams Administrator, Teams Devices Administrator, Global Reader. ... Direct roles assignment within the Teams Rooms Pro Management Portal. | Fix: Remove the role part of this open question. Add: 'Pro Management portal access uses supported Microsoft Entra roles, including Teams Administrator, Teams Devices Administrator and Global Reader, or direct portal role assignments. Teams Administrator and Teams Devices Administrator assignments scoped to an Administrative Unit do not grant portal access.' Cite https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service. | Source: https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service
- [contradicted, blocker] Open questions: Pro Management portal access / absence: The licence requirement for opening the Pro Management portal for desks is not documented. | Found: To have access to the portal, you'll need at least one pro, premium, or Teams Shared Device (TSD) license. | Fix: Remove the licence part of this open question. Replace it with: 'The BYOD portal documentation lists at least one pro, premium or Teams Shared Device licence as a prerequisite for portal access; it does not state a separate desk-only exception.' Cite https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device. Keep this tenant portal prerequisite distinct from the licence-free preview report access statement. | Source: https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Space licence / admin-path: Desk licences are assigned through Microsoft 365 admin center > Users > Active users > Assign licenses. | Found: In the left navigation, expand Users and select Active users. - Search for the desk account you want to license and select it to open its details. - Choose Assign licenses, select Microsoft Teams Shared Space, and save. | Fix: Expand the path to 'Microsoft 365 admin center > Users > Active users > desk account > Assign licenses > Microsoft Teams Shared Space' for the paid licence; the equivalent free-plan selection is 'Microsoft Teams Shared Space - Single'. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [supported, minor] Cost and licensing: Ratio and price / licensing: The three free licences are not provisioned automatically and must be acquired. | Found: The three single-space licenses are not generated or provisioned automatically. Purchasing the paid license creates the entitlement; you must then actively acquire the single-space licenses yourself. | Fix: Retain the explicit-acquisition instruction, but add: 'The Teams Shared Space licensing overview instead says the admin will see three additional $0 licences after provisioning the paid licence; its acquisition section also says those licences can be acquired.' Cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license for this differing wording. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks
- [supported, minor] Cost and licensing: Teams desk hub devices; sources / licensing: Teams desk dock devices carry device licensing of their own. | Found: Desk dock for bookable desks ... Note that each license enables one device. When a Teams Shared Space license is used for a device, you cannot use it to acquire additional Shared Space - Single Space licenses for BYOD rooms or bookable desks. | Fix: Add the Microsoft sources used for uncited supported content and the portal-access correction together to sources: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license and https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service. Do not rely on the linked wiki briefing as licensing evidence. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license
-->
