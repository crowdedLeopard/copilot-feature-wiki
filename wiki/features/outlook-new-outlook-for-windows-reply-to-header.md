---
title: "Outlook: Reply to field for choosing where replies go in new Outlook for Windows"
slug: "outlook-new-outlook-for-windows-reply-to-header"
roadmapId: 483487
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can add a Reply to field when composing, so replies go to one or more other addresses. It is optional per message; Microsoft documents no admin switch for it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included with new Outlook for Windows. For single-account use with a Microsoft 365 organisational address, a plan including desktop Microsoft 365 apps is required. With a qualifying licence on any account in the app, secondary accounts such as Business Basic or E1 can also be added. Nothing specific to the Reply to field is published."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","new-outlook","exchange","mail-flow-rules"]
sources:
  - title: "Microsoft 365 Roadmap 483487"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483487"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Manage mail flow rules in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules"
    kind: "learn"
  - title: "Mail flow rule conditions and exceptions (predicates) in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/conditions-and-exceptions"
    kind: "learn"
  - title: "Mail flow rule actions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/mail-flow-rule-actions"
    kind: "learn"
  - title: "Detecting or acting on outgoing messages by the value of a message header, such as a reply address (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether users can add a Reply to address in new Outlook for Windows"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this field at the time of writing (December 2026)."
  - governs: "Detecting or acting on outgoing messages by the value of a message header, such as a reply address"
    scope: "tenant"
    ui:
      surface: "Exchange admin center"
      path: "Mail flow > Rules > Add a rule > Create a new rule > Set rule conditions > Apply this rule if > A message header > matches these text patterns"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/conditions-and-exceptions"
    api:
      kind: "powershell"
      call: "New-TransportRule -Name <rule name> -HeaderMatchesMessageHeader <header name> -HeaderMatchesPatterns <regular expressions>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps"
    note: "General Exchange Online control, not specific to this feature. Confirm the header name from a test message. The rule also needs an action, such as blocking or notifying."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-12"
    note: "New briefing: the Reply to field in new Outlook for Windows, its licensing, the lack of an admin setting and the mail flow rule that can act on it."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 35 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: removed unsupported statements about collecting replies in a shared mailbox, external reply addresses, read access, sign-in, permissions and the sending mailbox; these are now things to test or consider."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 33 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: licensing now gives the multiple-account rule (a qualifying licence on any account lets Business Basic or E1 accounts be added); mail flow rules are described as an option for oversight, not a requirement."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-26"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 36
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "bcfe2d9c7a6f2c722901102030936885"
---

## What's changing

New Outlook for Windows lets a user add a **Reply to** field to an email they are composing, so that replies to that message go to one or more addresses the user chooses rather than to the sender.

The roadmap item states that users will be able to toggle the field in the compose form and add one or several addresses, which become the recipients of any replies to the message. Microsoft's release notes for new Outlook describe it as the **Send Replies To header**, an optional header that lets the user customise which address receives replies. Microsoft Learn says nothing more about how the field behaves, so the rest of this page rests on those two sources.

The roadmap item is **Launched**, with a target of May CY2025, for General Availability on Desktop in the Worldwide (Standard Multi-Tenant) cloud. The release notes for new Outlook for Windows list the feature under August 22, 2025 (version 20250815005.12), later than the roadmap target. The release notes for new Outlook in Government Cloud Channels list the same item under August 22, 2025, although the roadmap record lists only the Worldwide cloud.

## Why it matters

The field lets the sender choose where replies to a message go. Test whether replies can be collected in your shared mailbox before recommending this workflow to sales or support teams.

Test whether the field accepts external reply addresses in your tenant. Microsoft documents no admin setting that limits which addresses can be entered, so a tenant that wants oversight can use a mail flow rule to inspect message headers. The field changes nothing until a user adds it to a message.

## Risk assessment

**Data exposure**
- Assess the risk of replies leaving the organisation when testing external reply addresses. Microsoft documents no setting that restricts the field to internal or accepted domains; a mail flow rule that matches a message header is the documented way to detect or act on such messages.

