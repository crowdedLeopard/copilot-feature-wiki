---
title: "Microsoft Edge: enterprise preview runs Beta or Dev builds inside the Stable app, with user opt-out"
slug: "microsoft-edge-validate-edge-builds-early-with-enterprise-preview"
roadmapId: 557185
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Admins can flight Beta or Dev Edge builds to chosen devices inside the Stable app and decide whether users may switch back. Nothing changes until TargetChannel is set; tenants already using it should check the new opt-out default."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The enterprise preview page says Intune is required to use the feature in the Edge management service, which also needs an Intune licence to create an Intune policy. Learn names no licence for setting the policies through Group Policy."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-edge","release-channels","group-policy","intune","m365-admin-center","edge-management-service"]
sources:
  - title: "Microsoft 365 Roadmap 557185"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557185"
    kind: "roadmap"
  - title: "Get started with Enterprise Preview in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-preview"
    kind: "learn"
  - title: "Microsoft Edge - Update policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Monitoring dashboard"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Plan for the retirement of Targeted release in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement"
    kind: "learn"
  - title: "Use the Edge API in Microsoft Graph to manage browsers"
    url: "https://learn.microsoft.com/graph/browser-edge-concept-overview"
    kind: "learn"
  - title: "Which pre-release channel (Beta or Dev) the Edge Stable application follows on a device (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#targetchannel"
    kind: "learn"
  - title: "Whether users can leave enterprise preview and return to the Stable channel (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#edgepreviewenrollmenttype"
    kind: "learn"
videos: []
related: ["microsoft-edge-extended-stable-channel-support-for-macos","microsoft-edge-security-update-alerts-in-the-edge-management-service","microsoft-edge-smarter-and-faster-update-application","group-policy"]
controls:
  - governs: "Which pre-release channel (Beta or Dev) the Edge Stable application follows on a device"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge Update > Applications > Microsoft Edge > Target Channel overrides"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#targetchannel"
    api:
      kind: "other"
      call: "Registry value TargetChannel{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062} (REG_SZ) under HKEY_LOCAL_MACHINE\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate, example value dev"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#targetchannel"
    note: "Device-level. Reference says Windows devices joined to Active Directory only. Not configured means the default channel."
  - governs: "Whether users can leave enterprise preview and return to the Stable channel"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge Update > Applications > Edge Preview Enrollment Type"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#edgepreviewenrollmenttype"
    api:
      kind: "other"
      call: "Registry value EdgePreviewEnrollmentType (REG_DWORD) under HKEY_LOCAL_MACHINE\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate: 1 Allow Opt-out, 3 Required"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#edgepreviewenrollmenttype"
    note: "Effective only when TargetChannel is Beta or Dev. Not configured behaves as Allow Opt-out. Edge 143.0.3650.66 or later."
  - governs: "Which Microsoft Entra groups receive the enterprise preview policies through the Edge management service"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Settings > Add setting"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "Choose the Intune policy type on Basics; Intune is required for enterprise preview here. Needs the Microsoft Edge Administrator role. GPO or MDM settings override it."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-22T23:00:47"
changes:
  - date: "2026-12-06"
    note: "New briefing: enterprise preview's TargetChannel and EdgePreviewEnrollmentType policies, Edge management service route, pilot sizing and licensing."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 56
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "96622b3c7f2e1e9a53a93aa8584ef1f7"
---

## What's changing

Enterprise preview lets administrators run pre-release Edge builds (the Beta or Dev channel) inside the Stable Edge application on chosen devices, instead of installing a separate Beta or Dev browser. Microsoft's [Get started with Enterprise Preview](https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-preview) page describes two policies: **Target Channel** (TargetChannel), set to **Beta** or **Dev** to choose the pre-release channel, and **Edge Preview Enrollment Type** (EdgePreviewEnrollmentType), which decides whether users can switch back to Stable.

With **Allow opt-out**, a toggle on **edge://about** lets users move between the pre-release channel and Stable. With **Required**, the toggle is greyed out and users stay on the pre-release channel. If the enrolment policy is not configured, it behaves as Allow opt-out. If the policy is deleted, devices take patch updates to their pre-release version until an equal or higher Stable version is released, then return to Stable. Microsoft says the only indicators of a pre-release build are on **edge://about**.

The roadmap item states that Microsoft 365 admin center users can configure the feature, view their flighting population and receive personalised recommendations in one place. Learn says flighting groups can be set up in the Edge management service by deploying the two policies, and that the [Monitoring dashboard](https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard) shows the flighting population against the recommended size. Intune is required for this in the Edge management service.

The roadmap record lists the item as Launched, with a preview date of February CY2026 and a target of June CY2026, in both Preview and General Availability phases. The Edge Stable release notes for version 147.0.3912.60 (April 10, 2026) announced the feature and said part of the experience is in public preview, reached by opting in to Targeted release in the Microsoft 365 admin center.

## Why it matters

