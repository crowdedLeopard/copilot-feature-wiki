---
title: "Outlook: mark as read changes for the Unread filter and popout windows in new Outlook and Outlook on the web"
slug: "outlook-mark-as-read-improvements"
roadmapId: 577546
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to change when new Outlook for Windows and Outlook on the web mark mail as read: in the Unread filter, and always when a message opens in a popout. No admin action is required; tell users who triage by unread state."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "November CY2026"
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
videos: []
related: ["outlook-choose-to-show-unread-or-total-count-for-each-folder","outlook-new-cloud-policy-controls"]
controls:
  - governs: "When an item in the reading pane is marked as read for a mailbox (Delayed, OnSelectionChange or Never)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxMessageConfiguration -Identity <MailboxIdParameter> -PreviewMarkAsReadBehavior <Delayed | OnSelectionChange | Never>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    note: "Default is OnSelectionChange. Per the roadmap, the Unread filter will follow this setting; popouts will mark items read regardless of it."
  - governs: "Seconds to wait before an item in the reading pane is marked as read"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxMessageConfiguration -Identity <MailboxIdParameter> -PreviewMarkAsReadDelaytime <integer 0 to 30>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    note: "Default 5 seconds. Meaningful only when PreviewMarkAsReadBehavior is Delayed."
  - governs: "Whether opening an item in a popout marks it as read"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap says popouts will mark items as read regardless of the reading pane setting."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-22T22:58:40"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned mark as read changes for the Unread filter and popouts, with the per-mailbox reading pane cmdlet that governs part of it."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 40 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 34
  unconfirmed: 4
  contradicted: 2
  attempts: 1
  hash: "508250faa6b27a00a4f2229bb10f9890"
---

## What's changing

Microsoft plans to change when Outlook marks a message as read. The roadmap item says that "Mark as read will be updated to better match user expectations", and describes two changes:

- **Unread filter.** When a user works through mail with the Unread filter on, items "will also be marked as read in coherence with the existing 'Mark as read when using the reading pane' setting".
- **Popout windows.** Opening an item in a popout "will now mark it as read regardless of that setting".

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. The reading pane setting it refers to already exists: the Exchange Online reference for `Set-MailboxMessageConfiguration` describes `PreviewMarkAsReadBehavior` as "the options for marking an item as Read in the reading pane", with the values Delayed, OnSelectionChange and Never, and OnSelectionChange as the default.

The roadmap item is tagged for new Outlook for Windows and lists the Desktop and Web platforms. Its status is In development, with a target of November CY2026 for general availability in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not given a rollout window or stated whether the change arrives on by default.

## Why it matters

Read state is how many people and teams track what still needs attention. Under the planned change, a user who has set reading pane marking to Never, to keep messages unread until they act on them, would still see a message marked as read when they open it in a popout. Expect helpdesk questions from users who find messages read that they believe they did not finish, and from teams that work a mailbox by its unread messages.

Microsoft has not stated whether the change is on by default or how it arrives. The roadmap describes it as an update to existing behaviour, with no opt-in mentioned, so plan on users seeing it once it ships and brief them before then.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a change to read state only, and nothing new is read or shared.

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
- **Release phase:** General Availability, targeted for November CY2026; status In development.
- **Users:** licensing for new Outlook is as above; the licensing page says accounts with a Frontline licence cannot be added to new Outlook and use the web and mobile versions instead.
- **Configuration:** the reading pane setting is per mailbox. Administrators can set it with `Set-MailboxMessageConfiguration` in Exchange Online PowerShell; the cmdlet page says permissions must be assigned before it can be run.

## Governance guidance

