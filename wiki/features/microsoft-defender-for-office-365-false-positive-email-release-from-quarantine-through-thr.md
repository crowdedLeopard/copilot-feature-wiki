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
  - title: "Unified RBAC permissions for Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/defender-office-365-unified-rbac-permissions"
    kind: "learn"
  - title: "Data retention information for Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/mdo-data-retention"
    kind: "learn"
  - title: "Microsoft Defender service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description#microsoft-defender-for-office-365"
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
    note: "Search and Purge is assigned by default only to Data Investigator and Organization Management. Legacy model. This route uses Edit when the role group already has members; if it has none, select Choose members instead of Edit, then Add."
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
  - date: "2026-12-01"
    note: "Corrected: advanced hunting under Unified RBAC also needs Response (manage); removed the unsupported claim about undoing a release; noted the Choose members route for empty role groups; qualified Action center retention."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 63
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "39fcd93d990c82b2b6f0b50525f0659b"
---

## What's changing

Security operations staff can release quarantined email to the original recipients' inboxes from the tools they hunt in, without switching to the Quarantine page. In the **Take action** wizard, choosing **Move or delete** > **Inbox** for a message whose **Latest delivery location** is **Quarantine** releases it from quarantine, with a choice to release to some or all of the original recipients ([Threat hunting in Threat Explorer](https://learn.microsoft.com/defender-office-365/threat-explorer-threat-hunting)). The Quarantine admin page confirms that this route from Threat Explorer or the Email entity page releases messages from quarantine.

The same **Inbox** option appears in advanced hunting's **Move to mailbox folder** action and in custom detection rules in Microsoft Defender XDR ([Take action on advanced hunting query results](https://learn.microsoft.com/defender-xdr/advanced-hunting-take-action), [Create custom detection rules](https://learn.microsoft.com/defender-xdr/custom-detection-rules)). Microsoft's announcement says single messages are released from the Email entity page and multiple messages from Threat Explorer, advanced hunting and custom detections, that a custom detection can take the release action "even automatically", and that bulk release of more than 100 messages runs asynchronously, with batches of 50,000 or fewer recommended.

The roadmap item is **Launched** and in General Availability, with a preview date of November CY2023 and a target date of July CY2024, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

