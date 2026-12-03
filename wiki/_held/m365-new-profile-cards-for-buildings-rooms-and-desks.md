---
title: "Microsoft Places: profile cards for buildings, rooms and desks in Copilot Chat and Microsoft 365"
slug: "m365-new-profile-cards-for-buildings-rooms-and-desks"
roadmapId: 553219
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Buildings, rooms and desks in the Places directory now get profile cards that users can open from Copilot Chat and other Microsoft 365 entry points. Each card shows only what admins have recorded, so check that data first."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Places licence page says users with Microsoft 365 Business, E, A (Education) or F (frontline) plans, Office 365 E or A plans, or Teams Enterprise, Essentials or standalone can access Microsoft Places. It does not name object profile cards. A licence specific to viewing the cards from Copilot Chat is not yet published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["microsoft-places","copilot-chat","bookable-desks","exchange"]
sources:
  - title: "Microsoft 365 Roadmap 553219"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553219"
    kind: "roadmap"
  - title: "Building and bookable object profile cards"
    url: "https://learn.microsoft.com/microsoft-365/places/end-user/building-bookable-object-cards"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
  - title: "Configure buildings and floors"
    url: "https://learn.microsoft.com/microsoft-365/places/get-started/quick-setup-buildings-floors"
    kind: "learn"
  - title: "Enable others as Places administrators"
    url: "https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins"
    kind: "learn"
  - title: "Whether users see buildings across Places experiences, Places cards included (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/turn-off-places"
    kind: "learn"
  - title: "A desk or desk pool's mode, and the assigned person shown on its card (Places management web app)"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    kind: "learn"
  - title: "A desk or desk pool's mode, and the assigned person shown on its card (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3"
    kind: "learn"
  - title: "Label, tags and accessibility recorded for a place (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/place-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether users see buildings across Places experiences, Places cards included"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -EnableBuildings 'Default:false'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/turn-off-places"
    note: "Off by default. Needs Exchange MailRecipients and Places TenantPlacesManagement roles. Effect on cards opened from Copilot Chat is not stated."
  - governs: "Whether users can open the Places app on the web and in Outlook, Teams and the Microsoft 365 app"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -EnablePlacesWebApp 'Default:false'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/turn-off-places"
    note: "On by default. Also gates admin access to the Places management web app. Effect on cards opened from Copilot Chat is not stated."
  - governs: "A desk or desk pool's mode, and the assigned person shown on its card"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "desk or desk pool > ellipsis (...) > Edit properties > Mode"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-PlaceV3 -Identity <DeskPlaceId> -Mode @{Name='Assigned';Metadata=$modemetadata}"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3"
    note: "Modes are Reservable, Drop-in, Assigned and Unavailable. Places Administrator, Places Building Administrator and Places Desk Administrator can manage desk mode."
  - governs: "Label, tags and accessibility recorded for a place"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/places/{id}"
      docs: "https://learn.microsoft.com/graph/api/place-update?view=graph-rest-1.0"
    note: "The request body sets label, tags and isWheelChairAccessible. Needs Place.ReadWrite.All. Exchange Administrator is the least privileged role for delegated access."
  - governs: "Switch for place profile cards in Copilot Chat on their own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such switch at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-07-24T22:00:08"
changes:
  - date: "2026-12-03"
    note: "New briefing: place profile cards, the directory data behind them, and the Places settings and roles that govern it."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 61
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "16d556adcf1c26dcfea91dcf1f3d2c2f"
---

## What's changing

Buildings, rooms and desks that are added to the Places directory get profile cards. Users can open the cards from Copilot Chat and other Microsoft 365 entry points. Microsoft Places documentation says a card is created automatically whenever a new place is created, whether it is a building, floor, section, room, workspace (desk pool) or desk. Admins do not create or edit the card itself: "There is no separate card editor."

