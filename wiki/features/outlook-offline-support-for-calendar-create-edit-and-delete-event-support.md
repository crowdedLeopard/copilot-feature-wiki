---
title: "Outlook: create, edit and delete calendar events offline in new Outlook for Windows"
slug: "outlook-offline-support-for-calendar-create-edit-and-delete-event-support"
roadmapId: 490059
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can create, edit and delete calendar events with no internet connection. No separate admin switch is documented; the existing offline mailbox policy allows or blocks offline use as a whole."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn says using the new or classic Outlook for Windows desktop app with a Microsoft 365 organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps. Nothing specific to offline calendar editing is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","outlook-offline","outlook-mailbox-policies"]
sources:
  - title: "Microsoft 365 Roadmap 490059"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490059"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Develop Outlook add-ins for the new Outlook on Windows"
    url: "https://learn.microsoft.com/office/dev/add-ins/outlook/one-outlook"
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
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: ["outlook-offline-support-for-calendar-create-edit-and-delete-event-support-for-gcc-m","outlook-mailbox-policies","outlook-offline-settings-days-of-email-to-save-admin-policy","outlook-add-attachments-while-offline-in-the-new-outlook-for-windows","outlook-1-year-and-2-year-options-for-email-sync-window-offline-settings"]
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
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-18T00:00:38"
changes:
  - date: "2026-12-12"
    note: "First briefing for this item: offline create, edit and delete of calendar events in new Outlook for Windows, with the existing offline mailbox policy as the only documented control."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 34 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "1bce37d8e1ccbb492b106a34e621987a"
---

## What's changing

The roadmap item states that users of new Outlook for Windows can create, edit and delete events in their calendar when they are not connected to the internet. Microsoft describes it as more offline functionality in new Outlook for Windows.

Microsoft Learn does not describe this feature on a page of its own, so what follows about its behaviour is the roadmap's description. For background, Microsoft's add-in documentation says that when you turn on the offline setting in new Outlook on Windows, "you can continue to access your emails and calendar if you lose internet connection", and that Outlook add-ins aren't available when offline. Microsoft has not described how changes made offline are sent once the device reconnects, or what happens when an event changed offline was also changed elsewhere.

The record and the release notes do not fully agree. The release notes for new Outlook for Windows, dated 13 February 2026, say: "We have added the ability to delete and cancel calendar events while you are offline." At the time of writing (December 2026), neither the standard nor the Targeted Release notes for new Outlook list an entry for creating or editing calendar events offline.

The record lists the item as Launched, with a target of September CY2025, for Desktop in Worldwide (Standard Multi-Tenant), with General Availability and Targeted Release phases.

## Why it matters

Users can now change their calendar on a device with no connection, as the roadmap describes for calendar events, and the release notes add cancelling events offline. Microsoft has not described how or when those changes reach the mailbox and the attendees, so the work for a service owner is confirming that behaviour with a few users and telling users and the helpdesk what to expect.

Microsoft has not stated what happens on arrival: whether every user with the offline setting on gets the calendar actions, or whether anything must be switched on. No source says existing behaviour changes for people who do not use offline mode. Organisations that already block offline use of new Outlook through an Outlook on the web mailbox policy can expect the same policy to keep governing it, since Microsoft documents OfflineEnabledWin as allowing or blocking offline use of new Outlook.

## Risk assessment

**Data exposure**

- New Outlook keeps mail and calendar available when the offline setting is on; this change adds the ability to change calendar events there. Microsoft documents no new data stored or reached by it. The OfflineEnabledWin mailbox policy setting allows or blocks offline use of new Outlook as a whole (row 1 of the table).

**Security & identity**

- No identity or authentication change is documented for this feature.

**Autonomy & actions**

- Microsoft's add-in documentation says that when new Outlook starts with no internet connection, event-based add-ins can't activate when the event they handle occurs. Its documented safeguard, the OnSendAddinsEnabled mailbox policy, is described for outgoing messages. Organisations that rely on an event-based add-in to check meeting invitations before they are sent should confirm how invitations and cancellations made offline are treated.

**Change & support**

- Users may expect offline calendar changes to be visible to others at once. Expect helpdesk questions about when offline changes appear to attendees and about events changed elsewhere in the meantime; Microsoft has not described either case.

## Cost and licensing

