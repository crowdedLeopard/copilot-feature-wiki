---
title: "Viva Glint: Survey Designers role for running surveys without Service Admin access"
slug: "microsoft-viva-viva-glint-survey-designer-role"
roadmapId: 548640
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Glint has a preconfigured Survey Designers role that lets named people create surveys and see results for the surveys they create. Nobody holds it until a Viva Glint Service Admin adds them; review who should."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint and that individual user licence assignment isn't required. No separate licence or price for the Survey Designers role is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-glint","survey-results-access","least-privilege","delegation","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 548640"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548640"
    kind: "roadmap"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "User Roles with custom data access in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/custom-user-role"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Key roles for Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/start/role-definitions"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Office 365 Management Activity API reference"
    url: "https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-reference"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-new-survey-owner-role-provides-access-to-survey-results","auditing"]
controls:
  - governs: "Who holds the Survey Designers role"
    scope: "user"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > User Roles > role > Add/Edit Employees"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Viva Glint Service Admin. Members are added by Import (CSV or XLSX); Learn's attribute rules steps exclude preconfigured roles."
  - governs: "Which Glint permissions Survey Designers have"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > User Roles > role > Permissions"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Viva Glint Service Admin. A change applies to every member of the role."
  - governs: "Which attributes Survey Designers can filter results by"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > User Roles > role > Report Attributes"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Learn states attribute filters are not defined for Survey Designers on arrival."
  - governs: "Which populations and survey programmes a role's members can access"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > User roles > role > Permissions > Team access > Custom"
      docs: "https://learn.microsoft.com/viva/glint/setup/custom-user-role"
    api: null
    note: "Populations and programmes are chosen in the Access permissions scope pane. Applies to the role's Admin, Focus Area and Survey access."
  - governs: "Who holds the Viva Glint Service Admin role that manages Survey Designers"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Microsoft 365 Global Administrator or Viva Glint Tenant Administrator."
  - governs: "Record of Glint user role changes, including Survey Designers membership"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Activity Audit Log"
      docs: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    api:
      kind: "rest"
      call: "GET https://manage.office.com/api/v1.0/{tenant_id}/activity/feed/subscriptions/content"
      docs: "https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-reference"
    note: "The Glint log keeps a rolling year and is visible to Service Admins. Purview records AssignRole and UnassignRole for Viva Glint; the API lists audit content for retrieval."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: the Survey Designers role in Viva Glint, its default, licensing, controls and audit events."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 64
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "0f39c2cd2f18d430bfed8b4718872fb5"
---

## What's changing

Viva Glint includes a preconfigured **Survey Designers** user role, so that someone can create and run a survey without being made a Viva Glint Service Admin. Microsoft Learn describes the role as "Employees with just enough permissions to create surveys and view the results for surveys they have created", acting as the "Administrative owner and results viewer for surveys they create". The roadmap item gives the purpose: running additional employee listening programmes, such as AI transformation or change-management surveys, without full access to platform settings and sensitive data.

Nobody holds the role on arrival. Learn states that it "is not automatically granted to any employee and attribute filters are not defined". A Viva Glint Service Admin adds members inside Viva Glint, and can change the role's permissions and report attributes in the same way as any other predefined role.

The roadmap item lists the role as Launched, at General Availability, with a target of March CY2026, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The role gives organisations a narrower grant than the Viva Glint Service Admin role, which Learn describes as having "access to all administrative functionality and all survey data within the app" and recommends keeping to about five people. With Survey Designers, a change or AI programme team can own its own surveys and see those results without seeing every programme's data or the platform settings.

The catch is that Glint access adds up. Learn states that a user with more than one role gets the union of all their roles' permissions and data access, so a Survey Designer who is also a manager, or a member of a custom HR role, may see more than the Survey Designers role alone suggests. If nobody acts, nobody holds the role and nothing changes.

## Risk assessment

**Data exposure**
- Members see results for the surveys they create. Any permission a Service Admin adds to the role, such as **Manage Sensitive Comments** (the example Learn uses), applies to every member. Set it under the role's **Permissions** (controls table).
- Access is cumulative across roles: a member who holds another role with broader population or comment access sees the combined data. Learn advises auditing users with multiple roles.

**Security & identity**
- Membership is held in Viva Glint's own user roles, not in a Microsoft Entra role. Microsoft Learn documents no API for Glint user role membership at the time of writing (December 2026), so reviews happen in the Glint app.
- Who can change the role depends on who holds Viva Glint Service Admin, which only a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator can assign, from the Microsoft 365 admin center.

**Autonomy & actions**
- No change: the role is held by people and nothing acts on its own. Which employees a Survey Designer can send a survey to is not described on the user roles page.

