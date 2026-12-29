---
kind: "concept"
title: "Archive mailboxes in Exchange Online: who gets one, what moves into it and how big it can grow"
slug: "archive-mailboxes"
summary: "An archive mailbox is a second mailbox, attached to a user or shared mailbox, that holds older mail. Administrators decide who has one, which policy moves mail into it, whether it auto-expands and when auto-archiving starts."
created: "2026-12-07"
updated: "2026-12-08"
version: 2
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
  - title: "Messages aren't moved to archive mailboxes after you create a retention policy in Exchange Online"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/message-not-moved-to-archive"
    kind: "learn"
  - title: "Overview of Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-overview"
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
      path: "Solutions > Data Lifecycle Management > Exchange (legacy) > MRM Retention tags > New tag > Define how the tag will be applied > Automatically to entire mailbox (default) > Define retention settings > Retention Action > Move item to archive"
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
  - date: "2026-12-08"
    note: "Corrected: initial archive size now depends on the licence (50 GB on Plan 1, 100 GB initially on Plan 2); added the E5 Records Management condition for 3 TB; qualified the 1.5 TB limit, the 10 MB MRM rule and the shared-mailbox exception; completed the MRM tag wizard path."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 137 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 138 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 143 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 143
  confirmed: 143
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "bceb3d1f9949d6e63604bf4ff70473f3"
---

## What it is

An archive mailbox (Microsoft also calls it *In-Place Archiving*) is an extra mailbox linked to a user's existing mailbox, which then becomes the *primary mailbox*. It gives the user more storage, and both mailboxes count as the user's mailbox for Content search, Microsoft 365 retention and Litigation Hold.

Users reach the archive in Outlook and Outlook on the web and can move or copy messages into it themselves. Mail reaches the archive in three ways:

| Mechanism | What triggers a move | Where it is set |
|---|---|---|
| Messaging records management (MRM) archive policy | Item age. The Default MRM Policy, assigned to every mailbox, moves items two years or older | MRM retention tags linked to the one MRM retention policy a mailbox can have |
| Auto-archiving | Mailbox size. The oldest items move when usage passes a threshold, 96% of quota by default | Organisation threshold and a per-mailbox switch, both in PowerShell |
| User action | A user moves or copies items into the archive | Outlook and Outlook on the web |

The *Managed Folder Assistant* applies MRM policies and normally processes mailboxes at least once every seven days; automatic MRM processing excludes mailboxes smaller than 10 MB. Auto-archiving is separate from **auto-expanding archiving**, which adds storage to the archive itself. Initial archive capacity depends on the licence: Exchange Online Plan 1 provides 50 GB, while Plan 2 initially provides 100 GB. With auto-expanding archiving on, Microsoft Purview adds space in steps up to 1.5 TB. Microsoft's pages announce a rise to 3 TB for mailboxes with eligible licences, with rollout from mid-October 2026.

An archive mailbox is not Microsoft 365 Archive, which is explained at [/concepts/m365-archive/](/concepts/m365-archive/). Retention and deletion across Microsoft 365 are explained at [/concepts/retention/](/concepts/retention/); Microsoft recommends those policies over MRM, and names moving mail to the archive as a valid reason to keep using MRM.

## Why it matters

The archive decides whether a full mailbox stops mail flow. When the archive and then the primary mailbox reach their quotas, sending and receiving can stop; auto-archiving is designed to prevent that disruption by moving the oldest items out of a nearly full primary mailbox. Auto-archiving and auto-expanding archiving both depend on an archive that already exists, and auto-archiving does not create one.

Some choices cannot be undone. Microsoft states that auto-expanding archiving cannot be turned off once on, that it prevents recovering or restoring a mailbox that later becomes inactive, and that a cloud archive with auto-expanding archiving cannot be moved back to on-premises Exchange. Decide on these before a tenant-wide switch, not after.

## Cost and licensing

