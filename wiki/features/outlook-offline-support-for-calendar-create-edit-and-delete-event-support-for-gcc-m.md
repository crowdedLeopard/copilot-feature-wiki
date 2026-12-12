---
title: "Outlook: create, edit and delete calendar events offline in new Outlook for Windows (GCC)"
slug: "outlook-offline-support-for-calendar-create-edit-and-delete-event-support-for-gcc-m"
roadmapId: 490060
topic: "modern-work"
products: ["Outlook"]
summary: "GCC users of new Outlook for Windows will be able to create, edit and delete calendar events with no internet connection. No new admin control is documented; the existing offline policy turns offline use on or off as a whole."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says using the new or classic Outlook for Windows desktop app with a Microsoft 365 organisational address needs a plan that includes the desktop Microsoft 365 apps. Nothing specific to offline calendar editing is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","exchange","admin-controls","outlook-offline","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 490060"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490060"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Develop Outlook add-ins for the new Outlook on Windows"
    url: "https://learn.microsoft.com/office/dev/add-ins/outlook/one-outlook"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: ["outlook-offline-settings-days-of-email-to-save-admin-policy","outlook-1-year-and-2-year-options-for-email-sync-window-offline-settings","outlook-new-outlook-for-windows-for-gcc-h-and-dod"]
controls:
  - governs: "Whether new Outlook for Windows can be used offline at all (existing control)"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Details > Access > Manage access > Edit access > Offline access"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -OfflineEnabledWin $false"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Existing control: allows or blocks offline use of new Outlook as a whole, for mailboxes the policy is assigned to. It does not separate calendar editing from other offline use."
  - governs: "Separate switch for creating, editing and deleting calendar events offline"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for offline calendar editing alone at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-10-27T23:15:26"
changes:
  - date: "2026-12-09"
    note: "First briefing for this item: offline create, edit and delete of calendar events in new Outlook for Windows for GCC, with the existing offline policy as the only documented control."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 42 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 48 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 45
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "098e4392a0d81901e5a177d32ab9ec4e"
---

## What's changing

Microsoft plans to let users of new Outlook for Windows in GCC create, edit and delete events in their calendar while they are not connected to the internet. The roadmap item describes this as more offline functionality in new Outlook for Windows; its title calls the cloud GCC-M, and the record lists GCC.

Microsoft Learn does not describe this GCC release yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say how changes made offline are sent once the device reconnects, how meeting invitations created offline are handled, or what happens when an event changed offline was also changed elsewhere.

For background, new Outlook for Windows already works offline once the offline setting is turned on: Microsoft's add-in documentation says users "can continue to access your emails and calendar if you lose internet connection". The worldwide release notes for 13 February 2026 say "We have added the ability to delete and cancel calendar events while you are offline." At the time of writing (December 2026), the release notes for new Outlook in Government Cloud Channels list offline RSVP to calendar events (7 November 2025) but no entry for creating, editing or deleting events offline; the latest entry, dated 4 December 2026, lists only fixes.

The record lists the item as In development, targeted for January CY2026, for Desktop in GCC, with a General Availability release phase. That target month has passed while the status still reads In development, and the record was last modified on 27 October 2025, so treat the date as out of step with the item.

## Why it matters

Users will be able to change their calendar on a device with no connection, including cancelling or editing meetings that other people attend. Microsoft has not described how or when those changes reach the mailbox and the attendees, so the main work is confirming that behaviour in a pilot and telling users and the helpdesk what to expect.

Microsoft has not stated what happens on arrival: whether every user with offline mode on gets the new calendar actions, or whether anything must be switched on. No source says existing behaviour changes for people who do not use offline mode. Organisations that already block offline use of new Outlook through their Outlook on the web mailbox policy should confirm that policy still applies to the new calendar actions.

## Risk assessment

**Data exposure**

- New Outlook keeps mail and calendar available on the device when the offline setting is on; the roadmap adds the ability to change calendar events there. Microsoft has not documented any new data stored or reached by this change. The `OfflineEnabledWin` mailbox policy setting allows or blocks offline use of new Outlook as a whole (row 1 of the table).

**Security & identity**

- No change documented: the user acts on their own calendar under their existing sign-in.

**Autonomy & actions**

- Microsoft has not described how changes made offline are sent once the device reconnects. Microsoft's add-in documentation says that when new Outlook starts with no internet connection, event-based add-ins can't activate when the event they handle occurs. Organisations that rely on an event-based add-in to check meeting invitations before they are sent should confirm how invitations created offline are treated; the documented `OnSendAddinsEnabled` safeguard is described for outgoing messages.

**Change & support**

- Users who edit or cancel a meeting offline may expect attendees to see it at once. Expect helpdesk questions about when offline changes appear to others, and about events changed elsewhere in the meantime; Microsoft has not described either case.

## Cost and licensing

**Licence.** "Understand licensing in new Outlook for Windows" says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. Offline calendar editing is a capability of that app, and nothing specific to it is published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to check the offline policy, and helpdesk and communication time while users learn how offline calendar changes sync.

## Scope

- **Users:** people in GCC tenants who use new Outlook for Windows with its offline setting turned on.
- **Clouds:** GCC, as the record lists it; the roadmap title says GCC-M. The Government Cloud Channels release notes say new Outlook for Windows "is currently scoped to GCC".
- **Platforms:** Desktop (new Outlook for Windows).
- **Licence:** a plan that includes the desktop Microsoft 365 apps.
- **Policy:** mailboxes whose Outlook on the web mailbox policy blocks offline use (`OfflineEnabledWin`) cannot use new Outlook offline.
- **Rollout:** In development, targeted for January CY2026; rollout mechanics are not yet published.

## Governance guidance

### Before rollout

