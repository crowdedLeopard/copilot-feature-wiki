---
title: "Microsoft Purview: PowerShell removal of retention holds from items in inactive mailboxes"
slug: "microsoft-purview-data-lifecycle-management-new-cmdlet-to-remove-retention-from-inactive-m"
roadmapId: 537204
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft has launched a PowerShell cmdlet to remove retention policies or labels in bulk from items in inactive mailboxes, leaving legal holds in place. Nothing changes until an administrator runs it; removing the last hold leads to permanent deletion."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The Microsoft Purview service description states that inactive mailboxes do not require a usage licence, and that users with Retention Management and related roles need one. A licence for this cmdlet is not yet published."
audiences: ["compliance","m365-admin","security"]
tags: ["purview","data-lifecycle-management","retention","exchange","powershell","inactive-mailboxes","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 537204"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537204"
    kind: "roadmap"
  - title: "Delete an inactive mailbox"
    url: "https://learn.microsoft.com/purview/delete-an-inactive-mailbox"
    kind: "learn"
  - title: "Set-Mailbox"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailbox"
    kind: "docs"
  - title: "Invoke-HoldRemovalAction"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-holdremovalaction"
    kind: "docs"
  - title: "Identify Exchange mailbox hold types in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-hold-types-mailboxes"
    kind: "learn"
  - title: "Delete items in the Recoverable Items folder for mailboxes on hold in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-hold-delete-recoverable-items"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-lifecycle-management-ensure-regulatory-compliance-by-deletin-566527","microsoft-purview-compliance-portal-data-lifecycle-management-introduction-of-secure-workf","microsoft-purview-compliance-portal-data-lifecycle-management-bulk-replacement-or-removal","ediscovery","role-groups"]
controls:
  - governs: "Removing retention label (compliance tag) holds from an inactive mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <identity of inactive mailbox> -InactiveMailbox -RemoveComplianceTagHoldApplied"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailbox"
    note: "Exchange Online PowerShell. Bulk use by piping Get-Mailbox output. Microsoft Learn does not tie this switch to the roadmap item by name."
  - governs: "Removing an inactive mailbox from an organisation-wide retention policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox <identity of inactive mailbox> -ExcludeFromOrgHolds <retention policy GUID without prefix or suffix>"
      docs: "https://learn.microsoft.com/purview/delete-an-inactive-mailbox"
    note: "Not possible where the policy has Preservation Lock applied."
  - governs: "Removing an inactive mailbox from a retention policy that includes specific mailboxes"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-RetentionCompliancePolicy -Identity <retention policy GUID without prefix or suffix> -RemoveExchangeLocation <identity of inactive mailbox>"
      docs: "https://learn.microsoft.com/purview/delete-an-inactive-mailbox"
    note: "Security & Compliance PowerShell, for policies using the older retention locations such as Exchange mailboxes."
  - governs: "Removing a specific hold from a mailbox by hold ID"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Invoke-HoldRemovalAction -Action RemoveHold -ExchangeLocation <email address of mailbox> -HoldId <hold ID>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-holdremovalaction"
    note: "Security & Compliance PowerShell; Compliance Administrator only. Microsoft uses it for legacy eDiscovery and inactive case holds on inactive mailboxes."
  - governs: "Which holds apply to an inactive mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Get-Mailbox -InactiveMailbox -Identity <identity of inactive mailbox> | FL LitigationHoldEnabled,ComplianceTagHoldApplied,InPlaceHolds,*Delay*"
      docs: "https://learn.microsoft.com/purview/delete-an-inactive-mailbox"
    note: "Read-only check, Exchange Online PowerShell."
  - governs: "Record of hold removals made with Invoke-HoldRemovalAction"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Invoke-HoldRemovalAction -Action GetHoldRemovals"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-holdremovalaction"
    note: "Shows only removals done with this cmdlet, not removals made with Set-Mailbox."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-13T23:15:55"
changes:
  - date: "2026-11-29"
    note: "New briefing: bulk removal of retention holds from inactive mailboxes, with the documented Set-Mailbox and hold-removal commands and the conflicting Learn statements."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 50
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "6acaebefb78a7fcb6898d8db08931cd1"
---

## What's changing

Microsoft is adding a PowerShell way to strip retention from items in inactive mailboxes in bulk. The roadmap item states that, until now, there was no way to remove retention policies or labels (called a hold in Exchange) from items in inactive mailboxes in bulk, and that the new cmdlet removes them in bulk without affecting legal holds.

Microsoft Learn does not link a cmdlet to this roadmap item by name at the time of writing (November 2026). The closest documented operation is the **RemoveComplianceTagHoldApplied** switch of `Set-Mailbox`. The Set-Mailbox reference gives the example `Set-Mailbox -Identity akia@contoso.com -InactiveMailbox -RemoveComplianceTagHoldApplied` and says it "removes compliance tag holds from the specified inactive mailbox", adding that the ProvideConsent switch isn't required because the mailbox is inactive. The same reference says Set-Mailbox works on one mailbox at a time, and that bulk management is done by piping the output of Get- cmdlets such as Get-Mailbox.

Microsoft's pages disagree on this point. The [Delete an inactive mailbox](https://learn.microsoft.com/purview/delete-an-inactive-mailbox) page still says that if an inactive mailbox has one or more retention labels configured to retain items, "you can't remove the hold". The Set-Mailbox reference documents a switch that removes compliance tag holds from an inactive mailbox.

The roadmap record lists the item as Launched, General Availability, with a target of December CY2025, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, on Web.

## Why it matters

Inactive mailboxes exist only because a hold keeps them. A retain or retain-and-delete label applied to any folder or item sets the mailbox's *ComplianceTagHoldApplied* property, and Microsoft documents that once it is True it does not change back to False on its own, even when no labelled items remain. A single labelled item can therefore keep a former employee's mailbox on hold even after no labelled items remain. A bulk removal gives records managers a way to act on a retention decision across many inactive mailboxes at once.

The same power is the risk. Microsoft states that when the last hold is removed the mailbox becomes soft-deleted and is permanently deleted after 30 days, and cannot be recovered after that. A script that loops over every inactive mailbox can therefore schedule the deletion of years of mail in one run. If nobody acts, nothing changes: the removal happens only when an administrator runs the command.

## Risk assessment

**Data exposure**
- No new access: the operation removes retention and reads nothing new. The exposure is loss, not disclosure: once the last hold goes, the mailbox is soft-deleted and permanently deleted after 30 days.

**Security & identity**
- Whoever can run the removal can start the deletion of former employees' mail. The Set-Mailbox reference does not name the role for **RemoveComplianceTagHoldApplied**; confirm it before granting it (see the notes under the controls table).
- `Invoke-HoldRemovalAction` is limited by its reference: "Only Compliance Administrator can remove hold for Exchange or Sharepoint locations."

**Autonomy & actions**
- The removal is a command an administrator runs. Bulk use means piping Get-Mailbox output into Set-Mailbox, so a wrong filter acts on every mailbox it returns.
- The roadmap item states that legal holds are not affected. Litigation hold and eDiscovery holds keep the mailbox inactive until they are removed separately.

**Change & support**
- Microsoft applies a delay hold automatically after another hold is removed, so a mailbox can stay listed as inactive for up to 30 days. Expect tickets saying the removal did not work.
- A retention policy with Preservation Lock cannot have an inactive mailbox removed from it, so some mailboxes will stay whatever the label removal does.

## Cost and licensing

The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) states that inactive mailboxes do not require a usage licence. The same section says users with the Retention Management, Record Management and related roles in the Microsoft Purview portal are among those who need a licence for Data Lifecycle & Records Management.

