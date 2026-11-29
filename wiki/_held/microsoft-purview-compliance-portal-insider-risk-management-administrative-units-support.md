---
title: "Microsoft Purview Insider Risk Management: scope admins and investigators with administrative units"
slug: "microsoft-purview-compliance-portal-insider-risk-management-administrative-units-support"
roadmapId: 422503
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management role group members can be limited to the users in Microsoft Entra administrative units, for policies, alerts, cases and activity. Nothing is restricted until an administrator assigns units."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Purview administrative units page requires Microsoft Entra ID P1 or P2 plus one of: Microsoft 365 E5/A5/G5; E5/A5/G5/F5 Compliance or F5 Security & Compliance; E5/A5/G5/F5 Information Protection & Governance; or E5/A5/F5 Insider Risk Management."
audiences: ["security","compliance","m365-admin"]
tags: ["insider-risk-management","administrative-units","role-groups","purview","adaptive-scopes","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 422503"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=422503"
    kind: "roadmap"
  - title: "Administrative units in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/purview-admin-units"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Add users, groups, or devices to an administrative unit"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add"
    kind: "learn"
  - title: "Which users and groups an administrative unit contains (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/administrativeunit-post-members"
    kind: "learn"
  - title: "Who belongs to the Insider Risk Management role group (unrestricted unless admin units are assigned) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["administrative-units","insider-risk-management","role-groups","microsoft-purview-data-loss-prevention-admin-units-support-for-copilot-and-cowork-dlp","microsoft-purview-compliance-portal-information-protection-admin-unit-scoping-in-content-e"]
controls:
  - governs: "Which administrative units an Insider Risk Management role group member is restricted to"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users > user > Assign admin units"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api: null
    note: "Needs the Role management role. Members with no admin units assigned stay unrestricted administrators."
  - governs: "Which users and groups an administrative unit contains"
    scope: "other"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Roles & admins > Admin units > admin unit > Users > Add member"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add"
    api:
      kind: "graph"
      call: "POST /v1.0/directory/administrativeUnits/{id}/members/$ref"
      docs: "https://learn.microsoft.com/graph/api/administrativeunit-post-members"
    note: "At least Privileged Role Administrator. Add users directly: alerts for users added through security or distribution groups reach unrestricted administrators only."
  - governs: "Which administrative units an Insider Risk Management policy covers"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Policy template > template > Admin units > Add admin units"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "The Admin units page appears only when admin units exist in the tenant. Restricted administrators must select one or more units."
  - governs: "Who belongs to the Insider Risk Management role group (unrestricted unless admin units are assigned)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Adds the member without an admin unit restriction; assign units afterwards in row 1."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-11-29"
    note: "New briefing: administrative unit scoping for Insider Risk Management role groups and policies, with the Purview and Entra controls and their known gaps."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 53
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "da4f38f6851d5a2ef369f4c128217fdd"
---

## What's changing

Microsoft Purview Insider Risk Management supports Microsoft Entra administrative units, so an organisation can limit an Insider Risk Management administrator, analyst or investigator to the users in one region or department. The roadmap's example is German investigators who can investigate alerts and activities only for German users.

The restriction is set on people. A role group member who is assigned one or more administrative units becomes a *restricted administrator* with limited access to Insider Risk Management settings, policies and user data; a member with none assigned is an *unrestricted administrator* with access to all settings, policies and user data ([Assign permissions in Insider Risk Management](https://learn.microsoft.com/purview/insider-risk-management-permissions)). Policies can be scoped too: when admin units exist in the tenant, the policy wizard shows an **Admin units** page, and restricted administrators must select one or more of their units.

Two things happen when a member is first restricted. They can no longer see or edit existing policies, which keep running and stay visible to unrestricted administrators, and they cannot see historical data such as earlier alerts; from then on they see data only for their assigned units ([Administrative units in Microsoft Purview](https://learn.microsoft.com/purview/purview-admin-units)).

The roadmap item, which lists GCC, GCC High and DoD, shows the feature as Launched at General Availability, with a target of February CY2026.

## Why it matters

This is a delegation control for a solution that shows investigators what individual employees did. Without administrative units, every Insider Risk Management investigator sees alerts, cases and activity for every user in policy scope; with them, a regional team sees only its own users. Nothing is restricted on arrival: members with no admin units assigned keep full access, so the work starts only when an administrator assigns units.

The restriction has edges to know before promising it to HR, legal or a works council. Alerts for users who reach an admin unit through a security group or distribution group are visible only to unrestricted administrators. The Purview admin units page states that Microsoft Defender XDR supports admin units only for DLP, although Insider Risk Management alerts also surface there. And several tasks, such as quick policies, Adaptive Protection and approving forensic evidence capture, are not allowed for a scoped member, so a fully regionalised team still needs at least one unrestricted administrator.

## Risk assessment

**Data exposure**
- At the default nobody is restricted: role group members without admin units see alerts, cases and user activity for all users in policy scope, as today. Assigning admin units to members is the control (row 1).
- Insider Risk Management alerts also surface in Microsoft Defender XDR, which supports admin units only for DLP, so scoping in Purview does not narrow what an analyst sees there.

**Security & identity**
- What a restricted investigator sees follows Microsoft Entra admin unit membership, so whoever can change that membership (at least Privileged Role Administrator, per the Entra page) can widen or narrow an investigator's view (row 2).
- Users added to an admin unit through a security group or distribution group have alerts visible only to unrestricted administrators; Microsoft recommends adding users directly. Members of dynamic distribution groups do not automatically become admin unit members.

**Autonomy & actions**
- No change: the feature limits what people can see and configure; it takes no action of its own.

**Change & support**
- Restricting an existing investigator hides existing policies and historical alerts from them; expect questions from teams that lose sight of open work.
- Scoped members are not allowed to create quick policies, configure Adaptive Protection or priority user groups, access analytics insights, approve forensic evidence capturing requests, or assign and reassign alerts and cases. Admin units also limit which adaptive scopes can be selected when a policy is created or edited.

## Cost and licensing

**Licence.** [Administrative units in Microsoft Purview](https://learn.microsoft.com/purview/purview-admin-units) lists two prerequisites: Microsoft Entra ID P1 or P2, and one of these Microsoft Purview subscriptions: Microsoft 365 E5/A5/G5; Microsoft 365 E5/A5/G5/F5 Compliance or F5 Security & Compliance; Microsoft 365 E5/A5/G5/F5 Information Protection & Governance; or Microsoft 365 E5/A5/F5 Insider Risk Management.

**Meter.** That page names no separate charge or meter for administrative unit scoping; none is published at the time of writing (November 2026).

**Indirect costs.** Admin time to design admin units in Microsoft Entra, keep their membership accurate as people move, and re-assign Insider Risk Management role group members. A tenant without Microsoft Entra ID P1 or P2 needs it first.

## Scope

- **Who configures it:** assigning an admin unit to a role group member needs the *Role management* role in Purview. Creating admin units and adding members in Microsoft Entra needs at least Privileged Role Administrator.
- **Role groups:** the built-in Insider Risk Management, Insider Risk Management Admins, Insider Risk Management Analysts, Insider Risk Management Approvers, Insider Risk Management Investigators and Insider Risk Management Session Approvers role groups accept admin unit assignments, as do cross-solution groups such as Compliance Administrator and Organization Management, and any custom role group.
- **Clouds and platform:** the roadmap item lists GCC, GCC High and DoD, on the Web.
- **Timing:** role group permission changes can take up to 30 minutes to apply to assigned users.
- **Not covered:** admin unit scoping of Insider Risk Management alerts in Microsoft Defender XDR; data risk graphs for alerts are listed as Not supported for scoped roles.

## Governance guidance

### Before rollout
- Decide which Insider Risk Management admins, analysts and investigators to restrict, and keep at least one member of the Insider Risk Management or Insider Risk Management Admins role group unrestricted for quick policies, Adaptive Protection and priority user groups.
- Build admin units in the Microsoft Entra admin center with users added directly or by dynamic membership rules, not through security or distribution groups, so their alerts reach restricted administrators.
- Confirm the tenant holds Microsoft Entra ID P1 or P2 and one of the Purview subscriptions the admin units page lists.
- Plan for Insider Risk Management alerts in Microsoft Defender XDR staying outside admin unit scoping.

### At rollout
- Assign admin units to each role group member in the Microsoft Purview portal (Settings > Roles and scopes > Role groups), using an account with the Role management role.
- Move open alerts and cases to their owners before restricting them, since restricted members lose sight of historical data and cannot reassign alerts or cases.
- Have restricted administrators create region-scoped policies on the Admin units page of the policy wizard.

### After rollout
- Review admin unit membership in Microsoft Entra when people change region or department, because it decides what each investigator sees.
- Ask restricted administrators to check View my permissions in the policy wizard to confirm the role groups and admin units they hold.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which administrative units an Insider Risk Management role group member is restricted to</strong><br><small>User</small><br><small class="controls__note">Needs the Role management role. Members with no admin units assigned stay unrestricted administrators.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users › user › Assign admin units <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups an administrative unit contains</strong><br><small class="controls__note">At least Privileged Role Administrator. Add users directly: alerts for users added through security or distribution groups reach unrestricted administrators only.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Roles &amp; admins › Admin units › admin unit › Users › Add member <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/directory/administrativeUnits/{id}/members/$ref</code> <a href="https://learn.microsoft.com/graph/api/administrativeunit-post-members" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrative units an Insider Risk Management policy covers</strong><br><small class="controls__note">The Admin units page appears only when admin units exist in the tenant. Restricted administrators must select one or more units.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › template › Admin units › Add admin units <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who belongs to the Insider Risk Management role group (unrestricted unless admin units are assigned)</strong><br><small>User</small><br><small class="controls__note">Adds the member without an admin unit restriction; assign units afterwards in row 1.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Scoping takes both halves: the admin units and their members live in Microsoft Entra (row 2), and the assignment of units to people lives in Purview role groups (row 1). A role group member with no units assigned is unrestricted, so a member added with `Add-RoleGroupMember` (row 4) has organisation-wide Insider Risk Management access until units are assigned in the portal; the Add-RoleGroupMember reference lists no parameter for administrative units at the time of writing (November 2026). The Insider Risk Management permissions page names the settings area **Roles and groups > Roles groups**, while the Purview permissions page names it **Roles and scopes > Role groups**; each row gives its own page's labels. Microsoft Learn documents no PowerShell or API for a policy's admin unit selection (row 3) at the time of writing.

## Open questions

- Will Microsoft Defender XDR scope Insider Risk Management alerts by administrative unit, as it does for DLP? Watch the Administrative units in Microsoft Purview page.
- Will a PowerShell parameter or API be published for assigning admin units to Purview role group members, so the restriction can be scripted and audited in bulk? Watch the Exchange PowerShell reference.
- Will alerts for users who reach an admin unit through a security or distribution group become visible to restricted administrators? Watch the Insider Risk Management permissions page.
- Do the Microsoft Entra ID P1 or P2 and Purview licence prerequisites apply to every user placed in an admin unit, or only to the administrators who are scoped? Watch the Purview service description.

<!-- rationale
risk: Low. This is a new delegation control: role group members with no administrative units assigned stay unrestricted, so today's organisation-wide access continues until an administrator assigns units.
cost: Low. It needs Microsoft Entra ID P1 or P2 and a Purview subscription such as Microsoft 365 E5 or the E5/A5/F5 Insider Risk Management add-on; no separate meter is published, so the cost is admin time.
impact: Low. Only Insider Risk Management administrators, analysts and investigators notice, and only once they are assigned administrative units.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Why it matters; Risk assessment; Governance guidance / applicability: Assigning units to a role group member makes their effective Insider Risk Management access restricted to those units. | Found: When both scoped Microsoft Purview role assignments and Entra roles are present, Entra roles always take precedence, and scoping applied through Administrative Units doesn't restrict the user's effective permissions for overlapping capabilities. | Fix: Qualify the statements about a member's effective restriction with: 'Microsoft Entra roles take precedence over scoped Purview role group assignments: administrative units do not restrict overlapping capabilities granted by an Entra role.' Cite https://learn.microsoft.com/purview/purview-permissions#role-precedence-and-scope-behavior. | Source: https://learn.microsoft.com/purview/purview-permissions
- [contradicted, blocker] What's changing; controls[2].note / behaviour: When administrative units exist in the tenant, the policy wizard shows the Admin units page. | Found: If the policy template is based on priority user groups, you can't select an admin unit to scope the policy. Priority user groups aren't currently supported for use with admin units. | Fix: Add to the policy-scoping sentence and controls[2].note: 'Policy templates based on priority user groups cannot be scoped to administrative units.' Keep the existing tenant-unit prerequisite. Source: https://learn.microsoft.com/purview/insider-risk-management-configure. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
- [contradicted, blocker] controls[2].ui / admin-path: The policy scoping path is Insider Risk Management > Policies > Create policy > Policy template > template > Admin units > Add admin units. | Found: On the Policy template page, choose a policy category and then select the template for the new policy. | Fix: Replace controls[2].ui.path and its rendered path with 'Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Admin units > Add admin units'. The omitted policy category is a required wizard choice. Source: https://learn.microsoft.com/purview/insider-risk-management-configure. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
- [contradicted, blocker] Governance guidance: Before rollout / availability: Administrators for this government-cloud feature can build administrative units with users added directly or by dynamic membership rules. | Found: Global Azure cloud (not available in specialized clouds, such as Azure Government or Microsoft Azure operated by 21Vianet) | Fix: Replace the bullet with 'Add users directly to administrative units in the Microsoft Entra admin center, not through security or distribution groups, so their alerts reach restricted administrators.' Remove the unqualified recommendation to use dynamic membership rules; the cited dynamic-membership page excludes specialized clouds and also requires P1/P2 coverage for user members. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-dynamic
- [contradicted, blocker] Open questions: licence prerequisites / absence: Whether the Entra and Purview licensing prerequisites apply to administrative unit members or only administrators remains unpublished. | Found: Microsoft Entra ID P1 or P2 license for each administrative unit administrator; Microsoft Entra ID Free licenses for administrative unit members | Fix: Remove this open question. Microsoft documents Entra licensing for manual unit membership in https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add, dynamic user-member licensing in https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-dynamic, and says users benefit from Insider Risk Management by having their activities monitored in https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-insider-risk-management. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Who configures it / role: Creating administrative units in Microsoft Entra requires at least Privileged Role Administrator. | Found: Sign in to the Microsoft Entra admin center as at least a Privileged Role Administrator. | Fix: Add https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage to sources for the administrative unit creation role requirement. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage
- [supported, minor] controls[1].api / command: POST /v1.0/directory/administrativeUnits/{id}/members/$ref adds an existing member to an administrative unit. | Found: POST https://graph.microsoft.com/v1.0/directory/administrativeUnits/{id}/members/$ref Content-type: application/json { "@odata.id":"https://graph.microsoft.com/v1.0/groups/{id}" } | Fix: Add to controls[1].note: 'The request body sets @odata.id to the directory object's URL.' Leave the method and path unchanged. | Source: https://learn.microsoft.com/graph/api/administrativeunit-post-members
-->
