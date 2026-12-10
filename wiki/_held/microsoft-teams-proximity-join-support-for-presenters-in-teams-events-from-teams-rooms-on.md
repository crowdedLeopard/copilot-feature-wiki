---
title: "Microsoft Teams Rooms: proximity join for presenters in Teams events"
slug: "microsoft-teams-proximity-join-support-for-presenters-in-teams-events-from-teams-rooms-on"
roadmapId: 561550
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters in town halls, webinars and structured meetings can bring a nearby Teams Rooms on Windows or Android device into the event by proximity join. Launched; check room licences and per-device Bluetooth settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","Desktop","iOS","Teams and Surface Devices"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Learn's Teams Rooms licences page lists joining Teams meetings with 1-touch, proximity and meeting ID under both Teams Rooms Basic and Teams Rooms Pro. The events comparison says only Teams Rooms on Windows with a Pro licence are officially supported to join events as a presenter."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","teams-rooms","teams-events","pro-management-portal","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 561550"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561550"
    kind: "roadmap"
  - title: "Proximity Join using Bluetooth and ultrasound"
    url: "https://learn.microsoft.com/microsoftteams/rooms/proximity-join"
    kind: "learn"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Bluetooth beaconing on a Teams Rooms on Windows device, which proximity join uses to find the room (Teams Rooms Pro Management portal)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings"
    kind: "learn"
  - title: "Bluetooth beaconing on a Teams Rooms on Windows device, which proximity join uses to find the room (API)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    kind: "learn"
videos: []
related: ["microsoft-teams-proximity-join-support-for-attendees-in-teams-events-from-teams-rooms-on-w","microsoft-teams-cvi-support-for-townhall-and-webinar-presenters","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webin-557165","microsoft-teams-front-of-room-view-control-for-webinars-and-structured-meetings-in-teams-r"]
controls:
  - governs: "Bluetooth beaconing on a Teams Rooms on Windows device, which proximity join uses to find the room"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms/ Phones > device > Settings > Device > Allow Bluetooth beaconing"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings"
    api:
      kind: "other"
      call: "SkypeSettings.xml element <BluetoothAdvertisementEnabled>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    note: "Enabled by default. Per device; scope is the room device. The XML file applies to Teams Rooms on Windows, and Learn recommends the portal instead."
  - governs: "Whether a Teams Rooms on Windows device automatically accepts proximity-based meeting invitations"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms/ Phones > device > Settings > Device > Automatically accept proximity-based meeting invitations"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings"
    api:
      kind: "other"
      call: "SkypeSettings.xml element <AutoAcceptProximateMeetingInvitations>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    note: "Enabled by default. The settings reference says the portal setting appears when Ultrasound beaconing is enabled; the XML element covers invitations via Bluetooth."
  - governs: "Ultrasound beaconing on a Teams Rooms on Windows console, which ranks the room the presenter is in first"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms/ Phones > device > Settings > Device > Ultrasound beaconing"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings"
    api: null
    note: "Enabled by default. Compatible consoles only; not available on Teams Rooms on Android. Bulk changes are possible through settings templates or device settings jobs."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-21T22:37:32"
changes:
  - date: "2026-12-10"
    note: "First briefing: presenter proximity join in Teams events has launched; covers the Teams Rooms Pro support statement for events and the per-device Bluetooth and ultrasound settings."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 64
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "7c4047fae8480fc7884297c0fb434af8"
---

## What's changing

Presenters in Teams events can now use proximity join to bring a nearby Microsoft Teams Rooms device on Windows or Android into the event. The roadmap item names town halls, webinars and structured meetings, and describes the aim as a faster connection to nearby room systems for live presentations.

Microsoft Learn does not describe this feature for events yet, so what follows about its behaviour in events is the roadmap's description. The general [Proximity Join page](https://learn.microsoft.com/microsoftteams/rooms/proximity-join) describes the existing feature for Teams meetings: a user in the Teams app on a desktop or mobile device invites or nudges a Teams Room into a meeting, the room does not need to be invited, and discovery uses Bluetooth and, on Teams Rooms on Windows with compatible consoles, ultrasound. Microsoft has not stated what happens on arrival for presenters in events, or whether every detail on that page applies unchanged to events.

The roadmap status is Launched, in General Availability, with a target of June CY2026, for Worldwide (Standard Multi-Tenant), GCC and GCC High. No Message center post was supplied for this item.

## Why it matters

Rooms used to present to large events are often an organisation's most visible ones, such as briefing rooms and studios. This change gives presenters there a quicker way to get the room into the event, so the room's licence and its proximity settings now decide whether a presenter's join works. Learn's meetings and events comparison says only Teams Rooms on Windows with a Pro licence are officially supported to join meetings and events as a presenter or as an attendee, while the roadmap names Android as well. Expect support calls from rooms that fall outside that statement.