- Check which Outlook on the web mailbox policies allow offline use of new Outlook for Windows (`OfflineEnabledWin`), and decide whether that still fits now that users can change calendar events offline.
- Confirm with owners of any event-based add-in that checks meeting invitations how the add-in behaves when new Outlook starts offline.
- Pilot offline create, edit and cancel with a few GCC users once it arrives, and note when attendees see the changes, so the helpdesk can answer questions.

### At rollout

- Watch the Government Cloud Channels release notes for new Outlook for Windows for the entry that announces offline create, edit and delete for calendar events.
- Tell users of new Outlook who travel or work with poor connections that they can create, edit and delete events offline, and what the pilot showed about when others see the changes.

### After rollout

- Review helpdesk tickets about meetings that changed late or conflicted, and feed the patterns into user guidance.
- Recheck the mailbox policy assignments for groups that should not keep mail and calendar data on their devices.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether new Outlook for Windows can be used offline at all (existing control)</strong><br><small>Group</small><br><small class="controls__note">Existing control: allows or blocks offline use of new Outlook as a whole, for mailboxes the policy is assigned to. It does not separate calendar editing from other offline use.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Details › Access › Manage access › Edit access › Offline access <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -OfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for creating, editing and deleting calendar events offline</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for offline calendar editing alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to offline calendar editing at the time of writing (December 2026); the existing offline policy turns offline use of new Outlook on or off as a whole. The setting lives in Outlook on the web mailbox policies, which apply to the mailboxes they are assigned to. In Exchange Online the default policy is named OwaMailboxPolicy-Default, and changes to these policies might take up to 60 minutes to take effect. Running the cmdlet needs Exchange Online permissions for Outlook on the web mailbox policies.

## Open questions

- Will offline create, edit and delete for calendar events reach every GCC user who has offline mode on, or does anything have to be enabled? Watch the Government Cloud Channels release notes for new Outlook.
- With the January CY2026 target passed and the status still In development, when does Microsoft now expect the GCC release? Watch the roadmap item and Message center.
- How does new Outlook resolve an event changed offline that was also changed by another attendee or a delegate before reconnection?
- Do meeting invitations and cancellations created offline pass through event-based compliance add-ins when the device reconnects?

<!-- rationale
risk: Low. The change extends offline mode that new Outlook already offers, to the user's own calendar actions; Microsoft documents no new data access, and the existing Exchange Online mailbox policy can block offline use altogether.
cost: Low. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, which users of it already hold; the only added cost the sources show is helpdesk and communication time.
impact: Medium. Calendar users of new Outlook for Windows in GCC who work without a connection notice it; people who only use Outlook online see no change.
-->

<!-- verifier-findings (2026-12-12, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The user performs this GCC release's offline calendar actions under their existing sign-in. | Found: Searched: 'new Outlook offline calendar sign-in authentication'; 'new Outlook offline calendar reconnect invitations conflict authentication data'. Read roadmap, add-in offline guidance and How to work offline; none states the sign-in mechanism for this GCC release. | Fix: Replace the Security & identity bullet with 'No identity or authentication change is documented for this release.'
- [unsupported, major] Why it matters; Risk assessment: Change & support; Governance guidance: Before rollout / behaviour: This GCC release includes offline cancellation of meetings attended by other people. | Found: Searched: 'offline calendar GCC cancellation invitations'; 'new Outlook offline calendar create edit delete GCC'. Read roadmap and both release notes; cancellation is stated only in worldwide notes, not for this GCC release. | Fix: Replace 'including cancelling or editing meetings that other people attend' with 'as the roadmap describes for calendar events'. Replace 'Users who edit or cancel a meeting offline may expect attendees to see it at once' with 'Users may expect offline calendar changes to be visible to others at once'. In the pilot bullet, replace 'create, edit and cancel' with 'create, edit and delete'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: worldwide release-note background / behaviour: The worldwide release notes for 13 February 2026 announce offline deletion of calendar events. | Found: February 13, 2026: We have added the ability to delete and cancel calendar events while you are offline. | Fix: After the worldwide release-note sentence, add: 'Microsoft Support still lists create, update and delete of single calendar events as upcoming, marked Targeted Release, so its availability description differs from the worldwide release notes.' Add https://support.microsoft.com/office/2460e4a8-16c7-47fc-b204-b1549275aac9 to sources. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [supported, minor] What's changing: Government Cloud Channels background / date: The briefing's 9 December writing-time snapshot names 4 December 2026 as the latest Government Cloud Channels release-note entry. | Found: December 11, 2026: Various fixes to functionality and performance. December 4, 2026: Various fixes to functionality and performance. | Fix: Refresh the explicitly writing-time snapshot, which predates the new entry: replace 'the latest entry, dated 4 December 2026, lists only fixes' with 'as of 12 December 2026, the latest entry, dated 11 December 2026, lists only fixes'. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc
- [supported, minor] controls[0].scope and note; Governance controls; Governance guidance: After rollout / applicability: Outlook on the web mailbox policies apply to the mailboxes assigned to them and affect new Outlook for Windows. | Found: A mailbox can only have one Outlook on the web mailbox policy applied to it. You can create different policies for different types of users ... All mailbox policies set for Outlook on the web will also affect new Outlook for Windows. | Fix: Add https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies to sources for the mailbox-assignment scope. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies
- [contradicted, minor] front matter: action; Why it matters / consistency: Prepare is the action rating despite an unknown arrival default and no sourced change to existing behaviour. | Found: action: "prepare"; defaultState: "unknown"; "Microsoft has not stated what happens on arrival"; "No source says existing behaviour changes for people who do not use offline mode." | Fix: Set action to 'review': the scale assigns review to a new optional capability whose default is unknown when no source says existing behaviour changes. Retain the pilot and communication advice.
-->
