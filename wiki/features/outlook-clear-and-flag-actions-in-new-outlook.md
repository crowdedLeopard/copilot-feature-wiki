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
  notes: "Microsoft's licensing page for new Outlook for Windows says using the desktop app with a Microsoft 365 organisational email address needs a plan that includes the desktop apps; once a qualifying account is added, secondary accounts such as Business Basic or E1 can be added without desktop-app licences. Nothing specific to these rule actions is published."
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
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Specifying Rule Actions"
    url: "https://learn.microsoft.com/office/vba/outlook/how-to/rules/specifying-rule-actions"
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
  - date: "2026-12-06"
    note: "Corrected: the page no longer says existing rules and defaults stay unchanged, which the release notes do not state; the Before rollout check now gives the full Inbox Rules path, and a source on classic Outlook rule actions is added."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: the desktop-app licence requirement is now given as the single-account rule, with Microsoft's note that secondary accounts such as Business Basic or E1 can be added once a qualifying account is in new Outlook."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 72
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8f89fecfb3f622fcb1237afd7884e9a5"
---

## What's changing

Inbox rules in new Outlook for Windows and Outlook on the web gain four actions: **Clear Categories**, **Clear Flag**, **Complete Flag** and **Flag Message**. The roadmap item presents them as a way for users to automate how messages are organised and followed up, alongside the rule actions that already exist.

Microsoft Learn has no article on these actions yet; the [release notes for Outlook for Windows (new)](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) record them. The Targeted Release notes for 27 March 2026 say inbox rules "now support additional actions including permanent delete, clear categories, and flag management", and the general release notes for 29 May 2026 say users "can now create inbox rules with more actions, including clearing categories, permanently deleting messages, and managing flags". The release notes bundle a permanent-delete action with this change, which the roadmap item does not mention. What each action does in detail, beyond its name, is not yet documented.

The roadmap item has the status Launched, release phase General Availability, with a target of February CY2026, for the Desktop and Web platforms in Worldwide (Standard Multi-Tenant). The release note dates above are later than that target.

## Why it matters

This is a user productivity change with little for a service owner to configure. Users who manage follow-up with flags, or who move from classic Outlook with rules built around flags and categories, can now automate the same steps in new Outlook. Expect questions from users rebuilding rules after switching, and about how rules made in new Outlook behave in classic Outlook.

The release notes describe additional actions users can select when creating inbox rules; they do not state whether existing rules or defaults change. On the roadmap's and the release notes' description, each user chooses whether to add these actions to a rule, and can do so wherever their Outlook on the web mailbox policy allows inbox rules, which is the default.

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

**Licence.** Microsoft's [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. This is the single-account requirement; once a qualifying account is added, secondary accounts such as Business Basic or E1 can be added without desktop-app licences. Its table of plans that include the desktop apps lists, among others, Microsoft 365 E3 and E5 and Office 365 E3 and E5. The same page says Microsoft 365 accounts with a Frontline licence can't be added to new Outlook, and that those users use the web and mobile versions. For Outlook on the web, Microsoft's [Exchange Online page](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web) says it is enabled by default in Exchange Online. Nothing specific to these rule actions is published.

**Meter.** Microsoft publishes no meter or charge for these actions at the time of writing (December 2026).

**Indirect costs.** Telling users that flag and category actions exist in new Outlook rules, and helpdesk time for follow-up items that a rule has cleared or completed.

## Scope

- **Users:** people using new Outlook for Windows or Outlook on the web.
- **Platforms:** Desktop and Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** status Launched, release phase General Availability, target February CY2026; the new Outlook release notes list the actions on 27 March 2026 (Targeted Release) and 29 May 2026.
- **Prerequisite:** the user's Outlook on the web mailbox policy must have **Inbox Rules** enabled for them to create or edit rules in Outlook on the web and new Outlook for Windows.

## Governance guidance

### Before rollout
- Check whether the Outlook on the web mailbox policies assigned to your users have **Inbox Rules** enabled (Exchange admin center > Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules), since that setting decides whether users can create and edit rules in new Outlook and Outlook on the web.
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
cost: Low. The actions come with the Outlook the user already has. Microsoft publishes no meter; the cost is user communication and helpdesk time.
impact: Low. Only users who add the new actions to their own rules notice a change.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].governs; Why it matters; Scope: Prerequisite; Governance guidance: Before rollout / applicability: Enabling Inbox Rules in the user's mailbox policy allows rule creation and editing in Outlook on the web and new Outlook for Windows. | Found: Inbox Rules: If set to Enabled, a user can create and edit custom rules in Outlook on the web and the new Outlook for Windows. | Fix: In Why it matters, replace 'and can do so wherever their Outlook on the web mailbox policy allows inbox rules, which is the default' with 'subject to their account entitlement and Outlook on the web mailbox policy'. Add: 'Microsoft documentation differs on kiosk-plan entitlement: the kiosk troubleshooting article says inbox rules are unavailable in Microsoft 365 kiosk plans, while the Exchange Online service description lists Inbox rules among features available to all plans, including Kiosk.' Cite https://learn.microsoft.com/troubleshoot/exchange/administration/you-dont-have-permissions-to-update-the-options-you-specified-error and https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: Inbox rules automatically perform their specified actions on matching incoming messages without the user checking each message. | Found: Exchange mailboxes come equipped with features to help users organize their incoming mail automatically. These features all operate on the server without user intervention | Fix: Add https://learn.microsoft.com/exchange/client-developer/exchange-web-services/inbox-management-and-ews-in-exchange to sources to support the general statement about automatic inbox-rule processing; retain the warning about badly scoped flag rules as analysis. | Source: https://learn.microsoft.com/exchange/client-developer/exchange-web-services/inbox-management-and-ews-in-exchange
- [supported, minor] Governance controls / behaviour: The New-InboxRule reference warns that creating, modifying, removing, enabling or disabling an inbox rule in Exchange PowerShell removes client-side rules disabled by Outlook. | Found: When you create, modify, remove, enable, or disable an Inbox rule in Exchange PowerShell, any client-side rules disabled by Microsoft Outlook and outbound rules are removed. | Fix: Append: 'The Set-InboxRule reference gives a broader warning: any client-side rules created by Microsoft Outlook are removed when inbox rules are changed through Exchange PowerShell.' Cite https://learn.microsoft.com/powershell/module/exchangepowershell/set-inboxrule?view=exchange-ps. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps
-->
