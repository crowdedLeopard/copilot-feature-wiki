---
title: "Outlook: select several calendar events at once for bulk open, copy and paste, delete and categorise in new Outlook"
slug: "outlook-multiselect-events-on-calendar-surface"
roadmapId: 560698
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let new Outlook users select several calendar events at once and open, copy and paste, delete or categorise them together. Administrators have nothing to configure; help desks should know about bulk delete."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft Learn states that any version of Outlook with a work or school mailbox needs the correct Microsoft 365 or Office 365 licence. No separate licence or charge for this feature is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","outlook-categories","exchange","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 560698"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560698"
    kind: "roadmap"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
videos: []
related: ["outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-grid-keyboard-navigation-in-calendar-month-view-via-arrow-keys-in-new-outlook-for"]
controls:
  - governs: "Per-feature switch for selecting several calendar events at once"
    scope: "tenant"
    ui: null
    api: null
    note: "No mailbox policy setting or Set-OwaMailboxPolicy parameter for this behaviour is documented at the time of writing (December 2026)."
  - governs: "Whether users can view and recover items deleted from the Deleted Items folder in Outlook on the web and new Outlook"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Information management > Recover deleted items"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -RecoverDeletedItemsEnabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    note: "Existing control, not specific to this feature. On by default; with $false, items deleted from Deleted Items are still retained."
  - governs: "Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Blocks the mailbox in the new Outlook for Windows as a whole, not this feature. The default is blank ($null), equivalent to $true."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-22T23:30:25"
changes:
  - date: "2026-12-09"
    note: "New briefing: multi-select of calendar events for bulk actions in new Outlook, in development; no per-feature admin switch documented."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 44
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "38320cb61de6f15393eea8438801aa25"
---

## What's changing

