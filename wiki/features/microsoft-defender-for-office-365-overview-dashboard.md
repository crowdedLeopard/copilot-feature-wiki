---
title: "Microsoft Defender for Office 365: Overview dashboard of protection effectiveness and risky allows"
slug: "microsoft-defender-for-office-365-overview-dashboard"
roadmapId: 497548
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "An Overview dashboard in the Defender portal shows phishing and malware Defender for Office 365 caught, allow entries and mail flow rules that let mail through, and an email gateway comparison. Microsoft has not stated what happens on arrival."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Defender for Office 365. Microsoft's reports page says these reports are available in organisations with Plan 1 or Plan 2 (for example Microsoft 365 E3/G3, Business Premium or E5/A5/G5); the dashboard page names no licence of its own."
audiences: ["security","m365-admin"]
tags: ["defender-for-office-365","tenant-allow-block-list","advanced-hunting","entra-id"]
sources:
  - title: "The Microsoft Defender for Office 365 Overview dashboard"
    url: "https://learn.microsoft.com/defender-office-365/reports-mdo-email-collaboration-dashboard"
    kind: "learn"
  - title: "View email security reports in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-office-365/reports-email-security"
    kind: "learn"
  - title: "View Defender for Office 365 reports in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-office-365/reports-defender-for-office-365"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 overview"
    url: "https://learn.microsoft.com/defender-office-365/mdo-about"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 permissions in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    kind: "learn"
  - title: "Manage allows and blocks in the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about"
    kind: "learn"
  - title: "Allow or block IPv6 addresses using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-ip-addresses-configure"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 497548"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497548"
    kind: "roadmap"
  - title: "Who can view the dashboard through legacy Email & collaboration role group membership (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Who can view the dashboard through a Microsoft Entra role (Security Reader, Global Reader and others) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Removal of file hash allow entries counted on the Tenant allow types card (Microsoft Defender portal)"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure"
    kind: "learn"
videos: []
related: ["microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge","microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response"]
controls:
  - governs: "Who can view the dashboard through legacy Email & collaboration role group membership"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members > Edit > Add"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity <role group> -Member <security principal>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Legacy model: unavailable for new Plan 2 organisations; activating Unified RBAC removes this page. Viewing needs Organization Management, Security Administrator, Security Reader or Global Reader. Empty group: Choose members, not Edit."
  - governs: "Who can view the dashboard through a Microsoft Entra role (Security Reader, Global Reader and others)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "The request body sets principalId and roleDefinitionId. These roles also grant permissions for other features in Microsoft 365."
  - governs: "Removal of file hash allow entries counted on the Tenant allow types card"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Files > entry > Delete"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure"
    api:
      kind: "powershell"
      call: "Remove-TenantAllowBlockListItems -ListType FileHash -Ids <Identity value>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure"
    note: "Existing control for one allow type the dashboard reports; URL, sender and IP allow entries are managed separately. Run in Exchange Online PowerShell."
  - governs: "Tenant-wide switch to show or hide the Overview dashboard"
    scope: "tenant"
    ui: null
    api: null
    note: "The dashboard page points to the viewing permissions and names no setting of its own; use the role rows above to limit who sees it."
confidence: "high"
created: "2026-11-30"
updated: "2026-12-01"
roadmapModified: "2025-06-26T23:15:17"
changes:
  - date: "2026-11-30"
    note: "New briefing: the Defender for Office 365 Overview dashboard, its four areas, who can view it and the controls behind its risky allows cards."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: Email & collaboration role groups marked as the legacy model; removed unsupported read-only, no-action and identity statements; extended the role group path."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: default state set to Not stated, since Microsoft has not said what happens on arrival; removed an unmatched Unified RBAC checklist clause; cited the IP addresses Tenant Allow/Block List page."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 63
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "890c5649356ae7eb17873fc92b6039c5"
---

## What's changing

