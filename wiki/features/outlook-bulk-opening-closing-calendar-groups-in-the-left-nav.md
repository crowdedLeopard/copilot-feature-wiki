---
title: "Outlook: select or clear every calendar in a calendar group at once in the calendar navigation pane"
slug: "outlook-bulk-opening-closing-calendar-groups-in-the-left-nav"
roadmapId: 560697
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web and new Outlook for Windows users are to get one action that shows or hides all calendars in a calendar group, as in classic Outlook. No admin action is needed; tell support staff."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Part of Outlook on the web, which the Exchange Online service description lists as available in every Exchange Online plan. Microsoft has not published anything licence-specific for this option."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","exchange","user-experience","outlook-calendar","gcc","gcc-high","dod"]
sources:
  - title: "Outlook: Bulk Opening/Closing calendar groups in the left nav"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560697"
    kind: "roadmap"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
videos: []
related: ["outlook-teammates-calendars-in-left-nav-in-calendar","outlook-support-for-enhanced-calendar-sharing-architecture-in-the-new-outlook-for-windows"]
controls:
  - governs: "Organisation or policy switch for selecting or clearing all calendars in a calendar group"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026). The Outlook web app policy features list has no calendar group option."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-12"
roadmapModified: "2026-06-19T22:15:36"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned select or clear all action for calendar groups in Outlook on the web and new Outlook for Windows; no admin control documented."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 34 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the release-notes date: the new Outlook for Windows release notes run through 11 December 2026 and still do not list the feature."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 43
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f4567ebcae5e3695b2a859034e79918f"
---

## What's changing

Microsoft plans to let users select or deselect all the calendars inside a calendar group in one step, from the calendar list in the left-hand navigation pane. The roadmap item states that this works "similar to classic Outlook" and names new Outlook for Windows; the record lists Web as the platform.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The item describes a quicker way to do that for a whole group, rather than ticking each calendar in turn. It describes no change to which calendars a user can add or open.

The roadmap item is **In development**, with a target of **May CY2026** and a General Availability release phase. That target has passed and the status has not moved. The new Outlook for Windows release notes, updated through 11 December 2026, do not list the feature as of 12 December 2026. No Message center post was supplied for this item.

## Why it matters

For most tenants this is a convenience change with nothing to configure. It matters most to people who overlay many calendars, such as executive assistants, team leads and resource schedulers. For them, a missing "show all in group" action is the kind of gap they raise during a new Outlook migration, so it is worth knowing that Microsoft has it planned.

The roadmap describes the option as something users can use, and Microsoft Learn documents no organisation setting for it, so expect it to appear for users without any admin step once it ships. Nothing in the roadmap text says existing calendar groups or selections change on arrival.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes showing or hiding calendars the user already has in their list, not access to new calendars.

**Security & identity**
- No change: the item describes no new sign-in, permission or account behaviour.

**Autonomy & actions**
- No change: the action is taken by the user, on their own calendar view.

**Change & support**
- Users who select a large group at once may see a crowded calendar view and call the helpdesk; the remedy is the same action in reverse.
- The roadmap target of May CY2026 has passed while the item is still In development, so support staff should not promise a date to users migrating from classic Outlook.

## Cost and licensing

**Licence.** The Exchange Online service description lists Outlook on the web as available in every plan in its feature table, from Microsoft 365 Business Basic to Exchange Online Kiosk. The same page says each user who accesses Exchange Online must be assigned a subscription plan. For new Outlook for Windows, the page's footnote says that connecting Office 365 E1, Microsoft 365 Business Basic, Exchange Online P1 or P2 to Outlook for Windows requires the app to be licensed first with an account that has rights to Microsoft 365 desktop apps.

**Meter.** Microsoft publishes no separate licence, price or meter for this option at the time of writing (December 2026).

**Indirect cost.** A line in helpdesk notes or new Outlook migration material at most.

## Scope

