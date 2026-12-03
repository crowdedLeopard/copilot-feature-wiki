---
title: "Microsoft Edge: configuration policies for macOS, iOS and Android in the Edge management service"
slug: "microsoft-edge-cross-platform-policies-in-the-edge-management-service"
roadmapId: 522536
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge management service configuration policies can now target Edge for Business on macOS, iOS and Android as well as Windows. Nothing documented changes until an Edge Administrator adds platforms to a Cloud policy; review fit and precedence."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "The Edge management service page lists an Edge version, the Microsoft Edge Administrator role and supported operating systems as prerequisites and names no licence. It says an Intune licence is needed to create an Intune policy, which supports Windows only."
audiences: ["m365-admin","security"]
tags: ["microsoft-edge","edge-for-business","macos","ios","mobile","m365-admin-center","intune","policy"]
sources:
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "EdgeManagementEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementenabled"
    kind: "learn"
  - title: "Use the Edge API in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/api/resources/browser-edge-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Edge: Cross-platform policies in the Edge management service"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=522536"
    kind: "roadmap"
videos: []
related: ["microsoft-edge-security-update-alerts-in-the-edge-management-service","microsoft-edge-cross-tenant-support-using-intune-mam","group-policy"]
controls:
  - governs: "Which platforms a configuration policy targets"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > Create policy > Basics"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "Platforms are selected on the Basics step. Only a Cloud policy can apply to all platforms; Intune policies support Windows only. Microsoft Edge Administrator role."
  - governs: "Which platforms each setting in a policy applies to"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > Create policy > Settings > Add setting"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "After choosing a setting and its value, the administrator modifies the platforms it applies to."
  - governs: "Which users receive a configuration policy"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > Create policy > Assignments > Select group"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "Add all users makes the policy tenant-wide, which cannot be changed after creation. Service-created policies target user groups only."
  - governs: "Which policy wins when assigned policies conflict"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Reorder priority"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "0 is the highest priority. Intune configuration policies have no priority. A conflicting GPO or MDM policy on the device overrides the service."
  - governs: "Whether Edge on Windows connects to the Edge management service"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Manageability > Microsoft Edge management enabled"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementenabled"
    api:
      kind: "other"
      call: "Registry value EdgeManagementEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementenabled"
    note: "Windows 115 or later only; the policy page lists macOS, Android and iOS as Not supported. Disabling stops Edge connecting to the service."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-12-03"
    note: "New briefing: Edge management service Cloud policies now target macOS, iOS and Android, with platform selection, assignment and priority controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 48
  unconfirmed: 2
  contradicted: 6
  attempts: 1
  hash: "277d44c2ab48a7f71d8d788a93fdec25"
---

## What's changing

Administrators can now configure Microsoft Edge for Business policies for macOS, iOS and Android devices in the Edge management service, alongside the Windows configurations they already have. The Edge management service is the browser management area of the Microsoft 365 admin center (**Settings > Microsoft Edge**), where settings are stored in the cloud and reach a user's browser through Microsoft Entra group assignment or an enrollment token.

On the Learn page, the **Basics** step of a new configuration policy asks the administrator to select the platforms to configure, and each setting added on the **Settings** step can be limited to particular platforms. The page lists Windows, macOS, iOS and Android as supported operating systems. Only a **Cloud** policy can apply to all platforms: the page states that Intune-type policies currently support configuration on Windows only. Users must be signed in to Edge to receive the settings.

Microsoft has not stated whether existing configuration policies, built for Windows, begin to apply on the other platforms without an administrator editing them.

The roadmap item has the status Launched, with a preview date of November CY2025 and general availability targeted for January CY2026, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This change lets one Edge Administrator set the same browser baseline (extensions, security settings, branding) for a user on every platform from one console, which closes gaps where work data in Edge on a phone or Mac followed weaker settings than on Windows.

It also widens what a single mistake reaches. Assignments are made to user groups, so a Cloud policy that includes macOS, iOS and Android follows each assigned user to every signed-in Edge on those platforms. Because Microsoft has not stated whether existing Windows policies extend on their own, check each existing policy's platform selection before assuming nothing has changed.

## Risk assessment

**Data exposure**
- The change is in coverage, not in what data Edge reaches: data-protection settings can now be applied to Edge for Business on macOS, iOS and Android from the same policy.

**Security & identity**
- Policies are delivered to the Microsoft Entra work account signed in to Edge, not to the device. A user who signs in to Edge on a personal phone or Mac receives the settings assigned to them if the policy includes that platform.
- The page states there are no role restrictions inside the Edge management service, unlike Intune role-based access control, so every Edge Administrator can change any configuration policy, including ones that now reach mobile devices.

**Autonomy & actions**
- No change: the feature applies settings an administrator chose; it takes no action of its own.

