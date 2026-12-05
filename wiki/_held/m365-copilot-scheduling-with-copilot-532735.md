---
title: "Microsoft Copilot (Microsoft 365): scheduling meetings from Copilot Chat in the worldwide cloud"
slug: "m365-copilot-scheduling-with-copilot-532735"
roadmapId: 532735
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot licence holders in the worldwide cloud can ask Copilot in chat to find times, book rooms, draft agendas and send invites. No scheduling-only admin switch is documented; review room booking policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Teams and Surface Devices","Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "The roadmap item makes scheduling available to users with a Microsoft 365 Copilot licence. Microsoft's service description says Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. No separate charge for scheduling is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-chat","outlook","exchange","licensing","microsoft-places","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap item 532735"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=532735"
    kind: "roadmap"
  - title: "Configure Automatic Room Rebooking with Copilot"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Manage resource mailboxes in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that scheduling requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that scheduling requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-scheduling-with-copilot","licensing"]
controls:
  - governs: "Tenant or user switch for scheduling with Copilot on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Not listed among the Copilot actions settings in the Microsoft 365 admin center at the time of writing (November 2026)."
  - governs: "Which users hold the Microsoft 365 Copilot licence that scheduling requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs all Microsoft 365 Copilot features for the user, not scheduling alone."
  - governs: "Whether a room's booking requests go to delegates for approval instead of being accepted automatically"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Resources > room mailbox > Booking > Booking delegate settings > Manage delegate settings > Select delegates who can accept or decline booking requests"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing -Identity <room mailbox> -AllBookInPolicy $false -AllRequestInPolicy $true -ResourceDelegates <users or groups>"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
    note: "Per room mailbox. Rooms that require approval are not considered as Copilot rebooking substitutes."
  - governs: "Organisation-wide switch for Copilot room rebooking of declined rooms"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states admins can't enable or disable it at tenant or user level. Organisers can turn off Rebook declined rooms per meeting."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-13T23:15:55"
changes:
  - date: "2026-11-29"
    note: "New briefing for the worldwide roadmap item; the GCC, GCC High and DoD item 573220 has its own page."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 62
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "edb6a0002ed4818bbd64d69f0bc0b2a0"
---

## What's changing

Users can ask Copilot in chat to schedule a meeting with colleagues. The roadmap item states that Copilot "will find available times, book rooms, draft agendas, and send invites—all within the chat experience", and that the feature rolls out in phases to be generally available in Copilot chat across all endpoints for users with a Microsoft 365 Copilot licence. The item names no admin step before users get it.

Microsoft Learn has no page for this roadmap item, so what follows about its behaviour is the roadmap's description. Two Learn pages touch it. The [room rebooking page](https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook) says **Rebook declined rooms** is enabled by default, and that where a room was added through Copilot scheduling, Copilot automatically tries to book another room if that room declines. The [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) (August 25, 2026) describe the same scheduling capability in classic Outlook for Windows, a separate roadmap item (542185): Copilot "sends invites automatically", and the steps given end with the user reviewing and sending the invite.

This item covers the worldwide cloud. The record gives the status as Launched, the release phase as General Availability and the target as December CY2025, on Android, Desktop, iOS, Teams and Surface Devices, and Web. Microsoft lists the same feature for GCC, GCC High and DoD under roadmap item 573220 (In development, October CY2026), covered in [its own briefing](/features/m365-copilot-scheduling-with-copilot/).

## Why it matters

Scheduling from chat lets Copilot pick slots, rooms and agendas that land in colleagues' calendars and in room mailboxes. The decisions for a service owner are who holds the licence that unlocks it and whether room mailboxes enforce who may book them, because the roadmap describes the feature as reaching licensed users without an admin step and Microsoft documents no scheduling-only switch.

Rooms that are reserved for particular teams only by convention are the weak point. Microsoft's rebooking page says Copilot might choose such a room as a substitute when it has no booking policy that enforces the reservation. Expect the first complaints to come from facilities teams and room owners rather than from Copilot users.

## Risk assessment

**Data exposure**
- The roadmap says Copilot finds available times and drafts agendas. Microsoft has not described which calendar details or content Copilot uses for either; review a drafted agenda before it goes to attendees.

**Security & identity**
- Microsoft has not described which identity books the room and sends the invite. Confirm this in a pilot before relying on room booking audit trails that assume a person acted.

