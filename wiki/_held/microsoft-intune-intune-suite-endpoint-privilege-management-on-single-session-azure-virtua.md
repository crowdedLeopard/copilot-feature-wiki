---
title: "Microsoft Intune: Endpoint Privilege Management on single-session Azure Virtual Desktop"
slug: "microsoft-intune-intune-suite-endpoint-privilege-management-on-single-session-azure-virtua"
roadmapId: 399928
topic: "governance"
products: ["Microsoft Intune"]
summary: "Endpoint Privilege Management elevation policies extend to single-session Azure Virtual Desktop VMs, so users on personal desktops can run as standard users. Nothing changes until an admin licenses EPM and assigns a policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "EPM requires a subscription in addition to Intune Plan 1 or Plan 2. From July 2026 Microsoft 365 E5 and E7 include it; other plans get it through the Intune Suite or the EPM add-on. Nothing specific to Azure Virtual Desktop is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["intune","endpoint-privilege-management","azure-virtual-desktop","vdi","least-privilege","endpoint-security","intune-rbac","intune-suite","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 399928"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=399928"
    kind: "roadmap"
  - title: "Plan and Prepare for Endpoint Privilege Management Deployment"
    url: "https://learn.microsoft.com/intune/epm/deployment-planning"
    kind: "learn"
  - title: "Use Endpoint Privilege Management with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/epm/overview"
    kind: "learn"
  - title: "Managing elevation settings with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    kind: "learn"
  - title: "Creating elevation rules with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    kind: "learn"
  - title: "Support approved file elevations for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    kind: "learn"
  - title: "Using Azure Virtual Desktop with Intune"
    url: "https://learn.microsoft.com/intune/solutions/azure-virtual-desktop"
    kind: "learn"
  - title: "Microsoft Intune planning guide"
    url: "https://learn.microsoft.com/intune/fundamentals/planning-guide"
    kind: "learn"
  - title: "Microsoft Intune advanced capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/add-ons"
    kind: "learn"
  - title: "Configure Intune Endpoint Privilege Management for dev boxes"
    url: "https://learn.microsoft.com/azure/dev-box/how-to-elevate-privilege-dev-box"
    kind: "learn"
  - title: "deviceManagementConfigurationTemplateFamily enum type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-deviceconfigv2-devicemanagementconfigurationtemplatefamily?view=graph-rest-beta"
    kind: "docs"
  - title: "Whether EPM is enabled on targeted session hosts (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Approval of support-approved elevation requests (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta"
    kind: "learn"
  - title: "Which endpoint security permissions a custom Intune role grants (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which endpoint security permissions a custom Intune role grants (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker","microsoft-intune-intune-settings-available-in-catalog-and-account-protection-template-for"]
controls:
  - governs: "Whether EPM is enabled on targeted session hosts"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Configuration settings > Endpoint Privilege Management"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "The request body sets technologies, whose values include endpointPrivilegeManagement, and templateReference. Requires the EPM Policy Authoring permission."
  - governs: "Default response to elevation requests for files with no rule"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Configuration settings > Default elevation response"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Not Configured behaves as Deny all requests. Device-scoped: applies to all users on the session host."
  - governs: "Which files may run elevated, and by which elevation type"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Configuration settings > Edit instance > Elevation type"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "The request body sets templateReference; the reference describes the endpointSecurityEndpointPrivilegeManagement family as the template family for EPM elevation rules."
  - governs: "How much elevation data session hosts report to Microsoft"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Configuration settings > Reporting scope"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Shown when Send elevation data for reporting is Yes, its default; default scope is Diagnostic data and all endpoint elevations."
  - governs: "Approval of support-approved elevation requests"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Elevation requests"
      docs: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve"
      docs: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta"
    note: "Needs view and manage rights for the EPM Elevation Requests permission; admins see only requests within their scope."
  - governs: "Which endpoint security permissions a custom Intune role grants"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Grant Endpoint Privilege Management Policy Authoring and Elevation Requests. The request body sets rolePermissions. Creating roles needs Intune Service Administrator in Entra ID."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-10-14T23:15:41"
changes:
  - date: "2026-11-30"
    note: "New briefing: EPM on single-session Azure Virtual Desktop, with licensing from July 2026, the elevation policy controls and their Graph calls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 11 of 85 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 74
  unconfirmed: 0
  contradicted: 11
  attempts: 1
  hash: "380ec8d2d71ef4ea5bdf8fcc2ac53c67"
---

## What's changing