This gives organisations a lighter way to test upcoming Edge versions against their line-of-business sites: pilot users keep one browser and can, if allowed, step back to Stable when a pre-release build gets in their way. Microsoft recommends a pilot of 10% of devices below 10,000, falling to 0.1% at 10 million or more, with a minimum of 20 devices.

For most tenants nothing happens until an administrator sets TargetChannel to Beta or Dev: the policy reference says Edge otherwise updates to the default channel. Organisations that already use TargetChannel to put Stable installations on Beta or Dev should check one thing. The enrolment policy's unconfigured state lets users leave the preview at any time, and Microsoft says to set it to **Required** to keep the previous TargetChannel behaviour.

## Risk assessment

**Data exposure**
- Turning on **Enable version monitoring**, which the Monitoring dashboard needs, sets the DiagnosticData policy at tenant level to send optional diagnostic data, with or without URL data depending on the option chosen. Choose the option without URL data unless page-level data is wanted.

**Security & identity**
- No change to sign-in or permissions. Access to the Edge management service requires the Microsoft Edge Administrator role, and Microsoft notes there are no role restrictions inside the service, unlike Intune role-based access control.

**Autonomy & actions**
- Pilot devices receive pre-release builds automatically once the policies apply. Under **Allow opt-out**, each user decides whether to stay, so the pilot can shrink without the administrator knowing unless the population is monitored.

**Change & support**
- Pre-release builds can break sites or extensions. Users see the pre-release state only on edge://about, so helpdesk staff need a way to recognise pilot devices.
- Policies set in the Edge management service are overridden by a conflicting Group Policy Object (GPO) or MDM policy on the device, so a GPO that already sets TargetChannel wins.

## Cost and licensing

