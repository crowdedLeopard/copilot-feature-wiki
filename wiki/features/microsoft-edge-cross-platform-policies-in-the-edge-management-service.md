---
title: "Microsoft Edge: configuration policies for macOS, iOS and Android in the Edge management service"
slug: "microsoft-edge-cross-platform-policies-in-the-edge-management-service"
roadmapId: 522536
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge management service configuration policies can now target Edge for Business on macOS, iOS and Android as well as Windows. Microsoft has not stated whether existing Windows policies extend automatically; review platform selections and precedence."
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
      path: "Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Settings > Add setting"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "After choosing a setting and its value, the administrator modifies the platforms it applies to."
  - governs: "Which users receive a configuration policy"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Assignments > Select group"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "Add all users makes the policy tenant-wide, which cannot be changed after creation. Service-created policies target user groups only."
  - governs: "Which policy wins when assigned policies conflict"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Reorder priority > Reorder policy > priority number"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    api: null
    note: "0 is the highest priority. Intune policies have no priority. By default, conflicting device GPO or MDM policy overrides service policy; the guide documents EdgeManagementPolicyOverridesPlatformPolicy as an override."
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
  - date: "2026-12-03"
    note: "Corrected admin paths to include the Cloud policy choice and priority panel, qualified GPO/MDM precedence and restart behaviour, described User and Device Policy delivery, and removed unsupported default and baseline claims."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-03"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 61
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c446e5b5934cc464124f7f4c18f4e1fd"
---

## What's changing

Administrators can now configure Microsoft Edge for Business policies for macOS, iOS and Android devices in the Edge management service, alongside the Windows configurations they already have. The Edge management service is the browser management area of the Microsoft 365 admin center (**Settings > Microsoft Edge**), where settings are stored in the cloud and reach a user's browser through Microsoft Entra group assignment or an enrollment token.

On the Learn page, the **Basics** step of a new configuration policy asks the administrator to select the platforms to configure, and each setting added on the **Settings** step can be limited to particular platforms. The page lists Windows, macOS, iOS and Android as supported operating systems. Only a **Cloud** policy can apply to all platforms: the page states that Intune-type policies currently support configuration on Windows only. Users must be signed in to Edge to receive the settings.

Microsoft has not stated whether existing configuration policies, built for Windows, begin to apply on the other platforms without an administrator editing them.

The roadmap item has the status Launched, with a preview date of November CY2025 and general availability targeted for January CY2026, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This change lets an Edge Administrator configure supported browser settings for macOS, iOS and Android from the same management console used for Windows.

It also widens what a single mistake reaches. Assignments are made to user groups, so a Cloud policy that includes macOS, iOS and Android follows each assigned user to every signed-in Edge on those platforms. Because Microsoft has not stated whether existing Windows policies extend on their own, check each existing policy's platform selection before assuming nothing has changed.

## Risk assessment

**Data exposure**
- The change is in coverage, not in what data Edge reaches: data-protection settings can now be applied to Edge for Business on macOS, iOS and Android from the same policy.

**Security & identity**
- Group-assigned policies apply as User Policy; policies retrieved through EdgeManagementEnrollmentToken apply as Device Policy. A user who signs in to Edge on a personal phone or Mac receives the settings assigned to them if the policy includes that platform.
- The page states there are no role restrictions inside the Edge management service, unlike Intune role-based access control, so every Edge Administrator can change any configuration policy, including ones that now reach mobile devices.

**Autonomy & actions**
- No change: the feature applies settings an administrator chose; it takes no action of its own.

