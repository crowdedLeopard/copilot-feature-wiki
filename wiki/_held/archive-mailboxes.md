---
kind: "concept"
title: "Archive mailboxes in Exchange Online: who gets one, what moves into it and how big it can grow"
slug: "archive-mailboxes"
summary: "An archive mailbox is a second mailbox, attached to a user or shared mailbox, that holds older mail. Administrators decide who has one, which policy moves mail into it, whether it auto-expands and when auto-archiving starts."
created: "2026-12-07"
updated: "2026-12-07"
version: 1
tags: ["archive-mailboxes","exchange","purview","retention","data-lifecycle-management","inactive-mailboxes","shared-mailboxes","powershell","outlook"]
covers: []
sources:
  - title: "Learn about archive mailboxes"
    url: "https://learn.microsoft.com/purview/archive-mailboxes"
    kind: "learn"
  - title: "Enable archive mailboxes for Microsoft 365"
    url: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    kind: "learn"
  - title: "Learn about auto-expanding archiving"
    url: "https://learn.microsoft.com/purview/autoexpanding-archiving"
    kind: "learn"
  - title: "Enable auto-expanding archiving"
    url: "https://learn.microsoft.com/purview/enable-autoexpanding-archiving"
    kind: "learn"
  - title: "Auto-archiving in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/auto-archiving"
    kind: "learn"
  - title: "Exchange Online Archiving service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description"
    kind: "learn"
  - title: "Exchange Online limits"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits"
    kind: "learn"
  - title: "Customize an archive and deletion policy for mailboxes in your organization"
    url: "https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes"
    kind: "learn"
  - title: "Apply a retention policy to mailboxes in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy"
    kind: "learn"
  - title: "Create a retention policy in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/create-a-retention-policy"
    kind: "learn"
related: ["retention","m365-archive","ediscovery","microsoft-purview-data-lifecycle-management-auto-archive-for-exchange-online","microsoft-purview-data-lifecycle-management-increase-in-expansion-limit-for-us-government","outlook-support-for-auto-expanding-archives"]
controls:
  - governs: "Whether a mailbox has an archive mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Others > Mailbox archive > Manage mailbox archive > Mailbox archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    api:
      kind: "powershell"
      call: "Enable-Mailbox -Identity <username> -Archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    note: "Needs the Mail Recipients role. Disable-Mailbox -Identity <username> -Archive removes it; contents are deleted after 30 days."
  - governs: "Automatic creation of an archive when a primary mailbox reaches 90% of its quota"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -AutoEnableArchiveMailbox $true"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    note: "Only for Exchange Online user or shared mailboxes whose licence includes archiving and that are not synchronised from on-premises."
  - governs: "Auto-expanding archiving for every mailbox in the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -AutoExpandingArchive"
      docs: "https://learn.microsoft.com/purview/enable-autoexpanding-archiving"
    note: "Cannot be turned off. Global Administrator or Organization Management. Not available in the Exchange admin center or Microsoft Purview portal."
  - governs: "Auto-expanding archiving for one mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Enable-Mailbox <user mailbox> -AutoExpandingArchive"
      docs: "https://learn.microsoft.com/purview/enable-autoexpanding-archiving"
    note: "The archive must already be enabled. Cannot be turned off. Needs a role group with Mail Recipients."
  - governs: "Which MRM retention policy, and so which archive policy, applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox > Retention policy > Manage mailbox policies > Retention policy"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy"
    api:
      kind: "powershell"
      call: "Set-Mailbox <mailbox> -RetentionPolicy <retention policy>"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy"
    note: "A mailbox can have only one MRM retention policy; new mailboxes get the Default MRM Policy."
  - governs: "The age at which items move to the archive (MRM Move to Archive tag)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Exchange (legacy) > MRM Retention tags > New tag > Define retention settings > Retention Action"
      docs: "https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes"
    api:
      kind: "powershell"
      call: "New-RetentionPolicyTag -Name <name> -Type All -AgeLimitForRetention <days> -RetentionAction MoveToArchive"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/create-a-retention-policy"
    note: "The tag acts only once linked to an MRM retention policy that is assigned to mailboxes."
  - governs: "Mailbox usage threshold at which auto-archiving moves the oldest items"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -AutoArchivingThresholdPercentage <80-100>"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/auto-archiving"
    note: "Default 96. A value of 100 disables auto-archiving for the tenant. The page describes the feature in preview terms."
  - governs: "Whether auto-archiving runs for a mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox <user mailbox> -AutoArchivingEnabled $false"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/auto-archiving"
    note: "Enabled by default for each mailbox."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-07"
    note: "New concept page: archive mailboxes, auto-expanding archiving, auto-archiving and the MRM archive policy, with licensing and eight controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 105 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 105
  confirmed: 98
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "4a40c5a359fe04a7da81f11d5982da4a"
---

