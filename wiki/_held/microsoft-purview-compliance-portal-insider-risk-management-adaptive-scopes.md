---
title: "Microsoft Purview Insider Risk Management: target policies with adaptive scopes"
slug: "microsoft-purview-compliance-portal-insider-risk-management-adaptive-scopes"
roadmapId: 409965
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management policies can use Purview adaptive scopes, attribute queries on Microsoft Entra ID, to choose which users a policy covers. Nothing changes until an administrator selects a scope in a policy."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "April CY2025"
previewDate: "August CY2024"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Insider Risk Management as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. It has no separate line for adaptive scopes."
audiences: ["compliance","security","m365-admin"]
tags: ["insider-risk-management","adaptive-scopes","purview","entra-id","administrative-units","role-groups","privacy","gcc","gcc-high","dod"]
sources:
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Adaptive scopes"
    url: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    kind: "learn"
  - title: "Use relative date filters in adaptive scopes"
    url: "https://learn.microsoft.com/purview/purview-adaptive-scopes-relative-date-filters"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Review activities with the Insider Risk Management audit log"
    url: "https://learn.microsoft.com/purview/insider-risk-management-audit-log"
    kind: "learn"
  - title: "Microsoft Purview Insider Risk Management and Communication Compliance privacy guide"
    url: "https://learn.microsoft.com/purview/insider-risk-solution-privacy"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Help dynamically mitigate risks with Adaptive Protection"
    url: "https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection"
    kind: "learn"
  - title: "Add or update a user's profile information and settings in the Microsoft Entra admin center"
    url: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 409965"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=409965"
    kind: "roadmap"
  - title: "Which users an adaptive scope contains (its attribute query) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope"
    kind: "learn"
  - title: "Review of an adaptive scope's current and removed members (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","role-groups","administrative-units","microsoft-purview-communication-compliance-support-for-adaptive-policy-scopes","microsoft-purview-adaptive-scope-evaluation-control-with-recipient-and-site-owner-lifecycl"]
controls:
  - governs: "Which users an Insider Risk Management policy covers through adaptive scopes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Name and description > Admin units (where present) > Users and groups > Include specific users and groups > Add or edit adaptive scopes"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Insider Risk Management or Insider Risk Management Admins role group."
  - governs: "Which users an adaptive scope contains (its attribute query)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Adaptive scopes > + Create scope"
      docs: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    api:
      kind: "powershell"
      call: "New-AdaptiveScope -Name \"<scope name>\" -LocationType User -RawQuery \"<OPATH filter>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope"
    note: "Needs the Scope Manager role. Assign an administrative unit or keep Full directory, select Users as the scope type, then select attributes and enter their values to build the query. Reusable by other compliance policies."
  - governs: "Review of an adaptive scope's current and removed members"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Adaptive scopes > scope > Details > Scope details"
      docs: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    api:
      kind: "powershell"
      call: "Get-AdaptiveScopeMembers -Identity \"<scope name>\" -State Added"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers"
    note: "Member details can take up to five days to reflect added or removed members. Use -State Removed for former members."
  - governs: "Who can configure Insider Risk Management policies and settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The Insider Risk Management Admins role group can also configure policies and settings. Permissions can take up to 30 minutes to apply."
  - governs: "Record of who created or edited Insider Risk Management policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > tab > Insider risk audit log"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-audit-log"
    api: null
    note: "Link at the top right of any IRM tab. Kept for 180 days; separate from the Microsoft 365 audit log. Insider Risk Management or Insider Risk Management Auditors role group to view and export."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-11-29"
    note: "New briefing: adaptive scopes as a way to choose which users an Insider Risk Management policy covers, with the scope, membership, role and audit controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected the open question on when scoring stops for removed users, removed an unsupported 'no new data is read' claim, completed three admin paths and narrowed the attribute-editing point to the directory source of authority."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "725d3a4e9f752567d5ccf5ed0be44fc6"
---

## What's changing

Insider Risk Management (IRM) policies in the Microsoft Purview portal can be targeted with adaptive scopes: saved queries on user attributes from Microsoft Entra ID that decide which users a policy covers, in place of hand-maintained groups. The roadmap item describes this as using existing adaptive scopes, created once in Microsoft Purview, inside IRM policies.

