---
title: "Outlook: colleagues' and direct reports' calendars listed in the calendar navigation pane by default"
slug: "outlook-teammates-calendars-in-left-nav-in-calendar"
roadmapId: 560695
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web lists colleagues' and direct reports' calendars in the calendar's left navigation without manual setup. The roadmap item is Launched. No admin switch is documented; brief users and check sensitive calendars' Default permission."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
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
  notes: "The Exchange Online service description lists Outlook on the web as available in every plan in its table, from Business Basic to Exchange Online Kiosk. Microsoft publishes nothing licence-specific for this calendar view."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","exchange","user-experience","calendar-permissions"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Teammates Calendars in Left Nav in calendar"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560695"
    kind: "roadmap"
  - title: "Manage calendar permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    kind: "learn"
  - title: "Validate calendar permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/validate-calendar-permissions"
    kind: "learn"
  - title: "Free/busy information is unavailable between users in the same Exchange Online tenant"
    url: "https://learn.microsoft.com/troubleshoot/exchange/calendars/free-busy/troubleshoot-same-tenant-free-busy"
    kind: "learn"
  - title: "Manager's team calendars not shown - Outlook"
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
videos: []
related: ["outlook-support-for-enhanced-calendar-sharing-architecture-in-the-new-outlook-for-windows","outlook-new-scheduling-and-event-creation-experience"]
controls:
  - governs: "Tenant or policy switch to stop teammates' calendars appearing in the left navigation"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the Outlook on the web mailbox policy cmdlet nor Set-MailboxCalendarConfiguration lists such a parameter at the time of writing (December 2026)."
  - governs: "What colleagues without their own entry can see of a user's calendar (the Default entry)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxFolderPermission -Identity \"<owner>:\\Calendar\" -User Default -AccessRights AvailabilityOnly"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    note: "Existing control. Sets what calendars show to colleagues, not whether they are listed. AvailabilityOnly grants free/busy time; LimitedDetails adds subject and location."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: teammates' calendars listed by default in Outlook on the web, with the calendar Default permission as the control that decides what colleagues see."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 39
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "839e3d19d2e9b04fe61102770db531d9"
---

## What's changing

Outlook now lists colleagues' and direct reports' calendars in the calendar's left navigation pane by default, so users no longer have to add them by hand. The roadmap item states: "Users can now see colleagues' and direct reports' calendars in the left navigation by default—without manual setup."

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said how Outlook decides who counts as a colleague, how many calendars are added, whether users can remove the group, or how much of each calendar is shown.

For background, classic Outlook for Windows has a similar option, **Show Manager's Team Calendars**. Microsoft documents that it depends on the Manager attribute being set and that Outlook does not display a manager's team calendar when the manager has more than 100 direct reports. Microsoft has not said whether the new left-navigation group uses the same data or limit.

The roadmap item is **Launched**, release phase General Availability, with a target of May CY2026. It lists the Web platform and the Worldwide (Standard Multi-Tenant) cloud, and its description carries the #newoutlookforwindows tag. No Message Center post was supplied for this item.

## Why it matters

This is a visible change to a screen most staff use every day. People will see named colleagues' calendars appear without having asked for them, and the service desk should expect questions about where they came from and whether they can be removed. Because the roadmap says this happens by default, it arrives whether or not an administrator acts.

The feature makes calendars easier to find; it is the calendar's own permissions that decide what can be read. In Exchange Online the Default entry on each calendar applies to every authenticated user in the organisation who has no entry of their own. Where executives, HR or legal staff have widened that entry over the years, a calendar that used to be reached only by someone who went looking will now sit in colleagues' navigation pane. That is the exposure worth checking.

## Risk assessment

**Data exposure**
- Calendars become easier to open, but the roadmap describes no change to calendar permissions. What a colleague sees is set by the calendar's Default entry: Microsoft documents that AvailabilityOnly grants free/busy time and LimitedDetails also includes subject and location. Calendars with a wider Default entry are the ones to check (Set-MailboxFolderPermission row).

**Security & identity**
- No change: the roadmap describes no new sign-in, identity or permission model.

**Autonomy & actions**
- No change: the feature lists calendars; the roadmap describes no actions taken on users' behalf.

**Change & support**
- New calendars appear in every user's list without a request. Microsoft Learn documents no admin setting to turn this off at the time of writing (December 2026), so the response is communication, not configuration.
- Users of classic Outlook's team calendar option may expect the same rules (Manager attribute, 100 direct reports); Microsoft has not said these apply here.

## Cost and licensing

- **Licence:** the Exchange Online service description lists Outlook on the web as available in every plan in its feature table (Microsoft 365 Business Basic and Business Standard through Exchange Online Kiosk). The calendar navigation change is part of Outlook on the web.
- **Meter:** Microsoft documents no meter or charge specific to this feature.
- **Indirect costs:** user communication, service desk time, and admin time to review the Default permission on sensitive calendars.
- **Not yet published:** any licensing statement specific to this feature.

## Scope