## What it is

An archive mailbox (Microsoft also calls it *In-Place Archiving*) is an extra mailbox linked to a user's existing mailbox, which then becomes the *primary mailbox*. It gives the user more storage, and both mailboxes count as the user's mailbox for Content search, Microsoft 365 retention and Litigation Hold.

Users reach the archive in Outlook and Outlook on the web and can move or copy messages into it themselves. Three mechanisms also move mail into it automatically:

| Mechanism | What triggers a move | Where it is set |
|---|---|---|
| Messaging records management (MRM) archive policy | Item age. The Default MRM Policy, assigned to every mailbox, moves items two years or older | MRM retention tags linked to the one MRM retention policy a mailbox can have |
| Auto-archiving | Mailbox size. The oldest items move when usage passes a threshold, 96% of quota by default | Organisation threshold and a per-mailbox switch, both in PowerShell |
| User action | A user moves or copies items into the archive | Outlook and Outlook on the web |

The *Managed Folder Assistant* applies MRM policies and processes each mailbox at least once every seven days. Auto-archiving is separate from **auto-expanding archiving**, which adds storage to the archive itself: a new archive has 100 GB, and with auto-expanding archiving on, Microsoft Purview adds space in steps up to 1.5 TB. Microsoft's pages announce a rise to 3 TB for mailboxes with eligible licences, with rollout from mid-October 2026.

An archive mailbox is not Microsoft 365 Archive, which is explained at [/concepts/m365-archive/](/concepts/m365-archive/). Retention and deletion across Microsoft 365 are explained at [/concepts/retention/](/concepts/retention/); Microsoft recommends those policies over MRM, and names moving mail to the archive as a valid reason to keep using MRM.

## Why it matters

The archive decides whether a full mailbox stops mail flow. When the archive and then the primary mailbox reach their quotas, sending and receiving can stop; auto-archiving is designed to prevent that disruption by moving the oldest items out of a nearly full primary mailbox. Auto-archiving and auto-expanding archiving both depend on an archive that already exists, and auto-archiving does not create one.

Some choices cannot be undone. Microsoft states that auto-expanding archiving cannot be turned off once on, that it prevents recovering or restoring a mailbox that later becomes inactive, and that a cloud archive with auto-expanding archiving cannot be moved back to on-premises Exchange. Decide on these before a tenant-wide switch, not after.

## Cost and licensing

Archiving comes with the user's Exchange Online plan or through the **Exchange Online Archiving** add-on. The Exchange Online Archiving service description lists Exchange Online Plan 2, Microsoft 365 Business Premium, Microsoft 365 E3 and E5, Microsoft 365 F5 Compliance, Office 365 A3, A5, E3 and E5 as plans that already include archiving. For Exchange Online Plan 1, Exchange Online Kiosk, Microsoft 365 Business Basic and Standard, Office 365 E1, A1 and G1, and Office 365 and Microsoft 365 F3, it is an add-on, which adds auto-expanding archiving and In-Place Hold and Litigation Hold. Exchange Online limits gives the archive as 50 GB on Exchange Online Plan 1, 1.5 TB on Plan 2, and not available on Kiosk. The service description gives no price and points to the Exchange Online Archiving product page.