Archiving comes with the user's Exchange Online plan or through the **Exchange Online Archiving** add-on. The Exchange Online Archiving service description lists Exchange Online Plan 2, Microsoft 365 Business Premium, Microsoft 365 E3 and E5, Microsoft 365 F5 Compliance, Office 365 A3, A5, E3 and E5 as plans that already include archiving. For Exchange Online Plan 1, Exchange Online Kiosk, Microsoft 365 Business Basic and Standard, Office 365 E1, A1 and G1, and Office 365 and Microsoft 365 F3, it is an add-on, which adds auto-expanding archiving and In-Place Hold and Litigation Hold. Exchange Online limits gives the archive as 50 GB on Exchange Online Plan 1, 1.5 TB on Plan 2, and not available on Kiosk. The service description gives no price and points to the Exchange Online Archiving product page.

Auto-archiving has the same licence requirements as time-based archiving. For the 3 TB auto-expanding limit, Microsoft lists eligible licences (among them Office 365 and Microsoft 365 E5, A5 or G5 and Microsoft 365 Purview Suite) and says that where auto-expanding archiving is already on, no per-GB charge applies. For E5 licences, Records Management must be selected and remain enabled in the user's licence settings. For all other licences the 1.5 TB limit stays. The US Government case is at [/features/microsoft-purview-data-lifecycle-management-increase-in-expansion-limit-for-us-government/](/features/microsoft-purview-data-lifecycle-management-increase-in-expansion-limit-for-us-government/).

## Risks and limits

- **Auto-expanding archiving is one-way.** It cannot be turned off, administrators cannot adjust its quota, and a mailbox that has it and later becomes inactive cannot be recovered or restored; Content search export is then the only way to get its data back.
- **Archive limits count Recoverable Items.** For licences that retain the 1.5 TB limit, reaching that limit stops further storage in the auto-expanding archive. If the main archive is also full, the primary mailbox can fill and sending and receiving can stop.
- **Growth rate and use are limited.** Auto-expanding archiving supports no more than 1 GB a day and is for one user's or one shared mailbox's mail. Journaling, transport rules or auto-forwarding into an archive are not permitted, and Microsoft reserves the right to deny more archive storage.
- **Provisioning takes time.** Extra storage can take up to 30 days. Enabling auto-expanding archiving organisation-wide does not add the 10 GB buffer that `Enable-Mailbox -AutoExpandingArchive` adds to a mailbox on hold.
- **Users lose some actions.** Once an auto-expanded area exists, users cannot delete archive folders or use Recover Deleted Items, and classic Outlook for Windows searches only the current search scope.
- **Disabling an archive has a 30-day window.** After 30 days its contents are permanently deleted and cannot be recovered.
- **Auto-archiving does not provision anything.** It needs an existing archive with free space, skips items received in the last 60 days and items tagged Never Move to Archive, and stops when the main archive is full without auto-expanding archiving. Microsoft's auto-archiving page still describes it in preview terms.
- **MRM moves need conditions.** A mailbox has only one MRM retention policy, the policy runs automatically only on primary mailboxes larger than 10 MB, and items are not moved when the associated user account is disabled, unless the mailbox is a shared mailbox.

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
<tr><td data-label="Control"><strong>The age at which items move to the archive (MRM Move to Archive tag)</strong><br><small>Tenant</small><br><small class="controls__note">The tag acts only once linked to an MRM retention policy that is assigned to mailboxes.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Exchange (legacy) › MRM Retention tags › New tag › Define how the tag will be applied › Automatically to entire mailbox (default) › Define retention settings › Retention Action › Move item to archive <a href="https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-RetentionPolicyTag -Name &lt;name&gt; -Type All -AgeLimitForRetention &lt;days&gt; -RetentionAction MoveToArchive</code> <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/create-a-retention-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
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

## Open questions

