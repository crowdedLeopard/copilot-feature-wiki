---
title: "Outlook: insert a signature into calendar events in new Outlook for Windows and Outlook on the web"
slug: "outlook-insert-signature-into-calendar-events"
roadmapId: 422817
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and Outlook on the web can manually insert a signature into a calendar event, as in classic Outlook. The item is Launched; the roadmap describes manual insertion, so admins mainly decide what to tell users."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Comes with the licence needed to use Outlook: new Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives the web and mobile versions. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","exchange","powershell","email-signatures"]
sources:
  - title: "Outlook: Insert signature into calendar events"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=422817"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Apply or remove mailbox policies for Outlook on the web and the new Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Supported accounts in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Create and add an email signature in Outlook"
    url: "https://support.microsoft.com/en-us/office/create-and-add-an-email-signature-in-outlook-8ee5d4f4-68fd-464a-a1c1-0e1c80bb27f2"
    kind: "docs"
  - title: "Create event"
    url: "https://learn.microsoft.com/graph/api/user-post-events?view=graph-rest-1.0"
    kind: "learn"
  - title: "event resource type"
    url: "https://learn.microsoft.com/graph/api/resources/event?view=graph-rest-1.0"
    kind: "learn"
  - title: "Share Microsoft 365 calendars with external users"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/share-calendars-with-external-users?view=o365-worldwide"
    kind: "learn"
videos: []
related: ["outlook-insert-graphic","outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments"]
controls:
  - governs: "Whether signatures are available to users in Outlook on the web and new Outlook for Windows"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > User experience > Email signature"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -SignaturesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Applies to mailboxes assigned the policy. Learn does not say whether it also removes the insert option from calendar events. Changes can take up to 60 minutes."
  - governs: "Which Outlook on the web mailbox policy, and so which signature setting, applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "OwaMailboxPolicy-Default is applied to all user mailboxes; a mailbox can have only one policy."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-28"
roadmapModified: "2026-11-05T00:00:11"
changes:
  - date: "2026-12-04"
    note: "First briefing for this roadmap item: the feature, its licence and the mailbox policy setting for signatures."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected the statements that nothing is inserted unless a user chooses to and that classic Outlook is unchanged; both now give only the roadmap's description. Added sources for signature content and event invitations."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 53 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-28"
    note: "Corrected the statement that Learn does not describe the feature: Microsoft's Targeted Release notes (May 22, 2026) document inserting a signature from the compose editor. Reworded the preview bullet, expanded the policy path, set action to review and confidence to medium."
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-28"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "0af0b5c4a0409006ada251e590dffdf0"
---

## What's changing

The roadmap item states that users can manually insert a signature into a calendar event, as they can in classic Outlook. The item is tagged for new Outlook for Windows, and the record lists the Desktop and Web platforms. Microsoft's [Targeted Release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted) for May 22, 2026 state that users can insert their email signature into calendar events from the compose editor.

The roadmap describes manual insertion; Microsoft's Targeted Release notes place it in the compose editor. It does not say that a signature is added to events automatically, and it says nothing about events created before the change.

The roadmap record lists the item as **Launched**, with a target of April CY2026, release phases General Availability and Preview, and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This closes a gap for people moving from classic Outlook, who could already insert a signature into a calendar event. Expect a small number of questions from those users rather than any change in how most people work, because, on the roadmap's description, users can choose to insert a signature manually.

The content of a signature (name, job title, phone numbers, sometimes a disclaimer or image) will now travel in event invitations, including those sent to external attendees. Organisations that already turn signatures off for some users through an Outlook on the web mailbox policy should confirm that the setting also removes the option from calendar events, because Microsoft's pages describe it in terms of Outlook on the web and email signatures.

## Risk assessment

**Data exposure**
- A signature inserted into an event goes out with the event's details. This is content users already put into email; the roadmap describes no new data source. The SignaturesEnabled setting on the user's Outlook on the web mailbox policy decides whether signatures are available in Outlook on the web.

**Security & identity**
- No change described: the roadmap describes a manual insert by the user composing the event.

**Autonomy & actions**
- No change: the roadmap describes a manual action.

