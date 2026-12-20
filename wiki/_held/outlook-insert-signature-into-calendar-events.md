---
title: "Outlook: insert a signature into calendar events in new Outlook for Windows and Outlook on the web"
slug: "outlook-insert-signature-into-calendar-events"
roadmapId: 422817
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and Outlook on the web can manually insert a signature into a calendar event, as in classic Outlook. The item is Launched; nothing is inserted unless a user chooses to, so admins mainly decide what to tell users."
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
action: "none"
licensing:
  model: "included"
  notes: "Comes with the licence needed to use Outlook: new Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives the web and mobile versions. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","exchange","powershell","email-signatures"]
sources:
  - title: "Outlook: Insert signature into calendar events"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=422817"
    kind: "roadmap"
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
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-05T00:00:11"
changes:
  - date: "2026-12-04"
    note: "First briefing for this roadmap item: the feature, its licence and the mailbox policy setting for signatures."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "a775c40b03c0c0147f0cd75ca5546cdc"
---

## What's changing

The roadmap item states that users can manually insert a signature into a calendar event, as they can in classic Outlook. The item is tagged for new Outlook for Windows, and the record lists the Desktop and Web platforms. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap describes a manual action taken while composing an event. It does not say that a signature is added to events automatically, and it says nothing about events created before the change.

The roadmap record lists the item as **Launched**, with a target of April CY2026, release phases General Availability and Preview, and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This closes a gap for people moving from classic Outlook, who could already insert a signature into a calendar event. Expect a small number of questions from those users rather than any change in how most people work, because, on the roadmap's description, a signature appears in an event only when a user chooses to insert one.

The content of a signature (name, job title, phone numbers, sometimes a disclaimer or image) will now travel in event invitations, including those sent to external attendees. Organisations that already turn signatures off for some users through an Outlook on the web mailbox policy should confirm that the setting also removes the option from calendar events, because Microsoft's pages describe it in terms of Outlook on the web and email signatures.

## Risk assessment

**Data exposure**
- A signature inserted into an event goes out with the event's details. This is content users already put into email; the roadmap describes no new data source. The SignaturesEnabled setting on the user's Outlook on the web mailbox policy decides whether signatures are available in Outlook on the web.

**Security & identity**
- No change described: the roadmap describes a manual insert by the user composing the event.

**Autonomy & actions**
- No change: the roadmap describes a manual action, with nothing inserted on the user's behalf.

**Change & support**
- Users whose signatures are turned off by policy may ask why the option does or does not appear on events; confirm the behaviour in a pilot mailbox before answering.
- The record lists both General Availability and Preview, so some users may see the option before others.

## Cost and licensing

**Licence.** The feature sits inside Outlook, so it takes Outlook's licence. *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan gives the web and mobile versions of Outlook.

**Meter and caps.** Microsoft publishes no separate licence, meter or charge for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to check the signature setting on mailbox policies, and a short note to users.

## Scope

- **Users:** people using new Outlook for Windows (the roadmap's #newoutlookforwindows tag) and Outlook on the web; the record lists the Desktop and Web platforms. New Outlook for Windows supports Microsoft 365 work and school accounts (Exchange Online).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Rollout:** status Launched, target April CY2026, release phases General Availability and Preview.
- **Roles:** changing Outlook on the web mailbox policies needs the permissions listed under the "Outlook on the web mailbox policies" entry in *Feature permissions in Exchange Online*.
- **Classic Outlook:** the roadmap compares the feature with classic Outlook but does not change it.

## Governance guidance

### Before rollout
- Check the **Email signature** setting on OwaMailboxPolicy-Default and on every custom Outlook on the web mailbox policy (Exchange admin center > Roles > Outlook web app policies), since that setting decides whether signatures are available in Outlook on the web.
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
impact: Low. Nothing changes until a user chooses to insert a signature into an event; users moving from classic Outlook, where they already did this, are the ones likely to look for it.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; Why it matters; Risk assessment: Autonomy & actions; rationale: impact / default: Nothing is inserted into an event unless a user chooses to insert a signature. | Found: Searched: Outlook calendar event signature automatically added default insert signature meeting 422817 administrator; opened Outlook signature help, policy-management, Set-MailboxMessageConfiguration and new Outlook release notes. None states manual insertion is the only mechanism for this feature. | Fix: Replace the summary's 'nothing is inserted unless a user chooses to' with 'the roadmap describes manual insertion'. Replace Why it matters' 'a signature appears in an event only when a user chooses to insert one' with 'users can choose to insert a signature manually'. Remove 'with nothing inserted on the user's behalf' from Autonomy & actions. Replace the impact rationale's first sentence with 'Low. The roadmap describes a capability users can choose to use manually.' Keep defaultState user-opt-in for that capability; do not claim that the roadmap rules out automatic insertion.
- [unsupported, major] Scope: Classic Outlook / behaviour: The change does not alter classic Outlook. | Found: Searched: Outlook 422817 insert signature calendar events classic Outlook unchanged. Read the roadmap, new Outlook release notes, signature help and classic-policy mapping; they establish the comparison with classic Outlook, not an explicit guarantee that classic Outlook is unchanged. | Fix: Replace 'the roadmap compares the feature with classic Outlook but does not change it' with 'the roadmap compares the feature with classic Outlook, where users can already insert a signature into a calendar event'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Email signatures can contain contact information, text and images. | Found: Email signatures create professional consistency across your business communications and ensure recipients have your contact information in every message. Your signature can include text, links, pictures, and images (such as your handwritten signature or a logo). | Fix: Add https://support.microsoft.com/en-us/office/create-and-add-an-email-signature-in-outlook-8ee5d4f4-68fd-464a-a1c1-0e1c80bb27f2 to sources for the explanation of signature content. | Source: https://support.microsoft.com/en-us/office/create-and-add-an-email-signature-in-outlook-8ee5d4f4-68fd-464a-a1c1-0e1c80bb27f2
- [supported, minor] Why it matters; Risk assessment: Data exposure; Governance guidance / behaviour: Content inserted into an event accompanies invitations sent to its attendees. | Found: When you create an event that includes attendees, the server sends invitations to all attendees. This ensures consistency between the organizer's and attendees' views of the event and can't be configured. | Fix: Add https://learn.microsoft.com/graph/api/user-post-events?view=graph-rest-1.0 to sources for the statement that event content accompanies invitations to attendees. | Source: https://learn.microsoft.com/graph/api/user-post-events?view=graph-rest-1.0
-->