- Which statement on the auto-archiving page holds: that it cannot be disabled at organisation level, or that a threshold of 100 disables it for the tenant?
- Has the 3 TB auto-expanding limit finished rolling out to every eligible mailbox, and how does an administrator see which limit a mailbox has?
- Is auto-archiving out of preview in every cloud, given that its Learn page still describes a preview?

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[4].ui; Governance controls table / admin-path: The mailbox MRM retention policy is selected at Recipients > Mailboxes > mailbox > Mailbox > Retention policy > Manage mailbox policies > Retention policy in Exchange admin center. | Found: In the **Mailbox policies** pane, use the dropdown list box for **Retention policy** to select the policy you want to apply to the mailbox, and then select **Save**. | Fix: Include the intervening pane heading in both copies of this path: 'Recipients > Mailboxes > mailbox > Mailbox > Retention policy > Manage mailbox policies > Mailbox policies > Retention policy'. The printed selections are correct; the omitted pane heading is not a blocking navigation choice. | Source: https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy
- [supported, minor] controls[4].note; What it is: MRM table row / default: New mailboxes get Default MRM Policy, described in the mechanism table as assigned to every mailbox. | Found: In this optional step, you can replace the current retention policy that's assigned to the mailbox plan (by default, the Default MRM Policy) with the MRM retention policy that you created in Step 3. | Fix: Qualify the control note as 'New mailboxes get the retention policy configured in the default mailbox plan, initially Default MRM Policy.' In the mechanism table replace 'assigned to every mailbox' with 'the initial default for new mailboxes'. The cited setup article documents replacing that default. | Source: https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes
- [supported, minor] controls[5].ui; Governance controls table / admin-path: The Microsoft Purview route through MRM Retention tags, New tag, the default mailbox choice and retention settings reaches Move item to archive. | Found: On the **MRM Retention tags** page, select **+ New tag**, and then on the **Name your tag** page, type a name for the new retention tag, and an optional description | Fix: Include the omitted name-entry wizard page in both paths: 'Solutions > Data Lifecycle Management > Exchange (legacy) > MRM Retention tags > New tag > Name your tag > Define how the tag will be applied > Automatically to entire mailbox (default) > Define retention settings > Retention Action > Move item to archive'. It is a non-branching name-entry step, not a blocker. | Source: https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes
- [supported, minor] What it is: archive capacity; Cost and licensing / licensing: Auto-expanding archives have a 1.5 TB limit for licences outside the documented 3 TB eligibility list, including standalone Plan 2. | Found: For all other licenses, the existing 1.5 TB limit remains unchanged. | Fix: Keep the finite licence-dependent limits, but add: 'Microsoft's education add-ons guide describes archiving as unlimited; the Exchange Online limits and Purview archiving documentation instead specify finite licence-dependent caps.' Cite https://learn.microsoft.com/microsoft-365/education/guide/1-addons/addons-exchange#exchange-online-archiving, which says 'Provides unlimited storage for archived emails with an automatically expanding archive feature.' | Source: https://learn.microsoft.com/purview/autoexpanding-archiving
- [supported, minor] Why it matters; Risks and limits: Auto-expanding archiving / behaviour: An inactive mailbox configured with an auto-expanding archive cannot be recovered. | Found: An inactive mailbox that's configured with an auto-expanding archive can't be recovered or restored. | Fix: Add https://learn.microsoft.com/purview/inactive-mailboxes-in-office-365 to sources for the recovery, restoration and Content search export statements. This Microsoft page supports those statements but is absent from the concept page's source list. | Source: https://learn.microsoft.com/purview/inactive-mailboxes-in-office-365
- [supported, minor] Cost and licensing: add-on capabilities / licensing: The Exchange Online Archiving add-on adds In-Place Hold. | Found: Exchange Online Archiving for Exchange Online add-on adds auto-expanding archiving and In-Place Hold and Litigation Hold. | Fix: Remove 'In-Place Hold and' from the add-on capabilities sentence, leaving auto-expanding archiving and Litigation Hold. Although the cited service description still lists In-Place Hold, https://learn.microsoft.com/purview/inactive-mailboxes-in-office-365 says 'In-Place Holds in the Exchange admin center are now retired' and that new holds could not be created from July 1, 2020. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description
- [supported, minor] Risks and limits: Auto-expanding archiving / behaviour: Content search export is the documented way to retrieve data from an inactive mailbox whose auto-expanding archive prevents recovery or restoration. | Found: use content search to export the data from the mailbox. This action is supported for eDiscovery purposes only, and can't be used as a backup solution. | Fix: After the Content search export statement add: 'Microsoft supports this export for eDiscovery purposes only, not as a backup solution.' The documented retrieval mechanism is correct, but its supported-purpose qualification is omitted. | Source: https://learn.microsoft.com/purview/inactive-mailboxes-in-office-365
-->
