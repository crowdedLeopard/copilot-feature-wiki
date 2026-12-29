---
title: "Outlook: insert symbols from the Insert tab when composing email"
slug: "outlook-insert-symbol"
roadmapId: 571683
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans a Symbols option on the Insert tab so users can add symbols to an email while composing it, on desktop and web. It is a small editing addition; no admin action is needed and no admin switch is documented."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Part of Outlook. Using Outlook for Windows with a work address needs a plan that includes the desktop Microsoft 365 apps; Business Basic gives web and mobile Outlook. Microsoft publishes nothing specific to the Symbols option."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","exchange","adoption","gcc","gcc-high","dod"]
sources:
  - title: "Outlook: Insert Symbol"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571683"
    kind: "roadmap"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
videos: []
related: ["outlook-insert-graphic","outlook-insert-signature-into-calendar-events"]
controls:
  - governs: "Whether users see the Symbols option on the Insert tab when composing mail"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Outlook web app policy feature or Set-OwaMailboxPolicy parameter for symbols at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-09-24T22:58:55"
changes:
  - date: "2026-12-05"
    note: "New briefing on the planned Symbols option on Outlook's Insert tab; no admin control is documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 5 of 35 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 6 of 36 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 6 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 30
  unconfirmed: 6
  contradicted: 0
  attempts: 0
  hash: "cce881eefe217114eaf041bdd15d97e9"
---

## What's changing

Microsoft plans to let users insert symbols into an email message while composing it. The roadmap item states: "To add a symbol, go to the Insert tab and select Symbols."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The record does not say which symbols are offered, whether the option appears for messages composed in plain text, or which Outlook clients the "Desktop" platform refers to.

The roadmap item lists the status as In development with a target of October CY2026, for General Availability and Targeted Release, on Desktop and Web, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The October target has passed and the record, last modified in September 2026, still shows In development, so treat the date as a target that has slipped rather than a release that has happened.

## Why it matters

For a service owner this is an awareness item. As the roadmap describes it, the option sits on the compose window's Insert tab and a user selects it to add a symbol, and the record describes no new data access, sign-in or charge. Microsoft Learn documents no admin switch for it, so once it reaches a user's Outlook, using it is each user's choice.

The practical effect is on support and training: help desk articles and screenshots of the Insert tab may need a refresh once the option appears.

## Risk assessment

**Data exposure**
- No change: the roadmap describes only adding symbols to a message the user is composing, with no new data access.

**Security & identity**
- No change: the roadmap describes no sign-in, permission or connection for this option.

**Autonomy & actions**
- No change: nothing is inserted or sent unless the user selects a symbol.

**Change & support**
- A new item on the Insert tab may prompt questions where training material shows the old ribbon. Microsoft Learn documents no Outlook web app policy setting or Set-OwaMailboxPolicy parameter for this option at the time of writing (December 2026), so a request to hide it cannot be met through a documented control.

## Cost and licensing

**Licence.** The option is part of Outlook. Microsoft's [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) states that using the Outlook for Windows desktop app, classic or new, with a Microsoft 365 work email address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan gives access through the web and mobile versions of Outlook.

**Meter.** Microsoft publishes no separate licence, price or meter for the Symbols option.

**Indirect costs.** A short update to user guidance or help desk articles.

## Scope

- **Users:** anyone composing email in Outlook on the platforms the record lists, Desktop and Web. The record does not name the specific desktop clients.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release phases; target October CY2026, status In development.
- **Roles:** no admin setting is documented for this option, so no admin role is named.
- **Prerequisites:** the record states none beyond Outlook itself.

## Governance guidance

### Before rollout
- Note the item for help desk staff so they can answer questions about the new Symbols option on the Insert tab.

### At rollout
- Check whether users on targeted release see Symbols on the Insert tab before updating training screenshots.

### After rollout
- Update help desk articles that describe workarounds for typing special characters in Outlook to point to Insert > Symbols.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the Symbols option on the Insert tab when composing mail</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Outlook web app policy feature or Set-OwaMailboxPolicy parameter for symbols at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The table records the gap: Microsoft Learn documents no Exchange admin center setting and no Set-OwaMailboxPolicy parameter for the Symbols option at the time of writing (December 2026). The Outlook web app policies that govern features such as inbox rules and signatures in Outlook on the web and new Outlook for Windows list nothing for symbols.

## Open questions

- Which desktop clients does the roadmap's "Desktop" platform cover: new Outlook for Windows, classic Outlook, Outlook for Mac or several? Watch the roadmap item and Message center.
- Is the Symbols option available when a message is composed in plain text?
- Will Microsoft add a mailbox policy setting for this option, or does it remain user-side only? Watch the Set-OwaMailboxPolicy reference.

<!-- rationale
risk: Low. Inserting a symbol changes only the text of a message the user is already writing; it reads no new data and sends nothing on its own.
cost: Low. Comes with the Outlook licence users already need; Microsoft publishes no licence or charge specific to symbols, so the only cost is a line in user guidance.
impact: Low. Users who compose mail may notice a new option on the Insert tab, but nothing changes in how mail is sent, stored or governed.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is inserted unless the user selects a symbol. | Found: Searched: Outlook "Symbols" "Insert" automatic send data access storage; Outlook "Insert Symbol" "Symbols" "Insert tab". Read roadmap, returned excerpts and Policy Management; none states that insertion cannot occur without selecting a symbol. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes users adding a symbol by selecting Insert > Symbols.'
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The feature sends nothing on its own or without the user selecting a symbol. | Found: Searched: Outlook "Symbols" "Insert" automatic send data access storage. Read roadmap, returned excerpts and Policy Management; none describes this feature's automatic-sending behaviour. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes users adding a symbol by selecting Insert > Symbols.' Remove 'and sends nothing on its own' from the risk rationale.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: Inserting a symbol reads no new data. | Found: Searched: Outlook "Symbols" "Insert" automatic send data access storage. Read roadmap, returned excerpts and Policy Management; none states what data this specific feature reads. | Fix: Replace 'it reads no new data' with 'the roadmap describes no new data access'.
- [unsupported, minor] rationale: impact / behaviour: Nothing changes in how mail is sent. | Found: Searched: Outlook "Symbols" "Insert" automatic send data access storage. Read roadmap, returned excerpts and Policy Management; none states that Symbols leaves sending behaviour unchanged. | Fix: Replace the impact rationale with 'Low. Users who compose mail may notice a new option on the Insert tab.'
- [unsupported, minor] rationale: impact / behaviour: Nothing changes in how mail is stored. | Found: Searched: Outlook "Symbols" "Insert" automatic send data access storage. Read roadmap, returned excerpts and Policy Management; none describes this Symbols feature's effect on message storage. | Fix: Replace the impact rationale with 'Low. Users who compose mail may notice a new option on the Insert tab.'
- [unsupported, minor] rationale: impact / behaviour: Nothing changes in how mail is governed. | Found: Searched: Outlook Symbols disable Set-OwaMailboxPolicy licensing price. Read Policy Management, mailbox-policy properties and searched Set-OwaMailboxPolicy; none states that Symbols leaves mail governance unchanged. | Fix: Replace the impact rationale with 'Low. Users who compose mail may notice a new option on the Insert tab.'
-->
