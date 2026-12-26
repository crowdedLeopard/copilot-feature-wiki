---
title: "Outlook and Teams calendars: select several meetings and appointments at once in new Outlook for Windows and Teams"
slug: "outlook-multiselect-in-the-new-outlook-and-teams-calendars"
roadmapId: 558857
topic: "modern-work"
products: ["Outlook"]
summary: "Users of the new Outlook for Windows and Teams calendars can select several events with Ctrl+click or Shift+click and act on them together. Nothing to configure; brief the help desk on bulk actions."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn states that any version of Outlook with a work or school mailbox needs the correct Microsoft 365 or Office 365 licence. No separate licence, meter or charge for multi-select is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","teams","outlook-web-app-mailbox-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 558857"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558857"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-multiselect-events-on-calendar-surface","outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-print-calendar-events-in-new-outlook-and-teams","outlook-calendar-mini-month-non-consecutive-date-selection-updates"]
controls:
  - governs: "Per-feature switch for selecting several calendar events at once"
    scope: "tenant"
    ui: null
    api: null
    note: "No mailbox policy setting, Set-OwaMailboxPolicy parameter or Teams policy for this behaviour is documented at the time of writing (December 2026)."
  - governs: "Whether users can view and recover items deleted from the Deleted Items folder in Outlook on the web and new Outlook"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Information management > Recover deleted items"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -RecoverDeletedItemsEnabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Existing control, not specific to this feature. Enabled by default; with $false, items deleted from Deleted Items are still retained."
  - governs: "Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Blocks the mailbox in the new Outlook for Windows as a whole, not this feature. The default is blank ($null), equivalent to $true."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-19T22:15:36"
changes:
  - date: "2026-12-10"
    note: "New briefing: Ctrl+click and Shift+click multi-select of meetings and appointments in new Outlook for Windows and Teams calendars, rolling out; no per-feature admin switch documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: the Recover deleted items path now links to the page that documents it; removed unsupported statements that the mailbox policy controls do not affect the Teams calendar and that users who never Ctrl+click or Shift+click see no difference."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 50 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 50 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 42 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "c24527c05126820b7b082b7cd1eec553"
---

## What's changing

Users can select more than one appointment or meeting in the calendar of the new Outlook for Windows and in the Teams calendar, then act on all of them at once. The roadmap item states that Ctrl+click selects individual items, Shift+click selects a range of events, "common actions" then apply across everything selected, and clicking anywhere outside the selection clears it. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not list which actions count as common actions.

The feature reaches both apps because they share one calendar: Microsoft's Teams admin release notes describe the new calendar in Teams as "one unified calendar that works across new Outlook for Windows, Outlook on the web, Microsoft Places, and now Microsoft Teams". Nothing has to be switched on; the roadmap does not describe any change to single-click behaviour.

The roadmap status is Rolling out, with a target of April CY2026 and a release phase of General Availability. The record lists the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds and the Web platform. The release notes for Outlook for Windows (new), whose latest entry at the time of writing is dated December 4, 2026, do not list this feature.

## Why it matters

This is a productivity change for people who manage busy calendars, and for those moving from classic Outlook who expect to act on a block of events at once. It needs no configuration, and Microsoft documents no switch for it, so users get it as the rollout reaches their tenant.

The support angle is bulk change. A user who deletes or edits several meetings in one step can affect more events, and more attendees, than intended. Microsoft has not documented what a bulk delete does to meetings the user organised, for example whether each attendee receives a cancellation. Expect questions about missing or cancelled meetings, and make sure the help desk knows whether users can recover deleted items themselves.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers appointments and meetings already on the user's calendar surface. Microsoft has not said whether a selection can span a shared or delegated calendar shown beside the user's own.

**Security & identity**
- No change. The roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No automated action. Each bulk action is chosen by the user on the items they selected.

**Change & support**
- Shift+click selects a range, so one action can reach many events. The **Recover deleted items** setting in Outlook on the web mailbox policies decides whether users can view and recover items deleted from their Deleted Items folder in Outlook on the web and the new Outlook for Windows; with it disabled, the cmdlet reference says those items are still retained.
- The same calendar change appears in two apps, so adoption material and help desk scripts for Outlook and Teams need to describe it the same way.

## Cost and licensing

The page [Enable or disable user access to Outlook for Windows in Exchange Online](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook) states that to use any version of Outlook with a work or school mailbox, you need the correct Microsoft 365 or Office 365 licence. Multi-select is part of the calendar in that client, so it comes under that licence. Microsoft publishes no separate licence, meter or charge for this feature. The indirect cost is briefing help desk staff and users on bulk delete and bulk edit.

## Scope

- **Users:** people who use the calendar in the new Outlook for Windows or the Teams calendar, per the roadmap description. The record lists the platform as Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them. The release notes for Outlook for Windows (new) state that it "is currently not available in Azure Government".
- **Release:** General Availability, status Rolling out, target April CY2026.
- **Admin roles:** none to switch the feature on. Changing Outlook on the web mailbox policies needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Tell help desk staff that users of the new Outlook for Windows and the Teams calendar can select several events with Ctrl+click or Shift+click and act on them together.
- Check the **Recover deleted items** setting in the Outlook on the web mailbox policies assigned to your users, so the help desk knows whether users can recover deleted events themselves.

