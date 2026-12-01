---
title: "Microsoft Defender for Office 365: release quarantined email from Threat Explorer, advanced hunting and the Email entity page"
slug: "microsoft-defender-for-office-365-false-positive-email-release-from-quarantine-through-thr"
roadmapId: 184915
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "Security operations staff can release quarantined email to inboxes from Threat Explorer, advanced hunting, custom detections and the Email entity page. Check who holds the Search and Purge role or the advanced actions permission."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2024"
previewDate: "November CY2023"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "review"
licensing:
  model: "included"
  notes: "Included in Microsoft Defender for Office 365 Plan 2: the Take action wizard table on the Threat Explorer threat hunting page marks quarantine release as a Plan 2 action and not a Plan 1 action. Microsoft publishes no separate price for it."
audiences: ["security","m365-admin"]
tags: ["defender-for-office-365","defender-xdr","advanced-hunting","quarantine","threat-explorer"]
sources:
  - title: "Microsoft 365 Roadmap 184915"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=184915"
    kind: "roadmap"
  - title: "Announcing quarantine release integration in Microsoft Defender for Office 365 hunting experience!!"
    url: "https://techcommunity.microsoft.com/t5/microsoft-defender-for-office/announcing-quarantine-release-integration-in-microsoft-defender/ba-p/4198601"
    kind: "blog"
  - title: "Threat hunting in Threat Explorer and Real-time detections in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/threat-explorer-threat-hunting"
    kind: "learn"
  - title: "Manage quarantined messages and files as an admin"
    url: "https://learn.microsoft.com/defender-office-365/quarantine-admin-manage-messages-files"
    kind: "learn"
  - title: "Take action on advanced hunting query results"
    url: "https://learn.microsoft.com/defender-xdr/advanced-hunting-take-action"
    kind: "learn"
  - title: "Create custom detection rules in Microsoft Defender XDR"
    url: "https://learn.microsoft.com/defender-xdr/custom-detection-rules"
    kind: "learn"
  - title: "Remediate malicious email delivered in Office 365"
    url: "https://learn.microsoft.com/defender-office-365/remediate-malicious-email-delivered-office-365"
    kind: "learn"
  - title: "About Threat Explorer and Real-time detections in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/threat-explorer-real-time-detections-about"
    kind: "learn"
  - title: "Who can release quarantined mail from Take action through legacy Email & collaboration role groups (Search and Purge) (Microsoft Defender portal)"
    url: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    kind: "learn"
  - title: "Who can release quarantined mail from Take action through legacy Email & collaboration role groups (Search and Purge) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Who holds a Unified RBAC role with Email & collaboration advanced actions (manage) (Microsoft Defender portal)"
    url: "https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles"
    kind: "learn"
  - title: "Who holds a Unified RBAC role with Email & collaboration advanced actions (manage) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge","microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response","microsoft-defender-for-office-365-overview-dashboard"]
controls:
  - governs: "Who can release quarantined mail from Take action through legacy Email & collaboration role groups (Search and Purge)"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members > Edit > Add"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity <role group> -Member <security principal>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Search and Purge is assigned by default only to Data Investigator and Organization Management. Legacy model; the page is unavailable once Unified RBAC is active."
  - governs: "Who holds a Unified RBAC role with Email & collaboration advanced actions (manage)"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Microsoft Defender XDR > Roles > Create custom role > Choose permissions > Security operations > Assign users and data sources > Add assignment"
      docs: "https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles"
    api:
      kind: "graph"
      call: "POST /beta/roleManagement/defender/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta"
    note: "The Graph call assigns an existing Defender role and needs RoleManagement.ReadWrite.Defender. Choose Email & collaboration advanced actions (manage) under Security operations."
  - governs: "Tenant-wide switch to turn off quarantine release from hunting tools"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no separate on/off setting at the time of writing (December 2026); the permissions above are the documented gate."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-19T01:58:21"
changes:
  - date: "2026-12-01"
    note: "New briefing on releasing quarantined email from Threat Explorer, advanced hunting, custom detections and the Email entity page."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 48
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "9146ed97f1bf45bac664cf8a6b922728"
---

## What's changing

