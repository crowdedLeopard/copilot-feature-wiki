---
title: "Microsoft Places: map view replaces the side panel for room booking in Places finder"
slug: "m365-new-map-based-room-booking-experience-in-places-finder"
roadmapId: 553225
topic: "modern-work"
products: ["Microsoft 365","Microsoft 365 app"]
summary: "Microsoft plans a full-screen map view in Places finder for booking rooms in the new Outlook and Teams calendars. Users already on Places finder will see a redesign; check building and floor data and brief users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Places licence page lists Places finder as a core feature available to users with Microsoft 365 Business, E1/E3/E5, A1/A3/A5, F1/F3 and Teams plans. Nothing specific to the map view is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-places","room-booking","outlook-calendar","new-outlook"]
sources:
  - title: "Microsoft 365 Roadmap 553225"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553225"
    kind: "roadmap"
  - title: "Enable Places finder"
    url: "https://learn.microsoft.com/microsoft-365/places/enable-places-finder"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Frequently Asked Questions"
    url: "https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions"
    kind: "learn"
  - title: "Configure floorplans (maps)"
    url: "https://learn.microsoft.com/microsoft-365/places/end-user/configure-floorplans-maps"
    kind: "learn"
  - title: "Administration Portal"
    url: "https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/administration-portal"
    kind: "learn"
  - title: "Which buildings have floorplans uploaded to Microsoft Places (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/new-map"
    kind: "learn"
videos: []
related: ["m365-enhancements-to-the-room-booking-experience-in-the-places-app","m365-new-profile-cards-for-buildings-rooms-and-desks","m365-app-microsoft-places-onboard-to-the-places-directory-with-ai"]
controls:
  - governs: "Which users get Places finder, and so the map view, instead of Room finder"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -PlacesFinderEnabled 'Default:false,OID:[OID]@[TID]:true'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    note: "Needs the Exchange MailRecipients and Places TenantPlacesManagement roles. Group must be mail-enabled security; up to 20 OIDs; changes take up to 12 hours."
  - governs: "Whether users get the map view or keep the side panel within Places finder"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-PlacesSettings lists no parameter for the map view at the time of writing (December 2026)."
  - governs: "Which buildings have floorplans uploaded to Microsoft Places"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "New-Map -BuildingId <BuildingPlaceId> -FilePath <IMDF zip file path>"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/new-map"
    note: "Needs Exchange Administrator or Places Administrator. Microsoft has not said whether the Places finder map view uses these floorplans."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-01-30T23:15:49"
changes:
  - date: "2026-12-09"
    note: "New briefing: map-based room booking in Places finder, with the Places finder scoping cmdlet, floorplan upload and licensing."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-17"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 70
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "6817f51f7ec2bd5fab605375f5dd7daf"
---

## What's changing

Microsoft plans to add a map view to Places finder, the Microsoft Places room picker in the calendar. The roadmap item states that, in the new calendar experience in Outlook for Windows, Outlook for the web and Teams, the update replaces the existing side panel with a full-screen interface intended to help people find and book the right space.

Microsoft Learn does not describe the map view yet, so what follows about its behaviour is the roadmap's description. Learn does describe Places finder itself: it [can replace the Room finder experience in Outlook and Teams calendar](https://learn.microsoft.com/microsoft-365/places/enable-places-finder), browses rooms by building and floor rather than by Room Lists, and reads room properties from Exchange Online and location from the Places building. Each user sees either Room finder or Places finder, and Room finder remains the default experience until an administrator enables Places finder.

The roadmap item is **In development**, for General Availability, with a target of **August CY2026**. That target has passed and the record has not been updated since it was created in January 2026, so treat the date as uncertain. The record lists Worldwide (Standard Multi-Tenant) and the Desktop and Web platforms.

## Why it matters

This is a redesign of the screen people use every time they add a room to a meeting, for the users who already have Places finder. A full-screen map puts the quality of your building, floor and floorplan data in front of every booker: rooms missing from the hierarchy, wrong floors or a building without floorplans will be more visible than in a list. Microsoft has not stated whether the map view arrives automatically for Places finder users, whether there is any setting to keep the side panel, or what the map shows for a building with no floorplans uploaded.

No source says Room finder users are affected, because the roadmap places the map view inside Places finder. For tenants still on Room finder, the change matters as one more reason to plan the move: the Places finder setup page says Microsoft is evaluating deprecation of the Room finder experiences.

