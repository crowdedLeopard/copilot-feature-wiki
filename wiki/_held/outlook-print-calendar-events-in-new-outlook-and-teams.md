---
title: "Outlook and Teams: print calendar events with a choice of full or shortened attendee list"
slug: "outlook-print-calendar-events-in-new-outlook-and-teams"
roadmapId: 551199
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and the Teams calendar get basic print options for calendar events, including a checkbox to print all attendees or a list of up to 10. No admin action is needed."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "The options sit inside the Outlook calendar. The Exchange Online service description lists Outlook on the web as available in each plan in its feature table, with footnoted caveats. Nothing specific to printing is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","teams","exchange"]
sources:
  - title: "Outlook: Print calendar events in new Outlook and Teams"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551199"
    kind: "roadmap"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Overview of the new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/overview-new-outlook-windows"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
videos: []
related: ["outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-insert-signature-into-calendar-events","outlook-new-scheduling-and-event-creation-experience","outlook-grid-keyboard-navigation-in-calendar-month-view-via-arrow-keys-in-new-outlook-for"]
controls:
  - governs: "Whether users can print calendar events, or what a printed event may include"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented in the Exchange admin center Outlook web app policies, Set-OwaMailboxPolicy or the Teams settings and policies reference at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-26T22:50:58"
changes:
  - date: "2026-12-08"
    note: "New briefing: print options for calendar events in new Outlook and Teams, with no admin control documented."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 35 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the autonomy bullet to the roadmap's wording and reworded the last open question: the record lists the platform as Web, not Outlook on the web."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 44 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-08"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 39
  unconfirmed: 4
  contradicted: 1
  attempts: 2
  hash: "fd01a30052ffc417ae7c6eee147f477b"
---

## What's changing

Users get basic options for printing calendar events in new Outlook for Windows and in the Teams calendar. The roadmap item names one option in particular: a checkbox that chooses whether the printout shows all attendees or a shortened list of up to 10 attendees.

Microsoft Learn does not describe this feature at the time of writing (December 2026), and the new Outlook for Windows release notes do not mention it, so what follows about its behaviour is the roadmap's description. The roadmap does not say what else the print options include, or which of the two attendee choices is selected when the print dialog opens.

The roadmap item is **Rolling out**, released as General Availability, with a target of March CY2026, for the Worldwide (Standard Multi-Tenant) cloud. The record lists the platform as Web, while its description names new Outlook for Windows and the Teams calendar.

## Why it matters

This is a convenience for users who print meeting details, for example for a room door, an agenda pack or a briefing folder. The roadmap describes the options as something users will have and mentions no admin step; each user chooses whether to print and which attendee list to include. Expect the options to appear without notice to administrators.

The one governance angle is the attendee list. A user printing a large meeting can now choose to put every attendee on paper or cut it to 10. Microsoft Learn documents no admin setting that limits what a printed calendar event contains, so if printed attendee lists matter to your organisation, that is a matter for user guidance rather than configuration.

## Risk assessment

**Data exposure**
- A printout carries the event details and, if the user chooses, the full attendee list off screen and onto paper. The roadmap describes a print option, not access to calendar data the user does not already see. Microsoft Learn documents no setting that restricts calendar printing at the time of writing (December 2026).

**Security & identity**
- No change: the roadmap describes a print option, not a new sign-in, permission or connection.

**Autonomy & actions**
- The roadmap describes users choosing the attendee list through a checkbox.

**Change & support**
- Expect questions about why a printed attendee list stops at 10 names; the roadmap places that choice in a checkbox in the print options.

## Cost and licensing

**Licence.** The print options are part of the Outlook calendar. The Exchange Online service description lists Outlook on the web as available in Microsoft 365 Business Basic and Business Standard, Microsoft 365 Business Premium, Office 365 E1, Microsoft 365 E3/E5 and Office 365 E3/E5, Microsoft 365 F3 and Office 365 F3, Exchange Online Plan 1 and Plan 2, and Exchange Online Kiosk, with caveats given in its footnotes. Microsoft publishes no licence, add-on or charge specific to the print options.

**Meter.** No meter is documented for this feature.

**Indirect costs.** Time to brief the helpdesk, and paper and printing for users who use it.

## Scope

- **Users:** users of new Outlook for Windows and the Teams calendar, as the roadmap description names them.
- **Platforms:** the record lists Web; the description names new Outlook for Windows and the Teams calendar.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, as the record lists it. No US Government cloud is listed on the roadmap item.
- **Rollout:** Microsoft's overview of new Outlook for Windows says new functionality is flighted to different release rings, as for Microsoft 365 for the web, and that users enrolled in Targeted release can get features early.
- **Roles:** none; Microsoft Learn documents no admin setting for this feature.

## Governance guidance