On the Quarantine page, release for all users is granted to the Quarantine Administrator, Security Administrator and Organization Management role groups. Release through **Take action** is gated by a different permission: the **Search and Purge** role, or the Unified RBAC permission **Email & collaboration advanced actions (manage)**. For advanced hunting, Unified RBAC also requires **Response (manage)**, in addition to **Email & collaboration advanced actions (manage)** ([Unified RBAC permissions for Microsoft Defender for Office 365](https://learn.microsoft.com/defender-office-365/defender-office-365-unified-rbac-permissions)). The people who can put held mail into inboxes may therefore not be the people the organisation chose as quarantine administrators, and a Threat Explorer selection can run to 200,000 messages.

The feature is launched, and Microsoft Learn documents it as an option in the **Take action** wizard for holders of those permissions, so whoever already holds the permissions each surface requires can use it today. The exposure is a mistaken or over-broad release of real phishing or malware, not a change in filtering.

## Risk assessment

**Data exposure**
- Releasing to **Release to all recipients** from a broad Threat Explorer or advanced hunting query can deliver held phishing or malware to many mailboxes at once. Microsoft's announcement recommends batches of 50,000 or fewer.
- The Quarantine page says a message cannot be released to the same recipient more than once.

**Security & identity**
- The permission that gates release from **Take action** is **Search and Purge** (legacy Email & collaboration roles) or **Email & collaboration advanced actions (manage)** (Unified RBAC), not the quarantine permission; for advanced hunting, Unified RBAC also requires **Response (manage)**. Review both models' assignments; the controls table gives the paths.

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

- **Who uses it:** security operations staff with the **Search and Purge** role in Email & collaboration permissions or **Security operations/Security data/Email & collaboration advanced actions (manage)** in Unified RBAC; for advanced hunting, Unified RBAC also requires **Response (manage)**. By default Search and Purge is assigned only to the **Data Investigator** and **Organization Management** role groups.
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
- Check the unified Action center for release actions taken from Explorer. The email-remediation page describes 30 days of remediation actions in the unified Action center; Microsoft's [data-retention table](https://learn.microsoft.com/defender-office-365/mdo-data-retention) separately lists Action Center at 180 days and Office Action Center at 30 days.
- Remove Search and Purge or the advanced actions permission from accounts that have not needed it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can release quarantined mail from Take action through legacy Email &amp; collaboration role groups (Search and Purge)</strong><br><small>Tenant</small><br><small class="controls__note">Search and Purge is assigned by default only to Data Investigator and Organization Management. Legacy model. This route uses Edit when the role group already has members; if it has none, select Choose members instead of Edit, then Add.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members › Edit › Add <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds a Unified RBAC role with Email &amp; collaboration advanced actions (manage)</strong><br><small>Tenant</small><br><small class="controls__note">The Graph call assigns an existing Defender role and needs RoleManagement.ReadWrite.Defender. Choose Email &amp; collaboration advanced actions (manage) under Security operations.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Microsoft Defender XDR › Roles › Create custom role › Choose permissions › Security operations › Assign users and data sources › Add assignment <a href="https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/roleManagement/defender/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn off quarantine release from hunting tools</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no separate on/off setting at the time of writing (December 2026); the permissions above are the documented gate.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Release from **Take action** is gated by the remediation permission, while release on the Quarantine page is gated by the quarantine permission (**Email & collaboration quarantine (manage)** in Unified RBAC, or the Quarantine Administrator, Security Administrator or Organization Management role groups), as the [Quarantine admin page](https://learn.microsoft.com/defender-office-365/quarantine-admin-manage-messages-files) lists. Microsoft does not state whether release from **Take action** also checks the quarantine permission.

The two permission models do not run side by side in the portal: once Unified RBAC is activated for Email & collaboration, the Email & collaboration permissions page is no longer available, so configure or import roles first. Creating Unified RBAC custom roles needs at least Security Administrator in Microsoft Entra ID or all **Authorization** permissions in Unified RBAC.

The checklist steps to review custom detection rules, filter Threat Explorer for quarantine releases and check the Action center are not covered by rows in the controls table.

## Open questions

- Does release from **Take action** also require the quarantine permission, or is **Search and Purge** or **Email & collaboration advanced actions (manage)** enough on its own? Watch the Threat Explorer threat hunting page.
- Can release from hunting tools be routed through two-step approval in the Action center, as **Propose remediation** is for soft delete? Watch the Take action wizard documentation.
- When a custom detection rule releases mail automatically, whose permissions are checked at run time? Watch the custom detection rules page.
- Will **Move to inbox** from quarantine reach GCC, GCC High and DoD? Watch the roadmap and Message center.

<!-- rationale
risk: Medium. Anyone holding Search and Purge or Email & collaboration advanced actions (manage) can release quarantined mail in bulk from hunting tools (for advanced hunting, Unified RBAC also requires Response (manage)), and a custom detection rule can do it automatically, so role membership is the main control.
cost: Low. The Take action wizard lists release of quarantined messages under Defender for Office 365 Plan 2 and Microsoft documents no meter for it, so the cost is admin time to review role assignments and detection rules.
impact: Low. Only security operations staff with remediation permissions use the option; recipients notice only when a released message arrives in their Inbox.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api and note; Governance controls table / command: POST /beta/roleManagement/defender/roleAssignments assigns an existing Defender role to its assignees. | Found: POST https://graph.microsoft.com/beta/roleManagement/defender/roleAssignments ... "roleDefinitionId": "b5c08161-a7af-481c-ace2-a20a69a48fb1", "principalIds": [ ... ] ... Use of these APIs in production applications is not supported. | Fix: Keep the call unchanged. Add to controls[1].note and its rendered note: 'The request body uses roleDefinitionId for the existing role and principalIds for its assignees. This Microsoft Graph beta API is subject to change and is not supported for production applications.' The cited Defender request example documents these properties. | Source: https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta
- [contradicted, minor] Governance guidance; Governance controls: final paragraph / consistency: The governance checklist is not fully represented in the controls table. | Found: Review every custom detection rule ... Filter Threat Explorer on **Additional action** > **Quarantine release** ... Check the unified Action center ... The checklist steps ... are not covered by rows in the controls table. | Fix: Remove the At rollout bullet beginning 'Review every custom detection rule', the After rollout bullet beginning 'Filter Threat Explorer', and the After rollout bullet beginning 'Check the unified Action center'. Remove the final Governance controls paragraph acknowledging their missing rows. Do not add control rows.
-->
