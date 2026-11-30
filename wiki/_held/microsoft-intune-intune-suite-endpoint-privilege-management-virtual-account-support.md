---
title: "Microsoft Intune Endpoint Privilege Management: elevate as current user instead of the virtual account"
slug: "microsoft-intune-intune-suite-endpoint-privilege-management-virtual-account-support"
roadmapId: 499155
topic: "governance"
products: ["Microsoft Intune"]
summary: "EPM elevation rules gain an Elevate as current user type that runs an approved app under the signed-in user's own account. Nothing changes until an admin picks it in a rule; review which apps, if any, need it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Endpoint Privilege Management must be licensed in the tenant. Microsoft's planning guide says that from July 2026 Microsoft 365 E5 and E7 include it, and that for other plans the Intune Suite is a separate subscription. Nothing specific to this elevation type is published."
audiences: ["security","service-owner","m365-admin"]
tags: ["intune","intune-suite","endpoint-privilege-management","least-privilege","endpoint-security","intune-rbac","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 499155"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499155"
    kind: "roadmap"
  - title: "Creating elevation rules with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    kind: "learn"
  - title: "Use Endpoint Privilege Management with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/epm/overview"
    kind: "learn"
  - title: "Plan and Prepare for Endpoint Privilege Management Deployment"
    url: "https://learn.microsoft.com/intune/epm/deployment-planning"
    kind: "learn"
  - title: "Managing elevation settings with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    kind: "learn"
  - title: "Reports for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/monitor-reports"
    kind: "learn"
  - title: "Protect data and devices with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-security/"
    kind: "learn"
  - title: "Microsoft Intune planning guide"
    url: "https://learn.microsoft.com/intune/fundamentals/planning-guide"
    kind: "learn"
  - title: "Microsoft Intune advanced capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/advanced-capabilities"
    kind: "learn"
  - title: "deviceManagementConfigurationTemplateFamily enum type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-deviceconfigv2-devicemanagementconfigurationtemplatefamily?view=graph-rest-beta"
    kind: "docs"
  - title: "Which files an elevation rules policy elevates, and whether each rule uses Elevate as current user (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Which administrators can create and assign EPM policies (Endpoint Privilege Manager or Endpoint Security Manager role) (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    kind: "learn"
  - title: "Which administrators can create and assign EPM policies (Endpoint Privilege Manager or Endpoint Security Manager role) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Record of elevations by user, including elevation type (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-list?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker","microsoft-intune-intune-settings-available-in-catalog-and-account-protection-template-for"]
controls:
  - governs: "Which files an elevation rules policy elevates, and whether each rule uses Elevate as current user"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Elevation type"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "New rules default to User confirmed. The request body sets templateReference; Graph beta lists endpointSecurityEndpointPrivilegeManagement as the template family for EPM elevation rules."
  - governs: "Which administrators can create and assign EPM policies (Endpoint Privilege Manager or Endpoint Security Manager role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > role > Assignments > + Assign > Basics > Admin Groups > Add groups > group > Scope (Groups)"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    note: "Both roles include all Endpoint Privilege Management Policy Authoring rights. Assigning roles needs Intune Role Administrator or a custom role with Roles rights."
  - governs: "Record of elevations by user, including elevation type"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Reports > Elevation report by user"
      docs: "https://learn.microsoft.com/intune/epm/monitor-reports"
    api:
      kind: "graph"
      call: "GET /beta/deviceManagement/privilegeManagementElevations"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-list?view=graph-rest-beta"
    note: "Needs the View Reports permission. Data is processed once every 24 hours and retained for 30 days."
  - governs: "Restriction on which elevation types an EPM policy author may choose"
    scope: "tenant"
    ui: null
    api: null
    note: "EPM permissions are granted per policy authoring right (View Reports, Read, Create, Update, Delete, Assign), not per elevation type."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-11-30"
    note: "New briefing: the Elevate as current user elevation type for EPM rules, its licensing under Microsoft 365 E5/E7 or the Intune Suite, and the rule, role and report controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 59
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "fe5c90a31bb4744d361ac5a8363242f2"
---

## What's changing

Endpoint Privilege Management (EPM, the Intune capability that lets standard users run approved files with administrator rights) gets a per-rule elevation type, **Elevate as current user**, that runs the elevated process under the signed-in user's own account rather than under EPM's isolated virtual account.

Microsoft Learn already documents the type. It "runs the elevated process under the signed-in user's own account, preserving compatibility with tools and installers that rely on the active user profile", keeps the user's profile paths, environment variables and personalised settings, and "requires the user to enter their credentials for Windows Authentication". Apart from this type, EPM uses its virtual account to elevate processes, and a new rule's elevation type defaults to **User confirmed**. For rules of this type a file hash is optional when a certificate is used.

Microsoft's own guidance is to use the mode "only when virtual account elevation causes application failures", to limit the rules to trusted binaries and paths, and to prefer virtual account elevation when compatibility is not an issue.

