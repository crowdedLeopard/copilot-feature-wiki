---
title: "Outlook: auto-mapped calendars appear automatically in new Outlook for Windows"
slug: "outlook-automatically-display-auto-mapped-calendars"
roadmapId: 415168
topic: "modern-work"
products: ["Outlook"]
summary: "Users who switch from classic Outlook to new Outlook for Windows see the calendars of mailboxes auto-mapped to them without adding them by hand. Admins should check who holds Full Access and tell delegates what to expect."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with plans that include the desktop versions of the Microsoft 365 apps, which Microsoft requires to use new Outlook for Windows with a work mailbox. Frontline licences are not supported in new Outlook."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","shared-mailboxes","delegation","exchange","migration"]
sources:
  - title: "Microsoft 365 Roadmap item 415168"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=415168"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Manage permissions for recipients in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    kind: "learn"
  - title: "How to remove automapping for a shared mailbox in Outlook for Microsoft 365"
    url: "https://learn.microsoft.com/outlook/troubleshoot/profiles-and-accounts/remove-automapping-for-shared-mailbox"
    kind: "learn"
  - title: "Add a shared mailbox as an additional account in Outlook Desktop"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/profiles-and-accounts/add-shared-mailbox-as-additional-account"
    kind: "learn"
  - title: "Implement shared folders and shared mailbox scenarios in an Outlook add-in"
    url: "https://learn.microsoft.com/office/dev/add-ins/outlook/delegate-access"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: ["outlook-teammates-calendars-in-left-nav-in-calendar","outlook-copilot-chat-available-in-shared-and-delegate-mailboxes"]
controls:
  - governs: "Which delegates hold Full Access on a mailbox, and so have it auto-mapped by default"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Auto-mapping follows individual grants only; a grant to a mail-enabled security group is not auto-mapped."
  - governs: "Whether a Full Access grant is auto-mapped into the delegate's Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All -AutoMapping $false"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "For an existing grant, remove Full Access and add it back with -AutoMapping $false. Not confirmed to govern the new Outlook calendar list."
  - governs: "Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Blocks new Outlook for those mailboxes entirely; existing control, not specific to this feature."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-26T22:50:58"
changes:
  - date: "2026-12-08"
    note: "New briefing: auto-mapped calendars in new Outlook for Windows, with the Full Access and AutoMapping controls that decide what delegates see."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected after the independent check: removed unsupported claims about earlier support calls and re-adding calendars, and changed the cost rating to low (admin time; no feature-specific price or meter is published)."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 45
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1946538ce2d3e827e70eac57b8d65564"
---

## What's changing

New Outlook for Windows now shows auto-mapped calendars automatically, so users who switch from classic Outlook keep seeing the calendars of mailboxes they were mapped to. The roadmap item states that users "will be able to automatically see their auto-mapped calendars when toggling from classic Outlook to the new".

Auto-mapping is an Exchange Online behaviour tied to the **Full Access** permission. Microsoft documents that, by default, the auto-mapping feature uses Autodiscover to open a mailbox in the delegate's Outlook profile when an administrator grants that delegate Full Access, and that it works only for individual users, not for groups. Microsoft's release notes for new Outlook for Windows list, under June 5, 2026, "Shared calendars assigned by your admin now appear automatically in your calendar list". The notes do not link that entry to this roadmap item, but they describe the same behaviour. Beyond that line, Microsoft Learn does not describe this feature at the time of writing (December 2026).

The roadmap item is **Launched**, with a target of May CY2026, for Desktop in the Worldwide (Standard Multi-Tenant) cloud, at General Availability.

## Why it matters

For organisations moving people from classic Outlook to new Outlook, auto-mapped calendars appear automatically when users switch to new Outlook. The calendars appear without anyone choosing them, and auto-mapping in Exchange Online follows individual Full Access grants, so the grants that exist today are the place to look before users switch.

That makes stale or broad Full Access grants more visible. An administrator account that holds Full Access to many mailboxes, or a former assistant who still holds it, may see those calendars appear once they use new Outlook. Tidying the grants before the switch is cheaper than handling the calls afterwards.

## Risk assessment

**Data exposure**
- The calendars that appear are in mailboxes the user can already open through a Full Access grant, which lets the delegate view, add and remove mailbox content. Nothing in the roadmap item adds access; the exposure is the existing grant, controlled in the Exchange admin center or with Add-MailboxPermission.

**Security & identity**
- No change: the roadmap item describes no new identity or sign-in behaviour.

**Autonomy & actions**
- No change: the feature displays calendars and takes no action on them.

**Change & support**
- Users with Full Access to many mailboxes may see a long calendar list. For classic Outlook, Microsoft documents that if a user has full access permission to many mailboxes, automapping might cause performance issues when Outlook starts; it has not said how new Outlook behaves in the same case.
- In new Outlook, shared mailboxes that an administrator maps are added as shared folders by default, so users cannot manage the shared mailbox's settings until they promote it to a full account. Expect questions from users who expected the classic layout.

## Cost and licensing

