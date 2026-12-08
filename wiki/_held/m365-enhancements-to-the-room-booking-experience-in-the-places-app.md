---
title: "Microsoft Places: room booking in the Places app redesigned to match desk booking"
slug: "m365-enhancements-to-the-room-booking-experience-in-the-places-app"
roadmapId: 547829
topic: "modern-work"
products: ["Microsoft 365"]
summary: "The Places app's room booking flow and visuals are being aligned with its desk booking flow. Users who book rooms in the Places app will see a changed screen; admins mainly need to tell them and check room booking policies."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Booking rooms is a Places core feature for users on the listed Microsoft 365, Office 365 and Teams plans, with no additional licence. Autorelease and occupancy reports for rooms need an MTR, MTSS or MTSS-SS space licence."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["microsoft-places","room-booking","exchange"]
sources:
  - title: "Microsoft 365 Roadmap 547829"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547829"
    kind: "roadmap"
  - title: "Rooms"
    url: "https://learn.microsoft.com/microsoft-365/places/room-desk-booking/rooms"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Frequently Asked Questions"
    url: "https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
  - title: "Places Administration Web App"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    kind: "learn"
  - title: "Set-CalendarProcessing"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing"
    kind: "learn"
videos: []
related: ["bookable-desks","m365-new-profile-cards-for-buildings-rooms-and-desks"]
controls:
  - governs: "Whether users can open the Places app on the web and inside Outlook, Teams and the Microsoft 365 app"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -EnablePlacesWebApp 'Default:false'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    note: "On by default for all users. Turning it off also blocks admins from the Places management web app. Needs MailRecipients and TenantPlacesManagement roles."
  - governs: "Which users or groups may book a given room"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "place > ellipsis (...) > Edit reservation settings"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing -Identity <room mailbox> -BookInPolicy <group> -AllBookInPolicy $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing"
    note: "Set per room. The web app's reservation settings also cover booking horizon, maximum duration and recurring reservations. The API side is Exchange Online PowerShell on the room's resource mailbox."
  - governs: "Separate switch to keep the previous room booking flow in the Places app"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-PlacesSettings documents EnableBuildings, EnablePlacesWebApp, PlacesFinderEnabled and SpaceAnalyticsEnabled, none for the room flow."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-19T22:58:06"
changes:
  - date: "2026-12-08"
    note: "New briefing: Places app room booking redesign, with licensing, Places app access setting and per-room booking controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 57
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "6832714d19aaeed5c77ea42f44022083"
---

## What's changing

Microsoft is changing how meeting rooms are booked in the Microsoft Places app so that the room flow and its visuals match the app's desk booking flow. The roadmap item states that this "unifies the booking experience across rooms and desks".

Microsoft Learn does not describe this redesign yet, so what is known about it is the roadmap's one-sentence description. Learn does describe the parts it sits on: users can reserve rooms from Outlook, Teams or the Places app, and each room is a bookable resource backed by an Exchange resource mailbox, which handles availability, scheduling and conflicts. The Places app runs on the web and inside Outlook, Teams and the Microsoft 365 app.

The roadmap item has the status Launched, with a target of June CY2026, release phases General Availability and Targeted Release, and the Desktop and Web platforms. It lists the Worldwide (Standard Multi-Tenant) cloud only. Microsoft has not stated whether the new flow replaces the old one for everyone on arrival or whether it can be deferred.

## Why it matters

This is a user-facing change to a screen people already use, not a new capability, so the work for administrators is communication and a check that rooms are set up well enough to appear in it. Learn describes room booking as relying on each room's Exchange resource mailbox, where bookings are automatically enforced, so the booking rules on the room are what to check, whichever screen people book from.

Microsoft has not stated what happens on arrival. The item is marked Launched, so plan as if Places app users may already see the new flow, and prepare the service desk for questions about why rooms and desks now look alike. Rooms missing from the Places hierarchy are a more likely source of complaints than the redesign itself.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes a new flow and visuals, not new data.

**Security & identity**
- No change described. Who may book a given room is set per room, in its reservation settings in the Places management web app or with Set-CalendarProcessing on the room mailbox (row 2 of the controls table).

**Autonomy & actions**
- No automated action is described. Learn says room booking relies on Exchange resource mailboxes and that bookings are automatically enforced and conflicts are prevented.