In the policy workflow, the **Adaptive scope** option appears when an administrator picks **Include specific users and groups** on the **Users and groups** page, and **Add or edit adaptive scopes** applies one to the policy. The scope has to exist before the policy is created or edited. Where the policy is scoped by admin units, the adaptive scopes on offer are limited by those admin units ([Get started with Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-configure)). A scope's query runs daily, and it can take up to five days for a new query to fully populate ([Adaptive scopes](https://learn.microsoft.com/purview/purview-adaptive-scopes)).

The roadmap record shows the item as Launched, with preview in August CY2024 and general availability targeted for April CY2025, for Worldwide, GCC, GCC High and DoD on the web.

## Why it matters

Policy scope decides whose activity IRM scores, so this changes who is monitored, not what is detected. A query on attributes such as department or country keeps a policy aligned with directory changes without anyone editing group membership, but it also means the quality of Entra ID attributes now decides who is in an insider risk policy. The adaptive scopes page warns that typed values are not validated, so a misspelt department gives a scope that matches nobody, or the wrong people, without an error.

If nobody acts, nothing is applied: an adaptive scope reaches an IRM policy only when an administrator selects it in the policy workflow. Organisations that run separate IRM policies per business unit, or whose privacy or works council agreements name who may be monitored, have most to gain and most to check.

## Risk assessment

**Data exposure**
- The scope decides which users' activity an existing policy scores. A wrong query can bring people outside an agreed population into monitoring; check the scope's membership under **Scope details** before attaching it.

