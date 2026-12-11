---
title: "Outlook: progress indicator when running inbox rules manually in new Outlook for Windows and Outlook on the web"
slug: "outlook-see-progress-when-running-rules-manually-in-the-new-outlook-for-windows-and-web"
roadmapId: 500395
topic: "modern-work"
products: ["Outlook"]
summary: "Users who choose Run Rule Now in new Outlook for Windows or Outlook on the web see a progress indicator in the message list and on the rules page. Cosmetic; no admin action is needed beyond telling the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Outlook. Microsoft's licensing page for new Outlook for Windows says an organisational address needs a plan that includes the desktop Microsoft 365 apps; nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","inbox-rules","outlook-mailbox-policies","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 500395"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500395"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-manage-multiple-inbox-rules-at-once","outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-clear-and-flag-actions-in-new-outlook","outlook-emails-marked-with-external-to-be-supported-as-rules-conditions","outlook-play-a-sound-rule"]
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
    note: "Existing control over inbox rules as a whole, set per Outlook on the web mailbox policy; it is not a setting for the progress indicator. Changes might take up to 60 minutes."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-11"
    note: "New briefing: progress indicator for Run Rule Now in new Outlook for Windows and Outlook on the web, with the existing Inbox Rules policy control."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 37 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected after the independent check: cost rating changed to low with a new rationale, risk rationale reworded, and unsupported statements that the indicator leaves rule behaviour unchanged and that no indicator setting exists removed."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 3
  contradicted: 0
  attempts: 2
  hash: "17d5fa59e9b5fe6dd349cc67b91c125c"
---

## What's changing

When a user chooses **Run Rule Now** on an inbox rule in new Outlook for Windows or Outlook on the web, Outlook now shows a progress indicator in both the message list and the rules page while the rule is being applied. The roadmap item states the aim is to confirm the action is in progress, especially in large mailboxes, so users are not left wondering whether anything is happening.

Microsoft Learn has no page for this feature. The closest documented statement is in the release notes for new Outlook for Windows: the January 9, 2026 entry says users can "Run your Outlook rules in any folder for faster, smarter cleanup. Apply rules to Sent Items, Archive, or custom folders and watch real-time progress as Outlook organizes everything." The release notes do not cite the roadmap item, so treat that entry as the closest match rather than a confirmed description of it. The same page says features in these notes roll out to all versions automatically.

The roadmap record lists the item as Launched, General Availability, with a target of December CY2025, for Desktop and Web.

## Why it matters

For a service owner this is a support change, not a governance one. Running a rule by hand against a large mailbox can take a while; without feedback, users may run it again, edit the rule or raise a ticket. A visible indicator should reduce those calls.

A rule that moves or deletes mail still does so when run by hand, and the January 2026 release notes describe running rules against Sent Items, Archive and custom folders as well. The item is Launched and the release notes say their features roll out automatically, so the useful step is to tell the helpdesk what users will now see.

## Risk assessment

**Data exposure**
- No change: the indicator shows the progress of a rule the user already chose to run, and the roadmap describes no new data access.

**Security & identity**
- No change: Microsoft describes no new permission, sign-in or account behaviour for this feature.

**Autonomy & actions**
- Rules run by hand act on existing mail as their actions define; whether users can create and edit rules at all is governed per Outlook on the web mailbox policy (see the controls table).

**Change & support**
- Users see a new indicator in the message list and on the rules page. Expect fewer "did my rule run?" tickets; brief the helpdesk so the indicator is not mistaken for a stuck sync.

## Cost and licensing

- **Licence:** the feature is part of Outlook. Microsoft's [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that using the desktop app with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that users with Frontline licences are required to use the web and mobile versions of Outlook.
- **Meter:** Microsoft publishes no meter or separate charge for this feature.
- **Indirect cost:** a short helpdesk note.

## Scope

- **Users:** anyone who uses inbox rules in new Outlook for Windows or Outlook on the web, where their Outlook on the web mailbox policy allows inbox rules.
- **Platforms:** Desktop (new Outlook for Windows) and Web, per the roadmap record.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The release notes page for new Outlook for Windows states that Outlook for Windows (new) is currently not available in Azure Government; the roadmap record and that note are reported as Microsoft gives them.
- **Rollout:** the release notes say features in them roll out to all versions automatically.
- **Out of scope:** classic Outlook for Windows, which the roadmap item does not mention.

