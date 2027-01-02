---
title: "Microsoft Intune: enrollment time grouping for iOS/iPadOS automated device enrollment"
slug: "microsoft-intune-enrollment-time-grouping-for-ios-ipados-automated-device-enrollment"
roadmapId: 406907
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune can add iPhones and iPads to a chosen static Entra security group while they enrol through ADE, so the group's apps and policies arrive during setup. It is optional per new enrollment policy and needs admin setup."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Intune licensing page requires an Intune licence for any user or device that benefits from the service, and lists device-only licences for Apple ADE without user affinity. No separate licence or price for enrollment time grouping is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["intune","ios","automated-device-enrollment","enrollment-time-grouping","intune-rbac","device-onboarding","entra-id","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 406907"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=406907"
    kind: "roadmap"
  - title: "Enrollment time grouping in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping"
    kind: "learn"
  - title: "Set up automated device enrollment for iOS/iPadOS"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-ios"
    kind: "learn"
  - title: "Overview of automated device enrollment for Apple devices"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/overview-automated-enrollment-apple"
    kind: "learn"
  - title: "What's new in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Create a custom role in Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Assign Microsoft Intune roles for role-based access control"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    kind: "learn"
  - title: "Static Entra security group that devices join during iOS/iPadOS ADE enrollment (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-setenrollmenttimedevicemembershiptarget?view=graph-rest-beta"
    kind: "learn"
  - title: "Removing the enrollment time group from an existing enrollment policy (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-clearenrollmenttimedevicemembershiptarget?view=graph-rest-beta"
    kind: "learn"
  - title: "Which custom Intune roles may set enrollment time grouping (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which groups an administrator can select for enrollment time grouping (scope groups) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Intune Provisioning Client as owner of the enrollment time group (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0"
    kind: "learn"
  - title: "Report of devices that failed to join the enrollment time group (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-reporting-devicemanagementreports-retrieveenrollmenttimegroupingfailurereport?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-intune-new-enrollment-policies-experience-for-ios-ipados-ade","licensing"]
controls:
  - governs: "Static Entra security group that devices join during iOS/iPadOS ADE enrollment"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Enrollment > Apple mobile > Enrollment program tokens > token > Enrollment policies > Create policy > iOS/iPadOS > Basics > Device group"
      docs: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-ios"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/setEnrollmentTimeDeviceMembershipTarget"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-setenrollmenttimedevicemembershiptarget?view=graph-rest-beta"
    note: "Per enrollment policy. The request body sets enrollmentTimeDeviceMembershipTargets. Graph permission DeviceManagementConfiguration.ReadWrite.All; beta API."
  - governs: "Removing the enrollment time group from an existing enrollment policy"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/clearEnrollmentTimeDeviceMembershipTarget"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-clearenrollmenttimedevicemembershiptarget?view=graph-rest-beta"
    note: "Known issue: the Remove option isn't available when editing a policy. Other workaround: delete the policy and create a new one."
  - governs: "Which custom Intune roles may set enrollment time grouping"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Permission: Enrollment programs > Enrollment time device membership assignment. The request body sets rolePermissions."
  - governs: "Which groups an administrator can select for enrollment time grouping (scope groups)"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > role > Assignments > + Assign > Basics > Admin Groups > Add groups > group > Scope (Groups)"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    note: "The request body sets resourceScopes. Role: Intune Role Administrator, or a custom role with Roles > Assign, Create, Delete, Read and Update, and Organization > Read."
  - governs: "Intune Provisioning Client as owner of the enrollment time group"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Groups > All groups > New group > Owners"
      docs: "https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{id}/owners/$ref"
      docs: "https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0"
    note: "Service principal AppId f1346770-5b25-470b-88bd-d5744ab7952c. Needs Group Administrator, the owners/update permission, or existing ownership. The request body sets @odata.id to the servicePrincipal object to add as owner."
  - governs: "Report of devices that failed to join the enrollment time group"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Monitor > Enrollment time grouping failures"
      docs: "https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/reports/retrieveEnrollmentTimeGroupingFailureReport"
      docs: "https://learn.microsoft.com/graph/api/intune-reporting-devicemanagementreports-retrieveenrollmenttimegroupingfailurereport?view=graph-rest-beta"
    note: "Shows failures only; updates can take up to 20 minutes. Needs Microsoft.Intune/ManagedDevices/Read."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-11-30"
    note: "New briefing: covers the Device group setting, its Graph actions, RBAC prerequisites and failure report; Learn reports general availability in June 2026 while the roadmap still says In development."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the role needed to manage scope-group role assignments (Organization > Read is also required), noted the add-owner request body, cited the ADE overview and dropped an unsupported checklist step."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 76 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 71 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 79 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 77
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "032dba6fa51b0211a487f178f764adc9"
---