Intune Endpoint Privilege Management (EPM), which lets people who sign in as standard users run approved files with administrator rights, is extended to single-session Azure Virtual Desktop (AVD) virtual machines. The roadmap item states that administrators can use EPM elevation rules and policy to manage standard users on AVD.

Microsoft Learn already lists "Azure Virtual Desktop (AVD) single-session virtual machines (VMs)" and Windows 365 as supported virtual platforms on the [EPM planning page](https://learn.microsoft.com/intune/epm/deployment-planning). Intune treats AVD personal VMs the same as Windows Enterprise physical desktops, and EPM is configured the same way: an *elevation settings policy* switches EPM on and sets the default response, and *elevation rules policies* say which files may run elevated and how (automatic, user confirmed, elevate as current user, support approved or deny). Intune installs the EPM client only when a device receives an elevation settings policy that enables EPM, so a session host is unchanged until an administrator assigns one.

The roadmap record still shows the item as **In development** with a General Availability target of **January CY2026**, a date that has passed, while the Learn planning page already documents single-session AVD as supported. The two sources disagree on status; check the policy's results on a test session host before relying on either.

## Why it matters

For organisations that give AVD users personal desktops, this is a way to take away local administrator rights without breaking the installs and driver updates that needed them. The same EPM policies, reports and approval queue used for physical Windows devices can cover the session hosts, so there is one set of elevation rules to maintain rather than a separate admin-rights practice for virtual desktops.

If nobody acts, nothing happens: EPM is not provisioned on a session host until it is licensed and an elevation settings policy enabling it is assigned. The decision is whether to licence and pilot it, and the main risk arrives with the rules an administrator writes, because each elevated file runs with full administrative capability on the VM.

## Risk assessment

**Data exposure**
- With **Send elevation data for reporting** at its default of **Yes**, the reporting scope defaults to **Diagnostic data and all endpoint elevations**, so details of every elevation on the session host, including users' business justifications, are sent to Microsoft for Intune reports. Narrow the **Reporting scope** in the elevation settings policy if that is too much.
- *Elevate as current user* runs the elevated process in the user's own profile; Microsoft's page says this increases exposure to user-specific data. Keep it to files that fail under the default virtual account.

**Security & identity**
- An elevated file has full administrative capability on the VM. A **Require user confirmation** default response lets users elevate any file that has no rule; Microsoft recommends **Deny all requests** or **Require support approval** instead.
- Rules that trust a publisher certificate let any app signed with it elevate. Microsoft recommends a file path that standard users cannot modify, and says files on network shares are not supported in rule definitions.

**Autonomy & actions**
- *Automatic* rules elevate without any user input. Deny rules always take precedence over other rules for the same file, which gives a backstop for known risky tools.

**Change & support**
- Intune has no way to notify administrators of new support-approved requests, so somebody has to watch the **Elevation requests** tab or users on AVD wait.
- Elevation settings are device-scoped and apply to all users on the device; on a personal desktop that is normally one user, but plan the default response per host pool rather than per person.

## Cost and licensing

**Licence.** The [EPM planning page](https://learn.microsoft.com/intune/epm/deployment-planning) states that EPM "requires a subscription in addition to Microsoft Intune Plan 1 or Plan 2". The [Intune planning guide](https://learn.microsoft.com/intune/fundamentals/planning-guide) says that starting July 2026 Microsoft 365 E5 and E7 include Endpoint Privilege Management, and that for customers on other plans the Suite is available as a separate subscription. Microsoft's Dev Box guide to EPM has administrators assign **Microsoft Intune Endpoint Privilege Management** licences to users in the Microsoft 365 admin center.

**Trial.** The [advanced capabilities page](https://learn.microsoft.com/intune/fundamentals/add-ons) offers a 90-day trial for up to 250 users per tenant, one trial per capability per tenant, followed by a 30-day grace period.

**Indirect costs.** Admin time to build rules from audit data, and help-desk time to work the support-approval queue.

**Not yet published.** Microsoft has published no licensing statement specific to EPM on Azure Virtual Desktop beyond the EPM requirement above.

## Scope

- **Machines:** AVD single-session VMs, listed by Learn alongside Windows 365. For single-session, Intune supports AVD VMs running Windows Enterprise and set up as personal remote desktops.
- **Device requirements:** Microsoft Entra joined or Microsoft Entra hybrid joined; enrolled in Intune or co-managed with Configuration Manager; clear line of sight, without SSL inspection, to the EPM endpoints. EPM supports 64-bit Windows only, and the planning page lists the supported Windows 11 and Windows 10 builds.
- **Multi-session:** the planning page lists single-session VMs and does not list AVD multi-session hosts.
- **Roles:** an Intune role with the **Endpoint Privilege Management Policy Authoring** permission to build policies, and **Endpoint Privilege Management Elevation Requests** to handle approvals.
- **Clouds:** the roadmap record lists Worldwide, GCC, GCC High and DoD. The EPM planning page's cloud requirements list the public cloud, GCC High and DoD.
- **Platform:** Desktop, per the roadmap record.

## Governance guidance

### Before rollout
- Confirm which licence covers EPM in your tenant (Microsoft 365 E5 or E7 from July 2026, the Intune Suite, or the EPM add-on) and assign it to the AVD users in scope.
- Check that the target session hosts are personal, single-session, Windows Enterprise, Entra joined or hybrid joined and enrolled in Intune.
- Allow the EPM endpoints through any proxy on the AVD virtual network without SSL inspection.
- Create a custom Intune role that grants the two EPM permissions to the people who will write rules and approve requests.

### At rollout
- Assign an elevation settings policy to a pilot group of session hosts with **Default elevation response** set to **Deny all requests** or **Require support approval**.
- Build elevation rules policies from the Elevation report, with a file path standard users cannot modify, and add deny rules for tools that must never run elevated.
- Set the **Reporting scope** to the level of elevation detail your privacy review accepts.

### After rollout
- Check the **Elevation requests** tab on a schedule, since Intune sends no notification of new requests.
- Review the Elevation report for unmanaged elevations, which show users who still hold local administrator rights on the VM.
- Remove local administrator rights from AVD users once their elevation needs are covered by rules.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether EPM is enabled on targeted session hosts</strong><br><small>Group</small><br><small class="controls__note">The request body sets technologies, whose values include endpointPrivilegeManagement, and templateReference. Requires the EPM Policy Authoring permission.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Configuration settings › Endpoint Privilege Management <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default response to elevation requests for files with no rule</strong><br><small>Group</small><br><small class="controls__note">Not Configured behaves as Deny all requests. Device-scoped: applies to all users on the session host.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Configuration settings › Default elevation response <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which files may run elevated, and by which elevation type</strong><br><small>Group</small><br><small class="controls__note">The request body sets templateReference; the reference describes the endpointSecurityEndpointPrivilegeManagement family as the template family for EPM elevation rules.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Create › Configuration settings › Edit instance › Elevation type <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How much elevation data session hosts report to Microsoft</strong><br><small>Group</small><br><small class="controls__note">Shown when Send elevation data for reporting is Yes, its default; default scope is Diagnostic data and all endpoint elevations.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Configuration settings › Reporting scope <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Approval of support-approved elevation requests</strong><br><small>Tenant</small><br><small class="controls__note">Needs view and manage rights for the EPM Elevation Requests permission; admins see only requests within their scope.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Elevation requests <a href="https://learn.microsoft.com/intune/epm/manage-support-approvals" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve</code> <a href="https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which endpoint security permissions a custom Intune role grants</strong><br><small>Tenant</small><br><small class="controls__note">Grant Endpoint Privilege Management Policy Authoring and Elevation Requests. The request body sets rolePermissions. Creating roles needs Intune Service Administrator in Entra ID.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All EPM controls live in the Microsoft Intune admin center under **Endpoint security > Endpoint Privilege Management** and are assigned to groups of users or devices, which is how AVD session hosts are brought into scope. Elevation rules only take effect on devices that also have an elevation settings policy enabling EPM. Settings policies are device-scoped: two conflicting settings policies on one device make the client revert to its default behaviour, and a conflict over **Endpoint Privilege Management** itself resolves to enabled. Disabling EPM deactivates the client at the next sync and removes its components after seven days. An elevation rules policy holds up to 100 rules when built in the admin center. The Graph reference lists endpointPrivilegeManagement among a configuration policy's technologies values; the elevation request API is in /beta, which Microsoft says is subject to more frequent change. Policies, reports and requests need **Endpoint Privilege Management Policy Authoring**; approvals need view and manage rights for **Endpoint Privilege Management Elevation Requests**.

## Open questions

- Why does the roadmap record still show this item as In development with a January CY2026 target when the Learn planning page already lists AVD single-session VMs as supported? Watch the roadmap item and Message center for a status change.
- Is EPM on AVD multi-session hosts planned, given that the planning page lists only single-session VMs? Watch the EPM planning page.
- Does EPM on AVD apply in GCC, which the roadmap lists but the EPM planning page's cloud requirements do not? Watch the Intune US Government service description.
- Does an AVD user need their own EPM licence when the same person already has one for a physical PC, or does one user licence cover both? Watch the Intune licensing page.

<!-- rationale
risk: Low. EPM does nothing on a session host until an administrator licenses it and assigns an elevation settings policy; the exposure comes later, from broad automatic or user-confirmed rules.
cost: Medium. EPM needs a subscription in addition to Intune Plan 1 or Plan 2; from July 2026 Microsoft 365 E5 and E7 include it, and other plans buy the Intune Suite separately.
impact: Low. Only Intune administrators and the Azure Virtual Desktop users they target with EPM policies notice; nobody else sees a change.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; controls[0].note; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies with technologies and templateReference enables EPM on targeted session hosts. | Found: Create a new deviceManagementConfigurationPolicy object. ... technologies ... Technologies for this policy. ... templateReference ... Template reference information | Fix: Set controls[0].api to null and remove the note's claim that technologies and templateReference set enablement. This reference creates the policy object, not the enablement setting or its assignment; no EPM-specific enablement setting instance was verified. Keep the Policy Authoring permission note. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[1].api; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies sets the default response to elevation requests for files with no rule. | Found: Create a new deviceManagementConfigurationPolicy object. ... settingCount ... Number of settings ... templateReference ... Template reference information | Fix: Set controls[1].api to null: the cited operation creates a policy container and documents no property that sets Default elevation response. A separate settings operation exists, but no EPM-specific default-response setting instance was verified. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[2].api; controls[2].note; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies with templateReference determines which files run elevated and their elevation type. | Found: Create a new deviceManagementConfigurationPolicy object. ... templateReference ... Template reference information | Fix: Set controls[2].api to null and remove the note's implication that templateReference sets file identification or elevation type. The reference creates the policy container; no EPM rule setting instance was verified. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[3].api; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies sets how much elevation data session hosts report to Microsoft. | Found: Create a new deviceManagementConfigurationPolicy object. ... settingCount ... Number of settings | Fix: Set controls[3].api to null: this operation creates a policy container, with no documented property selecting Reporting scope. A separate settings operation exists, but no EPM-specific reporting setting instance was verified. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] Risk assessment: Autonomy & actions; Governance guidance: At rollout / applicability: Deny rules always take precedence and provide a backstop for tools that must never run elevated. | Found: Allow child processes to run elevated ... rule evaluation for the child process is skipped, including deny rules. This means a child process may run elevated even when an explicit deny rule exists for that process. | Fix: Replace the risk sentence with 'Deny rules take precedence when EPM evaluates rules for a file, but allowing child processes to run elevated skips that evaluation, including deny rules.' Replace the checklist clause 'add deny rules for tools that must never run elevated' with 'add deny rules for tools whose direct EPM elevation must be blocked'. | Source: https://learn.microsoft.com/intune/epm/create-elevation-rules
- [contradicted, blocker] Scope: Device requirements / availability: The planning page lists supported Windows 11 and Windows 10 builds without qualifying Windows 10 support. | Found: On October 14, 2025, Windows 10 reached end of support ... Windows 10 is an allowed version in Intune ... functionality won't be guaranteed and can vary. | Fix: Replace 'the planning page lists the supported Windows 11 and Windows 10 builds' with 'the planning page lists eligible Windows 11 and Windows 10 builds, but says Windows 10 reached end of support on October 14, 2025 and its functionality is not guaranteed and can vary'. | Source: https://learn.microsoft.com/intune/epm/deployment-planning
- [contradicted, blocker] Governance controls: opening sentence / admin-path: All EPM controls live under Endpoint security > Endpoint Privilege Management. | Found: In the Microsoft Intune admin center, choose Tenant administration > Roles > All roles > Create. | Fix: Replace 'All EPM controls live in the Microsoft Intune admin center under Endpoint security > Endpoint Privilege Management' with 'EPM policies are managed in the Microsoft Intune admin center under Endpoint security > Endpoint Privilege Management'. The page's own RBAC control is elsewhere. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role
- [contradicted, blocker] Governance controls: opening sentence / applicability: All EPM controls are assigned to groups of users or devices. | Found: Requests that are submitted require Intune administrators to approve the request on a case-by-case basis. | Fix: Narrow the opening sentence to 'EPM policies are managed in the Microsoft Intune admin center under Endpoint security > Endpoint Privilege Management and can be assigned to groups of users or devices, which is how AVD session hosts are brought into scope.' Group assignment describes policies, not approval decisions or every control. | Source: https://learn.microsoft.com/intune/epm/manage-support-approvals
- [contradicted, blocker] Governance controls: final sentence / role: Policies, reports and requests all require Endpoint Privilege Management Policy Authoring permission. | Found: only Intune administrators who have the following role-based access control (RBAC) permissions in Intune can view and manage elevation requests: ... Endpoint Privilege Management Elevation Requests | Fix: Replace the final sentence with 'Policies and reports need Endpoint Privilege Management Policy Authoring; reviewing and approving elevation requests needs view and manage rights for Endpoint Privilege Management Elevation Requests.' Do not present Policy Authoring as the request permission. | Source: https://learn.microsoft.com/intune/epm/manage-support-approvals
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Intune path reaches the Endpoint Privilege Management enablement setting. | Found: On Basics, enter the following properties: ... On Configuration settings ... Endpoint Privilege Management: Set to Enabled (default). | Fix: Use 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Endpoint Privilege Management'. Basics is a pass-through page for entering the policy name. | Source: https://learn.microsoft.com/intune/epm/manage-elevation-settings
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Intune path reaches Default elevation response. | Found: On Basics, enter the following properties: ... On Configuration settings ... Default elevation response: Configure how this device manages elevation requests for files that don't match a rule | Fix: Use 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Default elevation response'. | Source: https://learn.microsoft.com/intune/epm/manage-elevation-settings
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed Intune path reaches Elevation type in an elevation rules policy. | Found: On Basics ... On Configuration settings, add a rule ... select Edit instance to open its Rule properties page ... Elevation conditions ... Elevation type | Fix: Use 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Rule properties > Elevation conditions > Elevation type'. The omitted items are pass-through pages or headings. | Source: https://learn.microsoft.com/intune/epm/create-elevation-rules
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The printed Intune path reaches Reporting scope. | Found: On Basics ... On Configuration settings ... Send elevation data for reporting: By default, this behavior is set to Yes. When set to yes, you can then configure a Reporting scope. | Fix: Use 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Reporting scope'. Retain the note that this setting is shown when Send elevation data for reporting is Yes. | Source: https://learn.microsoft.com/intune/epm/manage-elevation-settings
- [supported, minor] controls[4].ui; Governance controls table; Governance guidance / admin-path: Endpoint security > Endpoint Privilege Management > Elevation requests is the UI location for support-approved request approval. | Found: go to Endpoint security > Endpoint Privilege Management > Elevation requests tab. ... Selecting a row opens that entries elevation request properties ... they can select Approve or Deny. | Fix: For the approval control use 'Endpoint security > Endpoint Privilege Management > Elevation requests > request > Approve'. The existing path correctly reaches the requests list but stops before the approval control. | Source: https://learn.microsoft.com/intune/epm/manage-support-approvals
- [supported, minor] Risk assessment: Security & identity / behaviour: Rules that trust a publisher certificate let any application signed with it elevate. | Found: How certificate rules can allow any app signed by that certificate to elevate. Exercise caution for vendors who might sign all their apps with the same certificate. | Fix: Replace with 'Broad certificate rules can allow any app signed by that certificate to elevate.' The source describes a risk of broad rules, not an unconditional property of every rule that includes a certificate. | Source: https://learn.microsoft.com/intune/epm/deployment-planning
- [contradicted, minor] Governance guidance: At rollout and After rollout / consistency: The checklist directs readers to build rules from and review the Elevation report, but the controls table has no reporting-access row. | Found: Build elevation rules policies from the Elevation report ... Review the Elevation report for unmanaged elevations ... The six table rows cover enablement, default response, rules, reporting scope, approvals and role creation, not report access. | Fix: Remove the checklist phrases 'from the Elevation report' and the bullet 'Review the Elevation report for unmanaged elevations, which show users who still hold local administrator rights on the VM.' Those reporting-access steps have no corresponding control row.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist tells administrators to assign EPM licences, but the table contains no licence-assignment control. | Found: Confirm which licence covers EPM in your tenant ... and assign it to the AVD users in scope. ... The controls table contains no licence-assignment row. | Fix: Remove 'and assign it to the AVD users in scope' from the checklist bullet. Keep the advice to confirm the applicable licence; do not add a new control row as part of this correction.
-->
