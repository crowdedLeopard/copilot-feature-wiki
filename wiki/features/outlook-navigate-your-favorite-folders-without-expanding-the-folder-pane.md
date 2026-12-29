---
title: "Outlook: favourite folders listed in the collapsed folder pane for one-click switching"
slug: "outlook-navigate-your-favorite-folders-without-expanding-the-folder-pane"
roadmapId: 563810
topic: "modern-work"
products: ["Outlook"]
summary: "When users collapse the folder pane in the new Outlook, their favourite folders appear as a vertical list with item counts. Microsoft documents no admin setting for it; brief helpdesk staff before users notice it."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: "August CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Outlook. New Outlook for Windows with a work account needs a plan that includes the desktop Microsoft 365 apps; Business Basic gives the web and mobile versions of Outlook. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 563810"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=563810"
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
  - title: "Set-MailboxMessageConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration"
    kind: "learn"
videos: []
related: ["outlook-choose-to-show-unread-or-total-count-for-each-folder","outlook-categorize-emails-by-dragging-them-onto-a-favorite-category","outlook-keep-folders-expanded-when-you-restart-outlook","outlook-expand-or-collapse-all-accounts-at-once","outlook-jump-to-any-folder-instantly-with-go-to-folder"]
controls:
  - governs: "Whether users get the favourites list in the collapsed folder pane at all"
    scope: "tenant"
    ui: null
    api: null
    note: "The Outlook web app policies and Set-OwaMailboxPolicy list no favourites or folder pane setting at the time of writing (December 2026)."
  - governs: "Whether the Mail folder pane opens expanded by default for a mailbox in Outlook on the web (existing setting)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxMessageConfiguration -Identity <MailboxIdParameter> -MailFolderPaneExpanded $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration"
    note: "Existing per-mailbox display default, not a switch for the new list; $true is the default value. Microsoft does not document whether it affects the collapsed-pane favourites list."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-12-09"
    note: "New briefing: favourite folders listed in the collapsed folder pane of the new Outlook, with no documented admin setting."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 39
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c9e41a4cab6d147bf817988900ef112d"
---

## What's changing

When a user collapses the folder pane in the new Outlook, their favourite folders now appear as a vertical list in the narrow pane, so they can switch between those folders in one click without expanding the full pane.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Each favourite in the list shows its unread or total count, right-clicking a favourite gives the same options users already have, and the selections persist across sessions. The roadmap presents it as matching the favourites experience in classic Outlook, and tags the item #newoutlookforwindows. It describes the list as appearing when the pane is collapsed and mentions no setting to turn it on.

The roadmap record lists the item as Rolling out, with a preview date of August CY2026 and a target date of September CY2026, for the Web platform. Release phases listed are General Availability and Preview.

## Why it matters

This is a communication item for service owners, not a governance one. The list is built from folders users have already chosen as favourites, and the roadmap describes it as a quicker way to reach them, not as new access to mail.

If nobody acts, users who keep the folder pane collapsed will see a column of their favourite folders and counts in the narrow pane. Expect a few "what is this list" questions, and questions from people moving from classic Outlook, for whom the roadmap says the experience will feel familiar. Microsoft documents no admin setting to hide the list, so the answer is user guidance.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a shortcut to folders the user has already added to favourites, with their existing counts.

**Security & identity**
- No change: nothing in the roadmap item touches sign-in, permissions or folder sharing.

**Autonomy & actions**
- No change: the right-click menu offers "the same options you're used to", according to the roadmap; nothing acts without the user.

**Change & support**
- Users who collapse the pane see a new column of folders and counts. Microsoft documents no admin setting to turn it off (see the controls table), so helpdesk staff need to know the list comes from the user's own favourites.
- The roadmap lists the Web platform while tagging the item for new Outlook for Windows, so users on the two clients may report it at different times.

## Cost and licensing

The feature is part of Outlook and comes with the licence Outlook needs. The [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that using the Outlook for Windows desktop app with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan gives access through the web and mobile versions of Outlook. The same page says users with Microsoft 365 frontline licences are required to use the web and mobile versions.

Microsoft publishes no separate licence, meter or charge for this feature. The cost the sources show is the time to brief helpdesk staff and update adoption material.

## Scope

- **Clients:** the record lists the Web platform and tags the item #newoutlookforwindows; the roadmap describes it as built into the new Outlook. It does not name classic Outlook for Windows, Outlook for Mac or Outlook mobile.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Users:** anyone using the new Outlook under the licences above who has favourite folders and collapses the folder pane.
- **Who sets it:** nobody needs to. Microsoft Learn documents no admin role or setting for it at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Tell helpdesk staff that a vertical list of folders in the collapsed folder pane is the user's own favourites, and that the right-click menu works there as it does in the full pane.
- Add the collapsed-pane favourites list to new Outlook adoption notes for users moving from classic Outlook, since the roadmap pitches it at them.

### At rollout
- Check in a pilot mailbox in Outlook on the web and in new Outlook for Windows when the list appears, since the record lists only the Web platform.
- Check in the same pilot whether favourites from shared or delegated mailboxes appear in the collapsed list and show their counts.

### After rollout
- Watch Message center and the Set-MailboxMessageConfiguration reference for a setting that controls the collapsed-pane list, since none is documented today (see the controls table).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users get the favourites list in the collapsed folder pane at all</strong><br><small>Tenant</small><br><small class="controls__note">The Outlook web app policies and Set-OwaMailboxPolicy list no favourites or folder pane setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Mail folder pane opens expanded by default for a mailbox in Outlook on the web (existing setting)</strong><br><small>User</small><br><small class="controls__note">Existing per-mailbox display default, not a switch for the new list; $true is the default value. Microsoft does not document whether it affects the collapsed-pane favourites list.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxMessageConfiguration -Identity &lt;MailboxIdParameter&gt; -MailFolderPaneExpanded $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roadmap describes the list as appearing whenever the folder pane is collapsed. The Set-OwaMailboxPolicy reference, which holds the Outlook on the web mailbox policy settings that Microsoft says mostly apply to both Outlook on the web and new Outlook for Windows, has no favourites or folder pane parameter at the time of writing (December 2026).

Set-MailboxMessageConfiguration holds per-mailbox display defaults for Outlook on the web, and its reference says some of these settings also apply to the new Outlook client. Besides MailFolderPaneExpanded (in the table), it has IsFavoritesFolderTreeCollapsed, which sets whether the Favorites folder tree is collapsed by default in Outlook on the web. Neither is described as controlling the new collapsed-pane list. Running the cmdlet needs Exchange permissions assigned to the administrator.

## Open questions

- Does the collapsed-pane list reach new Outlook for Windows at the same time as Outlook on the web, given that the record lists only the Web platform? Watch Message center for a post on this item.
- Can a user hide the list while keeping favourites in the expanded pane, and does MailFolderPaneExpanded or IsFavoritesFolderTreeCollapsed affect it?
- Are favourites from shared mailboxes, delegated folders and the online archive shown in the collapsed list, with their counts?
- Is the persisted selection stored with the mailbox, so it follows the user between clients, or kept per device?

<!-- rationale
risk: Low. The roadmap describes a navigation shortcut to folders users have already marked as favourites; it describes no new data access, sharing or automation.
cost: Low. The feature comes with the licence Outlook already needs; the only known cost is the time to brief helpdesk staff. No separate price or meter is published for it.
impact: Low. Only users who collapse the folder pane and have favourite folders see the new list, according to the roadmap's description.
-->