Security operations staff can release quarantined email to the original recipients' inboxes from the tools they hunt in, without switching to the Quarantine page. In the **Take action** wizard, choosing **Move or delete** > **Inbox** for a message whose **Latest delivery location** is **Quarantine** releases it from quarantine, with a choice to release to some or all of the original recipients ([Threat hunting in Threat Explorer](https://learn.microsoft.com/defender-office-365/threat-explorer-threat-hunting)). The Quarantine admin page confirms that this route from Threat Explorer or the Email entity page releases messages from quarantine.

The same **Inbox** option appears in advanced hunting's **Move to mailbox folder** action and in custom detection rules in Microsoft Defender XDR ([Take action on advanced hunting query results](https://learn.microsoft.com/defender-xdr/advanced-hunting-take-action), [Create custom detection rules](https://learn.microsoft.com/defender-xdr/custom-detection-rules)). Microsoft's announcement says single messages are released from the Email entity page and multiple messages from Threat Explorer, advanced hunting and custom detections, that a custom detection can take the release action "even automatically", and that bulk release of more than 100 messages runs asynchronously, with batches of 50,000 or fewer recommended.

The roadmap item is **Launched** and in General Availability, with a preview date of November CY2023 and a target date of July CY2024, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

On the Quarantine page, release for all users is granted to the Quarantine Administrator, Security Administrator and Organization Management role groups. Release through **Take action** is gated by a different permission: the **Search and Purge** role, or the Unified RBAC permission **Email & collaboration advanced actions (manage)**. The people who can put held mail into inboxes may therefore not be the people the organisation chose as quarantine administrators, and a Threat Explorer selection can run to 200,000 messages.

The feature is launched, and Microsoft Learn documents it as an option in the **Take action** wizard for holders of those permissions, so whoever already holds them can use it today. The exposure is a mistaken or over-broad release of real phishing or malware, not a change in filtering.

## Risk assessment

**Data exposure**
- Releasing to **Release to all recipients** from a broad Threat Explorer or advanced hunting query can deliver held phishing or malware to many mailboxes at once. Microsoft's announcement recommends batches of 50,000 or fewer.
- The Quarantine page says a message cannot be released to the same recipient more than once, so a wrong release is undone with a separate **Move or delete** action, not by re-quarantining.

**Security & identity**
- The permission that gates release from **Take action** is **Search and Purge** (legacy Email & collaboration roles) or **Email & collaboration advanced actions (manage)** (Unified RBAC), not the quarantine permission. Review both models' assignments; the controls table gives the paths.

**Autonomy & actions**
- Custom detection rules can include the **Inbox** option, and Microsoft's announcement says the release can then happen automatically. A badly scoped query in a rule releases mail without a person reviewing each run.

**Change & support**
- In GCC, GCC High and DoD, **Move to inbox** from the quarantine folder is not available, per the Threat Explorer threat hunting page; runbooks shared across clouds should not assume it.
- Non-Microsoft filtering or outbound connectors can re-quarantine or strip a released message, as the Quarantine page warns.

## Cost and licensing

