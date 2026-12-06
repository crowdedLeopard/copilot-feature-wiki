---
title: "Microsoft Teams Rooms on Windows: join Google Meet meetings with Direct Guest Join"
slug: "microsoft-teams-join-google-meet-meetings-in-teams-rooms-on-windows"
roadmapId: 562341
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Windows can join Google Meet meetings from the calendar or by meeting ID, and Google Meet devices can join Teams meetings. The room setting is off by default; admins enable it per room."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High"]
platforms: ["Teams and Surface Devices"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Third-party meetings on Teams Rooms page lists Teams Rooms Basic and Teams Rooms Pro for Direct Guest Join. Remote configuration in the Pro Management portal is a Teams Rooms Pro feature."
audiences: ["m365-admin","service-owner","security"]
tags: ["teams-rooms","direct-guest-join","google-workspace","pro-management-portal","exchange","licensing","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 562341"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562341"
    kind: "roadmap"
  - title: "Third-party meetings on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    kind: "learn"
  - title: "Manage a Microsoft Teams Rooms console settings remotely with an XML configuration file"
    url: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Manage resource mailboxes in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
    kind: "learn"
  - title: "Use Booking Attendant logs to investigate resource booking issues"
    url: "https://learn.microsoft.com/troubleshoot/exchange/calendars/use-resource-booking-attendant-logs"
    kind: "learn"
videos: []
related: ["microsoft-teams-enhanced-media-quality-for-direct-guest-join","microsoft-teams-enhanced-cross-platform-join-via-sip-for-teams-rooms-on-android","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p"]
controls:
  - governs: "Whether a Teams Room joins Google Meet meetings"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > room > Settings > Meetings > Google Meet"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    api:
      kind: "other"
      call: "SkypeSettings.xml element <GoogleMeetMeetingsEnabled>true</GoogleMeetMeetingsEnabled>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    note: "Per room. Disabled by default. Portal route needs Teams Rooms Pro (Remote configuration). The XML file is applied at the room's next startup."
  - governs: "Which name and email address the room gives the third-party service when joining"
    scope: "other"
    ui:
      surface: "Teams Rooms on Windows console (device settings)"
      path: "More > Settings > Meetings > Google Meet > Join with custom info"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    api:
      kind: "other"
      call: "SkypeSettings.xml element <UseCustomInfoForThirdPartyMeetings>true</UseCustomInfoForThirdPartyMeetings>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    note: "Default uses the room account's info. Custom name and email are also set in the XML file; the third-party service may store them."
  - governs: "Whether the room mailbox processes external invites and keeps the invite body"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing <UserPrincipalName> -ProcessExternalMeetingMessages $True -DeleteComments $False"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    note: "Exchange Online PowerShell, per room mailbox. The booking process does not handle external booking requests by default."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-28T22:43:45"
changes:
  - date: "2026-12-06"
    note: "New briefing: Google Meet Direct Guest Join on Teams Rooms on Windows, with the per-room setting, mailbox change and licensing."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 77 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 72
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "d9690f833111192499a045fcb7a04691"
---

## What's changing

Microsoft Teams Rooms on Windows can now join Google Meet meetings through Direct Guest Join (DGJ), a browser-based (WebRTC) way for a Teams Room to join another platform's meeting as a guest. The roadmap item describes it as two-way: Teams Rooms on Windows devices can join Google Meet meetings, and Google Meet devices can join Teams meetings, with one-click join from the calendar or join by meeting ID. The Teams Rooms release notes include it in the entry for Teams Rooms on Windows version 5.5.129.0 (1/28/2026).

On the room, Google Meet join is a setting that is disabled by default. Microsoft's Third-party meetings on Teams Rooms page lists four steps before a room can join: pick DGJ or SIP join, let the room mailbox process external invites and keep the invite body, make sure no tenant policy blocks the room from reaching the other service, and turn the platform on for the room. If SIP calling is enabled on the room, it uses SIP for enabled third-party meetings and falls back to DGJ only from the calendar join button.

DGJ for Google Meet has fewer features than a Teams meeting: up to 720p / 30 fps video, one front-of-room display, no content sharing over HDMI, no lobby control and no coordinated join, per Microsoft's comparison table.

The roadmap item is **Rolling out**, General Availability, with a target of July CY2026, and lists GCC and GCC High. Its description says the capability is available for Commercial (Feb 2026) and Government clouds. Microsoft Learn does not describe the other direction, Google Meet devices joining Teams meetings, beyond the roadmap text.

## Why it matters

For organisations that meet with Google Workspace customers or partners, rooms can now join those meetings directly instead of someone joining from a laptop. That requires changes outside Teams: the room mailbox must accept invites from outside the organisation and keep their body text, and the room must reach Google's service directly over the internet. Each of those widens what the room does, so decide room by room.

If nobody acts, the Teams Rooms side stays off: the Google Meet setting on each room is disabled by default. Microsoft has not stated what governs Google Meet devices joining your Teams meetings, so treat that half as something to confirm.

## Risk assessment

**Data exposure**
- By default the room joins third-party meetings with the room account's info. Microsoft notes that a custom name and email are displayed by the third-party service and may be stored there; confirm what Google keeps about the room account before choosing between the two.
- Setting `-DeleteComments $False` keeps invite body text in the room mailbox, which Teams Rooms needs to read the Google Meet link.

**Security & identity**
- Setting `-ProcessExternalMeetingMessages $True` lets the room mailbox's booking process handle external booking requests, which it does not do by default.
- DGJ connects the room directly to Google's website, and Microsoft asks for firewalls and web filters to allow that traffic without authentication.

**Autonomy & actions**
- No change: the room joins only when someone selects the join button or enters a meeting ID.

**Change & support**
- With SIP calling enabled, join by ID fails for meetings without SIP capabilities; only the calendar join button falls back to DGJ.
- Third-party URL scanners that rewrite links can hide the join link; Microsoft says Defender for Office 365 Safe Links needs no extra steps.

## Cost and licensing

The Third-party meetings on Teams Rooms page lists **Teams Rooms Basic** and **Teams Rooms Pro** as the licences for Direct Guest Join. The Microsoft Teams Rooms licenses page shows a narrower row, "Direct Guest Join for Zoom and Webex meetings", for both licences, without naming Google Meet.

The same licensing page gives segment availability for Teams Rooms Basic without GCC or GCC High, and for Teams Rooms Pro including GCC, GCC-High and DoD, so for the government clouds this item lists the licence on that page is Teams Rooms Pro. It also lists **Remote configuration** (the Pro Management portal route below) as Pro only. That page also says DGJ and Cloud Video Interoperability let shared meeting devices join Teams meetings without a separate Teams meeting licence when used through Microsoft-supported configurations.

Microsoft publishes no meter or separate price for this feature. Indirect cost is admin time for mailbox, firewall and per-room settings.

## Scope

- **Devices:** Teams Rooms on Windows (this item); Microsoft's page documents DGJ on Teams Rooms on Android too.
- **Licences:** Teams Rooms Basic or Pro per the feature page; Pro for remote configuration.
- **Who configures:** Pro Management portal administrators, or anyone with the device administrator credentials at the console; Exchange administrators for the room mailbox.
- **Clouds:** the roadmap record lists GCC and GCC High; the description also names Commercial.
- **Prerequisites:** direct internet access from the room to Google Meet; the room mailbox calendar processing change.
- **Not covered by DGJ:** events, HDMI content sharing, lobby control, coordinated join.

## Governance guidance

### Before rollout
- Decide which rooms should join Google Meet meetings and whether each uses SIP join or Direct Guest Join.
- Run Set-CalendarProcessing with -ProcessExternalMeetingMessages and -DeleteComments on only those room mailboxes, after the Exchange team accepts that external senders can book them.
- Ask the network team to allow the rooms to reach Google Meet without authentication, using Google's published URLs and IPs.
- Add `*.meet.google.com/*` to the rewrite exception list of any non-Microsoft URL-scanning service.

### At rollout
- Turn on Google Meet per room in the Pro Management portal (Pro rooms) or at the room console.
- Choose **Join with room info** or **Join with custom info**, knowing Google may store the name and email.
- Tell room users that join by ID fails for non-SIP meetings on SIP-enabled rooms; use the calendar join button.

### After rollout
- Test a calendar join and a join by ID from each enabled room.
- Check which rooms still have external meeting processing on, and turn it off where Google Meet is no longer needed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Teams Room joins Google Meet meetings</strong><br><small class="controls__note">Per room. Disabled by default. Portal route needs Teams Rooms Pro (Remote configuration). The XML file is applied at the room's next startup.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Meetings › Google Meet <a href="https://learn.microsoft.com/microsoftteams/rooms/third-party-join" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>SkypeSettings.xml element &lt;GoogleMeetMeetingsEnabled&gt;true&lt;/GoogleMeetMeetingsEnabled&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/xml-config-file" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which name and email address the room gives the third-party service when joining</strong><br><small class="controls__note">Default uses the room account's info. Custom name and email are also set in the XML file; the third-party service may store them.</small></td><td data-label="Admin UI"><strong>Teams Rooms on Windows console (device settings)</strong><br>More › Settings › Meetings › Google Meet › Join with custom info <a href="https://learn.microsoft.com/microsoftteams/rooms/third-party-join" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>SkypeSettings.xml element &lt;UseCustomInfoForThirdPartyMeetings&gt;true&lt;/UseCustomInfoForThirdPartyMeetings&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/xml-config-file" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the room mailbox processes external invites and keeps the invite body</strong><br><small class="controls__note">Exchange Online PowerShell, per room mailbox. The booking process does not handle external booking requests by default.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing &lt;UserPrincipalName&gt; -ProcessExternalMeetingMessages $True -DeleteComments $False</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/third-party-join" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The documented setting is per room; the Pro Management portal also offers bulk settings changes across rooms. The Pro Management portal route needs a Teams Rooms Pro licence on the room (Remote configuration is Pro only); the console route needs the device administrator credentials. Microsoft recommends the Pro Management portal over the XML file and no longer publishes new XML settings. SIP calling, set up on the [SIP and H.323 Dialing](https://learn.microsoft.com/microsoftteams/rooms/meetings-with-sip-h323-devices) page, changes which protocol an enabled room uses.

## Open questions

- Which Teams meeting settings decide whether Google Meet devices can join your organisation's Teams meetings, and do they join as anonymous participants? Watch the Third-party meetings on Teams Rooms page.
- Will the Teams Rooms licensing table add Google Meet to its "Direct Guest Join for Zoom and Webex meetings" row, settling whether Basic covers Google Meet?
- Does Google Meet join need any setting or licence on the Google Workspace side for the meeting host?
- What does Google keep about the room account when a room joins with room info? Watch Google's documentation and the Third-party meetings on Teams Rooms page.

<!-- rationale
risk: Low. The Google Meet join setting on the room is disabled by default, so nothing changes until an administrator enables it; once on, the room connects directly to Google's service and shares its name and email address.
cost: Low. Microsoft lists Direct Guest Join under both Teams Rooms Basic and Teams Rooms Pro, so the cost is admin time for room, mailbox and firewall configuration.
impact: Low. Only people using rooms where an administrator turns on Google Meet see the change, and room administrators handle the set-up.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / absence: Microsoft has not stated what governs Google Meet devices joining the organisation's Teams meetings. | Found: This is a per-organizer policy. This setting controls which types of participants (except participants dialing in by phone) join a meeting directly. ... For people outside the organization to join meetings, the following settings must be enabled: | Fix: Replace 'Microsoft has not stated what governs Google Meet devices joining your Teams meetings, so treat that half as something to confirm' with 'Microsoft has not documented the join identity used by Google Meet devices; confirm that identity before assessing Teams meeting join and lobby policies.' Cite https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby for the general controls. Its participant classes include internal, guest, trusted-organisation and anonymous participants; no claim that Google Meet devices are anonymous is warranted. | Source: https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A room joins only when someone selects the join button or enters a meeting ID. | Found: Searched: Teams Rooms Google Meet Direct Guest Join automatically joins meetings without user interaction. Opened third-party-join, xml-config-file and rooms-release-note; no exclusive manual-join statement. | Fix: Replace the autonomy bullet with 'The roadmap describes one-click join from the calendar or join by meeting ID.' The record supports those methods, not the assertion that they are the only possible join triggers.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature makes no change to room autonomy or join actions. | Found: Searched: Teams Rooms Google Meet Direct Guest Join automatically joins meetings without user interaction. Opened third-party-join, xml-config-file and rooms-release-note; none states that autonomy or join actions are unchanged. | Fix: Remove 'No change' from the autonomy bullet; use the replacement sentence given for the unsupported exclusive manual-join claim.
- [unsupported, major] What's changing / behaviour: Google Meet Direct Guest Join on Teams Rooms on Windows is browser-based. | Found: Searched: Microsoft Teams Rooms Direct Guest Join WebRTC browser based; Teams Rooms security Direct Guest Join embedded browser WebRTC. Opened third-party-join and xml-config-file; results document WebRTC, but explicit browser wording concerned Surface Hub's Zoom/Webex experience. | Fix: Replace 'a browser-based (WebRTC) way' with 'a WebRTC-based way', as documented at https://learn.microsoft.com/microsoftteams/rooms/third-party-join.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; controls[2].governs / behaviour: Setting -DeleteComments $False preserves the incoming meeting request body. | Found: $false: Preserve any text in the message body of incoming meeting requests. ... This parameter is used only on resource mailboxes where the AutomateProcessing parameter is set to AutoAccept. | Fix: Add 'on resource mailboxes where AutomateProcessing is set to AutoAccept' to the -DeleteComments explanation and cite https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing. The printed command itself matches Microsoft's Teams Rooms instructions. | Source: https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing
- [supported, minor] Scope: Who configures / role: Pro Management portal administrators can configure room settings. | Found: In the Microsoft Teams Rooms Pro Management portal, you can configure settings for Microsoft Teams devices ... provided you have the necessary role-based access control permissions for Rooms Management. | Fix: Cite https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings for the portal administrator statement; its opening paragraph specifies Rooms Management RBAC permissions. | Source: https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings
- [supported, minor] Scope: Who configures / role: Exchange administrators can configure the room mailbox. | Found: Mailbox settings | Organization Management ... Recipient Management; Recipients | Organization Management ... Recipient Management | Fix: Cite https://learn.microsoft.com/exchange/permissions-exo/feature-permissions for the Exchange administrator statement. | Source: https://learn.microsoft.com/exchange/permissions-exo/feature-permissions
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist's firewall/web-filter allowance and third-party URL rewrite exceptions are not represented in the controls table. | Found: Ask the network team to allow the rooms to reach Google Meet without authentication ... Add *.meet.google.com/* to the rewrite exception list ... Controls table: Google Meet enablement, custom join information, and room mailbox processing only. | Fix: The Before rollout steps about firewall/web-filter allowances and third-party URL rewrite exceptions have no controls-table rows. Do not add rows as part of this correction; no Microsoft-documented paths for the organisation's third-party products were verified.
-->
