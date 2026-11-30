---
title: "Microsoft Intune: assignment filters for Apple declarative device management (DDM) policies"
slug: "microsoft-intune-assignment-filters-support-for-apple-declarative-device-management-ddm"
roadmapId: 536575
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune administrators can add include or exclude assignment filters when assigning Apple DDM settings catalog policies to iOS/iPadOS and macOS devices. Nothing changes until an administrator adds a filter."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Intune licensing page says an Intune licence is required for any user or device that benefits from the service. The assignment filters page names no Intune Plan 2 or Intune Suite requirement, and no price specific to this feature is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["intune","ios","macos","settings-catalog","assignment-filters","declarative-device-management","gcc","gcc-high","dod"]
sources:
  - title: "List of platforms, policies, and app types supported by assignment filters in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/filters/ref-supported-workloads"
    kind: "learn"
  - title: "Use assignment filters to assign your apps, policies, and profiles in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/filters/overview"
    kind: "learn"
  - title: "Create a policy using settings catalog in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "What's new in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 536575"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536575"
    kind: "roadmap"
  - title: "Which devices in an assigned group receive an Apple DDM settings catalog policy (include or exclude filter) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/new-mgbetadevicemanagementconfigurationpolicyassignment?view=graph-powershell-beta"
    kind: "learn"
  - title: "Which iOS/iPadOS or macOS devices a filter matches (platform and rule) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Which policies and groups use a filter, and in which mode (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-get?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-intune-new-enrollment-policies-experience-for-ios-ipados-ade","microsoft-intune-macos-custom-compliance"]
controls:
  - governs: "Which devices in an assigned group receive an Apple DDM settings catalog policy (include or exclude filter)"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > platform > Settings catalog > Create > Assignments > Edit filter"
      docs: "https://learn.microsoft.com/intune/fundamentals/filters/overview"
    api:
      kind: "powershell"
      call: "New-MgBetaDeviceManagementConfigurationPolicyAssignment -DeviceManagementConfigurationPolicyId <string> -Target <IMicrosoftGraphDeviceAndAppManagementAssignmentTarget>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/new-mgbetadevicemanagementconfigurationpolicyassignment?view=graph-powershell-beta"
    note: "Target carries DeviceAndAppManagementAssignmentFilterId and DeviceAndAppManagementAssignmentFilterType. For an existing policy, open it and go to Properties > Assignments > Edit."
  - governs: "Which iOS/iPadOS or macOS devices a filter matches (platform and rule)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Assignment filters > Create > Managed devices > Basics > Rules"
      docs: "https://learn.microsoft.com/intune/fundamentals/filters/overview"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/assignmentFilters"
      docs: "https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-create?view=graph-rest-beta"
    note: "The request body sets platform (iOS or macOS) and rule. Up to 200 filters per tenant, 3,072 characters each."
  - governs: "Which policies and groups use a filter, and in which mode"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Assignment filters > filter > Associated Assignments"
      docs: "https://learn.microsoft.com/intune/fundamentals/filters/overview"
    api:
      kind: "graph"
      call: "GET /beta/deviceManagement/assignmentFilters/{deviceAndAppManagementAssignmentFilterId}"
      docs: "https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-get?view=graph-rest-beta"
    note: "The filter's payloads property lists its associated assignments."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-12-05T23:45:06"
changes:
  - date: "2026-11-30"
    note: "New briefing: Learn already lists Settings catalog (DDM) as filter-capable while the roadmap item remains In development; adds filter and assignment controls with Graph calls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "3cad6cab97cd39ff130df93150a7ef5a"
---

## What's changing

Microsoft plans to let Intune administrators use assignment filters when they target Apple declarative device management (DDM) policies. DDM is Apple's declarative management protocol; in Intune it is built into the settings catalog, and on iOS/iPadOS it covers areas such as software updates (**Declarative Device Management > Software Update**) and Safari.

An assignment filter is a reusable rule on device properties, such as OS version, model or ownership. When a policy is assigned to a group, the administrator can add a filter in include mode (only matching devices get the policy) or exclude mode (matching devices do not). Intune evaluates the filter when the device enrols, checks in, or at any other time a policy evaluates. If no filter is chosen, every targeted user or device receives the policy, so DDM policies keep reaching their whole assigned groups until an administrator adds a filter.

The roadmap item is **In development** with a target of **January CY2026**, for general availability, on iOS and Mac, in Worldwide, GCC, GCC High and DoD. Microsoft Learn already goes further: the list of workloads that support assignment filters marks **Settings catalog (DDM)** as supported for both iOS/iPadOS and macOS (November 2026). The settings catalog page's assignment step still mentions **Edit filter** only for Android policies. Check the option in your own tenant before relying on it.

## Why it matters