Auto-archiving has the same licence requirements as time-based archiving. For the 3 TB auto-expanding limit, Microsoft lists eligible licences (among them Office 365 and Microsoft 365 E5, A5 or G5 and Microsoft 365 Purview Suite) and says that where auto-expanding archiving is already on, no per-GB charge applies. For all other licences the 1.5 TB limit stays. The US Government case is at [/features/microsoft-purview-data-lifecycle-management-increase-in-expansion-limit-for-us-government/](/features/microsoft-purview-data-lifecycle-management-increase-in-expansion-limit-for-us-government/).

## Risks and limits

- **Auto-expanding archiving is one-way.** It cannot be turned off, administrators cannot adjust its quota, and a mailbox that has it and later becomes inactive cannot be recovered or restored; Content search export is then the only way to get its data back.
- **The 1.5 TB ceiling counts Recoverable Items.** At the limit no more data is stored in the auto-expanding archive. If the main archive is also full, the primary mailbox can fill and sending and receiving can stop.
- **Growth rate and use are limited.** Auto-expanding archiving supports no more than 1 GB a day and is for one user's or one shared mailbox's mail. Journaling, transport rules or auto-forwarding into an archive are not permitted, and Microsoft reserves the right to deny more archive storage.
- **Provisioning takes time.** Extra storage can take up to 30 days. Enabling auto-expanding archiving organisation-wide does not add the 10 GB buffer that `Enable-Mailbox -AutoExpandingArchive` adds to a mailbox on hold.
- **Users lose some actions.** Once an auto-expanded area exists, users cannot delete archive folders or use Recover Deleted Items, and classic Outlook for Windows searches only the current search scope.
- **Disabling an archive has a 30-day window.** After 30 days its contents are permanently deleted and cannot be recovered.
- **Auto-archiving does not provision anything.** It needs an existing archive with free space, skips items received in the last 60 days and items tagged Never Move to Archive, and stops when the main archive is full without auto-expanding archiving. Microsoft's auto-archiving page still describes it in preview terms.
- **MRM moves need conditions.** A mailbox has only one MRM retention policy, the policy runs only on primary mailboxes larger than 10 MB, and items are not moved for a disabled user account.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a mailbox has an archive mailbox</strong><br><small>User</small><br><small class="controls__note">Needs the Mail Recipients role. Disable-Mailbox -Identity &lt;username&gt; -Archive removes it; contents are deleted after 30 days.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Others › Mailbox archive › Manage mailbox archive › Mailbox archive <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-Mailbox -Identity &lt;username&gt; -Archive</code> <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Automatic creation of an archive when a primary mailbox reaches 90% of its quota</strong><br><small>Tenant</small><br><small class="controls__note">Only for Exchange Online user or shared mailboxes whose licence includes archiving and that are not synchronised from on-premises.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -AutoEnableArchiveMailbox $true</code> <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Auto-expanding archiving for every mailbox in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Cannot be turned off. Global Administrator or Organization Management. Not available in the Exchange admin center or Microsoft Purview portal.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -AutoExpandingArchive</code> <a href="https://learn.microsoft.com/purview/enable-autoexpanding-archiving" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Auto-expanding archiving for one mailbox</strong><br><small>User</small><br><small class="controls__note">The archive must already be enabled. Cannot be turned off. Needs a role group with Mail Recipients.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-Mailbox &lt;user mailbox&gt; -AutoExpandingArchive</code> <a href="https://learn.microsoft.com/purview/enable-autoexpanding-archiving" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which MRM retention policy, and so which archive policy, applies to a mailbox</strong><br><small>User</small><br><small class="controls__note">A mailbox can have only one MRM retention policy; new mailboxes get the Default MRM Policy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox › Retention policy › Manage mailbox policies › Retention policy <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox &lt;mailbox&gt; -RetentionPolicy &lt;retention policy&gt;</code> <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>The age at which items move to the archive (MRM Move to Archive tag)</strong><br><small>Tenant</small><br><small class="controls__note">The tag acts only once linked to an MRM retention policy that is assigned to mailboxes.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Exchange (legacy) › MRM Retention tags › New tag › Define retention settings › Retention Action <a href="https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-RetentionPolicyTag -Name &lt;name&gt; -Type All -AgeLimitForRetention &lt;days&gt; -RetentionAction MoveToArchive</code> <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/create-a-retention-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Mailbox usage threshold at which auto-archiving moves the oldest items</strong><br><small>Tenant</small><br><small class="controls__note">Default 96. A value of 100 disables auto-archiving for the tenant. The page describes the feature in preview terms.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -AutoArchivingThresholdPercentage &lt;80-100&gt;</code> <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/auto-archiving" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether auto-archiving runs for a mailbox</strong><br><small>User</small><br><small class="controls__note">Enabled by default for each mailbox.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox &lt;user mailbox&gt; -AutoArchivingEnabled $false</code> <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/auto-archiving" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Enabling or disabling an archive needs the Mail Recipients role, held by default by the Recipient Management and Organization Management role groups. Auto-expanding archiving for the organisation needs a Global Administrator or Organization Management membership; for specific users, a role group that includes Mail Recipients. The archive diagnostic check in the Microsoft 365 admin center needs a Global Administrator and is not available in Microsoft 365 Government clouds.

