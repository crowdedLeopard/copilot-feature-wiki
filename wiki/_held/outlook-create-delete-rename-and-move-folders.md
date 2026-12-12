---
title: "Outlook for iOS and Android: create, rename, move and delete mail folders from the sidebar"
slug: "outlook-create-delete-rename-and-move-folders"
roadmapId: 489831
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook mobile users can create, rename, move, nest and delete mail folders from an Edit icon in the sidebar. No admin switch is documented; brief the helpdesk on how deleted folders are recovered."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Covered by the licence Outlook for iOS and Android already needs: commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with smaller plans allowed on devices with screens of 10.1 inches or less (Outlook for iOS and Android FAQ)."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","mobile","ios","android","exchange","retention","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 489831"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489831"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Recoverable Items folder in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder"
    kind: "learn"
  - title: "Change how long permanently deleted items are kept for an Exchange Online mailbox"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Manage mailbox auditing"
    url: "https://learn.microsoft.com/purview/audit-mailboxes"
    kind: "learn"
videos: []
related: ["outlook-expand-and-collapse-folders-when-moving-emails","outlook-one-step-folder-sharing"]
controls:
  - governs: "Whether users can create, rename, move and delete mail folders in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "No app configuration key or mailbox policy setting for this is documented on Learn at the time of writing (December 2026)."
  - governs: "How long a mailbox keeps deleted items, including the contents of deleted folders, in Recoverable Items"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <MailboxIdentity> -RetainDeletedItemsFor 30"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention"
    note: "Default 14 days, maximum 30 days in Exchange Online. Ignored for mailboxes on litigation hold. Applies to existing mailboxes only."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-06-05T23:00:34"
changes:
  - date: "2026-12-12"
    note: "New briefing: folder editing in Outlook for iOS and Android, with deleted-folder recovery rules and the retention control."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 62 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 56
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "01f0700179b5f3a4dbe3423b9e5defb1"
---

## What's changing

Outlook for iOS and Android gains a folder editor: users can create, delete, rename and move mail folders from the mobile app. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that from the inbox, users tap the **Edit** icon in the sidebar, then tap any folder to create a subfolder, or to rename, move or delete that folder. Users can also rearrange and nest folders by dragging and dropping them. The roadmap presents this as something users "will now be able to" do, and Microsoft Learn documents no admin setting for it, so each user decides whether to use it.

The roadmap item lists the status as Rolling out, with a target of June CY2025, release phase General Availability, on Android and iOS, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. No Message Center post was supplied for this item.

## Why it matters

The practical effect for a service owner is support load: expect users who reorganise or delete folders on a small screen to ask the helpdesk where their mail went. Microsoft has not described how folder changes made on mobile reach the user's other Outlook clients, so confirm that in a pilot before briefing the helpdesk.

The recovery rules matter here. Microsoft's Recoverable Items page says that when a user-created folder is deleted from inside Deleted Items, or with Shift+Delete, the folder itself is hard deleted and cannot be recovered even under litigation hold, while its contents move to Recoverable Items and can be recovered for up to 14 days by default. Microsoft has not said whether deleting a folder in Outlook mobile moves it to Deleted Items first. If nobody acts, users simply get the option; Learn documents no switch to withhold it.

## Risk assessment

**Data exposure**
- No change: the feature works on folders in the user's own mailbox and the roadmap describes no new data access or sharing.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or account behaviour.

**Autonomy & actions**
- A user can delete or move a whole folder tree in a few taps. Where a user-created folder ends up hard deleted (deleted from inside Deleted Items, or with Shift+Delete), Microsoft's Recoverable Items page says the folder cannot be recovered, though its contents can be within the deleted item retention period. The retention period is the control (see the table).
- Mailbox auditing logs the message actions **MoveToDeletedItems** and **SoftDelete** for owners by default; the mailbox actions table on Learn lists no action for creating, renaming or deleting a folder at the time of writing (December 2026).

**Change & support**
- Expect helpdesk calls about folders moved or nested by accident while dragging. Users recover deleted items with **Recover Deleted Items** in Outlook or Outlook on the web; whether Outlook mobile offers the same is not described on Learn.

## Cost and licensing