The roadmap item is **In development** with a target of **October CY2025** for General Availability, for Worldwide, GCC, GCC High and DoD on Desktop. Learn describes the elevation type as an available option, so the roadmap status and the documentation disagree; check your own tenant's elevation rule editor.

## Why it matters

EPM's virtual account exists to keep elevated actions away from the user's profile; Microsoft says it reduces "exposure to user-specific data" and "the risk of privilege escalation". This type trades that isolation for compatibility. An app elevated this way has full administrative capability on the device and runs with the user's full context, which Microsoft says "introduces a broader attack surface and reduces isolation from user data". The audit benefit is that the same user identity appears before and after elevation.

If nobody acts, nothing changes: rules keep the elevation type they were given, and new rules start as User confirmed. The decision is who in the EPM admin team may use the new type, and for which apps. Expect requests from teams whose installers or developer tools fail under the virtual account.

## Risk assessment

**Data exposure**
- An app elevated as the current user can reach the user's profile, environment variables and settings with administrator rights. Microsoft describes this as increased "exposure to user-specific data". Control: keep the type to named binaries with a file path and certificate or hash in the elevation rule.

**Security & identity**
- The elevated process runs as the signed-in user, not as a virtual account, and the user must enter Windows credentials before elevation. Who can create such rules is governed by the Endpoint Privilege Management Policy Authoring permission (Endpoint Privilege Manager and Endpoint Security Manager built-in roles).
- Microsoft Learn documents no Intune permission or setting that limits which elevation types an EPM policy author may choose, at the time of writing (November 2026).

**Autonomy & actions**
- If a rule's child process behaviour is set to allow child processes to run elevated, Microsoft says rule evaluation for the child process is skipped, including deny rules. Combined with this type, a shell or script engine started by the app would run elevated without its own rule check. Control: child process behaviour in the same rule.

**Change & support**
- Users see a credential prompt for apps moved to this type. Helpdesk should know that the elevation type appears as a column in the EPM elevation reports by application, publisher and user.

## Cost and licensing

**Licence.** EPM must be licensed before its policies can be used (EPM overview page). Microsoft's Intune planning guide states that "Starting July 2026, Suite capabilities are distributed across Microsoft 365 license tiers": Microsoft 365 E5 and E7 include Endpoint Privilege Management, and "For customers on other plans, Suite is available as a separate subscription." The Intune advanced capabilities page says advanced capabilities are available through Intune Plan 2, the Intune Suite and select Microsoft 365 bundles, and points to Microsoft Intune plans and pricing for current prices.

**Trial.** The advanced capabilities page offers a 90-day trial for up to 250 users per tenant, one trial per capability per tenant.

**Meter.** Microsoft's EPM and Intune licensing pages describe a licence, not a meter.

**This option.** Microsoft publishes no price or licence specific to the Elevate as current user type. Indirect cost is admin time to test which apps need it and to review the rules.

## Scope

- **Platform:** EPM is for Windows users; the roadmap lists Desktop.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Users:** users targeted by an elevation rules policy that contains a rule of this type, on devices that also have an elevation settings policy enabling EPM ("For elevation rules to take effect, devices must have an elevation settings policy targeted that enables EPM").
- **Files:** EPM elevation rules cover .exe, .msi and .ps1 files.
- **Roles:** creating and assigning EPM policies needs the Endpoint Privilege Management Policy Authoring permission, held in full by the Endpoint Privilege Manager and Endpoint Security Manager built-in roles.
- **Rollout:** rule by rule; no tenant-wide change is described.

## Governance guidance

### Before rollout
- List the apps that fail under EPM's virtual account elevation today and treat only those as candidates for this type.
- Decide with the security team whether Elevate as current user is permitted at all, and record which EPM administrators may create such rules.
- Review who holds Endpoint Privilege Manager or Endpoint Security Manager through Tenant administration > Roles, since any holder can choose this type.

### At rollout
- Set the elevation type per rule in the Windows elevation rules policy, with a file path users cannot modify and a certificate or file hash.
- Set child process behaviour to Require rule to elevate or Deny all on these rules, not to allow child processes to run elevated.
- Assign the policy to the smallest user or device group that needs the app.

