---
title: "Outlook and Teams calendars: redesigned scheduling and event creation, with Copilot capabilities"
slug: "outlook-new-scheduling-and-event-creation-experience"
roadmapId: 498914
topic: "m365-copilot"
products: ["Microsoft Teams","Outlook","Microsoft Copilot (Microsoft 365)"]
summary: "The Outlook and Teams calendars get an updated scheduling and event creation experience with new Copilot capabilities. Launched; Microsoft names no admin control for it or licence for its Copilot capabilities. Brief users and check room booking policies."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Teams and Surface Devices","Web"]
targetDate: "October CY2025"
previewDate: "August CY2025"
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "New Outlook for Windows requires a plan that includes desktop Microsoft 365 apps for an organisational account. Licensing specific to this item's Copilot capabilities is not yet published; the related Copilot room rebooking in the same event form requires the organiser to hold a Microsoft 365 Copilot licence."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["outlook","new-outlook","teams","m365-copilot","user-experience","exchange"]
sources:
  - title: "Microsoft 365 Roadmap item 498914"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498914"
    kind: "roadmap"
  - title: "Configure Automatic Room Rebooking with Copilot"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Whether a room's booking requests go to delegates for approval instead of being accepted automatically (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-scheduling-with-copilot-532735","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","licensing"]
controls:
  - governs: "Tenant or user switch for the new scheduling and event creation experience"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this experience at the time of writing (December 2026)."
  - governs: "Organisation-wide switch for Copilot room rebooking"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no separate organisation-wide admin control. Organisers can turn off Rebook declined rooms per meeting in the event form."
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
    note: "Per room mailbox. Microsoft says rooms that require approval are not considered as Copilot rebooking substitutes."
  - governs: "Which users hold a Microsoft 365 Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Required for Copilot room rebooking; governs access to the licensed Copilot room-rebooking capability. The licence for this item's Copilot capabilities is not yet published."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "New briefing: redesigned scheduling and event creation in the Outlook and Teams calendars, with room booking and licence controls for related Copilot features."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the licence row to cover only Copilot room rebooking, removed unsupported claims about daily use and Copilot prompts, added new Outlook desktop-apps licensing and narrowed the booking checklist step."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "b425ec646e4f5c122aa1383ffc7f5007"
---

## What's changing

The roadmap item states that the Outlook and Teams calendars "will receive an update to the scheduling and event creation experience", and that new capabilities in this experience will "help streamline and enhance scheduling using Copilot". The item carries the #newoutlookforwindows tag.

Microsoft Learn does not describe this roadmap item at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said which Copilot capabilities are included, whether the old form remains available, or what happens on arrival.

Two Copilot capabilities that Microsoft documents in the same event form give a sense of what to expect, though neither is tied to this item by Microsoft. The [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes) (November 12, 2025) describe Intelligent Draft Agenda on the web: when creating or editing an event in Calendar, Copilot proposes an agenda for the user to review, edit and send. The [room rebooking page](https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook) applies to Outlook on the web, new Outlook for Windows and the Calendar in Microsoft Teams, and says **Rebook declined rooms** is enabled by default and is available in the event form.

The record gives the status as Launched, the release phase as General Availability and Preview, a preview date of August CY2025 and a target of October CY2025, for the worldwide cloud on Desktop, Teams and Surface Devices, and Web.

## Why it matters

This redesigns scheduling and event creation in both Outlook and Teams. Microsoft has not stated whether it reaches users automatically, but the item is Launched, so expect users to meet a changed scheduling and event creation experience, and plan the helpdesk briefing accordingly.

The governance questions sit with Copilot rather than the form: which licence unlocks the new scheduling capabilities, and which rooms Copilot can put into a meeting. Room booking policies in Exchange Online are the control Microsoft documents for the related room rebooking; rooms reserved for a team only by convention are where unexpected bookings appear.

## Risk assessment

**Data exposure**
- Microsoft has not described which calendar or mailbox data the Copilot capabilities in this experience read. The documented draft agenda capability proposes text that the user reviews before sending.

**Security & identity**
- No change described: the item states no new sign-in, permission or identity.

**Autonomy & actions**
- If the new experience includes Copilot room rebooking, Copilot automatically tries to book another room when an organiser-added room declines; Microsoft says a room informally reserved for some users but with no enforcing booking policy might be chosen. Room booking policies govern this (controls table).
- Microsoft documents no organisation-wide admin control for Copilot rebooking.

**Change & support**
- A redesigned event form in two apps at once will generate how-do-I questions. Microsoft documents no admin control over the new experience itself.

## Cost and licensing