Defender for Office 365 gets an **Overview** dashboard in the Microsoft Defender portal that summarises how well its email protection is working. Microsoft Learn documents it at **Email & collaboration > Overview** (direct link https://security.microsoft.com/emailandcollaborationoverviewreport), showing the last 30 days by default.

The page is organised into four areas:

- **Defender for Office 365 summary**: a **Phish / Malware Efficacy** card splitting malicious mail into **Pre-delivery** (caught before the mailbox), **Post-delivery** (removed by zero-hour auto purge, ZAP) and **Uncaught**, plus a **Threat detections** card by technology (malware, phish, spam, impersonation, detonation, ZAP, non-Microsoft solutions).
- **Optimize**: how many priority accounts are designated (Microsoft gives the maximum as 250) and the share of users covered by Safe Links and Safe Attachments policies, taken from two Microsoft Secure Score recommended actions.
- **Risky allows**: messages let through by user or organisation allow entries, the Tenant Allow/Block List allow types (URL, file hash, sender, IP) that let bad mail be delivered, and the Exchange mail flow (transport) rules that allowed messages that would otherwise be blocked.
- **Insights**: top trending attack types, emerging campaigns observed by Microsoft researchers, and a **Microsoft 365 Secure Email Gateway performance** card that compares Defender for Office 365 with other secure email gateways, with missed phish and malware normalised per 1,000 active users.

The roadmap item is still listed as "In development" with a target of July CY2025, for general availability in Worldwide (Standard Multi-Tenant) on the web. Microsoft Learn already documents the dashboard as available in the portal, so the record and Learn disagree on status; the Learn page is the later description of what tenants see.

## Why it matters

For most tenants this is a reporting change. Microsoft Learn documents the dashboard as live for anyone holding the viewing permissions, and the page names no setting that switches it on or changes filtering. Its value to a service owner is the **Risky allows** area: it puts a count against the allow entries and mail flow rules that bypass filtering, and links straight to where they are managed.

Treat the efficacy figures with care. Microsoft's page says false negatives it did not detect are left out of the efficacy calculation unless they are submitted, so a tenant that rarely submits missed phish will see a flattering **Uncaught** figure. The gateway comparison card is Microsoft's own benchmark; expect it to be quoted in renewal or vendor discussions, and check its basis before relying on it.

## Risk assessment

**Data exposure**
- The dashboard shows message counts, priority account numbers, mail flow rule IDs and allow-entry types to anyone in the Organization Management, Security Administrator, Security Reader or Global Reader role groups, or the matching Microsoft Entra roles.

**Security & identity**
- Who can open the dashboard is set by Email & collaboration role groups (the legacy model, where it remains available), Microsoft Entra roles, or Microsoft Defender XDR Unified RBAC where that is active for Defender for Office 365 (see the controls table).

**Autonomy & actions**
- Buttons such as **Review rules** and **Add employees** open the Exchange admin center rules page and the Microsoft 365 admin center priority accounts page.

**Change & support**
- The efficacy percentage excludes false negatives Microsoft did not detect unless they are submitted, so it can overstate protection where submissions are rare.
- The gateway comparison may prompt questions from leadership; Microsoft Learn does not describe which gateways it includes or where their figures come from at the time of writing (November 2026).

## Cost and licensing

- **Licence:** the dashboard is documented as part of Defender for Office 365. The *View Defender for Office 365 reports* page says that in organisations with Defender for Office 365 Plan 1 or Plan 2 (for example Microsoft 365 E3/G3, Microsoft 365 Business Premium, or Microsoft 365 E5/A5/G5) a variety of security-related reports are available. The *Defender for Office 365 overview* page adds that Defender for Office 365 is also available as an add-on subscription. The dashboard's own page names no licence, and does not say whether tenants with only the built-in protection for cloud mailboxes see it.
- **Plan 2 extra:** the dashboard page gives an advanced hunting query that reproduces the **Phish / Malware Efficacy** card for organisations with Defender for Office 365 Plan 2.
- **Meter:** Microsoft publishes no meter or separate charge for the dashboard.
- **Indirect cost:** security team time to review risky allows and to submit missed phish so the efficacy figures are meaningful.

## Scope

- **Who sees it:** members of the Organization Management, Security Administrator, Security Reader or Global Reader role groups in Email & collaboration permissions, where that legacy permissions model remains available (it is not available for new Plan 2 organisations); holders of the Global Administrator, Security Administrator, Security Reader or Global Reader roles in Microsoft Entra ID; or, where Unified RBAC is active for Defender for Office 365, **Authorization and settings/Security Settings/Core security Settings (read)** or **Authorization and settings/System settings/Read-only**.
- **Report actions:** **Create schedule** and **Request report** need Organization Management or Global Administrator, where those actions are available.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** web, in the Microsoft Defender portal.
- **Prerequisites:** Defender for Office 365 Plan 1 or Plan 2 for the Defender for Office 365 reports; Plan 2 for the advanced hunting version of the efficacy card.

## Governance guidance

### Before rollout
- Confirm which security staff hold Security Reader or Global Reader in Microsoft Entra ID, or in Email & collaboration role groups where the legacy permissions model remains available, so the people expected to review the dashboard can open it.
- Brief the security lead that the efficacy figure leaves out undetected false negatives that were never submitted.

### At rollout
- Open **Email & collaboration > Overview** and note the **Risky allows** counts as a baseline.
- Remove file hash allow entries on the Tenant Allow/Block List that the **Tenant allow types** card shows letting mail through and that no longer have a business reason.

### After rollout
- Review the **Risky allows** section on a fixed cycle and track whether the allowed phish count falls.
- Submit missed phish and malware to Microsoft so the **Uncaught** figure reflects them.
- Ask Microsoft for the basis of the **Microsoft 365 Secure Email Gateway performance** card before quoting it in a business case.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can view the dashboard through legacy Email &amp; collaboration role group membership</strong><br><small>Tenant</small><br><small class="controls__note">Legacy model: unavailable for new Plan 2 organisations; activating Unified RBAC removes this page. Viewing needs Organization Management, Security Administrator, Security Reader or Global Reader. Empty group: Choose members, not Edit.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members › Edit › Add <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can view the dashboard through a Microsoft Entra role (Security Reader, Global Reader and others)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets principalId and roleDefinitionId. These roles also grant permissions for other features in Microsoft 365.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of file hash allow entries counted on the Tenant allow types card</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for one allow type the dashboard reports; URL, sender and IP allow entries are managed separately. Run in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Files › entry › Delete <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-TenantAllowBlockListItems -ListType FileHash -Ids &lt;Identity value&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to show or hide the Overview dashboard</strong><br><small>Tenant</small><br><small class="controls__note">The dashboard page points to the viewing permissions and names no setting of its own; use the role rows above to limit who sees it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no on/off setting for the dashboard itself at the time of writing (November 2026); access follows the viewing permissions for the email security reports. Three permission routes apply: Email & collaboration role groups, Microsoft Entra roles, and Microsoft Defender XDR Unified RBAC. Use Email & collaboration role groups only in organisations where the legacy permissions model remains available. These roles are unavailable for new Plan 2 organisations; activating Unified RBAC removes the legacy permissions page from the Defender portal. Where Unified RBAC is active, use its report-viewing permissions instead. Microsoft notes that Unified RBAC, when **Email & collaboration > Defender for Office 365** permissions is **Active**, affects the Defender portal only, not PowerShell. Microsoft Entra roles also grant permissions for other features in Microsoft 365, so where the legacy model remains available, prefer the Email & collaboration Security Reader role group for read-only access. The Tenant Allow/Block List row covers file hash entries; URL, sender and IP allow entries, which the **Tenant allow types** card also counts, are managed on their own tabs. Mail flow rules are managed in the Exchange admin center, which the **Review rules** button opens.

## Open questions

- Do tenants with only the built-in protection for cloud mailboxes (Exchange Online Protection) see the Overview dashboard, or only those with Defender for Office 365 Plan 1 or Plan 2? Watch the dashboard's Learn page.
- Which secure email gateways does the **Microsoft 365 Secure Email Gateway performance** card compare against, and where do their missed phish and malware figures come from?
- Will Microsoft update the roadmap item from "In development" now that Learn documents the dashboard, and will a Message center post announce it?
- Is there, or will there be, a setting to hide individual cards such as the gateway comparison? Watch the dashboard's Learn page.

<!-- rationale
risk: Low. The dashboard reports on mail filtering and is visible to holders of the existing security and reader roles.
cost: Low. The dashboard is part of Defender for Office 365 (Plan 1 or Plan 2); Microsoft publishes no separate licence or meter for it, so the cost is security team time to review what it flags.
impact: Low. Only security administrators and readers with Defender portal permissions see the dashboard; end users notice nothing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Risky allows links directly to management screens for the allow entries it counts. | Found: Searched: Overview dashboard Tenant allow types links; read the dashboard's Risky allows section and Tenant Allow/Block List overview. The dashboard documents Review rules opening rule management but does not state that the allow-entry cards link to management screens. | Fix: Replace 'and links straight to where they are managed' with 'and its Review rules button opens the Exchange admin center Rules page'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Plan 2 extra; Scope: Prerequisites / licensing: Organisations with Plan 2 can use the dashboard page's advanced hunting query to reproduce the Phish / Malware Efficacy card. | Found: Organizations with Defender for Office 365 Plan 2 can use the following query in advanced hunting to generate the same data on the Phish / Malware Efficacy card. ... The numbers might differ slightly due to the different refresh and expiry rates for advanced hunting vs. reporting data. | Fix: Append to the Plan 2 extra bullet: 'The numbers might differ slightly because advanced hunting and reporting data have different refresh and expiry rates.' | Source: https://learn.microsoft.com/defender-office-365/reports-mdo-email-collaboration-dashboard
- [supported, minor] Governance controls / role: The legacy Email & collaboration Security Reader role group provides read-only security access. | Found: Security Reader | Members have read-only access to many security features of Identity Protection Center, Privileged Identity Management, Monitor Microsoft 365 Service Health, and the Defender and compliance portals. | Fix: Add https://learn.microsoft.com/defender-office-365/scc-permissions to sources, titled 'Roles and role groups in Microsoft Defender for Office 365 and Microsoft Purview', to support the legacy Security Reader group's read-only description. | Source: https://learn.microsoft.com/defender-office-365/scc-permissions
-->
