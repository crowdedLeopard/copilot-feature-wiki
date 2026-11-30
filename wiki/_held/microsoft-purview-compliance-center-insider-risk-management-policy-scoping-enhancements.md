---
title: "Microsoft Purview Insider Risk Management: include or exclude users, groups and adaptive scopes in policies"
slug: "microsoft-purview-compliance-center-insider-risk-management-policy-scoping-enhancements"
roadmapId: 484081
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management policies can now include or exclude specific users, groups and adaptive scopes, and accept non-mail-enabled security groups. The options apply when an admin sets them in a policy; review who each policy covers."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: "April CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Insider Risk Management is listed as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite and the Microsoft 365 E5/A5/F5/G5 Insider Risk Management add-on in the Microsoft Purview service description. No separate licence or meter for policy scoping is published."
audiences: ["security","compliance","m365-admin"]
tags: ["insider-risk-management","purview","adaptive-scopes","administrative-units","role-groups","policy","gcc","gcc-high","dod"]
sources:
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Create and manage Insider Risk Management policies"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policies"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Adaptive scopes"
    url: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-insider-risk-management"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 484081"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=484081"
    kind: "roadmap"
  - title: "Which users an adaptive scope contains (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-compliance-portal-insider-risk-management-adaptive-scopes","insider-risk-management","microsoft-purview-compliance-portal-insider-risk-management-administrative-units-support","role-groups","microsoft-purview-compliance-portal-enhancements-to-global-exclusions-in-irm-settings"]
controls:
  - governs: "Which users, groups and adaptive scopes an Insider Risk Management policy includes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Policy template > category > template > Users and groups > Include specific users and groups"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Add or edit adaptive scopes appears under this option. Admin units, where they exist, add an Admin units page first. Requires a role group with Configure policies and settings."
  - governs: "Which users and groups an Insider Risk Management policy excludes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Policy template > category > template > Exclude users and groups (optional) (preview) > Add groups to exclude"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Marked preview on the Learn page. Add users to exclude sits on the same page. In admin-unit-scoped policies, only users or groups within the admin unit scope can be excluded."
  - governs: "Which users an adaptive scope contains"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Adaptive scopes > + Create scope"
      docs: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    api:
      kind: "powershell"
      call: "New-AdaptiveScope -Name <String> -LocationType User -RawQuery <String>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope"
    note: "Security & Compliance PowerShell. Needs a role group with the Scope Manager role. Membership can take up to five days to populate."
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
    note: "The Insider Risk Management Admins role group also has Configure policies and settings."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-06T23:15:31"
changes:
  - date: "2026-11-30"
    note: "New briefing: include and exclude scoping, adaptive scopes and non-mail-enabled security groups in Insider Risk Management policies."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: pay-as-you-go cost now cites the documented processing-unit billing rule; removed unsupported 'no new data' and 'no automated action' statements and the policy-health checklist step; narrowed the impact rationale."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 58
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "0f9f979ed534ab11871d272929d0799c"
---

## What's changing

Insider Risk Management (the Microsoft Purview solution that scores user activity for signs of data theft, leaks and security violations) lets administrators choose more precisely who each policy covers. The roadmap item states that administrators can include or exclude specific users, groups and adaptive scopes (query-based groups of users built from Microsoft Entra attributes) within policies, and that non-mail-enabled security groups are now supported.

The [Get started with Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-configure) page documents this in the policy workflow. On the **Users and groups** page an administrator picks **Include all users and groups** or **Include specific users and groups**; under the second, **Add or edit adaptive scopes** applies an adaptive scope, which must exist before the policy is created or edited. A separate **Exclude users and groups (optional) (preview)** page removes users or groups from the policy's scope. The page lists Microsoft 365 groups, distribution groups and security groups (mail-enabled and non-mail-enabled) as selectable, except that non-mail-enabled security groups cannot be selected when the policy is scoped by administrative units. Guest accounts aren't supported.

The roadmap record shows the item as Launched, with a preview date of April CY2025 and a general availability target of June CY2025; its description adds that, after further review, Microsoft continues rolling it out. The Learn page still labels the exclusion page as preview at the time of writing (November 2026), so the two sources differ on that part.

## Why it matters

Scope decides whose activity Insider Risk Management scores. Being able to target a policy at a non-mail-enabled security group or an attribute-based adaptive scope means policies can follow the groups the organisation already uses for access control, rather than mail-enabled copies of them. Exclusions cut noise, but every excluded user is a person whose risky activity that policy will not score, so exclusions need an owner and a reason.