## What's changing

Microsoft Intune lets an administrator name one static Microsoft Entra security group in an iOS/iPadOS automated device enrollment (ADE) policy, so that each device joins that group while it enrols rather than afterwards. ADE is the route for enrolling company-owned devices bought through Apple Business or Apple School Manager. Apps and policies assigned to the group can then reach the device during setup. The Learn page says that without enrollment time grouping, devices are grouped after enrollment from inventory properties and group tags, and that it can take up to 8 hours after enrollment for devices to receive all apps and policies.

The group is chosen on the **Device group** tab of a new iOS/iPadOS enrollment policy, which Learn describes as optional. Only static Microsoft Entra security groups can be selected, one per enrollment policy, and the Intune Provisioning Client service principal must be added as an owner of the group. Enrollment time grouping applies only to new device enrollments: devices already enrolled are not affected, and later changes to a policy's group settings do not apply to devices already enrolled with that policy. The roadmap item states that it will only be part of new iOS/iPadOS enrollment policies, which Learn places under **Enrollment program tokens > Enrollment policies**; the older **Profiles** experience will eventually be retired and won't receive new features. See [the new enrollment policies experience](/features/microsoft-intune-new-enrollment-policies-experience-for-ios-ipados-ade/).

The roadmap record lists the item as In development, targeted for General Availability in January CY2026, for Worldwide, GCC, GCC High and DoD. Microsoft Learn's What's new in Microsoft Intune (week of June 15, 2026) states that enrollment time grouping is now generally available for Apple ADE on iOS/iPadOS and macOS. The sources also differ on clouds: the Learn page says enrollment time grouping for Apple ADE policies isn't available in some sovereign cloud environments, including Azure operated by 21Vianet and Azure Government.

## Why it matters

For organisations that ship iPhones and iPads straight to staff or into shared use, this decides whether a device is ready when setup finishes or some hours later. Learn says that once setup completes and the user reaches the home screen, all targeted apps and policies should already be on the device or installing. Learn describes the group as an optional setting in the enrollment policy, so ADE enrollments carry on as today until an administrator selects one.

The trade-off is a new dependency on one static group per policy. Whatever is assigned to that group, restrictive configuration included, now lands during setup, so the group's assignments need the same care as the enrollment policy itself. Learn warns that a device which fails to join the group during enrollment might have configuration changed or removed afterwards, and the only report covering this lists failures. Plan for someone to own those groups and watch that report.

## Risk assessment

**Data exposure**
- No new data source: the feature changes when a device joins a group, and therefore when the apps and policies assigned to that group arrive. A device enrolled through the wrong policy receives that policy's group assignments during setup, so check what is assigned to each group before naming it.

**Security & identity**
- The static group must have the Intune Provisioning Client (AppId f1346770-5b25-470b-88bd-d5744ab7952c) as an owner. Microsoft Graph describes group owners as the users or service principals allowed to modify the group object.
- Adding that owner needs the Microsoft Entra Group Administrator role, the microsoft.directory/groups/owners/update permission, or existing ownership of the group, per the Learn page.
- Selecting the group needs the *enrollment time device membership assignment* permission in a custom Intune role, and administrators can only add groups authorised in the scope group for their Intune role.

**Autonomy & actions**
- Intune adds each device enrolling under the policy to the group. If a device is later removed from the group, Learn says Intune reevaluates policy configurations and forces the device to check in.

**Change & support**
- Failures to join the group appear in the **Enrollment time grouping failures** report, which shows only failures and can take up to 20 minutes to update.
- Known issue: when editing an existing policy under **Enrollment policies**, the **Remove** option for the group isn't available. Learn's workarounds are deleting and re-creating the policy, or a Microsoft Graph call (second row of the controls table).
- Tenants in GCC High or DoD should confirm availability before planning on it, because Learn excludes Azure Government while the roadmap lists those clouds.

## Cost and licensing

**Licence.** Microsoft's [Intune licensing page](https://learn.microsoft.com/intune/fundamentals/licensing) says an Intune licence is required for any user or device that benefits directly or indirectly from the Intune service, and that most organisations get Intune as part of a Microsoft 365 bundle. The same page lists Apple Device Enrollment Program without user affinity among the enrollment methods to which device-only licences apply. The Graph reference pages note that the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