The settings catalog uses DDM to install Apple software updates, so filters matter most there: one assigned group can be split by device properties, for example by OS version, instead of staging each ring through its own group. Microsoft made the `operatingSystemVersion` filter property generally available in August 2026, and its notes give piloting on a newer build as an example.

The risk is a filter that matches the wrong devices. An exclude filter that is too broad quietly takes a passcode, restriction or update policy away from devices still in the assigned group. If nobody acts, nothing changes: unfiltered assignments keep reaching every targeted device.

## Risk assessment

**Data exposure**
- No change: filters decide which devices get a policy and read device properties Intune already holds.

**Security & identity**
- A filter in **Exclude filtered devices in assignment** mode stops matching devices from receiving the policy. A wrong rule on a DDM passcode or software update policy leaves those devices outside the baseline while they still appear in the assigned group. Preview matching devices and check the filter's **Associated Assignments** tab before saving a change.
- Filters for managed devices apply only to devices enrolled in Intune.

**Autonomy & actions**
- No change: filters act only at policy evaluation, on rules an administrator writes.

**Change & support**
- Help desk staff need to know that a device in the right group can still miss a DDM policy because of a filter.
- A tenant can have up to 200 assignment filters, each limited to 3,072 characters. Filters reused across many workloads use up that allowance.
- A filter cannot be deleted while it is used in any policy assignment.

## Cost and licensing

- **Licence:** Microsoft's [Intune licensing page](https://learn.microsoft.com/intune/fundamentals/licensing) states that an Intune licence is required for any user or device that benefits directly or indirectly from the service, including access through a Microsoft API. The [assignment filters page](https://learn.microsoft.com/intune/fundamentals/filters/overview) names no Intune Plan 2 or Intune Suite requirement.
- **Meter:** Microsoft documents no meter or usage charge for assignment filters.
- **Indirect cost:** administrator time to design filter rules, preview matching devices and retest DDM update rings.
- **Not yet published:** a licensing statement specific to filters on DDM policies.

## Scope

- **Devices:** iOS/iPadOS and macOS devices enrolled in Intune (the record lists iOS and Mac). Filters for managed devices need the device to be enrolled.
- **Policies:** settings catalog policies that use DDM, which Learn lists as **Settings catalog (DDM)**. iOS/iPadOS 15+ devices enrolled with User Enrollment use DDM automatically for settings catalog settings.
- **Roles:** the filters page asks you to sign in as an Intune administrator. Creating a settings catalog policy needs at least the **Policy and Profile Manager** built-in role.
- **Clouds:** Worldwide, GCC, GCC High and DoD, per the roadmap record.
- **Release:** general availability, target January CY2026, status In development.

## Governance guidance

### Before rollout
- List the DDM settings catalog policies (software update, passcode, Safari) whose groups contain devices that need different treatment.
- Draft filters under Tenant administration > Assignment filters with the iOS/iPadOS or macOS platform, and use **Preview devices** to see which enrolled devices match.
- Count existing filters against the limit of 200 per tenant before creating new ones.

### At rollout
- Start with **Include filtered devices in assignment** on a pilot DDM software update policy rather than an exclude filter on a security baseline.
- Record in each policy's description which filter it uses and in which mode, so help desk staff can explain why a device is missing a policy.

### After rollout
- Review each filter's **Associated Assignments** tab after changing its rule, since one filter can be reused across many policies.
- Confirm after the next device check-in that the intended devices received each filtered DDM policy, since filters are evaluated at check-in.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which devices in an assigned group receive an Apple DDM settings catalog policy (include or exclude filter)</strong><br><small>Group</small><br><small class="controls__note">Target carries DeviceAndAppManagementAssignmentFilterId and DeviceAndAppManagementAssignmentFilterType. For an existing policy, open it and go to Properties &gt; Assignments &gt; Edit.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › platform › Settings catalog › Create › Assignments › Edit filter <a href="https://learn.microsoft.com/intune/fundamentals/filters/overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-MgBetaDeviceManagementConfigurationPolicyAssignment -DeviceManagementConfigurationPolicyId &lt;string&gt; -Target &lt;IMicrosoftGraphDeviceAndAppManagementAssignmentTarget&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/new-mgbetadevicemanagementconfigurationpolicyassignment?view=graph-powershell-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which iOS/iPadOS or macOS devices a filter matches (platform and rule)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets platform (iOS or macOS) and rule. Up to 200 filters per tenant, 3,072 characters each.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Assignment filters › Create › Managed devices › Basics › Rules <a href="https://learn.microsoft.com/intune/fundamentals/filters/overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/assignmentFilters</code> <a href="https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which policies and groups use a filter, and in which mode</strong><br><small>Tenant</small><br><small class="controls__note">The filter's payloads property lists its associated assignments.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Assignment filters › filter › Associated Assignments <a href="https://learn.microsoft.com/intune/fundamentals/filters/overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/deviceManagement/assignmentFilters/{deviceAndAppManagementAssignmentFilterId}</code> <a href="https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-get?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Assignment filters are reusable: changing a filter's rule changes targeting for every policy and app that uses it. The **Associated Assignments** tab shows which ones.
- A filter narrows an assignment to a group; it does not replace the group. A device must be in an assigned group before a filter can include it.
- The filters page asks for an Intune administrator; settings catalog policies need at least the **Policy and Profile Manager** role. Filters can carry scope tags for distributed IT groups.
- The Graph calls are on the `/beta/` endpoint, which Microsoft says is subject to more frequent change, and need an active Intune licence for the tenant.