Microsoft plans to let users select more than one event on the calendar surface in the new Outlook for Windows and act on them together: open, copy and paste, delete and categorise. The roadmap item describes this as working "similar to classic Outlook". Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item does not say how users make the selection, whether it works across several calendars (for example a shared or delegated calendar shown beside the user's own), or what a bulk delete does to meetings that have attendees. The release notes for Outlook for Windows (new), whose latest entry at the time of writing is dated December 4, 2026, do not list it.

The roadmap item's status is In development, with a target of May CY2026 and a release phase of General Availability. That target has passed while the status is still In development. The record lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform; the description is tagged for new Outlook for Windows.

## Why it matters

This is a convenience feature for people moving from classic Outlook, who expect to select a block of events and act on it once. It acts only when a user selects events and chooses an action, so administrators do not need to do anything for it to arrive.

The support angle is bulk delete. A user who deletes several meetings at once, some of which they organised, may cancel more than they meant to, and Microsoft has not said whether attendees are sent cancellations in that case. Expect the help desk to field questions about missing or cancelled meetings, and to need to know how the existing self-service recovery setting for deleted items is configured.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers events the user can already see on their calendar surface. Microsoft has not said whether selection spans shared or delegated calendars.

**Security & identity**
- No change. The roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No autonomous action. Each bulk action is chosen by the user.

**Change & support**
- Bulk delete can remove several events in one step. Microsoft has not documented whether deleting meetings a user organised in bulk sends cancellations to attendees. The **Recover deleted items** setting in the Outlook on the web mailbox policy decides whether users can view and recover items deleted from their Deleted Items folder themselves; with it off, the reference says those items are still retained.

## Cost and licensing

Microsoft's page [Enable or disable user access to Outlook for Windows in Exchange Online](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook) states that to use any version of Outlook with a work or school mailbox, you need the correct Microsoft 365 or Office 365 licence. This feature is part of the Outlook calendar, so it comes under that licence. Microsoft publishes no separate licence, meter or charge for it. The indirect cost is briefing help desk staff and users on bulk delete.

## Scope

- **Users:** people who use the calendar in the new Outlook for Windows, per the roadmap description. The roadmap record lists the platform as Web.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it. No other cloud is listed on the roadmap item.
- **Release:** General Availability, status In development, target May CY2026.
- **Admin roles:** none to switch the feature on. Changing Outlook on the web mailbox policies needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Tell help desk staff that users of the new Outlook will be able to select several calendar events and delete, categorise, open or copy them together.
- Test a bulk delete of meetings with attendees in a test mailbox once the feature appears, and record whether cancellations are sent.
- Check the **Recover deleted items** setting in the Outlook on the web mailbox policies your users have, so the help desk knows whether users can recover deleted items themselves.

### At rollout
- Add multi-select of calendar events to new Outlook adoption guidance for users moving from classic Outlook.

### After rollout
- Watch help desk tickets for meetings deleted or cancelled in bulk by mistake.
- Check the release notes for Outlook for Windows (new) and Message center for documentation of the feature and its handling of meetings with attendees.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-feature switch for selecting several calendar events at once</strong><br><small>Tenant</small><br><small class="controls__note">No mailbox policy setting or Set-OwaMailboxPolicy parameter for this behaviour is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can view and recover items deleted from the Deleted Items folder in Outlook on the web and new Outlook</strong><br><small>Group</small><br><small class="controls__note">Existing control, not specific to this feature. On by default; with $false, items deleted from Deleted Items are still retained.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Recover deleted items <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -RecoverDeletedItemsEnabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows</strong><br><small>Group</small><br><small class="controls__note">Blocks the mailbox in the new Outlook for Windows as a whole, not this feature. The default is blank ($null), equivalent to $true.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns multi-select of calendar events on or off by itself at the time of writing (December 2026). Microsoft's page says mailbox policies configure features available to users in both Outlook on the web and the new Outlook for Windows; the **Recover deleted items** row governs self-service recovery of deleted items in general, not this feature. The OneWinNativeOutlookEnabled row decides whether mailboxes under a policy can be opened in the new Outlook for Windows at all; it is not a control over this feature. Both mailbox policy rows need the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Open questions

- When a user deletes several meetings they organised in one action, are cancellations sent to attendees, and is the user warned first? Watch the release notes for Outlook for Windows (new) and Message center.
- Can users select events across several calendars shown side by side, including shared or delegated calendars, and does the delegate's permission level apply to each event?
- How does a bulk action treat occurrences of a recurring series?
- Does the feature reach Outlook on the web as well as the new Outlook for Windows, given that the record lists the Web platform?
- With the May CY2026 target passed, when will the feature reach users?

<!-- rationale
risk: Low. The roadmap describes a user-driven selection of events the user can already see in their calendar; it reads nothing new and acts only when the user chooses an action.
cost: Low. It comes with Outlook under the Microsoft 365 or Office 365 licence a work mailbox already needs; the only cost is briefing the help desk and users.
impact: Low. Only users who select several events at once in the new Outlook calendar notice it, and no source says the calendar's existing behaviour changes.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] rationale: cost / cost: The only cost is briefing help desk staff and users. | Found: Searched: Outlook multiselect calendar events licensing price meter additional licence. Opened enable-disable-employee-access-new-outlook and Understand licensing in new Outlook for Windows. These state product licence requirements, not that this feature has no other charge. | Fix: Replace "the only cost is briefing the help desk and users" with "the known indirect cost is briefing the help desk and users; Microsoft has not published a separate feature price or meter". Keep the low cost rating and included licensing model.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The feature reads nothing new. | Found: Searched: "Outlook" "multi-select" "calendar"; "new Outlook" "select multiple" "calendar events". Opened release-notes-outlook-new and Calendar surface/Create and manage events training. Neither these pages nor the roadmap specifies what data the feature reads. | Fix: Remove "it reads nothing new and" from the risk rationale. The roadmap describes bulk actions on selected calendar events, not the feature's data-reading behaviour.
-->