**Meter and price.** Neither the licensing page nor the [enrollment time grouping page](https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping) names a separate licence, plan, price or meter for enrollment time grouping at the time of writing (November 2026).

**Indirect costs.** Admin time to create a static group per enrollment policy, add the service principal as owner, extend custom Intune roles and their scope groups, and monitor the failure report. Because the roadmap item limits the feature to new enrollment policies, devices covered by older profiles need a new policy before they can use it.

## Scope

- **Devices:** new or wiped iOS/iPadOS devices purchased from Apple Business or Apple School Manager and enrolled through ADE. The record lists the iOS platform. Learn documents enrollment time grouping separately for macOS, tvOS, visionOS, Android Enterprise and Windows Autopilot device preparation; those are outside this item.
- **Policies:** new iOS/iPadOS enrollment policies under **Enrollment policies**; one static security group per policy. Learn gives a limit of 1,000 enrollment policies per enrollment token.
- **Roles:** the *enrollment time device membership assignment* permission (under **Enrollment programs**) in a custom Intune role to set the group; Microsoft Entra Group Administrator, or an existing group owner, to add the service principal as owner; the *Microsoft.Intune/ManagedDevices/Read* permission to view the failure report.
- **Prerequisites:** access to Apple Business or Apple School Manager, an active Apple token and an Apple MDM push certificate in Intune.
- **Clouds:** the record lists Worldwide, GCC, GCC High and DoD; Learn says the feature isn't available for Apple ADE policies in Azure Government or Azure operated by 21Vianet.
- **Status:** In development on the roadmap, target January CY2026; generally available according to Learn's What's new for the week of June 15, 2026.

## Governance guidance

### Before rollout
- Create a static Microsoft Entra security group (membership type Assigned) for each iOS/iPadOS enrollment policy that will use the feature, and add the Intune Provisioning Client as owner; a Group Administrator or an existing owner does this.
- Add the *Enrollment time device membership assignment* permission under **Enrollment programs** to the custom Intune role your enrollment administrators hold.
- Add each enrollment time group to the **Scope (Groups)** of those administrators' role assignment so the group appears on the **Device group** tab.

### At rollout
- Create the new iOS/iPadOS policy under **Enrollment program tokens > Enrollment policies** and select the group on the **Device group** tab.
- Enrol a wiped test device and check that targeted apps and policies are installed or installing when it reaches the home screen.

### After rollout
- Check **Devices > Monitor > Enrollment time grouping failures** regularly, or poll it through the Graph report action in the controls table.
- Remove a group from a policy with the Graph clear action, or by deleting and re-creating the policy, while the **Remove** option is unavailable in the editor.
- Confirm that devices removed from the group check in and pick up the configuration you expect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Static Entra security group that devices join during iOS/iPadOS ADE enrollment</strong><br><small class="controls__note">Per enrollment policy. The request body sets enrollmentTimeDeviceMembershipTargets. Graph permission DeviceManagementConfiguration.ReadWrite.All; beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Enrollment › Apple mobile › Enrollment program tokens › token › Enrollment policies › Create policy › iOS/iPadOS › Basics › Device group <a href="https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/setEnrollmentTimeDeviceMembershipTarget</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-setenrollmenttimedevicemembershiptarget?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing the enrollment time group from an existing enrollment policy</strong><br><small class="controls__note">Known issue: the Remove option isn't available when editing a policy. Other workaround: delete the policy and create a new one.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/clearEnrollmentTimeDeviceMembershipTarget</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-clearenrollmenttimedevicemembershiptarget?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which custom Intune roles may set enrollment time grouping</strong><br><small>Tenant</small><br><small class="controls__note">Permission: Enrollment programs &gt; Enrollment time device membership assignment. The request body sets rolePermissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups an administrator can select for enrollment time grouping (scope groups)</strong><br><small>Group</small><br><small class="controls__note">The request body sets resourceScopes. Role: Intune Role Administrator, or a custom role with Roles &gt; Assign, Create, Delete, Read and Update, and Organization &gt; Read.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › role › Assignments › + Assign › Basics › Admin Groups › Add groups › group › Scope (Groups) <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Intune Provisioning Client as owner of the enrollment time group</strong><br><small>Group</small><br><small class="controls__note">Service principal AppId f1346770-5b25-470b-88bd-d5744ab7952c. Needs Group Administrator, the owners/update permission, or existing ownership. The request body sets @odata.id to the servicePrincipal object to add as owner.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Groups › All groups › New group › Owners <a href="https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{id}/owners/$ref</code> <a href="https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Report of devices that failed to join the enrollment time group</strong><br><small>Tenant</small><br><small class="controls__note">Shows failures only; updates can take up to 20 minutes. Needs Microsoft.Intune/ManagedDevices/Read.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Monitor › Enrollment time grouping failures <a href="https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/reports/retrieveEnrollmentTimeGroupingFailureReport</code> <a href="https://learn.microsoft.com/graph/api/intune-reporting-devicemanagementreports-retrieveenrollmenttimegroupingfailurereport?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Setting the group in the portal needs both the custom-role permission and the group in the administrator's **Scope (Groups)**; either one alone is not enough.
- Adding the service principal as owner is a Microsoft Entra change made outside Intune RBAC. The Graph add-owners reference lists Groups Administrator and Intune Administrator among the roles that can modify owners of security groups.
- The enrollment time grouping Graph actions are in the beta endpoint. The Learn page prints the removal workaround as a DELETE request, while the Graph reference documents clearEnrollmentTimeDeviceMembershipTarget as a POST; the table follows the reference.
- Viewing the failure report needs the *Microsoft.Intune/ManagedDevices/Read* RBAC permission.

