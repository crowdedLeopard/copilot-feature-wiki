---
title: "Microsoft Defender for Office 365: Overview dashboard of protection effectiveness and risky allows"
slug: "microsoft-defender-for-office-365-overview-dashboard"
roadmapId: 497548
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "A read-only Overview dashboard in the Defender portal shows how much phishing and malware Defender for Office 365 caught, which allow entries and mail flow rules let mail through, and a comparison with other email gateways. No admin action is required."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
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
  - title: "Microsoft 365 Roadmap item 497548"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497548"
    kind: "roadmap"
  - title: "Who can view the dashboard through Email & collaboration role group membership (PowerShell)"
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
  - governs: "Who can view the dashboard through Email & collaboration role group membership"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity <role group> -Member <security principal>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Viewing needs Organization Management, Security Administrator, Security Reader or Global Reader. The reference lists Identity and Member as applicable in Security & Compliance PowerShell."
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
updated: "2026-11-30"
roadmapModified: "2025-06-26T23:15:17"
changes:
  - date: "2026-11-30"
    note: "New briefing: the Defender for Office 365 Overview dashboard, its four areas, who can view it and the controls behind its risky allows cards."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 52
  unconfirmed: 5
  contradicted: 2
  attempts: 1
  hash: "b953f8353383d810200f27d17ca142d8"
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

For most tenants this is a reporting change, not a configuration change. Microsoft Learn documents the dashboard as live for anyone holding the viewing permissions, and the page names no setting that switches it on or changes filtering. Its value to a service owner is the **Risky allows** area: it puts a count against the allow entries and mail flow rules that bypass filtering, which are a common reason phishing reaches mailboxes, and links straight to where they are managed.

Treat the efficacy figures with care. Microsoft's page says false negatives it did not detect are left out of the efficacy calculation unless they are submitted, so a tenant that rarely submits missed phish will see a flattering **Uncaught** figure. The gateway comparison card is Microsoft's own benchmark; expect it to be quoted in renewal or vendor discussions, and check its basis before relying on it.

## Risk assessment

**Data exposure**
- The dashboard shows message counts, priority account numbers, mail flow rule IDs and allow-entry types to anyone in the Organization Management, Security Administrator, Security Reader or Global Reader role groups, or the matching Microsoft Entra roles. It reads nothing those roles could not already see in the email security reports.

**Security & identity**
- No change to identity or sign-in. Who can open the dashboard is set by Email & collaboration role groups, Microsoft Entra roles, or Microsoft Defender XDR Unified RBAC where that is active for Defender for Office 365 (see the controls table).

**Autonomy & actions**
- No change: the dashboard takes no action. Buttons such as **Review rules** and **Add employees** only open the Exchange admin center rules page and the Microsoft 365 admin center priority accounts page.

**Change & support**
- The efficacy percentage excludes false negatives Microsoft did not detect unless they are submitted, so it can overstate protection where submissions are rare.
- The gateway comparison may prompt questions from leadership; Microsoft Learn does not describe which gateways it includes or where their figures come from at the time of writing (November 2026).

## Cost and licensing

- **Licence:** the dashboard is documented as part of Defender for Office 365. The *View Defender for Office 365 reports* page says that in organisations with Defender for Office 365 Plan 1 or Plan 2 (for example Microsoft 365 E3/G3, Microsoft 365 Business Premium, or Microsoft 365 E5/A5/G5) a variety of security-related reports are available. The *Defender for Office 365 overview* page adds that Defender for Office 365 is also available as an add-on subscription. The dashboard's own page names no licence, and does not say whether tenants with only the built-in protection for cloud mailboxes see it.
- **Plan 2 extra:** the dashboard page gives an advanced hunting query that reproduces the **Phish / Malware Efficacy** card for organisations with Defender for Office 365 Plan 2.
- **Meter:** Microsoft publishes no meter or separate charge for the dashboard.
- **Indirect cost:** security team time to review risky allows and to submit missed phish so the efficacy figures are meaningful.

## Scope

- **Who sees it:** members of the Organization Management, Security Administrator, Security Reader or Global Reader role groups in Email & collaboration permissions, holders of the Global Administrator, Security Administrator, Security Reader or Global Reader roles in Microsoft Entra ID, or, where Unified RBAC is active for Defender for Office 365, **Authorization and settings/Security Settings/Core security Settings (read)** or **Authorization and settings/System settings/Read-only**.
- **Report actions:** **Create schedule** and **Request report** need Organization Management or Global Administrator, where those actions are available.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** web, in the Microsoft Defender portal.
- **Prerequisites:** Defender for Office 365 Plan 1 or Plan 2 for the Defender for Office 365 reports; Plan 2 for the advanced hunting version of the efficacy card.