**Licence.** "Understand licensing in new Outlook for Windows" says, for single account scenarios, that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. Offline calendar editing is a capability of that app, and nothing specific to it is published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to check which mailbox policies allow offline use, and helpdesk and communication time while users learn how offline calendar changes sync.

## Scope

- **Users:** people who use new Outlook for Windows with its offline setting turned on.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Platforms:** Desktop (new Outlook for Windows).
- **Licence:** a plan that includes the desktop versions of the Microsoft 365 apps.
- **Policy:** mailboxes whose Outlook on the web mailbox policy blocks offline use (OfflineEnabledWin) cannot use new Outlook offline.
- **Rollout:** Launched, with General Availability and Targeted Release phases; target September CY2025.

## Governance guidance

### Before rollout

- Check which Outlook on the web mailbox policies allow offline use of new Outlook for Windows (OfflineEnabledWin, or Offline access in the Exchange admin center), and decide whether that still fits now that users can change calendar events offline.
- Confirm with owners of any event-based add-in that checks meeting invitations how the add-in behaves when new Outlook starts offline.
- Test offline create, edit and delete with a few users, and note when attendees see the changes.

### At rollout

- Tell users of new Outlook who travel or work with poor connections that they can change calendar events offline, and what the test showed about when others see the changes.
- Brief the helpdesk on how offline calendar changes sync, using the test results.

### After rollout

- Review helpdesk tickets about meetings that changed late or conflicted, and feed the patterns into user guidance.
- Watch the release notes for new Outlook for Windows for entries on creating and editing events offline.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether new Outlook for Windows can be used offline at all (existing control)</strong><br><small>Group</small><br><small class="controls__note">Existing control: allows or blocks offline use of new Outlook as a whole, for mailboxes the policy is assigned to. It does not separate calendar editing from other offline use.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Details › Access › Manage access › Edit access › Offline access <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -OfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for creating, editing and deleting calendar events offline</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for offline calendar editing alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to offline calendar editing at the time of writing (December 2026); the OfflineEnabledWin setting allows or blocks offline use of new Outlook as a whole. It lives in Outlook on the web mailbox policies, and Microsoft says most mailbox policies apply to both Outlook on the web and new Outlook for Windows. Changing these policies needs the permissions listed under the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Open questions

- Does offline create and edit of calendar events reach every user who has the offline setting on, or does anything have to be enabled? Watch the release notes for new Outlook for Windows.
- Why do the release notes list only deleting and cancelling events offline while the roadmap item, marked Launched, also names creating and editing?
- How does new Outlook resolve an event changed offline that was also changed by an attendee or a delegate before reconnection?
- Do meeting invitations and cancellations made offline pass through event-based compliance add-ins when the device reconnects?

<!-- rationale
risk: Low. The change extends offline mode that new Outlook already offers to the user's own calendar actions, and the Exchange Online mailbox policy setting OfflineEnabledWin can block offline use altogether.
cost: Low. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, which its users already hold; the only added cost the sources show is helpdesk and communication time.
impact: Medium. Calendar users of new Outlook for Windows who work without a connection notice it; people who only use Outlook online see no change.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Why it matters; Governance guidance / record: The roadmap describes creating calendar events offline in new Outlook for Windows. | Found: You will now be able to create, edit, and delete events in your calendar when not connected to the internet. | Fix: Add to What's changing: 'Microsoft Support also differs from the launched roadmap record: its How to work offline in Outlook for Windows page lists "Create, update, and delete calendar events (single event) (Targeted Release)" among capabilities not currently available offline.' Add https://support.microsoft.com/office/2460e4a8-16c7-47fc-b204-b1549275aac9 to sources. Preserve the roadmap attribution and existing release-note discrepancy.
- [supported, minor] controls[0].scope; controls[0].note; Governance controls table / applicability: Mailbox policies govern assigned mailboxes and can differ between groups of users. | Found: A mailbox can only have one Outlook on the web mailbox policy applied to it. You can create different policies for different types of users in your Exchange Online organization. | Fix: Add https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies to sources to support controls[0].scope and its assigned-mailbox note. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies
- [unsupported, minor] rationale: impact / behaviour: People who only use Outlook online see no change. | Found: Searched: new Outlook offline calendar create edit delete events; read roadmap, both release notes, one-outlook and Support offline article. No passage guarantees unchanged behaviour for online-only users; the body correctly uses the narrower absence formulation. | Fix: Replace 'people who only use Outlook online see no change' with 'no source says existing behaviour changes for people who do not use offline mode'.
-->
