---
title: "Outlook: arrow-key navigation of the calendar grid in Month view in new Outlook for Windows and Outlook on the web"
slug: "outlook-grid-keyboard-navigation-in-calendar-month-view-via-arrow-keys-in-new-outlook-for"
roadmapId: 486838
topic: "modern-work"
products: ["Outlook"]
summary: "Keyboard users can move around the calendar grid in Month view with the arrow keys. The roadmap lists it as launched. Microsoft documents no admin setting and no feature-specific charge, so the only task is to tell keyboard users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Outlook. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives web and mobile Outlook. Microsoft publishes no licence or charge specific to this feature."
audiences: ["end-user","change-adoption","service-owner"]
tags: ["outlook","new-outlook","accessibility"]
sources:
  - title: "Microsoft 365 Roadmap 486838"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=486838"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Keyboard shortcuts for Outlook"
    url: "https://support.microsoft.com/office/keyboard-shortcuts-for-outlook-3cdeb221-7ae5-4c1d-8c1d-9e63216c1efd"
    kind: "docs"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Admin switch to turn arrow-key navigation in the calendar Month view on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). The CalendarEnabled parameter is functional only in on-premises Exchange and enables or disables the whole Outlook Web App calendar; it is not a switch for this keyboard behaviour."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-04"
    note: "New briefing: arrow-key navigation in the calendar Month view, launched according to the roadmap, with no admin control documented."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 31 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Microsoft's January 9, 2026 release notes document Month view arrow-key navigation and automatic rollout, so the default is now on; narrowed the help desk and CalendarEnabled statements."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 35 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 42
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9b8d4c8826a73896c681355b6f945a02"
---

## What's changing

Outlook's calendar gets arrow-key movement in Month view. The roadmap item states: "When focused on the calendar grid, you will be able to navigate the time slots on the calendar via left/right/up/down arrow keys in month view."

Microsoft's January 9, 2026 release notes for new Outlook for Windows document arrow-key navigation around the calendar Month view surface. Microsoft's "Keyboard shortcuts for Outlook" page does not yet list arrow-key movement inside the Month view grid for new Outlook or Outlook on the web (December 2026). For moving around the calendar it lists Tab to move to the next event or area in the current view, and Alt+PageUp and Alt+PageDown to change month in Month view. Microsoft's January 9, 2026 release notes for new Outlook for Windows list Month view arrow-key navigation and state that features in these notes roll out to all versions automatically.

The roadmap item is marked Launched, General Availability, with a target of September CY2025, for Worldwide (Standard Multi-Tenant). The title names new Outlook for Windows and Outlook on the web, but the record's platform list shows only Web. No Message center post was supplied for this item.

## Why it matters

This matters most to people who use the keyboard instead of a mouse, including many users of assistive technology. Moving between time slots with the arrow keys, as the roadmap describes, makes Month view easier to use without a pointer. The roadmap describes no change to data, identity or spend.

Microsoft's January 9, 2026 release notes for new Outlook for Windows list Month view arrow-key navigation and state that features in these notes roll out to all versions automatically. The record shows the feature as launched, so confirm with a pilot account whether it is already available before announcing it. The practical work falls to whoever owns accessibility guidance and help desk scripts: the published shortcut list does not yet mention the arrow keys in Month view, so internal guidance copied from it will be incomplete.

## Risk assessment

**Data exposure**
- No change: the roadmap describes moving keyboard focus within the calendar grid the user is already viewing.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the roadmap describes navigation between time slots, and nothing that the feature creates, sends or changes on its own.

**Change & support**
- Microsoft documents no admin setting to switch the behaviour off (see the controls table).
- The record lists only Web as the platform, but its title names new Outlook for Windows too. Check both clients before telling Windows users that the arrow keys work.

## Cost and licensing

**Licence.** The feature is part of Outlook. Microsoft's "Understand licensing in new Outlook for Windows" page says that to use new Outlook for Windows with a Microsoft 365 work email address you need a plan that includes the desktop versions of the Microsoft 365 apps. The same page says the Business Basic plan gives access through the web and mobile versions of Outlook, and that users with Frontline licences must use the web and mobile versions.

**Meter and caps.** That page publishes no licence, add-on or meter specific to this feature, and the roadmap item names none.

**Indirect costs.** Admin and help desk time to add the arrow-key behaviour to accessibility guidance and support scripts.

