---
title: "Outlook: type directly into the calendar grid to create appointments in new Outlook for Windows and Outlook on the web"
slug: "outlook-replace-quick-compose-pop-up-with-inline-appointment-creation-in-new-outlook-for-w"
roadmapId: 406948
topic: "modern-work"
products: ["Outlook"]
summary: "A single click on an empty calendar slot in new Outlook and Outlook on the web lets users type an appointment in place instead of opening the quick compose pop-up. No admin switch is documented; tell users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of new Outlook for Windows, which needs a plan that includes the desktop Microsoft 365 apps, and Outlook on the web, which Business Basic covers. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","new-outlook","outlook-calendar","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 406948"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=406948"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-MailboxCalendarConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-new-scheduling-and-event-creation-experience","outlook-grid-keyboard-navigation-in-calendar-month-view-via-arrow-keys-in-new-outlook-for","outlook-multiselect-in-the-new-outlook-and-teams-calendars"]
controls:
  - governs: "Whether single-click opens the quick compose pop-up or inline appointment creation"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this in Outlook on the web mailbox policies or mailbox calendar configuration at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-11"
    note: "New briefing: single-click inline appointment creation replaces the quick compose pop-up; listed in Targeted Release notes for September 26, 2025, with no admin control documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 30 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 36
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fed5a90b60d6ea01883dfbf524aa510d"
---

## What's changing

In new Outlook for Windows and Outlook on the web, a single click on an empty time slot in the calendar no longer opens the quick compose pop-up. Instead, the user types the appointment directly into the time slot on the calendar grid, which the roadmap item compares to how classic Outlook for Windows behaves. Double-clicking is unchanged: the roadmap item states that the full compose form still opens as it does today.

Microsoft Learn describes this change only as a one-line release note, so what follows about its behaviour is the roadmap's description. The release notes for Outlook for Windows (new) Targeted Release list "Calendar: Replace quick compose pop-up with inline appointment creation" under September 26, 2025 (version 20250918044.05). The roadmap item and the release note both describe a replacement of the pop-up rather than an option, so this briefing treats the change as reaching users without an administrator doing anything.

The roadmap record gives the status as Launched, the release phases as General Availability and Targeted Release, and a target of October CY2025, for the Worldwide (Standard Multi-Tenant) cloud on desktop and web. Its description, however, opens with "Following further review, this feature continues in development". The record does not say which of the two describes the current state for Standard Release users, and the Release notes for Outlook for Windows (new) carry no entry for this change at the time of writing (December 2026).

## Why it matters

This is a change to muscle memory, not to data or security. Users who single-click a slot to reach the quick compose pop-up will instead find an editable slot on the grid. Expect a short burst of questions from people who relied on the pop-up, and from staff moving from classic Outlook who will find the behaviour they already know.

If nobody acts, the new behaviour applies to users of new Outlook for Windows and Outlook on the web as it reaches their mailbox; Microsoft documents no admin setting that keeps the pop-up. The useful action is a one-line message to users: single-click and type for a quick appointment, double-click for the full form.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes creating an appointment in the user's own calendar grid and no new place where calendar data is read or sent.

**Security & identity**
- No change: nothing in the roadmap item or the release note touches sign-in, permissions or sharing.

**Autonomy & actions**
- No change: appointments are still created by the user typing into a slot; nothing is created on the user's behalf.

**Change & support**
- The single-click route to the quick compose pop-up goes away, and Microsoft Learn documents no admin setting to keep it (see the controls table). Users who relied on the pop-up can double-click instead, which the roadmap item says still opens the full compose form; tell them so before they call the help desk.
- The roadmap description says the feature "continues in development" while the record's status is Launched, so the behaviour may differ between users or change again. Confirm what your own Targeted Release and Standard Release users see before you write guidance.

## Cost and licensing

No licence or meter specific to this change is published. It is part of the Outlook calendar, so it comes with whatever entitles a user to new Outlook for Windows or Outlook on the web. Microsoft's page Understand licensing in new Outlook for Windows says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan provides access to the web and mobile versions of Outlook. The same page says users with Microsoft 365 for frontline workers licences are required to use the web and mobile versions.

The indirect cost is communication: a short note to users and help-desk staff about single-click versus double-click.

## Scope

- **Who:** users of new Outlook for Windows and Outlook on the web, in their calendar. The roadmap record lists the platforms as Desktop and Web.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** the record's release phases are General Availability and Targeted Release. The Targeted Release notes list the change on September 26, 2025; the Standard Release notes do not list it at the time of writing (December 2026).
- **Unchanged:** double-click on a slot still opens the full compose form, according to the roadmap item.
- **Out of scope:** classic Outlook for Windows, which the roadmap item says already works this way.

## Governance guidance

### Before rollout
- Check, with a pilot user in the Targeted Release ring and one in Standard Release, whether single-clicking an empty calendar slot in new Outlook and Outlook on the web opens an editable slot or the quick compose pop-up.
- Draft a one-line user tip: single-click and type for a quick appointment, double-click for the full compose form.
- Brief help-desk staff that Microsoft documents no admin setting that restores the pop-up.

### At rollout
- Send the user tip to staff who use new Outlook for Windows or Outlook on the web, and to anyone moving from classic Outlook.
- Record calls about the calendar pop-up disappearing under one help-desk category so they can be counted.

### After rollout
- Watch the Release notes for Outlook for Windows (new) for a Standard Release entry or a later change to this behaviour.
- Review the help-desk category after a few weeks and retire the guidance once calls stop.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether single-click opens the quick compose pop-up or inline appointment creation</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this in Outlook on the web mailbox policies or mailbox calendar configuration at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for this change at the time of writing (December 2026). Outlook on the web mailbox policies and calendar configuration settings, which apply to both Outlook on the web and new Outlook for Windows, include no setting for what a single click on the calendar grid does. Whether users have any personal option to keep the pop-up is not documented on Microsoft Learn.

## Open questions

- Has inline appointment creation reached Standard Release users, given that the roadmap description says the feature "continues in development" while its status is Launched? Watch the Release notes for Outlook for Windows (new) and the roadmap item.
- Is there a user setting in new Outlook or Outlook on the web to bring back the quick compose pop-up on single click? Watch Microsoft Learn and Message center.
- Does an appointment typed into the grid pick up the user's calendar defaults, such as adding an online meeting by default? Watch the Learn pages for new Outlook calendar settings.
- Which calendar views (day, work week, week, month) support typing into a slot? Watch the release notes.

<!-- rationale
risk: Low. It changes how an appointment is started in the user's own calendar; the roadmap item describes no new data access, sharing or automation.
cost: Low. The change sits inside new Outlook and Outlook on the web under the licences those apps already need; the only cost the sources show is communicating the new click behaviour.
impact: High. It changes the default single-click behaviour of the calendar for everyone who uses new Outlook for Windows or Outlook on the web.
-->
