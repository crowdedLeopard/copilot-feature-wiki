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
      path: "Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Users and groups > Include specific users and groups > Add or edit adaptive scopes"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Name and description, and Admin units where they exist, come before Users and groups. Insider Risk Management or Insider Risk Management Admins role group."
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
    note: "Needs a role group with the Scope Manager role. The query is built in the scope wizard; a scope can be reused by other compliance policies."
  - governs: "Review of an adaptive scope's current and removed members"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Adaptive scopes > scope > Scope details"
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
      path: "Insider Risk Management > Insider risk audit log"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-audit-log"
    api: null
    note: "Kept for 180 days; separate from the Microsoft 365 audit log. Insider Risk Management or Insider Risk Management Auditors role group to view and export."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-11-29"
    note: "New briefing: adaptive scopes as a way to choose which users an Insider Risk Management policy covers, with the scope, membership, role and audit controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 56
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "3f51d47a97219d3f0f0e0b8aa7593445"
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
- No new data is read: the scope decides which users' activity an existing policy scores. A wrong query can bring people outside an agreed population into monitoring; check the scope's membership under **Scope details** before attaching it.

**Security & identity**
- Membership follows Entra ID attributes such as **Department** and **Country or region**, so whoever can edit those attributes indirectly changes who a policy covers. That editing right is governed in Microsoft Entra, not in Purview.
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
- Keep **Include all users and groups** on any policy where you rely on real-time analytics (preview) for threshold tuning.

### After rollout
- Review each scope's **Removed** members after reorganisations or HR data changes, to see who has left a policy's population.
- Review policy creation and edits in the **Insider risk audit log**, which keeps entries for 180 days.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users an Insider Risk Management policy covers through adaptive scopes</strong><br><small class="controls__note">Name and description, and Admin units where they exist, come before Users and groups. Insider Risk Management or Insider Risk Management Admins role group.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › policy category › template › Users and groups › Include specific users and groups › Add or edit adaptive scopes <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users an adaptive scope contains (its attribute query)</strong><br><small>Tenant</small><br><small class="controls__note">Needs a role group with the Scope Manager role. The query is built in the scope wizard; a scope can be reused by other compliance policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › + Create scope <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AdaptiveScope -Name &quot;&lt;scope name&gt;&quot; -LocationType User -RawQuery &quot;&lt;OPATH filter&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Review of an adaptive scope's current and removed members</strong><br><small>Tenant</small><br><small class="controls__note">Member details can take up to five days to reflect added or removed members. Use -State Removed for former members.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › scope › Scope details <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AdaptiveScopeMembers -Identity &quot;&lt;scope name&gt;&quot; -State Added</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">The Insider Risk Management Admins role group can also configure policies and settings. Permissions can take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of who created or edited Insider Risk Management policies</strong><br><small>Tenant</small><br><small class="controls__note">Kept for 180 days; separate from the Microsoft 365 audit log. Insider Risk Management or Insider Risk Management Auditors role group to view and export.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Insider risk audit log <a href="https://learn.microsoft.com/purview/insider-risk-management-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no PowerShell cmdlet or API for creating or editing IRM policies at the time of writing (November 2026), so selecting a scope in a policy is done in the portal. The scopes themselves can be scripted: the relative date filters page names `New-AdaptiveScope` and `Set-AdaptiveScope` in Security & Compliance PowerShell.
- The `New-AdaptiveScope` reference describes adaptive scopes as used in retention policies and retention label policies; the `Get-AdaptiveScopeMembers` reference adds Insider Risk Management policies. The adaptive scopes page calls a scope a reusable configuration element for other compliance policies, so check which policies already use a scope before changing its query.
- Admin units limit both the scopes a restricted administrator can create and the scopes offered in an IRM policy.
- The Insider risk audit log is separate from the Microsoft 365 audit log; the *Insider Risk Management* and *Insider Risk Management Auditors* role groups can view and export it.

## Open questions

- Which adaptive scope types does an IRM policy accept: **Users** only, or **Microsoft 365 Groups** as well? Watch [Get started with Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-configure).
- When a user stops matching an adaptive scope, does IRM stop scoring them at once, or at the end of their activation window as it does for users removed from an included security group?
- Is IRM, and so this option, available in GCC, GCC High and DoD, given that the roadmap lists them and the Adaptive Protection page says it isn't available for US Government cloud programs?
- Does widening a policy through an adaptive scope change pay-as-you-go usage where pay-as-you-go indicators are turned on? Check the **Usage center** after attaching a scope.

