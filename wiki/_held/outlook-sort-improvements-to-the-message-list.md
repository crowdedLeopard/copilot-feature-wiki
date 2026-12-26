---
title: "Outlook: extra message list column for the Sort By field, and sorting by Flag Due Date"
slug: "outlook-sort-improvements-to-the-message-list"
roadmapId: 564803
topic: "modern-work"
products: ["Outlook"]
summary: "When a user sorts the Outlook message list by a field other than From, Subject or Date Received, Outlook shows that field as an extra column; Flag Due Date becomes a sort option. Launched. No admin setting is documented; tell users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Takes Outlook's own licensing: the Outlook for Windows desktop app needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives the web and mobile versions of Outlook. Nothing specific to this feature is published."
audiences: ["service-owner","end-user","m365-admin"]
tags: ["outlook","new-outlook","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 564803"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564803"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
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
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-MailboxMessageConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-sort-by-flag","outlook-sort-your-subfolders-from-a-to-z","outlook-add-custom-flag-descriptions-for-clearer-follow-ups"]
controls:
  - governs: "Which fields users can sort the message list by and which columns it shows"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, mailbox policy parameter or mailbox configuration parameter for message list sorting or columns at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-29T23:01:00"
changes:
  - date: "2026-12-07"
    note: "New briefing: Outlook shows the Sort By field as an extra message list column and adds a Flag Due Date sort; no admin setting documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 31 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the default state to on: the new Outlook release notes say their features roll out to all versions automatically."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 33 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 39 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 38
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "a27bd77806f396bbdb2337bc43553a22"
---

## What's changing

Outlook changes how the message list looks when a user sorts a folder. According to the roadmap item, in Outlook on the web and Outlook for Windows, when the Sort By field is not From, Subject or Date Received, Outlook shows an additional column holding the value being sorted on, for example Size. The item also adds Flag Due Date as a field the message list can be sorted by.

The release notes for new Outlook for Windows list, under August 14, 2026: "The message list now shows a fourth content column when you apply sorting." Microsoft does not tie that entry to this roadmap item, but it matches the column change described here. The new Outlook release notes say their features roll out to all versions automatically; the extra column appears when the applicable sorting is used. The same release notes do not list sorting by flag due date at the time of writing (December 2026); the separate briefing on [sorting by flag status, flag due date or flag start date](/features/outlook-sort-by-flag/) covers a related roadmap item. The roadmap item does not say whether classic Outlook for Windows, new Outlook for Windows or both receive the change.

The roadmap item is **Launched**, in General Availability, with a target of **June CY2026**, for the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds, on the Desktop platform. No Message center post was supplied for this item.

## Why it matters

This is a display change in the message list, and it reaches a tenant through users' questions rather than through configuration. A user who sorts by Size or another such field sees the value they sorted on beside each message, and people who track follow-ups with flag due dates gain a sort for that.

Microsoft has not stated what happens to a folder that a user had already sorted by such a field before the change arrived. Microsoft Learn documents no admin setting for message list sorting or columns at the time of writing (December 2026), so the work for a service owner is a line in change communications and an updated service desk answer.

## Risk assessment

**Data exposure**
- No change described: the roadmap item concerns how messages a user can already open are sorted and displayed, not which mailboxes or folders they can reach.

**Security & identity**
- No change described: the roadmap item says nothing about sign-in, permissions or delegation.

**Autonomy & actions**
- No mail action is described: the item adds a display column and a sort option, and says nothing about setting or changing flags or moving mail.

**Change & support**
- The extra column changes the message list layout for users who sort by another field. Expect some "my message list looks different" tickets from users who keep folders sorted by Size or similar.
- The roadmap item names Outlook on the web and Outlook for Windows without saying which Windows client; users who move between clients may see the column or the Flag Due Date sort in one and not the other.

## Cost and licensing

No licence specific to this feature is published; it is part of Outlook and takes Outlook's own licensing. The page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that the Business Basic plan provides the web and mobile versions of Outlook.

That page publishes no meter or separate charge for this feature. The indirect cost is a line in user communications and a service desk note.

## Scope

- **Clients:** the roadmap description names Outlook on the web and Outlook for Windows; the record lists the Desktop platform. It does not say whether classic or new Outlook for Windows is meant.
- **Users:** anyone who sorts a mail folder by a field other than From, Subject or Date Received, or who uses the Flag Due Date sort. The licensing page says users with a Microsoft 365 Frontline licence "are required to use the web and mobile versions of Outlook", so for them the change arrives, if at all, through Outlook on the web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists. The new Outlook release notes page states that "Outlook for Windows (new) is currently not available in Azure Government".
- **Roles:** Microsoft Learn documents no admin setting for the feature.
- **Rollout:** General Availability; the roadmap item is Launched, with a target of June CY2026.

## Governance guidance

### Before rollout
- Check on a pilot user's Outlook on the web and new and classic Outlook for Windows which of them show the extra column when sorting by Size and offer a Flag Due Date sort.

### At rollout
- Add a line to the next Outlook change communication explaining that sorting by a field such as Size now shows that field as a column, and that mail can be sorted by flag due date, in the clients the pilot confirmed.
- Update the service desk knowledge article on message list sorting so agents can explain the extra column and how to return to sorting by Date Received.

### After rollout
- Review service desk tickets about message list layout and flagged mail, and point users to the sort options where they answer the request.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which fields users can sort the message list by and which columns it shows</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, mailbox policy parameter or mailbox configuration parameter for message list sorting or columns at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Message list sorting is a choice each user makes in their own client. Microsoft Learn documents no Exchange admin center setting, Outlook on the web mailbox policy parameter or mailbox configuration parameter that sets the message list's sort field or its columns at the time of writing (December 2026). The sort parameters that do exist on Set-MailboxMessageConfiguration concern something else: ConversationSortOrder "specifies the sorting of messages in the reading pane in Conversation view", and ShowConversationAsTree applies to messages in an expanded conversation.

## Open questions

- Does the extra Sort By column and the Flag Due Date sort reach classic Outlook for Windows, or only new Outlook for Windows and Outlook on the web? Watch the roadmap item and the Outlook release notes.
- Is the "fourth content column" listed in the new Outlook release notes for August 14, 2026 the change this roadmap item describes?
- When does sorting by Flag Due Date appear in the new Outlook release notes, and how does it relate to the separate sort-by-flag roadmap item?
- In GCC High and DoD, where the release notes say new Outlook for Windows is not available in Azure Government, which Outlook client delivers this change?

<!-- rationale
risk: Low. The change alters how the message list displays mail a user can already open; the roadmap item describes no new data access, sharing or automatic action.
cost: Low. The change comes with the Outlook licence users already hold; the only cost is a line in user communications and a service desk note.
impact: Low. Only users who sort a folder by a field other than From, Subject or Date Received, or who choose the new Flag Due Date sort, see a difference.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] rationale: cost / cost: The only cost is a line in user communications and a service desk note. | Found: Searched: Outlook Sort improvements message list fourth column Flag Due Date existing folder sort licensing price meter; Outlook Flag Due Date license. Read the licensing page and release notes; neither states that this feature has no other charge. | Fix: Replace the cost rationale with: 'Low. Outlook's licensing page publishes no feature-specific meter or separate charge. Plan for a line in user communications and a service desk note.' Keep the low cost rating and included licensing model.
-->