## Risk assessment

**Data exposure**
- No new data source is described. Places finder already shows rooms and workspaces from Exchange Online, placed in the Places building and floor hierarchy; a room whose mailbox is hidden with Set-Mailbox is hidden in both Room finder and Places finder, per the Places finder setup page.
- If the map draws on uploaded floorplans, building layouts become more prominent to every Places finder user. Microsoft has not said whether it does; check what your floorplans show before rollout.

**Security & identity**
- No change described: the roadmap item describes a new interface, not a change to sign-in or to who may book a room.

**Autonomy & actions**
- No change: the roadmap describes an interface for people to find and book rooms, with nothing acting on its own.

**Change & support**
- A familiar side panel becomes a full-screen map, so expect questions from frequent bookers and from assistants who book for others.
- The Places finder setup page points to the building and floor hierarchy when meeting rooms are missing from Places finder, so expect gaps in the hierarchy surface as "room missing" tickets.
- Users whose mailbox is on Exchange on-premises in a hybrid organisation cannot use Places finder and keep Room finder, per the Places licence page, so they will not see the map view.

## Cost and licensing

**Licence.** The [Microsoft Places licence requirements page](https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements) lists Places finder as a core feature, available to users with Microsoft 365 Business Basic, Standard or Premium; Microsoft 365 or Office 365 E1, E3 or E5; the Education A1, A3 or A5 plans; frontline F1 or F3; or Microsoft Teams Enterprise, Essentials or standalone. Its summary table shows Places finder moving from Teams Premium to core. The map view is a view within Places finder, and Microsoft has published nothing specific to it.

**Meter.** No meter is documented for Places finder. Space licences (Microsoft Teams Rooms or Microsoft Teams Shared Space) apply to individual desk booking, autorelease and occupancy reports, not to booking rooms.

**Indirect costs.** Admin and facilities time to complete the building and floor hierarchy, and to prepare floorplans if you want them. Floorplans must be supplied as georeferenced IMDF (Indoor Mapping Data Format) files; the floorplan page says creating and correlating them can be complex and that Microsoft recommends working with a specialised partner, whose charges are their own.

## Scope

- **Who:** users enabled for Places finder. The roadmap names the new calendar experience in Outlook for Windows, Outlook for the web and Teams. Learn lists Places finder in classic and new Outlook on Windows, Outlook on the web, and Teams on Windows, macOS and the web; the roadmap does not say whether classic Outlook gets the map view.
- **Out of scope:** users still on Room finder, and users with an Exchange on-premises mailbox in a hybrid organisation.
- **Roles:** running Set-PlacesSettings needs both the Exchange MailRecipients role and the Places TenantPlacesManagement role. Uploading floorplans needs the Exchange Administrator role or Places Administrator role.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Prerequisites:** buildings and floors configured in Microsoft Places, with each room associated to its floor and building.

## Governance guidance

### Before rollout
- Run Get-PlacesSettings to see whether Places finder is on for everyone, for a mail-enabled security group, or for nobody.
- Check that every bookable room is associated with a floor and building with Set-PlaceV3, which the setup page gives as the step that makes a room visible in Places finder.
- Decide with facilities whether to upload IMDF floorplans for key buildings with New-Map, and review what the layouts show.
- Prepare a short note for frequent bookers and executive assistants that the room panel will become a full-screen map.

### At rollout
- Watch Message center for a post on this item stating the rollout window and whether the map view is on by default.
- Test the map view with a pilot group scoped through Set-PlacesSettings -PlacesFinderEnabled before widening Places finder.
- Allow up to 12 hours for any Places setting change to take effect before testing.