Microsoft has not stated whether the capability is on by default for presenters. No source says existing behaviour changes, so the practical work is to check the rooms presenters use and tell event producers how it works.

## Risk assessment

**Data exposure**

- Learn says proximity join doesn't require a direct network connection between a user's personal devices and the Teams Rooms device, and that all communication takes place through Microsoft Teams. Microsoft has not described any further data that events send about the presenter or the room.
- Bluetooth discovery lists rooms in use and not in use, sorted by signal strength, and Learn notes the signal can pass through walls. A presenter could pick a neighbouring room, which would then show the event on its display. Ultrasound beaconing, which Learn says does not pass through walls at reasonable volume, puts the room the presenter is in at the top of the list on supported Windows consoles.

**Security & identity**

- For Teams meetings, Learn says proximity join nudges must come from a user in the same tenant or a trusted external organisation, and that the join fails if the participant cannot bypass the lobby. Microsoft has not stated whether the same rules cover external presenters in events.

**Autonomy & actions**

- No change: the presenter chooses to bring the room in. Whether the room accepts without anyone touching it is set per device by the automatic acceptance setting in the controls table.

**Change & support**

- Ultrasound proximity join isn't available on Teams Rooms on Android, so room discovery can behave differently between Windows and Android rooms.
- Learn cautions that people or animals with sensitive hearing may hear the ultrasound tones from Windows consoles.

## Cost and licensing

Learn's [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) lists **Join Teams meetings with 1-touch, proximity, and meeting ID** under both Microsoft Teams Rooms Basic and Microsoft Teams Rooms Pro, and says a device used as a shared meeting device requires a Teams Rooms licence. It also says you can assign up to 25 Teams Rooms Basic licences, and that systems beyond 25 need Teams Rooms Pro.

For events specifically, the [meetings and events comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) says only Teams Rooms on Windows with a Pro licence are officially supported to join meetings and events as a presenter or as an attendee. The same table lists Teams Rooms on Android as able to join as an attendee or presenter, and the roadmap names Android. Treat Pro on Windows as the supported configuration until Microsoft reconciles the two.

The roadmap record and the Proximity Join page name no separate licence, meter or charge for presenter proximity join in events; a licence specific to this feature is not yet published. Indirect costs are admin time to review room settings and to brief presenters.

## Scope

- **Who**: presenters in Teams events (town halls, webinars, structured meetings) who join from a room with Teams Rooms on Windows or Android, according to the roadmap.
- **Devices**: Bluetooth must be enabled on both the Teams Rooms device and the desktop or mobile client for proximity to function. Ultrasound is available on Teams Rooms on Windows from compatible consoles (Learn lists Crestron UC-2, Crestron MercuryX and Logi Tap).
- **Clouds**: Worldwide (Standard Multi-Tenant), GCC and GCC High, as the record lists them.
- **Platforms** in the record: Android, Desktop, iOS, and Teams and Surface Devices.
- **Management**: the Pro Management portal's device settings require role-based access permissions for Rooms Management, and settings management is available only for signed-in devices.

## Governance guidance

### Before rollout

- List the rooms your presenters use for town halls and webinars, and check which are Teams Rooms on Windows with a Teams Rooms Pro licence, the configuration Learn says is officially supported for presenters in events.
- Check Allow Bluetooth beaconing on those rooms in the Teams Rooms Pro Management portal; proximity join needs Bluetooth on both the room and the presenter's device.
- Decide whether presenting rooms on compatible Windows consoles should have Ultrasound beaconing on, so the room the presenter is in is listed first.

### At rollout

- Tell event producers and regular presenters that they can bring a nearby room into an event from the Teams app, and to confirm the room name before they select it.
- Rehearse a presenter join from each studio or briefing room before its first live event.

### After rollout

- Review the Settings Job History under the room's Activity tab after changing proximity settings, to confirm the change applied.
- Watch the Proximity Join page and the Teams Rooms release notes for event-specific guidance, including Android support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Bluetooth beaconing on a Teams Rooms on Windows device, which proximity join uses to find the room</strong><br><small class="controls__note">Enabled by default. Per device; scope is the room device. The XML file applies to Teams Rooms on Windows, and Learn recommends the portal instead.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms/ Phones › device › Settings › Device › Allow Bluetooth beaconing <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>SkypeSettings.xml element &lt;BluetoothAdvertisementEnabled&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/xml-config-file" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Teams Rooms on Windows device automatically accepts proximity-based meeting invitations</strong><br><small class="controls__note">Enabled by default. The settings reference says the portal setting appears when Ultrasound beaconing is enabled; the XML element covers invitations via Bluetooth.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms/ Phones › device › Settings › Device › Automatically accept proximity-based meeting invitations <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>SkypeSettings.xml element &lt;AutoAcceptProximateMeetingInvitations&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/xml-config-file" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Ultrasound beaconing on a Teams Rooms on Windows console, which ranks the room the presenter is in first</strong><br><small class="controls__note">Enabled by default. Compatible consoles only; not available on Teams Rooms on Android. Bulk changes are possible through settings templates or device settings jobs.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms/ Phones › device › Settings › Device › Ultrasound beaconing <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The proximity settings are per device: they decide whether a room can be found and whether it accepts a proximity invitation, not which events or presenters may use it. The [Set-CsTeamsEventsPolicy reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy) lists no parameter for proximity join or Teams Rooms at the time of writing (December 2026).

