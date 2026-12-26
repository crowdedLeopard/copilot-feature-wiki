---
title: "Outlook: save calendar events as .ics files in new Outlook for Windows"
slug: "outlook-save-calendar-events-as-ics"
roadmapId: 560533
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let users save a calendar event as an .ics file in new Outlook for Windows. No admin setting for it is documented; review whether event files leaving the mailbox matter to your data-handling rules."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's licensing page for new Outlook says using the desktop app with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps. Nothing specific to saving events as .ics is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","outlook-calendar","data-export"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Save calendar events as .ics"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560533"
    kind: "roadmap"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "[RFC5546] Section 6.1.4 Eavesdropping and Data Integrity"
    url: "https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/d644eeec-f590-47a8-8401-90c8b6a5c42c"
    kind: "docs"
  - title: "[RFC5545] Section 3.8.4.1 Attendee"
    url: "https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/b8c8be8f-df32-460c-9f90-580857a51c6e"
    kind: "docs"
  - title: "[RFC5545] Section 3.8.1.1, Attachment"
    url: "https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/242285ff-e1a2-46c4-ae02-7bb5dfcfbd17"
    kind: "docs"
  - title: "[RFC5545] Section 3.8.1.5, Description"
    url: "https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/efd19294-8045-4859-9760-f6706cb8c77c"
    kind: "docs"
  - title: "Save a calendar to disk"
    url: "https://learn.microsoft.com/office/client-developer/outlook/pia/how-to-save-a-calendar-to-disk"
    kind: "learn"
videos: []
related: ["outlook-print-calendar-events-in-new-outlook-and-teams","outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-insert-signature-into-calendar-events"]
controls:
  - governs: "Whether users can save calendar events as .ics files"
    scope: "tenant"
    ui: null
    api: null
    note: "The attachment and .pst settings on Outlook on the web mailbox policies are described for attachments and .pst files, not for saved events."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-16"
roadmapModified: "2026-04-17T22:15:50"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned option to save calendar events as .ics in new Outlook, with no admin setting documented yet."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: cited Microsoft's Open Specifications that new Outlook can save a meeting as .ics, narrowed the ConditionalAccessPolicy ReadOnly description, and removed the OutlookDataFile checklist step."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: replaced the statements that Microsoft had not said whether attendees, attachments or the event body are exported with what Microsoft's Open Specifications document for Outlook's iCalendar export."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-26"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "fcc76d6ba23b1933cbbc7dcdb901fde5"
---

## What's changing

Microsoft plans to let users save a calendar event as an .ics file (an iCalendar calendar file) from new Outlook for Windows. The roadmap item states: "Users can now save calendar events as .ics in #newoutlookforwindows".

Microsoft Learn has no feature-specific guide to this option at the time of writing (December 2026). Microsoft's [Open Specifications](https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/d644eeec-f590-47a8-8401-90c8b6a5c42c) include new Outlook and state that a user can save a meeting as .ics and that Outlook exports iCalendar data in clear text; the roadmap nevertheless still lists this item as In development. Microsoft has not said where the option appears, whether it saves one event or a series, or whether private details are written into the file. Microsoft's Open Specifications, which include new Outlook, say Outlook [exports the ATTENDEE property for participants and non-participants](https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/b8c8be8f-df32-460c-9f90-580857a51c6e); the feature-specific save workflow is not documented. They also [document ATTACH export within VEVENT components](https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/242285ff-e1a2-46c4-ae02-7bb5dfcfbd17); which attachments this particular save option includes remains unconfirmed.

The roadmap record lists the item as **In development** with a target of **May CY2026**, for General Availability in Worldwide (Standard Multi-Tenant), on the **Web** platform. That target has passed and the record has not been updated since 17 April 2026. The release notes for new Outlook for Windows, for both Standard and Targeted Release, do not list the feature up to their 4 December 2026 entries. The record names the Web platform while its description names new Outlook for Windows; Microsoft's policy management page notes that most mailbox policies apply to both Outlook on the web and new Outlook for Windows.

## Why it matters