Microsoft publishes no price or meter for enterprise preview. The [enterprise preview page](https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-preview) says Intune is required to use the feature in the Edge management service, and the [Edge management service page](https://learn.microsoft.com/deployedge/microsoft-edge-management-service) says an Intune licence is needed to create an Intune policy there. Neither page, nor the update policy reference, names a licence for setting TargetChannel and EdgePreviewEnrollmentType through Group Policy.

Indirect costs are admin time to build and size the pilot group, and helpdesk time for issues raised by pilot users.

## Scope

- **Devices:** the update policy reference says both policies apply only to Windows devices joined to a Microsoft Active Directory domain, and EdgePreviewEnrollmentType needs Microsoft Edge 143.0.3650.66 or later and Microsoft Edge Update 1.3.221.3 or later. The enterprise preview page separately documents deployment through the Edge management service with Intune; Learn does not reconcile the two.
- **Channels:** TargetChannel must be Beta or Dev for the enrolment policy to take effect.
- **Roles:** the Edge management service requires the Microsoft Edge Administrator role; Microsoft notes GDAP roles are not fully supported.
- **Monitoring:** Monitoring dashboard data is available only for Windows devices.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Microsoft states the Edge management service is not available to customers with GCC plans.
- **Platform:** the record lists Web.

## Governance guidance

### Before rollout
- Check whether any GPO or Intune profile already sets TargetChannel to Beta or Dev on Edge Stable, and decide whether those devices should get **Required** or **Allow opt-out**.
- Size the pilot group from Microsoft's recommended population table, with at least 20 devices.
- Decide which route deploys the policies: Group Policy for domain-joined Windows devices, or an Intune policy in the Edge management service.
- Agree with the helpdesk how pilot users report problems and how staff check edge://about for the channel.

### At rollout
- Set **Target Channel overrides** to Beta or Dev for the pilot devices only.
- Set **Edge Preview Enrollment Type** to Allow opt-out or Required, matching the decision taken before rollout.
- Tell pilot users that they are on a pre-release build and, under Allow opt-out, where the toggle is on edge://about.

### After rollout
- Compare the flighting population with the recommended size on the Monitoring dashboard, if version monitoring is on.
- Remove TargetChannel and EdgePreviewEnrollmentType from devices leaving the pilot, expecting them to stay on pre-release patches until Stable catches up.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which pre-release channel (Beta or Dev) the Edge Stable application follows on a device</strong><br><small class="controls__note">Device-level. Reference says Windows devices joined to Active Directory only. Not configured means the default channel.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge Update › Applications › Microsoft Edge › Target Channel overrides <a href="https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#targetchannel" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value TargetChannel{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062} (REG_SZ) under HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate, example value dev</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#targetchannel" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can leave enterprise preview and return to the Stable channel</strong><br><small class="controls__note">Effective only when TargetChannel is Beta or Dev. Not configured behaves as Allow Opt-out. Edge 143.0.3650.66 or later.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge Update › Applications › Edge Preview Enrollment Type <a href="https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#edgepreviewenrollmenttype" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgePreviewEnrollmentType (REG_DWORD) under HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate: 1 Allow Opt-out, 3 Required</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-update-policies#edgepreviewenrollmenttype" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Entra groups receive the enterprise preview policies through the Edge management service</strong><br><small>Group</small><br><small class="controls__note">Choose the Intune policy type on Basics; Intune is required for enterprise preview here. Needs the Microsoft Edge Administrator role. GPO or MDM settings override it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › Create policy › Basics › Settings › Add setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The two policies work as a pair: EdgePreviewEnrollmentType has no effect unless TargetChannel is Beta or Dev. Both are Microsoft Edge Update policies (msedgeupdate.admx), not browser policies, and the reference says they apply only to Windows devices joined to Active Directory. Policies set in the Edge management service are overridden by a conflicting GPO or MDM policy unless EdgeManagementPolicyOverridesPlatformPolicy is set. Seeing the flighting population needs **Enable version monitoring** on the [Monitoring dashboard](https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard), which sends optional diagnostic data. Microsoft Graph's Edge API covers Internet Explorer mode site lists, and Microsoft Learn documents no API for Edge management service configuration policies at the time of writing (December 2026).

## Open questions

- Which part of enterprise preview is still in public preview, and how is it reached now that Targeted release is being replaced by the unified release preferences experience? Watch the enterprise preview page and Message center.
- Where in the Microsoft 365 admin center do the personalised recommendations the roadmap describes appear? The Monitoring dashboard page does not mention them.
- Does deployment through the Edge management service reach Windows devices that are not joined to Active Directory, given the update policy reference limits both policies to domain-joined devices?
- Can administrators see which pilot users have opted back to Stable under Allow opt-out?
- How does the existing EdgePreview policy for Windows Insider Program users relate to enterprise preview enrolment?

<!-- rationale
risk: Low. Nothing changes until an administrator sets TargetChannel to Beta or Dev; where it is already set, the new enrolment policy's default lets users leave the preview, so the main exposure is a smaller pilot than planned.
cost: Low. No price or meter is published for enterprise preview; the Edge management service route requires Intune, and the main cost is admin and helpdesk time for the pilot group.
impact: Low. Only the devices an administrator places in the pilot notice; Microsoft recommends between 0.1% and 10% of devices depending on estate size.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].ui / admin-path: Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Settings > Add setting reaches the control deciding which Microsoft Entra groups receive enterprise preview policies. | Found: Choose whether you would like to create an Intune type policy or Cloud (you must have an Intune license to be able to create an Intune policy). Assignments: Choose Select group to search for Microsoft Entra groups that you would like to assign this configuration policy to. | Fix: Replace controls[2].ui.path with 'Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Intune > Settings > Extensions > Assignments > Select group'. Keep the existing docs URL. In its note, state: 'Configure TargetChannel and EdgePreviewEnrollmentType using Add setting on Settings; assign the Intune policy to target user groups on Assignments.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [contradicted, blocker] controls[2].api; Governance controls / absence: Microsoft has documented no automation for assigning the Edge management service's enterprise preview configuration policies to groups. | Found: Set-MgBetaDeviceManagementConfigurationPolicy Module: Microsoft.Graph.Beta.DeviceManagement Module Invoke action assign -DeviceManagementConfigurationPolicyId <string> [-Assignments <IMicrosoftGraphDeviceManagementConfigurationPolicyAssignment[]>] | Fix: Set controls[2].api to kind 'powershell', call 'Set-MgBetaDeviceManagementConfigurationPolicy -DeviceManagementConfigurationPolicyId <policy-id> -Assignments <assignments>', and docs 'https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/set-mgbetadevicemanagementconfigurationpolicy?view=graph-powershell-beta'. Add the note 'For the Intune policy; Assignments supplies the assignment targets. Microsoft.Graph.Beta.DeviceManagement module.' Replace the final absence sentence in Governance controls with 'The Intune configuration policy can be assigned using Set-MgBetaDeviceManagementConfigurationPolicy in Microsoft.Graph.Beta.DeviceManagement.' The service page explicitly says its Intune policies are manageable in Intune and their details sync between both platforms. | Source: https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/set-mgbetadevicemanagementconfigurationpolicy?view=graph-powershell-beta
- [unsupported, major] Risk assessment: Security & identity / behaviour: Enterprise preview makes no change to sign-in. | Found: Searched: Microsoft Edge enterprise preview sign in permissions requirements; "enterprise preview" "sign-in" "permissions" Microsoft Edge. Read feature and management-service pages; neither states that enterprise preview leaves sign-in unchanged. | Fix: Remove 'No change to sign-in or permissions.' Retain the independently documented service role requirements.
- [unsupported, major] Risk assessment: Security & identity / behaviour: Enterprise preview makes no change to permissions. | Found: Searched: Microsoft Edge enterprise preview sign in permissions requirements; "enterprise preview" "sign-in" "permissions" Microsoft Edge. Read feature and management-service pages; neither states that enterprise preview leaves permissions unchanged. | Fix: Remove 'No change to sign-in or permissions.' Retain the independently documented service role requirements.
-->