No meter is documented for removing holds. A licence requirement specific to this cmdlet is not yet published.

The indirect cost is time: identifying which inactive mailboxes hold labelled items, agreeing with legal and records owners which may go, copying any content still needed, and checking for delay holds afterwards.

## Scope

- **Mailboxes:** inactive mailboxes in Exchange Online held by Microsoft 365 retention policies or retention labels. Legal holds are out of scope, per the roadmap item.
- **Tools:** Exchange Online PowerShell. Microsoft states that holds on an inactive mailbox cannot be removed in the Exchange admin center or the Microsoft Purview portal. `Invoke-HoldRemovalAction` runs in Security & Compliance PowerShell.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform:** Web, per the record.
- **Excluded:** retention policies with Preservation Lock applied.

## Governance guidance

### Before rollout
- Agree with legal and records management which inactive mailboxes may lose retention, and record the decision before anyone runs a bulk command.
- List the holds on each candidate mailbox with `Get-Mailbox -InactiveMailbox -Identity <identity of inactive mailbox> | FL LitigationHoldEnabled,ComplianceTagHoldApplied,InPlaceHolds,*Delay*`, so mailboxes also under litigation or eDiscovery holds are known.
- Copy any mail still needed to another mailbox first, as Microsoft's [Restore an inactive mailbox](https://learn.microsoft.com/purview/restore-an-inactive-mailbox) procedure describes.
- Confirm which Exchange role carries the RemoveComplianceTagHoldApplied parameter, using Find the permissions required to run any Exchange cmdlet, and limit it to the records team.

