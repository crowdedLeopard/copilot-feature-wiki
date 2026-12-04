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
defaultState: "unknown"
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
    note: "No admin setting is documented at the time of writing (December 2026). The CalendarEnabled mailbox policy parameter enables or disables the whole calendar, not this behaviour."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-04"
    note: "New briefing: arrow-key navigation in the calendar Month view, launched according to the roadmap, with no admin control documented."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 31 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 31
  confirmed: 28
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "273b93b38726362f3f28d1a2f0590e61"
---

## What's changing

Outlook's calendar gets arrow-key movement in Month view. The roadmap item states: "When focused on the calendar grid, you will be able to navigate the time slots on the calendar via left/right/up/down arrow keys in month view."

Microsoft's documentation does not describe this feature yet, so the roadmap is the only description of how it behaves. Microsoft's "Keyboard shortcuts for Outlook" page does not yet list arrow-key movement inside the Month view grid for new Outlook or Outlook on the web (December 2026). For moving around the calendar it lists Tab to move to the next event or area in the current view, and Alt+PageUp and Alt+PageDown to change month in Month view. Microsoft has not stated whether arrow-key movement is available to everyone on arrival or whether anyone has to turn it on.

The roadmap item is marked Launched, General Availability, with a target of September CY2025, for Worldwide (Standard Multi-Tenant). The title names new Outlook for Windows and Outlook on the web, but the record's platform list shows only Web. No Message center post was supplied for this item.

## Why it matters

This matters most to people who use the keyboard instead of a mouse, including many users of assistive technology. Moving between time slots with the arrow keys, as the roadmap describes, makes Month view easier to use without a pointer. The roadmap describes no change to data, identity or spend.

Microsoft has not stated what happens on arrival. The record shows the feature as launched, so confirm with a pilot account whether it is already available before announcing it. The practical work falls to whoever owns accessibility guidance and help desk scripts: the published shortcut list does not yet mention the arrow keys in Month view, so internal guidance copied from it will be incomplete.

## Risk assessment

**Data exposure**
- No change: the roadmap describes moving keyboard focus within the calendar grid the user is already viewing.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the roadmap describes navigation between time slots, and nothing that the feature creates, sends or changes on its own.

**Change & support**
- Microsoft documents no admin setting to switch the behaviour off (see the controls table), so the help desk can explain it but not change it for a user.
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
- Add the arrow-key behaviour to any internal shortcut list copied from Microsoft's "Keyboard shortcuts for Outlook" page, labelled as the roadmap's description until that page lists it.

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
<tr><td data-label="Control"><strong>Admin switch to turn arrow-key navigation in the calendar Month view on or off</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting is documented at the time of writing (December 2026). The CalendarEnabled mailbox policy parameter enables or disables the whole calendar, not this behaviour.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no tenant, mailbox policy or Cloud Policy setting for this keyboard behaviour at the time of writing (December 2026). The Outlook on the web mailbox policy (Set-OwaMailboxPolicy) has a CalendarEnabled parameter that enables or disables the calendar as a whole; it is not a control over this feature. Users of Outlook.com and the new Outlook on the web can choose a keyboard shortcut set, or turn shortcuts off, in their own settings. Microsoft has not said whether that choice affects arrow-key movement in Month view.

## Open questions

- Does arrow-key movement in Month view also apply in new Outlook for Windows, when the record's platform list shows only Web? Watch the roadmap item and the "Keyboard shortcuts for Outlook" page.
- Does turning off keyboard shortcuts under Settings > General > Accessibility in Outlook on the web also turn off arrow-key movement in the Month view grid? Watch the "Keyboard shortcuts for Outlook" page.
- Will the same arrow-key movement come to Day, Week and Work week views, or to classic Outlook? Watch the Microsoft 365 Roadmap.
- Will Microsoft add the Month view arrow keys, and any modifier keys used with them, to the "Keyboard shortcuts for Outlook" page?

<!-- rationale
risk: Low. The roadmap describes only keyboard movement inside a calendar view users already have, and no new data access, permission or action.
cost: Low. Microsoft publishes no separate licence or meter for this feature. It sits inside Outlook, which users already need a plan for, so the only cost is updating support guidance.
impact: Low. Only people who move around the calendar with the keyboard in Month view will notice, chiefly users who rely on the keyboard for accessibility.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Governance guidance: Before rollout; Open questions / absence: Microsoft has not documented this feature, leaving the roadmap as the only description and Windows applicability unresolved. | Found: Use arrow keys to navigate around the calendar month view surface. Use Shift + Arrow to select multiple days and create multi-day events. | Fix: Replace the documentation-gap sentence with 'Microsoft's January 9, 2026 release notes for new Outlook for Windows document arrow-key navigation around the calendar Month view surface.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-new. Remove the first Open questions bullet questioning Windows applicability and replace 'labelled as the roadmap's description until that page lists it' with 'citing Microsoft's release notes' in Before rollout. Retain the record's Web-only platform list as a separately attributed record fact. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [contradicted, blocker] front matter: defaultState; What's changing; Why it matters / default: The default state is unknown because Microsoft has not stated how the feature arrives. | Found: Features in these notes roll out to all versions automatically. | Fix: Set defaultState to 'on'. Replace the two statements that Microsoft has not stated what happens on arrival with 'Microsoft's January 9, 2026 release notes for new Outlook for Windows list Month view arrow-key navigation and state that features in these notes roll out to all versions automatically.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-new. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [unsupported, blocker] Risk assessment: Change & support / applicability: The help desk cannot change this behaviour for a user. | Found: Searched: Outlook keyboard navigation policy calendar; new Outlook month view keyboard shortcuts turn off. Policy Management and Exchange references show no feature switch; the shortcuts page documents a user setting but does not establish its effect here. | Fix: Remove ', so the help desk can explain it but not change it for a user'. Retain only 'Microsoft documents no admin setting to switch the behaviour off (see the controls table).' An undocumented control does not establish impossibility.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls / command: Set-OwaMailboxPolicy's CalendarEnabled parameter enables or disables the whole calendar, not just this keyboard behaviour. | Found: This parameter is functional only in on-premises Exchange. The CalendarEnabled parameter specifies whether to enable or disable the calendar in Outlook Web App. | Fix: In the control note and Governance controls, replace the CalendarEnabled explanation with 'The CalendarEnabled parameter is functional only in on-premises Exchange and enables or disables the whole Outlook Web App calendar; it is not a switch for this keyboard behaviour.' The omission does not change the stated conclusion that it is not this feature's control. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy
-->