## Scope

- **Users:** people using the calendar in Outlook on the web, and in new Outlook for Windows as the title states. The record's platform list shows Web only.
- **Licences:** a plan that includes Outlook (see Cost and licensing). Frontline-licensed users use the web and mobile versions.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists. No US Government cloud is listed on the record.
- **Views:** Month view, as the roadmap describes. The record does not mention Day, Week or Work week views.
- **Roles:** Microsoft documents no admin setting for the feature, so no admin role is named.
- **Rollout:** the record shows General Availability, status Launched, target September CY2025.

## Governance guidance

### Before rollout
- Tell accessibility champions and keyboard users that, according to the roadmap, they can move around the Month view grid with the arrow keys once focus is on the calendar.
- Add the arrow-key behaviour to any internal shortcut list copied from Microsoft's "Keyboard shortcuts for Outlook" page, citing Microsoft's release notes.

### At rollout
- Test arrow-key movement in Month view with a pilot account in Outlook on the web and in new Outlook for Windows, because the record lists only Web as a platform.
- Test the same steps with the screen readers your organisation supports, and record what each one announces.

### After rollout
- Check Microsoft's "Keyboard shortcuts for Outlook" page for Month view arrow-key entries, and update internal guidance to its wording when they appear.
- Log help desk reports about keyboard focus in Month view separately, so that patterns can be reported to Microsoft.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin switch to turn arrow-key navigation in the calendar Month view on or off</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). The CalendarEnabled parameter is functional only in on-premises Exchange and enables or disables the whole Outlook Web App calendar; it is not a switch for this keyboard behaviour.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no tenant, mailbox policy or Cloud Policy setting for this keyboard behaviour at the time of writing (December 2026). The CalendarEnabled parameter of Set-OwaMailboxPolicy is functional only in on-premises Exchange and enables or disables the whole Outlook Web App calendar; it is not a switch for this keyboard behaviour. Users of Outlook.com and the new Outlook on the web can choose a keyboard shortcut set, or turn shortcuts off, in their own settings. Microsoft has not said whether that choice affects arrow-key movement in Month view.

## Open questions

- Does turning off keyboard shortcuts under Settings > General > Accessibility in Outlook on the web also turn off arrow-key movement in the Month view grid? Watch the "Keyboard shortcuts for Outlook" page.
- Will the same arrow-key movement come to Day, Week and Work week views, or to classic Outlook? Watch the Microsoft 365 Roadmap.
- Will Microsoft add the Month view arrow keys, and any modifier keys used with them, to the "Keyboard shortcuts for Outlook" page?

<!-- rationale
risk: Low. The roadmap describes only keyboard movement inside a calendar view users already have, and no new data access, permission or action.
cost: Low. Microsoft publishes no separate licence or meter for this feature. It sits inside Outlook, which users already need a plan for, so the only cost is updating support guidance.
impact: Low. Only people who move around the calendar with the keyboard in Month view will notice, chiefly users who rely on the keyboard for accessibility.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls: closing paragraph / applicability: The CalendarEnabled parameter is functional only in on-premises Exchange. | Found: ### -CalendarEnabled This parameter is functional only in on-premises Exchange. | Fix: In controls[0].note, the rendered table note and the closing paragraph, replace the CalendarEnabled sentence with: 'The Set-OwaMailboxPolicy reference says CalendarEnabled is functional only in on-premises Exchange, although Microsoft's Exchange Online policy guide shows it enabling calendar access. Neither page describes it as a switch for this keyboard behaviour.' Add https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties to sources; it states 'This example enables calendar access in the default mailbox policy' and shows Set-OwaMailboxPolicy -Identity Default -CalendarEnabled $true. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy
- [supported, minor] Open questions: first bullet / admin-path: The Outlook on the web keyboard-shortcut setting is under Settings > General > Accessibility. | Found: In Outlook.com and the new Outlook on the web, select Settings > General > Accessibility. Under Keyboard shortcuts, select the option you want, and then select Save. | Fix: In the first Open questions bullet, replace 'Settings > General > Accessibility' with 'Settings > General > Accessibility > Keyboard shortcuts'. The missing section heading does not send users to the wrong page. | Source: https://support.microsoft.com/office/keyboard-shortcuts-for-outlook-3cdeb221-7ae5-4c1d-8c1d-9e63216c1efd
-->
