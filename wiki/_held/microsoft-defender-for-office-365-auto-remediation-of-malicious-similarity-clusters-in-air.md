---
title: "Defender for Office 365: AIR can soft delete malicious similarity clusters without SecOps approval"
slug: "microsoft-defender-for-office-365-auto-remediation-of-malicious-similarity-clusters-in-air"
roadmapId: 502528
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "Automated investigation and response (AIR) in Defender for Office 365 Plan 2 can now auto-remediate malicious similarity clusters. It is an opt-in setting; security teams should decide whether to select it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "AIR requires Microsoft Defender for Office 365 Plan 2 licences, included with eligible subscriptions such as Microsoft 365 E5 or available as an add-on. Microsoft publishes nothing licence-specific for similarity cluster auto-remediation."
audiences: ["security","m365-admin","compliance"]
tags: ["defender-for-office-365","automated-investigation-and-response","threat-explorer","advanced-hunting","exchange","retention"]
sources:
  - title: "Microsoft 365 Roadmap 502528"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502528"
    kind: "roadmap"
  - title: "Automated remediation in Automated investigation and response (AIR)"
    url: "https://learn.microsoft.com/defender-office-365/air-auto-remediation"
    kind: "learn"
  - title: "Automated investigation and response (AIR) in Microsoft Defender for Office 365 Plan 2"
    url: "https://learn.microsoft.com/defender-office-365/air-about"
    kind: "learn"
  - title: "Review and manage remediation actions in automated investigation and response (AIR) in Microsoft Defender for Office 365 Plan 2"
    url: "https://learn.microsoft.com/defender-office-365/air-review-approve-pending-completed-actions"
    kind: "learn"
  - title: "Microsoft 365 Exchange data deletion"
    url: "https://learn.microsoft.com/exchange/reference/data-deletion"
    kind: "learn"
  - title: "Invoke-MgRemediateSecurityCollaborationAnalyzedEmail"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.security/invoke-mgremediatesecuritycollaborationanalyzedemail"
    kind: "learn"
  - title: "Who holds the Security Administrator role that can set up AIR features (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "How long soft deleted messages stay recoverable in each Exchange Online mailbox (PowerShell)"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention"
    kind: "learn"
videos: []
related: ["microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge","microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response","microsoft-defender-for-office-365-false-positive-email-release-from-quarantine-through-thr","microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template"]
controls:
  - governs: "Which malicious message cluster types AIR soft deletes without SecOps approval"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > MDO automation settings > Message clusters > Multiple similar attributes"
      docs: "https://learn.microsoft.com/defender-office-365/air-auto-remediation"
    api: null
    note: "Similar files and Similar URLs are separate options in the same section. Soft delete is the only remediation action. Clusters over 10,000 messages stay Pending action."
  - governs: "Who holds the Security Administrator role that can set up AIR features"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Requires at least Privileged Role Administrator. Global Administrator, and the Organization Management or Security Administrator role groups, can also set up AIR features."
  - governs: "How long soft deleted messages stay recoverable in each Exchange Online mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <mailbox> -RetainDeletedItemsFor 30"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention"
    note: "14 days by default, up to 30 days. Applies to existing mailboxes only; litigation hold ignores the limit."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-02-24T16:30:56"
changes:
  - date: "2026-12-01"
    note: "New briefing: opt-in AIR auto-remediation for malicious similarity clusters, with the Automation settings path, roles and recovery limits."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-24"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 56
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "042b3cf3fb21075e869838f5b89a1cd4"
---

## What's changing

Automated investigation and response (AIR) in Microsoft Defender for Office 365 Plan 2 can now remediate malicious *similarity clusters* (groups of messages that share attributes such as subject, sender IP address or sender domain) without waiting for a security analyst to approve the action. The roadmap item states that this builds on auto-remediation for malicious URL and file clusters, which the roadmap item says Microsoft introduced earlier in the year.

By default, remediation actions that AIR identifies require approval by the security operations (SecOps) team. On the **Automation settings** page in the Microsoft Defender portal, the **Message clusters** section offers three options: **Similar files**, **Similar URLs** and **Multiple similar attributes**. Microsoft's page says selecting **Multiple similar attributes** opts the organisation in to automated remediation when these clusters are found to be malicious. The clusters it lists are BodyFingerprintBin1/SenderIp, BodyFingerprintBin1/P2SenderDomain, Subject/P2SenderDomain and Subject/SenderIp.

