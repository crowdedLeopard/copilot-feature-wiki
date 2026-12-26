---
title: "Outlook: inbox rules that display a desktop alert (GCC, GCC High and DoD)"
slug: "outlook-rule-to-display-desktop-alert"
roadmapId: 496142
topic: "modern-work"
products: ["Outlook"]
summary: "Users in GCC, GCC High and DoD tenants can add a \"Display a Desktop Alert\" action to their own Outlook inbox rules. Nothing to configure; tell the help desk, and use the Inbox Rules mailbox policy setting if rules must stay off."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Comes with the Outlook client: new Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, while Business Basic gives the web and mobile versions of Outlook. Microsoft publishes nothing specific to this rule action."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","inbox-rules","exchange","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Rule to display desktop alert"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496142"
    kind: "roadmap"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Control installing and using new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install"
    kind: "learn"
  - title: "Error in Outlook when you create or change client-only rules that apply to messages from 20 or more people"
    url: "https://learn.microsoft.com/troubleshoot/outlook/email-management/create-modify-client-only-rule-with-error"
    kind: "learn"
  - title: "New-InboxRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps"
    kind: "docs"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-emails-marked-with-external-to-be-supported-as-rules-conditions","outlook-manage-multiple-inbox-rules-at-once","outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-new-outlook-for-windows-for-gcc-h-and-dod"]
controls:
  - governs: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Applies per Outlook on the web mailbox policy and covers all custom rules, not this action alone. The reference gives $true as the default."
  - governs: "Admin switch for the Display a Desktop Alert rule action alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this action alone at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-12-04"
    note: "New briefing on the Display a Desktop Alert inbox rule action for GCC, GCC High and DoD, with the Inbox Rules mailbox policy control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the Learn link for the Inbox Rules admin path to the page that lists Information management > Inbox Rules; the policy properties page stays in sources for the route into an existing policy."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f50359c53998422d9357937dc4af0eda"
---

## What's changing

Users can add a new **Display a Desktop Alert** action to an inbox rule, so that mail matching the rule's conditions raises a desktop alert. The roadmap item says to look for the action when setting up or editing rules, and tags it for new Outlook for Windows. Microsoft Learn has no page about this action yet, so how it behaves comes from the roadmap description.

The action is a choice each user makes in their own rules. Microsoft Learn documents no admin setting for this action alone at the time of writing (December 2026). The admin control that exists is the **Inbox Rules** feature in the mailbox policy for Outlook on the web and new Outlook for Windows, and it governs all rules (see Governance controls).

Classic Outlook for Windows already has an action with the same name. Microsoft documents that **Display a Desktop Alert** is one of the actions that turn a classic Outlook rule into a client-only rule. Microsoft has not said whether rules built with the new action in new Outlook or Outlook on the web behave the same way.

This item (496142) covers GCC, GCC High and DoD. Its status is Launched, in General Availability, with a target of January CY2026, on Desktop and Web. Microsoft lists the same feature for Worldwide tenants under roadmap item 496141.

## Why it matters

Few organisations will need to act. The action alerts a user about mail that has already arrived in their own mailbox, so it adds no new data path. What it changes is support: classic Outlook already has an action by this name, and the roadmap calls this a new action in the rule editor. Expect questions about why an alert did not appear, and about how rules made in one Outlook client show up in another.

If nobody acts, the action is available in the rule editor for users to choose. No source says that existing rules or default notifications change. In GCC High and DoD, whether users see the action in new Outlook for Windows depends on where that client stands in those clouds (see Scope).

## Risk assessment

**Data exposure**
- No change to data access: the action raises an alert for mail the user already receives, and the roadmap item describes no forwarding or copying. What the alert shows on screen is an open question.

**Security & identity**
- No change: rules are created by the user in their own mailbox. No new sign-in, permission or app consent is described.

**Autonomy & actions**
- No change: as described, the action notifies the user, and the roadmap describes nothing it does to the message. The rule's other actions, such as moving or forwarding, are governed as before.

**Change & support**
- A rule that uses this action may not behave the same in every client. In classic Outlook the action makes a rule client-only. Microsoft has not said how a rule with the new action appears in classic Outlook, or whether it raises an alert when new Outlook is closed. The help desk will need an answer for users who run both clients.
- Turning **Inbox Rules** off in the mailbox policy stops users creating and editing any custom rules in Outlook on the web and new Outlook for Windows, not this action alone.

## Cost and licensing

