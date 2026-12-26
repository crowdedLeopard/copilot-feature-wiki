---
title: "Outlook: apply several categories to a calendar event from its right-click menu in new Outlook"
slug: "outlook-multi-select-capability-for-calendar-categories"
roadmapId: 501453
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can tick more than one category on a calendar event from its right-click menu. The item has launched; there is nothing for administrators to configure, and no per-feature admin switch is documented."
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
  notes: "Microsoft Learn states that to use any version of Outlook with a work or school mailbox, you need the correct Microsoft 365 or Office 365 licence. No separate licence, price or meter for multiple calendar categories is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","outlook-categories","microsoft-graph","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 501453"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501453"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "event resource type"
    url: "https://learn.microsoft.com/graph/api/resources/event?view=graph-rest-1.0"
    kind: "learn"
  - title: "Enable or disable access to Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "View or configure Outlook on the web mailbox policy properties in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-multiselect-events-on-calendar-surface","outlook-calendar-conditional-formatting-in-new-outlook","m365-copilot-meetings-search-using-categories-added-in-outlook","outlook-mailbox-policies"]
controls:
  - governs: "Per-feature switch for applying several categories to a calendar event"
    scope: "tenant"
    ui: null
    api: null
    note: "No Outlook on the web mailbox policy setting or Set-OwaMailboxPolicy parameter for categories is documented at the time of writing (December 2026)."
  - governs: "Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Blocks the mailbox in new Outlook for Windows as a whole, not this feature. The default is blank ($null), equivalent to $true."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-23T23:15:39"
changes:
  - date: "2026-12-11"
    note: "New briefing: multiple categories on calendar events in new Outlook for Windows, launched; no per-feature admin switch documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 40
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dec5c779e4e0ef7b7962e2225a124c1f"
---

## What's changing

Users of the new Outlook for Windows can apply more than one category to a calendar event from the event's right-click context menu. The roadmap item states that selected categories are indicated with a check mark in that menu, and that this update is specifically for applying multiple categories to an event.

Microsoft Learn has no page for this roadmap item. The release notes for Outlook for Windows (new) list, under March 6, 2026, that "You can now assign multiple categories to calendar events and email messages simultaneously using the context menu or ribbon", which also covers email messages and the ribbon. Later entries add that event cards show multiple categories (July 31, 2026) and that delegates can filter calendar views using the calendar owner's categories (November 20, 2026).

The roadmap item's status is Launched, with a target of October CY2025 and a release phase of General Availability. The matching release-notes entry is dated March 6, 2026, later than that target. The record lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform; the description names new Outlook for Windows.

## Why it matters

This is a convenience change for people who use categories to sort their calendar, for example by project and by client at the same time. Each user decides whether to apply more than one category, and Microsoft Learn documents no mailbox policy setting for it, so there is nothing for administrators to switch on or off.

The practical effect for administrators is on anything that reads categories. In Microsoft Graph, an event's categories property is a string collection, each value matching a category defined for the user. Scripts, reports, add-ins or flows that assumed one category per event should be checked once users start applying several, and so should any calendar colour rules or searches that rely on categories.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers labels a user applies to events on their own calendar.

**Security & identity**
- No change. The roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No autonomous action. Each category is applied by the user from the context menu.

**Change & support**
- Integrations that read the Microsoft Graph event categories property may meet several values on one event. Check custom scripts, reports and add-ins that expect one category.

## Cost and licensing

The page [Enable or disable access to Outlook for Windows](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook) states that to use any version of Outlook with a work or school mailbox, you need the correct Microsoft 365 or Office 365 licence. This feature is part of the Outlook calendar, so it comes under that licence. Microsoft publishes no separate licence, meter or charge for applying multiple categories. The indirect cost is a line in user guidance and a check of any integration that reads event categories.

## Scope

- **Users:** people who use the calendar in the new Outlook for Windows, per the roadmap description. The roadmap record lists the platform as Web.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it. The release notes for Outlook for Windows (new) state that it is currently not available in Azure Government.
- **Release:** General Availability, status Launched, target October CY2025.
- **Admin roles:** none to switch the feature on. Changing Outlook on the web mailbox policies needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Check custom scripts, reports and add-ins that read the categories property of calendar events through Microsoft Graph, and confirm they handle more than one value.

### At rollout
- Add multiple categories on calendar events to new Outlook user guidance, alongside the check mark that shows which categories are applied.

### After rollout
- Watch the release notes for Outlook for Windows (new) and Message center for changes to categories, such as Outlook on the web support or delegate behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-feature switch for applying several categories to a calendar event</strong><br><small>Tenant</small><br><small class="controls__note">No Outlook on the web mailbox policy setting or Set-OwaMailboxPolicy parameter for categories is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows</strong><br><small>Group</small><br><small class="controls__note">Blocks the mailbox in new Outlook for Windows as a whole, not this feature. The default is blank ($null), equivalent to $true.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no Outlook on the web mailbox policy setting or Set-OwaMailboxPolicy parameter for categories at the time of writing (December 2026), so applying several categories is a user choice with no administrator control. The only related control is blocking mailboxes from new Outlook for Windows altogether, which removes far more than this feature. Changing either setting needs the "Outlook on the web mailbox policies" permissions in Feature permissions in Exchange Online, and the Set-OwaMailboxPolicy reference says policy changes might take up to 60 minutes to take effect.

## Open questions

- Does multi-select of calendar categories also apply in Outlook on the web, which the roadmap record lists as the platform? Watch the Outlook on the web release notes.
- Is the March 6, 2026 release-notes entry for multiple categories on calendar events and email messages the same change as this roadmap item, whose target was October CY2025?
- When a delegate applies several categories to an event in a manager's calendar, which category list is used? Watch the release notes for Outlook for Windows (new).

<!-- rationale
risk: Low. The change lets users label their own calendar events with more than one category; the roadmap item describes no new data access, sharing or automated action.
cost: Low. Outlook with a work or school mailbox needs the correct Microsoft 365 or Office 365 licence, and Microsoft publishes no separate price or meter for this feature; the only known cost is telling users about it.
impact: Low. Only users of the new Outlook for Windows calendar who choose to categorise events will notice, and nothing changes for those who do not.
-->
