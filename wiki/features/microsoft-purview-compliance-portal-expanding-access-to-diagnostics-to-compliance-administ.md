---
title: "Microsoft Purview: Diagnostics open to Compliance Administrator, Security Administrator and Organization Management"
slug: "microsoft-purview-compliance-portal-expanding-access-to-diagnostics-to-compliance-administ"
roadmapId: 500396
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft says Purview Diagnostics is no longer limited to Global Admin and extends to three more roles. Microsoft has not stated the arrival default; check who holds these roles."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: "October CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The Learn page for Purview self-help diagnostics lists roles as its requirement and names no licence, and the roadmap item states none. Microsoft's Purview service description says users with a Purview role assigned for use in the portal require a licence; a Diagnostics-specific entitlement is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","role-groups","admin-controls","dlp","information-protection","diagnostics"]
sources:
  - title: "Microsoft 365 Roadmap 500396"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500396"
    kind: "roadmap"
  - title: "Self-help diagnostics for Microsoft Purview"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/purview/diagnostics/purview-compliance-diagnostics"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-new-guided-experience-to-diagnose-and-resolve-dlp-i","microsoft-purview-ediscovery-in-product-diagnostics-to-troubleshoot-common-challenges","microsoft-purview-compliance-portal-endpoint-data-loss-prevention-always-on-diagnostics-fo","microsoft-purview-compliance-portal-admin-assignment-time-limit"]
controls:
  - governs: "Who holds the Purview role groups, including Organization Management, that can use Diagnostics"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Needs the Role Management role. Compliance Administrator and Security Administrator are Microsoft Entra roles, managed in Microsoft Entra ID."
confidence: "medium"
created: "2026-11-23"
updated: "2026-11-23"
roadmapModified: "2026-09-16T22:57:03"
changes:
  - date: "2026-11-23"
    note: "First briefing: Purview Diagnostics access extends beyond Global Admin to three named roles; Learn's role lists differ by diagnostic."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Correction: summary no longer says nothing needs configuring; Entra role review now goes through a Global Administrator; licence note and full diagnostics routes added."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "8dbeeab346105ac79c76894096666de1"
---

## What's changing

The roadmap item states that Microsoft is expanding access to Diagnostics in the Microsoft Purview portal beyond Global Admin to three more roles: Compliance Administrator, Security Administrator and Organization Management. The record gives no further description.

Microsoft Learn describes self-help diagnostics for Microsoft Purview, which run from **Solutions** pages and from the **Help** pane. Learn says that to run the Information Protection diagnostics you need either the Compliance Administrator or the Security Administrator role, and lists those two roles among the roles that can run the DLP diagnostics. The same page still lists Global admin as the minimum role for several Help pane diagnostics, such as DLP policy and rule configuration, Sensitivity label configuration and Validate Audit configuration. Learn does not say which of its diagnostics this roadmap item covers, so read the Learn page as the closest documented background, not as a description of this item.

Learn also says the diagnostics can fix some configuration issues but do not make changes to your tenant without your consent, and that diagnostics on **Solutions** pages are being rolled out gradually and might not yet be available in every organisation.

The roadmap record shows the item as Launched, with a preview target of October CY2025 and a general availability target of December CY2025, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

Troubleshooting a DLP policy, a sensitivity label or an audit configuration used to depend, for some diagnostics, on finding someone with the Global Admin role. Spreading access to the roles that usually own compliance and security work lets those teams self-diagnose, which is the wiki's reading of the change and not a statement Microsoft makes.

Microsoft has not stated what happens on arrival, so no source says that an administrator must act. The practical effect is that more accounts can now reach diagnostics that inspect tenant configuration, so it is worth knowing who holds these three roles.

## Risk assessment

**Data exposure**

- Learn describes the diagnostics as checks of configuration settings in Microsoft Purview, run through cmdlets such as Get-DlpCompliancePolicy and Get-label. Three additional roles can now see those results. The record describes no new data source.
- Some diagnostics ask for a file path or a message trace log (.csv), so the roles that gain access can submit those inputs to them.

**Security & identity**

- Access widens from Global Admin to roles with narrower scope. Learn lists Compliance Administrator and Security Administrator as Microsoft Entra roles shown in the Purview portal, so membership is managed in Microsoft Entra ID, not in Purview.
- Organization Management is a Purview role group; Learn says the Role Management role is assigned only to that group. Review its membership alongside the Entra roles.

**Autonomy & actions**

- Learn says the diagnostics can fix some configuration issues but do not make changes without consent. The record describes no autonomous action.

**Change & support**

- Learn's role lists for the diagnostics differ by diagnostic and name Organization Configuration, not Organization Management, so an administrator in one role may reach some diagnostics and not others.
- Learn says Microsoft Support agents cannot assist with Help pane diagnostics; users report problems through the Feedback link in the diagnostic.

## Cost and licensing

The roadmap record names no licence or meter, and the Learn page for Purview self-help diagnostics lists roles as its requirement and names no licence. Microsoft's Purview service description says users with a Purview role assigned for use in the Microsoft Purview portal require a licence; a Diagnostics-specific entitlement is Not yet published. The only cost the sources show is administrator time to check role membership and to train the newly entitled roles.

## Scope

The roadmap lists the Worldwide (Standard Multi-Tenant) cloud, the Web platform, and General Availability and Preview release phases. The record shows the status as Launched.

The roles named are Compliance Administrator, Security Administrator and Organization Management. On Learn, the Information Protection diagnostics on **Solutions** pages need Compliance Administrator or Security Administrator, and the DLP diagnostics list those two among their accepted roles. Learn says diagnostics on **Solutions** pages are rolling out gradually, and that Help pane diagnostics are not available in GCC High, DoD and Microsoft 365 operated by 21Vianet.