**Autonomy & actions**
- Copilot books rooms and sends invites from chat, per the roadmap. Whether this item asks the user to confirm before sending is not stated; the classic Outlook release note gives both "sends invites automatically" and a final step of reviewing and sending.
- In Outlook on the web, new Outlook for Windows and the Calendar in Microsoft Teams, Copilot tries to replace a declined room that was added through Copilot scheduling, and attendees receive a meeting update once a substitute accepts. Administrators can't turn this off at tenant or user level; organisers can turn it off per meeting.
- Microsoft documents no setting to exclude a specific room from Copilot room rebooking. Rooms that require delegate approval, or whose BookInPolicy excludes the organiser, are not considered as substitutes.

**Change & support**
- Organisers will see bookings change after a room declines and may not know why. Room owners will see requests arriving from Copilot-driven scheduling. Brief both groups.

## Cost and licensing

The roadmap item makes scheduling available to users with a Microsoft 365 Copilot licence. The [Microsoft Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) says Microsoft 365 Copilot "is an add-on plan with specific licensing prerequisites". The [room rebooking page](https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook) likewise requires the organiser to have a Microsoft 365 Copilot licence.

No separate price or meter for scheduling is published, and the service description lists none. Indirect costs are admin time to review room booking policies and to brief organisers and room owners.

## Scope

- **Users:** users with a Microsoft 365 Copilot licence, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it. GCC, GCC High and DoD are roadmap item 573220; the service description notes that the Schedule with Copilot scenario in Copilot in Outlook is not yet available in GCC, GCCH or DOD.
- **Platforms:** Android, Desktop, iOS, Teams and Surface Devices, and Web, as the record lists them.
- **Room rebooking:** supported in Outlook on the web, new Outlook for Windows and the Calendar in Microsoft Teams; classic Outlook for Windows isn't currently supported. It applies only to rooms the organiser added, and each room must be an Exchange Online room mailbox.
- **Rollout:** Launched, General Availability phase, target December CY2025 per the record.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, since the roadmap ties scheduling to that licence.
- List room mailboxes that are reserved for particular teams only by convention, and set delegate approval on them in the Exchange admin center or with Set-CalendarProcessing.
- Decide which rooms should accept requests automatically and which need a delegate, using the booking scenarios in the Exchange Online resource mailbox guidance.

### At rollout
- Tell organisers that Copilot in chat can find times, book rooms, draft agendas and send invites, and ask them to check any agenda and attendee list Copilot drafts.
- Tell organisers in Outlook on the web, new Outlook and the Teams Calendar that **Rebook declined rooms** is on by default and can be turned off per meeting from the event form, Places finder or Room Finder.
- Brief facilities teams and room delegates that a declined room may be replaced automatically and that attendees then receive a meeting update.

### After rollout
- Review complaints about unexpected room bookings and move the rooms concerned to delegate approval.
- Check Message center and the Microsoft 365 Copilot release notes for an admin setting specific to scheduling with Copilot.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or user switch for scheduling with Copilot on its own</strong><br><small>Tenant</small><br><small class="controls__note">Not listed among the Copilot actions settings in the Microsoft 365 admin center at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that scheduling requires</strong><br><small>User</small><br><small class="controls__note">Governs all Microsoft 365 Copilot features for the user, not scheduling alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a room's booking requests go to delegates for approval instead of being accepted automatically</strong><br><small class="controls__note">Per room mailbox. Rooms that require approval are not considered as Copilot rebooking substitutes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Resources › room mailbox › Booking › Booking delegate settings › Manage delegate settings › Select delegates who can accept or decline booking requests <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing -Identity &lt;room mailbox&gt; -AllBookInPolicy $false -AllRequestInPolicy $true -ResourceDelegates &lt;users or groups&gt;</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide switch for Copilot room rebooking of declined rooms</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states admins can't enable or disable it at tenant or user level. Organisers can turn off Rebook declined rooms per meeting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no tenant or user setting that turns scheduling with Copilot on or off by itself at the time of writing (November 2026); the Copilot actions listed in the Microsoft 365 admin center's Copilot settings do not include it. The practical levers are who holds a Microsoft 365 Copilot licence and how each room mailbox processes requests.

The [rebooking page](https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook) also documents restricting direct booking to named users or groups: `Set-CalendarProcessing -Identity "Executive Boardroom" -AutomateProcessing AutoAccept -AllBookInPolicy $false -BookInPolicy "Leadership Team"`. When the organiser isn't in BookInPolicy, the room is not considered as a substitute. Room approval and booking settings are Exchange room mailbox settings and apply to every request a room receives, not only to Copilot.

## Open questions

