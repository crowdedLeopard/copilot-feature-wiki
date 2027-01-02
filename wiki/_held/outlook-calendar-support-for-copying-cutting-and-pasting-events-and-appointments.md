---
title: "Outlook: copy, cut and paste calendar events with keyboard shortcuts in new Outlook"
slug: "outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments"
roadmapId: 483489
topic: "modern-work"
products: ["Outlook"]
summary: "Users of the new Outlook can copy, cut and paste meetings and appointments in their calendar with Ctrl+C, Ctrl+X and Ctrl+V. It has launched. Administrators have nothing to configure, but help desks should know about it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft Learn says any version of Outlook with a work or school mailbox needs the correct Microsoft 365 or Office 365 licence. Microsoft publishes no separate licence for this feature."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","user-experience","exchange"]
sources:
  - title: "Microsoft 365 Roadmap item 483489"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483489"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/troubleshoot/outlook/installation/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
videos: []
related: ["outlook-duplicate-events-in-outlook-mobile-apps","outlook-new-scheduling-and-event-creation-experience"]
controls:
  - governs: "Per-feature switch for copying, cutting and pasting calendar items"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for this shortcut behaviour is documented in the mailbox policy for Outlook on the web and new Outlook at the time of writing (December 2026)."
  - governs: "Whether the calendar is available in Outlook on the web and new Outlook for mailboxes under a policy"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Time management > Calendar"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api: null
    note: "Covers the whole calendar, not only the shortcuts. The CalendarEnabled PowerShell reference says that parameter is functional only in on-premises Exchange. Changes might take up to 60 minutes to take effect."
confidence: "low"
created: "2026-12-04"
updated: "2027-01-02"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-04"
    note: "New briefing: keyboard copy, cut and paste for calendar events in new Outlook, launched; no per-feature admin switch documented."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 35 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: removed the CalendarEnabled PowerShell call, which its reference says is functional only in on-premises Exchange, and removed unsupported statements about data access and the only admin lever."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 36 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2027-01-02"
    note: "Corrected: replaced the statement that Microsoft Learn does not describe this feature; the Outlook Targeted Release notes describe copying, cutting and pasting calendar events to different times."
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 38
  unconfirmed: 3
  contradicted: 0
  attempts: 2
  hash: "77ed96994a7269304dbe9b3e4d3ab318"
---

## What's changing

Users can copy, cut and paste meetings and appointments in their calendar in the new Outlook with the Ctrl+C, Ctrl+X and Ctrl+V keyboard shortcuts. Microsoft Learn's [Outlook Targeted Release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted) describe copying, cutting and pasting calendar events to different times.

The roadmap item says that customers "can now" use the shortcuts on calendar items. It does not say what happens to attendees, meeting invitations or recurring series when a meeting is cut and pasted to a new slot. It also does not say whether paste works across calendars, such as a shared or delegated calendar.

The roadmap item's status is Launched, with a target date of October CY2025 and a release phase of General Availability. It lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform. The description is tagged for new Outlook for Windows.

## Why it matters

This is a convenience feature for users who move from classic Outlook or other calendar apps and expect the clipboard shortcuts to work on events. It only acts when a user selects an event and presses a shortcut, so nobody needs to do anything for it to be available.

The practical concern is support. A cut meeting that a user meant to copy, or a pasted copy of a meeting that attendees did not expect, will show up as a help desk call. Microsoft has not described how a cut or pasted meeting treats attendees, so a help desk can't yet give a definitive answer.

## Risk assessment

**Data exposure**
- The feature copies items that the user can already see in their own calendar. No source describes paste into another person's or a shared calendar.

**Security & identity**
- No change. The roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No autonomous action. Each copy, cut or paste is a keystroke by the user.

**Change & support**
- Microsoft has not documented whether cutting and pasting a meeting sends updates to attendees. Expect a few support calls about duplicated or moved meetings.

## Cost and licensing

Microsoft's page [Enable or disable user access to Outlook for Windows in Exchange Online](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook) states that to use any version of Outlook with a work or school mailbox, you need the correct Microsoft 365 or Office 365 licence. This feature is part of the Outlook calendar, so it comes under that licence. Microsoft publishes no separate licence, meter or charge for it. The only indirect cost is briefing help desk staff.