- **Users:** Outlook on the web users in Exchange Online; the roadmap names colleagues' and direct reports' calendars as what appears.
- **Platforms:** the record lists Web. Its description carries the #newoutlookforwindows tag; availability in new Outlook for Windows is not stated in the record's platform list.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, as the record lists it.
- **Roles:** changing calendar folder permissions needs an account that has permission to manage mailbox folders, run in Exchange Online PowerShell.
- **Rollout:** status Launched, General Availability, target May CY2026.

## Governance guidance

### Before rollout
- Tell users that colleagues' and direct reports' calendars now appear in the Outlook on the web calendar list, and that what they can see in each depends on that person's sharing.
- Review the Default entry on calendars of executives, HR and legal staff with Get-MailboxFolderPermission in Exchange Online PowerShell, and flag any set wider than AvailabilityOnly.
- Brief the service desk that Microsoft documents no admin setting to hide the new calendar group (December 2026).

### At rollout
- Open Outlook on the web as a pilot user and record which teammates appear and how much of a calendar with an AvailabilityOnly Default entry is shown.
- Change a calendar's Default entry with Set-MailboxFolderPermission only where the owner's sharing intent requires it, noting Microsoft's warning that lowering it below AvailabilityOnly can prevent free/busy lookups.

### After rollout
- Watch Message center and the roadmap item for an admin setting, a user option to remove the group, or new Outlook for Windows availability.
- Track service desk tickets about unexpected or missing teammates' calendars and feed them into the open questions below.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or policy switch to stop teammates' calendars appearing in the left navigation</strong><br><small>Tenant</small><br><small class="controls__note">Neither the Outlook on the web mailbox policy cmdlet nor Set-MailboxCalendarConfiguration lists such a parameter at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>What colleagues without their own entry can see of a user's calendar (the Default entry)</strong><br><small>User</small><br><small class="controls__note">Existing control. Sets what calendars show to colleagues, not whether they are listed. AvailabilityOnly grants free/busy time; LimitedDetails adds subject and location.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxFolderPermission -Identity &quot;&lt;owner&gt;:\Calendar&quot; -User Default -AccessRights AvailabilityOnly</code> <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Default entry is set per calendar, not per tenant: Microsoft documents it as applying to authenticated users in the organisation who don't have an explicit entry. Changing it affects every such colleague, and Microsoft advises a requester-specific entry where that matches the approved sharing need. Microsoft Learn documents calendar folder permission changes through Exchange Online PowerShell, and documents no Exchange admin center or Outlook web mailbox policy setting for the teammates' calendar group at the time of writing (December 2026).

## Open questions

- Will Microsoft add an Outlook on the web mailbox policy parameter or admin centre setting to turn the teammates' calendar group off? Watch Message center and the Set-OwaMailboxPolicy reference.
- Which directory data decides who is a colleague or direct report, and does a limit like classic Outlook's 100 direct reports apply?
- Can users remove or hide individual teammates' calendars from the group, and do removed calendars come back?
- Does the change reach new Outlook for Windows, given the record lists only Web but carries the #newoutlookforwindows tag?
- How much of a teammate's calendar is shown when its Default entry is None or AvailabilityOnly?

<!-- rationale
risk: Low. The roadmap describes where calendars are listed, not a change to who may read them; in Exchange Online each calendar's Default entry sets what other people in the organisation without their own entry can see.
cost: Low. Outlook on the web is listed in every plan in the Exchange Online service description; the only cost shown is admin time and user communication.
impact: High. The roadmap says the calendars appear by default without manual setup, so most Outlook on the web users will notice new entries in their calendar list.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / applicability: What a colleague sees is set by the calendar's Default entry. | Found: The Default entry applies to authenticated users in the organization who don't have an explicit entry. | Fix: Replace 'What a colleague sees is set by the calendar's Default entry' with 'For an authenticated colleague without an explicit permission entry, the calendar's Default entry sets the fallback access.' This preserves the qualification already stated in Why it matters and in the control row. | Source: https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions
- [contradicted, blocker] controls[1].ui; Governance controls table / absence: Microsoft has not documented a UI for changing a calendar's Default permission. | Found: To change calendar sharing permissions: 1. Select Calendar. 2. Select Home > Calendar Permissions. 3. On the Permissions tab, make any changes to the calendar sharing permissions. | Fix: Replace controls[1].ui=null with surface 'Outlook (classic)', path 'Calendar > Home > Calendar Permissions > Permissions', docs 'https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/share-calendar-and-contacts'. State in the note that this is the calendar owner's Outlook interface, not an Exchange admin center or teammates-list switch. The Default permission's owner-side UI is also documented at https://learn.microsoft.com/troubleshoot/exchange/move-or-migrate-mailboxes/cannot-see-free-busy-information. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/share-calendar-and-contacts
- [unsupported, blocker] Risk assessment: Change & support / availability: New calendars appear in every user's list without a request. | Found: Searched: Outlook teammates colleagues direct reports calendars left navigation default 560695 remove group manager limit; teammates calendars left navigation Outlook colleague direct reports permissions automatic. Roadmap says 'Users can now see', not that every user receives new entries. | Fix: Replace 'New calendars appear in every user's list without a request' with 'The roadmap says users can see colleagues' and direct reports' calendars in the left navigation by default, without manual setup.' Do not promise new entries for every user when the selection criteria are not published.
-->
