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
  - title: "Create deviceManagementConfigurationPolicy"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    kind: "docs"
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
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Endpoint Privilege Management"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Requires the EPM Policy Authoring permission."
  - governs: "Default response to elevation requests for files with no rule"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Default elevation response"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Not Configured behaves as Deny all requests. Device-scoped: applies to all users on the session host."
  - governs: "Which files may run elevated, and by which elevation type"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Rule properties > Elevation conditions > Elevation type"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api: null
  - governs: "How much elevation data session hosts report to Microsoft"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Reporting scope"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Shown when Send elevation data for reporting is Yes, its default; default scope is Diagnostic data and all endpoint elevations."
  - governs: "Approval of support-approved elevation requests"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Elevation requests > request > Approve"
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
  - date: "2026-11-30"
    note: "Corrected after the independent check: removed unsupported Graph calls for EPM policy settings, noted that child-process elevation skips deny rules, qualified Windows 10 support and narrowed the role and scope statements."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 95 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 95
  confirmed: 93
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "81abc689914a2e7020ba3d852faeefa3"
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
- Broad certificate rules can allow any app signed by that certificate to elevate. Microsoft recommends a file path that standard users cannot modify, and says files on network shares are not supported in rule definitions.

**Autonomy & actions**
- *Automatic* rules elevate without any user input. Deny rules take precedence when EPM evaluates rules for a file, but allowing child processes to run elevated skips that evaluation, including deny rules.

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
- **Device requirements:** Microsoft Entra joined or Microsoft Entra hybrid joined; enrolled in Intune or co-managed with Configuration Manager; clear line of sight, without SSL inspection, to the EPM endpoints. EPM supports 64-bit Windows only, and the planning page lists eligible Windows 11 and Windows 10 builds, but says Windows 10 reached end of support on October 14, 2025 and its functionality is not guaranteed and can vary.
- **Multi-session:** the planning page lists single-session VMs and does not list AVD multi-session hosts.
- **Roles:** an Intune role with the **Endpoint Privilege Management Policy Authoring** permission to build policies, and **Endpoint Privilege Management Elevation Requests** to handle approvals.
- **Clouds:** the roadmap record lists Worldwide, GCC, GCC High and DoD. The EPM planning page's cloud requirements list the public cloud, GCC High and DoD.
- **Platform:** Desktop, per the roadmap record.

## Governance guidance

### Before rollout
- Confirm which licence covers EPM in your tenant (Microsoft 365 E5 or E7 from July 2026, the Intune Suite, or the EPM add-on).
- Check that the target session hosts are personal, single-session, Windows Enterprise, Entra joined or hybrid joined and enrolled in Intune.
- Allow the EPM endpoints through any proxy on the AVD virtual network without SSL inspection.
- Create a custom Intune role that grants the two EPM permissions to the people who will write rules and approve requests.

### At rollout
- Assign an elevation settings policy to a pilot group of session hosts with **Default elevation response** set to **Deny all requests** or **Require support approval**.
- Build elevation rules policies with a file path standard users cannot modify, and add deny rules for tools whose direct EPM elevation must be blocked.
- Set the **Reporting scope** to the level of elevation detail your privacy review accepts.

### After rollout
- Check the **Elevation requests** tab on a schedule, since Intune sends no notification of new requests.
- Remove local administrator rights from AVD users once their elevation needs are covered by rules.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether EPM is enabled on targeted session hosts</strong><br><small>Group</small><br><small class="controls__note">Requires the EPM Policy Authoring permission.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Endpoint Privilege Management <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default response to elevation requests for files with no rule</strong><br><small>Group</small><br><small class="controls__note">Not Configured behaves as Deny all requests. Device-scoped: applies to all users on the session host.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Default elevation response <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which files may run elevated, and by which elevation type</strong><br><small>Group</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Create › Basics › Configuration settings › Edit instance › Rule properties › Elevation conditions › Elevation type <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How much elevation data session hosts report to Microsoft</strong><br><small>Group</small><br><small class="controls__note">Shown when Send elevation data for reporting is Yes, its default; default scope is Diagnostic data and all endpoint elevations.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Reporting scope <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Approval of support-approved elevation requests</strong><br><small>Tenant</small><br><small class="controls__note">Needs view and manage rights for the EPM Elevation Requests permission; admins see only requests within their scope.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Elevation requests › request › Approve <a href="https://learn.microsoft.com/intune/epm/manage-support-approvals" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve</code> <a href="https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which endpoint security permissions a custom Intune role grants</strong><br><small>Tenant</small><br><small class="controls__note">Grant Endpoint Privilege Management Policy Authoring and Elevation Requests. The request body sets rolePermissions. Creating roles needs Intune Service Administrator in Entra ID.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