**Change & support**
- Users whose signatures are turned off by policy may ask why the option does or does not appear on events; confirm the behaviour in a pilot mailbox before answering.
- The record lists both General Availability and Preview; it does not explain which parts of the feature remain in preview.

## Cost and licensing

**Licence.** The feature sits inside Outlook, so it takes Outlook's licence. *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan gives the web and mobile versions of Outlook.

**Meter and caps.** Microsoft publishes no separate licence, meter or charge for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to check the signature setting on mailbox policies, and a short note to users.

## Scope

- **Users:** people using new Outlook for Windows (the roadmap's #newoutlookforwindows tag) and Outlook on the web; the record lists the Desktop and Web platforms. New Outlook for Windows supports Microsoft 365 work and school accounts (Exchange Online).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Rollout:** status Launched, target April CY2026, release phases General Availability and Preview.
- **Roles:** changing Outlook on the web mailbox policies needs the permissions listed under the "Outlook on the web mailbox policies" entry in *Feature permissions in Exchange Online*.
- **Classic Outlook:** the roadmap compares the feature with classic Outlook, where users can already insert a signature into a calendar event.

## Governance guidance

### Before rollout
- Check the **Email signature** setting on OwaMailboxPolicy-Default and on every custom Outlook on the web mailbox policy (Exchange admin center > Roles > Outlook web app policies > policy > Features > Manage features > User experience > Email signature), since that setting decides whether signatures are available in Outlook on the web.
- Decide whether any group of users should not use signatures, and assign those mailboxes a policy with SignaturesEnabled set to $false.

### At rollout
- Tell users of new Outlook for Windows and Outlook on the web that they can insert a signature into a calendar event, and ask them to check what their signature reveals before using it in invitations to people outside the organisation.
- Allow up to 60 minutes after changing a mailbox policy before testing the result.

### After rollout
- Test, in a pilot mailbox whose policy has SignaturesEnabled set to $false, whether the option to insert a signature still appears when composing a calendar event, and record the result for the service desk.
- Confirm each policy's setting with Get-OwaMailboxPolicy -Identity "<Policy Name>" after any change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether signatures are available to users in Outlook on the web and new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Applies to mailboxes assigned the policy. Learn does not say whether it also removes the insert option from calendar events. Changes can take up to 60 minutes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › User experience › Email signature <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -SignaturesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy, and so which signature setting, applies to a mailbox</strong><br><small>User</small><br><small class="controls__note">OwaMailboxPolicy-Default is applied to all user mailboxes; a mailbox can have only one policy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to signatures in calendar events at the time of writing (December 2026). The nearest control is the signature setting on the Outlook on the web mailbox policy. The Set-OwaMailboxPolicy reference describes SignaturesEnabled as enabling or disabling "the use of signatures in Outlook on the web", with $true the default; the new Outlook policy page describes the same setting as preventing users from manually creating email signatures. Whether it removes the insert option from calendar events is not documented, so test it before relying on it.

Most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so they cannot be enabled on one client but not the other. Every Exchange Online organisation has a default policy, OwaMailboxPolicy-Default, applied to all user mailboxes, and a mailbox can have only one policy. Policy changes might take up to 60 minutes to take effect. For classic Outlook, Microsoft maps the L_DisableSignatures policy to SignaturesEnabled in new Outlook.

## Open questions

- Does setting SignaturesEnabled to $false remove the option to insert a signature into calendar events in new Outlook for Windows and Outlook on the web, or only signatures in email? Watch the Set-OwaMailboxPolicy reference.
- Can users set a signature to be added to new events by default, or is insertion manual only, as the roadmap describes? Watch Microsoft's Outlook signature help pages.
- Which parts of the feature are still in preview, given that the record lists both General Availability and Preview? Watch Message center.
- Will the feature reach the US Government clouds, which the record does not list? Watch the roadmap item.

<!-- rationale
risk: Low. The roadmap describes a manual action a user takes while composing an event, and the Outlook on the web mailbox policy setting SignaturesEnabled already decides whether signatures are available in Outlook on the web.
cost: Low. The only cost the sources show is the time to tell users. Outlook's own licence applies, and Microsoft has published no separate licence or meter for this feature.
impact: Low. The roadmap describes a capability users can choose to use manually. Users moving from classic Outlook, where they already did this, are the ones likely to look for it.
-->
