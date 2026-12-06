---
title: "Outlook: inbox rules that clear categories and set, clear or complete flags in new Outlook"
slug: "outlook-clear-and-flag-actions-in-new-outlook"
roadmapId: 543425
topic: "modern-work"
products: ["Outlook"]
summary: "Inbox rules in new Outlook for Windows and Outlook on the web gain actions to clear categories and to flag, clear or complete flags. Each user chooses to use them; administrators mainly need to tell users and the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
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
tags: ["outlook","new-outlook","inbox-rules","outlook-categories","exchange"]
sources:
  - title: "Microsoft 365 Roadmap 543425"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543425"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "New-InboxRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Inbox rule in Outlook on the web doesn't appear in Outlook for Windows"
    url: "https://learn.microsoft.com/troubleshoot/outlook/email-management/inbox-rule-does-not-appear-in-outlook-client"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-emails-marked-with-external-to-be-supported-as-rules-conditions","outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-add-custom-flag-descriptions-for-clearer-follow-ups","outlook-sort-by-flag"]
controls:
  - governs: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Governs all rules, not only the flag and category actions. Applies to the mailboxes the policy is assigned to; RulesEnabled defaults to $true."
  - governs: "Admin switch for the clear-categories and flag rule actions on their own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for these actions alone at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-30T23:01:43"
changes:
  - date: "2026-12-06"
    note: "New briefing: inbox rule actions in new Outlook and Outlook on the web that clear categories and set, clear or complete flags, with the mailbox policy setting that governs rules."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 53 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "8a90c77e095cc5753da48137bc166b5e"
---

## What's changing

Inbox rules in new Outlook for Windows and Outlook on the web gain four actions: **Clear Categories**, **Clear Flag**, **Complete Flag** and **Flag Message**. The roadmap item presents them as a way for users to automate how messages are organised and followed up, alongside the rule actions that already exist.

Microsoft Learn has no article on these actions yet; the [release notes for Outlook for Windows (new)](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) record them. The Targeted Release notes for 27 March 2026 say inbox rules "now support additional actions including permanent delete, clear categories, and flag management", and the general release notes for 29 May 2026 say users "can now create inbox rules with more actions, including clearing categories, permanently deleting messages, and managing flags". The release notes bundle a permanent-delete action with this change, which the roadmap item does not mention. What each action does in detail, beyond its name, is not yet documented.

The roadmap item has the status Launched, release phase General Availability, with a target of February CY2026, for the Desktop and Web platforms in Worldwide (Standard Multi-Tenant). The release note dates above are later than that target.

## Why it matters

This is a user productivity change with little for a service owner to configure. Users who manage follow-up with flags, or who move from classic Outlook with rules built around flags and categories, can now automate the same steps in new Outlook. Expect questions from users rebuilding rules after switching, and about how rules made in new Outlook behave in classic Outlook.

If nobody acts, existing rules carry on as they are and nothing is added to them: on the roadmap's and the release notes' description, each user chooses whether to add these actions to a rule. Users can do so wherever their Outlook on the web mailbox policy allows inbox rules, which is the default.

## Risk assessment

**Data exposure**
- No change described: the actions set or remove flags and categories on mail already in the user's mailbox, and the sources describe no new place mail goes.

**Security & identity**
- No change described: the roadmap and release notes name no new permission, sign-in or account.

**Autonomy & actions**
- A rule with these actions changes the flag or category state of matching mail without the user looking at each message, so a badly scoped **Clear Flag** or **Complete Flag** rule can silently drop items from a user's follow-up list. Whether users may create or edit rules at all is set by the **Inbox Rules** feature of the Outlook on the web mailbox policy (first row of the controls table).
- The same release adds a permanent-delete rule action, according to the release notes; it is outside this roadmap item, but users meeting the new actions will meet it too.

**Change & support**
- Microsoft's troubleshooting article says rules created in Outlook on the web or new Outlook with certain actions do not appear in classic Outlook's **Rules and Alerts** dialog but still run on incoming email. It does not list the new flag and clear-categories actions, so how classic Outlook shows such rules is not yet documented.
- Turning off **Inbox Rules** in a mailbox policy removes rule creation and editing as a whole, not only these actions.

## Cost and licensing

**Licence.** Microsoft's [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps; its table lists, among others, Microsoft 365 E3 and E5 and Office 365 E3 and E5. The same page says Microsoft 365 accounts with a Frontline licence can't be added to new Outlook, and that those users use the web and mobile versions. For Outlook on the web, Microsoft's [Exchange Online page](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web) says it is enabled by default in Exchange Online. Nothing specific to these rule actions is published.

**Meter.** Microsoft publishes no meter or charge for these actions at the time of writing (December 2026).

**Indirect costs.** Telling users that flag and category actions exist in new Outlook rules, and helpdesk time for follow-up items that a rule has cleared or completed.

## Scope

- **Users:** people using new Outlook for Windows (with an account whose licence includes the desktop apps; see Cost and licensing) or Outlook on the web.
- **Platforms:** Desktop and Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** status Launched, release phase General Availability, target February CY2026; the new Outlook release notes list the actions on 27 March 2026 (Targeted Release) and 29 May 2026.
- **Prerequisite:** the user's Outlook on the web mailbox policy must have **Inbox Rules** enabled for them to create or edit rules in Outlook on the web and new Outlook for Windows.