A saved .ics file is a copy of a meeting that sits on the user's device, outside the mailbox, and can be passed on like any other local file. Microsoft's Open Specifications, which include new Outlook, [document export of at most one DESCRIPTION property per VEVENT](https://learn.microsoft.com/openspecs/exchange_standards/ms-stanoical/efd19294-8045-4859-9760-f6706cb8c77c); exactly which body details this save option preserves remains unconfirmed. For most organisations this is a small extension of what users can already do, since new Outlook already lets them export a mailbox, calendars included, to a .pst file.

The roadmap describes this as something users can do, and Microsoft Learn documents no admin setting for it, so expect each user to decide whether to use it. If your organisation restricts local copies of mailbox content, plan for this as another route out and decide whether the existing .pst and attachment restrictions are enough.

## Risk assessment

**Data exposure**
- A saved .ics file holds the event details Outlook writes into it. Microsoft's Open Specifications, which include new Outlook, say Outlook exports the ATTENDEE property for participants and non-participants, document ATTACH export within VEVENT components, and document export of at most one DESCRIPTION property per VEVENT; the feature-specific save workflow is not documented, and which attachments and body details this particular save option includes remains unconfirmed.
- Users can already export a whole mailbox, calendars included, to .pst in new Outlook; the `OutlookDataFile` mailbox policy setting governs that route, not .ics saving.

**Security & identity**
- No change described: the roadmap describes users saving their own calendar events.

**Autonomy & actions**
- No change: a user saves the file by hand; nothing runs on its own.

**Change & support**
- Users who rely on .ics files to move meetings into other calendar apps may ask when the option arrives, since the May CY2026 target has passed and the item is still In development.

## Cost and licensing

Microsoft's page [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps, for example Business Standard, Business Premium, Office 365 E3 or E5, or Microsoft 365 E3 or E5. The same page says users with frontline (F) licences are required to use the web and mobile versions of Outlook.

No separate licence, meter or charge for saving events as .ics is published. The indirect cost is the time to tell users about the option and to update any guidance on keeping copies of meetings.

## Scope

- **Users:** people who use new Outlook for Windows; the roadmap record also lists the Web platform. Users with frontline licences are required to use the web and mobile versions of Outlook, according to Microsoft's licensing page.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists them.
- **Release phase:** General Availability, target May CY2026, status In development.
- **Roles:** Microsoft documents no admin role or setting for this feature.
- **Prerequisites:** not stated beyond the licence for new Outlook.

## Governance guidance

### Before rollout
- Decide whether saving single events as .ics files fits your rules on local copies of mailbox content.
- Add a line to user guidance on new Outlook saying that saved .ics files carry meeting details outside the mailbox.

### At rollout
- Watch the new Outlook for Windows release notes and Message center for feature-specific rollout and UI instructions.
- Open a saved file from a test meeting and check which details (body, attendees, attachments) it contains.

### After rollout
- Revisit the decision once Microsoft documents what the file includes and whether any mailbox policy setting governs it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can save calendar events as .ics files</strong><br><small>Tenant</small><br><small class="controls__note">The attachment and .pst settings on Outlook on the web mailbox policies are described for attachments and .pst files, not for saved events.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or Exchange Online PowerShell parameter for saving calendar events as .ics at the time of writing (December 2026). The `Set-OwaMailboxPolicy` settings that limit downloads are described in terms of attachments: `AllowedFileTypes` and `BlockedFileTypes` list the attachment file types that can or can't be saved locally, and `ConditionalAccessPolicy` set to `ReadOnly` restricts attachment downloads on non-compliant computers when a Conditional Access policy is also configured in the Microsoft Entra admin center; users can still view attachments in the browser, and the restriction does not apply to in-line images. The reference does not mention calendar events or .ics files for these settings, so whether they apply to a saved event is open. The `OutlookDataFile` setting, with the value `NoExport`, stops users exporting from a mailbox to a .pst file; it does not cover .ics files. See the [Set-OwaMailboxPolicy reference](https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps).

## Open questions

- Microsoft's Open Specifications, which include new Outlook, say Outlook exports the ATTENDEE property for participants and non-participants, document ATTACH export within VEVENT components and document export of at most one DESCRIPTION property per VEVENT. Which attachments and body details does this particular save option include, and does it write private-event details? Watch the new Outlook release notes.
- Will saving an event as .ics be governed by an Outlook on the web mailbox policy setting, such as `AllowedFileTypes`, `BlockedFileTypes` or `ConditionalAccessPolicy`? Watch the Set-OwaMailboxPolicy reference.
- Does the feature also reach Outlook on the web, as the roadmap's Web platform suggests, or only new Outlook for Windows?
- Is saving an event recorded in the unified audit log? Watch Message center and the audit activities documentation.
- What is the new target date, now that May CY2026 has passed with the item still In development?

<!-- rationale
risk: Low. A user saves a copy of an event they can already see; new Outlook already lets users export whole mailboxes, calendars included, to .pst files.
cost: Low. The feature sits inside new Outlook for Windows, which needs a plan with the desktop apps; no separate charge is published, so the only cost is communication and support time.
impact: Low. Users meet the option only when they choose to save an event; the roadmap describes no change to existing events or calendars.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: OutlookDataFile NoExport; Data exposure / applicability: Setting OutlookDataFile to NoExport stops users exporting from a mailbox to a .pst file, without an account-scope qualification. | Found: The new Outlook for Windows only enforces the OutlookDataFile mailbox policy of the primary account. | Fix: Add to the existing NoExport description: 'New Outlook for Windows enforces the OutlookDataFile mailbox policy only for the primary account.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management#disable-outlook-data-file-pst-support-in-the-new-outlook-for-windows. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management
-->
