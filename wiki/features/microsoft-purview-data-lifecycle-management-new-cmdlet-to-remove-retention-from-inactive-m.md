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
  model: "included"
  notes: "The Microsoft Purview service description lists Microsoft 365 E5/A5/G5/E3/A3/G3 and Business Premium among the licences that provide user rights for retention policies; users with Retention Management and related roles need a licence, and inactive mailboxes do not require a usage licence. No separate licence for this cmdlet is published."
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
  - title: "Create and manage inactive mailboxes"
    url: "https://learn.microsoft.com/purview/create-and-manage-inactive-mailboxes"
    kind: "learn"
  - title: "Restore an inactive mailbox"
    url: "https://learn.microsoft.com/purview/restore-an-inactive-mailbox"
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
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Policies > Retention policies > Inactive mailbox > mailbox"
      docs: "https://learn.microsoft.com/purview/create-and-manage-inactive-mailboxes"
    api:
      kind: "powershell"
      call: "Get-Mailbox -InactiveMailbox -Identity <identity of inactive mailbox> | FL LitigationHoldEnabled,ComplianceTagHoldApplied,InPlaceHolds,*Delay*"
      docs: "https://learn.microsoft.com/purview/delete-an-inactive-mailbox"
    note: "Portal shows Litigation Hold status, not other hold types; use the read-only PowerShell check for those. Portal steps use a Compliance administrator account and display up to 5,000 inactive mailboxes."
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
updated: "2026-11-30"
roadmapModified: "2026-02-13T23:15:55"
changes:
  - date: "2026-11-29"
    note: "New briefing: bulk removal of retention holds from inactive mailboxes, with the documented Set-Mailbox and hold-removal commands and the conflicting Learn statements."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: added the Microsoft Purview portal view of inactive mailboxes (Litigation Hold status only), noted that restore does not cover auto-expanding archives, set licensing to included, and removed an unsupported access statement and two checklist steps."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 64
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "a9b8997c3487bbb273eeb485dfa3c1d9"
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
- The exposure is loss: once the last hold goes, the mailbox is soft-deleted and permanently deleted after 30 days.

**Security & identity**
- Whoever can run the removal can start the deletion of former employees' mail. The Set-Mailbox reference does not name the role for **RemoveComplianceTagHoldApplied**; confirm it before granting it (see the notes under the controls table).
- `Invoke-HoldRemovalAction` is limited by its reference: "Only Compliance Administrator can remove hold for Exchange or Sharepoint locations."

**Autonomy & actions**
- The removal is a command an administrator runs. Bulk use means piping Get-Mailbox output into Set-Mailbox, so a wrong filter acts on every mailbox it returns.
- The roadmap item states that legal holds are not affected. Litigation hold and eDiscovery holds keep the mailbox inactive until they are removed separately.