The card shows what the directory holds about the place. Most fields come from properties set with `Set-PlaceV3`: display name, labels, hierarchy, capacity, wheelchair accessibility, audio, video and display devices, tags, phone number and geo coordinates, mode (for desks and desk pools) and resource links (for buildings). Rooms and workspaces take their street, city, state, country or region and postal code from their building. For desks and desk pools, the card shows the mode: Reservable, Drop-in, Assigned or Unavailable. For an assigned desk it also shows the assigned user, and for an unavailable desk the reason it is unavailable. Room and workspace photos come from the Microsoft Entra ID resource account. Photos cannot currently be set for buildings or floors.

The Microsoft 365 Copilot release notes list the cards under September 23, 2026, for Windows. They describe opening Copilot Chat, searching for a building, room or desk name, and viewing the card with detailed information and availability. The roadmap item is Launched, with general availability targeted for June CY2026, on Desktop and Web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Place data that used to be visible mainly in booking screens can now be found by anyone who searches for a place in Copilot Chat. Because each card simply reflects your Places configuration, gaps and errors show up straight away: missing capacity, unparented rooms with no location, and stale desk modes. Microsoft's page notes that location and context details do not appear correctly without a proper building, floor and section hierarchy.

The cards are created automatically, so nobody has to switch them on. Treat this as a data-quality and communication task. Decide whether showing an assigned desk's owner on a searchable card suits your organisation. Finish the building-level address data before users come to rely on the cards.

## Risk assessment

**Data exposure**
- An assigned desk's card shows the user the desk is assigned to. This comes from the desk's **Assigned** mode metadata. Where desk assignments should not be visible, use Reservable or Drop-in mode instead (see the desk mode row).
- Every other field is data an admin records on purpose: capacity, devices, tags, labels, address. Tags and labels written for internal facilities use appear on the card.

**Security & identity**
- No change to sign-in or permissions has been described. Changing the data behind a card needs a Places role, such as Places Administrator, Places Building Administrator or Places Desk Administrator, or Exchange Administrator or Global Administrator.

**Autonomy & actions**
- No change: a card displays information. Microsoft has not described a card that books a room or desk on its own.

**Change & support**
- Room and workspace updates can take up to 24 hours to show in user experiences, and changes made with `Set-PlacesSettings` can take up to 12 hours. Expect help-desk calls about cards that look out of date in the meantime.
- Buildings are not visible across Places experiences until building visibility is turned on, so building cards may not appear in tenants that have not done this.

## Cost and licensing

**Licence.** The Microsoft Places licence requirements page lists the plans whose users can access Microsoft Places: Microsoft 365 Business Basic, Standard and Premium; Microsoft 365 or Office 365 E1, E3 and E5; the Education A1, A3 and A5 plans; Microsoft 365 for frontline workers F1 and F3; and Microsoft Teams Enterprise, Essentials and standalone. The page does not list object profile cards by name. It also says that AI-driven features such as Copilot room booking require a Microsoft Copilot licence. Whether opening a card from Copilot Chat counts as one of those features is not yet published.

**Meter.** No meter for the cards is documented at the time of writing (December 2026).

**Space licences.** Microsoft Teams Rooms and Teams Shared Space licences cover individual desk booking, auto-release and occupancy reports. The licence page does not tie them to profile cards.

**Indirect cost.** The main cost is admin time. Someone has to complete building addresses, the floor and section hierarchy, room metadata and photos, because the card is only as complete as that configuration.

## Scope

- **Objects:** buildings, floors, sections, rooms, workspaces (desk pools) and desks in the Places directory.
- **Where users see them:** Copilot Chat and other Microsoft 365 entry points. The roadmap lists Desktop and Web. The Copilot release notes entry lists Windows.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap item.
- **Exchange hybrid:** Places features are only available to users whose mailbox is managed in Exchange Online.
- **Who manages the data:** `Set-PlaceV3` needs Exchange Administrator, Places TenantPlacesManagement or Global Administrator. `Set-PlacesSettings` needs both the Exchange MailRecipients role and the Places TenantPlacesManagement role.
- **Prerequisite:** a building, floor and section hierarchy, with buildings made visible through `Set-PlacesSettings -EnableBuildings`.

## Governance guidance