**Change & support**
- Settings that work on Windows may not exist on other platforms. Each policy's page in the Edge policy reference lists supported platforms, and some list macOS, iOS and Android as **Not supported** (for example EdgeManagementEnabled).
- Policies from the service are overridden by a conflicting Group Policy Object or mobile device management (MDM) policy set on the device, so a Mac or phone already managed elsewhere may not show the cloud value.
- Settings apply only after Edge restarts, and the service is checked every 90 minutes after a change or every 24 hours otherwise, so expect delays when testing.

## Cost and licensing

- **Licence:** the [Edge management service page](https://learn.microsoft.com/deployedge/microsoft-edge-management-service) lists Microsoft Edge 115.0.1901.7 or later, the Microsoft Edge Administrator role and a supported operating system as prerequisites, and names no licence. A licence for Cloud policies is not yet published.
- **Intune policies:** the same page says an Intune licence is needed to create an Intune-type policy, and that Intune policies currently configure Windows only. A policy for macOS, iOS and Android is therefore a Cloud policy.
- **Meter:** no meter is documented for the service at the time of writing (December 2026).
- **Indirect costs:** admin time to review each existing policy's platform selection, test settings on each platform, and resolve conflicts with Intune or other MDM settings on Macs and mobile devices.

## Scope

- **Who receives policies:** users in the Microsoft Entra groups a policy is assigned to (nested groups included), or all users if the policy is tenant-wide, when signed in to Edge.
- **Who configures:** the Microsoft Edge Administrator role; the page notes that GDAP roles are not fully supported.
- **Platforms:** Windows, macOS, iOS and Android, per the page's supported operating systems; the roadmap item lists the platform as Web.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The Learn page states the Edge management service is currently not available to customers with GCC plans.
- **Policy type:** Cloud policies only; Intune-type policies created in the service are Windows-only.
- **Version:** Microsoft Edge 115.0.1901.7 or later.

## Governance guidance

### Before rollout
- Open each existing configuration policy in Microsoft 365 admin center > Settings > Microsoft Edge > Configuration policies and record which platforms it targets.
- Identify the Intune app configuration or MDM profiles that already set Edge on Macs, iPhones and Android devices, because device-set policy overrides the cloud value.
- Check each setting you plan to extend against its page in the Edge policy reference for macOS, iOS and Android support.
- Decide which administrators hold the Microsoft Edge Administrator role, since the service applies no further role restrictions.

### At rollout
- Create a Cloud policy that selects macOS, iOS and Android on the Basics step, and assign it to a pilot Microsoft Entra group first.
- Set the policy's priority with Reorder priority so it wins or loses deliberately against existing policies for the same users.
- Restart Edge on test devices on each platform to confirm the settings arrive.

### After rollout
- Widen assignment from the pilot group only after each platform shows the expected values.
- Re-check platform selections whenever a setting is added to a policy, because each setting carries its own platform list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which platforms a configuration policy targets</strong><br><small>Group</small><br><small class="controls__note">Platforms are selected on the Basics step. Only a Cloud policy can apply to all platforms; Intune policies support Windows only. Microsoft Edge Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › Create policy › Basics <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which platforms each setting in a policy applies to</strong><br><small>Group</small><br><small class="controls__note">After choosing a setting and its value, the administrator modifies the platforms it applies to.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › Create policy › Settings › Add setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users receive a configuration policy</strong><br><small>Group</small><br><small class="controls__note">Add all users makes the policy tenant-wide, which cannot be changed after creation. Service-created policies target user groups only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › Create policy › Assignments › Select group <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which policy wins when assigned policies conflict</strong><br><small>Group</small><br><small class="controls__note">0 is the highest priority. Intune configuration policies have no priority. A conflicting GPO or MDM policy on the device overrides the service.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Reorder priority <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Edge on Windows connects to the Edge management service</strong><br><small class="controls__note">Windows 115 or later only; the policy page lists macOS, Android and iOS as Not supported. Disabling stops Edge connecting to the service.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Manageability › Microsoft Edge management enabled <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeManagementEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All configuration-policy controls sit in the Microsoft 365 admin center and need the Microsoft Edge Administrator role; the page states the Edge management service has no further role restrictions, and that GDAP roles are not fully supported. Policies created in the service can be assigned only to user groups; device targeting, exclusions and assignment filters need an Intune policy, which is Windows-only. Microsoft Learn documents no API for Cloud configuration policies at the time of writing (December 2026); the Edge API in Microsoft Graph covers Internet Explorer mode site lists. The EdgeManagementEnabled opt-out is documented for Windows only, and its page lists macOS, Android and iOS as **Not supported**.

## Open questions

- Do existing Windows configuration policies start applying on macOS, iOS and Android without an administrator changing their platform selection? Watch the Edge management service page.
- On iOS and Android, which wins when a Cloud policy and an Intune app configuration policy set the same Edge setting? The page names only GPO and MDM policy as overriding.
- Is there a documented way to stop Edge on macOS, iOS or Android checking in with the service, given EdgeManagementEnabled is Windows-only?
- Will Microsoft publish an API or PowerShell route for Cloud configuration policies?
- Which licence, if any, entitles a tenant to Cloud policies for non-Windows platforms?

<!-- rationale
risk: Low. Settings reach macOS, iOS and Android only through policies an Edge Administrator builds and assigns to Microsoft Entra groups; the main exposure is a policy reaching devices it was not tested on.
cost: Low. The management service page names no licence for Cloud policies, so the known cost is admin time; an Intune licence is needed only for Intune-type policies, which support Windows only. Licensing for cloud policies is not yet published.
impact: Low. Edge Administrators notice first; users on macOS, iOS and Android see changed browser settings only once a policy that includes their platform is assigned to them.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The cross-platform setting route is Settings > Microsoft Edge > Configuration policies > Create policy > Settings > Add setting. | Found: Basics: ... Choose whether you would like to create an Intune type policy or Cloud ... Intune policies currently only support configuration on Windows. | Fix: Replace the path in front matter and the table with 'Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Settings > Add setting'. The cited page requires choosing Cloud before configuring non-Windows settings. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: The cross-platform assignment route is Settings > Microsoft Edge > Configuration policies > Create policy > Assignments > Select group. | Found: Basics: ... Choose whether you would like to create an Intune type policy or Cloud ... Assignments: Choose Select group to search for Microsoft Entra groups | Fix: Replace the path in front matter and the table with 'Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Assignments > Select group'. This includes the policy-type choice required by the cited wizard for non-Windows policies. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [unsupported, blocker] summary; rationale: impact / default: Nothing changes until an Edge Administrator adds platforms to a Cloud policy. | Found: Searched: Edge management service cross platform existing policies default macOS iOS Android automatically platforms; cross platform policies existing policies automatic migration. Read service guide and roadmap; neither promises that existing policies remain Windows-only. | Fix: Replace the summary's second sentence with 'Microsoft has not stated whether existing Windows policies extend automatically; review platform selections and precedence.' Replace the impact rationale's second clause with 'the effect on users with existing Windows policies is not stated'. Keep defaultState unknown.
- [contradicted, blocker] controls[3].note; Risk assessment: Change & support; Governance guidance / applicability: A conflicting device GPO or MDM policy overrides service policies without exception. | Found: If you want the Microsoft Edge management service policy to override MDM/GPM policy you can set the override in the EdgeManagementPolicyOverridesPlatformPolicy policy. | Fix: Qualify each precedence statement as 'By default, conflicting GPO or MDM policy set on the device overrides service policy; the service guide documents EdgeManagementPolicyOverridesPlatformPolicy as an override.' In Before rollout, replace 'because device-set policy overrides the cloud value' with 'and check the configured source precedence'. Use the cited service guide's Control policy source precedence section. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [contradicted, blocker] Risk assessment: Security & identity; rationale: risk / applicability: Service policies are delivered to user accounts rather than devices, and settings reach users only through Entra group assignment. | Found: In Microsoft Edge management service, the policy applied via Group Assignment is applied as User Policy, while policy pulled down via EdgeManagementEnrollmentToken is applied as Device Policy. | Fix: Replace 'Policies are delivered to the Microsoft Entra work account signed in to Edge, not to the device' with 'Group-assigned policies apply as User Policy; policies retrieved through EdgeManagementEnrollmentToken apply as Device Policy.' In the risk rationale replace 'only through policies an Edge Administrator builds and assigns to Microsoft Entra groups' with 'through administrator-configured policies'. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [unsupported, major] Why it matters / behaviour: The same extensions, security settings and branding baseline can be set for a user on every platform. | Found: Searched: Edge management service cross platform policies same extensions security settings branding all platforms macOS iOS Android. Read service guide, branding policy excerpts and ExtensionSettings excerpts; no uniform baseline across every platform stated. | Fix: Replace the first sentence with 'This change lets an Edge Administrator configure supported browser settings for macOS, iOS and Android from the same management console used for Windows.' Do not promise identical extension, security or branding coverage on every platform.
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance / behaviour: Settings apply only after Edge restarts. | Found: Some policies related to privacy controls will apply without restarting Microsoft Edge. | Fix: Replace 'Settings apply only after Edge restarts' with 'Cloud Policy settings generally apply after Edge restarts; the guide notes that some privacy-control policies apply without a restart.' Keep the recommendation to restart test browsers. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui; Governance controls table; Governance guidance / admin-path: Policy priority is changed through Settings > Microsoft Edge > Configuration policies > policy > Reorder priority. | Found: Select the policy you want to change the priority of and select Reorder priority. ... In the Reorder policy priority panel, pick a priority number from the dropdown list. | Fix: Complete the path as 'Settings > Microsoft Edge > Configuration policies > policy > Reorder priority > Reorder policy > priority number'. The existing route reaches the correct panel but stops before its deciding control. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: Every control the governance checklist asks administrators to take stock of is represented in the controls table. | Found: Identify the Intune app configuration or MDM profiles that already set Edge on Macs, iPhones and Android devices ... [The table has no row for these existing profiles.] | Fix: Remove the Before rollout bullet asking readers to identify existing Intune app configuration or MDM profiles; it directs readers to a separate control not represented in the table. Retain the corrected precedence explanation in Risk assessment.
-->
