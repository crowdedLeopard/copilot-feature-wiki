---
title: "Outlook: inbox rules that play a sound or show a desktop alert in new Outlook for Windows"
slug: "outlook-play-a-sound-rule"
roadmapId: 497836
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can set rules that play a sound or show a desktop alert when matching email arrives. Each user chooses to set one up; administrators mainly need to tell users moving from classic Outlook."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's licensing page for new Outlook for Windows says using the desktop app with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps. Nothing specific to these rule actions is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","inbox-rules","exchange","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 497836"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497836"
    kind: "roadmap"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Error in Outlook when you create or change client-only rules that apply to messages from 20 or more people"
    url: "https://learn.microsoft.com/troubleshoot/outlook/email-management/create-modify-client-only-rule-with-error"
    kind: "learn"
  - title: "New-InboxRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-manage-multiple-inbox-rules-at-once","outlook-emails-marked-with-external-to-be-supported-as-rules-conditions","outlook-instantly-find-rules-quick-steps-and-more-by-name"]
controls:
  - governs: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Manage features > Information management"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "The Inbox Rules setting in the Information management section governs all rules, not only sound or alert actions. Applies to the mailboxes the policy is assigned to."
  - governs: "Admin switch for the play-a-sound and desktop alert rule actions on their own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for these actions alone at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: rule actions in new Outlook for Windows that play a sound or show a desktop alert, with the mailbox policy setting that governs rules."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 38
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "51c2971434bf231bca2790caafb0ecac"
---

## What's changing

New Outlook for Windows gains two inbox rule actions: play a sound, or show a desktop alert, when an email that matches the rule's conditions arrives. The roadmap item says the rule can use any condition a rule supports, such as a specific sender or certain words in the message.

Microsoft Learn does not describe these actions yet, so what follows about their behaviour is the roadmap's description. The roadmap presents them as something each user sets up in their own rules; it describes no change to existing rules or to default notifications.

The roadmap item, tagged for new Outlook for Windows on the Desktop platform, has the status Launched, with a General Availability target of January CY2026. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This closes a gap for people moving from classic Outlook, where rules could already play a sound or display a desktop alert. Microsoft's troubleshooting article for classic Outlook lists **Play a sound** and **Display a Desktop Alert** among the rule actions that make a rule client-only. Users who held back from new Outlook because their alert rules mattered to them may now move, and the helpdesk should expect questions about whether old alert rules still work after the switch.

If nobody acts, nothing is switched on for anyone: on the roadmap's description, each user decides whether to add these actions to a rule. The decision for a service owner is about communication, not configuration.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes an alert about mail already delivered to the user's mailbox, and no new place the mail goes.

**Security & identity**
- No change described: the roadmap names no new permission, sign-in or account.

**Autonomy & actions**
- The new actions alert the user; the roadmap does not describe them moving, forwarding or deleting mail. Whether users may create or edit rules at all in new Outlook is set by the **Inbox Rules** feature of the Outlook on the web mailbox policy (first row of the controls table).

**Change & support**
- Classic Outlook treats sound and desktop alert rules as client-only rules. Microsoft has not documented whether such rules carry over when a user switches to new Outlook, so users may find an alert they relied on has stopped until they recreate it.
- Turning off **Inbox Rules** in a mailbox policy removes rule creation and editing as a whole, not only these actions, and Microsoft's policy page for new Outlook says most mailbox policies apply to both Outlook on the web and new Outlook for Windows.

## Cost and licensing

**Licence.** Microsoft's [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. Its table lists, among others, Microsoft 365 E3 and E5 and Office 365 E3 and E5. The same page says Microsoft 365 accounts with a Frontline licence can't be added to new Outlook. Nothing specific to the play-a-sound or desktop alert actions is published.

**Meter.** Microsoft publishes no meter or charge for this feature at the time of writing (December 2026).

**Indirect costs.** Telling users moving from classic Outlook that alert rules are available again, and helpdesk time for questions about rules that no longer alert.

## Scope

- **Users:** people using new Outlook for Windows with an account whose licence includes the desktop apps (see Cost and licensing).
- **Platforms:** Desktop, per the roadmap record; the item is tagged for new Outlook for Windows.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** status Launched, release phase General Availability, target January CY2026.
- **Prerequisite:** the user's Outlook on the web mailbox policy must have **Inbox Rules** enabled for them to create or edit rules in new Outlook.

## Governance guidance