### Before rollout
- Run `Get-PlaceV3` to list places and find rooms, workspaces and desks with no parent, missing capacity or a missing building address.
- Decide with HR or facilities whether assigned desks should show their owner on a searchable card, and change desk modes where they should not.
- Check the tenant's building visibility setting (`EnableBuildings`), since building cards depend on it.
- Review place tags and labels for internal wording that should not appear on cards.

### At rollout
- Tell employees they can search for a building, room or desk in Copilot Chat to see its card, and who to contact when a card is wrong.
- Add photos for rooms and workspaces in the Microsoft Entra admin center through their resource accounts.

### After rollout
- Spot-check cards in Copilot Chat after bulk changes, allowing up to 24 hours for room and workspace updates.
- Re-check desk modes when desks are reassigned, so cards do not show a former owner.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see buildings across Places experiences, Places cards included</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. Needs Exchange MailRecipients and Places TenantPlacesManagement roles. Effect on cards opened from Copilot Chat is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -EnableBuildings 'Default:false'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/turn-off-places" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can open the Places app on the web and in Outlook, Teams and the Microsoft 365 app</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Also gates admin access to the Places management web app. Effect on cards opened from Copilot Chat is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -EnablePlacesWebApp 'Default:false'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/turn-off-places" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A desk or desk pool's mode, and the assigned person shown on its card</strong><br><small class="controls__note">Modes are Reservable, Drop-in, Assigned and Unavailable. Places Administrator, Places Building Administrator and Places Desk Administrator can manage desk mode.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>desk or desk pool › ellipsis (...) › Edit properties › Mode <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlaceV3 -Identity &lt;DeskPlaceId&gt; -Mode @{Name='Assigned';Metadata=$modemetadata}</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Label, tags and accessibility recorded for a place</strong><br><small class="controls__note">The request body sets label, tags and isWheelChairAccessible. Needs Place.ReadWrite.All. Exchange Administrator is the least privileged role for delegated access.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/places/{id}</code> <a href="https://learn.microsoft.com/graph/api/place-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for place profile cards in Copilot Chat on their own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such switch at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off these profile cards, or their appearance in Copilot Chat, on its own at the time of writing (December 2026). Control comes through the Places directory data behind each card and through the Places feature settings. The building visibility and Places app settings are documented for Places experiences such as Work plans, Workplace presence, Places finder and the Places app. Their effect on cards opened from Copilot Chat is not stated. `Set-PlacesSettings` accepts group (OID) scoping only for `-PlacesFinderEnabled`, so the two settings in the table apply tenant-wide. Desk mode can be changed by Places Administrator, Places Building Administrator and Places Desk Administrator. Global Administrator and Exchange Administrator can manage all aspects of Places.

## Open questions

- Do the building visibility (`EnableBuildings`) and Places app (`EnablePlacesWebApp`) settings also hide place cards in Copilot Chat? Watch the Set-PlacesSettings page.
- Do users need a Microsoft 365 Copilot licence to open place cards from Copilot Chat, or is Copilot Chat access enough? Watch the Places licence requirements page.
- Which availability information does the card show for rooms and desks, and does it respect reservation restrictions to specific users or groups?
- Will Microsoft add a tenant or per-user switch for place cards in Copilot Chat? Watch Message center and the Places profile cards page.