## Governance guidance

### Before rollout
- Confirm which security staff hold Security Reader or Global Reader, in Email & collaboration role groups or Microsoft Entra ID, so the people expected to review the dashboard can open it.
- Brief the security lead that the efficacy figure leaves out undetected false negatives that were never submitted.

### At rollout
- Open **Email & collaboration > Overview** and note the **Risky allows** counts as a baseline.
- Remove file hash allow entries on the Tenant Allow/Block List that the **Tenant allow types** card shows letting mail through and that no longer have a business reason.
- Pass the mail flow rule IDs on the **Exchange transport rules** card to the Exchange administrators for review.

### After rollout
- Review the **Risky allows** section on a fixed cycle and track whether the allowed phish count falls.
- Submit missed phish and malware to Microsoft so the **Uncaught** figure reflects them.
- Ask Microsoft for the basis of the **Microsoft 365 Secure Email Gateway performance** card before quoting it in a business case.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can view the dashboard through Email &amp; collaboration role group membership</strong><br><small>Tenant</small><br><small class="controls__note">Viewing needs Organization Management, Security Administrator, Security Reader or Global Reader. The reference lists Identity and Member as applicable in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can view the dashboard through a Microsoft Entra role (Security Reader, Global Reader and others)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets principalId and roleDefinitionId. These roles also grant permissions for other features in Microsoft 365.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of file hash allow entries counted on the Tenant allow types card</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for one allow type the dashboard reports; URL, sender and IP allow entries are managed separately. Run in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Files › entry › Delete <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-TenantAllowBlockListItems -ListType FileHash -Ids &lt;Identity value&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to show or hide the Overview dashboard</strong><br><small>Tenant</small><br><small class="controls__note">The dashboard page points to the viewing permissions and names no setting of its own; use the role rows above to limit who sees it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no on/off setting for the dashboard itself at the time of writing (November 2026); access follows the viewing permissions for the email security reports. Three permission routes apply: Email & collaboration role groups, Microsoft Entra roles, and Microsoft Defender XDR Unified RBAC. Microsoft notes that Unified RBAC, when **Email & collaboration > Defender for Office 365** permissions is **Active**, affects the Defender portal only, not PowerShell. Microsoft Entra roles also grant permissions for other features in Microsoft 365, so prefer the Email & collaboration Security Reader role group for read-only access. The Tenant Allow/Block List row covers file hash entries; URL, sender and IP allow entries, which the **Tenant allow types** card also counts, are managed on their own tabs. Mail flow rules are managed in the Exchange admin center, which the **Review rules** button opens.

## Open questions

- Do tenants with only the built-in protection for cloud mailboxes (Exchange Online Protection) see the Overview dashboard, or only those with Defender for Office 365 Plan 1 or Plan 2? Watch the dashboard's Learn page.
- Which secure email gateways does the **Microsoft 365 Secure Email Gateway performance** card compare against, and where do their missed phish and malware figures come from?
- Will Microsoft update the roadmap item from "In development" now that Learn documents the dashboard, and will a Message center post announce it?
- Is there, or will there be, a setting to hide individual cards such as the gateway comparison? Watch the dashboard's Learn page.