**Change & support**
- Users who book rooms in the Places app get a different flow; Learn documents no separate switch to keep the previous room flow (row 3).
- Learn says rooms must be properly configured in the Places hierarchy to appear in Places Finder and booking experiences, so rooms not yet placed under a building and floor are likely to generate "room missing" tickets.
- Users whose mailbox is on-premises in an Exchange hybrid organisation cannot access the Places app, so they will not see this change.

## Cost and licensing

**Licence.** Microsoft's Places licence page lists "Book room and workspaces" among the core features available to all users with Microsoft 365 Business Basic, Standard or Premium; Microsoft 365 or Office 365 E1, E3 or E5; A1, A3 or A5; F1 or F3; Microsoft Teams Enterprise; Microsoft Teams Essentials; or Microsoft Teams standalone. The Places FAQ says users can continue to book rooms and workspaces without any additional licence.

**Related paid features.** Autorelease and occupancy reports for rooms need the room to have a space licence (Microsoft Teams Room, Microsoft Teams Shared Space, or Microsoft Teams Shared Space – Single Space). Individual desk booking needs a space licence too; that requirement is about desks, not about this room flow. Quick book needs a Microsoft Copilot licence.

**Meter.** The Places licence page names no meter for room booking.

**Indirect cost.** Admin time to check the Places hierarchy for rooms and to brief users and the service desk.

## Scope

- **Users:** people on the plans listed under Cost and licensing who use the Places app on the web or inside Outlook, Teams or the Microsoft 365 app.
- **Platforms:** Desktop and Web, as the roadmap record lists them.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Release:** General Availability and Targeted Release; status Launched, target June CY2026.
- **Prerequisites:** rooms configured in the Places hierarchy (building, floor, optional section, room) and backed by Exchange Online resource mailboxes.
- **Out of scope:** users with an on-premises Exchange mailbox in a hybrid organisation cannot access the Places app or Places finder; they can continue to use Room Finder in Outlook.

## Governance guidance

### Before rollout
- Decide whether the Places app stays on for the tenant; access is set with Set-PlacesSettings -EnablePlacesWebApp and is on by default (row 1).
- Check that every bookable room sits under a building and floor in the Places directory, using the Places management web app or Get-PlaceV3.
- Review the reservation settings of restricted rooms (who can book, booking horizon, maximum duration, recurring reservations) in the Places management web app, or the room mailbox's BookInPolicy with Set-CalendarProcessing (row 2).

### At rollout
- Tell staff who book rooms in the Places app that the room flow is being aligned with the desk flow.
- Brief the service desk that hybrid users with on-premises mailboxes have no Places app and can continue to use Room Finder in Outlook.

### After rollout
- Track tickets about rooms missing from the Places app and add those rooms to the Places hierarchy.
- Watch Message center and the Microsoft Places documentation for a page describing the new room flow.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can open the Places app on the web and inside Outlook, Teams and the Microsoft 365 app</strong><br><small>Tenant</small><br><small class="controls__note">On by default for all users. Turning it off also blocks admins from the Places management web app. Needs MailRecipients and TenantPlacesManagement roles.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -EnablePlacesWebApp 'Default:false'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups may book a given room</strong><br><small class="controls__note">Set per room. The web app's reservation settings also cover booking horizon, maximum duration and recurring reservations. The API side is Exchange Online PowerShell on the room's resource mailbox.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>place › ellipsis (...) › Edit reservation settings <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing -Identity &lt;room mailbox&gt; -BookInPolicy &lt;group&gt; -AllBookInPolicy $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch to keep the previous room booking flow in the Places app</strong><br><small>Tenant</small><br><small class="controls__note">Set-PlacesSettings documents EnableBuildings, EnablePlacesWebApp, PlacesFinderEnabled and SpaceAnalyticsEnabled, none for the room flow.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents no setting that turns the redesigned room flow on or off separately at the time of writing (December 2026). The controls available are access to the Places app as a whole and per-room booking rules.

- **Row 1** is set for the whole tenant: Learn says OID-based scoping is currently supported only for -PlacesFinderEnabled. Turning the app off also removes admins' access to the Places management web app, which needs EnablePlacesWebApp enabled. Changes can take up to 12 hours to propagate.
- **Roles:** Set-PlacesSettings needs both the Exchange MailRecipients role and the Places TenantPlacesManagement role. The management web app is for Places, Building and Desk Admins, and the admin account needs an Exchange licence and a mailbox.
- **Row 2** is per room. Set-CalendarProcessing is effective only on resource mailboxes, which is what backs each room.