## Open questions

- Does Learn's listing of **Settings catalog (DDM)** as filter-capable mean the roadmap item has shipped, and will the roadmap status move from In development? Watch the Intune What's new page.
- Does filter support cover DDM declarations outside the settings catalog, such as declarative VPP apps? Watch the supported workloads list.
- Are all filter properties, including `operatingSystemVersion`, evaluated the same way for DDM policies as for MDM profiles, including on User Enrollment devices?
- Is the feature at parity in GCC High and DoD at the same time as Worldwide? Watch Message center.

<!-- rationale
risk: Low. A filter only narrows which devices in an assigned group get a DDM policy, and nothing is filtered until an administrator adds one; the exposure is a mistaken exclude filter leaving devices without a policy.
cost: Low. Intune requires a licence for every user or device it manages, and the filters documentation names no further plan; the cost is administrator time to design and test filters.
impact: Low. Only Intune administrators who assign Apple DDM policies notice the option; users see a change only if a filter alters which policies reach their device.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls / applicability: A device must be in an assigned group before a filter can include it. | Found: If a user has multiple devices on the same platform, then you can use assignment filters on the group assignment. ... When you assign a policy for that user, you can use assignment filters to target only the organization-owned device. | Fix: Remove 'A device must be in an assigned group before a filter can include it.' Retain 'A filter narrows an assignment to a group; it does not replace the group.' | Source: https://learn.microsoft.com/intune/device-configuration/assign-device-profile
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / date: Microsoft announced general availability of operatingSystemVersion filters in August 2026. | Found: Week of August 25, 2026 (Service release 2608) ... The operatingSystemVersion property in assignment filters is now generally available for managed devices and managed apps. | Fix: Retain the August 2026 announcement, but add: 'The filter properties reference still labels operatingSystemVersion as public preview: https://learn.microsoft.com/intune/fundamentals/filters/ref-device-properties.' Add that reference to sources. | Source: https://learn.microsoft.com/intune/whats-new/
- [supported, minor] Risk assessment: Data exposure / behaviour: Filters use device properties that Intune already collects on Apple devices. | Found: On Android and Apple devices, device properties are collected automatically. | Fix: Add https://learn.microsoft.com/intune/device-configuration/collect-device-properties to sources to support the existing-device-properties premise. | Source: https://learn.microsoft.com/intune/device-configuration/collect-device-properties
- [supported, minor] Scope: Policies / behaviour: Configuring settings catalog settings on iOS/iPadOS 15+ User Enrollment devices automatically uses DDM. | Found: When you configure settings on iOS/iPadOS 15+ devices enrolled using User Enrollment, you're automatically using DDM. If DDM doesn't work, these devices use Apple's standard MDM protocol. | Fix: Append to the User Enrollment sentence: 'If DDM does not work, these devices use Apple's standard MDM protocol.' | Source: https://learn.microsoft.com/intune/device-configuration/settings-catalog/
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The new settings catalog policy route reaches Edit filter through Devices > Manage devices > Configuration > Create > New policy > platform > Settings catalog > Create > Assignments. | Found: Select Devices > Manage devices > Configuration > Create > New policy. ... Profile type: Select Settings catalog. ... Select Create. ... In Assignments, select the users or groups that receive your profile. | Fix: Expand controls[0].ui.path to 'Devices > Manage devices > Configuration > Create > New policy > platform > Settings catalog > Create > Basics > Configuration settings > Scope tags > Assignments > Edit filter'. The cited filters overview supplies Edit filter; the already-cited settings catalog page supplies the wizard route. | Source: https://learn.microsoft.com/intune/device-configuration/settings-catalog/
- [supported, minor] controls[0].note; Governance controls table / admin-path: An existing configuration policy's assignment editor is at Properties > Assignments > Edit after opening the policy. | Found: Select Devices > Manage devices > Configuration. All the profiles are listed. ... Select the profile you want to assign > Properties > Assignments > Edit | Fix: Add https://learn.microsoft.com/intune/device-configuration/assign-device-profile to sources for the existing configuration policy route; retain the note's Properties > Assignments > Edit. | Source: https://learn.microsoft.com/intune/device-configuration/assign-device-profile
-->
