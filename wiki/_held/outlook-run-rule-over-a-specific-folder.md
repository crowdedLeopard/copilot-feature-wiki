---
title: "Outlook: run an existing inbox rule over a chosen folder in new Outlook for Windows and Outlook on the web"
slug: "outlook-run-rule-over-a-specific-folder"
roadmapId: 523215
topic: "modern-work"
products: ["Outlook"]
summary: "Users can apply an existing inbox rule to Sent Items, Archive or any custom folder on demand. It reaches users with Outlook updates; no admin action is required, but check who can create rules and how external forwarding is controlled."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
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
  notes: "Part of Outlook: new Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, and web-only plans such as Business Basic use Outlook on the web. No licence or charge specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","inbox-rules","outlook-mailbox-policies","exchange","defender-for-office-365","gcc","gcc-high","dod"]
sources:
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 523215"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523215"
    kind: "roadmap"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Which mailbox policy, and so which feature settings, a mailbox gets (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Automatic forwarding to external recipients by Inbox rules (Microsoft Defender portal)"
    url: "https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure"
    kind: "learn"
  - title: "Automatic forwarding to external recipients by Inbox rules (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-mailbox-policies","outlook-play-a-sound-rule","outlook-rule-to-display-desktop-alert-496141"]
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
    note: "Existing control over rules in general. Its effect on running existing rules over a folder is not documented."
  - governs: "Which mailbox policy, and so which feature settings, a mailbox gets"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "Use to give a subset of mailboxes a policy with Inbox Rules turned off."
  - governs: "Switch for running a rule over a chosen folder, separate from inbox rules"
    scope: "tenant"
    ui: null
    api: null
    note: "No such setting is documented in Set-OwaMailboxPolicy or the mailbox policy feature list at the time of writing (December 2026)."
  - governs: "Automatic forwarding to external recipients by Inbox rules"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Policies > Anti-spam > policy > Edit > Forwarding rules > Automatic forwarding rules"
      docs: "https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure"
    api:
      kind: "powershell"
      call: "Set-HostedOutboundSpamFilterPolicy -Identity <policy> -AutoForwardingMode Off"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps"
    note: "Existing control; does not affect internal forwarding. Whether a forward from running a rule over a folder counts as automatic forwarding is not documented."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-12"
    note: "New briefing: running a rule over a chosen folder in new Outlook, with the mailbox policy Inbox Rules control and the external forwarding policy."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "0ba27b82545f6eeb0dafed90fb21d3b8"
---

## What's changing

Users can run an existing inbox rule over a folder they choose, instead of the rule acting only on incoming mail in the Inbox. The roadmap item describes it as letting users "manually apply an existing rule to a chosen folder", and tags it for new Outlook for Windows.

Microsoft's release notes for new Outlook for Windows list the feature in the January 9, 2026 release: "Run your Outlook rules in any folder for faster, smarter cleanup. Apply rules to Sent Items, Archive, or custom folders and watch real-time progress as Outlook organizes everything." The same notes say that features in them "roll out to all versions automatically". Both sources describe running a rule this way as something the user starts.

Beyond that release-note entry, Microsoft Learn does not describe the feature at the time of writing (December 2026). Which rule actions take effect on stored mail, and whether a run can be undone, are not yet documented.

The roadmap item is **Launched** (General Availability), with a target of January CY2026, for Desktop and Web, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This puts a bulk action in users' hands. A rule that moves, categorises or deletes mail can now be pointed at mail already stored in Sent Items, Archive or a custom folder, and the release notes list "permanently deleting messages" among the actions inbox rules can take. For most users this is a tidy-up tool; the exposure is a rule whose actions are wrong for the folder it is run over.

If nobody acts, the option reaches users through normal new Outlook updates, and nothing runs until a user chooses to run a rule. Microsoft documents no switch for this option on its own; the existing **Inbox Rules** feature in Outlook on the web mailbox policies decides who can create and edit rules at all. Expect helpdesk calls about mail that moved or vanished after a user ran a rule over a large folder.

## Risk assessment

**Data exposure**
- A rule with a forwarding action, run over a folder of stored mail, could send many existing messages at once if that action takes effect; Microsoft has not documented which actions run when a rule is applied to a folder. For external recipients, an outbound spam policy set to **Off - Forwarding is disabled** disables Inbox rules that redirect messages to external addresses (row 4). It does not affect forwarding between internal users.