## Scope

- **Users:** people who use the new Outlook calendar, per the roadmap description. The roadmap record lists the platform as Web.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it. No other cloud is listed on the roadmap item.
- **Release:** General Availability, status Launched, target October CY2025.
- **Admin roles:** none to switch the feature on. The mailbox policy that governs the calendar as a whole needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Tell help desk staff that users of the new Outlook can cut, copy and paste calendar items with Ctrl+X, Ctrl+C and Ctrl+V.
- Test cutting and pasting a meeting with attendees in a test mailbox to see whether updates are sent, and record the result for the help desk.

### At rollout
- Add the shortcuts to any new Outlook adoption or migration guidance for users moving from classic Outlook.

### After rollout
- Watch help desk tickets for duplicated or missing meetings that users trace back to the shortcuts.
- Check the roadmap item and the Outlook Learn pages for documentation of how cut and paste treats attendees and recurring meetings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-feature switch for copying, cutting and pasting calendar items</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for this shortcut behaviour is documented in the mailbox policy for Outlook on the web and new Outlook at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the calendar is available in Outlook on the web and new Outlook for mailboxes under a policy</strong><br><small>Group</small><br><small class="controls__note">Covers the whole calendar, not only the shortcuts. The CalendarEnabled PowerShell reference says that parameter is functional only in on-premises Exchange. Changes might take up to 60 minutes to take effect.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Time management › Calendar <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches copy, cut or paste of calendar items on or off by itself at the time of writing (December 2026). The Exchange Online policy article demonstrates CalendarEnabled, but its [PowerShell reference](https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy) says the parameter is functional only in on-premises Exchange; its Exchange Online effect is not established. Microsoft's page notes that all mailbox policies set for Outlook on the web also affect new Outlook for Windows. Changes to these policies might take up to 60 minutes to take effect. The permissions needed are listed in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Open questions

- When a user cuts a meeting they organised and pastes it into another slot, are attendees sent an update or a new invitation? Watch the Outlook calendar support pages and Message center.
- Does a pasted copy of a meeting keep its attendees, attachments and online meeting link, or does it paste as a plain appointment?
- How does cut and paste treat a single occurrence of a recurring series?
- Can users paste events into a shared or delegated calendar, and does the delegate's permission level govern it?

<!-- rationale
risk: Low. The roadmap describes user-triggered keyboard shortcuts for calendar items.
cost: Low. It comes with Outlook under the Microsoft 365 or Office 365 licence a work mailbox already needs. The only cost is help desk awareness.
impact: Low. Only users who select an event and press the shortcuts notice it. No source says the calendar's default behaviour changes.
-->

<!-- verifier-findings (2027-01-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: The feature only acts when a user selects an event and presses a shortcut. | Found: Searched: new Outlook calendar copy cut paste keyboard shortcuts administrator disable mailbox policy; new Outlook calendar copy paste attendees. Read the roadmap and Targeted Release notes; neither states this exclusive selection requirement. | Fix: Replace 'It only acts when a user selects an event and presses a shortcut' with 'The roadmap describes user-triggered keyboard shortcuts'.
- [unsupported, blocker] rationale: cost / cost: The only cost is help desk awareness. | Found: Searched: new Outlook calendar copy cut paste feature license pricing meter charge. Read the Targeted Release notes, Outlook access licensing prerequisite and linked licensing blog. They do not state that there is no other cost; no published separate charge is not a no-charge assurance. | Fix: Replace the cost rationale with 'Low. Plan for help desk awareness; Microsoft publishes no separate licence, meter or charge for these shortcuts, and Outlook's existing licensing requirements still apply.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Only users who select an event and press the shortcuts notice this change. | Found: Searched: new Outlook calendar copy paste attendees; new Outlook copy cut paste calendar meetings attendees invitations recurring shared delegated calendar. Read roadmap and Targeted Release notes; neither says effects are noticeable only to the person using the shortcuts. | Fix: Replace 'Only users who select an event and press the shortcuts notice it' with 'The change adds a keyboard operation for calendar users'.
-->