New Outlook for Windows requires a plan that includes desktop Microsoft 365 apps for an organisational account, per [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options). Which licence covers the Copilot capabilities in this experience is not yet published. For the related Copilot room rebooking, the [room rebooking page](https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook) says it is available when the organiser has a Microsoft 365 Copilot licence. No meter is documented for this item. Indirect costs are user communication, helpdesk time and any room mailbox clean-up.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Platforms:** Desktop, Teams and Surface Devices, and Web.
- **Apps:** the Outlook and Teams calendars, per the roadmap. Microsoft has not said whether classic Outlook for Windows is included; the related room rebooking page says classic Outlook for Windows isn't currently supported for rebooking.
- **Licences and roles:** new Outlook for Windows requires a plan that includes desktop Microsoft 365 apps for an organisational account; licensing specific to this item's Copilot capabilities is not yet published. Assigning licences needs at least the License or User Administrator role, per the [licence assignment page](https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users).

## Governance guidance

### Before rollout
- Brief the helpdesk and change team on the launched scheduling and event creation update in the Outlook and Teams calendars; the roadmap also names new Copilot capabilities without specifying them.
- Check which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, so you know who sees licensed Copilot scheduling features.
- Review room mailboxes reserved for particular teams and set delegate approval in the Exchange admin center where the reservation is only by convention.

### At rollout
- Confirm in a pilot mailbox which Copilot capabilities the new form shows for licensed and unlicensed users.
- Tell organisers that **Rebook declined rooms** can be turned off per meeting in the event form.

### After rollout
- Watch facilities and room owner feedback for unexpected room bookings and adjust booking policies.
- Watch Message center and the Microsoft 365 Copilot release notes for licensing or admin controls for this experience.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or user switch for the new scheduling and event creation experience</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this experience at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide switch for Copilot room rebooking</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no separate organisation-wide admin control. Organisers can turn off Rebook declined rooms per meeting in the event form.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a room's booking requests go to delegates for approval instead of being accepted automatically</strong><br><small class="controls__note">Per room mailbox. Microsoft says rooms that require approval are not considered as Copilot rebooking substitutes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Resources › room mailbox › Booking › Booking delegate settings › Manage delegate settings › Select delegates who can accept or decline booking requests <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing -Identity &lt;room mailbox&gt; -AllBookInPolicy $false -AllRequestInPolicy $true -ResourceDelegates &lt;users or groups&gt;</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence</strong><br><small>User</small><br><small class="controls__note">Required for Copilot room rebooking; governs access to the licensed Copilot room-rebooking capability. The licence for this item's Copilot capabilities is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for the new scheduling and event creation experience itself at the time of writing (December 2026). The room booking and licence rows are existing controls: booking policies decide which rooms accept a request from anyone, and the licence row assigns or removes the Microsoft 365 Copilot add-on; it is not a switch for this event form. Booking policy changes need the Exchange permissions listed under "Recipients" in Feature permissions in Exchange Online; licence changes need at least the License or User Administrator role.

## Open questions

- Which Copilot capabilities does the new experience include, and which need a Microsoft 365 Copilot licence rather than Copilot Chat? Watch the Microsoft 365 Copilot release notes.
- Does the redesign reach every user automatically, and can an admin keep users on the previous form for a period?
- Is Copilot room rebooking part of this item, and will an organisation-wide control for it be added?
- Does the new experience reach classic Outlook for Windows, or only new Outlook, the web and Teams?

<!-- rationale
risk: Low. The change redesigns a form users already have; Microsoft has not described what the new Copilot capabilities do, and the documented Copilot room rebooking in the same clients follows each room's booking policy.
cost: Low. The known cost is user communication and helpdesk time. Which licence the Copilot capabilities need is not yet published; the related room rebooking requires a Microsoft 365 Copilot licence.
impact: High. The roadmap names scheduling and event creation in both the Outlook and Teams calendars, suggesting broad user-facing impact; Microsoft has not stated exactly who receives the experience or what happens on arrival.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Governance controls table / command: Set-CalendarProcessing -Identity <room mailbox> -AllBookInPolicy $false -AllRequestInPolicy $true -ResourceDelegates <users or groups> configures requests to go to delegates for approval instead of automatic acceptance. | Found: Delegate Approval: Users can request meetings, but a delegate needs to approve the requests. - AutomateProcessing: AutoAccept - ForwardRequestsToDelegates: True - AllBookInPolicy: False - AllRequestInPolicy: True - ResourceDelegates: {users or groups} | Fix: Replace the call in the front matter and rendered table with 'Set-CalendarProcessing -Identity <room mailbox> -AutomateProcessing AutoAccept -ForwardRequestsToDelegates $true -AllBookInPolicy $false -AllRequestInPolicy $true -ResourceDelegates <users or groups>'. Microsoft's cited appendix identifies AutoAccept and forwarding as required settings for delegate approval; the current call leaves both unchanged, so previously disabled forwarding or calendar processing can prevent requests reaching delegates. Keep the existing docs URL: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-resource-mailboxes
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls / licensing: Microsoft 365 Copilot is an add-on licence. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot to sources and cite it for 'Microsoft 365 Copilot add-on'. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
-->