### At rollout
- Test on one inactive mailbox, identified by its Distinguished Name or Exchange GUID rather than its SMTP address, as Microsoft advises.
- Run the bulk removal by piping a filtered Get-Mailbox -InactiveMailbox result into Set-Mailbox, and keep the list of mailboxes processed.
- Check each processed mailbox for a delay hold (*DelayHoldApplied*, *DelayReleaseHoldApplied*) before concluding the removal failed.

### After rollout
- Review hold removals made through Security & Compliance PowerShell with `Invoke-HoldRemovalAction -Action GetHoldRemovals`.
- Confirm which mailboxes became soft-deleted with `Get-Mailbox -SoftDeletedMailbox`, checking *InactiveMailboxRetireTime*, to know the 30-day point after which they cannot be recovered.
- Watch the Delete an inactive mailbox page for its retention-label exception to be revised.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Removing retention label (compliance tag) holds from an inactive mailbox</strong><br><small>User</small><br><small class="controls__note">Exchange Online PowerShell. Bulk use by piping Get-Mailbox output. Microsoft Learn does not tie this switch to the roadmap item by name.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;identity of inactive mailbox&gt; -InactiveMailbox -RemoveComplianceTagHoldApplied</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing an inactive mailbox from an organisation-wide retention policy</strong><br><small>User</small><br><small class="controls__note">Not possible where the policy has Preservation Lock applied.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox &lt;identity of inactive mailbox&gt; -ExcludeFromOrgHolds &lt;retention policy GUID without prefix or suffix&gt;</code> <a href="https://learn.microsoft.com/purview/delete-an-inactive-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing an inactive mailbox from a retention policy that includes specific mailboxes</strong><br><small>User</small><br><small class="controls__note">Security &amp; Compliance PowerShell, for policies using the older retention locations such as Exchange mailboxes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-RetentionCompliancePolicy -Identity &lt;retention policy GUID without prefix or suffix&gt; -RemoveExchangeLocation &lt;identity of inactive mailbox&gt;</code> <a href="https://learn.microsoft.com/purview/delete-an-inactive-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing a specific hold from a mailbox by hold ID</strong><br><small>User</small><br><small class="controls__note">Security &amp; Compliance PowerShell; Compliance Administrator only. Microsoft uses it for legacy eDiscovery and inactive case holds on inactive mailboxes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Invoke-HoldRemovalAction -Action RemoveHold -ExchangeLocation &lt;email address of mailbox&gt; -HoldId &lt;hold ID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-holdremovalaction" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which holds apply to an inactive mailbox</strong><br><small>User</small><br><small class="controls__note">Read-only check, Exchange Online PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-Mailbox -InactiveMailbox -Identity &lt;identity of inactive mailbox&gt; | FL LitigationHoldEnabled,ComplianceTagHoldApplied,InPlaceHolds,*Delay*</code> <a href="https://learn.microsoft.com/purview/delete-an-inactive-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of hold removals made with Invoke-HoldRemovalAction</strong><br><small>Tenant</small><br><small class="controls__note">Shows only removals done with this cmdlet, not removals made with Set-Mailbox.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Invoke-HoldRemovalAction -Action GetHoldRemovals</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-holdremovalaction" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Every row is PowerShell. Microsoft states that holds on inactive mailboxes cannot be removed in the Exchange admin center or the Microsoft Purview portal, so every admin-centre side is Not yet documented.
- The Set-Mailbox reference does not name the role for **RemoveComplianceTagHoldApplied**; it says some parameters may be unavailable without the right permissions and points to *Find the permissions required to run any Exchange cmdlet*. Removing a delay hold needs the Legal Hold role in Exchange Online.
- `Invoke-HoldRemovalAction` needs the Compliance Administrator role to remove Exchange or SharePoint holds, and its **Force** switch can remove a hold even when the policy is active; its reference says to remove the hold from the case hold policy instead.
- Removing the label hold does not remove an inactive mailbox from a retention policy. Organisation-wide and mailbox-specific policies are removed with the separate commands in the table.

## Open questions

- Is the cmdlet in this roadmap item the **RemoveComplianceTagHoldApplied** switch of Set-Mailbox, or a separate cmdlet that Microsoft Learn has not yet documented? Watch the Delete an inactive mailbox page.
- Does the removal clear the labels from the items themselves, or only the mailbox-level *ComplianceTagHoldApplied* hold?
- Which Exchange or Purview role is required to run the removal on inactive mailboxes?
- Is the removal recorded in the unified audit log, and under which activity name?
- When will Microsoft update the Delete an inactive mailbox page, which still says a retention-label hold cannot be removed?