### Before rollout
- Tell users who keep mail unread until they act on it that, under the planned change, opening a message in a popout marks it as read whatever their reading pane setting.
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
<tr><td data-label="Control"><strong>When an item in the reading pane is marked as read for a mailbox (Delayed, OnSelectionChange or Never)</strong><br><small>User</small><br><small class="controls__note">Default is OnSelectionChange. Per the roadmap, the Unread filter will follow this setting; popouts will mark items read regardless of it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxMessageConfiguration -Identity &lt;MailboxIdParameter&gt; -PreviewMarkAsReadBehavior &lt;Delayed | OnSelectionChange | Never&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Seconds to wait before an item in the reading pane is marked as read</strong><br><small>User</small><br><small class="controls__note">Default 5 seconds. Meaningful only when PreviewMarkAsReadBehavior is Delayed.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxMessageConfiguration -Identity &lt;MailboxIdParameter&gt; -PreviewMarkAsReadDelaytime &lt;integer 0 to 30&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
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
risk: Low. The change alters only when a message's read state flips in the user's own client; it reads no new data and grants no new access.
cost: Low. The change comes with the Outlook licence users already hold; the only cost is the time to brief users and answer helpdesk questions about read state.
impact: Medium. People who triage mail with the Unread filter or open messages in popout windows in new Outlook and Outlook on the web will see mail marked as read differently.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls: first table row / absence: No UI control for reading-pane mark-as-read behaviour is documented. | Found: Mark messages as read in new Outlook: At the top of the window select Settings > Mail > Message handling. Under Mark as read select the option you want, then select Save. | Fix: Replace controls[0].ui null with surface 'New Outlook for Windows', path 'Settings > Mail > Message handling > Mark as read', and docs https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook. Keep scope user. This is a user setting, not an admin-centre route. | Source: https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook
- [contradicted, blocker] controls[1].ui; Governance controls: second table row / absence: No UI control for the reading-pane mark-as-read delay is documented. | Found: Mark messages as read in new Outlook: At the top of the window select Settings > Mail > Message handling. Under Mark as read select the option you want, then select Save. | Fix: Replace controls[1].ui null with surface 'New Outlook for Windows', path 'Settings > Mail > Message handling > Mark as read', and docs https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook. Add to the note: 'Microsoft documents the user route to Mark as read options, but this support page does not enumerate their delay labels.' Do not invent a more specific UI label. | Source: https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook
- [unsupported, blocker] rationale: cost / cost: The only cost of the change is staff time for communications and helpdesk questions. | Found: Searched: 'Outlook mark as read improvements licence meter charge'. Read the Outlook licensing page and roadmap. Neither states that staff time is the only cost; finding no published feature-specific charge does not establish that assurance. | Fix: Replace the cost rationale with: 'Low. Plan for time to brief users and answer helpdesk questions about read state. Microsoft has not published a meter or charge specific to this change.'
- [unsupported, blocker] summary / default: No admin action is required for this change. | Found: Searched: 'Outlook 577546 default'; 'Outlook mark as read improvements 577546 licensing price meter rollout default popout policy'. Read the roadmap and release notes; neither states that no admin action is required. | Fix: Remove 'No admin action is required;' from the summary. Retain the advice to tell users who triage by unread state.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The change reads or shares no new data. | Found: Searched: 'new Outlook mark as read permissions data'. Read the roadmap, cmdlet reference and policy mapping. They describe read-state changes but do not state that no new data is read or shared. | Fix: Replace the Data exposure bullet with 'The roadmap describes changes to when messages are marked as read.' Remove 'it reads no new data' from the risk rationale.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The change grants no new access. | Found: Searched: 'new Outlook mark as read permissions data'. Read the roadmap and policy mapping. Neither states that this change grants no new access. | Fix: Replace the risk rationale, also resolving the unsupported data assurance, with: 'Low. The roadmap describes an update to when messages are marked as read; the main concern is users relying on unread state to track unfinished work.'
- [supported, minor] Governance guidance: After rollout / behaviour: Users can manually mark an email unread again. | Found: To mark an email as unread, right-click the email and select Mark as Unread from the drop-down menu. | Fix: Cite https://support.microsoft.com/en-us/outlook/officeweb/organize-your-inbox for the After rollout advice to mark an item unread by hand. | Source: https://support.microsoft.com/en-us/outlook/officeweb/organize-your-inbox
-->
