---
title: "Outlook mobile: book a workspace from the Location field when creating an event"
slug: "outlook-book-a-workspace-when-creating-an-event"
roadmapId: 529847
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android lets users book a workspace (desk pool) from an event's Location field. It works only where workspace booking is enabled; admins decide which workspaces exist and who may reserve them."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Commercial use of Outlook for iOS and Android needs one of the Microsoft 365 or Office 365 subscriptions Microsoft lists. Microsoft Places lists booking rooms and workspaces (desk pools) as a core feature of its supported plans. No licence specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","mobile","ios","android","microsoft-places","room-booking","exchange","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 529847"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529847"
    kind: "roadmap"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Desks"
    url: "https://learn.microsoft.com/microsoft-365/places/room-desk-booking/desks"
    kind: "learn"
  - title: "Places Administration Web App"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Set-CalendarProcessing"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps"
    kind: "learn"
  - title: "Manage resource mailboxes in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Set-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
videos: []
related: ["outlook-duplicate-events-in-outlook-mobile-apps","outlook-new-scheduling-and-event-creation-experience"]
controls:
  - governs: "Tenant-wide switch for workspace booking from the Outlook mobile event Location field"
    scope: "tenant"
    ui: null
    api: null
    note: "Release notes say the option needs workspace booking enabled by your organisation but name no setting."
  - governs: "Which workspaces (desk pools) exist for users to book"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "Create new > desk pool"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "New-Mailbox -Room -Alias <mailbox_alias> -Name <workspace_name> | Set-Mailbox -Type Workspace"
      docs: "https://learn.microsoft.com/microsoft-365/places/room-desk-booking/desks"
    note: "Places, Building and Desk Admins use the web app. The Desks page then links the workspace to a section with Set-PlaceV3."
  - governs: "Which users or groups can reserve a workspace"
    scope: "other"
    ui:
      surface: "Places management web app"
      path: "desk pool > ellipsis (...) > Edit reservation settings"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app"
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing -Identity <mailbox_alias> -AllBookInPolicy $false -BookInPolicy <users or groups>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps"
    note: "In the web app this is the setting Restrict reservation to specific users or groups. Exchange guidance says by default anyone can book resources."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-13T00:15:26"
changes:
  - date: "2026-12-07"
    note: "New briefing: workspace booking from the event Location field in Outlook for iOS and Android, with the Places and Exchange controls over who can book."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "59c43b740bc964f32d5d3b266d2ef882"
---

## What's changing

Outlook for iOS and Android now lets a user book a workspace while creating a calendar event, from the event's Location field, either by searching or by selecting **Browse Workspaces**. A workspace here is a bookable desk pool: Microsoft Places documentation says desk pools are referred to as "workspaces" in Exchange Online, where each one is a workspace mailbox.

The feature is not available everywhere by default. The roadmap item states it is only available if workspace bookings are enabled in settings and by the IT admin, and the Outlook mobile release notes say it is available only if workspace booking is enabled by your organisation. Microsoft has not named the admin setting that enables it (see Governance controls).

The roadmap item is **Launched** (General Availability), with a target of January CY2026, for Android and iOS. The Outlook mobile release notes list it for Android in build 5.2604.0 (February 4, 2026) and for iOS in build 5.2605.0 (February 13, 2026). Microsoft Learn has no dedicated page for this feature; what follows about its behaviour comes from the roadmap item and the release notes.

## Why it matters

This puts desk booking in the place mobile users already plan their day, so expect more workspace reservations from phones once workspaces are set up. The booking itself is only as well governed as the workspace mailboxes behind it: which desk pools exist, their capacity, and who is allowed to reserve them are all settings on the workspace, not on the Outlook app.

For most tenants nothing appears until workspace booking is enabled. Organisations that already run workspaces for Room Finder or Microsoft Places should check their booking policies before users find the option, because Exchange Online's resource mailbox guidance states that by default anyone can book resources.

## Risk assessment

**Data exposure**
- **Browse Workspaces** lists workspaces your organisation has set up. Microsoft has not described what details the mobile picker shows for each one, so check it in a pilot before telling users about it.

**Security & identity**
- Who can reserve a workspace is set on the workspace: `BookInPolicy` in Exchange, or **Restrict reservation to specific users or groups** in Places reservation settings. Without such a policy, Exchange guidance says anyone can book resources.

**Autonomy & actions**
- No change: the release notes describe a user booking a workspace while creating an event.

**Change & support**
- Users may expect to see desks they can book in other clients. Workspaces must be set up as workspace mailboxes (desk pools) first, and Microsoft has not said which admin setting turns the mobile option on, so expect "why can't I see Browse Workspaces" tickets until that is settled.

## Cost and licensing

- **Licence.** The Outlook for iOS and Android FAQ states that commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications; users with Office 365 E1, F1, A1, Microsoft 365 Business Basic or an Exchange Online licence only may use the app on devices with integrated screens of 10.1 inches diagonally or less.
- **Places.** The Microsoft Places licence page lists "Book room and workspaces (also known as desk pools)" as a core feature for users with Microsoft 365 Business Basic, Standard or Premium, Microsoft 365 or Office 365 E1, E3 or E5, the Education A plans, F1 and F3, and the Teams Enterprise, Essentials and standalone plans. The same page treats individual desk booking separately: since April 1, 2026 it needs a space licence on the desk.
- **Meter.** Microsoft documents no meter for this feature.
- **Indirect cost.** Admin time to create workspace mailboxes, place them in the Places hierarchy and set booking policies.
- **Not yet published.** A licence or price specific to booking workspaces from Outlook mobile.

## Scope