The scoping options are choices in the policy workflow and take effect when an administrator selects them; exclusion is documented as an optional page. Two documented side effects matter when redesigning scope: real-time analytics (preview) for indicator thresholds needs a policy scoped to **Include all users and groups**, and adaptive scope membership can take up to five days to populate.

## Risk assessment

**Data exposure**
- The change alters which users a policy covers.

**Security & identity**
- Excluding users or groups removes them from that policy's scoring. An exclusion of a broad group (for example, all executives) creates a blind spot that only another policy would cover; review exclusions with the Insider Risk Management role group owners.
- Removing a user from an included security group takes time to process; the configure page says activities can continue to receive risk scores and contribute to alerts until the service processes the change, and existing alerts remain.
- Adaptive scopes follow Microsoft Entra attributes, so whoever can change those attributes can move users in or out of an adaptive-scoped policy.

**Autonomy & actions**
- Scope is set by an administrator in the policy workflow; the controls table below gives where.

**Change & support**
- A newly created adaptive scope can take up to five days to populate, so a policy pointed at it may show fewer users than expected at first.
- Policies scoped by administrative units cannot select non-mail-enabled security groups, and exclusions there are limited to users or groups inside the admin unit scope.

## Cost and licensing

The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-insider-risk-management) lists Insider Risk Management as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Insider Risk Management, and says policies must be assigned to users. The [Get started](https://learn.microsoft.com/purview/insider-risk-management-configure) page tells administrators to verify a supported subscription and assign the appropriate licences to users.

No meter or separate price for policy scoping is published. The same page notes that some Insider Risk Management indicators are only available with the pay-as-you-go billing model. For pay-as-you-go indicators, charges depend on processed activity: according to [Learn about Microsoft Purview billing models](https://learn.microsoft.com/purview/purview-billing-models), a data security processing unit represents the compute required to process 10,000 user activities for the non-Microsoft 365 indicators selected in data theft and data leak policies, and billing is based on the number of processing units utilized. More processed activity can mean more charges. The indirect cost is admin time, plus checking that users brought into scope through new groups or adaptive scopes hold an eligible licence.

## Scope

- **Who configures it:** members of the *Insider Risk Management* or *Insider Risk Management Admins* role groups (action "Configure policies and settings"), or the Global Administrator, Compliance Administrator and Organization Management roles the permissions page lists.
- **Who can be in scope:** users and Microsoft 365, distribution and security groups; guest accounts aren't supported.
- **Adaptive scopes:** created separately under **Settings > Roles and scopes > Adaptive scopes** by a role group holding the *Scope Manager* role, which the adaptive scopes page lists for Compliance Administrator, Compliance Data Administrator, Organization Management, Records Management, Communication Compliance and Communication Compliance Admins.
- **Clouds:** Worldwide, GCC, GCC High and DoD, per the roadmap record. **Platform:** Web.
- **Administrative units:** limit the users, groups and adaptive scopes a scoped administrator can pick.

## Governance guidance

### Before rollout
- List each Insider Risk Management policy and record whether it uses **Include all users and groups** or specific users and groups, so scope changes can be compared later.
- Agree with the security team which groups, if any, may be excluded from each policy, and who approves an exclusion.
- Create any adaptive scopes needed under **Settings > Roles and scopes > Adaptive scopes** at least five days before adding them to a policy, and check their members in **Scope details**.
- Confirm that users brought into scope by new groups or adaptive scopes hold an eligible Insider Risk Management licence.

### At rollout
- Edit policies through **Policies > policy > Edit policy** and set the **Users and groups** and **Exclude users and groups (optional) (preview)** pages.
- Keep **Include all users and groups** on policies where you rely on real-time analytics (preview) for indicator thresholds.
- Avoid non-mail-enabled security groups in policies scoped by administrative units, where the workflow does not allow them.

### After rollout
- Review exclusions each quarter with the *Insider Risk Management* role group owners and remove any without a current reason.
- Expect a delay after removing users from an included security group before scoring stops.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users, groups and adaptive scopes an Insider Risk Management policy includes</strong><br><small class="controls__note">Add or edit adaptive scopes appears under this option. Admin units, where they exist, add an Admin units page first. Requires a role group with Configure policies and settings.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › category › template › Users and groups › Include specific users and groups <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups an Insider Risk Management policy excludes</strong><br><small class="controls__note">Marked preview on the Learn page. Add users to exclude sits on the same page. In admin-unit-scoped policies, only users or groups within the admin unit scope can be excluded.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › category › template › Exclude users and groups (optional) (preview) › Add groups to exclude <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users an adaptive scope contains</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Needs a role group with the Scope Manager role. Membership can take up to five days to populate.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › + Create scope <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AdaptiveScope -Name &lt;String&gt; -LocationType User -RawQuery &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">The Insider Risk Management Admins role group also has Configure policies and settings.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Policy scope is set in the policy workflow. To change an existing policy, the [Create and manage policies](https://learn.microsoft.com/purview/insider-risk-management-policies) page goes **Policies > policy > Edit policy**, then the same pages as a new policy; the policy template and name can't be edited. Where admin units exist, an **Admin units** page appears before **Users and groups**, and admin units then limit the users, groups and adaptive scopes available. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph API for setting an Insider Risk Management policy's users, groups or exclusions at the time of writing (November 2026). Adaptive scopes are created outside the policy, by a role group with the Scope Manager role; the adaptive scopes page lists the built-in role groups that hold it, and the Insider Risk Management role groups are not among them, so policy owners may need a compliance administrator to build scopes.

## Open questions

- When will Microsoft remove the preview label from the **Exclude users and groups** page, given the roadmap item is marked Launched? Watch the Get started with Insider Risk Management page.
- Will Microsoft publish a PowerShell or Graph method for setting policy scope and exclusions, so scope can be audited and changed by script?
- When will non-mail-enabled security groups be selectable in policies scoped by administrative units?

<!-- rationale
risk: Low. The new scoping options apply only when an administrator chooses them in the policy workflow; the main exposure is an exclusion that leaves users' activity unscored.
cost: Low. Insider Risk Management is included in Microsoft 365 E5/A5/G5 and the Purview suites listed in the service description; the cost here is admin time to redesign policy scope and keep licences aligned with who is monitored.
impact: Low. The new options are configured in the administrator policy workflow.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The exclusion route goes directly from the selected policy template to Exclude users and groups (optional) (preview) > Add groups to exclude. | Found: 8. On the Users and groups page, select one of the following options: ... Include all users and groups. ... Include specific users and groups. ... 9. Use the Exclude users and groups (optional) (preview) page if you want to exclude certain users or groups from the policy scope. | Fix: Replace controls[1].ui.path and its rendered table path with 'Insider Risk Management > Policies > Create policy > Policy template > category > template > Name and description > Users and groups > Include all users and groups > Exclude users and groups (optional) (preview) > Add groups to exclude'. Add to the note: 'This route excludes groups from an all-users policy; Include specific users and groups is the alternative inclusion choice. Where admin units exist, the Admin units page appears before Users and groups.' Source: https://learn.microsoft.com/purview/insider-risk-management-configure. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The inclusion control is reached through Insider Risk Management > Policies > Create policy > Policy template > category > template > Users and groups > Include specific users and groups. | Found: On the Name and description page, complete the following fields: ... On the Users and groups page, select one of the following options: ... Include specific users and groups. Select this option to define which users or groups are included in the policy. | Fix: Add the intervening wizard heading in front matter and the rendered table: 'Insider Risk Management > Policies > Create policy > Policy template > category > template > Name and description > Users and groups > Include specific users and groups'. Retain the note about the conditional Admin units page. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
- [supported, minor] controls[2].ui; Scope; Governance guidance / admin-path: Adaptive user scopes are configured through Microsoft Purview portal > Settings > Roles and scopes > Adaptive scopes > + Create scope. | Found: Sign in to the Microsoft Purview portal > Settings > Roles and scopes > Adaptive scopes. ... On the Adaptive scopes page, select + Create scope. ... Select the type of scope, and then select the attributes or properties you want to use to build the dynamic membership. | Fix: The route correctly enters the wizard but stops before choosing a user scope and its membership attributes. Extend controls[2].ui.path and the rendered route to 'Settings > Roles and scopes > Adaptive scopes > + Create scope > Users > Add attribute'. Add to the note: 'First assign an administrative unit in the wizard; if your account has assigned administrative units, you must select one. Otherwise, keep Full directory when not restricting membership. Select Users, choose the attributes and enter their values.' Source: https://learn.microsoft.com/purview/purview-adaptive-scopes. | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
- [supported, minor] Governance guidance: Before rollout / admin-path: Adaptive scope members can be checked in Scope details after navigating to Settings > Roles and scopes > Adaptive scopes. | Found: Select Settings > Roles and scopes > Adaptive scopes. ... Select an existing adaptive scope from the list. ... From the Details flyout pane, select Scope details. ... A list of scope members is shown. | Fix: Replace 'check their members in Scope details' with 'check their members at Settings > Roles and scopes > Adaptive scopes > scope > Details > Scope details'. Source: https://learn.microsoft.com/purview/purview-adaptive-scopes. | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
-->