- **Users:** people who use the calendar in Outlook on the web and, per the roadmap description, new Outlook for Windows.
- **Platforms:** the record lists Web; the description names new Outlook for Windows.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Release phase:** General Availability, status In development, target May CY2026.
- **Prerequisites:** the user needs at least one calendar group with calendars in it.
- **Out of scope:** the record lists no mobile or Mac platform.

## Governance guidance

### Before rollout
- Tell helpdesk and migration leads that a select or clear all action for calendar groups is planned for Outlook on the web and new Outlook for Windows.
- Note the item in any new Outlook gap list kept for users who rely on classic Outlook calendar groups.
- Watch the new Outlook for Windows release notes and Message center for the release, since the May CY2026 target has passed.

### At rollout
- Confirm in a test mailbox with a calendar group that the action appears and shows or hides every calendar in the group.
- Share a one-line how-to with assistants and schedulers once the action is visible.

### After rollout
- Remove the item from the new Outlook gap list once users confirm it covers their classic Outlook habit.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation or policy switch for selecting or clearing all calendars in a calendar group</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026). The Outlook web app policy features list has no calendar group option.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no organisation or per-policy setting for this option at the time of writing (December 2026). The Outlook web app policy feature list in the Exchange admin center has a **Calendar** setting that decides whether users can use the calendar at all in Outlook on the web and new Outlook for Windows; it is not a control over calendar groups, and turning it off removes the whole calendar.

## Open questions

- When will the item move from In development, now that the May CY2026 target has passed? Watch the roadmap item and the new Outlook for Windows release notes.
- Will the action also show or hide calendars shared by other people, and Microsoft 365 group calendars, when they sit in the same group? Watch the Outlook support article when the feature ships.
- Will Microsoft add an Outlook web app policy setting for it, or is it user-only? Watch Message center.
- Will Outlook for Mac or Outlook mobile get the same action? The record lists only Web.

<!-- rationale
risk: Low. The roadmap item describes a display option for calendars already in a user's calendar list; it describes no change to calendar sharing, permissions or data.
cost: None. The option sits inside Outlook on the web, which the Exchange Online service description lists for every Exchange Online plan, and Microsoft publishes no separate licence or meter for it.
impact: Low. Only users who keep several calendars in a calendar group and choose to use the new select or clear action will notice it.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: paragraph after table / applicability: The policy-creation article's Calendar setting controls access to the whole calendar in Outlook on the web and new Outlook for Windows. | Found: Calendar: If set to Enabled, users can use the Calendar in Outlook on the web and the new Outlook for Windows. | Fix: Replace the final sentence of Governance controls with: 'The policy-creation article lists a Calendar setting for calendar access in Outlook on the web and new Outlook for Windows, but the Set-OwaMailboxPolicy reference says CalendarEnabled is functional only in on-premises Exchange. Neither documents a separate calendar-group selection switch.' Cite the already-listed Set-OwaMailboxPolicy reference at https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps#-calendarenabled. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy
- [supported, minor] Governance controls: paragraph after table / behaviour: Disabling the general Calendar setting removes calendar access rather than just bulk calendar-group selection. | Found: This example disables access to the calendar for the mailbox policy named Corporate for the tenant Contoso in the organization EMEA. ... This parameter is functional only in on-premises Exchange. | Fix: Remove 'and turning it off removes the whole calendar' when applying the replacement sentence for the general Calendar policy: the reference qualifies CalendarEnabled as functional only in on-premises Exchange. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps
- [supported, minor] Why it matters / behaviour: Outlook users can overlay multiple calendars. | Found: Customers can select and overlay calendars, and see their events in the same view. | Fix: Add https://learn.microsoft.com/graph/outlook-calendar-concept-overview to sources with title 'Outlook calendar API overview' and kind 'learn' to support the existing calendar-overlay background. | Source: https://learn.microsoft.com/graph/outlook-calendar-concept-overview
-->