The only remediation action currently available is **Soft delete**. Clusters larger than 10,000 messages are not remediated automatically and show as **Pending action** for review, as do clusters of any type the organisation has not selected.

The roadmap item is **Launched**, in General Availability, with a target of December CY2025, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

This moves a decision from a person to a setting. Today, an AIR finding on a similarity cluster waits in the Action center until someone approves it, and Microsoft's page notes that pending actions time out after one week of awaiting approval, so an unattended queue can leave malicious mail in mailboxes. Selecting the option removes that wait. It also means mail matched only on shared subject, body fingerprint or sender attributes, rather than a known bad file or URL, is soft deleted from users' mailboxes with nobody looking first.

If nobody acts, nothing changes: the Microsoft page describes each cluster type as something the organisation opts in to, and unselected clusters stay as pending actions. The decision is whether the SecOps team trusts attribute-based clustering enough to accept occasional false positives in exchange for faster clean-up, and whether mailbox retention gives enough time to reverse a mistake.

## Risk assessment

**Data exposure**
- No new data access: AIR already investigates mail in Plan 2 tenants. The change is in what it does with the result.

**Security & identity**
- Configuring AIR features is limited to the roles Microsoft lists for *Set up AIR features* (Global Administrator or Security Administrator in Microsoft Entra ID; Organization Management or Security Administrator in Email & collaboration role groups). Review who holds them, because selecting an option on the Automation settings page opts the whole organisation in.

**Autonomy & actions**
- Once **Multiple similar attributes** is selected, AIR soft deletes messages in malicious similarity clusters without SecOps approval. A legitimate message that shares a subject or sender IP address with a malicious campaign could be removed from inboxes.
- Clusters larger than 10,000 messages still wait for approval, which limits the reach of a single automated decision.

**Change & support**
- Users may report missing mail. Analysts can find automated actions on the Action center **History** tab with the **Decided by** filter set to **Automation**, and restore messages with **Move to Inbox** from the cluster details flyout.
- Recovery depends on each mailbox's deleted item retention and on the data still being available in Defender. Exchange Online keeps deleted items for 14 days by default, adjustable up to 30 days.

## Cost and licensing

Microsoft's AIR page states that using AIR requires Microsoft Defender for Office 365 Plan 2 licences, included with eligible subscriptions or available as an add-on; the related AIR pages describe Plan 2 as included in Microsoft 365 licences such as E5 or available as a standalone subscription. The automated remediation page publishes no separate price, meter or licence for remediating similarity clusters. The indirect cost is SecOps time to decide on the setting, monitor automated actions and restore false positives. Raising deleted item retention towards 30 days may also need records management sign-off.

## Scope

- **Licences:** organisations with Microsoft Defender for Office 365 Plan 2.
- **Roles:** *Set up AIR features* needs Global Administrator or Security Administrator (Microsoft Entra ID), or Organization Management or Security Administrator role group membership (Email & collaboration). Approving or rejecting actions needs one of the listed roles plus the **Search and Purge** role, or **Security operations/Security data/Email & collaboration advanced actions (manage)** under Unified RBAC.
- **Prerequisite:** AIR requires audit logging, which Microsoft states is on by default.
- **Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Platform:** Web (Microsoft Defender portal).
- **Out of scope:** remediation actions other than **Soft delete**, and clusters larger than 10,000 messages.

## Governance guidance

### Before rollout
- Decide with the SecOps lead whether to select **Multiple similar attributes**, given that it acts on shared subject, body and sender attributes rather than a known bad file or URL.
- Check which cluster types are already selected under **MDO automation settings**, so the decision covers files, URLs and similarity clusters together.
- Confirm deleted item retention on mailboxes with Exchange Online PowerShell, and raise it with `Set-Mailbox -RetainDeletedItemsFor` if 14 days is too short to catch false positives.
- Review who holds Security Administrator in Microsoft Entra ID, since that role can change the automation settings.

### At rollout
- Select **Multiple similar attributes** in the Microsoft Defender portal only after the decision is recorded.
- Tell the service desk that missing mail may come from AIR, and how to escalate to SecOps.