**Change & support**
- Settings that work on Windows may not exist on other platforms. Each policy's page in the Edge policy reference lists supported platforms, and some list macOS, iOS and Android as **Not supported** (for example EdgeManagementEnabled).
- By default, conflicting GPO or MDM policy set on the device overrides service policy, so a Mac or phone already managed elsewhere may not show the cloud value; the service guide documents EdgeManagementPolicyOverridesPlatformPolicy as an override.
- Cloud Policy settings generally apply after Edge restarts; the guide notes that some privacy-control policies apply without a restart. The service is checked every 90 minutes after a change or every 24 hours otherwise, so expect delays when testing.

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
<tr><td data-label="Control"><strong>Which platforms each setting in a policy applies to</strong><br><small>Group</small><br><small class="controls__note">After choosing a setting and its value, the administrator modifies the platforms it applies to.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › Create policy › Basics › Cloud › Settings › Add setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users receive a configuration policy</strong><br><small>Group</small><br><small class="controls__note">Add all users makes the policy tenant-wide, which cannot be changed after creation. Service-created policies target user groups only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › Create policy › Basics › Cloud › Assignments › Select group <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which policy wins when assigned policies conflict</strong><br><small>Group</small><br><small class="controls__note">0 is the highest priority. Intune policies have no priority. By default, conflicting device GPO or MDM policy overrides service policy; the guide documents EdgeManagementPolicyOverridesPlatformPolicy as an override.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Reorder priority › Reorder policy › priority number <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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
risk: Low. Settings reach macOS, iOS and Android through administrator-configured policies; the main exposure is a policy reaching devices it was not tested on.
cost: Low. The management service page names no licence for Cloud policies, so the known cost is admin time; an Intune licence is needed only for Intune-type policies, which support Windows only. Licensing for cloud policies is not yet published.
impact: Low. Edge Administrators notice first; the effect on users with existing Windows policies is not stated.
-->

<!-- verifier-findings (2026-12-03, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The change does not alter what data Edge reaches. | Found: Searched: "Edge management service" "data protection" macOS iOS Android policies; Edge management service cloud policies data protection settings cross-platform macOS iOS Android. Read roadmap, service guide, customizations and URLBlocklist; none states that data access is unchanged. | Fix: Remove 'not in what data Edge reaches'. Replace the opening clause with 'The roadmap describes a change in platform coverage'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The per-setting platform control is reached through Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Settings > Add setting. | Found: Select Add setting to browse through the list of Edge settings that you can configure. Choose the setting you would like to configure, set the desired value, and then modify any platforms you would like it to apply to. | Fix: Complete the route to the selected setting: 'Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Settings > Add setting > setting'. Retain the note that the administrator sets its value and modifies its platforms, as documented at https://learn.microsoft.com/deployedge/microsoft-edge-management-service. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [supported, minor] controls[2].ui; Governance guidance: At rollout / admin-path: User assignment is reached through Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Assignments > Select group. | Found: b. Settings ... c. Extensions ... d. Assignments: Choose Select group to search for Microsoft Entra groups that you would like to assign this configuration policy to. | Fix: Include the intervening wizard pages: 'Settings > Microsoft Edge > Configuration policies > Create policy > Basics > Cloud > Settings > Extensions > Assignments > Select group', as documented at https://learn.microsoft.com/deployedge/microsoft-edge-management-service. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [supported, minor] controls[3].note; Risk assessment: Change & support / behaviour: The service guide documents EdgeManagementPolicyOverridesPlatformPolicy as an override of platform policy precedence. | Found: If you want the Microsoft Edge management service policy to override MDM/GPM policy you can set the override in the EdgeManagementPolicyOverridesPlatformPolicy policy. | Fix: Qualify both mentions with: 'The service guide documents EdgeManagementPolicyOverridesPlatformPolicy as an override; its policy reference limits it to machine-scope cloud policies on Windows and macOS 119 or later and lists Android and iOS as not supported.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementpolicyoverridesplatformpolicy, whose supported-versions and description sections give those limits. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [supported, minor] Risk assessment: Data exposure / applicability: Existing browser protection settings can be configured across macOS, iOS and Android through platform-targeted policies. | Found: Windows: ≥ 77; macOS: ≥ 77; Android: ≥ 30; iOS: ≥ 85. Defines a list of sites, based on URL patterns, that are blocked (your users can't load them). | Fix: Add https://learn.microsoft.com/deployedge/microsoft-edge-policies/urlblocklist and https://learn.microsoft.com/deployedge/microsoft-edge-management-service-customizations to sources. The former documents a protection policy on all four platforms; the latter documents configuring URLBlocklist through the service. No broader DLP applicability is established by these pages. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/urlblocklist
-->