- **Users:** Outlook for iOS and Android users whose organisation has workspace booking enabled, and who have it enabled in settings (per the roadmap item).
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Prerequisites:** workspace mailboxes (desk pools) set up in Exchange Online. The Places Desks page creates a desk pool with `New-Mailbox -Room` piped to `Set-Mailbox -Type Workspace` and links it to a Places section with `Set-PlaceV3`.
- **Roles:** the Places management web app is for Places, Building and Desk Admins; the admin account needs an Exchange licence and a mailbox.

## Governance guidance

### Before rollout
- Take stock of the workspaces (desk pools) set up in Exchange Online and Places, and decide which should be bookable from phones.
- Set who may reserve each workspace, with `Set-CalendarProcessing -BookInPolicy` or **Edit reservation settings** in the Places management web app.
- Test in a pilot tenant or group which setting makes **Browse Workspaces** appear in Outlook mobile, since Microsoft has not named it.

### At rollout
- Tell mobile users where the option is (event Location field, search or **Browse Workspaces**) and that only published workspaces appear.
- Brief the service desk that a missing option usually means workspace booking is not enabled for the user or the organisation.

### After rollout
- Review reservation settings (**Edit reservation settings** or `BookInPolicy`) whenever desk pools are added or moved.
- Revisit the Outlook mobile release notes for the admin setting behind "enabled by your organization" and record it in your runbook.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for workspace booking from the Outlook mobile event Location field</strong><br><small>Tenant</small><br><small class="controls__note">Release notes say the option needs workspace booking enabled by your organisation but name no setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which workspaces (desk pools) exist for users to book</strong><br><small class="controls__note">Places, Building and Desk Admins use the web app. The Desks page then links the workspace to a section with Set-PlaceV3.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>Create new › desk pool <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-Mailbox -Room -Alias &lt;mailbox_alias&gt; -Name &lt;workspace_name&gt; | Set-Mailbox -Type Workspace</code> <a href="https://learn.microsoft.com/microsoft-365/places/room-desk-booking/desks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can reserve a workspace</strong><br><small class="controls__note">In the web app this is the setting Restrict reservation to specific users or groups. Exchange guidance says by default anyone can book resources.</small></td><td data-label="Admin UI"><strong>Places management web app</strong><br>desk pool › ellipsis (...) › Edit reservation settings <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing -Identity &lt;mailbox_alias&gt; -AllBookInPolicy $false -BookInPolicy &lt;users or groups&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant or app setting that turns workspace booking in Outlook mobile on or off at the time of writing (December 2026). The release notes say only that it depends on workspace booking being enabled by your organisation. Neither the Outlook for iOS and Android app configuration keys nor the `Set-PlacesSettings` feature parameters name it; `-PlacesFinderEnabled` is documented for Places finder and individual desk booking, not this option.
- The controls in the table act on the workspaces themselves, so they also govern workspace booking from other Outlook clients.
- The Places management web app is for Places, Building and Desk Admins, needs `EnablePlacesWebApp` enabled for the tenant, and is not available on mobile. `Set-CalendarProcessing` also sets delegate approval (`-ResourceDelegates` with `-AllRequestInPolicy`) and capacity enforcement (`-EnforceCapacity`).

## Open questions

- Which admin setting does "enabled by your IT admin" refer to: the existence of workspace mailboxes, a Places setting, or an Outlook mobile setting? Watch the Outlook mobile release notes and Microsoft Places documentation.
- Does **Browse Workspaces** list only desk pools, or also individual desks that need a space licence?
- Does a booking made from Outlook mobile go through the workspace mailbox's booking policy in the same way as one made in Room Finder?
- What is the user-side setting the roadmap item refers to, and is it on by default?

<!-- rationale
risk: Low. Users reserve workspaces your organisation has already set up, and who may book each one is set on the workspace itself through Exchange booking policy or Places reservation settings.
cost: Low. Outlook mobile and booking workspaces (desk pools) come with the Microsoft 365 and Office 365 plans Microsoft lists; the cost is admin time to set up workspace mailboxes and booking policies.
impact: Low. Only Outlook mobile users in organisations that have enabled workspace booking see the new option when creating an event.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Places; Open questions: individual desks / licensing: Since April 1, 2026, individual desk booking needs a space licence on the desk, without a transition exception. | Found: Individual desk booking shifts from a per-user to a per-space licensing model. To ensure a smooth transition, customers with active Teams Premium subscriptions continue to enjoy premium features until renewal. | Fix: Replace the last sentence of the Places licensing bullet with 'Since April 1, 2026, individual desk booking uses per-space licensing, but customers with active Teams Premium subscriptions can continue using premium features until renewal.' Replace the individual-desk Open question with 'Does Browse Workspaces list only desk pools, or also individual desks subject to per-space licensing, with the Teams Premium transition allowance until renewal?' Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
- [unsupported, major] Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: Browse Workspaces lists only workspaces the organisation has published. | Found: Searched: Outlook mobile "Browse Workspaces" picker details published workspaces; Outlook mobile "Browse Workspaces" "workspace" settings booking. Opened release notes and Desks; read Room Finder excerpts. No passage states the mobile picker's precise listing or publication rule. | Fix: Remove 'and that only published workspaces appear' from the At rollout bullet. Replace the Data exposure bullet's first sentence with 'The release notes document search or Browse Workspaces but do not describe which workspaces the mobile picker lists.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls: rendered table; Governance guidance / admin-path: desk pool > ellipsis (...) > Edit reservation settings in the Places management web app reaches reservation settings. | Found: In the Places management web app, find the place you want to configure. Select the ellipsis (...) next to it, then select Edit reservation settings. Adjust settings as needed. | Fix: Extend controls[2].ui.path and its rendered path to 'desk pool > ellipsis (...) > Edit reservation settings > Restrict reservation to specific users or groups', using https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/admin-web-app
-->