Learn's pages do not name Organization Management as a role for these diagnostics; the nearest role it lists is Organization Configuration. Which diagnostics Organization Management gains is Not yet documented.

## Governance guidance

### Before rollout

- Ask a Global Administrator to review Compliance Administrator and Security Administrator holders in Microsoft Purview portal > Settings > Roles and scopes > Microsoft Entra ID > admin role, using the role panel details.
- List the members of the Organization Management role group so you know who gains access.
- Tell compliance and security teams which diagnostics Learn says their roles can run.

### At rollout

- Confirm in the Purview portal under Solutions > Information Protection > Diagnostics and Solutions > Data Loss Prevention > Diagnostics whether the **Diagnostics** pages appear for a test account in each role.
- Record the result per role, because Learn says Solutions page diagnostics are rolling out gradually.

### After rollout

- Review role membership regularly and remove accounts that no longer need these roles.
- Re-read the Learn page on self-help diagnostics, since its role lists differ between diagnostics and the roadmap's role names differ from Learn's.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds the Purview role groups, including Organization Management, that can use Diagnostics</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Role Management role. Compliance Administrator and Security Administrator are Microsoft Entra roles, managed in Microsoft Entra ID.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roles can be assigned in the Roles and scopes area of the Purview portal. Learn says the Compliance Administrator and Security Administrator roles under Microsoft Entra ID are managed by selecting Manage members, which redirects to Microsoft Entra ID, so the row above governs the Organization Management role group and the other Purview role groups, not Entra role membership. Viewing role groups needs Global administrator or the Role Management role, which Learn says is assigned only to the Organization Management role group.

Learn documents no separate Purview setting that turns Diagnostics on or off for a role; access follows role membership.

## Open questions

- Which Diagnostics does the roadmap item cover: the Solutions page diagnostics, the Help pane diagnostics, or both? Watch the roadmap item and the self-help diagnostics page on Microsoft Learn.
- Does Organization Management, as the roadmap names it, correspond to the Organization Configuration role Learn lists for the DLP diagnostics, or to the Organization Management role group?
- Will the Help pane diagnostics that list Global admin as the minimum role be updated to match the roadmap's wider role list?
- Does Diagnostics need a licence beyond the roles named? Watch the Purview licensing pages.

<!-- rationale
risk: Low. The change widens who can run self-help diagnostics to three named roles; Learn says the diagnostics do not change the tenant without consent, and no new data source or autonomous action is described.
cost: Low. The only cost the sources show is admin time to review role holders; no licence or meter for Diagnostics is published, and the roadmap record names none.
impact: Low. Only administrators holding the Compliance Administrator, Security Administrator or Organization Management roles notice the change; end users see nothing.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and licensing.notes / licensing: The licensing model is unknown, while the notes acknowledge a general licence requirement for Purview portal role holders. | Found: Any user benefiting from the service requires a license. ... Users with a Purview role assigned for use in the Microsoft Purview portal. | Fix: Set licensing.model to "per-user". Keep the general Purview portal user-licence requirement in the notes and the qualification that a Diagnostics-specific entitlement is not yet published; do not name an unverified SKU. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
- [supported, minor] What's changing; Scope; Governance guidance: Before rollout / role: Information Protection diagnostics require either Compliance Administrator or Security Administrator. | Found: To run the Information Protection diagnostics, you need to have either of the following roles: ... Compliance Administrator ... Security Administrator | Fix: Add: "A Microsoft Learn search excerpt for the alternate self-help diagnostics page still says Solutions-page diagnostics require a Microsoft 365 global administrator, although the fetched page now lists the narrower roles." Cite https://learn.microsoft.com/troubleshoot/microsoft-365/diagnostics/purview-compliance-diagnostics. The excerpt read in this run says: "To run these diagnostics, you must be a Microsoft 365 global administrator." | Source: https://learn.microsoft.com/troubleshoot/microsoft-365/purview/diagnostics/purview-compliance-diagnostics
- [supported, minor] Risk assessment: Security & identity; Governance controls / role: The cited Purview permissions page says Role Management is assigned only to Organization Management. | Found: Role Management role (assigned only to the Organization Management role group) | Fix: Add: "Microsoft's roles-and-role-groups reference also assigns Role Management to Purview Administrators by default, so the two permissions pages disagree." Cite https://learn.microsoft.com/microsoft-365/security/office-365-security/scc-permissions, whose Role Management row lists "Organization Management" and "Purview Administrators". | Source: https://learn.microsoft.com/purview/purview-permissions
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Role-group membership is edited in Microsoft Purview portal > Settings > Roles and scopes > Role groups > role group > Edit > Edit members of the role group > Choose users. | Found: Select Role groups. ... On Role groups for Microsoft Purview solutions, select a Microsoft Purview role group you want to add users to. Select Edit on the control bar. ... On Edit members of the role group, select Choose users or Choose groups. | Fix: Set controls[0].ui.path and the rendered table path to "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users". The omitted text is a page heading, not a required navigation choice. | Source: https://learn.microsoft.com/purview/purview-permissions
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks for an Entra role-holder review, but the controls table covers Purview role groups and explicitly excludes Entra membership. | Found: Ask a Global Administrator to review Compliance Administrator and Security Administrator holders ... the row above governs the Organization Management role group and the other Purview role groups, not Entra role membership. | Fix: Remove the first Before rollout bullet beginning "Ask a Global Administrator to review Compliance Administrator and Security Administrator holders" because this checklist control has no corresponding table row. Do not add a control row as part of this correction.
-->