**Licence.** The Outlook for iOS and Android FAQ states that commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (for example Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens of 10.1 inches or less. Nothing specific to this feature is published, and it is an option inside the app.

**Meter.** No meter is documented for this feature.

**Indirect costs.** Helpdesk time for recovering folders and their contents. Raising deleted item retention from 14 to 30 days keeps deleted contents longer, and the Recoverable Items folder counts against its own quota (20 GB soft and 30 GB hard limit by default in Exchange Online, per the Recoverable Items page).

## Scope

- **Users:** users of Outlook for iOS and Android with a licence the app accepts (see Cost and licensing).
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** status Rolling out, target June CY2025, General Availability.
- **Admin roles:** none for the feature itself. Changing deleted item retention needs the permissions listed under "Recipients" in Feature permissions in Exchange Online.
- **Not stated:** whether the editor works on shared or delegate mailboxes, and the app version that brings it.

## Governance guidance

### Before rollout
- Decide whether the 14-day default deleted item retention period is long enough for users who reorganise folders on mobile.
- Brief the helpdesk that a user-created folder deleted from inside Deleted Items, or with Shift+Delete, cannot be recovered, while its contents stay recoverable for the retention period.
- Tell Outlook mobile users where the Edit icon is and that drag and drop can nest one folder inside another.

### At rollout
- Raise retention with Set-Mailbox -RetainDeletedItemsFor (up to 30 days) on mailboxes where mistaken deletions would be costly, if you decided to.
- Point users to Recover Deleted Items in Outlook or Outlook on the web for mail from deleted folders.

### After rollout
- Track helpdesk tickets about missing folders after users adopt the editor.
- Apply any new retention setting to new mailboxes through a mailbox plan, because Set-Mailbox changes existing mailboxes only.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create, rename, move and delete mail folders in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">No app configuration key or mailbox policy setting for this is documented on Learn at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long a mailbox keeps deleted items, including the contents of deleted folders, in Recoverable Items</strong><br><small>User</small><br><small class="controls__note">Default 14 days, maximum 30 days in Exchange Online. Ignored for mailboxes on litigation hold. Applies to existing mailboxes only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;MailboxIdentity&gt; -RetainDeletedItemsFor 30</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no app configuration key, Exchange mailbox policy or admin centre setting that turns folder editing in Outlook for iOS and Android on or off at the time of writing (December 2026). The first row records that gap.
- The deleted item retention period governs how long the contents of deleted folders stay recoverable. It does not bring back a hard-deleted folder itself. Litigation hold makes Exchange Online ignore the retention limit.
- Set-Mailbox -RetainDeletedItemsFor changes existing mailboxes only; Microsoft points to mailbox plans for new mailboxes.

## Open questions

- Does deleting a folder in Outlook for iOS and Android move it to Deleted Items, or delete it outright? Watch the Outlook for iOS and Android documentation on Learn.
- Does the folder editor work in shared and delegate mailboxes added to Outlook mobile?
- Will Microsoft add an app configuration key to restrict folder editing on managed devices? Watch the Outlook for iOS and Android app configuration page.
- Will mailbox auditing gain actions for folder creation, renaming and deletion? Watch the Manage mailbox auditing page.

<!-- rationale
risk: Low. Users reorganise folders in their own mailbox; the change reads no new data and existing Exchange Online deleted-item retention covers mistaken deletions of folder contents.
cost: Low. The app's existing Microsoft 365 or Office 365 licence covers it; the only cost is helpdesk time for questions about moved or deleted folders.
impact: Medium. Users of Outlook for iOS and Android see a new Edit option in the sidebar; administrators see no change.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft Learn does not describe this feature yet. | Found: Manage mail folders: Long-press a folder in the mail drawer to see options such as renaming or moving it. This feature is rolling out gradually and may not be available yet. | Fix: Replace the documentation-absence sentence with: 'Microsoft Learn's 30 October 2026 release notes document Android folder management in build 5.2642.0: long-press a folder in the mail drawer for options such as renaming or moving it. Rollout is gradual and it may not be available yet. The Edit-icon workflow below is the roadmap's description.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile
- [contradicted, blocker] Scope: Not stated / absence: The app version bringing folder editing is not stated. | Found: October 30, 2026. Build 5.2642.0. Android. Manage mail folders: Long-press a folder in the mail drawer to see options such as renaming or moving it. This feature is rolling out gradually and may not be available yet. | Fix: Remove 'and the app version that brings it' from the Not stated bullet. Replace it with a separate sentence: 'The Android release notes list folder management under build 5.2642.0 on 30 October 2026, with gradual rollout that may not yet be available.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A user can delete a whole folder tree in a few taps using the mobile editor. | Found: Searched: Outlook mobile folder editing sidebar Edit create delete rename move folder subfolders entire folder tree. Read roadmap, mobile release notes and Outlook folder-reference excerpts; none states recursive mobile-editor deletion or its steps. | Fix: Replace 'A user can delete or move a whole folder tree in a few taps.' with 'The roadmap says users can delete or move a folder from the editor.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A user can move a whole folder tree in a few taps using the mobile editor. | Found: Searched: Outlook mobile folder editing sidebar Edit create delete rename move folder subfolders entire folder tree. Read roadmap, mobile release notes and Outlook folder-reference excerpts; generic folder APIs do not establish recursive mobile-editor movement or its steps. | Fix: Replace 'A user can delete or move a whole folder tree in a few taps.' with 'The roadmap says users can delete or move a folder from the editor.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The change reads no new data. | Found: Searched: Outlook mobile create delete rename move folders sidebar Edit iOS Android. Read roadmap, FAQ and release notes; they describe folder operations but do not state that the editor reads no new data. | Fix: Replace 'the change reads no new data' with 'the roadmap describes folder reorganisation, not new data access'.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist tells administrators to change a mailbox plan, but the controls table has no row for that control. | Found: Apply any new retention setting to new mailboxes through a mailbox plan, because Set-Mailbox changes existing mailboxes only. Controls table: Set-Mailbox -Identity <MailboxIdentity> -RetainDeletedItemsFor 30; Applies to existing mailboxes only. | Fix: Remove the After rollout bullet beginning 'Apply any new retention setting to new mailboxes through a mailbox plan'; it directs readers to a control absent from the table. Do not add a new control row as part of this correction.
-->