## Governance guidance

### Before rollout
- Tell the helpdesk that Run Rule Now in new Outlook for Windows and Outlook on the web now shows progress in the message list and on the rules page.
- Check which Outlook on the web mailbox policies have **Inbox Rules** turned off in the Exchange admin center, so support staff know which users will not see rules at all.

### At rollout
- Confirm on a test mailbox in each client that the indicator appears in the message list and on the rules page when a rule is run by hand.

### After rollout
- Watch helpdesk tickets about rules that appear not to run, and point users to the indicator before escalating.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Existing control over inbox rules as a whole, set per Outlook on the web mailbox policy; it is not a setting for the progress indicator. Changes might take up to 60 minutes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The row above is the existing control over inbox rules as a whole. The Exchange admin center page describes **Inbox Rules** as letting a user create and edit custom rules in Outlook on the web and the new Outlook for Windows; the `RulesEnabled` reference describes server-side rules in Outlook on the web, with `$true` as the default. Changes to Outlook on the web mailbox policies might take up to 60 minutes to take effect. Changing a policy needs the permissions listed under the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Open questions

- Is the January 9, 2026 release-notes entry about real-time progress when running rules the same change as this roadmap item, and when did it reach Outlook on the web? Watch the release notes for new Outlook for Windows.
- Will Microsoft add a run-all-rules option alongside the progress indicator in new Outlook? Watch the roadmap and Message center.
- How do the GCC High and DoD entries on the roadmap record fit with the release notes' statement that Outlook for Windows (new) is not available in Azure Government? Watch the release notes page.

<!-- rationale
risk: Low. The roadmap describes a visual progress indicator for a rule the user chooses to run, and describes no new data access.
cost: Low. The known cost is a short helpdesk note; Microsoft publishes no licence or meter specific to the indicator.
impact: Low. Only users who run a rule by hand notice it, most visibly in large mailboxes where a run takes time.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions / behaviour: A rule configured to move mail moves existing messages when run manually. | Found: Searched: "new Outlook" "Run rule now" "move" "delete"; "new Outlook" "rules" "existing messages" "move". Read release-notes-outlook-new and mailbox-policy articles; none states this manual move behaviour. | Fix: Remove 'A rule that moves or deletes mail still does so when run by hand, and' from Why it matters, starting the remaining sentence 'The January 2026 release notes describe running rules against Sent Items, Archive and custom folders as well.' In Autonomy & actions, remove 'Rules run by hand act on existing mail as their actions define;' and begin 'Whether users can create and edit rules at all is governed per Outlook on the web mailbox policy (see the controls table).'
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions / behaviour: A rule configured to delete mail deletes existing messages when run manually. | Found: Searched: "new Outlook" "Run rule now" "move" "delete"; Manage email messages by using rules in Outlook run existing mail move delete new Outlook. Read release-notes-outlook-new and mailbox-policy articles; none states this manual delete behaviour. | Fix: Remove 'A rule that moves or deletes mail still does so when run by hand, and' from Why it matters, starting the remaining sentence 'The January 2026 release notes describe running rules against Sent Items, Archive and custom folders as well.' In Autonomy & actions, remove 'Rules run by hand act on existing mail as their actions define;' and begin 'Whether users can create and edit rules at all is governed per Outlook on the web mailbox policy (see the controls table).'
- [unsupported, blocker] controls[0].ui; Governance controls / admin-path: The linked policy-properties page documents the route Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules in Exchange admin center. | Found: Searched: "configure-outlook-web-app-mailbox-policy-properties" "Inbox Rules" "Information management". Opened that page and create-outlook-web-app-mailbox-policy. The linked properties page stops at expandable sections; only the creation page lists Inbox Rules. | Fix: Change controls[0].ui.docs to https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy, which documents Information management > Inbox Rules. Retain the existing policy-properties source for the route into Manage features. In Governance controls, replace 'The Exchange admin center page describes' with 'The mailbox-policy creation page describes'.
-->