**Security & identity**
- Membership follows Entra ID attributes such as **Department** and **Country or region**, so whoever can edit those attributes indirectly changes who a policy covers. Manage attribute-editing permissions at the directory source of authority, not in Purview ([Add or update a user's profile information and settings in the Microsoft Entra admin center](https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info)).
- Creating a scope needs the **Scope Manager** role. The built-in role groups the adaptive scopes page lists as holding it do not include the IRM role groups, so IRM policy owners may depend on another team to create scopes.

**Autonomy & actions**
- Membership changes without anyone editing the policy: the query runs daily, and **Scope details** marks members as **Added** or **Removed** as they start or stop matching.

**Change & support**
- Real-time analytics (preview) for indicator thresholds needs a policy scoped to **Include all users and groups**, so a policy moved to an adaptive scope loses that tuning aid.
- The adaptive scopes page notes that users without a valid licence for adaptive scopes can match a query but do not have the policy settings applied.

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Insider Risk Management as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. Adaptive scopes in IRM policies are an option inside that solution; the service description's IRM table has no separate line for them.

**Meter.** [Get started with Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-configure) states that the solution uses pay-as-you-go billing or per-user licensing for Microsoft Purview capabilities or both, with usage shown in the **Usage center**. Microsoft publishes no charge specific to adaptive scopes at the time of writing (November 2026).

**Indirect costs.** Admin time to write and validate queries, and to keep the Entra ID attributes they rely on accurate.

## Scope

- **Who is covered:** users the adaptive scope's query matches, within any admin units the policy is scoped to.
- **Who configures it:** the *Insider Risk Management* and *Insider Risk Management Admins* role groups can configure policies and settings. Creating the scope needs a role group with the **Scope Manager** role; the adaptive scopes page lists Compliance Administrator, Compliance Data Administrator, Organization Management, Records Management, Communication Compliance and Communication Compliance Admins.
- **Clouds:** the roadmap record lists Worldwide, GCC, GCC High and DoD. Microsoft's [Adaptive Protection page](https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection) states that Insider Risk Management "isn't available for US Government cloud programs at this time". The two sources disagree.
- **Platform:** web, in the Microsoft Purview portal.
- **Prerequisite:** the adaptive scope must exist before the policy is created or edited.

## Governance guidance

### Before rollout
- Agree with privacy, HR and legal which attributes may define an insider risk population, and record the agreed query.
- Check that the Entra ID attributes the query will use, such as **Department**, are populated and spelt consistently, because the scope does not validate values.
- Confirm that IRM policy owners are in the *Insider Risk Management* or *Insider Risk Management Admins* role group, and agree who in a Scope Manager role group creates the scopes.

### At rollout
- Create the scope under **Settings > Roles and scopes > Adaptive scopes**, then allow up to five days for it to populate before attaching it.
- Compare **Scope details** or `Get-AdaptiveScopeMembers` output with the expected population before selecting the scope on the policy's **Users and groups** page.

### After rollout
- Review each scope's **Removed** members after reorganisations or HR data changes, to see who has left a policy's population.
- Review policy creation and edits in the **Insider risk audit log**, which keeps entries for 180 days.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users an Insider Risk Management policy covers through adaptive scopes</strong><br><small class="controls__note">Insider Risk Management or Insider Risk Management Admins role group.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › policy category › template › Name and description › Admin units (where present) › Users and groups › Include specific users and groups › Add or edit adaptive scopes <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users an adaptive scope contains (its attribute query)</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Scope Manager role. Assign an administrative unit or keep Full directory, select Users as the scope type, then select attributes and enter their values to build the query. Reusable by other compliance policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › + Create scope <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AdaptiveScope -Name &quot;&lt;scope name&gt;&quot; -LocationType User -RawQuery &quot;&lt;OPATH filter&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Review of an adaptive scope's current and removed members</strong><br><small>Tenant</small><br><small class="controls__note">Member details can take up to five days to reflect added or removed members. Use -State Removed for former members.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › scope › Details › Scope details <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AdaptiveScopeMembers -Identity &quot;&lt;scope name&gt;&quot; -State Added</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">The Insider Risk Management Admins role group can also configure policies and settings. Permissions can take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of who created or edited Insider Risk Management policies</strong><br><small>Tenant</small><br><small class="controls__note">Link at the top right of any IRM tab. Kept for 180 days; separate from the Microsoft 365 audit log. Insider Risk Management or Insider Risk Management Auditors role group to view and export.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › tab › Insider risk audit log <a href="https://learn.microsoft.com/purview/insider-risk-management-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no PowerShell cmdlet or API for creating or editing IRM policies at the time of writing (November 2026), so selecting a scope in a policy is done in the portal. The scopes themselves can be scripted: the relative date filters page names `New-AdaptiveScope` and `Set-AdaptiveScope` in Security & Compliance PowerShell.
- The `New-AdaptiveScope` reference describes adaptive scopes as used in retention policies and retention label policies; the `Get-AdaptiveScopeMembers` reference adds Insider Risk Management policies. The adaptive scopes page calls a scope a reusable configuration element for other compliance policies, so check which policies already use a scope before changing its query.
- Admin units limit both the scopes a restricted administrator can create and the scopes offered in an IRM policy.
- The Insider risk audit log is separate from the Microsoft 365 audit log; the *Insider Risk Management* and *Insider Risk Management Auditors* role groups can view and export it.

## Open questions

- Which adaptive scope types does an IRM policy accept: **Users** only, or **Microsoft 365 Groups** as well? Watch [Get started with Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-configure).
- When a user stops matching an adaptive scope, when does IRM stop scoring and alerting for them? For removal from an included security group, Microsoft says scoring and alerting stop once the service processes the removal, while activity monitoring continues for the remainder of the existing activation window ([Get started with Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-configure)).
- Is IRM, and so this option, available in GCC, GCC High and DoD, given that the roadmap lists them and the Adaptive Protection page says it isn't available for US Government cloud programs?
- Does widening a policy through an adaptive scope change pay-as-you-go usage where pay-as-you-go indicators are turned on? Check the **Usage center** after attaching a scope.

<!-- rationale
risk: Low. The option applies only when an administrator selects an adaptive scope in a policy; the exposure is a badly written attribute query silently widening or narrowing who is monitored.
cost: Low. It is an option inside Insider Risk Management, which the Purview service description lists as included in Microsoft 365 E5/A5/G5 and related plans; the cost shown is admin time to write and check queries.
impact: Low. Compliance and insider risk administrators notice it.
-->

<!-- verifier-findings (2026-12-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note; Governance controls table / admin-path: The Insider risk audit log link is at the top right of any IRM tab. | Found: go to the Insider risk audit log link in the left area of any Insider Risk Management tab. | Fix: Replace 'Link at the top right of any IRM tab.' in controls[4].note and the rendered table note with 'Link in the left area of any IRM tab.' Keep the existing navigation path. | Source: https://learn.microsoft.com/purview/insider-risk-management-audit-log
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: At rollout / admin-path: Settings > Roles and scopes > Adaptive scopes > + Create scope is the Purview route for defining a scope's attribute query. | Found: On the Adaptive scopes page, select + Create scope. ... you're first asked to assign an administrative unit. ... Select the type of scope, and then select the attributes or properties you want to use to build the dynamic membership. | Fix: Extend controls[1].ui.path and the matching table route to 'Settings > Roles and scopes > Adaptive scopes > + Create scope > administrative unit or Full directory > Users > attributes'. Append '> + Create scope' to the shorter At rollout route. Keep the note about entering attribute values. | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
-->