**Security & identity**
- Consider whether recipients could overlook a reply destination that differs from the sender.

**Autonomy & actions**
- No change: the field acts only when a user adds it to a message they send.

**Change & support**
- Expect questions about where the option sits in the compose window, and occasional reports of replies arriving in an unexpected mailbox when a user left an address in the field.

## Cost and licensing

- **Licence**: the field is part of new Outlook for Windows. Microsoft's page *Understand licensing in new Outlook for Windows* sets out the licence rules. For single-account use with a Microsoft 365 organisational address, a plan including desktop Microsoft 365 apps is required. With a qualifying licence on any account in the app, secondary accounts such as Business Basic or E1 can also be added.
- **Meter**: Microsoft publishes no meter or separate charge for the Reply to field.
- **Indirect costs**: user communication, and admin time if you decide to build a mail flow rule (see the controls table).

## Scope

- **Users**: users of licensed new Outlook for Windows, including secondary accounts permitted by its multiple-account licensing rules. Microsoft's licensing page says users with Microsoft 365 frontline (F plan) licences are required to use the web and mobile versions of Outlook.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms**: Desktop (new Outlook for Windows).
- **Rollout**: launched; the release notes list it under August 22, 2025.
- **Configuration**: none documented. The user adds the field per message.

## Governance guidance

### Before rollout
- Tell teams that collect replies in shared mailboxes that new Outlook for Windows can set a Reply to address on outgoing messages.
- Decide whether your organisation wants to detect or block outgoing messages whose reply address is outside your accepted domains.
- Send a test message with a Reply to address and read its message headers to confirm the header name and format before writing any rule.

### At rollout
- Create a mail flow rule in the Exchange admin center (Mail flow > Rules) with the **A message header > matches these text patterns** condition, if you decided to monitor reply addresses.
- Add the Reply to field to your user guidance for new Outlook, with a note to clear it before reusing a draft.

### After rollout
- Review matches of any reply-address mail flow rule and adjust its patterns for legitimate external reply addresses.
- Watch the new Outlook release notes and Message center for an admin setting for this field.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can add a Reply to address in new Outlook for Windows</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this field at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Detecting or acting on outgoing messages by the value of a message header, such as a reply address</strong><br><small>Tenant</small><br><small class="controls__note">General Exchange Online control, not specific to this feature. Confirm the header name from a test message. The rule also needs an action, such as blocking or notifying.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Mail flow › Rules › Add a rule › Create a new rule › Set rule conditions › Apply this rule if › A message header › matches these text patterns <a href="https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/conditions-and-exceptions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-TransportRule -Name &lt;rule name&gt; -HeaderMatchesMessageHeader &lt;header name&gt; -HeaderMatchesPatterns &lt;regular expressions&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no per-tenant or per-mailbox-policy setting for the Reply to field at the time of writing (December 2026); the Outlook on the web mailbox policy parameters do not include one. A mail flow rule is a general Exchange Online control: its header conditions apply to messages that contain the specified header field, so it can act on messages carrying the reply address, but it does not remove the field from users. Microsoft notes that a new mail flow rule might take 30 minutes or more to be applied to emails.

## Open questions

- Which header name does the Reply to field write, and is it the standard Reply-To header that every mail client honours? Check a test message, and watch the new Outlook release notes.
- Will Microsoft add an Outlook on the web mailbox policy parameter or Cloud Policy setting to hide the field or limit it to accepted domains? Watch Message center and the Policy Management in new Outlook for Windows page.
- Does the field also work when sending from a shared or delegate mailbox in new Outlook? Microsoft Learn does not say; test before advising shared-mailbox teams.

<!-- rationale
risk: Low. The user chooses the reply address message by message, and the field sends nothing new on its own; a mail flow rule can act on messages by header if a tenant wants oversight.
cost: None. The field is part of new Outlook for Windows, which Microsoft's licensing page ties to plans that include the desktop Microsoft 365 apps; no separate charge is published.
impact: Low. Only users who open the field and add an address change anything, and the people who notice are the recipients whose replies go to that address.
-->