**Security & identity**
- No new sign-in or permission is described: the feature runs rules the user already has, in Outlook.

**Autonomy & actions**
- A rule runs over a folder when the user starts it, according to the roadmap item and the release notes. A rule that permanently deletes messages, run over Archive or Sent Items, could remove many items in one pass. The **Inbox Rules** setting in the mailbox policy (row 1) controls whether users can create and edit rules; its effect on running rules that already exist is not documented.

**Change & support**
- Users may run a rule over the wrong folder. The mailbox policy's **Recover deleted items** setting decides whether users can view items deleted from the Deleted Items folder and recover them, which shapes how many of these calls reach the helpdesk.

## Cost and licensing

The feature is part of Outlook and takes Outlook's licence. *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that the Business Basic plan gives access through the web and mobile versions of Outlook. Users with Frontline licences "are required to use the web and mobile versions of Outlook and Microsoft 365 apps".

No licence, price or meter specific to running a rule over a folder is published. The indirect cost is user communication and helpdesk time for mail moved or deleted by a rule run over the wrong folder.

## Scope

- **Users:** people who use new Outlook for Windows or Outlook on the web (the roadmap's Desktop and Web platforms).
- **Licences:** new Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps; web-only plans such as Business Basic use Outlook on the web.
- **Roles:** changing or assigning Outlook on the web mailbox policies needs the permissions listed under "Outlook on the web mailbox policies" in *Feature permissions in Exchange Online*.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The new Outlook release notes state that "Outlook for Windows (new) is currently not available in Azure Government"; government tenants should confirm which client brings the feature to them.
- **Rollout:** delivered with new Outlook updates, which the release notes say roll out to all versions automatically.

## Governance guidance

### Before rollout
- Check which Outlook on the web mailbox policies have **Inbox Rules** turned off (Exchange admin center > Roles > Outlook web app policies), so you know which users can create rules to run.
- Set **Automatic forwarding rules** in your outbound spam policies to **On - Forwarding is enabled** or **Off - Forwarding is disabled** explicitly; Microsoft advises this instead of **Automatic - System-controlled** because that value's behaviour can differ by organisation.
- Test in a pilot mailbox whether a rule with a forward or permanent-delete action acts on stored mail when run over a folder, and record the result for the helpdesk.

### At rollout
- Tell users that running a rule over Sent Items, Archive or a custom folder applies that rule's actions to mail already stored there, and to check a rule's actions before running it.
- Brief the helpdesk on the **Recover deleted items** setting in each mailbox policy and what users can restore themselves.

### After rollout
- Assign a mailbox policy with **Inbox Rules** turned off to mailboxes where users should not create or edit rules, using Set-CasMailbox or the mailbox's **Manage email apps settings** flyout.
- Watch the new Outlook release notes and Message center for documentation of which rule actions run over a folder.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Existing control over rules in general. Its effect on running existing rules over a folder is not documented.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which mailbox policy, and so which feature settings, a mailbox gets</strong><br><small>User</small><br><small class="controls__note">Use to give a subset of mailboxes a policy with Inbox Rules turned off.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for running a rule over a chosen folder, separate from inbox rules</strong><br><small>Tenant</small><br><small class="controls__note">No such setting is documented in Set-OwaMailboxPolicy or the mailbox policy feature list at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Automatic forwarding to external recipients by Inbox rules</strong><br><small>Tenant</small><br><small class="controls__note">Existing control; does not affect internal forwarding. Whether a forward from running a rule over a folder counts as automatic forwarding is not documented.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Policies › Anti-spam › policy › Edit › Forwarding rules › Automatic forwarding rules <a href="https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-HostedOutboundSpamFilterPolicy -Identity &lt;policy&gt; -AutoForwardingMode Off</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that decides whether users can run a rule over a folder separately from inbox rules in general (row 3). The **Inbox Rules** feature (RulesEnabled) governs creating and editing rules: the Set-OwaMailboxPolicy reference describes RulesEnabled in terms of Outlook on the web, while the Exchange admin center pages say mailbox policies control features in both Outlook on the web and new Outlook for Windows. A mailbox policy reaches a user through the policy assigned to their mailbox (row 2); in Exchange Online the default policy is named OwaMailboxPolicy-Default. The outbound spam policy (row 4) covers Inbox rules that redirect messages to external addresses; whether a forward made by running a rule over a folder counts as automatic forwarding is not documented.

## Open questions

- Which rule actions take effect when a rule is run over a folder, forwarding, redirecting and permanent deletion included? Watch the new Outlook release notes.
- Does turning off **Inbox Rules** (RulesEnabled $false) in a mailbox policy also remove the option to run existing rules over a folder?
- Is a forward made by running a rule over a folder stopped by an outbound spam policy set to **Off - Forwarding is disabled**?
- Can a rule be run over folders in a shared mailbox, a delegated mailbox or the online archive?
- Which client brings the feature to GCC High and DoD tenants, given the release notes say new Outlook for Windows is not available in Azure Government?

<!-- rationale
risk: Low. A user runs rules they already have over their own folders, on demand; the exposure is a delete or forward rule run over a large folder, and Microsoft has not documented which actions run.
cost: Low. The feature comes with Outlook's existing licence and no separate licence or meter is published; the cost is user communication and helpdesk time.
impact: Low. Nothing runs until a user chooses to run a rule over a folder; users who never do so see only a new option in Outlook.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].note; Governance controls; Open questions / absence: Microsoft has not documented whether the external-forwarding control covers forwarding produced by running an existing Inbox rule over a folder. | Found: Disabling automatic forwarding disables any Inbox rules or mailbox forwarding (also known as SMTP forwarding) that redirects messages to external addresses. | Fix: Replace the applicability caveat in controls[3].note and Governance controls with: 'Microsoft states that disabling automatic forwarding disables any Inbox rules that redirect messages to external addresses. Which actions the folder-run feature executes is not yet documented.' Remove the Open questions bullet asking whether the outbound policy stops such forwarding. Keep the separate question about which actions execute; the documented general coverage does not establish that the folder-run feature executes a forwarding action. | Source: https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Inbox rules can move messages. | Found: moveToFolder | String | The ID of the folder that a message will be moved to. | Fix: Add https://learn.microsoft.com/graph/api/resources/messageruleactions?view=graph-rest-1.0 to sources for the general rule-action descriptions; it does not establish which actions the folder-run feature executes. | Source: https://learn.microsoft.com/graph/api/resources/messageruleactions?view=graph-rest-1.0
- [supported, minor] Why it matters / behaviour: Inbox rules can categorise messages. | Found: assignCategories | String collection | A list of categories to be assigned to a message. | Fix: Cite https://learn.microsoft.com/graph/api/resources/messageruleactions?view=graph-rest-1.0 for the general categorisation action. | Source: https://learn.microsoft.com/graph/api/resources/messageruleactions?view=graph-rest-1.0
- [supported, minor] Why it matters; rationale: risk / behaviour: Inbox rules can delete messages. | Found: delete | Boolean | Indicates whether a message should be moved to the Deleted Items folder. | Fix: Cite https://learn.microsoft.com/graph/api/resources/messageruleactions?view=graph-rest-1.0 for the general deletion action. | Source: https://learn.microsoft.com/graph/api/resources/messageruleactions?view=graph-rest-1.0
- [supported, minor] front matter: licensing.notes; Scope: Licences; Cost and licensing / licensing: Business Basic provides access through Outlook on the web. | Found: The Business Basic plan provides access to productivity tools through the web and mobile versions of Outlook and Microsoft 365. | Fix: Replace 'web-only plans such as Business Basic use Outlook on the web' in licensing.notes and Scope with: 'Business Basic includes web and mobile Outlook; Business Basic or E1 accounts can also be added as secondary accounts in new Outlook when another signed-in account has a qualifying desktop-app licence.' Add that same qualification after the Business Basic sentence in Cost and licensing. Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist directs readers to review Recover deleted items, but the controls table contains no row for it. | Found: Brief the helpdesk on the Recover deleted items setting in each mailbox policy and what users can restore themselves. The four control rows cover Inbox Rules, policy assignment, the separate folder-run switch and external forwarding. | Fix: Remove the At rollout checklist bullet beginning 'Brief the helpdesk on the Recover deleted items setting': it directs readers to review a control that has no row in the controls table. The factual description in Risk assessment can remain.
-->