<!-- rationale
risk: Low. A card shows directory data that admins already set for each place, such as capacity, devices, tags and desk mode. It adds no new data access or action. The one sensitive field is the person an assigned desk belongs to.
cost: Low. The Places licence page names the Microsoft 365, Office 365 and Teams plans that give access to Microsoft Places. The only cost the sources show for the cards is admin time to complete place metadata. Licensing specific to the cards is not yet published.
impact: Medium. Employees who look up or book rooms and desks see the new cards, and facilities and Exchange admins have to keep the place data behind them accurate.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Place data used to be visible mainly in booking screens. | Found: Searched: '"Places" "profile cards" "previously" "permissions"'; opened building-bookable-object-cards and Copilot release-notes. The notes say information was not consolidated or easily accessible, not that it was mainly in booking screens. | Fix: Replace 'Place data that used to be visible mainly in booking screens can now be found by anyone who searches for a place in Copilot Chat' with 'Users can search for a building, room or desk in Copilot Chat to view its profile card.'
- [unsupported, blocker] Why it matters: first sentence / availability: Anyone who searches for a place in Copilot Chat can find its place data. | Found: Searched: '"Places" "profile cards" "previously" "permissions"' and 'Microsoft Places profile cards Copilot Chat disable switch license pricing meter permissions automatic booking'; read cards, release notes and licensing. None establishes unrestricted access for anyone. | Fix: Replace the first sentence with 'Users can search for a building, room or desk in Copilot Chat to view its profile card.' Do not claim universal access while Copilot Chat entitlement and reservation-policy interaction remain open questions.
- [contradicted, blocker] Cost and licensing: Space licences / licensing: Microsoft Teams Rooms and Teams Shared Space licences cover individual desk booking, auto-release and occupancy reports without distinguishing the space types. | Found: Room | Autorelease, Occupancy reports | MTR, MTSS or MTSS-SS; Individual desk | Booking, Autorelease, Occupancy reports | MTSS or MTSS-SS | Fix: Replace the first Space licences sentence with: 'For rooms, auto-release and occupancy reports require MTR, MTSS or MTSS-SS. For individual desks, booking, auto-release and occupancy reports require MTSS or MTSS-SS.' Retain the qualification that the licence page does not tie these requirements to profile cards. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; controls[2].note / behaviour: Desk pools support the same four modes, including Assigned. | Found: For desks and desk pools (workspaces), the profile card reflects how the space can be used based on the -Mode property: Reservable Drop-in Assigned Unavailable | Fix: Replace the mode sentence and row's mode list with: 'The profile-card page lists four modes for desks and desk pools, but the Places management web app and Set-PlaceV3 references restrict Assigned to individual desks; desk pools support Reservable, Drop-in and Unavailable.' Cite https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app and https://learn.microsoft.com/microsoft-365/places/powershell/set-placev3. | Source: https://learn.microsoft.com/microsoft-365/places/end-user/building-bookable-object-cards
- [supported, minor] Governance controls: OID scoping; controls[0].scope; controls[1].scope / applicability: The current Set-PlacesSettings reference supports OID scoping only for PlacesFinderEnabled, so the two listed settings are tenant-wide. | Found: OID-based scoping is currently supported only for the -PlacesFinderEnabled setting. | Fix: Append: 'The How to turn off Microsoft Places page also tells readers to scope EnablePlacesWebApp and EnableBuildings to specific users, but the Set-PlacesSettings reference says OID scoping is currently supported only for PlacesFinderEnabled.' Both pages are already cited. | Source: https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings
- [supported, minor] Governance guidance: Before rollout / command: Get-PlaceV3 retrieves place metadata for inspecting directory completeness. | Found: Use the Get-PlaceV3 cmdlet to view metadata configured on conference rooms, room lists, workspaces, buildings, floors, sections, or desks within the Places directory. | Fix: Add https://learn.microsoft.com/microsoft-365/places/powershell/get-placev3 to sources, titled 'Get-PlaceV3'. | Source: https://learn.microsoft.com/microsoft-365/places/powershell/get-placev3
- [unsupported, minor] rationale: risk / behaviour: The cards add no new data access or action. | Found: Searched: '"Places" "profile cards" "previously" "permissions"' and 'Microsoft Places profile cards Copilot Chat disable switch license pricing meter permissions automatic booking'; read cards and release notes. Neither explicitly establishes unchanged data access or all card actions. | Fix: Replace 'It adds no new data access or action' with 'The cards surface configured place metadata through Copilot Chat and other Microsoft 365 entry points.' Retain the narrower statement in Risk assessment that Microsoft has not described autonomous booking by a card.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The photo-management task in the checklist has no corresponding controls-table row. | Found: Checklist: 'Add photos for rooms and workspaces in the Microsoft Entra admin center through their resource accounts.' The controls table covers building visibility, app access, desk mode, label/tags/accessibility and a separate card switch, but not photos. | Fix: Remove the photo-management bullet from Governance guidance: At rollout; its factual description can remain in What's changing. Do not add a new control row as part of this correction.
-->
