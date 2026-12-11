---
title: "Outlook desktop: Reactions button greyed out on emails that disallow reactions, and failed reactions undone"
slug: "outlook-improved-handling-of-disallowed-and-failed-email-reactions"
roadmapId: 558442
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the desktop now greys out the Reactions button on emails that disallow reactions and removes a reaction from screen when it fails. It is a client fix; no admin action is named, and mail flow rules still set which emails disallow reactions."
status: "launched"
releasePhase: ["Current Channel","General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: "April CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Outlook licensing page says the Outlook for Windows desktop app (classic or new) with a work address needs a plan that includes the desktop versions of the Microsoft 365 apps. Nothing specific to this change is published."
audiences: ["m365-admin","service-owner"]
tags: ["outlook","emoji","exchange","mail-flow-rules","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 558442"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558442"
    kind: "roadmap"
  - title: "Use the x-ms-reactions header to disallow reactions in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-outlook-reactions"
    kind: "learn"
  - title: "Manage mail flow rules in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules"
    kind: "learn"
  - title: "Mail flow rule actions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/mail-flow-rule-actions"
    kind: "learn"
  - title: "New-TransportRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps"
    kind: "docs"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which inbound emails carry x-ms-reactions: disallow, so reactions are refused and supported clients grey out the button"
    scope: "tenant"
    ui:
      surface: "Exchange admin center"
      path: "Mail flow > Rules > Add a rule > Create a new rule > Set rule conditions > Do the following... > Modify the message properties > set a message header"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/mail-flow-rule-actions"
    api:
      kind: "powershell"
      call: "New-TransportRule -Name \"<rule name>\" -SetHeaderName \"x-ms-reactions\" -SetHeaderValue \"disallow\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps"
    note: "Set the header name to x-ms-reactions and the value to disallow. Add conditions to the rule; a rule without conditions or exceptions is applied to all messages."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-11"
    note: "New briefing: desktop Outlook fix for disallowed and failed email reactions, with the mail flow rule that sets the x-ms-reactions header."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 32 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 29
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "d222cb345f61a0427be7b21bcfb00f01"
---

## What's changing

Outlook on the desktop now handles email reactions correctly in two cases. According to the roadmap item, when an email has reactions disallowed, the **Reactions** button is greyed out; and when an attempt to react fails, the reaction shown locally is removed rather than left on screen. The roadmap item describes this as what users will now see and names no admin step.

An email disallows reactions when it carries the `x-ms-reactions: disallow` message header. Microsoft documents two ways it gets there: a sender chooses to disallow reactions while composing, or an Exchange administrator adds the header with an Exchange Online mail flow rule. Exchange Online blocks reaction attempts on such emails at the service layer, and reaction submissions fail even if a client still displays reaction controls. The second half of the fix covers the client side of that: per the roadmap item, a reaction that fails no longer stays on screen.

The roadmap item is **Launched**, with a preview date of April CY2026 and a target date of May CY2026, for the Desktop platform in the Current Channel. Sources differ on one point: the Learn page the roadmap item links to lists **Classic Outlook for Windows (desktop)** as "Not supported" for honouring the header in the reading view, and "Not available" for disallowing reactions when composing. Microsoft has not said which desktop client the roadmap item covers, nor whether that table will be updated.

## Why it matters

Organisations that disallow reactions on certain mail (announcements, mail from external senders, large distribution lists) rely on Exchange Online to refuse reactions, and Microsoft notes that clients without the greyed-out behaviour might still display reaction controls. The roadmap item says a failed reaction will no longer remain on screen, so desktop users stop seeing a reaction that was never recorded. This brings the desktop client into line with what Exchange Online enforces and should remove a source of confusion and helpdesk calls.

If nobody acts, the fix arrives with the client and nothing about enforcement changes: which emails disallow reactions is still decided by senders and by any mail flow rule you run. Expect no change for clients that the Learn page already lists as honouring the header.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes how the client displays reactions and reads nothing new.

**Security & identity**
- No change: reactions on disallowed emails are refused by Exchange Online at the service layer whether or not the client greys out the button.

**Autonomy & actions**
- No change: the client undoes its own on-screen reaction when the attempt fails; it takes no other action.

**Change & support**
- Users on the desktop client will see the **Reactions** button greyed out on emails that disallow reactions, which may prompt questions where a mail flow rule adds the header to large groups of mail.
- Where Learn's client table still lists classic Outlook for Windows as not honouring the header, support staff may get conflicting answers; check the behaviour on your own Current Channel build.

## Cost and licensing

The change is part of the Outlook desktop client. Microsoft's licensing page for Outlook for Windows says that using the desktop app (classic or new) with a Microsoft 365 work address needs a plan that includes the desktop versions of the Microsoft 365 apps. Microsoft publishes no separate licence, price or meter for this change. The only indirect cost is a short briefing for the helpdesk.

## Scope

- **Users:** people using Outlook on the desktop, as the roadmap item lists the Desktop platform.
- **Release:** Current Channel; release phases listed as Current Channel, General Availability and Preview.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Prerequisite for the greyed-out button:** the email must carry `x-ms-reactions: disallow`, added by the sender's client or by an Exchange Online mail flow rule.
- **Not covered by the record:** Outlook on the web, mobile and Mac, which the Learn page already lists as honouring the header.

## Governance guidance

### Before rollout
- Take stock of any Exchange Online mail flow rules that set the `x-ms-reactions` header, so you know which emails will show a greyed-out **Reactions** button.
- Tell the helpdesk that a greyed-out **Reactions** button means the email disallows reactions, and that a reaction which disappears from screen failed to save.

### At rollout
- Open an email that carries `x-ms-reactions: disallow` in a Current Channel desktop build and confirm the **Reactions** button is greyed out.
- Compare the result with the client table on Microsoft's reactions page and note any difference for the helpdesk.

### After rollout
- Add a mail flow rule that sets `x-ms-reactions` to `disallow` for mail where reactions are not appropriate, if the organisation wants that, now that desktop users see the restriction.
- Watch Microsoft's reactions page for an update to the classic Outlook for Windows row.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which inbound emails carry x-ms-reactions: disallow, so reactions are refused and supported clients grey out the button</strong><br><small>Tenant</small><br><small class="controls__note">Set the header name to x-ms-reactions and the value to disallow. Add conditions to the rule; a rule without conditions or exceptions is applied to all messages.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Mail flow › Rules › Add a rule › Create a new rule › Set rule conditions › Do the following... › Modify the message properties › set a message header <a href="https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/mail-flow-rule-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-TransportRule -Name &quot;&lt;rule name&gt;&quot; -SetHeaderName &quot;x-ms-reactions&quot; -SetHeaderValue &quot;disallow&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The mail flow rule decides which emails disallow reactions; this change only alters how the desktop client displays that decision. Microsoft's page says a rule-added header is enforced by Exchange Online with no client support or user action required, so rules cover clients that do not grey out the button. A new rule might take 30 minutes or more to apply to emails. Senders can also disallow reactions per email when composing, in the clients the Learn page lists as "Available".

## Open questions

- Does this roadmap item bring classic Outlook for Windows into line with the header, given that the linked Learn page lists it as "Not supported"? Watch the client table on the reactions page.
- Which Current Channel version carries the fix? Watch the Microsoft 365 Apps release notes.
- Will classic Outlook for Windows also gain the option to disallow reactions when composing? Watch the reactions page and Message center.

<!-- rationale
risk: Low. The change corrects what the desktop client shows; Exchange Online already blocks reactions on emails marked x-ms-reactions: disallow, whatever the client displays.
cost: Low. It comes with the Outlook desktop app, which needs a plan that includes the desktop Microsoft 365 apps; no separate licence or meter is published for this change. The only cost is a short note to the helpdesk.
impact: Low. Desktop users notice it only when they open an email that disallows reactions or when a reaction fails to save.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters / default: The fix is on by default and arrives with the client if no administrator acts. | Found: Searched: Outlook 558442 disallowed failed reactions desktop automatic rollout default client version; "Outlook" "disallowed" "reactions" "default". Opened reactions page; read roadmap record. Neither states automatic activation or the absence of an enabling step for this fix. | Fix: Set defaultState to "unknown". Replace "If nobody acts, the fix arrives with the client and nothing about enforcement changes: which emails disallow reactions is still decided by senders and by any mail flow rule you run." with "Microsoft has not stated the activation requirements for this client fix. Exchange Online enforces the reactions header independently of the client display."
- [unsupported, major] Risk assessment: Data exposure / behaviour: The change reads no new data. | Found: Searched: Outlook improved handling disallowed failed reactions data access reads actions client. Opened Use the x-ms-reactions header to disallow reactions in Outlook; read roadmap record. They describe the UI and header enforcement, not the fix's data access. | Fix: Replace the Data exposure bullet with "The roadmap describes a display change: the Reactions button is greyed out on emails that disallow reactions."
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The client takes no other action beyond undoing the on-screen failed reaction. | Found: Searched: Outlook improved handling disallowed failed reactions data access reads actions client. Opened reactions header page; read roadmap record. The record says the local update is undone but does not state that no other action occurs. | Fix: Remove "; it takes no other action" from the Autonomy & actions bullet.
-->