**Change & support**
- More people able to create surveys means more surveys reaching employees and more owners for Service Admins to support. Learn's confidentiality tip applies: the more attributes a role can filter results by, the easier it is to identify respondents.

## Cost and licensing

- **Licence:** the Viva Glint licensing page states that "The purchase of a Viva Suite or Viva Glint subscription plan is required for using Microsoft Viva Glint", that the total number of active licences should be greater than or equal to the number of active users in the app, and that individual user licence assignment isn't required.
- **Meter:** none is documented for this role.
- **Role price:** the licensing page publishes no separate licence or price for the Survey Designers role.
- **Indirect costs:** Service Admin time to configure the role, add members and review audit entries, plus survey design support for new owners.

## Scope

- **Who can hold it:** employees in Viva Glint. Learn states that users who need to reach dashboards or the My Surveys tab need an "ACTIVE" status and to be in the Active Employees role.
- **Who configures it:** Viva Glint Service Admins, who can modify predefined roles. Service Admins are assigned in the Microsoft 365 admin center by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Web.
- **Rollout:** Launched; General Availability targeted for March CY2026.

## Governance guidance

### Before rollout
- Identify the programme owners (for example the AI transformation or change team) who need to run their own surveys, and plan to give them Survey Designers rather than Service Admin.
- Open the Survey Designers role's **Permissions** and **Report Attributes** before adding anyone, because a change applies to every member.
- Check that each intended member has ACTIVE status and is in the Active Employees role, or they cannot reach dashboards or My Surveys.
- Confirm who holds Viva Glint Service Admin in the Microsoft 365 admin center, since those people decide who becomes a Survey Designer.

### At rollout
- Add members through **Add/Edit Employees** on the role, using **Import** with a CSV or XLSX file; Learn's attribute rules steps exclude preconfigured roles.
- Check each new member's other Glint roles, because access is the union of all their roles.
- Set **Custom** team access on the role if designers should see only defined populations or programmes.

### After rollout
- Review User Role changes in the Viva Glint **Activity Audit Log**, which keeps a rolling year of activity.
- Remove members from the role when their programme ends.
- Revisit the role's permissions whenever a Service Admin adds one, such as Manage Sensitive Comments.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds the Survey Designers role</strong><br><small>User</small><br><small class="controls__note">Viva Glint Service Admin. Members are added by Import (CSV or XLSX); Learn's attribute rules steps exclude preconfigured roles.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › User Roles › role › Add/Edit Employees <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Glint permissions Survey Designers have</strong><br><small>Group</small><br><small class="controls__note">Viva Glint Service Admin. A change applies to every member of the role.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › User Roles › role › Permissions <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which attributes Survey Designers can filter results by</strong><br><small>Group</small><br><small class="controls__note">Learn states attribute filters are not defined for Survey Designers on arrival.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › User Roles › role › Report Attributes <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which populations and survey programmes a role's members can access</strong><br><small>Group</small><br><small class="controls__note">Populations and programmes are chosen in the Access permissions scope pane. Applies to the role's Admin, Focus Area and Survey access.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › User roles › role › Permissions › Team access › Custom <a href="https://learn.microsoft.com/viva/glint/setup/custom-user-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role that manages Survey Designers</strong><br><small>User</small><br><small class="controls__note">Microsoft 365 Global Administrator or Viva Glint Tenant Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Record of Glint user role changes, including Survey Designers membership</strong><br><small>Tenant</small><br><small class="controls__note">The Glint log keeps a rolling year and is visible to Service Admins. Purview records AssignRole and UnassignRole for Viva Glint; the API lists audit content for retrieval.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Activity Audit Log <a href="https://learn.microsoft.com/viva/glint/setup/activity-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>GET https://manage.office.com/api/v1.0/{tenant_id}/activity/feed/subscriptions/content</code> <a href="https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-reference" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles required.** Learn states that only users in the preset Service Admin role can use the **User roles** feature to create roles; users in other roles with **Manage Role Membership** can change an individual user's roles from **People**. Viva Glint Service Admins are added and removed only by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator from the Microsoft 365 admin center.
- **Automation.** Microsoft Learn documents no PowerShell cmdlet or API for Viva Glint user roles at the time of writing (December 2026); bulk changes use the role's Export and Import files.
- **Audit.** The Glint Activity Audit Log is visible to Service Admins and does not show support user activity. Microsoft Purview records **Assigned User Role** (AssignRole) and **Unassigned User Role** (UnassignRole) for Viva Glint, which the Office 365 Management Activity API can retrieve for longer retention or a central log.
- **Interaction.** Custom access set at role level applies to the role's Admin, Focus Area and Survey access and can be edited only at role level, not on a user's profile.

## Open questions

