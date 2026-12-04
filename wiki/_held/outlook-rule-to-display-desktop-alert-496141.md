---
title: "Outlook: Display a Desktop Alert action in inbox rules for new Outlook for Windows and Outlook on the web (Worldwide)"
slug: "outlook-rule-to-display-desktop-alert-496141"
roadmapId: 496141
topic: "modern-work"
products: ["Outlook"]
summary: "Users in Worldwide tenants can add a \"Display a Desktop Alert\" action to inbox rules in new Outlook for Windows and Outlook on the web. It is a user choice; no admin action is needed unless you restrict inbox rules."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Outlook: new Outlook for Windows with a work account needs a plan that includes the desktop Microsoft 365 apps, while plans such as Business Basic give the web and mobile versions. Nothing specific to this rule action is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","inbox-rules","exchange"]
sources:
  - title: "Outlook: Rule to display desktop alert"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496141"
    kind: "roadmap"
  - title: "Manage email messages by using rules in Outlook"
    url: "https://support.microsoft.com/office/manage-email-messages-by-using-rules-in-outlook-c24f5dea-9465-4df4-ad17-a50704d66c59"
    kind: "docs"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Error in Outlook when you create or change client-only rules that apply to messages from 20 or more people"
    url: "https://learn.microsoft.com/troubleshoot/outlook/email-management/create-modify-client-only-rule-with-error"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules, including rules with the desktop alert action (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules, including rules with the desktop alert action (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-emails-marked-with-external-to-be-supported-as-rules-conditions","outlook-manage-multiple-inbox-rules-at-once","outlook-instantly-find-rules-quick-steps-and-more-by-name"]
controls:
  - governs: "Whether users can create and edit inbox rules, including rules with the desktop alert action"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Applies to the mailboxes the Outlook on the web mailbox policy is assigned to, and to new Outlook for Windows. Governs all rules, not this action alone. Default: enabled."
  - governs: "Admin switch for the Display a Desktop Alert rule action on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Only the Inbox Rules feature as a whole is documented as an admin control at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: Display a Desktop Alert action for inbox rules in new Outlook for Windows and Outlook on the web, with the Inbox Rules policy control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 7 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 39
  unconfirmed: 7
  contradicted: 2
  attempts: 1
  hash: "c98b5cc119a68b4185d4d5e4056c4454"
---

## What's changing

Users can create inbox rules that show a desktop alert when a matching email arrives. The roadmap item states that a new **Display a Desktop Alert** action appears when users set up or edit rules, and tags the change for new Outlook for Windows; the record lists the Desktop and Web platforms.

Rules in new Outlook for Windows and Outlook on the web are built from a name, a condition and an action, and users pick actions with **Add an action**. Microsoft's support article on rules in new Outlook adds a tip that "with a work or school account, you can also enable notifications for when an email is moved to a different folder using rules". Beyond that tip, Microsoft Learn does not describe this action yet, so what follows about its behaviour is the roadmap's description.

The action is familiar from classic Outlook, where **Display a Desktop Alert** is one of the actions that turns a rule into a client-only rule (a rule that runs only in the Outlook client on that computer). The same support article notes that some rules created in classic Outlook can't be processed by new Outlook because they are client-side rules.

The roadmap item is **Launched** for General Availability, with a target of January CY2026, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for GCC, GCC High and DoD under a separate roadmap item, 496142, which has the same status and target date.

## Why it matters

For most tenants this is a small quality-of-life change: users who file mail into folders with rules can be alerted when something important lands there, rather than watching unread counts. It reads and moves nothing new, and nothing happens until a user adds the action to a rule.

The support angle is migration. Users moving from classic Outlook may have desktop-alert rules that were client-only, and new Outlook does not process some client-side rules. Expect questions from users whose old alert rules stopped working; the answer is to recreate them in new Outlook with the new action.

## Risk assessment

**Data exposure**
- No change: the action alerts the mailbox owner about mail already in their mailbox and sends nothing elsewhere.

**Security & identity**
- No change: rules run under the user's own mailbox and the action adds no new sign-in, permission or connection.

**Autonomy & actions**
- The alert is triggered automatically by a rule the user wrote. It sits alongside other rule actions, so the existing control over whether users may create inbox rules at all (the **Inbox Rules** feature of the Outlook on the web mailbox policy) also governs it.

**Change & support**
- Classic Outlook rules that use **Display a Desktop Alert** are client-only, and some client-side rules are not processed by new Outlook. Users switching clients may need to rebuild alert rules.
- Whether the alert appears in Outlook on the web as well as new Outlook for Windows, and whether it fires when the client is closed, is not described by Microsoft; set user expectations accordingly.

## Cost and licensing

The action is part of Outlook's inbox rules and carries no separate licence or meter in Microsoft's published material at the time of writing (December 2026).

- **Licence.** Microsoft's [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps; the Business Basic plan gives access to the web and mobile versions of Outlook.
- **Meter.** None is published for this action.
- **Indirect costs.** Helpdesk time for users rebuilding classic Outlook alert rules in new Outlook.

## Scope

- **Users:** people who create inbox rules in new Outlook for Windows or Outlook on the web. Microsoft's support article says users with a work or school account can enable notifications for mail that rules move to another folder, and that new Outlook does not currently support rules for third-party accounts such as Gmail, Yahoo and iCloud.
- **Platforms:** Desktop and Web, as the roadmap record lists them; the record tags the change #newoutlookforwindows.
- **Clouds:** Worldwide (Standard Multi-Tenant) on this item; GCC, GCC High and DoD are covered by roadmap item 496142.
- **Admin control:** the **Inbox Rules** feature of the Outlook on the web mailbox policy, which Microsoft says also applies to new Outlook for Windows.
- **Status:** Launched, General Availability, target January CY2026.

## Governance guidance

### Before rollout
- Check which Outlook on the web mailbox policies have **Inbox Rules** turned off, so you know which users will not see the action at all.
- Brief the helpdesk that classic Outlook desktop-alert rules are client-only and may need to be recreated in new Outlook with the **Display a Desktop Alert** action.

### At rollout
- Tell users moving to new Outlook where to find the action: **Settings > Mail > Rules**, then **Add an action** in the rule.
- Test one rule that moves mail to a folder and shows an alert, in both new Outlook for Windows and Outlook on the web, and record how each client behaves for your support notes.

### After rollout
- Watch helpdesk tickets about missing new-mail alerts from users who switched from classic Outlook, and point them to recreating the rule.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules, including rules with the desktop alert action</strong><br><small>User</small><br><small class="controls__note">Applies to the mailboxes the Outlook on the web mailbox policy is assigned to, and to new Outlook for Windows. Governs all rules, not this action alone. Default: enabled.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for the Display a Desktop Alert rule action on its own</strong><br><small>Tenant</small><br><small class="controls__note">Only the Inbox Rules feature as a whole is documented as an admin control at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Inbox Rules** setting turns rule creation and editing on or off as a whole; it does not single out the desktop alert action. Microsoft Learn documents no admin setting that allows or blocks the **Display a Desktop Alert** action on its own at the time of writing (December 2026).

The cmdlet reference describes `RulesEnabled` as controlling server-side rules in Outlook on the web, and the Exchange Online page on Outlook on the web mailbox policies says all mailbox policies set for Outlook on the web also affect new Outlook for Windows. Changes to Outlook on the web mailbox policies might take up to 60 minutes to take effect.

## Open questions

- Is a rule with the **Display a Desktop Alert** action stored and run on the server, or does it run only while new Outlook for Windows or Outlook on the web is open? Watch the support article on rules in Outlook.
- In Outlook on the web, does the action show a browser notification, and does it depend on the user's notification settings?
- Are classic Outlook rules that already use **Display a Desktop Alert** converted to the new action, or must users recreate them?
- Will Microsoft add a setting to the Outlook on the web mailbox policy, or a Cloud Policy, that controls this action on its own?

<!-- rationale
risk: Low. The action only shows the user an alert about mail already in their own mailbox; it moves and shares nothing, and nothing happens until a user adds it to a rule.
cost: Low. Microsoft publishes no separate licence or meter for the rule action; it sits inside Outlook, which users already need a licence for. The only cost is helpdesk time for rule questions.
impact: Low. Only users who choose to add the action to a rule notice it; Microsoft does not describe any change to existing rules or default notifications.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: At rollout / admin-path: Users can reach Add an action by going to Settings > Mail > Rules and then selecting Add an action in the rule. | Found: Select Mail > Rules. ... In the rule you want to edit, select More actions (...) > Edit rule. | Fix: Replace the instruction with: 'To add the action to an existing rule in new Outlook, go to Settings > Mail > Rules > rule > More actions > Edit rule, then select Add an action.' | Source: https://support.microsoft.com/office/manage-email-messages-by-using-rules-in-outlook-c24f5dea-9465-4df4-ad17-a50704d66c59
- [unsupported, major] Why it matters; rationale: risk / behaviour: The action reads no new data. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap, rules support article and security-compliance search excerpts; none states the new action's data-access boundaries. | Fix: Remove 'It reads ... nothing new' and any assertion that Microsoft has established unchanged data-access boundaries for this action.
- [unsupported, major] Why it matters; rationale: risk / behaviour: The action moves no data. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap and rules support article; they describe an alert action but do not state that no data is moved. | Fix: Remove the categorical claims 'moves nothing new' and 'it moves ... nothing'; keep the sourced description that the action triggers a desktop alert.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The action sends or shares nothing elsewhere. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap, rules support article and security-compliance search excerpts; no passage establishes where alert data is processed or sent. | Fix: Remove 'sends nothing elsewhere' and 'shares nothing'; replace the Data exposure bullet with 'The roadmap describes a desktop alert for matching incoming email; it does not describe the alert's data-processing details.'
- [unsupported, major] Risk assessment: Security & identity / behaviour: The new action runs under the user's own mailbox identity. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap and rules support article; New-InboxRule search text describes rules in mailboxes but does not state this action's execution identity. | Fix: Remove 'rules run under the user's own mailbox' as an execution-identity assurance; the roadmap does not identify the execution identity.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The action adds no new sign-in. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap, rules support article and security-compliance excerpts; none states whether the new action adds sign-in requirements. | Fix: Remove 'no new sign-in'; do not turn the absence of a published authentication description into a guarantee.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The action adds no new permission. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap, rules support article and security-compliance excerpts; none states the new action's permission requirements. | Fix: Remove 'no new ... permission'; no source read establishes that assurance.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The action adds no new connection. | Found: Searched: new Outlook inbox desktop alert rule data permissions sign-in connection security. Read the roadmap, rules support article and security-compliance excerpts; none describes the new action's connections. | Fix: Remove 'no new ... connection'. Replace the Security & identity bullet with 'The roadmap does not describe the action's authentication, permission or connection details.'
- [contradicted, blocker] Risk assessment: Change & support / absence: Microsoft has not described whether the alert appears in Outlook on the web as well as new Outlook for Windows. | Found: "platforms": ["Desktop", "Web"]; "description": "Create rules that trigger a desktop alert when specific emails arrive." | Fix: Replace that bullet with 'The roadmap lists Desktop and Web. Whether the alert fires when the client is closed is not yet documented.' This also resolves its conflict with the title, summary and Scope.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Clouds / record: Roadmap item 496142 covers the same desktop-alert rule action in GCC, GCC High and DoD. | Found: "id": 496142; "title": "Outlook: Rule to display desktop alert"; "clouds": ["GCC", "GCC High", "DoD"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=496142 to sources for the government-cloud comparison.
- [supported, minor] What's changing: definition of client-only / behaviour: A client-only rule executes in the Outlook client while that client is running. | Found: The IsLocalRule property of the Rule object returns true to indicate that the rule executes on a client, and Outlook must be running for the rule to execute. | Fix: Cite https://learn.microsoft.com/office/client-developer/outlook/pia/how-to-create-a-rule-to-file-mail-items-from-a-manager-and-flag-them-for-follow-up for the explanation that client-only rules require the Outlook client to be running. | Source: https://learn.microsoft.com/office/client-developer/outlook/pia/how-to-create-a-rule-to-file-mail-items-from-a-manager-and-flag-them-for-follow-up#example
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: Using new Outlook for Windows with a Microsoft 365 organizational email address requires a plan with desktop Microsoft 365 apps. | Found: To use the Outlook for Windows desktop app (either the classic or new version) with a Microsoft 365 organizational email address, you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps. | Fix: Add the qualification: 'Once an account with a qualifying desktop-app licence is added, secondary accounts such as Business Basic or E1 can also be added.' The same licensing page documents this multiple-account case. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