To use Outlook for Windows, classic or new, with a Microsoft 365 work mailbox, Microsoft requires a plan that includes the desktop versions of the Microsoft 365 apps ([Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options)). The same page states that users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook.

Microsoft publishes no separate licence, price or meter for this feature. The indirect cost is admin time to review Full Access grants and to communicate the change to delegates.

## Scope

- **Users:** people who use new Outlook for Windows and hold Full Access to another user's or a shared mailbox through an individual grant. Microsoft documents that auto-mapping does not work when Full Access is granted through a group.
- **Licences:** plans that include the Microsoft 365 desktop apps; frontline licences cannot be added to new Outlook.
- **Roles:** Microsoft states that only an Exchange admin can disable automapping.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop (new Outlook for Windows).
- **Prerequisite for shared mailboxes:** access to shared mailboxes in new Outlook is controlled by the Outlook on the web mailbox policy settings, not CAS mailbox settings.

## Governance guidance

### Before rollout
- List who holds Full Access on shared, executive and resource mailboxes with Get-MailboxPermission in Exchange Online PowerShell, since each individual grant is auto-mapped by default.
- Re-grant Full Access with -AutoMapping $false for accounts, such as admin accounts, that need access to many mailboxes but should not have them opened in Outlook.
- Remove Full Access grants that are no longer needed in the Exchange admin center under Mailbox Delegation.
- Check the OneWinNativeOutlookEnabled value on the Outlook on the web mailbox policy applied to shared mailboxes that users need in new Outlook.

### At rollout
- Tell delegates and shared mailbox users moving to new Outlook that calendars of mailboxes they hold Full Access to will appear in their calendar list.
- Explain that admin-mapped shared mailboxes appear as shared folders in new Outlook and must be promoted to a full account before users can manage their settings.
- Brief the service desk that turning auto-mapping off is an Exchange admin task: remove the Full Access grant and add it back with -AutoMapping $false.

### After rollout
- Investigate reports of missing calendars by checking whether Full Access was granted through a group, which auto-mapping does not follow.
- Review Full Access grants when staff change roles, so former delegates stop seeing calendars they no longer need.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which delegates hold Full Access on a mailbox, and so have it auto-mapped by default</strong><br><small>User</small><br><small class="controls__note">Auto-mapping follows individual grants only; a grant to a mail-enabled security group is not auto-mapped.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Read and manage (Full Access) › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Full Access grant is auto-mapped into the delegate's Outlook</strong><br><small>User</small><br><small class="controls__note">For an existing grant, remove Full Access and add it back with -AutoMapping $false. Not confirmed to govern the new Outlook calendar list.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All -AutoMapping $false</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows</strong><br><small>Group</small><br><small class="controls__note">Blocks new Outlook for those mailboxes entirely; existing control, not specific to this feature.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents auto-mapping in terms of Autodiscover and the delegate's Outlook profile, which is how classic Outlook works. It has not stated, at the time of writing (December 2026), that the AutoMapping value on a Full Access grant also decides which calendars new Outlook for Windows adds, so test with one delegate before relying on it. Microsoft documents two ways to stop a mailbox from being auto-mapped: assign Full Access with -AutoMapping $false, or assign it to a mail-enabled security group. To change an existing grant, remove the Full Access permission and add it back with automapping disabled. Roles: see the "Mailbox settings" and "Outlook on the web mailbox policies" entries in Feature permissions in Exchange Online. Setting OneWinNativeOutlookEnabled to $false blocks the mailboxes under that policy from new Outlook altogether; it is not a switch for this feature alone.

## Open questions

- Does the AutoMapping value on a Full Access grant govern which calendars new Outlook for Windows shows, or does new Outlook use another signal? Watch the Manage permissions for recipients page.
- Can a user hide or remove an auto-mapped calendar in new Outlook, and does it return the next time Outlook starts?
- Are secondary calendars in an auto-mapped mailbox shown, or only its main calendar?
- Will the behaviour reach GCC, GCC High and DoD tenants? The roadmap record lists only Worldwide; watch the roadmap item and Message center.

<!-- rationale
risk: Low. The calendars shown belong to mailboxes an administrator has already given the user Full Access to; the roadmap item describes a display change, not a new permission.
cost: Low. Reviewing Full Access grants and communicating the calendar-display change take admin time; Microsoft publishes no feature-specific price or meter.
impact: Medium. Delegates, assistants and shared mailbox users moving to new Outlook notice extra calendars in their calendar list; other users see no change.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: Roles sentence / role: The Mailbox settings and Outlook on the web mailbox policies entries in Feature permissions in Exchange Online identify the relevant permissions. | Found: | Mailbox settings | Organization Management <br> Recipient Management | | Outlook on thew web mailbox policies | Organization Management <br> Recipient Management | | Fix: Add 'Feature permissions in Exchange Online' at https://learn.microsoft.com/exchange/permissions-exo/feature-permissions to sources and link that title in the Governance controls Roles sentence. | Source: https://learn.microsoft.com/exchange/permissions-exo/feature-permissions
-->