**Interaction.** Auto-expanding archiving cannot be enabled in the Exchange admin center or the Microsoft Purview portal; it is PowerShell only. Enabling it for the organisation does not set *AutoExpandingArchiveEnabled* to True on mailboxes, so check `Get-OrganizationConfig | FL AutoExpandingArchiveEnabled` as well as each mailbox. In a hybrid deployment with an on-premises primary mailbox, only the organisation-wide command enables it. Auto-archiving overrides archiving policies when triggered but does not change deletion or retention policies, and holds placed on a mailbox also cover the archive and its auto-expanded storage.

**Auto-archiving off switch.** Microsoft's auto-archiving page says it cannot be disabled at organisation level but also that a threshold of 100 disables it for the tenant; the threshold row reflects the second statement. Per-mailbox activity appears in `Export-MailboxDiagnosticLogs -Identity <user mailbox> -ComponentName MRM`.

## What to check

- List mailboxes without an archive and confirm each one's licence includes archiving before enabling it in the Exchange admin center or with `Enable-Mailbox -Archive`.
- Check whether `AutoEnableArchiveMailbox` is set, so you know whether archives appear on their own at 90% of quota.
- Run `Get-OrganizationConfig | FL AutoExpandingArchiveEnabled` before switching it on, and decide first which mailboxes might later become inactive.
- Review which MRM retention policy each mailbox has and the age in its Move to Archive tag.
- Confirm the auto-archiving threshold and which mailboxes have `AutoArchivingEnabled` set to `$false`.
- Look for journaling or transport rules that copy mail into a single archive mailbox.

## Open questions

