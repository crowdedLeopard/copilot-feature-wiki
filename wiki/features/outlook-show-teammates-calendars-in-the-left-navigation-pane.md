---
title: "Outlook: teammates' calendars shown automatically in the calendar navigation pane"
slug: "outlook-show-teammates-calendars-in-the-left-navigation-pane"
roadmapId: 495468
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans for new Outlook to list peers', direct reports' and managers' calendars in the left navigation pane automatically. No admin switch is documented; brief users and check the Default permission on sensitive calendars."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Exchange Online service description lists Outlook on the web as available, subject to its footnotes, in every plan in its feature table, from Business Basic to Exchange Online Kiosk. Nothing licence-specific to this calendar view is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","calendar-permissions","exchange","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Show teammates' calendars in the left navigation pane"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495468"
    kind: "roadmap"
  - title: "Manage calendar permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    kind: "learn"
  - title: "Understand calendar and delegate permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/understand-calendar-delegate-permissions"
    kind: "learn"
  - title: "Validate calendar permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/validate-calendar-permissions"
    kind: "learn"
  - title: "Outlook doesn't display your manager's team calendars"
    url: "https://learn.microsoft.com/troubleshoot/outlook/calendaring/managers-team-calendar-not-shown"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-MailboxCalendarConfiguration (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Share calendar and contacts in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/share-calendar-and-contacts"
    kind: "learn"
videos: []
related: ["outlook-teammates-calendars-in-left-nav-in-calendar","outlook-automatically-display-auto-mapped-calendars","outlook-new-scheduling-and-event-creation-experience"]
controls:
  - governs: "Tenant or policy switch to stop teammates' calendars appearing in the left navigation pane"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither Set-OwaMailboxPolicy nor Set-MailboxCalendarConfiguration lists such a parameter at the time of writing (December 2026)."
  - governs: "What colleagues without their own entry can see of a user's calendar (the Default entry)"
    scope: "user"
    ui:
      surface: "Outlook (classic)"
      path: "Calendar > Home > Calendar Permissions > Permissions"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/share-calendar-and-contacts"
    api:
      kind: "powershell"
      call: "Set-MailboxFolderPermission -Identity \"<owner>:\\Calendar\" -User Default -AccessRights AvailabilityOnly"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    note: "Existing control. The UI is the calendar owner's own Outlook. Sets what a calendar shows, not whether it is listed."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-12-09"
    note: "New briefing: teammates' calendars shown automatically in new Outlook's calendar pane, with each calendar's Default permission as the control on what colleagues see."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-21"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "0db3f69819b479e007d5db80b6a476fe"
---

## What's changing

Microsoft plans for the new Outlook to show each user's teammates' calendars in the calendar's left navigation pane without the user adding them. The roadmap item states: "Users can now see their teammates' calendars (including peers, direct reports, and managers) automatically displayed in the left navigation pane of the new outlook."

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said how Outlook works out who a user's peers, direct reports and managers are, how many calendars it adds, whether users can remove them, or how much of each calendar is shown.

For background, classic Outlook for Windows has a related option, **Show Manager's Team Calendars**. Microsoft documents that it depends on the Manager attribute being set and that Outlook does not display a manager's team calendar when the manager has more than 100 direct reports. Microsoft has not said whether the new Outlook feature follows the same rules.

The roadmap item is **In development**, release phase General Availability, with a target of May CY2026, which has passed while the status remains In development. It lists the Web platform and the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds, and its description carries the #newoutlookforwindows tag. No Message Center post was supplied for this item.

## Why it matters

This is a visible change to a screen most staff use daily, and it arrives without an administrator acting: the roadmap says the calendars are displayed automatically. Expect service desk questions about where the calendars came from, why a particular colleague appears or is missing, and whether they can be hidden.

The feature makes calendars easier to find; the calendar's own permissions decide what can be read. In Exchange Online the Default entry on each calendar applies to authenticated users in the organisation who have no entry of their own. Where executives, HR or legal staff have widened that entry over the years, a calendar that used to be opened only by someone who went looking will now sit in their peers' and reports' navigation pane. That is the exposure worth checking before the change lands.

## Risk assessment

**Data exposure**
- Calendars become easier to open, but the roadmap describes no change to calendar permissions. For a colleague without an explicit entry, the calendar's Default entry sets what they see: Microsoft documents that AvailabilityOnly gives free/busy only and LimitedDetails adds subject and location. Calendars whose Default entry is wider than that are the ones to check (Set-MailboxFolderPermission row).

**Security & identity**
- No change: the roadmap describes no new sign-in, identity or permission model.

**Autonomy & actions**
- No change: the feature lists calendars; the roadmap describes no action taken on a user's behalf.

**Change & support**
- Microsoft Learn documents no admin setting to turn the teammates' calendars off at the time of writing (December 2026), so the response is communication, not configuration.
- Users who know classic Outlook's team calendar option may expect its rules (Manager attribute, 100 direct reports); Microsoft has not said these apply here.

## Cost and licensing

- **Licence:** the Exchange Online service description lists Outlook on the web as available, subject to its footnotes, in every plan in its feature table (Microsoft 365 Business Basic and Business Standard through Exchange Online Kiosk). This calendar change is part of the new Outlook's calendar.
- **Meter:** Microsoft publishes no meter or charge for this feature.
- **Indirect costs:** user communication, service desk time, and admin time to review the Default permission on sensitive calendars.
- **Not yet published:** any licensing statement specific to this feature.

## Scope

- **Users:** users of the new Outlook in Exchange Online; the roadmap names peers', direct reports' and managers' calendars as what appears.
- **Platforms:** the record lists Web. Its description refers to the new Outlook and carries the #newoutlookforwindows tag.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Roles:** changing calendar folder permissions in Exchange Online PowerShell needs an account that has permission to manage mailbox folders.
- **Rollout:** status In development, General Availability, target May CY2026.

## Governance guidance

### Before rollout
- Tell users that teammates' calendars will appear in the new Outlook calendar list, and that what they can see in each depends on that person's sharing.
- Review the Default entry on executives', HR and legal staff's calendars with Get-MailboxFolderPermission in Exchange Online PowerShell, and flag any set wider than AvailabilityOnly.
- Brief the service desk that Microsoft documents no admin setting to hide teammates' calendars (December 2026).

### At rollout
- Open the new Outlook as a pilot user and record which peers, reports and managers appear and how much of a calendar with an AvailabilityOnly Default entry is shown.
- Change a calendar's Default entry with Set-MailboxFolderPermission only where the owner's sharing intent requires it, noting Microsoft's warning that lowering it below AvailabilityOnly can prevent free/busy lookups.

### After rollout
- Watch Message center and the roadmap item for an admin setting or a user option to remove the calendars.
- Track service desk tickets about unexpected or missing teammates' calendars and use them to answer the open questions below.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or policy switch to stop teammates' calendars appearing in the left navigation pane</strong><br><small>Tenant</small><br><small class="controls__note">Neither Set-OwaMailboxPolicy nor Set-MailboxCalendarConfiguration lists such a parameter at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>What colleagues without their own entry can see of a user's calendar (the Default entry)</strong><br><small>User</small><br><small class="controls__note">Existing control. The UI is the calendar owner's own Outlook. Sets what a calendar shows, not whether it is listed.</small></td><td data-label="Admin UI"><strong>Outlook (classic)</strong><br>Calendar › Home › Calendar Permissions › Permissions <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/share-calendar-and-contacts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxFolderPermission -Identity &quot;&lt;owner&gt;:\Calendar&quot; -User Default -AccessRights AvailabilityOnly</code> <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Default entry is set per calendar, not per tenant: Microsoft documents it as applying to authenticated users in the organisation who don't have an explicit entry, so changing it affects every such colleague. It decides what a teammate's calendar shows, not whether it is listed. The Outlook on the web mailbox policy and mailbox calendar configuration cmdlets list no parameter for teammates' calendars at the time of writing (December 2026).

## Open questions

- Will Microsoft add an Outlook on the web mailbox policy parameter or admin centre setting to stop teammates' calendars appearing? Watch Message center and the Set-OwaMailboxPolicy reference.
- Which directory data decides who counts as a peer, direct report or manager, and does a limit like classic Outlook's 100 direct reports apply?
- Can users remove or hide individual teammates' calendars, and do removed calendars come back?
- How much of a teammate's calendar is shown when its Default entry is None or AvailabilityOnly?
- When will the item move from In development now that its May CY2026 target has passed?

<!-- rationale
risk: Low. The roadmap describes where teammates' calendars are listed, not a change to who may read them; each calendar's Default permission entry still sets what colleagues without their own entry can see.
cost: Low. The Exchange Online service description lists Outlook on the web in every plan in its table; the only cost shown is admin time and user communication.
impact: High. The roadmap says teammates' calendars are displayed automatically, so most users of the new Outlook will see new entries in their calendar list.
-->

<!-- verifier-findings (2026-12-21, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Most staff use this calendar screen daily. | Found: Searched: 'Outlook calendar most employees staff use daily usage calendar navigation'; read Outlook calendar API overview and Manage your calendar in new Outlook for Windows training results. They describe calendar capabilities, not the proportion of staff using this screen daily. | Fix: Replace 'This is a visible change to a screen most staff use daily, and it arrives without an administrator acting' with 'This is a visible change to the calendar navigation pane, and it arrives automatically'.
-->
