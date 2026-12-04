---
title: "Outlook: sort the message list by flag status, flag due date or flag start date"
slug: "outlook-sort-by-flag"
roadmapId: 543208
topic: "modern-work"
products: ["Outlook"]
summary: "The roadmap item says Outlook on desktop and web adds sorting by flag status, flag due date and flag start date; it is Launched. Microsoft documents no admin setting for it, so there is nothing to configure; tell users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Uses the licence Outlook already needs: the Outlook for Windows desktop app needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives the web and mobile versions of Outlook. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 543208"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543208"
    kind: "roadmap"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Set-MailboxMessageConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration"
    kind: "learn"
  - title: "Flag"
    url: "https://learn.microsoft.com/exchange/client-developer/web-service-reference/flag"
    kind: "learn"
videos: []
related: ["outlook-add-custom-flag-descriptions-for-clearer-follow-ups","outlook-sort-your-subfolders-from-a-to-z","outlook-new-cloud-policy-controls"]
controls:
  - governs: "Whether users can sort the message list by flag status, due date or start date"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting, mailbox policy parameter or mailbox configuration parameter for message list sorting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: Outlook users can sort email by flag status, flag due date or flag start date; no admin setting documented."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 32 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 31
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "3281a67c272ec61484f708c103ca83d7"
---

## What's changing

Outlook adds three ways to sort email: by flag status, by flag due date and by flag start date. A flag is the follow-up marker a user puts on a message, which can carry a start date and a due date, so these options let a user bring flagged mail, or mail due soonest, to the top of a folder's list.

Microsoft Learn does not describe this feature yet, so what follows is the roadmap's description. The roadmap item names Outlook and lists the Desktop and Web platforms; it does not say which Outlook clients for Windows (classic or new Outlook for Windows) receive the options, and the release notes for new Outlook for Windows do not list the change at the time of writing (December 2026). The item describes sorting as something a user does; it says nothing about changes to the flags themselves.

The roadmap item is **Launched**, in General Availability, with a target of **May CY2026**, for the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds. No Message center post was supplied for this item.

## Why it matters

This is a convenience change to the message list, and it reaches a tenant mainly through support. People who manage follow-ups with flags often ask the service desk how to see flagged mail in date order alongside the rest of the folder; once the option is in their client, the answer is a sort choice rather than a separate flagged-mail view or search folder.

There is nothing for an administrator to configure: Microsoft Learn documents no admin setting or mailbox policy parameter for message list sorting at the time of writing (December 2026). The roadmap describes a sort option each user chooses, so users who never pick it see no change.

## Risk assessment

**Data exposure**
- No change described: the roadmap item concerns the order in which messages a user can already open are listed, not which mailboxes or folders they can reach.

**Security & identity**
- No change described: the roadmap item says nothing about sign-in, permissions or delegation.

**Autonomy & actions**
- No mail action is described: the roadmap item adds sort options and says nothing about setting, clearing or changing flags.

**Change & support**
- The roadmap item lists Desktop and Web without naming the Outlook clients for Windows, so users of one client may find the option missing in another. Expect a few "where is sort by flag" tickets until the client coverage is clear.
- Microsoft Learn documents no admin setting for this behaviour at the time of writing (December 2026); see the controls table.

## Cost and licensing

No licence specific to this feature is published. It is part of Outlook, so it takes Outlook's own licensing. The page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that the Business Basic plan provides the web and mobile versions of Outlook.

That page publishes no meter or separate charge for this feature. The indirect cost is a line in user communications and a service desk note.

## Scope

- **Clients:** the roadmap item names Outlook and lists the Desktop and Web platforms. It does not name classic or new Outlook for Windows, Outlook for Mac or Outlook mobile.
- **Users:** anyone using those clients who chooses one of the flag sort options. The licensing page says users with a Microsoft 365 Frontline licence are required to use the web and mobile versions of Outlook, so for them the change arrives, if at all, through Outlook on the web.
- **Roles:** Microsoft Learn documents no admin setting for the feature.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists.
- **Rollout:** General Availability; the roadmap item is Launched, with a target of May CY2026.

## Governance guidance

### Before rollout
- Check on a pilot user's classic Outlook for Windows, new Outlook for Windows and Outlook on the web which of them offer sort by flag status, flag due date and flag start date.

### At rollout
- Add a line to the next Outlook change communication telling users they can sort a folder by flag status, flag due date or flag start date, in the clients the pilot confirmed.
- Update the service desk knowledge article on finding flagged mail with the new sort options alongside the existing flagged-mail views.

### After rollout
- Review service desk tickets about flagged mail and follow-ups and point users to the sort options where they answer the request.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can sort the message list by flag status, due date or start date</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting, mailbox policy parameter or mailbox configuration parameter for message list sorting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for sorting the message list by flag at the time of writing (December 2026). Outlook on the web mailbox policies also affect new Outlook for Windows, but the Set-OwaMailboxPolicy reference has no parameter for sorting. The Set-MailboxMessageConfiguration reference has sort parameters for conversations, such as ConversationSortOrder, which sets the order of messages in the reading pane in Conversation view, and none for sorting by flag.

## Open questions

- Which Outlook clients for Windows receive the flag sort options: classic Outlook, new Outlook, or both? Watch the release notes for new Outlook for Windows and Message center.
- Does the chosen sort persist per folder and follow the mailbox to other Outlook clients, or is it kept per device?
- Do the options work in shared mailboxes and other accounts a user has added, and on flagged items in search results?

<!-- rationale
risk: Low. The roadmap item describes new sort options for messages a user can already see, not new access to data or any automatic action.
cost: Low. No licence or meter specific to this feature is published; it comes with the licence Outlook already needs, so the only cost is a line in user and service desk communications.
impact: Low. Users notice only when they choose one of the new sort options; administrators have no setting to change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; What's changing; Why it matters; Scope: Users; rationale: impact / default: The feature is user-opt-in, and users who never choose a new sort see no change. | Found: Searched: Outlook "sort by flag" licensing default; Outlook sort by flag status flag due date flag start date admin policy default licensing. Read roadmap, release notes and policy management; none states the arrival default or that existing sort choices are preserved. | Fix: Set defaultState to unknown. Replace 'The roadmap describes a sort option each user chooses, so users who never pick it see no change.' with 'Microsoft has not stated what happens to existing message-list views on arrival.' Replace 'The item describes sorting as something a user does; it says nothing about changes to the flags themselves.' with 'The item says nothing about changes to the flags themselves.' Replace 'Users notice only when they choose one of the new sort options' in the impact rationale with 'The roadmap describes message-list sorting and does not state that existing views change'. In Scope, replace the Users sentence before the licensing discussion with 'Users of the Desktop and Web platforms listed on the roadmap are in scope; specific client coverage remains unclear.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: flag definition / behaviour: A message flag marks an Outlook item for follow-up. | Found: Microsoft Outlook provides a new task flagging system in which certain Outlook items such as mail items or contact items can be flagged for follow-up. | Fix: Add https://learn.microsoft.com/office/vba/outlook/concepts/electronic-business-cards/setting-items-for-follow-up to sources to support the definition of a follow-up flag. | Source: https://learn.microsoft.com/office/vba/outlook/concepts/electronic-business-cards/setting-items-for-follow-up
-->