### After rollout
- Track helpdesk tickets about missing or misplaced rooms and correct their building and floor with Set-PlaceV3.
- Re-upload a building's floorplans with Remove-Map and New-Map when a floor is refitted.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users get Places finder, and so the map view, instead of Room finder</strong><br><small>Group</small><br><small class="controls__note">Needs the Exchange MailRecipients and Places TenantPlacesManagement roles. Group must be mail-enabled security; up to 20 OIDs; changes take up to 12 hours.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -PlacesFinderEnabled 'Default:false,OID:[OID]@[TID]:true'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users get the map view or keep the side panel within Places finder</strong><br><small>Tenant</small><br><small class="controls__note">Set-PlacesSettings lists no parameter for the map view at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which buildings have floorplans uploaded to Microsoft Places</strong><br><small class="controls__note">Needs Exchange Administrator or Places Administrator. Microsoft has not said whether the Places finder map view uses these floorplans.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-Map -BuildingId &lt;BuildingPlaceId&gt; -FilePath &lt;IMDF zip file path&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/new-map" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Places finder is switched on and off with PowerShell; the setup page gives Set-PlacesSettings as the way to enable it, and the Places Admin Portal is described for space management and analytics. Microsoft Learn documents no setting for the map view itself at the time of writing (December 2026), The documented lever is the Places finder setting, which turns Places finder on or off for users as a whole; users without it see Room finder.
- Group scoping needs a mail-enabled security group; a standard security group may not work. At most 20 OIDs can be used, and OID-based scoping is supported only for -PlacesFinderEnabled.
- A room can be hidden from both Places finder and Room finder by hiding its mailbox with the Set-Mailbox cmdlet, per the Places finder setup page.
- Floorplan upload is a per-building PowerShell task; to change a floorplan, delete the map data with Remove-Map and upload again with New-Map. New maps can take up to an hour to appear.

## Open questions

- Does the map view replace the side panel automatically for every Places finder user, or is there a user or admin choice? Watch Message center and the Enable Places finder page.
- What does the map view show for a building with no IMDF floorplans uploaded? Watch the Configure floorplans (maps) page.
- Is the August CY2026 target still current, given the item remains In development? Watch the roadmap item.
- Will classic Outlook for Windows, where Places finder is available today, also get the map view?

<!-- rationale
risk: Low. The map view is a new way to browse rooms that Places finder already shows from Exchange Online and the Places building hierarchy; the roadmap describes no new data access or actions.
cost: Low. Places finder is a core Microsoft Places feature with the Microsoft 365 and Office 365 plans the licence page lists; the known cost is admin time on building, floor and floorplan data.
impact: Medium. People who book rooms through Places finder in the new Outlook and Teams calendars see a different screen; Room finder remains the default for users not enabled for Places finder.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Meter / licensing: Occupancy reports belong in the same space-licence requirement list as individual desk booking and autorelease. | Found: When a building meets these requirements, occupancy reports work for all rooms, desk pools, and desks in that building. Rooms and desks don't need their own space license for occupancy reports. | Fix: In Cost and licensing, replace 'Space licences (Microsoft Teams Rooms or Microsoft Teams Shared Space) apply to individual desk booking, autorelease and occupancy reports, not to booking rooms.' with 'Space licences apply to individual desk booking and autorelease, not to booking rooms.' This removes the incorrect occupancy-report licensing implication without adding unrelated analytics guidance. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: The Places finder setup page says Microsoft is evaluating deprecation of Room finder. | Found: We are evaluating deprecation of the Room finder experiences, so we highly recommend that you start with Places finder to reduce future migration costs. | Fix: After the sentence about evaluating deprecation, add: 'The Places FAQ, however, says Room finder is not going away and remains available as the default experience.' Link that sentence to https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions#licensing, which answers 'Is Room finder going away?' with 'No.' | Source: https://learn.microsoft.com/microsoft-365/places/enable-places-finder
- [supported, minor] controls[2].note; Scope: Roles; Governance controls / role: The floorplan configuration page requires Exchange Administrator or Places Administrator for map setup. | Found: Setting up floor plans in Places is only available via PowerShell and requires the Exchange Administrator role or Places Administrator role. | Fix: Retain the cited floorplan page's role requirement but qualify its occurrences with: 'The Places administrator roles page also lists map creation, updates and deletion for Places Building Administrators.' Cite and add https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins to sources; its role table lists 'Create, read, update, and delete maps' for Places Building Administrator. | Source: https://learn.microsoft.com/microsoft-365/places/end-user/configure-floorplans-maps
- [contradicted, minor] Governance guidance: Before rollout and After rollout; Governance controls / consistency: The checklist instructs readers to check and correct room hierarchy with Set-PlaceV3, but the controls table has no room-hierarchy row. | Found: Check that every bookable room is associated with a floor and building with Set-PlaceV3. / The table covers Places finder access, map-versus-side-panel choice and floorplan uploads, not room hierarchy. | Fix: Remove the Before rollout bullet beginning 'Check that every bookable room is associated'. Replace the After rollout bullet beginning 'Track helpdesk tickets' with 'Track helpdesk tickets about missing or misplaced rooms.' Do not add a control row.
-->
