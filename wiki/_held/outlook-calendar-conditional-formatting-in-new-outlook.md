---
title: "Outlook: colour-code calendar events with conditional formatting rules in new Outlook"
slug: "outlook-calendar-conditional-formatting-in-new-outlook"
roadmapId: 529849
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook users will be able to colour-code calendar events with basic conditional formatting rules based on sender, location, attendees and more. Rules are set by each user, and Microsoft documents no admin control for them."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Using new Outlook for Windows with a work account needs a plan that includes the desktop versions of the Microsoft 365 apps; Business Basic gives web and mobile Outlook. Microsoft has published no licence or price specific to calendar conditional formatting."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","user-experience","personalisation"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Calendar Conditional Formatting in New Outlook"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529849"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-MailboxCalendarConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "In the new outlook, how can I create conditional formatting so the background color of appointments are different colors, depending on different words?"
    url: "https://learn.microsoft.com/answers/a/12223327"
    kind: "learn"
videos: []
related: ["outlook-instantly-find-rules-quick-steps-and-more-by-name"]
controls:
  - governs: "Tenant or mailbox-policy switch for calendar conditional formatting"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-26"
roadmapModified: "2026-05-20T23:15:13"
changes:
  - date: "2026-12-09"
    note: "New briefing: calendar conditional formatting in new Outlook, with the passed July CY2026 target and no documented admin control."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 36 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: default state is now Not stated, removed claims that rules are personal and colour differently per viewer, and noted that the mailbox-policy Calendar feature and CalendarEnabled pages disagree for Exchange Online."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-26"
    note: "Corrected: replaced the statement that Microsoft Learn does not describe the feature with a Learn Q&A answer on calendar font-colour conditional formatting, keeping the planned behaviour attributed to the roadmap."
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-26"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 43
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "78f10610dc163317d6be5f27ab2fc3dd"
---

## What's changing

Microsoft plans to let users of new Outlook apply basic conditional formatting rules to their calendar, so that events and appointments are colour-coded according to details such as sender, location and attendees. The roadmap record still lists this item as In development. A Microsoft External Staff moderator's [Learn Q&A answer](https://learn.microsoft.com/answers/a/12223327) dated 5 September 2025 describes calendar font-colour conditional formatting as supported, but says keyword-based appointment background colouring is not supported; that answer does not establish this roadmap item's rollout.

The roadmap item describes rules that users apply themselves. It does not say which conditions beyond sender, location and attendees are offered, which formatting choices there are, or how rules treat shared and delegate calendars. The release notes for Outlook for Windows (new) record, under April 17, 2026, that "Conditional formatting now includes additional conditions and formatting options in Settings"; that entry does not mention the calendar, and the release notes up to December 4, 2026 list no calendar conditional formatting entry.

The roadmap record lists the item as In development for General Availability, with a target of July CY2026, in the Worldwide (Standard Multi-Tenant) cloud, on the Web platform. That target date has passed and the record still shows In development; it was last modified on 20 May 2026.

## Why it matters

For administrators this is a support and expectations change rather than a governance one. Microsoft has not stated what happens on arrival; no source says existing behaviour changes.

Microsoft Learn documents no setting that turns the feature off or limits it at the time of writing (December 2026), so the practical lever is communication: help-desk notes and adoption material, ready for when the feature appears in the release notes.

## Risk assessment

**Data exposure**
- No new data access is described: the roadmap describes colour-coding events by details such as sender, location and attendees, which are already on the user's calendar.

**Security & identity**
- No change described: the roadmap item mentions no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- The roadmap describes formatting rules that change how events look; it describes no rule actions such as moving, deleting or replying to items.

**Change & support**
- No admin control is documented to stage or withhold the feature, so plan help-desk notes instead.

## Cost and licensing

**Licence.** Microsoft's page "Understand licensing in new Outlook for Windows" says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organizational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. The same page says the Business Basic plan provides the web and mobile versions of Outlook. Calendar conditional formatting is an option inside new Outlook, so it comes under the licence the user already needs for that client.

**Meter.** Microsoft has published no licence, price or meter specific to calendar conditional formatting at the time of writing (December 2026).

**Indirect costs.** Help-desk time for questions about calendar colours, and updates to user guidance.

## Scope

- **Users:** users of new Outlook, per the roadmap title. The record lists the Web platform.
- **Licences:** a plan that includes the desktop Microsoft 365 apps for new Outlook for Windows. Microsoft's licensing page says users with a Microsoft 365 for frontline workers licence are required to use the web and mobile versions of Outlook.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability, target July CY2026, status In development.
- **Roles:** Microsoft Learn documents no admin role or setting for this feature at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Confirm during the pilot whether calendar formatting rules affect only the creator's view before briefing help-desk staff about colour differences.
- Watch the release notes for Outlook for Windows (new) for a calendar conditional formatting entry, since the July CY2026 target has passed.

### At rollout
- Test with a pilot user in new Outlook and in Outlook on the web to see where the calendar rules are created and which conditions they offer.
- Add a short how-to to user adoption material once Microsoft publishes a support article for the feature.

### After rollout
- Check help-desk tickets about unexpected calendar colours, and point users to their own formatting rules first.
- Recheck the Set-OwaMailboxPolicy reference for a parameter covering conditional formatting if the organisation needs to restrict the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or mailbox-policy switch for calendar conditional formatting</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no administrator control for calendar conditional formatting at the time of writing (December 2026). The mailbox-policy creation article lists a Calendar feature, but the Set-OwaMailboxPolicy reference says CalendarEnabled is functional only in on-premises Exchange; the pages disagree about its Exchange Online applicability. The mailbox-policy creation article lists no feature for conditional formatting. The Set-OwaMailboxPolicy and Set-MailboxCalendarConfiguration references list no parameter for it.

## Open questions

- Will calendar conditional formatting reach both new Outlook for Windows and Outlook on the web, given that the record lists only the Web platform? Watch the roadmap item and the Outlook release notes.
- What is the new target date, now that July CY2026 has passed and the record still shows In development? Watch the roadmap item and Message center.
- Do rules apply to shared, delegate and other people's calendars a user has open, and are they visible only to the user who made them? Watch for a Microsoft Support article on the feature.
- Will Microsoft add a mailbox policy feature or Set-OwaMailboxPolicy parameter to turn calendar conditional formatting off? Watch the Set-OwaMailboxPolicy reference.

<!-- rationale
risk: Low. The roadmap describes colour-coding rules that each user applies to events already on their own calendar; it describes no new data access, sharing or actions.
cost: Low. The feature sits inside new Outlook, which Microsoft's licensing page ties to a plan with the Microsoft 365 desktop apps; no licence or meter specific to this feature is published, so the known cost is help-desk and communication time.
impact: Low. The roadmap describes a user-applied formatting capability, but does not state its arrival default.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; Scope: Licences; rationale: cost / licensing: Using new Outlook for Windows with a work account requires that account to have a plan including the desktop Microsoft 365 apps, without a secondary-account qualification. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: Qualify the desktop licensing statement in licensing.notes, Cost and licensing, Scope and the cost rationale as a single-account requirement. Add to the licensing paragraph: 'In multiple-account scenarios, once an account with a qualifying desktop licence is added, secondary accounts can use plans without desktop apps, such as Business Basic or E1.' Retain the included model and cite https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