## Open questions

- Does the new room flow reach all Places app users at once, or Targeted Release users first, and can an organisation defer it? Watch Message center.
- Will Microsoft publish an end-user or admin page for the new room flow in the Microsoft Places documentation on Learn?
- How does the new flow show a room whose booking policy requires delegate approval or restricts it to a group?
- Does aligning the room flow with desks bring desk-style check-in prompts to rooms with a space licence and autorelease enabled?

<!-- rationale
risk: Low. The roadmap describes a redesign of an existing booking screen; rooms remain Exchange resource mailboxes whose booking policies decide what is accepted.
cost: None. Microsoft's Places licensing FAQ says users can book rooms without any additional licence; a space licence is needed only for autorelease and occupancy reports.
impact: Medium. Staff who book meeting rooms through the Places app notice a different flow; booking from the Outlook or Teams calendar is not the subject of this item.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Related paid features; rationale: cost / licensing: Room autorelease requires the room to have an MTR, MTSS or MTSS-SS space licence, without an existing-customer exception. | Found: Customers who purchased Teams Premium before April 1, 2026 can continue using Places premium capabilities until renewal. | Fix: Qualify the room autorelease requirement in licensing.notes, Cost and licensing and the cost rationale: 'Under the new licensing model, room autorelease requires an MTR, MTSS or MTSS-SS space licence. Customers who purchased Teams Premium before April 1, 2026 can continue using Places premium capabilities until renewal.' The transition is documented at https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions. | Source: https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Related paid features; rationale: cost / licensing: Room occupancy reports require the room to have an MTR, MTSS or MTSS-SS space licence, without an existing-customer exception. | Found: Customers who purchased Teams Premium before April 1, 2026 can continue using Places premium capabilities until renewal. | Fix: Qualify the occupancy-report requirement wherever it appears: 'Under the new licensing model, room occupancy reports require an MTR, MTSS or MTSS-SS space licence; customers who purchased Teams Premium before April 1, 2026 retain Places premium capabilities until renewal.' Cite https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions. One shared transition sentence can qualify both room paid-feature requirements. | Source: https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions
- [contradicted, blocker] Cost and licensing: Related paid features / licensing: Individual desk booking requires a space licence, without an existing-customer exception. | Found: Individual desk booking shifts from a per-user to a per-space licensing model. To ensure a smooth transition, customers with active Teams Premium subscriptions continue to enjoy premium features until renewal. | Fix: Replace the individual-desk licensing sentence with 'Individual desk booking uses a space licence under the new model; customers who purchased Teams Premium before April 1, 2026 retain Places premium capabilities until renewal.' The cited licence page and https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions document the exception. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
- [contradicted, blocker] Cost and licensing: Related paid features / licensing: Quick book requires a Microsoft Copilot licence, without an existing-customer exception. | Found: Customers who purchased Teams Premium licenses before April 1, 2026 will continue to have access to all the previously included Teams Premium features and product experiences included with these licenses until they expire. | Fix: Remove 'Quick book needs a Microsoft Copilot licence.' Alternatively replace it with 'Quick book requires a Microsoft Copilot licence under the new model; customers who purchased Teams Premium before April 1, 2026 retain their previously included experiences until those licences expire.' Cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams as well as the existing Places licence page, whose table lists Quick book as formerly Teams Premium. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].scope; Governance controls: Row 1 / applicability: The cited reference limits OID-based scoping to PlacesFinderEnabled, leaving EnablePlacesWebApp tenant-wide. | Found: OID-based scoping is currently supported only for the -PlacesFinderEnabled setting. | Fix: Keep the cited reference's scoping statement, but append: 'The turn-off guide also describes per-user EnablePlacesWebApp configuration, which conflicts with the cmdlet reference's OID-scoping restriction.' Cite https://learn.microsoft.com/microsoft-365/places/powershell/turn-off-places, whose 'Turn off core features for specific users' section names EnablePlacesWebApp and EnableBuildings. | Source: https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks administrators to check room placement in the Places hierarchy, but no controls-table row covers that task. | Found: Check that every bookable room sits under a building and floor in the Places directory, using the Places management web app or Get-PlaceV3. The controls table instead covers app access, booking restrictions and the absent old-flow switch. | Fix: Remove the Before rollout bullet beginning 'Check that every bookable room sits under a building and floor' to resolve the checklist/table mismatch without adding a control row. The existing Scope prerequisites can remain.
-->
