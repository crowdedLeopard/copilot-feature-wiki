---
title: "Outlook: mark as read changes for the Unread filter and popout windows in new Outlook and Outlook on the web"
slug: "outlook-mark-as-read-improvements"
roadmapId: 577546
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to change when new Outlook for Windows and Outlook on the web mark mail as read: in the Unread filter, and always when a message opens in a popout. Target January CY2027. Tell users who triage by unread state."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Outlook itself. The new Outlook licensing page says desktop Outlook needs a plan that includes the desktop Microsoft 365 apps, and that Business Basic gives the web and mobile versions. Nothing licence-specific to this change is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["outlook","new-outlook","exchange","personal-settings","user-experience","powershell"]
sources:
  - title: "Outlook: Mark as read improvements"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577546"
    kind: "roadmap"
  - title: "Set-MailboxMessageConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Use and configure the Reading Pane to preview messages in Outlook"
    url: "https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook"
    kind: "docs"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-choose-to-show-unread-or-total-count-for-each-folder"]
controls:
  - governs: "When an item in the reading pane is marked as read for a mailbox (Delayed, OnSelectionChange or Never)"
    scope: "user"
    ui:
      surface: "New Outlook for Windows"
      path: "File > Settings > Mail > Message handling > Mark as read"
      docs: "https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook"
    api:
      kind: "powershell"
      call: "Set-MailboxMessageConfiguration -Identity <MailboxIdParameter> -PreviewMarkAsReadBehavior <Delayed | OnSelectionChange | Never>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    note: "Default is OnSelectionChange. Per the roadmap, the Unread filter will follow this setting; popouts will mark items read regardless of it."
  - governs: "Seconds to wait before an item in the reading pane is marked as read"
    scope: "user"
    ui:
      surface: "New Outlook for Windows"
      path: "File > Settings > Mail > Message handling > Mark as read"
      docs: "https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook"
    api:
      kind: "powershell"
      call: "Set-MailboxMessageConfiguration -Identity <MailboxIdParameter> -PreviewMarkAsReadDelaytime <integer 0 to 30>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    note: "Default 5 seconds. Meaningful only when PreviewMarkAsReadBehavior is Delayed. Microsoft documents the user route to Mark as read options, but this support page does not enumerate their delay labels."
  - governs: "Whether opening an item in a popout marks it as read"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap says popouts will mark items as read regardless of the reading pane setting."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned mark as read changes for the Unread filter and popouts, with the per-mailbox reading pane cmdlet that governs part of it."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 40 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: added the new Outlook user path to the Mark as read setting in both reading pane rows, removed the unsupported 'no admin action is required' and 'no new data' statements, and reworded the risk and cost rationales."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-15"
    note: "Target moved from November CY2026 to January CY2027; the new Outlook path to Mark as read now starts at File, and users on the Popout only reading pane layout are called out."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-15"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "79cb08ab076d375cd9c567e63f59242d"
---

## What's changing

Microsoft plans to change when Outlook marks a message as read. The roadmap item says that "Mark as read will be updated to better match user expectations", and describes two changes:

- **Unread filter.** When a user works through mail with the Unread filter on, items "will also be marked as read in coherence with the existing 'Mark as read when using the reading pane' setting".
- **Popout windows.** Opening an item in a popout "will now mark it as read regardless of that setting".

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. The reading pane setting it refers to already exists: the Exchange Online reference for `Set-MailboxMessageConfiguration` describes `PreviewMarkAsReadBehavior` as "the options for marking an item as Read in the reading pane", with the values Delayed, OnSelectionChange and Never, and OnSelectionChange as the default. In new Outlook, users reach the same choice under **File > Settings > Mail > Message handling > Mark as read**.

The roadmap item is tagged for new Outlook for Windows and lists the Desktop and Web platforms. Its status is In development, with a target of January CY2027 for general availability in the Worldwide (Standard Multi-Tenant) cloud; the target was previously November CY2026. Microsoft has not given a rollout window or stated whether the change arrives on by default.

## Why it matters

Read state is how many people and teams track what still needs attention. Under the planned change, a user who has set reading pane marking to Never, to keep messages unread until they act on them, would still see a message marked as read when they open it in a popout. New Outlook also offers a **Popout only** reading pane layout, in which messages open in a separate window; expect users on that layout to find every message they open marked as read once the change ships. Expect helpdesk questions from users who find messages read that they believe they did not finish, and from teams that work a mailbox by its unread messages.

Microsoft has not stated whether the change is on by default or how it arrives. The roadmap describes it as an update to existing behaviour, with no opt-in mentioned, so plan on users seeing it once it ships and brief them before then. With a January CY2027 target, that briefing is due within weeks.

## Risk assessment

**Data exposure**
- The roadmap describes changes to when messages are marked as read.

**Security & identity**
- No change: the roadmap item describes no change to sign-in, permissions or delegation.

**Autonomy & actions**
- Outlook will change an item's read state in two more cases (the Unread filter and popouts). The roadmap describes both as following from the user opening or filtering mail.

**Change & support**
- Opening a popout will mark an item as read "regardless of" the reading pane setting, so the per-mailbox `PreviewMarkAsReadBehavior` value an administrator or user has set will not keep popout-opened items unread. Microsoft Learn documents no setting that governs the popout behaviour at the time of writing (December 2026).
- Users who rely on the Unread filter to keep a working list may see items leave it sooner than they expect, depending on their reading pane setting.

## Cost and licensing