<!-- rationale
risk: Low. The option applies only when an administrator selects an adaptive scope in a policy; the exposure is a badly written attribute query silently widening or narrowing who is monitored.
cost: Low. It is an option inside Insider Risk Management, which the Purview service description lists as included in Microsoft 365 E5/A5/G5 and related plans; the cost shown is admin time to write and check queries.
impact: Low. Compliance and insider risk administrators notice it; monitored users see no change in their own tools.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is read when adaptive scopes are used. | Found: Searched: 'Insider Risk Management adaptive scopes data read'. Read IRM configure, adaptive scopes and privacy pages and returned excerpts. They describe directory queries and policy targeting but do not state that no new data is read. | Fix: Remove 'No new data is read:' and retain 'The scope decides which users' activity an existing policy scores.'
- [contradicted, blocker] Open questions: when a user stops matching / behaviour: IRM continues scoring users removed from an included security group until the end of their activation window. | Found: Once the service determines that the user is no longer included in the policy, scoring and alerting stop for that policy. Activity monitoring continues for the remainder of the user's existing activation window. | Fix: Replace the question with 'When a user stops matching an adaptive scope, when does IRM stop scoring and alerting for them? For removal from an included security group, Microsoft says scoring and alerting stop once the service processes the removal, while activity monitoring continues for the remainder of the existing activation window.' Cite https://learn.microsoft.com/purview/insider-risk-management-configure. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Purview route is Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Users and groups > Include specific users and groups > Add or edit adaptive scopes. | Found: On the Policy template page, choose a policy category and then select the template for the new policy. ... On the Users and groups page ... Select Add or edit adaptive scopes to apply an adaptive scope to the policy. | Fix: Include the intervening wizard pages already mentioned in the note: 'Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Name and description > Admin units (where present) > Users and groups > Include specific users and groups > Add or edit adaptive scopes'. The omitted pages are pass-through/name-entry or target-selection steps, not wrong navigation. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
- [supported, minor] Risk assessment: Security & identity / applicability: The right to edit directory attributes is managed outside Purview through the directory, so editors can indirectly affect scope membership. | Found: Sign in to the Microsoft Entra admin center ... as at least a User Administrator. ... Job information: Add any job-related information, such as the user's job title, department, or manager. | Fix: Cite https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info for the directory attribute-management statement. Narrow its wording to 'Manage attribute-editing permissions at the directory source of authority, not in Purview'; the same page requires Windows Server Active Directory for synchronized identity, contact and job information. | Source: https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info
- [supported, minor] controls[1].ui; Governance guidance: At rollout; Governance controls table / admin-path: The Purview route for creating the scope is Settings > Roles and scopes > Adaptive scopes > + Create scope. | Found: Sign in to the Microsoft Purview portal > Settings > Roles and scopes > Adaptive scopes. On the Adaptive scopes page, select + Create scope. | Fix: Keep the documented route and extend its note with the remaining documented wizard choices: 'Assign an administrative unit or keep Full directory, select Users as the scope type, then select attributes and enter their values to build the query.' The current route reaches the correct wizard but stops before the attribute-query control. | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
- [supported, minor] controls[2].ui; Risk assessment: Data exposure; Governance controls table / admin-path: Scope membership is reached through Settings > Roles and scopes > Adaptive scopes > scope > Scope details. | Found: Select Settings > Roles and scopes > Adaptive scopes. Select an existing adaptive scope from the list. From the Details flyout pane, select Scope details. | Fix: Use 'Settings > Roles and scopes > Adaptive scopes > scope > Details > Scope details'. Details is an omitted flyout heading, not a missing navigation choice. | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
- [supported, minor] controls[4].ui; Governance controls table / admin-path: The audit log is reached in the Purview portal through Insider Risk Management > Insider risk audit log. | Found: go to the Insider risk audit log link in the top-right area of any Insider Risk Management tab. | Fix: Use 'Insider Risk Management > tab > Insider risk audit log' and note that the link is at the top right of any IRM tab. Selecting a tab is an omitted item-selection step, not a wrong route. | Source: https://learn.microsoft.com/purview/insider-risk-management-audit-log
- [unsupported, minor] rationale: impact / behaviour: Monitored users see no change in their own tools. | Found: Searched: 'Insider Risk Management monitored users experience tools notifications adaptive scopes'. Read configure and privacy pages and returned Adaptive Protection excerpts; none states that adaptive-scope monitoring leaves monitored users' tools unchanged. | Fix: Remove '; monitored users see no change in their own tools' from the impact rationale. Retain the low impact rating as the wiki's judgement about who notices the administrative option.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist instructs administrators to keep Include all users and groups, but the controls table omits that choice. | Found: Checklist: 'Keep Include all users and groups on any policy where you rely on real-time analytics (preview) for threshold tuning.' The table has only the adaptive-scope targeting route, not this all-users choice. | Fix: The 'Keep Include all users and groups' checklist step has no corresponding controls-table row. Remove that checklist bullet; retain the already documented limitation in Risk assessment rather than adding a new row.
-->
