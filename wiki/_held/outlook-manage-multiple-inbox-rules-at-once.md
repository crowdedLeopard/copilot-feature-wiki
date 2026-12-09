---
title: "Outlook on the web: select several inbox rules and delete, enable or disable them in one action"
slug: "outlook-manage-multiple-inbox-rules-at-once"
roadmapId: 569430
topic: "modern-work"
products: ["Outlook"]
summary: "Users of Outlook on the web can select some or all of their inbox rules and delete, enable or disable them together. Launched; no admin action is needed, and there is no switch for the bulk actions alone."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Exchange Online service description marks Outlook on the web as available in every plan in its feature table, subject to footnotes, and lists Inbox rules among Exchange Online features. Microsoft publishes nothing specific to bulk rule management."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","inbox-rules","new-outlook","exchange","auditing","powershell"]
sources:
  - title: "Microsoft 365 Roadmap item 569430"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569430"
    kind: "roadmap"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Manage mailbox auditing"
    url: "https://learn.microsoft.com/purview/audit-mailboxes"
    kind: "learn"
  - title: "Inbox management and EWS in Exchange"
    url: "https://learn.microsoft.com/exchange/client-developer/exchange-web-services/inbox-management-and-ews-in-exchange"
    kind: "learn"
  - title: "Manage email messages by using rules in Outlook"
    url: "https://support.microsoft.com/en-us/office/manage-email-messages-by-using-rules-in-outlook-c24f5dea-9465-4df4-ad17-a50704d66c59"
    kind: "docs"
  - title: "Whether users can view, create or modify inbox rules in Outlook on the web and new Outlook for Windows (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether users can view, create or modify inbox rules in Outlook on the web and new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Audit search for inbox rule creation, changes and deletion (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Audit search for inbox rule creation, changes and deletion (PowerShell)"
    url: "https://learn.microsoft.com/purview/audit-log-identify-mailbox-rules"
    kind: "learn"
videos: []
related: ["outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-emails-marked-with-external-to-be-supported-as-rules-conditions","outlook-reply-with-a-template-in-rules","auditing"]
controls:
  - governs: "Whether users can view, create or modify inbox rules in Outlook on the web and new Outlook for Windows"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Per Outlook on the web mailbox policy. Turns off rule management in Outlook on the web as a whole, not only the bulk actions. Changes might take up to 60 minutes."
  - governs: "Admin switch for selecting and acting on several inbox rules at once"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no setting for the bulk actions alone at the time of writing (December 2026)."
  - governs: "Audit search for inbox rule creation, changes and deletion"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search > Activities - operations names"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -Operations New-InboxRule,Set-InboxRule,Remove-InboxRule"
      docs: "https://learn.microsoft.com/purview/audit-log-identify-mailbox-rules"
    note: "Needs the Audit Logs or View-Only Audit Logs role. Monitoring only; it does not restrict the feature."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-12-04"
    note: "New briefing: bulk delete, enable and disable of inbox rules in Outlook on the web, with the mailbox policy switch and audit search."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Status now Launched; removed the unsupported claims that the feature adds no new reach and reads no new data, dropped the Get-InboxRule checklist step, and cited the inbox rules background pages."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-09"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 52
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "a5981a810eba730d65485e4584eeaa75"
---

## What's changing

Outlook on the web is gaining a way to act on several inbox rules at once. According to the roadmap item, a user can select every rule or only the ones they choose, and then delete, enable or disable the selected rules in one action. Inbox rules are the server-side rules that file, forward or delete incoming mail in a user's own mailbox.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap presents it as something each user chooses to use on their own rules and names no admin setting; Microsoft documents none specific to it at the time of writing (December 2026).

The roadmap item is **Launched**, with a target of November CY2026, in the General Availability release phase, for the Worldwide (Standard Multi-Tenant) cloud. It lists Web as the platform. The description also carries the tag #newoutlookforwindows, but the record does not say whether or when new Outlook for Windows gets the same option. No Message Center post was supplied for this item.

## Why it matters

For most tenants this is a convenience for people with long rule lists, and the roadmap describes nothing that happens until a user selects several rules. The service-owner angle is support and investigation: a user can remove or switch off many rules in one action, so expect occasional helpdesk calls from people whose mail stopped being filed or forwarded after a clean-up, and plan to use the audit log to see what changed.

It works on rules the user could already change one by one, and the Outlook on the web mailbox policy setting that decides whether users can manage rules at all still applies.

## Risk assessment

**Data exposure**
- The roadmap describes bulk actions on inbox rules; it does not describe the data the new interface reads.

**Security & identity**
- Someone who already controls a mailbox could disable or delete a user's rules faster; the exposure is the compromised account, not this feature. Rule changes and deletions can be searched in the audit log as Set-InboxRule and Remove-InboxRule (see the controls table).

**Autonomy & actions**
- No change: every bulk action is started by the user.

**Change & support**
- A user who selects all rules and deletes them loses filing and forwarding rules at once, including any that a team process relies on. Microsoft has not said whether deleted rules can be recovered, so expect a few requests to rebuild rules.

## Cost and licensing

- **Licence:** the [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) marks Outlook on the web as available in every plan in its feature table (Microsoft 365 Business Basic through Exchange Online Kiosk, subject to footnotes) and lists Inbox rules among Exchange Online features. This feature extends the rules management those plans already include.
- **Meter:** Microsoft publishes no meter or separate charge for this feature at the time of writing (December 2026).
- **Indirect cost:** helpdesk time to rebuild rules removed by mistake.
- **Not yet published:** anything licensing-specific to bulk rule management.