- **Licence:** the action is part of Outlook rules, so it comes with the Outlook client. The [new Outlook licensing page](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that using the Outlook for Windows desktop app (classic or new) with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps. The Business Basic plan gives the web and mobile versions of Outlook. The same page says accounts with a Frontline licence cannot be added to new Outlook and use the web and mobile versions instead.
- **Meter:** no meter or charge is published for this feature.
- **Indirect costs:** help desk time for questions about alerts and about rules across clients.
- **Not yet published:** Microsoft publishes nothing on licensing specific to this rule action.

## Scope

- **Users:** anyone who can create inbox rules in new Outlook for Windows or Outlook on the web. The **Inbox Rules** setting in the user's mailbox policy controls whether they can.
- **Clouds:** this item lists GCC, GCC High and DoD. Worldwide is under item 496141.
- **Platforms:** Desktop and Web, per the record.
- **New Outlook in government clouds:** the release notes for new Outlook in Government Cloud Channels say that new Outlook for Windows "is currently scoped to GCC" and that the GCC High and DoD labels are there because many items may apply to Outlook on the web. The Worldwide release notes say new Outlook for Windows is not currently available in Azure Government. Microsoft Learn separately documents a public preview of new Outlook for Windows for GCC High and DoD tenants. In GCC High and DoD, confirm which client shows the action; see /features/outlook-new-outlook-for-windows-for-gcc-h-and-dod/.
- **Release notes:** neither the Government Cloud Channels nor the Worldwide release notes for new Outlook list this action at the time of writing (December 2026).
- **Roles:** changing a mailbox policy needs the permissions listed under the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Check which Outlook on the web mailbox policy each user group has and whether its **Inbox Rules** setting is enabled, so you know who will see the new action.
- Brief the help desk that the action is user-chosen and that Microsoft has not documented how such rules show in classic Outlook.

### At rollout
- Tell users of new Outlook and Outlook on the web that the **Display a Desktop Alert** action is in the rule editor when they set up or edit a rule.
- Confirm in a GCC High or DoD test mailbox which client shows the action before you announce it to users there.

### After rollout
- Watch Message center and the new Outlook release notes for Government Cloud Channels for any entry on this action, and update help desk guidance.
- Turn **Inbox Rules** off only for policies whose users must not have custom rules at all, since the setting covers all custom rules, not this action alone.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small class="controls__note">Applies per Outlook on the web mailbox policy and covers all custom rules, not this action alone. The reference gives $true as the default.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for the Display a Desktop Alert rule action alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this action alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Inbox Rules** setting and the `RulesEnabled` parameter are the same mailbox policy feature. The EAC page describes it as letting users create and edit custom rules in Outlook on the web and new Outlook for Windows. The cmdlet reference describes it as server-side rules in Outlook on the web, with `$true` as the default. Microsoft's policy management page for new Outlook says most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so they cannot be turned on in one client and off in the other.

The `New-InboxRule` reference lists a `-DisplayAlert` parameter (type String, Exchange Online only) with no description at the time of writing (December 2026). Microsoft has not said whether it corresponds to this action, so it is not listed as a control here.

## Open questions

- Does a rule that uses the new **Display a Desktop Alert** action run as a server-side rule, and does it appear in classic Outlook's **Rules and Alerts** dialog? Watch the Outlook troubleshooting articles on Microsoft Learn.
- When will the action reach new Outlook for Windows in GCC High and DoD, given that the Government Cloud Channels release notes scope new Outlook to GCC? Watch Message center and those release notes.
- What does the alert show (sender, subject, preview text), and does it appear on the Windows lock screen? This matters for users in shared or public-facing spaces.
- Are alerts raised by this action folded into the summary alert that new Outlook uses for several new messages, which the release notes for 25 September 2026 describe?
- Does the `-DisplayAlert` parameter of `New-InboxRule` create this action, so that administrators can audit or set such rules in bulk? Watch the cmdlet reference.

<!-- rationale
risk: Low. As the roadmap describes it, the action raises a desktop alert to the user about their own incoming mail; it adds no forwarding or sharing.
cost: Low. It comes with the Outlook licence users already hold for new Outlook for Windows or Outlook on the web; no separate licence or meter is published. The cost is help desk time.
impact: Low. Only users who build a rule with the new action notice it; existing rules and default notifications are not described as changing.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Clouds / record: Microsoft lists the same feature for Worldwide tenants under roadmap item 496141. | Found: "id": 496141; "title": "Outlook: Rule to display desktop alert"; "clouds": ["Worldwide (Standard Multi-Tenant)"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=496141 to sources with kind roadmap and title 'Microsoft 365 Roadmap: Outlook: Rule to display desktop alert'.
-->
