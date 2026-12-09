---
title: "Outlook: select non-consecutive dates in the calendar mini-month with Shift+Click or Ctrl+Click"
slug: "outlook-calendar-mini-month-non-consecutive-date-selection-updates"
roadmapId: 502562
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web users will be able to pick several non-consecutive dates in the calendar mini-month. A user-interface change with no new data access; no admin action is needed beyond telling users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Part of Outlook on the web, which the Exchange Online service description lists as available in Microsoft 365 Business, Office 365 E1, Microsoft 365 and Office 365 E3/E5 and F3, and Exchange Online Plan 1, Plan 2 and Kiosk, subject to its footnotes. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","outlook-calendar","new-outlook"]
sources:
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 502562"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502562"
    kind: "roadmap"
videos: []
related: ["outlook-grid-keyboard-navigation-in-calendar-month-view-via-arrow-keys-in-new-outlook-for","outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-bulk-opening-closing-calendar-groups-in-the-left-nav"]
controls:
  - governs: "Whether users can select non-consecutive dates in the calendar mini-month"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or Outlook on the web mailbox policy parameter for this feature at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-09"
    note: "New briefing: non-consecutive date selection in the Outlook on the web calendar mini-month, target July CY2026, still In development."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 44 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 39
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "018b6879709def7dadc2f764034573b7"
---

## What's changing

Microsoft plans to let users hold Shift or CTRL while clicking dates in the calendar mini-month (the small month calendar used to pick which days the calendar shows) to select dates that are not next to each other. The roadmap item says this "will allow you to easily view and take action on the dates you care about".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say whether the feature is on for everyone when it arrives, how many dates can be selected at once, or which actions apply to a multi-date selection.

The roadmap item lists the status as In development, with a target of July CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform. The description carries the tag #newoutlookforwindows. The July CY2026 target has passed while the status still reads In development, so treat the date as a slipped target until Microsoft updates the item.

## Why it matters

For a service owner this is a usability change, not a governance one. It is a different way of choosing which days the calendar displays; the roadmap describes no new data, sharing or permissions. The main effect is on support: expect a few questions from users who find several dates selected after a Shift+Click or CTRL+Click, and give helpdesk staff a one-line answer.

Microsoft has not stated what happens on arrival, or whether an administrator can hold the feature back. No source says existing calendar behaviour changes for users who keep clicking one date at a time.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a new way to select dates in a view of the user's own calendar, and no new data source.

**Security & identity**
- No change: nothing in the roadmap item touches sign-in, permissions or sharing.

**Autonomy & actions**
- No change: the feature acts only when a user clicks, and the roadmap describes no automated action.

**Change & support**
- The roadmap names both Shift+Click and CTRL+Click for selecting non-consecutive dates without saying how the two differ. Confirm how each behaves in a pilot before writing the helpdesk note.
- Microsoft Learn documents no admin setting to turn the feature off at the time of writing (December 2026), so support rests on telling users how the selection works.

## Cost and licensing

**Licence.** The feature is part of Outlook on the web. The [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) lists Outlook on the web as available ("Yes") in Microsoft 365 Business Basic and Business Standard, Microsoft 365 Business Premium, Office 365 E1, Microsoft 365 E3/E5 and Office 365 E3/E5, Microsoft 365 F3 and Office 365 F3, Exchange Online Plan 2, Exchange Online Plan 1 and Exchange Online Kiosk, with footnotes that apply.

**Meter.** Microsoft publishes no meter or charge for this feature.

**Indirect cost.** A short communication to calendar-heavy users and the helpdesk.

**Not yet published.** Any licensing statement specific to this feature.

## Scope

- **Users:** people who use the calendar in Outlook on the web, under the plans listed in Cost and licensing.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Web. The description is tagged #newoutlookforwindows, but the roadmap item lists only Web as a platform.
- **Release phase:** General Availability.
- **Rollout:** status In development, target July CY2026. Rollout mechanics and default state are not stated.
- **Roles:** no admin role is documented for this feature, because no admin setting for it is documented.

## Governance guidance