<!-- rationale
risk: Medium. Nothing happens until someone runs the command, but removing the last hold from an inactive mailbox makes it soft-deleted and then permanently deleted after 30 days, so who holds the permission matters.
cost: Low. Inactive mailboxes need no usage licence and no meter is documented for removing holds; the cost is admin and records-management time. A licence specific to this cmdlet is not yet published.
impact: Low. Only Exchange and compliance administrators notice. Inactive mailboxes belong to former employees, so no current user sees a change.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The operation grants no new access and reads nothing new. | Found: Searched: 'Set-Mailbox RemoveComplianceTagHoldApplied inactive mailbox reads data new access policy holds independent'; opened Set-Mailbox and Delete an inactive mailbox. Neither describes the operation's read access. | Fix: Remove 'No new access: the operation removes retention and reads nothing new.' Keep the documented deletion risk that follows.
- [contradicted, blocker] controls[4].ui; Governance controls table and notes / absence: No admin UI is documented for checking which holds apply to an inactive mailbox, so every row's UI side is absent. | Found: The Inactive mailboxes page displays a list of inactive mailboxes. Select one to see details about that inactive mailbox. Details include the Exchange identifier for the mailbox and whether it's on Litigation Hold. | Fix: Set controls[4].ui to Microsoft Purview portal, path 'Solutions > Data Lifecycle Management > Policies > Retention policies > Inactive mailbox > mailbox', docs https://learn.microsoft.com/purview/create-and-manage-inactive-mailboxes. Qualify its note: 'The portal shows Litigation Hold status, not other hold types; use PowerShell for those. Requires a Compliance administrator account; the portal displays up to 5,000 inactive mailboxes.' Replace the blanket statement about every admin-centre side with 'The removal procedures shown here use PowerShell; the portal provides a limited Litigation Hold status view.' Add the source and keep the rendered table consistent. | Source: https://learn.microsoft.com/purview/create-and-manage-inactive-mailboxes
- [contradicted, blocker] Governance guidance: Before rollout / behaviour: Any mail still needed can be copied to another mailbox using Microsoft's Restore an inactive mailbox procedure before hold removal. | Found: You can't recover or restore an inactive mailbox that's configured with an auto-expanding archive. | Fix: Replace the bullet with: 'Copy mail still needed to another mailbox before removing the final hold, using the Restore an inactive mailbox procedure where supported. Microsoft does not support this restore procedure for inactive mailboxes configured with an auto-expanding archive.' Retain the link to https://learn.microsoft.com/purview/restore-an-inactive-mailbox. | Source: https://learn.microsoft.com/purview/restore-an-inactive-mailbox
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / date: The delay hold can keep the mailbox listed as inactive for up to 30 days. | Found: A delay hold expires automatically after 30 days. | Fix: Replace 'so a mailbox can stay listed as inactive for up to 30 days' with 'so a mailbox remains inactive until the delay hold is removed or expires'. Add: 'The hold-types page warns that a disabled user account prevents Managed Folder Assistant processing and the delay hold can remain beyond 30 days.' Cite https://learn.microsoft.com/purview/edisc-hold-types-mailboxes, which says: 'If the user account for the mailbox is disabled, the Managed Folder Assistant doesn't process the mailbox and the delay hold remains after the 30 days expire.' | Source: https://learn.microsoft.com/purview/delete-an-inactive-mailbox
- [supported, minor] front matter: licensing.model / licensing: Licensing is unknown because no licence specific to this cmdlet is published. | Found: For organization-wide, location-wide, or include/exclude retention policies, the following licenses provide user rights: Microsoft 365 E5/A5/G5/E3/A3/G3, Business Premium | Fix: Set licensing.model to 'included' for this new option in licensed Data Lifecycle Management. Add to the notes: 'Microsoft 365 E3 provides user rights for retention policies and retention label creation under the Microsoft Purview service description; users with the listed retention-management roles need a licence. No separate licence requirement for this cmdlet is published.' Keep the inactive-mailbox usage-licence exception. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: The checklist tells readers to confirm and limit the parameter's role permissions, but the controls table has no permissions control row. | Found: Confirm which Exchange role carries the RemoveComplianceTagHoldApplied parameter, using Find the permissions required to run any Exchange cmdlet, and limit it to the records team. The six control rows cover removals, hold checks and removal history, not role permissions. | Fix: The Before rollout role-permissions step has no corresponding controls-table row. Remove that checklist bullet; retain the existing permissions caveat in Governance controls. Do not add a new row.
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist tells readers to inspect soft-deleted mailbox retirement time, but the controls table has no corresponding monitoring row. | Found: Confirm which mailboxes became soft-deleted with Get-Mailbox -SoftDeletedMailbox, checking InactiveMailboxRetireTime, to know the 30-day point after which they cannot be recovered. No control row covers soft-deleted mailbox retirement monitoring. | Fix: The After rollout soft-deleted mailbox monitoring step has no controls-table row. Remove that checklist bullet rather than adding a row.
-->