The settings reference documents these toggles on its Teams Rooms on Windows tab; its Teams Android devices tab says the full settings list is coming soon. For Teams Rooms on Android, the [Proximity Join page](https://learn.microsoft.com/microsoftteams/rooms/proximity-join) says Bluetooth beaconing is managed in Teams admin center through Teams Rooms on Android configuration profiles, and that ultrasound settings don't apply to Android. The SkypeSettings.xml file applies to Teams Rooms on Windows, and Learn recommends the Pro Management portal instead. Changing settings in the portal requires role-based access control permissions for Rooms Management.

## Open questions

- Is presenter proximity join on by default in events, and is there an events or meeting policy setting that governs it? Watch Message center and the Proximity Join page.
- How does a room joined by proximity get the presenter role in a town hall or webinar, and does the organiser have to add it?
- Is Teams Rooms on Android officially supported as a presenter in events, given the comparison footnote names only Teams Rooms on Windows with a Pro licence?
- Do the same-tenant, trusted-organisation and lobby rules for proximity nudges apply to external presenters in events?

<!-- rationale
risk: Low. It extends existing proximity join, which Learn says runs through Microsoft Teams with no direct network connection to the room, and whose Bluetooth and ultrasound beaconing can be switched per device.
cost: Low. Learn lists proximity join under both Teams Rooms Basic and Pro, but says only Teams Rooms on Windows with a Pro licence are officially supported to join events as a presenter. No meter is published for this feature.
impact: Low. Noticed by event presenters who sit in a Teams Rooms space, and by the room and helpdesk staff who support them.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: presenter role / absence: How a room joined by proximity receives the presenter role, including whether the organizer must add it, remains undocumented. | Found: If you're joining a scheduled town hall, webinar, or structured meeting as a presenter or attendee, join the event from the Teams room following the instructions above. The room will be added to the meeting with the role of the user adding the room. | Fix: Remove the open question about how proximity join assigns the presenter role. Replace it with: 'Microsoft Support says that when joining a town hall, webinar or structured meeting this way, the room is added with the role of the user adding it.' Cite https://support.microsoft.com/office/microsoft-teams-rooms-windows-e667f40e-5aab-40c1-bd68-611fe0002ba2 and add it to sources. Narrow the What's changing caveat to: 'Microsoft has not stated a feature-specific default for presenter proximity join in events or whether every detail of the general Proximity Join page applies unchanged to events.' | Source: https://support.microsoft.com/office/microsoft-teams-rooms-windows-e667f40e-5aab-40c1-bd68-611fe0002ba2
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: A room brought into an event can display that event to people in the room. | Found: In attendee view (default), the front-of-room display will show the live event feed, the event chat, and meeting controls. | Fix: Add https://support.microsoft.com/office/host-or-attend-an-event-from-a-microsoft-teams-room-mtr-d7ff15e0-6516-4ebc-ae03-a2bdf58a4478 to sources for the room-display consequence described in Data exposure. | Source: https://support.microsoft.com/office/host-or-attend-an-event-from-a-microsoft-teams-room-mtr-d7ff15e0-6516-4ebc-ae03-a2bdf58a4478
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: Bringing a room into the event is initiated by the presenter from the Teams app. | Found: Join the meeting or event on your personal device. When you're choosing your audio and video settings, you'll have the option to add a room and use that room's audio and video equipment. | Fix: Cite https://support.microsoft.com/office/microsoft-teams-rooms-windows-e667f40e-5aab-40c1-bd68-611fe0002ba2 for the event-specific personal-device join instructions and add it to sources. | Source: https://support.microsoft.com/office/microsoft-teams-rooms-windows-e667f40e-5aab-40c1-bd68-611fe0002ba2
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells readers to check Settings Job History, but the controls table has no corresponding monitoring row. | Found: Review the Settings Job History under the room's Activity tab after changing proximity settings, to confirm the change applied. The controls table lists only Bluetooth beaconing, automatic invitation acceptance and Ultrasound beaconing. | Fix: Remove the Settings Job History bullet from After rollout so the checklist no longer directs readers to a control absent from the table; do not add a control row.
-->