- Does scheduling with Copilot in chat ask the user to confirm the time, room and agenda before the invite is sent, on every endpoint? Watch the Microsoft 365 Copilot release notes.
- Which calendar and content sources does Copilot use when it drafts an agenda?
- How does scheduling with Copilot treat a room that requires delegate approval when it first books it?
- Will Microsoft add an admin setting to turn scheduling with Copilot off, or to exclude a room from Copilot room rebooking? Watch Message center and the rebooking page.

<!-- rationale
risk: Medium. Copilot books rooms and sends invites from chat, and Microsoft documents no setting to exclude a room from Copilot room rebooking, so room booking policies are the control that matters.
cost: Medium. The roadmap ties scheduling to the Microsoft 365 Copilot licence, which Microsoft describes as an add-on plan; reaching more users means buying that add-on. No separate meter is published.
impact: Medium. Microsoft 365 Copilot licence holders get it, and their colleagues and room owners see the invites and bookings it produces.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: At rollout, first bullet / behaviour: This chat scheduling feature drafts an attendee list. | Found: Searched: "Copilot" "scheduling" "attendee list" "chat". Read roadmap, Outlook chat support, current and 2025 release-note excerpts. Attendee-list generation is described for scheduling from email, not established for this chat item. | Fix: Replace 'ask them to check any agenda and attendee list Copilot drafts' with 'ask them to check the agenda and attendee list before sending an invite'.
- [contradicted, blocker] rationale: cost / cost: Reaching more users means buying the Microsoft 365 Copilot add-on. | Found: Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans. | Fix: Replace 'reaching more users means buying that add-on' with 'Extending access to users whose plans do not include Copilot can require buying the add-on.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] licensing.notes; controls[1].governs; summary; Cost and licensing; Scope / licensing: The roadmap makes scheduling available to Microsoft 365 Copilot licence holders, labelled as the licence scheduling requires. | Found: generally available in Copilot chat across all endpoints for users with a Microsoft 365 Copilot license | Fix: Retain the roadmap-attributed audience, but change controls[1].governs and the rendered label to 'Which users hold a Microsoft 365 Copilot licence'. Add 'Microsoft also documents scheduling a meeting with your manager in Outlook Chat without the Copilot add-on licence.' Cite https://support.microsoft.com/Outlook/copilot-outlook/chat-with-copilot-in-outlook, which lists 'Schedule a meeting with my manager' under 'Copilot Chat in Outlook without an add-on license'.
- [supported, minor] What's changing; Scope; front matter: changes / record: The corresponding government-cloud scheduling item is 573220. | Found: "id": 573220, "title": "Microsoft Copilot (Microsoft 365): Scheduling with Copilot" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=573220 to sources with title 'Microsoft 365 Roadmap item 573220' and kind 'roadmap'. Its record supports the cross-item facts; the linked wiki briefing is not evidence.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing / licensing: The service description describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: Retain the service-description attribution, but add 'The current licensing guidance also says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on, and Microsoft 365 Copilot can be purchased without a qualifying Microsoft 365 subscription; available experiences depend on apps and services licences.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options. Set licensing.model to 'mixed' to reflect the included and add-on routes. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] controls[1].note; Why it matters; Governance controls / applicability: Copilot licence assignment governs suite-wide capabilities rather than scheduling alone. | Found: You **have** the Microsoft 365 Copilot add-on license with access to the full experience of Copilot in Word, Excel, PowerPoint, and OneNote. | Fix: Replace controls[1].note and the rendered note with 'Governs access to licensed Microsoft 365 Copilot capabilities, not scheduling alone.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview. Avoid implying removal disables every Copilot capability: https://support.microsoft.com/Outlook/copilot-outlook/chat-with-copilot-in-outlook documents scheduling with a manager without the add-on. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview#compare-microsoft-365-copilot-licenses
- [supported, minor] controls[2].api; Governance controls table; Governance guidance / command: Set-CalendarProcessing with AllBookInPolicy false, AllRequestInPolicy true and ResourceDelegates users or groups configures delegate approval. | Found: **Delegate Approval**: Users can request meetings, but a delegate needs to approve the requests. ... *AllBookInPolicy*: False ... *AllRequestInPolicy*: True ... ResourceDelegates: {users or groups} | Fix: The cited management article supports the printed call, but https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing says ResourceDelegates specifies users. Replace the call in both copies with 'Set-CalendarProcessing -Identity <room mailbox> -AllBookInPolicy $false -AllRequestInPolicy $true -ResourceDelegates <users>' and cite the cmdlet reference alongside the management article. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes
-->
