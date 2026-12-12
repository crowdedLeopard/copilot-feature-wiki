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
defaultState: "unknown"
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
  - title: "Setting Items for Follow-up"
    url: "https://learn.microsoft.com/office/vba/outlook/concepts/electronic-business-cards/setting-items-for-follow-up"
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
  - date: "2026-12-04"
    note: "Corrected the default state to Not stated: Microsoft has not said what happens to existing message-list views on arrival; added a source for what a follow-up flag is."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 40 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 38
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "06af607b062b00af291ab1c656ac7a50"
---

## What's changing

Outlook adds three ways to sort email: by flag status, by flag due date and by flag start date. A flag is the follow-up marker a user puts on a message, which can carry a start date and a due date, so these options let a user bring flagged mail, or mail due soonest, to the top of a folder's list.

Microsoft Learn does not describe this feature yet, so what follows is the roadmap's description. The roadmap item names Outlook and lists the Desktop and Web platforms; it does not say which Outlook clients for Windows (classic or new Outlook for Windows) receive the options, and the release notes for new Outlook for Windows do not list the change at the time of writing (December 2026). The item says nothing about changes to the flags themselves.

The roadmap item is **Launched**, in General Availability, with a target of **May CY2026**, for the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds. No Message center post was supplied for this item.

## Why it matters

This is a convenience change to the message list, and it reaches a tenant mainly through support. People who manage follow-ups with flags often ask the service desk how to see flagged mail in date order alongside the rest of the folder; once the option is in their client, the answer is a sort choice rather than a separate flagged-mail view or search folder.

There is nothing for an administrator to configure: Microsoft Learn documents no admin setting or mailbox policy parameter for message list sorting at the time of writing (December 2026). Microsoft has not stated what happens to existing message-list views on arrival.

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
- **Users:** Users of the Desktop and Web platforms listed on the roadmap are in scope; specific client coverage remains unclear. The licensing page says users with a Microsoft 365 Frontline licence are required to use the web and mobile versions of Outlook, so for them the change arrives, if at all, through Outlook on the web.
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
impact: Low. The roadmap describes message-list sorting and does not state that existing views change; administrators have no setting to change.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: first paragraph; Why it matters / behaviour: The new sort options can bring flagged mail to the top of a folder's list alongside other messages. | Found: Searched: Outlook "sort by flag"; Outlook "flag due date" "sort"; "Change how the message list is displayed in Outlook" flag sort due date earliest. Read roadmap, Outlook and Copilot release notes, Flag and Setting Items for Follow-up; none establishes flagged-versus-unflagged placement. | Fix: Remove the clause beginning ', so these options let a user' from the first paragraph of What's changing. Replace the sentence beginning 'People who manage follow-ups' in Why it matters with 'Tell users who manage follow-ups with flags about the new sort options once the pilot confirms their client offers them.'
- [unsupported, major] What's changing: first paragraph; Why it matters / behaviour: The new sort options can bring mail due soonest to the top of a folder's list. | Found: Searched: Outlook "flag due date" "flag start date" sorting; "Change how the message list is displayed in Outlook" flag sort due date earliest. Read roadmap, Outlook and Copilot release notes, Flag and Setting Items for Follow-up; none states earliest-due placement for these options. | Fix: Remove the clause beginning ', so these options let a user' from the first paragraph of What's changing. Replace the sentence beginning 'People who manage follow-ups' in Why it matters with 'Tell users who manage follow-ups with flags about the new sort options once the pilot confirms their client offers them.'
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn does not describe this feature yet. | Found: We will also support sorting by Flag Due Date. 1. Open Outlook for Web or Windows. 2. Click the Sort By dropdown above your message list. 3. Select a field like Size or Flag Due Date to see the new column appear. | Fix: Replace 'Microsoft Learn does not describe this feature yet, so what follows is the roadmap's description.' with 'The roadmap item describes these three sort options.' Learn's November 17, 2026 Copilot release notes describe Flag Due Date sorting under related roadmap item 564803, not all three options together. | Source: https://learn.microsoft.com/copilot/improve/release-notes
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: first paragraph / behaviour: Outlook has an existing search-folder mechanism for its flagged-item To-Do view. | Found: Flagged items don't appear in the To-Do list. For the To-Do issue, right-click the To-Do Search folder, and then select Edit Search Criteria. | Fix: Add https://learn.microsoft.com/troubleshoot/outlook/user-interface/outlook-search-folders-issue-online-mode to sources for the existing flagged-item search-folder mechanism. | Source: https://learn.microsoft.com/troubleshoot/outlook/user-interface/outlook-search-folders-issue-online-mode
-->
