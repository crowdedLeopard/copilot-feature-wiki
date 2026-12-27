---
title: "Microsoft Purview DLP: Diagnostics opened to Compliance Administrator, Security Administrator and Organization Management"
slug: "microsoft-purview-compliance-portal-data-loss-prevention-expanding-access-to-diagnostics-t"
roadmapId: 500894
topic: "governance"
products: ["Microsoft Purview"]
summary: "DLP Diagnostics in the Microsoft Purview portal, once for Global Admin, extend to Compliance Administrator, Security Administrator and Organization Management. Check who holds those roles and tell them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "October CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft publishes DLP licensing by workload: Microsoft 365 E3 provides rights for DLP in Exchange Online, SharePoint Online and OneDrive for Business, while Microsoft 365 E5 includes Endpoint DLP. A diagnostics-specific licence requirement is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","dlp","diagnostics","role-groups","least-privilege","entra-id"]
sources:
  - title: "Microsoft 365 Roadmap 500894"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500894"
    kind: "roadmap"
  - title: "Self-help diagnostics for Microsoft Purview"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/purview/diagnostics/purview-compliance-diagnostics"
    kind: "learn"
  - title: "Roles and role groups in Microsoft Defender for Office 365 and Microsoft Purview"
    url: "https://learn.microsoft.com/defender-office-365/scc-permissions"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Who is in the Purview role groups, such as Organization Management, that can run DLP diagnostics (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Who holds the Compliance Administrator or Security Administrator Microsoft Entra role (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-enable-dlp-diagnostics-for-all-roles-with-purview-d","microsoft-purview-compliance-portal-expanding-access-to-diagnostics-to-compliance-administ","diagnostics","role-groups","microsoft-purview-data-loss-prevention-new-guided-experience-to-diagnose-and-resolve-dlp-i"]
controls:
  - governs: "Who is in the Purview role groups, such as Organization Management, that can run DLP diagnostics"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Needs the Role Management role. Global admins are members of Organization Management automatically and do not show in Get-RoleGroupMember output."
  - governs: "Who holds the Compliance Administrator or Security Administrator Microsoft Entra role"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Needs at least Privileged Role Administrator. The request body sets principalId and roleDefinitionId."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-30"
    note: "First briefing: DLP Diagnostics open beyond Global Admin; Learn's role list is wider than the roadmap's, and Help pane DLP diagnostics still list Global admin."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: diagnostic results described without claiming every role sees any user's results; fix permissions left to confirm; licensing set to included by DLP workload; Global Administrator checklist steps removed."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 73 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 71 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 72 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 69
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "3da9c5ec2894dc98437e67319117fefa"
---

## What's changing

The roadmap item widens who can run the Data Loss Prevention (DLP) Diagnostics in the Microsoft Purview portal. The roadmap item states that access to Diagnostics expands beyond Global Admin to Compliance Administrator, Security Administrator and Organization Management.

The diagnostics sit at **Solutions > Data Loss Prevention > Diagnostics**. Each one first runs the Check-PurviewConfig cmdlet against the organisation's Purview configuration, then runs checks for the chosen issue: which DLP policies apply to a user, whether a DLP rule matched a SharePoint or OneDrive file, why alerts are missing for a rule, Endpoint DLP policy sync problems, and which rules applied to an email (from an uploaded message trace .csv). Microsoft says the diagnostics can fix some configuration issues but make no change to the tenant without consent.

The Learn page now lists more roles than the roadmap names. To run DLP diagnostics it accepts any of: Compliance Administrator, Security Administrator, Organization Configuration, View-Only Configuration, Security Reader, DLP Compliance Management, View-Only DLP Compliance Management, Insider Risk Management Administrator, Information Protection Administrator, Information Protection Analyst, Information Protection Investigator and Data Security AI Administrator. Organization Management appears there as the roles it holds: Microsoft's role group table assigns Organization Configuration and DLP Compliance Management to the Organization Management role group by default. A separate set of DLP diagnostics, run from the **Help** pane, is still listed with Global admin as the minimum role at the time of writing (November 2026).

The roadmap item is **Launched**, with a preview date of October CY2025 and a target date of February CY2026, for Worldwide (Standard Multi-Tenant) on the web. The Learn page notes that diagnostics on Solutions pages are rolled out gradually and might not yet be available in every organisation. Microsoft has not stated whether any tenant setting gates the change.

## Why it matters

Most DLP troubleshooting is done by compliance and security staff who should not hold Global Administrator. This change lets them diagnose why a rule did or did not fire without borrowing a Global Admin account, which supports least privilege and shortens support cases.

The diagnostics return policy names and where policies apply to a user, file properties and classification, and DLP rules applied to email. Microsoft has not stated what happens on arrival beyond the role list, so expect that anyone already holding a listed role can open the Diagnostics page, and treat the role membership list as the access list.

## Risk assessment

**Data exposure**
- The diagnostics show which DLP policies apply to a named user and a file's properties and classification. Anyone holding a listed role sees this; membership of the Entra roles and Purview role groups (controls table) is the boundary.
- The message trace diagnostic takes an uploaded message trace log (.csv); agree which roles may upload trace logs for diagnosis.

**Security & identity**
- Global admins are added to the Organization Management role group automatically and do not appear in Get-RoleGroupMember output, so a membership review of that group alone misses them.
- Where a user holds a Microsoft Entra role and a role group assignment scoped to an administrative unit, Microsoft says the Entra role takes precedence and access is unscoped. A Compliance Administrator in Entra ID is not limited by Purview administrative-unit scoping.

**Autonomy & actions**
- Microsoft says the diagnostics can fix some configuration issues but make no tenant change without consent. Confirm which roles can apply an offered fix before assigning that responsibility.

**Change & support**
- Help pane DLP diagnostics are listed with Global admin as the minimum role, so a Compliance Administrator may reach one diagnostic and not the other. Tell support staff which entry point to use.

## Cost and licensing

- **Licence:** Microsoft publishes DLP licensing by workload: Microsoft 365 E3 provides rights for DLP in Exchange Online, SharePoint Online and OneDrive for Business, while Microsoft 365 E5 includes Endpoint DLP (Microsoft Purview service description). A diagnostics-specific licence requirement is not yet published.
- **Meter:** Microsoft documents no meter for Diagnostics at the time of writing (November 2026).
- **Indirect cost:** admin time to review who holds the listed roles and to brief compliance and security staff.

## Scope

- **Who:** holders of the roles listed for DLP diagnostics on the Learn page, including the Compliance Administrator and Security Administrator Microsoft Entra roles and the Organization Management role group (through the Organization Configuration and DLP Compliance Management roles it holds by default).
- **Who configures access:** Purview role group membership needs the Role Management role; Entra role assignment needs at least Privileged Role Administrator.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** web, in the Microsoft Purview portal at Solutions > Data Loss Prevention > Diagnostics.
- **Rollout:** the Learn page says Solutions-page diagnostics roll out gradually and might not yet be available in every organisation.

## Governance guidance

### Before rollout
- List who holds Compliance Administrator and Security Administrator in Microsoft Entra ID and who is in the Organization Management role group in the Purview portal.
- Decide whether broad roles such as Organization Management should keep diagnostic access, or whether DLP Compliance Management in a narrower role group fits better.

### At rollout
- Open Solutions > Data Loss Prevention > Diagnostics as a Compliance Administrator to confirm the page is available in your tenant.
- Tell DLP and support staff that they can run Solutions-page DLP diagnostics without Global Admin, and that Help pane DLP diagnostics are still listed for Global admin.
- Agree who may accept a fix that a diagnostic offers, since fixes need consent.

### After rollout
- Recheck membership of the listed role groups and Entra roles at your usual access review interval.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who is in the Purview role groups, such as Organization Management, that can run DLP diagnostics</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Role Management role. Global admins are members of Organization Management automatically and do not show in Get-RoleGroupMember output.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds the Compliance Administrator or Security Administrator Microsoft Entra role</strong><br><small>Tenant</small><br><small class="controls__note">Needs at least Privileged Role Administrator. The request body sets principalId and roleDefinitionId.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Access to DLP diagnostics follows role membership: the Learn page describes it only by the roles that may run them. Purview role groups are managed in the Purview portal by holders of the Role Management role; the role groups page lists that role in the Organization Management and Purview Administrators role groups. Compliance Administrator and Security Administrator are Microsoft Entra roles, assigned in the Microsoft Entra admin center by at least a Privileged Role Administrator; each maps to a Purview role group of the same name. An Entra role overrides an administrative-unit-scoped role group assignment for the same user. See /concepts/role-groups/ and /concepts/diagnostics/.

## Open questions

- Will the Help pane DLP diagnostics, listed with Global admin as the minimum role, also open to Compliance Administrator, Security Administrator and Organization Management? Watch the self-help diagnostics Learn page.
- Can a newly entitled role accept every fix a DLP diagnostic offers, or do some fixes still need Global Admin? Watch the Learn page.
- Are DLP diagnostic runs recorded in the unified audit log, and under which activity name? Watch Message center and the Purview Audit documentation.
- Does any tenant setting turn Solutions-page diagnostics on or off, or is access purely role based? Watch Message center.

<!-- rationale
risk: Low. DLP diagnostics read policy configuration and, per Microsoft, make no tenant change without consent; the change lets more existing admins see which policies apply to a user or file.
cost: Low. Microsoft publishes DLP licensing by workload (Microsoft 365 E3 for DLP in Exchange Online, SharePoint Online and OneDrive for Business; Microsoft 365 E5 for Endpoint DLP); a diagnostics-specific licence requirement is not yet published. The cost shown is admin time reviewing role membership.
impact: Low. Only administrators in the named Microsoft Entra roles and Purview role groups notice; end users see nothing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Most DLP troubleshooting is done by compliance and security staff. | Found: Searched: "Purview" "DLP troubleshooting" "compliance" "security staff"; "DLP diagnostics" "most" "troubleshooting" "end users". Read self-help diagnostics, permissions and search excerpts; these establish roles, not who performs most troubleshooting. | Fix: Replace the first sentence with 'This change gives compliance and security administrators a troubleshooting route that does not require Global Administrator.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: role groups page / role: The roles-and-role-groups page lists Role Management in Purview Administrators. | Found: | Purview Administrators | Create, edit, and delete domains and perform role assignments. | Admin Unit Extension Manager  Purview Domain Manager  Role Management | | Fix: Add 'The Permissions in the Microsoft Purview portal page says Role Management is assigned only to Organization Management, while the roles-and-role-groups page lists it in both groups.' Cite https://learn.microsoft.com/purview/purview-permissions and https://learn.microsoft.com/defender-office-365/scc-permissions. | Source: https://learn.microsoft.com/defender-office-365/scc-permissions
- [unsupported, minor] rationale: impact / behaviour: Only administrators in the named roles notice the change and end users see nothing. | Found: Searched: "Purview" "DLP diagnostics" "end-user"; "DLP diagnostics" "most" "troubleshooting" "end users". Read roadmap, self-help diagnostics and search excerpts; they describe administrator eligibility, not a guarantee of no end-user-visible effects. | Fix: Replace the impact rationale with 'Low. The documented change expands access to administrator diagnostics in the Microsoft Purview portal.'
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist's diagnostic access check has no corresponding controls row. | Found: Open Solutions > Data Loss Prevention > Diagnostics as a Compliance Administrator to confirm the page is available in your tenant. ... Controls rows cover Purview role group membership and Microsoft Entra role assignment. | Fix: Remove the checklist bullet 'Open Solutions > Data Loss Prevention > Diagnostics as a Compliance Administrator to confirm the page is available in your tenant.' The verified diagnostic path remains in What's changing and Scope.
-->
