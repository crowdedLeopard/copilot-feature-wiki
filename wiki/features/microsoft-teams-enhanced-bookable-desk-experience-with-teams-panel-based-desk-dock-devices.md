---
title: "Microsoft Teams: book desks from Teams desk hub devices, including guest reservations"
slug: "microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices"
roadmapId: 561031
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desk hubs (panel-based desk docks such as Yealink Linkhub) show desk availability and let people, including visitors from other organisations, reserve the desk on the device. Each hub needs a Teams Shared Space licence."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Each desk hub needs a Microsoft Teams Shared Space licence; Microsoft's licensing page lists 'Desk dock for bookable desks' among the devices it covers and says each licence enables one device."
audiences: ["m365-admin","service-owner","finops","end-user"]
tags: ["teams","microsoft-places","bookable-desks","teams-shared-space","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 561031"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561031"
    kind: "roadmap"
  - title: "Use Teams desk hub to reserve and manage desks"
    url: "https://support.microsoft.com/teams/calls-devices/use-teams-desk-hub-reserve-manage"
    kind: "docs"
  - title: "What's new in Microsoft Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/devices/devices-release-notes"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
    kind: "learn"
  - title: "License requirements - Microsoft Places"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Desks"
    url: "https://learn.microsoft.com/microsoft-365/places/room-desk-booking/desks"
    kind: "learn"
  - title: "Places Administration Web App"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    kind: "learn"
  - title: "Certified Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/teams-panels-certified-hardware"
    kind: "learn"
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Set-CalendarProcessing"
    url: "https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing"
    kind: "learn"
  - title: "Whether a desk can be reserved through the hub at all (desk mode: Reservable, Drop-in, Assigned, Unavailable) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3"
    kind: "learn"
videos: []
related: ["microsoft-teams-analytics-for-desk-utilization-on-teams-pro-management-portal","licensing","teams-premium"]
controls:
  - governs: "Whether a desk can be reserved through the hub at all (desk mode: Reservable, Drop-in, Assigned, Unavailable)"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "desk > ellipsis (...) > Edit properties > Mode"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-PlaceV3 -Identity <DeskOrWorkspacePlaceId> -Mode @{Name='DropIn'}"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3"
    note: "Per desk. Assigned or Unavailable desks can't be reserved through the Teams desk hub. Places, Building or Desk Admin."
  - governs: "Which users or groups can reserve a desk"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "place > ellipsis (...) > Edit reservation settings > Restrict reservation to specific users or groups"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing <desk_mailbox_alias> -BookInPolicy <BookableGroupDL> -AllBookInPolicy $false"
      docs: "https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing"
    note: "BookInPolicy lists who is auto-approved; AllBookInPolicy $false ends auto-approval for all other users (delegate approval needed). Effect on guest reservations made on the hub is not documented."
  - governs: "Whether visitors can use Reserve as guest on a desk hub"
    scope: "other"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for guest reservations at the time of writing (November 2026)."
  - governs: "Whether peripheral data from Teams clients flows to the service for bookable desks"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General > BYOD Rooms and Desk management"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    api:
      kind: "powershell"
      call: "Set-CsTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    note: "Portal setting is tenant-wide and enabled by default; the PowerShell policy applies to users. Turning either off stops desk reports."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-11-29"
    note: "New briefing: desk booking and guest reservations on Teams desk hubs, the per-device Shared Space licence, and the Places and data collection controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 65 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: added the limited-time Teams Premium exception to the desk licence rule, removed an unsupported 'previously' claim and an over-broad reservation statement, extended the reservation-restriction path, updated the portal licence name, dropped the usage-review step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: the desk reservation restriction command now includes -AllBookInPolicy $false, without which other users' requests are still auto-approved; the licence purchase path is given in full."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: a desk whose dock device already uses a Shared Space licence needs no extra Single Space licence, so the budgeting step and that open question were fixed; the Teams Premium transition sentence now follows Microsoft Places licensing."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 76 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 75
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "d88441ec5ec973335e12932952ac5912"
---

## What's changing

Teams desk hubs, small touchscreen docks installed at a bookable desk and running the Teams panels app on Android, now show whether the desk is free and let people reserve it on the device. Microsoft's Teams admin release notes for September 09, 2026 describe it as: "Teams desk hub devices, such as Yealink Linkhub, now help users find and reserve available desks directly from the device". The Teams devices release notes for August 2026 describe the same change for "Teams panel-based desk hub devices like Logi Dock Flex".

According to Microsoft's end-user page for the desk hub, a green LED shows the desk can be reserved, and the screen shows the desk name, availability and upcoming reservations, including those made through Microsoft Places. A person from the organisation reserves or checks in by connecting their laptop to the desk hub cable with Teams open; after check-in the screen shows their name and reservation time. A **Manage** button lets them extend or check out.

The new element is visitors. Microsoft's release note says "Users not in the tenant can also use the device touch screen to make desk reservations". On the hub they select **Reserve as guest**, and the screen shows **Reserved** instead of a name. A guest booking made between 8:00 AM and 5:00 PM runs until 5:00 PM, or ends 15 minutes before the next reservation; outside those hours it lasts two hours.

The roadmap item lists this as Launched, General Availability, with an August CY2026 target, for Android in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This turns a desk dock into a shared booking device, so the decision for a service owner is mostly about money and desk policy. Each hub is a licensed device, and visitors can reserve desks directly on the hub. Microsoft's page says the organisation must configure the desk and the device before the hub can be used, so nothing reaches a tenant that has not deployed hubs.

Where hubs are deployed, expect two support questions: why a desk shows **Reserved** with no name (a guest booking), and why the hub offers no check-in button when a reservation requires check-in. Microsoft documents both behaviours, so tell facilities and help desk staff before hubs go live.

## Risk assessment

**Data exposure**
- The hub screen shows the checked-in person's name and reservation time to anyone walking past. Guest bookings show **Reserved** instead of a name. Decide whether named desks in visitor areas are acceptable.
- Bookable desks rely on peripheral data that users' Teams clients send to the service; the `DeviceDataCollection` policy and the Pro Management portal setting in the controls table govern that flow.

**Security & identity**
- **Reserve as guest** needs no sign-in on the hub. Microsoft Learn documents no admin setting to turn guest reservations off at the time of writing (November 2026), so anyone at the desk can hold it, within the time limits above.
- Which account the hub itself signs in with is not described on the desk hub pages; see Open questions.

**Autonomy & actions**
- Microsoft documents reservations by connecting a laptop running Teams, or by selecting **Reserve as guest** on the hub.

**Change & support**
- Desks set to **Assigned** or **Unavailable** in Microsoft Places can't be reserved through the hub, and the hub does not show those statuses; users find out through a Teams notification when they connect.
- Microsoft notes that a check-in button isn't currently displayed on the hub, even when a reservation requires check-in; users check in by connecting their laptop or through the check-in email.

## Cost and licensing

**Licence per device.** Each desk hub needs a Microsoft Teams Shared Space licence. The [Teams Shared Space licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license) lists "Desk dock for bookable desks" among the devices the licence covers and says each licence enables one device. Before April 2026 the licence was called Microsoft Teams Shared Devices.

**Price.** The same page refers to "a single $8 Shared Space license". It is bought in the Microsoft 365 admin center under **Billing** > **Purchase services** > **View products** > **Collaboration and communication** > **Microsoft Teams Shared Space** > **Details**. Check the billing period and your agreement price there.

**No free desk licences from a hub.** A Shared Space licence bought for desks or BYOD rooms unlocks three extra $0 Single Space licences, but the page says that when the licence is used for a device it can't be used to acquire those extra licences.

**The desk itself.** Microsoft Places says individual desk booking requires desks to be backed by a space licence. Microsoft Places says that, to ensure a smooth transition, customers with active Teams Premium subscriptions continue to enjoy premium features until renewal. Microsoft says no additional Teams Shared Space - Single Space licence is required when a Shared Space licence is already used for the bookable desk's dock device ([Microsoft Teams add-on licenses](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing)).

**Indirect costs.** The hub hardware, installation, and admin time to set up desks in Places.

## Scope

- **Devices:** Teams panel-based desk hubs; Microsoft names Yealink Linkhub and Logi Dock Flex. The certified Teams panels list shows Logitech Dock Flex (VR0035) with a certification end date of "September 3, 2026 (re-certification is pending)". Check certification status with your vendor before buying.
- **Platform and cloud:** Android; Worldwide (Standard Multi-Tenant), as the roadmap item lists them.
- **Users:** anyone at the desk. Tenant users reserve by connecting a laptop running Teams; visitors from other organisations use **Reserve as guest**.
- **Prerequisites:** the desk configured in Microsoft Places as a reservable or drop-in desk, the hub configured for that desk, and a Shared Space licence for the hub.
- **Admin roles:** Places, Building and Desk Admins manage desk modes and reservation settings in the Places management web app.

## Governance guidance

### Before rollout
- Decide with facilities which desks get hubs and whether visitor (guest) booking is acceptable at each, since no switch for guest booking is documented.
- Budget one Teams Shared Space licence per hub; Microsoft says no additional Teams Shared Space - Single Space licence is required for a bookable desk whose dock device already uses Shared Space.
- Set each target desk's mode to Reservable or Drop-in in the Places management web app, or with `Set-PlaceV3 -Mode`.
- Confirm with the vendor that the hub model is certified for Teams panels.

### At rollout
- Restrict who can reserve sensitive desks with the reservation settings or `Set-CalendarProcessing -BookInPolicy` with `-AllBookInPolicy $false`, and test whether that restriction also stops guest bookings on the hub.
- Brief help desk staff that **Reserved** without a name means a guest booking and that the hub shows no check-in button.
- Check the `DeviceDataCollection` policy and the Pro Management portal data setting are enabled for users of hub desks.

### After rollout
- Reconcile Shared Space licence counts against hubs in service.
- Set desks under maintenance to Unavailable so the hub stops accepting reservations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a desk can be reserved through the hub at all (desk mode: Reservable, Drop-in, Assigned, Unavailable)</strong><br><small class="controls__note">Per desk. Assigned or Unavailable desks can't be reserved through the Teams desk hub. Places, Building or Desk Admin.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>desk › ellipsis (...) › Edit properties › Mode <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlaceV3 -Identity &lt;DeskOrWorkspacePlaceId&gt; -Mode @{Name='DropIn'}</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can reserve a desk</strong><br><small class="controls__note">BookInPolicy lists who is auto-approved; AllBookInPolicy $false ends auto-approval for all other users (delegate approval needed). Effect on guest reservations made on the hub is not documented.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>place › ellipsis (...) › Edit reservation settings › Restrict reservation to specific users or groups <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing &lt;desk_mailbox_alias&gt; -BookInPolicy &lt;BookableGroupDL&gt; -AllBookInPolicy $false</code> <a href="https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether visitors can use Reserve as guest on a desk hub</strong><br><small class="controls__note">Microsoft Learn documents no setting for guest reservations at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether peripheral data from Teams clients flows to the service for bookable desks</strong><br><small>Tenant</small><br><small class="controls__note">Portal setting is tenant-wide and enabled by default; the PowerShell policy applies to users. Turning either off stops desk reports.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General › BYOD Rooms and Desk management <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles.** The Places management web app is for Places, Building and Desk Admins. The `EnablePlacesWebApp` setting must be enabled for the tenant, and the admin account needs an Exchange licence and a mailbox.
- **Pro Management portal access** needs at least one Pro, Premium or Teams Shared Space licence (called Teams Shared Device in the portal documentation) in the tenant.
- **Guest bookings.** Microsoft Learn documents no setting that turns off **Reserve as guest** at the time of writing (November 2026). Desk mode is the documented way to stop all hub reservations at a desk: Assigned and Unavailable desks can't be reserved through the hub.
- **Reservation settings** can't be changed while a desk is in Assigned or Unavailable mode. How booking restrictions apply to guest reservations made on the hub is not documented.
- **Data collection.** The per-user `DeviceDataCollection` policy and the tenant-wide Pro Management portal setting both govern peripheral data. Microsoft warns that turning the policy off for users stops BYOD and desk information flowing to the service.

## Open questions

- Which account does the desk hub sign in with, and is the licence assigned to that account or to the desk's resource account? Watch the Teams panels deployment pages.
- Will Microsoft add an admin setting to turn off **Reserve as guest**, and do booking restrictions (`BookInPolicy`) apply to guest reservations? Watch Message center and the desk hub support page.
- Do hubs already in service get the guest booking experience automatically with a Teams panels app update, or only after an admin updates them? Watch the Teams devices release notes.
- When will a check-in button appear on the hub for reservations that require check-in?

<!-- rationale
risk: Low. Nothing happens until an organisation buys, licenses and configures a hub for a desk; the exposure is names and reservation times on the desk screen, and visitors booking desks with no documented admin switch.
cost: Medium. Each desk hub needs its own Teams Shared Space licence, an add-on that Microsoft's licensing page refers to as an $8 licence, plus the hardware itself.
impact: Low. Only people who sit at desks fitted with a Teams desk hub, and the facilities and Teams device admins who deploy them, notice the change.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Scope: Devices / behaviour: The certified Teams panels list says Dock Flex re-certification is pending. | Found: Searched: "Logitech Dock Flex" "re-certification is pending". Opened Certified Teams panels, including its current certification and end-of-certification tables; the Dock Flex entry gives the end dates but no pending re-certification qualifier. | Fix: Remove '(re-certification is pending)' from the quoted certification end date. Keep 'September 3, 2026' and the advice to check certification status with the vendor.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Price / admin-path: Purchase through Microsoft 365 admin center > Billing > Purchase services > View products > Collaboration and communication > Microsoft Teams Shared Space > Details. | Found: go to Billing > Purchase services. ... Find the Purchase from Microsoft section, and select View products. ... Select the Collaboration and communication filter. ... find Microsoft Teams Shared Space, and select Details. | Fix: Replace the purchase path with 'Microsoft 365 admin center > Billing > Purchase services > Purchase from Microsoft > View products > Collaboration and communication > Microsoft Teams Shared Space > Details' to include the documented section heading. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license
- [supported, minor] Scope: Admin roles; Governance controls: Roles / role: Places, Building and Desk Admins manage reservation settings through the Places management web app. | Found: The Microsoft Places Management web application enables Places, Building, and Desk Admins to manage the Places directory, including ... configuring desk modes and reservation settings | Fix: Replace the Scope role sentence with 'Places and Building Admins manage desk modes and reservation settings; Desk Admins manage desk modes.' Cite https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins: its role-capabilities table grants reservation-policy management to Places and Building Admins but lists only desk-mode management for Desk Admins. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app
- [supported, minor] controls[1].note; rendered controls table / behaviour: Requests not automatically approved with AllBookInPolicy $false need delegate approval. | Found: $false: In-policy requests from all users aren't automatically approved (approval by a delegate is required). | Fix: Remove '(delegate approval needed)' from controls[1].note and the rendered table. https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes#appendix-common-booking-and-delegation-scenarios also documents scoped auto-approval where other requests are denied; delegate approval requires additional settings. | Source: https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing
-->