**Change & support**
- Microsoft applies a delay hold automatically after another hold is removed, so a mailbox remains inactive until the delay hold is removed or expires. The [hold-types page](https://learn.microsoft.com/purview/edisc-hold-types-mailboxes) warns that if the user account for the mailbox is disabled, the Managed Folder Assistant doesn't process the mailbox and the delay hold remains after the 30 days expire. Expect tickets saying the removal did not work.
- A retention policy with Preservation Lock cannot have an inactive mailbox removed from it, so some mailboxes will stay whatever the label removal does.

## Cost and licensing

The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) states that inactive mailboxes do not require a usage licence. The same section says users with the Retention Management, Record Management and related roles in the Microsoft Purview portal are among those who need a licence for Data Lifecycle & Records Management. For organisation-wide, location-wide or include/exclude retention policies, it lists Microsoft 365 E5/A5/G5/E3/A3/G3 and Business Premium among the licences that provide user rights.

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
- Copy mail still needed to another mailbox before removing the final hold, using the [Restore an inactive mailbox](https://learn.microsoft.com/purview/restore-an-inactive-mailbox) procedure where supported. Microsoft does not support this restore procedure for inactive mailboxes configured with an auto-expanding archive.

### At rollout
- Test on one inactive mailbox, identified by its Distinguished Name or Exchange GUID rather than its SMTP address, as Microsoft advises.
- Run the bulk removal by piping a filtered Get-Mailbox -InactiveMailbox result into Set-Mailbox, and keep the list of mailboxes processed.
- Check each processed mailbox for a delay hold (*DelayHoldApplied*, *DelayReleaseHoldApplied*) before concluding the removal failed.

### After rollout
- Review hold removals made through Security & Compliance PowerShell with `Invoke-HoldRemovalAction -Action GetHoldRemovals`.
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
<tr><td data-label="Control"><strong>Which holds apply to an inactive mailbox</strong><br><small>User</small><br><small class="controls__note">Portal shows Litigation Hold status, not other hold types; use the read-only PowerShell check for those. Portal steps use a Compliance administrator account and display up to 5,000 inactive mailboxes.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Policies › Retention policies › Inactive mailbox › mailbox <a href="https://learn.microsoft.com/purview/create-and-manage-inactive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-Mailbox -InactiveMailbox -Identity &lt;identity of inactive mailbox&gt; | FL LitigationHoldEnabled,ComplianceTagHoldApplied,InPlaceHolds,*Delay*</code> <a href="https://learn.microsoft.com/purview/delete-an-inactive-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of hold removals made with Invoke-HoldRemovalAction</strong><br><small>Tenant</small><br><small class="controls__note">Shows only removals done with this cmdlet, not removals made with Set-Mailbox.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Invoke-HoldRemovalAction -Action GetHoldRemovals</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-holdremovalaction" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The removal procedures shown here use PowerShell; the portal provides a limited Litigation Hold status view.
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

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout / applicability: The restore procedure is unsupported for an inactive mailbox with an auto-expanding archive. | Found: An inactive mailbox that's configured with an auto-expanding archive can't be recovered or restored. | Fix: If this sentence is retained, cite https://learn.microsoft.com/purview/inactive-mailboxes-in-office-365#inactive-mailboxes-and-auto-expanding-archives and add that page to sources; the cited Restore an inactive mailbox page does not state the restriction. | Source: https://learn.microsoft.com/purview/inactive-mailboxes-in-office-365#inactive-mailboxes-and-auto-expanding-archives
- [supported, minor] Governance guidance: At rollout / behaviour: Microsoft advises identifying the test inactive mailbox by Distinguished Name or Exchange GUID rather than SMTP address. | Found: the best way to do this is by using its Distinguished Name or Exchange GUID value. ... for instructions that specifically tell you to use the primary SMTP address, you can't use the Distinguished Name or Exchange GUID value | Fix: Replace the bullet with 'Test the Set-Mailbox removal on one inactive mailbox, identified by its Distinguished Name or Exchange GUID rather than its SMTP address, as Microsoft advises.' Invoke-HoldRemovalAction requires an email address. | Source: https://learn.microsoft.com/purview/delete-an-inactive-mailbox
- [contradicted, minor] front matter: risk; rationale: risk / consistency: The medium risk rating agrees with the standard for a removal control that does nothing until an administrator uses it. | Found: Page: 'Medium. Nothing happens until someone runs the command'. Standard: low includes 'nothing happens until an admin opts in'; a new control is rated on exposure remaining at its default. | Fix: Set risk to 'low' and replace its rationale with 'Low. Leaving this removal control unused does not change existing holds. Administrators must still approve its use carefully because removing the final hold leads to permanent deletion after the 30-day soft-deleted retention period.'
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The restore control recommended in the checklist is represented in the controls table. | Found: Checklist: 'Copy mail still needed to another mailbox before removing the final hold, using the Restore an inactive mailbox ... procedure'. The table contains hold removal, hold inspection and removal history, but no restore control. | Fix: Remove the Before rollout bullet recommending Restore an inactive mailbox because it has no matching controls-table row. Retain the existing discussion of copying needed mail in Cost and licensing; do not add a row during correction.
-->