### Before rollout
- Add a line to helpdesk notes explaining that Shift+Click and CTRL+Click in the calendar mini-month will select non-consecutive dates.
- Watch the roadmap item and Message center for a post on item 502562 that states the default and rollout window.

### At rollout
- Test Shift+Click and CTRL+Click in the mini-month in Outlook on the web with a pilot account, and note how each behaves before telling users.
- Tell calendar-heavy users, such as assistants who manage several diaries, how to select and clear several dates.

### After rollout
- Track helpdesk tickets about unexpected date selections in the Outlook calendar for the first few weeks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can select non-consecutive dates in the calendar mini-month</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or Outlook on the web mailbox policy parameter for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026). The Outlook on the web mailbox policy (Set-OwaMailboxPolicy) has a CalendarEnabled parameter, but that turns access to the whole calendar on or off and is not a control over date selection, so it is not listed as one.

## Open questions

- Will the feature be on for every Outlook on the web user when it arrives, and will Microsoft send a Message center post for it?
- How do Shift+Click and CTRL+Click differ in the mini-month: does Shift+Click still select a run of consecutive dates?
- Is there a limit on how many dates can be selected at once, and which calendar actions work on a multi-date selection?
- Will the feature also reach new Outlook for Windows, given the #newoutlookforwindows tag, and when? Watch the roadmap item for a platform change.

<!-- rationale
risk: Low. The roadmap describes a new way to choose which dates the calendar shows, with no new data access, sharing or automated action.
cost: None. The change sits inside Outlook on the web, which the Exchange Online service description lists in every plan it covers; Microsoft publishes no separate licence or meter for it.
impact: Low. Only users who Shift+Click or CTRL+Click dates in the mini-month will notice, and the roadmap does not describe any change to how a single click behaves.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary: no new data access / behaviour: The change introduces no new data access. | Found: Searched: 'Outlook calendar mini-month non-consecutive date selection data permissions sharing automated actions single click'; read the roadmap, Exchange Online service description and Policy Management. None states that this feature introduces no new data access. | Fix: Replace 'A user-interface change with no new data access' with 'The roadmap describes a date-selection change and does not mention new data access'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts only when a user clicks. | Found: Searched: 'Outlook calendar mini-month non-consecutive date selection data permissions sharing automated actions single click'; read the roadmap and Policy Management. The roadmap names two click gestures but does not state that clicking is the only trigger or interaction. | Fix: Replace the bullet with 'The roadmap describes Shift+Click and CTRL+Click date selection and does not describe automated action.'
- [contradicted, blocker] Governance controls: CalendarEnabled turns calendar access on or off / applicability: CalendarEnabled turns access to the whole calendar on or off in this Outlook on the web briefing without an on-premises-only qualification. | Found: This parameter is functional only in on-premises Exchange. The CalendarEnabled parameter specifies whether to enable or disable the calendar in Outlook Web App. | Fix: Replace the second sentence of Governance controls with 'Set-OwaMailboxPolicy has a CalendarEnabled parameter, but Microsoft documents it as functional only in on-premises Exchange, where it enables or disables the calendar in Outlook Web App; it is not a date-selection control.' | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps
- [unsupported, blocker] front matter: cost; rationale: cost / cost: The feature has cost none because Outlook on the web is licensed and no separate feature licence or meter is published. | Found: Searched: 'Outlook calendar mini-month non-consecutive date selection license pricing meter charge'; read the roadmap and Exchange Online service description. They establish product licensing, not an explicit no-charge statement for this change; absence of a published meter is not proof of no cost. | Fix: Set cost to 'low' and replace the cost rationale with 'Low. The known cost is a short communication to calendar-heavy users and the helpdesk; Microsoft has not published feature-specific licensing or pricing.' Keep the product-level licensing model and notes.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Only users who Shift+Click or CTRL+Click dates in the mini-month will notice the change. | Found: Searched: 'Outlook calendar mini-month non-consecutive date selection data permissions sharing automated actions single click'; read the roadmap and Policy Management. No passage limits visible effects to users performing those two gestures. | Fix: Replace the impact rationale with 'Low. We expect the change to be noticed mainly by users selecting several dates in the mini-month; the roadmap does not describe changes to single-click behaviour.'
-->