### After rollout
- Check the Elevation report by user for the Elevation type column once report data has been processed (every 24 hours).
- Re-test the app under virtual account elevation after each app update, and move the rule back if it works.
- Export the reports regularly if you need history, because EPM report data is retained for 30 days.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which files an elevation rules policy elevates, and whether each rule uses Elevate as current user</strong><br><small>Group</small><br><small class="controls__note">New rules default to User confirmed. The request body sets templateReference; Graph beta lists endpointSecurityEndpointPrivilegeManagement as the template family for EPM elevation rules.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Create › Basics › Configuration settings › Edit instance › Elevation type <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators can create and assign EPM policies (Endpoint Privilege Manager or Endpoint Security Manager role)</strong><br><small>Tenant</small><br><small class="controls__note">Both roles include all Endpoint Privilege Management Policy Authoring rights. Assigning roles needs Intune Role Administrator or a custom role with Roles rights.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › role › Assignments › + Assign › Basics › Admin Groups › Add groups › group › Scope (Groups) <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of elevations by user, including elevation type</strong><br><small>Tenant</small><br><small class="controls__note">Needs the View Reports permission. Data is processed once every 24 hours and retained for 30 days.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Reports › Elevation report by user <a href="https://learn.microsoft.com/intune/epm/monitor-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/deviceManagement/privilegeManagementElevations</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-list?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Restriction on which elevation types an EPM policy author may choose</strong><br><small>Tenant</small><br><small class="controls__note">EPM permissions are granted per policy authoring right (View Reports, Read, Create, Update, Delete, Assign), not per elevation type.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Elevation rules only take effect on devices that have a Windows elevation settings policy that enables EPM ([manage elevation settings](https://learn.microsoft.com/intune/epm/manage-elevation-settings)). That policy's Reporting scope decides what elevation data devices report to Intune.
- A deny rule for the same file takes precedence over a rule that allows elevation.
- The Graph create operation creates the whole elevation rules policy; the Graph reference does not name the setting that holds a rule's elevation type, so test any scripted policy against one built in the admin centre.
- Viewing EPM reports needs the Endpoint Privilege Management Policy Authoring > View Reports permission; without it the privilegeManagementElevations endpoint returns HTTP 403.

## Open questions

- Will Microsoft update the roadmap item from In development to Launched, given that Learn already documents the elevation type? Watch the roadmap entry and Intune What's new.
- Will Intune add a permission or policy that restricts which elevation types an EPM policy author can choose, so Elevate as current user can be reserved for a smaller group? Watch the EPM deployment planning page.
- What value does the Graph privilegeManagementElevation object return for elevations of this type, so scripted reports can separate them? Watch the Graph beta reference.
- Is the elevation type available in GCC High and DoD tenants on the same schedule as Worldwide? Watch Message center.

<!-- rationale
risk: Low. Elevation rules default to User confirmed, so the new type applies only to rules an administrator sets to it; where used, Microsoft says it widens the attack surface and should be kept to trusted binaries.
cost: Low. The option sits inside Endpoint Privilege Management, which Microsoft 365 E5 and E7 include from July 2026 and other plans get through the Intune Suite; no separate price for this option is published.
impact: Low. Only users of the specific apps an administrator moves to this elevation type notice, through a credential prompt and the app keeping their own profile and settings.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; summary / default: Existing rules are guaranteed to keep their assigned elevation types when this change arrives, so nothing changes if nobody acts. | Found: Searched: '"Elevate as current user" existing rules unchanged rollout default'; read create-elevation-rules, overview and deployment-planning. No passage describes preservation of existing rules. | Fix: Replace 'If nobody acts, nothing changes: rules keep the elevation type they were given, and new rules start as User confirmed.' with 'New rules start as User confirmed; an administrator can change the elevation type when configuring the rule.' Replace the summary's 'Nothing changes until an admin picks it in a rule' with 'Admins select this type per rule'.
- [contradicted, blocker] controls[0].api; Governance controls table and notes / command: POST /beta/deviceManagement/configurationPolicies configures which files elevate and whether a rule uses Elevate as current user. | Found: Create a new deviceManagementConfigurationPolicy object. ... templateReference | deviceManagementConfigurationPolicyTemplateReference | Template reference information | Fix: Set controls[0].api to null and replace the automation note with 'The cited Graph create operation creates the policy container; it does not document setting a rule's file criteria or Elevate as current user value.' Remove the instruction to test this container-creation call as if it configured the elevation type. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[1].note; Governance controls table / role: Role assignment requires Intune Role Administrator or a custom role with Roles rights. | Found: A custom role that includes the following permissions and actions: Roles: Assign; Create; Delete; Read; Update. Organization: Read | Fix: Replace the sentence with 'Assigning roles needs Intune Role Administrator or a custom role with Roles > Assign, Create, Delete, Read and Update, plus Organization > Read.' | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Intune navigation reaches the rule's Elevation type setting. | Found: select Edit instance to open its Rule properties page ... Elevation conditions are conditions that define how a file runs ... Elevation type | Fix: Use 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Rule properties > Elevation conditions > Elevation type'. The omitted page and heading are pass-through context, not missing choices. | Source: https://learn.microsoft.com/intune/epm/create-elevation-rules
- [supported, minor] controls[1].api; Governance controls table / command: POST /v1.0/deviceManagement/roleAssignments creates an Intune role assignment. | Found: POST https://graph.microsoft.com/v1.0/deviceManagement/roleAssignments ... members | String collection | Indicates the list of role member security group Entra IDs. | Fix: Add to controls[1].note: 'The request body sets members to the security-group IDs receiving the role assignment; resourceScopes identifies the scope groups.' | Source: https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist instructs administrators to set Child process behavior, but the table has no row for that control. | Found: Set child process behaviour to Require rule to elevate or Deny all on these rules ... Table rows cover file/elevation type, administrators, reports and a missing type restriction; none names Child process behavior. | Fix: Remove the checklist bullet beginning 'Set child process behaviour' because it names a control without a corresponding table row; retain the existing explanation in Risk assessment.
-->