## Open questions

- Is enrollment time grouping for iOS/iPadOS ADE available to GCC, GCC High and DoD tenants, given that the roadmap lists them and Learn excludes Azure Government? Watch the note on the Learn page and Message center.
- When will the **Remove** option for the group be fixed in the Enrollment policies editor? Watch the known issues on the Learn page.
- Does Intune retry adding a device that failed to join the group, or must an administrator add it by hand? Watch the reporting section of the Learn page.
- When will the older **Profiles** experience be retired, and what happens to devices still assigned to profiles created there? Watch the Intune What's new page.

<!-- rationale
risk: Low. Nothing changes until an admin selects a static group in a new iOS/iPadOS enrollment policy; the exposure is that the group's apps and policies land during setup, and a device that fails to join may lose configuration.
cost: Low. Covered by the Intune licence the devices already need; Microsoft publishes no separate licence, price or meter for it, so the cost is admin time for groups, roles and monitoring.
impact: Low. Enrollment administrators configure it; device users notice only faster setup on devices enrolled through a policy that uses it.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The only report covering enrollment time grouping lists failures. | Found: Searched: Intune enrollment time grouping only report successful enrollment reports. Read setup-time-grouping, retrieveEnrollmentTimeGroupingFailureReport, and Intune Reports search excerpts; none establishes that no other report covers grouping. | Fix: Replace 'the only report covering this lists failures' with 'the Enrollment time grouping failures report lists only failures'.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Enrollment time grouping introduces no new data source. | Found: Searched: Intune enrollment time grouping new data source privacy data sources. Read setup-time-grouping, setup-automated-ios, and privacy/data-collection search excerpts; none establishes the absence of new data sources for ETG. | Fix: Remove 'No new data source:' and retain 'The feature changes when a device joins a group, and therefore when the apps and policies assigned to that group arrive.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Tenant administration > Roles > All roles > Create > Basics > Permissions reaches the custom role permission choices. | Found: choose Tenant administration > Roles > All roles > Create. ... On the Basics page ... On the Permissions page, choose the permissions you want to use with this role. | Fix: Complete the path and table rendering to 'Tenant administration > Roles > All roles > Create > Basics > Permissions > Enrollment programs > Enrollment time device membership assignment'. The cited custom-role page lists this permission. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role
- [supported, minor] controls[3].note; Governance controls table / role: Managing role assignments requires Intune Role Administrator or a custom role with Roles Assign, Create, Delete, Read and Update, plus Organization Read. | Found: The Intune built-in role of Intune Role Administrator. Least privileged built-in role ... Roles: Assign; Create; Delete; Read; Update ... Organization: Read | Fix: Retain the requirement and append: 'Microsoft documentation differs: Create a custom role in Intune says creating, editing or assigning roles requires the Microsoft Entra Intune Service Administrator role (https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role).' | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role
- [supported, minor] controls[4].ui; Governance controls table / admin-path: Groups > All groups > New group > Owners reaches the group-owner field in the Intune admin center. | Found: Go to Groups. ... Select All groups, and then select New group. ... Owners: Select the No owners selected link. ... On the Add owners screen that opens, add the Intune Provisioning Client as owner: | Fix: Complete the path and table rendering to 'Groups > All groups > New group > Owners > No owners selected > Add owners > Intune Provisioning Client', as documented at https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping. Retain the AppId in the note. | Source: https://learn.microsoft.com/intune/device-enrollment/setup-time-grouping
-->