- Which permissions does the preconfigured Survey Designers role hold by default, beyond Learn's summary of creating surveys and viewing their results? Watch the Set up Viva Glint User Roles page.
- Can a Survey Designer send a survey to any employee, or only to the population their Admin Access allows? Watch the user roles and custom access pages.
- Does a Survey Designer see comments on their own surveys by default, or only scores? Watch the user roles page.
- Will Microsoft publish an API for assigning Glint user roles so membership can be reviewed alongside Microsoft Entra roles? Watch Message center and the Viva Glint documentation.

<!-- rationale
risk: Low. Microsoft Learn states the role is not automatically granted to any employee, so nothing changes until a Service Admin adds members, and its stated scope is narrower than the Service Admin role.
cost: Low. The role is part of Viva Glint, which needs a Viva Suite or Viva Glint subscription; no separate price for the role is published, so the cost is admin time to assign and review it.
impact: Low. Only the people a Service Admin adds to the role notice it, typically HR or programme owners who run their own listening surveys.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; Risk assessment: Security & identity; Governance guidance: Before rollout; rationale / role: Survey Designers membership depends exclusively on a Service Admin adding members. | Found: Users in non-Service Admin roles can't access the User roles feature but can manage role membership for individual users by going to People, choosing a user, and selecting the pencil symbol next to their User Roles list. | Fix: Replace the summary's second sentence with 'The role is not automatically granted; review who should hold it.' Replace 'Who can change the role depends on who holds Viva Glint Service Admin' with 'Service Admins manage role definitions; users in other roles with Manage Role Membership can change individual role memberships from People.' In the Before rollout Service Admin check, replace 'since those people decide who becomes a Survey Designer' with 'since those people manage the role definition'. In the rationales, replace 'until a Service Admin adds members' with 'until members are assigned' and 'Only the people a Service Admin adds to the role notice it' with 'The people assigned to the role gain its capabilities'. Keep the existing non-Service Admin explanation in Governance controls. Source: https://learn.microsoft.com/viva/glint/setup/set-up-user-roles. | Source: https://learn.microsoft.com/viva/glint/setup/set-up-user-roles
- [contradicted, blocker] controls[3].note; Governance controls table; Governance controls: Interaction / applicability: Role-level custom access governs Focus Area access without any dashboard exception. | Found: Focus area access applies only to the Focus Area Overview Report and doesn't apply to viewing focus areas through the dashboard. | Fix: Append 'Focus Area access applies only to the Focus Area Overview Report, not to viewing focus areas through the dashboard.' to controls[3].note, its rendered note, and the Interaction bullet after the statement about Admin, Focus Area and Survey access. Source: https://learn.microsoft.com/viva/glint/setup/custom-user-role. | Source: https://learn.microsoft.com/viva/glint/setup/custom-user-role
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui; Governance controls table; Governance guidance: At rollout / admin-path: Custom population and programme access is reached at Configuration > User roles > role > Permissions > Team access > Custom. | Found: Select Permissions and go to Team access. ... Select Custom and in the Populations access section, select Define populations. ... in the Access permissions scope pane ... go to the Programs tab. | Fix: Extend controls[3].ui.path and the matching rendered path to 'Configuration > User roles > role > Permissions > Team access > Custom > Populations access > Define populations > Access permissions scope'. This reaches the pane where the existing note says populations and programmes are chosen. Source: https://learn.microsoft.com/viva/glint/setup/custom-user-role. | Source: https://learn.microsoft.com/viva/glint/setup/custom-user-role
- [supported, minor] controls[4].note; Risk assessment: Security & identity; Scope; Governance controls: Roles required / role: Only Microsoft 365 Global Administrators or Viva Glint Tenant Administrators can add or remove Service Admins from the Microsoft 365 admin center. | Found: Users can only be added/removed to this role by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator from the Microsoft 365 Admin Center. | Fix: Append to controls[4].note and the Roles required bullet: 'For Viva Glint Tenant Admins using a PIM-enabled account, Microsoft requires direct rather than group assignment to manage these settings.' The authorised role names remain correct; this preserves the documented access prerequisite. Source: https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps. | Source: https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps
- [contradicted, minor] Governance guidance: Before rollout and At rollout / consistency: The checklist asks readers to check ACTIVE status, Active Employees membership and each member's other Glint roles, but the controls table does not cover those checks. | Found: Check that each intended member has ACTIVE status and is in the Active Employees role ... Check each new member's other Glint roles ... Table: Who holds the Survey Designers role | Fix: Remove the Before rollout bullet starting 'Check that each intended member has ACTIVE status' and the At rollout bullet starting 'Check each new member's other Glint roles'; these checks have no corresponding table row. Retain the verified requirements and cumulative-access explanation in Scope and Risk assessment. Do not add controls rows in this correction.
-->