- Which statement on the auto-archiving page holds: that it cannot be disabled at organisation level, or that a threshold of 100 disables it for the tenant?
- Has the 3 TB auto-expanding limit finished rolling out to every eligible mailbox, and how does an administrator see which limit a mailbox has?
- Is auto-archiving out of preview in every cloud, given that its Learn page still describes a preview?

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is, paragraph after mechanism table / licensing: A new archive has 100 GB. | Found: | Feature | Exchange Server | Exchange Online Plan 1 | Exchange Online Plan 2 | Exchange Online Kiosk | | Archive mailboxes^8,9^ | 100 GB^1^ | 50 GB | 1.5 TB^2^ | Not available^5^ | | Fix: Replace 'a new archive has 100 GB' with 'initial archive capacity depends on the licence: Exchange Online Plan 1 provides 50 GB, while Plan 2 initially provides 100 GB'. These capacities and the Plan 2 initial-capacity footnote are at https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits
- [contradicted, blocker] Cost and licensing, second paragraph / licensing: The listed Office 365 and Microsoft 365 E5/A5/G5 and Microsoft 365 Purview Suite licences qualify mailboxes for 3 TB archives without further stated licence settings. | Found: For E5 licenses, verify that Records Management is selected and remains enabled in the user's license settings. | Fix: After the sentence about eligible licences and no per-GB charge, add: 'For E5 licences, Records Management must be selected and remain enabled in the user’s licence settings.' Source: https://learn.microsoft.com/purview/autoexpanding-archiving. | Source: https://learn.microsoft.com/purview/autoexpanding-archiving
- [contradicted, blocker] Risks and limits, ceiling bullet / licensing: The 1.5 TB ceiling stops further archive storage without distinguishing eligible 3 TB mailboxes. | Found: Microsoft is increasing the maximum auto-expanding archive capacity for eligible Exchange Online mailboxes from 1.5 TB to 3 TB. | Fix: Change the bullet opening to '**Archive limits count Recoverable Items.** For licences that retain the 1.5 TB limit, reaching that limit stops further storage in the auto-expanding archive.' Keep the following mail-flow consequence. Source: https://learn.microsoft.com/purview/autoexpanding-archiving. | Source: https://learn.microsoft.com/purview/autoexpanding-archiving
- [contradicted, blocker] Risks and limits, MRM moves bullet / behaviour: The MRM policy runs only on primary mailboxes larger than 10 MB. | Found: For mailboxes that are smaller than 10 MB, manually run the Start-ManagedFolderAssistant –Identity <mailbox> cmdlet every time that you want to move messages to the archive. | Fix: Replace 'the policy runs only on primary mailboxes larger than 10 MB' with 'the policy runs automatically only on primary mailboxes larger than 10 MB'. Source: https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive. | Source: https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive
- [contradicted, blocker] Risks and limits, MRM moves bullet / applicability: MRM does not move items when the associated user account is disabled, without a shared-mailbox exception. | Found: This issue also occurs if the primary mailbox has an associated user account that's disabled, unless the mailbox is a shared mailbox. | Fix: Replace 'items are not moved for a disabled user account' with 'items are not moved when the associated user account is disabled, unless the mailbox is a shared mailbox'. Source: https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive. | Source: https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive
- [contradicted, blocker] controls[5].ui / admin-path: The MRM archive-tag wizard goes directly from New tag to Define retention settings > Retention Action. | Found: On the Define how the tag will be applied page, select Automatically to entire mailbox (default). | Fix: Replace the path with 'Solutions > Data Lifecycle Management > Exchange (legacy) > MRM Retention tags > New tag > Define how the tag will be applied > Automatically to entire mailbox (default) > Define retention settings > Retention Action > Move item to archive'. The omitted wizard choice is required for this default archive tag. Source: https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes. | Source: https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is, paragraph after mechanism table / behaviour: The Managed Folder Assistant processes each mailbox at least once every seven days. | Found: the Managed Folder Assistant processes mailboxes at least once every 7 days. | Fix: Replace 'processes each mailbox at least once every seven days' with 'normally processes mailboxes at least once every seven days; automatic MRM processing excludes mailboxes smaller than 10 MB'. The exception is documented at https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive. | Source: https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes
- [supported, minor] What it is, introduction to mechanism table / behaviour: The table describes three ways mail reaches the archive, but introduces them all as automatic mechanisms. | Found: Users can also move or copy messages between their primary mailbox and their archive mailbox. Messages can also be moved automatically to the archive mailbox by the default Exchange retention policy | Fix: Replace 'Three mechanisms also move mail into it automatically:' with 'Mail reaches the archive in three ways:'. The table's user-action row is manual, unlike its other two rows. | Source: https://learn.microsoft.com/purview/archive-mailboxes
- [contradicted, minor] What to check, final bullet / consistency: The checklist asks administrators to inspect journaling and transport rules without a corresponding control row. | Found: Look for journaling or transport rules that copy mail into a single archive mailbox. The controls table has archive provisioning, auto-expansion, MRM and auto-archiving rows, but no journaling or transport-rule row. | Fix: The final What to check bullet, 'Look for journaling or transport rules that copy mail into a single archive mailbox', has no corresponding controls-table row. Remove this checklist bullet; the prohibition can remain in Risks and limits.
- [supported, minor] sources / behaviour: The distinction from Microsoft 365 Archive and the qualifications to MRM restrictions rely on Microsoft pages missing from sources. | Found: Microsoft 365 Archive provides cost-effective storage for inactive SharePoint files and sites. | Fix: Add these Microsoft pages to sources: https://learn.microsoft.com/microsoft-365/archive/archive-overview and https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive. The latter documents manual processing below 10 MB and the disabled-account exception for shared mailboxes. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-overview
-->