EPM policies are managed in the Microsoft Intune admin center under **Endpoint security > Endpoint Privilege Management** and can be assigned to groups of users or devices, which is how AVD session hosts are brought into scope. Elevation rules only take effect on devices that also have an elevation settings policy enabling EPM. Settings policies are device-scoped: two conflicting settings policies on one device make the client revert to its default behaviour, and a conflict over **Endpoint Privilege Management** itself resolves to enabled. Disabling EPM deactivates the client at the next sync and removes its components after seven days. An elevation rules policy holds up to 100 rules when built in the admin center. The Graph reference lists endpointPrivilegeManagement among a configuration policy's technologies values; the elevation request API is in /beta, which Microsoft says is subject to more frequent change. Policies and reports need **Endpoint Privilege Management Policy Authoring**; reviewing and approving elevation requests needs view and manage rights for **Endpoint Privilege Management Elevation Requests**.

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

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: The all-endpoint-elevations scope sends details of every elevation on the session host to Microsoft. | Found: data about *all* elevations happening on the endpoint. The device reports diagnostic data and details about all file elevations that EPM facilitates. | Fix: Add: 'The same settings page's creation steps describe this scope more narrowly as all file elevations that EPM facilitates; the data-collection reference describes all endpoint elevations.' Add https://learn.microsoft.com/intune/epm/ref-data-collection to sources. | Source: https://learn.microsoft.com/intune/epm/manage-elevation-settings
- [supported, minor] Risk assessment: Data exposure / behaviour: Collected elevation usage data includes business justifications supplied by users. | Found: Justification string (if provided) provided by the user when completing the elevation | Fix: Add https://learn.microsoft.com/intune/epm/ref-data-collection to sources for the collected justification data. | Source: https://learn.microsoft.com/intune/epm/ref-data-collection
- [supported, minor] Risk assessment: Change & support / behaviour: An AVD personal desktop normally serves one assigned user. | Found: Personal desktops have one-to-one mapping, which means a single user can only be assigned to a single personal desktop. Every time the user signs in, their user session is directed to their assigned personal desktop session host. | Fix: Add https://learn.microsoft.com/azure/virtual-desktop/configure-host-pool-personal-desktop-assignment-type to sources for the personal-desktop user mapping. | Source: https://learn.microsoft.com/azure/virtual-desktop/configure-host-pool-personal-desktop-assignment-type
- [supported, minor] Scope: Clouds; Open questions: GCC / availability: The EPM planning page names public cloud, GCC High and DoD without naming GCC separately. | Found: Public cloud > - Sovereign cloud environments: >     - U.S. Government Community Cloud (GCC) High >     - U.S. Department of Defense (DoD) | Fix: Remove the GCC open question and add to Scope: 'Intune GCC uses the commercial service instance; Microsoft does not operate a separate Intune GCC instance.' Cite https://learn.microsoft.com/intune/fundamentals/government-service, which states 'GCC is the same instance as Microsoft Intune in the commercial space.' | Source: https://learn.microsoft.com/intune/epm/deployment-planning
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist directs administrators to configure proxy access to EPM endpoints, but the controls table has no network-access row. | Found: Allow the EPM endpoints through any proxy on the AVD virtual network without SSL inspection. The table contains only EPM enablement, default response, file rules, reporting, approvals and custom roles. | Fix: Remove the Before rollout bullet 'Allow the EPM endpoints through any proxy on the AVD virtual network without SSL inspection' to reconcile the checklist with the existing controls table; retain the connectivity prerequisite in Scope.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist directs administrators to remove local administrator rights, but the controls table has no local-administrator-membership row. | Found: Remove local administrator rights from AVD users once their elevation needs are covered by rules. The table contains only EPM enablement, default response, file rules, reporting, approvals and custom roles. | Fix: Remove the After rollout bullet 'Remove local administrator rights from AVD users once their elevation needs are covered by rules' to reconcile the checklist with the existing controls table.
-->