- **Licence.** The change is part of Outlook. The [new Outlook licensing page](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app with a Microsoft 365 organisational email address "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that the Business Basic plan gives access through the web and mobile versions of Outlook.
- **Meter.** Microsoft publishes no meter or charge for this change.
- **Indirect costs.** Admin time to brief users and handle helpdesk questions about read state.
- **Not yet published.** Nothing licence-specific to this change.

## Scope

- **Clients:** the roadmap item is tagged for new Outlook for Windows and lists the Desktop and Web platforms. Classic Outlook for Windows is not mentioned.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, targeted for January CY2027; status In development.
- **Users:** licensing for new Outlook is as above; the licensing page says accounts with a Frontline licence cannot be added to new Outlook and use the web and mobile versions instead.
- **Configuration:** the reading pane setting is per mailbox. Users change it in new Outlook under File > Settings > Mail > Message handling; administrators can set it with `Set-MailboxMessageConfiguration` in Exchange Online PowerShell, and the cmdlet page says permissions must be assigned before it can be run.

## Governance guidance

### Before rollout
- Tell users who keep mail unread until they act on it, including those on the Popout only reading pane layout, that under the planned change opening a message in a popout marks it as read whatever their reading pane setting.
- Decide the `PreviewMarkAsReadBehavior` value for mailboxes that are worked by their unread items, and set it with `Set-MailboxMessageConfiguration` in Exchange Online PowerShell, since the roadmap says the Unread filter will follow it.
- Brief the helpdesk that items marked as read in a popout or while using the Unread filter are the planned behaviour, not a fault.

### At rollout
- Watch the roadmap item and Message center for a post that gives the rollout window and confirms the default.
- Confirm in a test mailbox that items opened in a popout are marked as read with the reading pane setting at Never.

### After rollout
- Reset `PreviewMarkAsReadBehavior` or `PreviewMarkAsReadDelaytime` for mailboxes whose owners ask for different Unread filter behaviour.
- Point users who want an item back in their unread list to marking it as unread by hand.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>When an item in the reading pane is marked as read for a mailbox (Delayed, OnSelectionChange or Never)</strong><br><small>User</small><br><small class="controls__note">Default is OnSelectionChange. Per the roadmap, the Unread filter will follow this setting; popouts will mark items read regardless of it.</small></td><td data-label="Admin UI"><strong>New Outlook for Windows</strong><br>File › Settings › Mail › Message handling › Mark as read <a href="https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxMessageConfiguration -Identity &lt;MailboxIdParameter&gt; -PreviewMarkAsReadBehavior &lt;Delayed | OnSelectionChange | Never&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Seconds to wait before an item in the reading pane is marked as read</strong><br><small>User</small><br><small class="controls__note">Default 5 seconds. Meaningful only when PreviewMarkAsReadBehavior is Delayed. Microsoft documents the user route to Mark as read options, but this support page does not enumerate their delay labels.</small></td><td data-label="Admin UI"><strong>New Outlook for Windows</strong><br>File › Settings › Mail › Message handling › Mark as read <a href="https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxMessageConfiguration -Identity &lt;MailboxIdParameter&gt; -PreviewMarkAsReadDelaytime &lt;integer 0 to 30&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether opening an item in a popout marks it as read</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap says popouts will mark items as read regardless of the reading pane setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The reading pane setting is set per mailbox, not per tenant. The cmdlet reference describes `PreviewMarkAsReadBehavior` and `PreviewMarkAsReadDelaytime` as settings for the user in Outlook on the web, and Microsoft's page on mapping classic Outlook policies to new Outlook names the same cmdlet and parameters as the new Outlook equivalent of the classic reading pane Mark as Read policies.
- The same mapping page says all ADMX policies and most Cloud Policy service policies apply only to classic Outlook, so Group Policy for classic Outlook's reading pane does not set this behaviour in new Outlook.
- Per the roadmap, the popout change applies regardless of the reading pane setting, so the rows above do not govern it.
- `PreviewMarkAsReadDelaytime` takes effect only when `PreviewMarkAsReadBehavior` is Delayed.

## Open questions

- Will the change be on by default for all users of new Outlook and Outlook on the web, or staged through targeted release first? Watch Message center for a post on this item.
- Will there be a user or admin setting to stop popout windows marking items as read, now that the roadmap says this happens regardless of the reading pane setting?
- How will the Unread filter treat an item when the reading pane setting is Never or Delayed: does it stay in the filtered list until the user moves away?
- Does the change reach classic Outlook for Windows, which the roadmap item does not mention?

<!-- rationale
risk: Low. The roadmap describes an update to when messages are marked as read; the main concern is users relying on unread state to track unfinished work.
cost: Low. Plan for time to brief users and answer helpdesk questions about read state. Microsoft has not published a meter or charge specific to this change.
impact: Medium. People who triage mail with the Unread filter or open messages in popout windows in new Outlook and Outlook on the web will see mail marked as read differently.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; front matter: changes, 2026-12-15 / date: The target was previously November CY2026. | Found: Searched: '"577546" "November" "2026"' and 'Outlook "Mark as read improvements" "November"'. Read the supplied current roadmap record and new Outlook release notes; neither establishes a previous November CY2026 target. | Fix: Remove '; the target was previously November CY2026' from What's changing. In the December 15 change note, replace 'Target moved from November CY2026 to January CY2027' with 'Current roadmap target: January CY2027'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: After rollout / behaviour: Users can manually mark an individual message unread again. | Found: Right-click an item in a folder, and then select Mark as Unread. This returns the individual message item to the unread status. | Fix: Add https://learn.microsoft.com/troubleshoot/outlook/user-interface/cannot-undo-changes-if-marking-all-messages-as-read to sources to support the advice about manually marking a message unread. | Source: https://learn.microsoft.com/troubleshoot/outlook/user-interface/cannot-undo-changes-if-marking-all-messages-as-read
-->