### Before rollout
- Tell the helpdesk that new Outlook for Windows and the Teams calendar offer print options for events, including the all-attendees or up-to-10 checkbox.
- Decide whether your guidance on printed material should mention calendar printouts that list attendees, and add one line to it if so.

### At rollout
- Check in new Outlook for Windows and the Teams calendar, with a test meeting of more than 10 attendees, which attendee choice the print option starts on.

### After rollout
- Recheck the Set-OwaMailboxPolicy reference and the Teams settings and policies reference for a printing setting if your organisation decides printed attendee lists should be restricted.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can print calendar events, or what a printed event may include</strong><br><small>Tenant</small><br><small class="controls__note">Not documented in the Exchange admin center Outlook web app policies, Set-OwaMailboxPolicy or the Teams settings and policies reference at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for calendar event printing at the time of writing (December 2026). Outlook on the web mailbox policies, which also apply to new Outlook for Windows, list no printing feature in the Exchange admin center, and the only print parameter of Set-OwaMailboxPolicy, PrintWithoutDownloadEnabled, governs printing of attachments without downloading them in Outlook on the web, not calendar events. The Teams settings and policies reference lists no printing setting either.

## Open questions

- Which attendee option, all attendees or the shortened list of up to 10, is selected when a user opens the print options? Watch the Outlook support articles and Message center.
- Does the printout show attendees' names only, or their email addresses as well? Check in your own tenant once the option reaches you.
- Will Microsoft add an Outlook on the web mailbox policy setting or a Teams policy that limits calendar printing? Watch the Set-OwaMailboxPolicy reference.
- Does the same print option reach Outlook on the web? The record lists the platform as Web but names new Outlook for Windows and the Teams calendar in its description. Watch the roadmap item.

<!-- rationale
risk: Low. The roadmap describes a print option, not new access to calendar data; what changes is what a printout can contain, and Microsoft Learn documents no admin setting for it.
cost: Low. Microsoft publishes no charge or licence specific to the print options; the cost is the time to tell the helpdesk and users that the options exist.
impact: Low. Only users who print calendar events notice the new options; nothing changes for anyone who does not print.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0]; Why it matters; Risk assessment: Data exposure; Governance controls; rationale: risk / absence: Microsoft Learn documents no admin control restricting calendar-event printing or what a printed event may contain. | Found: Use the following options to control who can access email, meeting invites (if enabled), or documents to which this label is applied. ... You don't mind who views the content, but you want to restrict how it's used. For example, you don't want the content to be edited, copied, or printed. | Fix: Narrow controls[0].governs to 'Feature-specific switch for the new calendar-event print options and attendee-list checkbox'. Replace broad no-control statements in Why it matters, Risk assessment, Governance controls and the risk rationale with 'At the time of writing (December 2026), no feature-specific switch for these print options was found in the Exchange admin center mailbox-policy documentation, Set-OwaMailboxPolicy or the Teams settings and policies reference.' Remove 'that is a matter for user guidance rather than configuration'. Do not imply that this finding excludes existing content protection: Microsoft documents sensitivity-label encryption for meeting invites at https://learn.microsoft.com/purview/sensitivity-labels-meetings and the Print usage right at https://learn.microsoft.com/purview/rights-management-usage-rights. No new control row is required. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The feature does not give access to calendar data that the user cannot already see. | Found: Searched: new Outlook print permission calendar; print calendar events sign-in. Read roadmap, Outlook overview and policy management, and calendar-permission search excerpts; none states this feature's access boundary. | Fix: Replace 'The roadmap describes a print option, not access to calendar data the user does not already see' with 'The roadmap describes calendar-event print options but does not state their data-access boundaries'. Remove 'not new access to calendar data' from the risk rationale.
- [unsupported, major] Risk assessment: Security & identity / behaviour: There is no change to sign-in for this feature. | Found: Searched: print calendar events sign-in; new Outlook print permission calendar. Read roadmap and Outlook overview; no passage establishes unchanged sign-in behaviour for this feature. | Fix: Replace the Security & identity bullet with 'The roadmap describes calendar-event print options and does not specify any sign-in, permission or connection changes.'
- [unsupported, major] Risk assessment: Security & identity / behaviour: There is no new permission associated with this feature. | Found: Searched: new Outlook print permission calendar; print calendar events sign-in. Read roadmap, Outlook policy management and calendar-permission search excerpts; none states this feature's permission requirements. | Fix: Replace the Security & identity bullet with 'The roadmap describes calendar-event print options and does not specify any sign-in, permission or connection changes.'
- [unsupported, major] Risk assessment: Security & identity / behaviour: There is no new connection associated with this feature. | Found: Searched: print calendar events sign-in; new Outlook print permission calendar. Read roadmap and Outlook architecture overview; neither describes connections used by these print options. | Fix: Replace the Security & identity bullet with 'The roadmap describes calendar-event print options and does not specify any sign-in, permission or connection changes.'
-->