## Scope

- **Users:** people who manage their inbox rules in Outlook on the web, under an Outlook on the web mailbox policy that leaves Inbox Rules enabled.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web, per the record. Whether new Outlook for Windows gets it is not stated, although Microsoft documents that all mailbox policies set for Outlook on the web also affect new Outlook for Windows.
- **Roles:** users need no admin role to use it. Changing the mailbox policy needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online; searching the audit log needs the Audit Logs or View-Only Audit Logs role.
- **Rollout:** status Launched, target November CY2026.

## Governance guidance

### Before rollout
- Tell helpdesk staff that users can delete or disable many inbox rules in one action, so a call about mail no longer being filed or forwarded may follow a clean-up.
- Check which Outlook on the web mailbox policies have Inbox Rules turned off, since users under those policies cannot manage rules in Outlook on the web at all.

### At rollout
- Confirm in a test mailbox in Outlook on the web that several rules can be selected together, and note whether the same option appears in new Outlook for Windows.
- Run a bulk disable in the test mailbox, then search the audit log for Set-InboxRule and Remove-InboxRule to see how the action is recorded.

### After rollout
- Search the audit log for New-InboxRule, Set-InboxRule and Remove-InboxRule when a user reports lost rules, to see when and by whom they were changed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can view, create or modify inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small class="controls__note">Per Outlook on the web mailbox policy. Turns off rule management in Outlook on the web as a whole, not only the bulk actions. Changes might take up to 60 minutes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for selecting and acting on several inbox rules at once</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no setting for the bulk actions alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for inbox rule creation, changes and deletion</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Audit Logs or View-Only Audit Logs role. Monitoring only; it does not restrict the feature.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search › Activities - operations names <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -Operations New-InboxRule,Set-InboxRule,Remove-InboxRule</code> <a href="https://learn.microsoft.com/purview/audit-log-identify-mailbox-rules" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns off the multi-select actions on their own at the time of writing (December 2026). The documented switch is the Inbox Rules setting of the Outlook on the web mailbox policy (RulesEnabled), which stops users viewing, creating or modifying server-side rules in Outlook on the web altogether, so it is far broader than this feature. Changes to mailbox policies might take up to 60 minutes to take effect, and mailbox policies set for Outlook on the web also affect new Outlook for Windows.

For investigation, [Identify who modified mailbox rules](https://learn.microsoft.com/purview/audit-log-identify-mailbox-rules) lists New-InboxRule, Set-InboxRule and Remove-InboxRule as the rule operations in audit results, gives `Get-InboxRule -Mailbox <mailbox>` to check a mailbox's current rules and whether each is enabled, and asks for the Audit Logs role in Microsoft Purview. Mailbox auditing also defines the UpdateInboxRules action, for an inbox rule that was added, removed or changed.

## Open questions

- Does a bulk enable, disable or delete in Outlook on the web write one audit record per rule, and under which operation names? Test in a pilot mailbox and watch the Purview audit documentation.
- Can a user or administrator recover inbox rules deleted in bulk? Watch the Outlook support articles on inbox rules.
- Will new Outlook for Windows get the same option, given the #newoutlookforwindows tag on the item? Watch the roadmap item and Message center.
- Does the bulk delete ask the user to confirm before removing every rule? Check the rules page once it reaches your tenant.

<!-- rationale
risk: Low. Users can already delete, enable and disable their own rules; this lets them do it to several rules at once, inside the same mailbox and under the same mailbox policy.
cost: Low. Outlook on the web and inbox rules are Exchange Online plan features, and no licence or meter specific to this feature is published. The cost is occasional helpdesk time after an unintended bulk change.
impact: Low. Only users who open their inbox rules and choose to select several of them notice the change.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn does not describe this feature yet. | Found: ## December 4, 2026 - Outlook now shows a status bar when classic Outlook styling is enabled. - You can now customize the ribbon. - You can now delete, enable, or disable multiple inbox rules at once. | Fix: Replace the sentence beginning 'Microsoft Learn does not describe this feature yet' with: 'The roadmap describes the bulk actions for Web. Microsoft's December 4, 2026 release notes also confirm bulk delete, enable and disable in new Outlook for Windows.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-new. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [contradicted, blocker] Scope: Platforms; Open questions: new Outlook for Windows / absence: Whether new Outlook for Windows gets the same bulk-action option is not stated and remains an open question. | Found: You can now delete, enable, or disable multiple inbox rules at once. | Fix: In Scope, replace 'Whether new Outlook for Windows gets it is not stated' with 'Microsoft's December 4, 2026 release notes confirm that new Outlook for Windows can delete, enable or disable multiple inbox rules at once'. Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-new and remove the Windows availability open question. Keep the roadmap platform field as Web and retain the distinction between that record and the release notes. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Exchange admin center route is Roles > Outlook web app policies > policy > Manage features > Information management > Inbox Rules. | Found: **Features**: Select **Manage features**. In the **Edit features** flyout that opens, the available settings are visible in the following expandable sections: | Fix: Include the intervening flyout and section headings: 'Roles > Outlook web app policies > policy > Details > Features > Manage features > Edit features > Information management > Inbox Rules'. The cited modification page supplies the route; the already-cited create-outlook-web-app-mailbox-policy page places Inbox Rules under Information management. No printed step is wrong. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties
-->