### After rollout
- Filter the Action center **History** tab by **Decided by** set to **Automation** to review each automatically remediated cluster.
- Query `EmailPostDeliveryEvents` in Advanced hunting for `ActionType` **Automated Remediation** and `ActionTrigger` **Automation** to track volume over time.
- Restore false positives with **Move to Inbox** from the cluster details flyout, and clear the option if false positives recur.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which malicious message cluster types AIR soft deletes without SecOps approval</strong><br><small>Tenant</small><br><small class="controls__note">Similar files and Similar URLs are separate options in the same section. Soft delete is the only remediation action. Clusters over 10,000 messages stay Pending action.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › MDO automation settings › Message clusters › Multiple similar attributes <a href="https://learn.microsoft.com/defender-office-365/air-auto-remediation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Security Administrator role that can set up AIR features</strong><br><small>User</small><br><small class="controls__note">Requires at least Privileged Role Administrator. Global Administrator, and the Organization Management or Security Administrator role groups, can also set up AIR features.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How long soft deleted messages stay recoverable in each Exchange Online mailbox</strong><br><small>User</small><br><small class="controls__note">14 days by default, up to 30 days. Applies to existing mailboxes only; litigation hold ignores the limit.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;mailbox&gt; -RetainDeletedItemsFor 30</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn describes the Automation settings page as where cluster types are selected for automated remediation, and documents no PowerShell cmdlet or Microsoft Graph operation for it at the time of writing (December 2026). The Graph email remediation API runs remediation actions, not this setting. Soft delete is the only available action, so mailbox deleted item retention decides how long a mistake can be undone; litigation hold overrides the retention limit. Assigning Microsoft Entra roles needs at least Privileged Role Administrator.

## Open questions

- Are tenants that had already selected **Similar files** or **Similar URLs** opted in to similarity clusters automatically, or must **Multiple similar attributes** be selected separately? Watch the AIR automated remediation page on Microsoft Learn.
- Will Microsoft add remediation actions other than **Soft delete** to the **Remediation action** section?
- Will a PowerShell cmdlet or Microsoft Graph operation be published for the **MDO automation settings** page, so the choice can be scripted and audited across tenants?
- How often does attribute-based clustering produce false positives compared with file and URL clusters? Microsoft has published no figures.

<!-- rationale
risk: Low. Nothing changes until an administrator selects Multiple similar attributes on the Automation settings page; once selected, matching mail is soft deleted from mailboxes without a person approving it.
cost: Low. AIR needs Microsoft Defender for Office 365 Plan 2, which tenants using AIR already hold; Microsoft publishes no separate charge for automated remediation, so the cost is SecOps time to decide and monitor.
impact: Low. Security operations staff notice it first; end users are affected only when mail they received is soft deleted, which happens only after the setting is selected.
-->

<!-- verifier-findings (2026-12-24, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The change introduces no new data access. | Found: Searched: Defender Office 365 AIR similarity clusters auto remediation licensing pricing false positive rate new data access; "AIR" "similarity clusters" "data access". Read air-auto-remediation and air-about; neither states that this change adds no data access. | Fix: Remove 'No new data access:'. Keep 'AIR already investigates mail in Plan 2 tenants. The change is in what it does with the result.'
- [contradicted, blocker] Scope: Roles / role: Outside Unified RBAC, approving or rejecting actions needs one of the previously listed AIR setup roles plus Search and Purge. | Found: Membership in the Organization Management, Security Administrator, Security Operator, Security Reader, or Global Reader role groups. ... The Search and Purge role | Fix: Delete the sentence beginning 'Approving or rejecting actions needs'. It incorrectly makes the setup-role list necessary: Microsoft also permits Security Operator, Security Reader and Global Reader with the required Search and Purge permissions. Keep the preceding setup-role sentence unchanged. | Source: https://learn.microsoft.com/defender-office-365/air-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; controls[1].note; Governance controls table / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a Microsoft Entra role. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments { "@odata.type": "#microsoft.graph.unifiedRoleAssignment", "principalId": "<Object ID of user or group>", "roleDefinitionId": "<ID of role definition>", "directoryScopeId": "/" } | Fix: Append to controls[1].note and the matching table note: 'The request body sets principalId to the assignee, roleDefinitionId to the role definition ID, and directoryScopeId to / for tenant scope.' | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The governance checklist's monitoring and recovery controls are represented in the controls table. | Found: After rollout: 'Filter the Action center History tab'; 'Query EmailPostDeliveryEvents'; 'Restore false positives with Move to Inbox'. The table covers cluster selection, Security Administrator assignment and deleted item retention only. | Fix: The After rollout steps for Action center History filtering, Advanced hunting monitoring and Move to Inbox recovery have no corresponding controls-table rows. Record this checklist/table mismatch; do not add control rows as part of the correction.
-->