## Governance guidance

### Before rollout
- Check whether the Outlook on the web mailbox policies assigned to your users have **Inbox Rules** enabled (Exchange admin center > Roles > Outlook web app policies), since that setting decides whether users can create and edit rules in new Outlook and Outlook on the web.
- Tell users moving from classic Outlook that new Outlook rules can now clear categories and set, clear or complete flags, so they can rebuild flag-based rules there.

### At rollout
- Brief the helpdesk that a flag that vanished or was marked complete may be the work of the user's own rule, and that rules are reviewed in the user's Outlook rule settings.
- Brief the helpdesk that classic Outlook's **Rules and Alerts** dialog may not show some rules made in new Outlook, which still run.

### After rollout
- Watch the release notes for Outlook for Windows (new) and the New-InboxRule reference for descriptions of the new actions and parameters, and update user guidance when Microsoft publishes them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Governs all rules, not only the flag and category actions. Applies to the mailboxes the policy is assigned to; RulesEnabled defaults to $true.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for the clear-categories and flag rule actions on their own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for these actions alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Inbox Rules** setting governs rule creation and editing as a whole; Microsoft Learn documents no setting that allows or blocks the flag and clear-categories actions on their own at the time of writing (December 2026). In PowerShell, the RulesEnabled parameter's default is $true, so users can use rules unless an administrator has turned them off. Microsoft's policy page for new Outlook says most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so they can't be enabled on one client but not the other. Changing the policy needs the permissions listed under "Outlook on the web mailbox policies" in Feature permissions in Exchange Online.

The [New-InboxRule](https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps) reference lists parameters named ClearCategories, ClearFlag and CompleteFlag (Boolean) and FlagMessage (String), each available only in the cloud-based service, but gives no description of them at the time of writing (December 2026). The same page warns that creating, modifying, removing, enabling or disabling an inbox rule in Exchange PowerShell removes client-side rules disabled by Outlook and outbound rules.

## Open questions

- Do the New-InboxRule parameters ClearCategories, ClearFlag, CompleteFlag and FlagMessage correspond to the new Outlook actions, and what values does FlagMessage take? Watch the New-InboxRule reference.
- Do rules that use the new flag or clear-categories actions appear in classic Outlook's **Rules and Alerts** dialog, and can classic Outlook edit them? Watch the troubleshooting article on rules made in Outlook on the web.
- Does **Flag Message** let a rule set a due date or reminder, or only mark the message as flagged? Watch the release notes for Outlook for Windows (new).
- Will Microsoft add a mailbox policy setting for individual rule actions, such as the permanent-delete action released alongside these? Watch Message center.

<!-- rationale
risk: Low. The actions only change categories and follow-up flags on mail already in the user's mailbox, and rules as a whole stay under the existing Inbox Rules mailbox policy setting.
cost: Low. The actions come with the Outlook the user already has: new Outlook for Windows needs a plan with the desktop apps. Microsoft publishes no meter; the cost is user communication and helpdesk time.
impact: Low. Only users who add the new actions to their own rules notice a change; no existing rule or default changes on the roadmap's description.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: If nobody acts; rationale: impact / default: Existing rules carry on unchanged, nothing is added to them, and no existing rule or default changes when this feature arrives. | Found: Searched: new Outlook clear categories flag rule actions existing rules automatically unchanged default opt in; read roadmap, both release-note pages and New-InboxRule. They describe additional actions users can select, but do not state that existing rules or defaults remain unchanged. | Fix: Replace the opening of the 'If nobody acts' paragraph with 'The release notes describe additional actions users can select when creating inbox rules; they do not state whether existing rules or defaults change.' Remove 'no existing rule or default changes on the roadmap's description' from the impact rationale; retain its statement about users choosing the actions.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: users moving from classic Outlook / behaviour: Classic Outlook already supports rules built around flags and categories. | Found: The following table lists all the rule actions supported by the Rules and Alerts Wizard ... Clear all categories for the message. ... Clear the message flag ... Flag the message for action in days specified | Fix: Add https://learn.microsoft.com/office/vba/outlook/how-to/rules/specifying-rule-actions to sources for the statement that classic Outlook already supports flag and category rule actions. | Source: https://learn.microsoft.com/office/vba/outlook/how-to/rules/specifying-rule-actions
- [supported, minor] Governance controls: Exchange PowerShell warning / behaviour: New-InboxRule warns that creating, modifying, removing, enabling or disabling an inbox rule in Exchange PowerShell removes client-side rules disabled by Outlook and outbound rules. | Found: When you create, modify, remove, enable, or disable an Inbox rule in Exchange PowerShell, any client-side rules disabled by Microsoft Outlook and outbound rules are removed. | Fix: Retain the warning as attributed to New-InboxRule, and add: 'The Set-InboxRule description gives a broader warning that any client-side rules created by Microsoft Outlook are removed.' Cite https://learn.microsoft.com/powershell/module/exchangepowershell/set-inboxrule?view=exchange-ps, whose description states that warning. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Exchange admin center > Roles > Outlook web app policies takes an administrator to the policies to check Inbox Rules. | Found: go to Roles > Outlook web app policies ... select the policy ... Features: Select Manage features ... Information management | Fix: Replace the abbreviated path in the first Before rollout bullet with 'Exchange admin center > Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules', matching the existing controls row. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties
-->