<!-- rationale
risk: Low. The dashboard only reports on mail filtering and is visible to holders of the existing security and reader roles; it changes no policy and moves no data.
cost: Low. The dashboard is part of Defender for Office 365 (Plan 1 or Plan 2); Microsoft publishes no separate licence or meter for it, so the cost is security team time to review what it flags.
impact: Low. Only security administrators and readers with Defender portal permissions see the dashboard; end users notice nothing.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Scope: Who sees it; Governance controls; Governance guidance: Before rollout / applicability: Email & collaboration role groups are an available route for granting dashboard access, with Security Reader preferred for read-only access. | Found: The Email & collaboration roles described on this page are the legacy model and aren't available for new Plan 2 organizations. ... If you activate Defender unified RBAC for Email & collaboration, the permissions page ... is no longer available in the Defender portal | Fix: Qualify the legacy role-group guidance, controls[0].note and the first Before rollout bullet: 'Use Email & collaboration role groups only in organisations where the legacy permissions model remains available. These roles are unavailable for new Plan 2 organisations; activating Unified RBAC removes the legacy permissions page from the Defender portal. Where Unified RBAC is active, use its report-viewing permissions instead.' Keep the documented legacy role names, but make their scope conditional. Source: https://learn.microsoft.com/defender-office-365/mdo-portal-permissions. | Source: https://learn.microsoft.com/defender-office-365/mdo-portal-permissions
- [unsupported, major] Risk assessment: Data exposure / behaviour: The dashboard reads nothing those roles could not already see in the email security reports. | Found: Searched: Defender Office 365 Overview dashboard read-only data permissions; Overview dashboard Defender reads reports. Opened Learn's dashboard and email security reports pages; neither establishes complete historical data-access equivalence. | Fix: Remove 'It reads nothing those roles could not already see in the email security reports.' Retain the verified description of the dashboard's displayed information and its viewing permissions.
- [unsupported, major] summary; Why it matters; Risk assessment: Autonomy & actions; rationale: risk / behaviour: The dashboard is strictly read-only, takes no action and changes no policy. | Found: Searched: Defender for Office 365 Overview dashboard read-only actions. Opened learn.microsoft.com/defender-office-365/reports-mdo-email-collaboration-dashboard; it documents reporting cards and navigation buttons but does not state these absolute guarantees. | Fix: Remove 'read-only' from the summary, 'not a configuration change' from Why it matters, 'No change: the dashboard takes no action' from Autonomy & actions and 'it changes no policy' from the risk rationale. Keep the documented reporting descriptions and the specific destinations of Review rules and Add employees.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The dashboard introduces no change to identity or sign-in. | Found: Searched: Defender Office 365 Overview dashboard read-only data permissions; Defender for Office 365 Overview dashboard no action default. Opened Learn's dashboard and Defender portal permissions pages; neither states unchanged identity or sign-in behaviour. | Fix: Remove 'No change to identity or sign-in.' Keep the following sentence describing the documented access mechanisms, with the legacy-model qualification.
- [unsupported, major] Why it matters / behaviour: Allow entries and mail flow rules are a common reason phishing reaches mailboxes. | Found: Searched: Defender Office 365 allow lists mail flow rules common reason phishing delivered. Read learn.microsoft.com/defender-office-365/create-safe-sender-lists-in-office-365 search excerpt and tenant-allow-block-list-about; they establish exposure, not its prevalence. | Fix: Remove the clause 'which are a common reason phishing reaches mailboxes'. The remaining sentence accurately describes the documented bypass counts.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The legacy role membership route is Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members. | Found: Select Edit role group at the top of the flyout. In the edit role group wizard that opens, select the Choose members tab. ... If there are no role group members, select Choose members. ... If there are existing role group members, select Edit | Fix: The printed path reaches the correct tab but stops before its membership editor. Extend it to 'Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members > Edit > Add' for a populated group. Note that an empty group uses 'Choose members' instead of 'Edit', and removing members uses 'Remove' instead of 'Add'. Retain the legacy-model qualification specified separately. | Source: https://learn.microsoft.com/defender-office-365/mdo-portal-permissions
- [unsupported, minor] rationale: risk / behaviour: The dashboard moves no data. | Found: Searched: Defender Office 365 Overview dashboard read-only data permissions; Overview dashboard Defender reads reports. Opened learn.microsoft.com/defender-office-365/reports-mdo-email-collaboration-dashboard; it describes displayed metrics, not data movement or processing boundaries. | Fix: Remove 'and moves no data' from the risk rationale. The documentation does not state a data-movement guarantee.
- [supported, minor] controls[2].note; Governance controls / behaviour: The file-entry control does not manage sender, URL or IP entries, which have their own Tenant Allow/Block List tabs. | Found: Email attachments and URLs: An allow entry is created and the entry appears on the Files or URLs tab ... IP addresses ... on the IP addresses tab ... the sender email address or domain ... appears on the Domains & addresses tab | Fix: Add https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about to sources; it documents the distinct tabs supporting this statement. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist asks Exchange administrators to review mail flow rules, but the controls table has no mail flow rule control row. | Found: Pass the mail flow rule IDs on the Exchange transport rules card to the Exchange administrators for review. / Controls cover legacy role groups, Entra roles, file hash entry removal and an absent dashboard switch, but not mail flow rules. | Fix: Remove the At rollout bullet 'Pass the mail flow rule IDs on the Exchange transport rules card to the Exchange administrators for review.' This resolves the checklist/table mismatch without adding an unverified control row.
-->
