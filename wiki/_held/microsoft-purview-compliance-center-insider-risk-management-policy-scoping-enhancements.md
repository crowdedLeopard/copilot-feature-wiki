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
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 54
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "f3d18212f7a9b99d3672bc117471f46d"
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
- No new data is read: the change alters which users a policy scores, not which signals it collects.

**Security & identity**
- Excluding users or groups removes them from that policy's scoring. An exclusion of a broad group (for example, all executives) creates a blind spot that only another policy would cover; review exclusions with the Insider Risk Management role group owners.
- Removing a user from an included security group takes time to process; the configure page says activities can continue to receive risk scores and contribute to alerts until the service processes the change, and existing alerts remain.
- Adaptive scopes follow Microsoft Entra attributes, so whoever can change those attributes can move users in or out of an adaptive-scoped policy.

**Autonomy & actions**
- No change: scoping does not add any automated action.

**Change & support**
- A newly created adaptive scope can take up to five days to populate, so a policy pointed at it may show fewer users than expected at first.
- Policies scoped by administrative units cannot select non-mail-enabled security groups, and exclusions there are limited to users or groups inside the admin unit scope.

## Cost and licensing

The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-insider-risk-management) lists Insider Risk Management as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Insider Risk Management, and says policies must be assigned to users. The [Get started](https://learn.microsoft.com/purview/insider-risk-management-configure) page tells administrators to verify a supported subscription and assign the appropriate licences to users.

No meter or separate price for policy scoping is published. The same page notes that some Insider Risk Management indicators are only available with the pay-as-you-go billing model; whether widening a policy's scope raises pay-as-you-go usage for those indicators is not stated. The indirect cost is admin time, plus checking that users brought into scope through new groups or adaptive scopes hold an eligible licence.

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
- Check each policy's health on the policy dashboard for "No users or groups are included in this policy".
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
- Does widening a policy's scope through groups or adaptive scopes increase pay-as-you-go usage for indicators billed that way? Watch the Insider Risk Management pay-as-you-go report and Purview billing pages.
- Will Microsoft publish a PowerShell or Graph method for setting policy scope and exclusions, so scope can be audited and changed by script?
- When will non-mail-enabled security groups be selectable in policies scoped by administrative units?

<!-- rationale
risk: Low. The new scoping options apply only when an administrator chooses them in the policy workflow; the main exposure is an exclusion that leaves users' activity unscored.
cost: Low. Insider Risk Management is included in Microsoft 365 E5/A5/G5 and the Purview suites listed in the service description; the cost here is admin time to redesign policy scope and keep licences aligned with who is monitored.
impact: Low. Only Insider Risk Management administrators see the change, in the policy workflow; monitored users see nothing new.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is read by this change. | Found: Searched: 'Insider Risk Management policy scoping enhancements no new data automated actions monitored users'; read configure and policies. They describe scope and indicators, not an assurance of unchanged data collection. | Fix: Replace the bullet with 'The change alters which users a policy covers.' Remove the assurance that no new data is read.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Scoping adds no automated action. | Found: Searched: 'Insider Risk Management policy scoping enhancements no new data automated actions monitored users'; read configure and policies. No passage states that the enhancement adds no automated action. | Fix: Remove 'No change: scoping does not add any automated action.'
- [contradicted, blocker] Cost and licensing; Open questions / absence: Microsoft has not stated whether widening policy scope raises pay-as-you-go usage for billed indicators. | Found: For Insider Risk Management, a processing unit represents the compute required to process 10,000 such user activities. Billing is based on the number of processing units utilized. | Fix: Replace the absence sentence with 'For pay-as-you-go indicators, charges depend on processed activity: a data security processing unit represents 10,000 user activities for the documented non-Microsoft 365 indicators in data theft and data leak policies. More processed activity can mean more charges.' Cite https://learn.microsoft.com/purview/purview-billing-models. Remove the corresponding Open questions bullet. | Source: https://learn.microsoft.com/purview/purview-billing-models
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Only Insider Risk Management administrators see the change and monitored users see nothing new. | Found: Searched: 'Insider Risk Management policy scoping enhancements no new data automated actions monitored users'; read configure and policies. Neither states that monitored users see nothing new or that only administrators see effects. | Fix: Replace the impact rationale with 'Low. The new options are configured in the administrator policy workflow.'
- [supported, minor] controls[2].ui / admin-path: Adaptive user scope creation is reached through Microsoft Purview portal > Settings > Roles and scopes > Adaptive scopes > + Create scope. | Found: Sign in to the Microsoft Purview portal > Settings > Roles and scopes > Adaptive scopes. ... select + Create scope. ... Select the type of scope, and then select the attributes or properties you want to use to build the dynamic membership. | Fix: For an unrestricted user scope, extend the path to 'Settings > Roles and scopes > Adaptive scopes > + Create scope > Full directory > Users'. Add to the note: 'Select the attributes and values defining membership in the creation workflow. Administrators assigned administrative units must select one of those units instead of Full directory.' | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist tells readers to check policy health, but the controls table has no policy-health row. | Found: Check each policy's health on the policy dashboard for "No users or groups are included in this policy". The table contains policy inclusion, policy exclusion, adaptive scope membership and role group membership only. | Fix: Remove the policy-health checklist bullet; it names a monitoring control with no row in the controls table.
-->