### At rollout
- Test a bulk delete of meetings with attendees in a test mailbox, from both Outlook and Teams, and record whether cancellations are sent.
- Add multi-select to new Outlook and Teams calendar adoption guidance, including that clicking outside the selection clears it.

### After rollout
- Watch help desk tickets for meetings deleted or changed in bulk by mistake.
- Check the release notes for Outlook for Windows (new) and Message center for documentation of which actions apply to a multi-selection.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-feature switch for selecting several calendar events at once</strong><br><small>Tenant</small><br><small class="controls__note">No mailbox policy setting, Set-OwaMailboxPolicy parameter or Teams policy for this behaviour is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can view and recover items deleted from the Deleted Items folder in Outlook on the web and new Outlook</strong><br><small>Group</small><br><small class="controls__note">Existing control, not specific to this feature. Enabled by default; with $false, items deleted from Deleted Items are still retained.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Recover deleted items <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -RecoverDeletedItemsEnabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows</strong><br><small>Group</small><br><small class="controls__note">Blocks the mailbox in the new Outlook for Windows as a whole, not this feature. The default is blank ($null), equivalent to $true.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns multi-select on or off at the time of writing (December 2026); it is part of the calendar in both apps. The two Outlook on the web mailbox policy controls in the table are existing controls and are not specific to this feature: **Recover deleted items** governs self-service recovery after a mistaken bulk delete, and *OneWinNativeOutlookEnabled* blocks mailboxes from the new Outlook for Windows as a whole. Changing either needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Open questions

- Which "common actions" apply to a multi-selection in each app (delete, categorise, move, copy, respond)? Watch the release notes for Outlook for Windows (new).
- Does deleting several meetings a user organised send a cancellation to every attendee, and is there a confirmation step? Watch Message center.
- Can a selection include events from shared or delegated calendars shown side by side?
- How does the roadmap's listing of GCC High and DoD square with the release notes' statement that Outlook for Windows (new) is currently not available in Azure Government?

<!-- rationale
risk: Low. Users act only on calendar items they can already open, and each bulk action is one they choose; the main exposure is deleting or changing several meetings by mistake.
cost: Low. It comes with the Microsoft 365 or Office 365 licence Outlook already needs; the only known cost is briefing the help desk and users. No separate price or meter is published.
impact: Low. The roadmap describes Ctrl+click and Shift+click selection gestures; single-click behaviour is not described as changing.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Cost and licensing; Governance guidance; Governance controls; rationale: risk / behaviour: Bulk deletion of selected appointments and meetings is an available action through this feature. | Found: Searched: "Outlook" "multi-select" calendar delete edit cancellation shared delegated; Outlook Teams calendar multiselect Ctrl Shift admin switch policy delete edit shared delegated calendar licensing price meter. Read cited release notes; the roadmap names only common actions. | Fix: Replace the support-risk sentence with 'A bulk action can affect more selected events than intended; the available actions are not documented.' Change the rollout test to 'If bulk deletion is offered, test it on meetings with attendees in a test mailbox, from both Outlook and Teams, and record whether cancellations are sent.' Replace 'bulk delete and bulk edit' with 'supported bulk actions', the After rollout ticket bullet with 'Watch help desk tickets for unintended results of bulk actions.', and the risk rationale's 'deleting or changing several meetings by mistake' with 'unintended results of bulk actions'. Replace 'Recover deleted items governs self-service recovery after a mistaken bulk delete' with 'Recover deleted items governs self-service recovery of items removed from Deleted Items'.
- [unsupported, major] Why it matters; Cost and licensing; Governance guidance: After rollout; rationale: risk / behaviour: Bulk editing of selected meetings is an available action through this feature. | Found: Searched: "Outlook" "multi-select" calendar delete edit cancellation shared delegated; "Outlook" "multiselect" "calendar". Read Outlook and Teams release notes; neither identifies bulk editing through this calendar selection feature. | Fix: Replace the support-risk sentence with 'A bulk action can affect more selected events than intended; the available actions are not documented.' Replace 'bulk delete and bulk edit' with 'supported bulk actions', the After rollout ticket bullet with 'Watch help desk tickets for unintended results of bulk actions.', and the risk rationale's 'deleting or changing several meetings by mistake' with 'unintended results of bulk actions'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Clouds; Open questions / availability: The cited Outlook release notes state that new Outlook for Windows is currently not available in Azure Government. | Found: Outlook for Windows (new) is currently not available in Azure Government. Please check the roadmap for any future announcements. | Fix: Keep the attributed release-notes statement and append: 'Microsoft separately documents a public preview of new Outlook for Windows for GCC High and DoD; this does not establish multi-select availability in that preview.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install, which states: 'New Outlook for Windows Public Preview gives organizations using the GCC High and DoD sovereign instances an early opportunity to validate the new Outlook experience'. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Recover deleted items is at Exchange admin center > Roles > Outlook web app policies > policy > Features > Manage features > Information management > Recover deleted items. | Found: Information management: ... Recover deleted items: If set to Enabled, users can view items that have been deleted from the Deleted Items folder and choose whether to recover them to the Deleted Items folder or to delete them permanently | Fix: In controls[1].ui.path and the rendered table use 'Roles > Outlook web app policies > policy > Details > Features > Manage features > Edit features > Information management > Recover deleted items'. The already-cited https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties documents the Details flyout, Features section, Manage features selection and Edit features flyout. The create page documents the final control. The omitted flyout names are headings, not missing choices. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy
-->