### Before rollout
- Tell users moving from classic Outlook that rules in new Outlook can now play a sound or show a desktop alert, and ask them to check after switching whether their old alert rules still work.
- Check whether the Outlook on the web mailbox policies assigned to your users have **Inbox Rules** enabled (Exchange admin center > Roles > Outlook web app policies); the policy page ties rule creation and editing in new Outlook to this setting.

### At rollout
- Brief the helpdesk that sound and desktop alert rules are set up by each user in new Outlook, so a missing alert starts with the user's own rule.

### After rollout
- Watch the release notes for Outlook for Windows (new) and Message center for documentation of these actions, and update user guidance when Microsoft publishes it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">The Inbox Rules setting in the Information management section governs all rules, not only sound or alert actions. Applies to the mailboxes the policy is assigned to.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Manage features › Information management <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for the play-a-sound and desktop alert rule actions on their own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for these actions alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that turns the play-a-sound or desktop alert rule actions on or off on their own at the time of writing (December 2026). The nearest control is the **Inbox Rules** feature of the Outlook on the web mailbox policy, which governs rule creation and editing as a whole. Microsoft's policy page for new Outlook says most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so you can't enable them on one client but not the other. The Set-OwaMailboxPolicy reference says changes to these policies might take up to 60 minutes to take effect, and describes RulesEnabled in terms of server-side rules in Outlook on the web.

The Exchange Online New-InboxRule reference lists a PlaySound parameter, available only in the cloud-based service, but gives no description of it at the time of writing, so Microsoft has not documented whether it corresponds to this rule action.

## Open questions

- Do sound and desktop alert rules in new Outlook run on the Exchange Online server or only in the app, and do they fire when new Outlook is closed? Watch the new Outlook release notes and support articles.
- Are classic Outlook rules with **Play a sound** or **Display a Desktop Alert** carried over when a user switches to new Outlook, or must users recreate them?
- Does the PlaySound parameter of New-InboxRule and Set-InboxRule create the same action, so administrators can set or report on these rules with Exchange Online PowerShell? Watch the cmdlet reference.
- Do Windows notification settings or Do not disturb suppress a rule's sound or alert in new Outlook?

<!-- rationale
risk: Low. The roadmap describes an alert to the user when matching email arrives in their own mailbox, with no new data access, sharing or automated handling of mail.
cost: Low. New Outlook already needs a plan that includes the desktop Microsoft 365 apps; Microsoft publishes no separate licence or meter for this rule action, so the cost is user communication and helpdesk time.
impact: Low. Only people using new Outlook for Windows who choose to create such a rule notice the change.
-->

<!-- verifier-findings (2026-12-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; Scope: Users; rationale: cost / licensing: Using a Microsoft 365 organisational account in new Outlook requires that account's licence to include the desktop Microsoft 365 apps. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: In licensing.notes and the Licence paragraph, qualify the desktop-app requirement as 'For a single Microsoft 365 organisational account' and add: 'For multiple-account setups, if any account added to new Outlook has a qualifying desktop-app licence, secondary accounts such as Business Basic or E1 can also be added.' Replace Scope: Users with 'People using new Outlook for Windows with a qualifying desktop-app licence on at least one account; eligible secondary accounts can use plans without desktop apps (see Cost and licensing).' Keep the Frontline restriction. In the cost rationale, replace the blanket requirement with 'New Outlook needs a qualifying desktop-app licence on at least one account in an organisational-account setup.' | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The EAC path is Roles > Outlook web app policies > policy > Manage features > Information management. | Found: go to Roles > Outlook web app policies. [...] select the policy [...] Features: Select Manage features. In the Edit features flyout [...] Information management | Fix: Complete controls[0].ui.path and the rendered path as 'Roles > Outlook web app policies > policy > Manage features > Information management > Inbox Rules', and use that route in Before rollout. The already-cited create-outlook-web-app-mailbox-policy page places Inbox Rules under Information management. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties
- [supported, minor] Open questions: PowerShell / command: Set-InboxRule also has a PlaySound parameter. | Found: -PlaySound [...] Applicable: Exchange Online [...] This parameter is available only in the cloud-based service. [...] {{ Fill PlaySound Description }} | Fix: Add the Set-InboxRule reference to sources: https://learn.microsoft.com/powershell/module/exchangepowershell/set-inboxrule?view=exchange-ps. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-inboxrule?view=exchange-ps
-->