**Licence.** The Take action wizard table on [Threat hunting in Threat Explorer](https://learn.microsoft.com/defender-office-365/threat-explorer-threat-hunting) lists **Move or delete** and **Release quarantined messages to some or all original recipients** under Defender for Office 365 Plan 2, with no tick for Plan 1. The same page states that Threat Explorer is included in Plan 2 and Real-time detections in Plan 1.

**Meter.** Microsoft documents no meter or per-action charge for release.

**Indirect costs.** Admin time to review who holds Search and Purge or the advanced actions permission, and to review custom detection rules that use the **Inbox** action.

## Scope

- **Who uses it:** security operations staff with the **Search and Purge** role in Email & collaboration permissions or **Security operations/Security data/Email & collaboration advanced actions (manage)** in Unified RBAC. By default Search and Purge is assigned only to the **Data Investigator** and **Organization Management** role groups.
- **Permission model:** Microsoft's permissions page says the Email & collaboration roles are the legacy model, not available for new Plan 2 organisations, and that Unified RBAC is the default for new Plan 2 organisations starting July 2026.
- **Surfaces:** Threat Explorer, the Email entity page and email summary panel, advanced hunting and custom detection rules in the Microsoft Defender portal.
- **Bulk limits:** 100 or fewer selected entries allow multiple actions; from 101 to 200,000 entries Threat Explorer offers **Move or delete** or **Propose remediation**, one or the other.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Threat Explorer page says **Move to inbox** from the quarantine folder is not available in GCC, GCC High and DoD.
- **Platform:** web.

## Governance guidance

### Before rollout
- List members of the **Data Investigator** and **Organization Management** role groups, and any custom role group holding **Search and Purge**, in **Permissions** > **Email & collaboration roles** > **Roles**.
- Check which Unified RBAC custom roles under **Permissions** > **Microsoft Defender XDR** > **Roles** include **Email & collaboration advanced actions (manage)**, and who is assigned them.
- Decide whether the people allowed to release from hunting tools should match the quarantine administrators, and adjust role membership to match.

### At rollout
- Write a runbook that has analysts release to selected recipients rather than **Release to all recipients** when a false positive is confirmed for only some of them.
- Set a batch size for bulk releases at or below Microsoft's recommended 50,000 messages.
- Review every custom detection rule that uses **Move to mailbox folder** > **Inbox**, and record an owner for each.

### After rollout
- Filter Threat Explorer on **Additional action** > **Quarantine release** to review what was released.
- Check the unified Action center, which shows remediation actions for the past 30 days, for release actions taken from Explorer.
- Remove Search and Purge or the advanced actions permission from accounts that have not needed it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can release quarantined mail from Take action through legacy Email &amp; collaboration role groups (Search and Purge)</strong><br><small>Tenant</small><br><small class="controls__note">Search and Purge is assigned by default only to Data Investigator and Organization Management. Legacy model; the page is unavailable once Unified RBAC is active.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members › Edit › Add <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds a Unified RBAC role with Email &amp; collaboration advanced actions (manage)</strong><br><small>Tenant</small><br><small class="controls__note">The Graph call assigns an existing Defender role and needs RoleManagement.ReadWrite.Defender. Choose Email &amp; collaboration advanced actions (manage) under Security operations.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Microsoft Defender XDR › Roles › Create custom role › Choose permissions › Security operations › Assign users and data sources › Add assignment <a href="https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/roleManagement/defender/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn off quarantine release from hunting tools</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no separate on/off setting at the time of writing (December 2026); the permissions above are the documented gate.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Release from **Take action** is gated by the remediation permission, while release on the Quarantine page is gated by the quarantine permission (**Email & collaboration quarantine (manage)** in Unified RBAC, or the Quarantine Administrator, Security Administrator or Organization Management role groups), as the [Quarantine admin page](https://learn.microsoft.com/defender-office-365/quarantine-admin-manage-messages-files) lists. Microsoft does not state whether release from **Take action** also checks the quarantine permission.

The two permission models do not run side by side in the portal: once Unified RBAC is activated for Email & collaboration, the Email & collaboration permissions page is no longer available, so configure or import roles first. Creating Unified RBAC custom roles needs at least Security Administrator in Microsoft Entra ID or all **Authorization** permissions in Unified RBAC.

## Open questions

- Does release from **Take action** also require the quarantine permission, or is **Search and Purge** or **Email & collaboration advanced actions (manage)** enough on its own? Watch the Threat Explorer threat hunting page.
- Can release from hunting tools be routed through two-step approval in the Action center, as **Propose remediation** is for soft delete? Watch the Take action wizard documentation.
- When a custom detection rule releases mail automatically, whose permissions are checked at run time? Watch the custom detection rules page.
- Will **Move to inbox** from quarantine reach GCC, GCC High and DoD? Watch the roadmap and Message center.

<!-- rationale
risk: Medium. Anyone holding Search and Purge or Email & collaboration advanced actions (manage) can release quarantined mail in bulk from hunting tools, and a custom detection rule can do it automatically, so role membership is the main control.
cost: Low. The Take action wizard lists release of quarantined messages under Defender for Office 365 Plan 2 and Microsoft documents no meter for it, so the cost is admin time to review role assignments and detection rules.
impact: Low. Only security operations staff with remediation permissions use the option; recipients notice only when a released message arrives in their Inbox.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: whoever already holds them; Scope: Who uses it; rationale: risk / role: Holding the advanced actions permission alone is sufficient to use the release option across the named hunting surfaces. | Found: | Take actions from advanced hunting | Response (manage) and Email & collaboration advanced actions (manage) | | Fix: Qualify the cross-surface permission claims with: 'For advanced hunting, Unified RBAC also requires Response (manage), in addition to Email & collaboration advanced actions (manage).' Cite https://learn.microsoft.com/defender-office-365/defender-office-365-unified-rbac-permissions and remove the unqualified statement that anyone holding just the named remediation permission can use every surface. | Source: https://learn.microsoft.com/defender-office-365/defender-office-365-unified-rbac-permissions
- [unsupported, blocker] Risk assessment: Data exposure / behaviour: A wrong release is undone with a separate Move or delete action, not by re-quarantining. | Found: Searched: 'Defender quarantine released email undo release re-quarantine Move or delete'; '"quarantine" "release" "undo" "Defender"'. Read Quarantine admin, Threat hunting and remediation pages and Action center undo excerpts; none establishes this claimed reversal of release. | Fix: Delete ', so a wrong release is undone with a separate **Move or delete** action, not by re-quarantining'. Retain only: 'The Quarantine page says a message cannot be released to the same recipient more than once.' The documented move/delete operations do not establish that release and its consequences can be undone.
- [contradicted, blocker] controls[0].ui; Governance controls: table / admin-path: The route for adding role-group members always uses Choose members > Edit > Add after Edit role group. | Found: On the **Choose members** tab ... If there are no role group members, select **Choose members**. ... If there are existing role group members, select **Edit** | Fix: Keep the printed route for populated groups, but qualify controls[0].note and the rendered row: 'This route uses Edit when the role group already has members. If it has no members, select Choose members instead of Edit, then Add.' The navigation and all other printed steps match the cited page. | Source: https://learn.microsoft.com/defender-office-365/mdo-portal-permissions
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; Why it matters / default: The capability is on for entitled users with the required permissions, without a separate administrator enablement step. | Found: By default, Microsoft Defender for Office 365 features are enabled at the tenant level for all users within the tenant. | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description#microsoft-defender-for-office-365 to sources for the product-level default; retain the licensing and permission qualifications. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description#microsoft-defender-for-office-365
- [supported, minor] controls[1].api and note; Governance controls: table / command: POST /beta/roleManagement/defender/roleAssignments creates a Defender role assignment for an existing role. | Found: POST https://graph.microsoft.com/beta/roleManagement/defender/roleAssignments ... "roleDefinitionId": "b5c08161-a7af-481c-ace2-a20a69a48fb1", ... "principalIds": [ ... ], ... "appScopeIds": [ | Fix: Keep the call unchanged. Add to the row note: 'The request body names the existing role in roleDefinitionId, the assigned users or groups in principalIds, and the workload scope in appScopeIds. This is a beta API; Microsoft does not support beta APIs in production applications.' | Source: https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta
- [supported, minor] Governance guidance: After rollout / behaviour: The unified Action center shows remediation actions for the past 30 days, including actions taken through Explorer. | Found: The ... unified Action center ... shows remediation actions for the past 30 days. Actions taken through Explorer are listed by the name that the security operations team provided when the remediation was created | Fix: Qualify the sentence: 'The email-remediation page describes 30 days of remediation actions in the unified Action center; Microsoft's data-retention table separately lists Action Center at 180 days and Office Action Center at 30 days.' Cite https://learn.microsoft.com/defender-office-365/mdo-data-retention alongside the existing source. | Source: https://learn.microsoft.com/defender-office-365/remediate-malicious-email-delivered-office-365
- [contradicted, minor] Governance guidance: custom-detection review and After rollout monitoring / consistency: Every control that the governance checklist asks readers to review or monitor is represented in the controls table. | Found: Checklist: 'Review every custom detection rule', 'Filter Threat Explorer on Additional action > Quarantine release', 'Check the unified Action center'. The controls table contains only legacy role membership, Unified RBAC assignment and an absent tenant-wide switch. | Fix: Identify the custom-detection review, Threat Explorer release filtering and Action center monitoring checklist steps as not covered by the controls table. Do not add control rows as part of this correction.
-->
