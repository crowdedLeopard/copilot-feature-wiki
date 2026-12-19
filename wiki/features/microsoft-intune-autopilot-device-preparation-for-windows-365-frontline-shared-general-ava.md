---
title: "Microsoft Intune: Autopilot device preparation for Windows 365 Flex (formerly Frontline) shared Cloud PCs"
slug: "microsoft-intune-autopilot-device-preparation-for-windows-365-frontline-shared-general-ava"
roadmapId: 501559
topic: "governance"
products: ["Microsoft Intune"]
summary: "Admins can link an automatic Windows Autopilot device preparation policy to a shared-mode Cloud PC provisioning policy so apps and scripts install before users sign in. Nothing changes until an admin links a policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Autopilot device preparation requirements page lists the subscriptions that provide the Entra ID and Intune functionality it needs (for example Microsoft 365 E3 or E5, F1 or F3, Business Premium). Shared Cloud PCs need Windows 365 Flex licences. No charge specific to this feature is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["intune","windows-365","windows-autopilot","frontline","enrollment-time-grouping","intune-rbac"]
sources:
  - title: "Microsoft 365 Roadmap 501559"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501559"
    kind: "roadmap"
  - title: "Use automated Autopilot device preparation with Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/autopilot-device-preparation"
    kind: "learn"
  - title: "Windows Autopilot device preparation: What's new"
    url: "https://learn.microsoft.com/autopilot/device-preparation/whats-new"
    kind: "learn"
  - title: "Windows Autopilot device preparation requirements"
    url: "https://learn.microsoft.com/autopilot/device-preparation/requirements"
    kind: "learn"
  - title: "What is Windows 365 Flex?"
    url: "https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex"
    kind: "learn"
  - title: "What's new in Windows 365 Enterprise and Windows 365 Flex"
    url: "https://learn.microsoft.com/windows-365/enterprise/whats-new"
    kind: "learn"
  - title: "cloudPcAutopilotConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcautopilotconfiguration?view=graph-rest-beta"
    kind: "docs"
  - title: "Which device preparation policy a shared Cloud PC provisioning policy runs (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy"
    kind: "learn"
  - title: "Which device preparation policy a shared Cloud PC provisioning policy runs (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Which apps and PowerShell scripts an automatic device preparation policy installs (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-autopilot-policy"
    kind: "learn"
  - title: "Which Intune permissions a custom role grants for administering device preparation (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which device preparation policy a shared Cloud PC provisioning policy runs"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Windows 365 > Provisioning policies > Create policy > General > Experience > Access a full Cloud PC desktop > License type > Frontline > Frontline type > Shared > Image > Configuration > Windows Autopilot"
      docs: "https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta"
    note: "Under Windows Autopilot, select Autopilot Device preparation policy. Request body sets autopilotConfiguration (devicePreparationProfileId). Needs CloudPC.ReadWrite.All."
  - governs: "Whether users can connect to a Cloud PC whose device preparation failed or timed out"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Windows 365 > Provisioning policies > Create policy > General > Experience > Access a full Cloud PC desktop > License type > Frontline > Frontline type > Shared > Image > Configuration > Windows Autopilot"
      docs: "https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta"
    note: "Under Windows Autopilot, select Prevent users from connection to Cloud PC upon installation failure or timeout. Request body sets autopilotConfiguration onFailureDeviceAccessDenied (default false)."
  - governs: "Minutes allowed before device preparation fails"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Windows 365 > Provisioning policies > Create policy > General > Experience > Access a full Cloud PC desktop > License type > Frontline > Frontline type > Shared > Image > Configuration > Windows Autopilot"
      docs: "https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta"
    note: "Under Windows Autopilot, set Minutes allowed before device preparation fails. Request body sets autopilotConfiguration applicationTimeoutInMinutes (30 to 360 in Graph; the tutorial gives 10 to 360)."
  - governs: "Which apps and PowerShell scripts an automatic device preparation policy installs"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > By platform > Windows > Device onboarding > Enrollment > Windows Autopilot device preparation > Device preparation policies > Create > Automatic > Introduction > Basics > Device group > Configuration settings"
      docs: "https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-autopilot-policy"
    api: null
    note: "Up to 25 managed apps. Apps and scripts must be assigned to the policy's device group; scripts run in System context. On Configuration settings, use Apps > Add to select apps and Scripts > Add to select scripts."
  - governs: "Which Intune permissions a custom role grants for administering device preparation"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > Manage > All roles > Create > Intune role > Basics > Permissions"
      docs: "https://learn.microsoft.com/autopilot/device-preparation/requirements"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Request body sets rolePermissions. Required: Device configurations, Enrollment time device membership assignment, and Read on Managed apps, Mobile apps, Organization."
confidence: "high"
created: "2026-11-30"
updated: "2026-12-01"
roadmapModified: "2025-09-04T23:15:49"
changes:
  - date: "2026-11-30"
    note: "New briefing: automatic device preparation for Windows 365 Flex shared Cloud PCs, documented as generally available on Learn since May 2026."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the provisioning-policy paths to include the Experience, License type and Frontline type choices, added the Manage heading to the custom-role path, and removed an unsupported data-access statement."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-19"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 76
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "a862a8de3da9f4faef937451b667379a"
---

## What's changing

Administrators can use Windows Autopilot device preparation to provision Windows 365 Flex Cloud PCs in Shared mode (the product the roadmap item calls Windows 365 Frontline shared; Microsoft renamed Windows 365 Frontline to Windows 365 Flex in May 2026). An admin creates a device preparation policy of the **Automatic** type, then selects it in the Cloud PC provisioning policy. After each Cloud PC is created, the chosen apps and PowerShell scripts are delivered before a user signs in.

The automatic policy lets the admin select up to 25 managed apps, and its scripts must run in the **System** context because they run when no user is signed in. An automatic policy has no **Assignments** page: it is assigned through the Cloud PC provisioning policy. The provisioning policy sets how many minutes device preparation may take and whether users are blocked from a Cloud PC whose preparation failed or timed out. If not blocked, the Cloud PC is marked **Provisioned with warnings** and users can connect.

The roadmap item lists this as In development, with general availability targeted for November CY2025. Microsoft Learn's Autopilot device preparation what's new page, in an entry dated May 11, 2026, states that the automatic flow is generally available for Windows 365 Flex (shared), as well as Windows 365 Enterprise, Flex (dedicated) and Cloud Apps, and is in public preview for Windows 365 Reserve.

## Why it matters

Shared Cloud PCs are used by many people one after another, and Microsoft states that when a user signs out all user data is deleted and the Cloud PC is released for the next user. Getting line-of-business apps and baseline scripts onto every shared Cloud PC before anyone connects is what this feature is for, and it moves that work from user sign-in to provisioning.

Nothing happens unless an admin links a device preparation policy, so tenants that do nothing see no change. The decisions that matter are the timeout and whether a failed preparation should block users: blocking protects against users working on an incomplete Cloud PC, but a shared pool with a broken app or script could then leave users with no Cloud PC to connect to.

## Risk assessment

**Data exposure**
- The policy installs apps and scripts the admin selects, and those apps must already be assigned to the policy's device group.

**Security & identity**
- Scripts in an automatic policy run in the System context during setup. A script added to the policy runs with that context on every shared Cloud PC the provisioning policy creates, so review scripts before adding them.
- Administering device preparation needs an Intune role with Device configurations (Read, Delete, Assign, Create, Update), Enrollment time device membership assignment, and Read on Managed apps, Mobile apps and Organization. Scripting the link through Microsoft Graph also needs the DeviceConfigurations/Assign Intune permission in delegated calls.

**Autonomy & actions**
- Deployment runs automatically after each Cloud PC is created, with no approval step. With **Prevent users from connection to Cloud PC upon installation failure or timeout** selected, a failure marks the Cloud PC **Failed** and users cannot connect to it.

**Change & support**
- Microsoft's tutorial still labels the provisioning choices **Frontline** and **Frontline type**, while the product is now named Windows 365 Flex; expect the portal labels and the documentation to differ for a while.
- The two Microsoft pages give different timeout ranges: the tutorial says 10 to 360 minutes (recommended minimum 30), the Graph reference says 30 to 360.

## Cost and licensing

The Windows Autopilot device preparation requirements page says it needs one of a list of subscriptions that provide the Microsoft Entra ID and Intune functionality, including Microsoft 365 Business Premium, Microsoft 365 F1 or F3, Microsoft 365 E3 or E5, Enterprise Mobility + Security E3 or E5, or Microsoft Entra ID P1 or P2 with a Microsoft Intune subscription. Users still need licences assigned so they can enrol devices in Intune.

The Cloud PCs themselves need Windows 365 Flex licences: in Shared mode, one licence provisions one Cloud PC shared non-concurrently among a group. The requirements page publishes no separate charge or meter for device preparation, and no price specific to this feature is published. The indirect cost is admin time to package apps, assign them to the device group and tune the timeout.

## Scope

- **Who:** Windows 365 Flex Cloud PCs in Shared mode (also Enterprise, Flex dedicated and Cloud Apps; public preview for Windows 365 Reserve).
- **Windows:** Windows 11 version 24H2 with KB5052093 or later, or 23H2 or 22H2 with KB5035942 or later, on the listed editions.
- **Prerequisites:** Microsoft Entra automatic enrolment in Intune, an assigned device group, and apps and scripts assigned to that group.
- **Join type:** the Windows 365 page says device preparation can be used with Entra join and Hybrid Entra join provisioning policies.
- **Cloud:** the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Platform:** Desktop.

## Governance guidance

### Before rollout
- Create an assigned device group for the shared Cloud PCs and assign the required apps and PowerShell scripts to it.
- Set each script to run in the System context (**Run this script using the logged on credentials** set to **No**) and review what each script changes.
- Give the Intune admins who will build these policies a role with the device preparation permissions listed on the requirements page.
- Decide, per shared pool, whether a failed or timed-out preparation should block users or leave Cloud PCs **Provisioned with warnings**.

### At rollout
- Create an **Automatic** device preparation policy and select its apps and scripts under **Configuration settings**.
- Select the policy in the shared provisioning policy under **Windows Autopilot**, and set **Minutes allowed before device preparation fails** to cover the install time.
- Start with a small assignment and check results before provisioning the full pool.

### After rollout
- Check **Windows Autopilot device preparation deployment status** (Devices > Enrollment > Monitor) for failures and timeouts.
- Revisit the timeout when apps or scripts are added to the policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which device preparation policy a shared Cloud PC provisioning policy runs</strong><br><small class="controls__note">Under Windows Autopilot, select Autopilot Device preparation policy. Request body sets autopilotConfiguration (devicePreparationProfileId). Needs CloudPC.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Windows 365 › Provisioning policies › Create policy › General › Experience › Access a full Cloud PC desktop › License type › Frontline › Frontline type › Shared › Image › Configuration › Windows Autopilot <a href="https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can connect to a Cloud PC whose device preparation failed or timed out</strong><br><small class="controls__note">Under Windows Autopilot, select Prevent users from connection to Cloud PC upon installation failure or timeout. Request body sets autopilotConfiguration onFailureDeviceAccessDenied (default false).</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Windows 365 › Provisioning policies › Create policy › General › Experience › Access a full Cloud PC desktop › License type › Frontline › Frontline type › Shared › Image › Configuration › Windows Autopilot <a href="https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minutes allowed before device preparation fails</strong><br><small class="controls__note">Under Windows Autopilot, set Minutes allowed before device preparation fails. Request body sets autopilotConfiguration applicationTimeoutInMinutes (30 to 360 in Graph; the tutorial gives 10 to 360).</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Windows 365 › Provisioning policies › Create policy › General › Experience › Access a full Cloud PC desktop › License type › Frontline › Frontline type › Shared › Image › Configuration › Windows Autopilot <a href="https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps and PowerShell scripts an automatic device preparation policy installs</strong><br><small>Group</small><br><small class="controls__note">Up to 25 managed apps. Apps and scripts must be assigned to the policy's device group; scripts run in System context. On Configuration settings, use Apps &gt; Add to select apps and Scripts &gt; Add to select scripts.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › By platform › Windows › Device onboarding › Enrollment › Windows Autopilot device preparation › Device preparation policies › Create › Automatic › Introduction › Basics › Device group › Configuration settings <a href="https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-autopilot-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Intune permissions a custom role grants for administering device preparation</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets rolePermissions. Required: Device configurations, Enrollment time device membership assignment, and Read on Managed apps, Mobile apps, Organization.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › Manage › All roles › Create › Intune role › Basics › Permissions <a href="https://learn.microsoft.com/autopilot/device-preparation/requirements" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The device preparation policy and the provisioning policy are separate objects: the device preparation policy chooses what is installed, and the provisioning policy decides which Cloud PCs run it, how long it may take and what happens on failure. The Graph property **onFailureDeviceAccessDenied** defaults to `false`, so unless an admin sets it, Cloud PCs that fail preparation stay available to users. Microsoft Learn documents no Microsoft Graph operation described as creating an automatic device preparation policy at the time of writing (November 2026); the provisioning-policy settings are scriptable through the beta Graph API.

## Open questions

- Does device preparation run again when shared Cloud PCs are bulk reprovisioned, or only when they are first created? Watch the Windows 365 Flex shared documentation.
- When will the Intune portal and tutorial labels change from **Frontline** to **Flex**, and do both appear during the transition?
- Which timeout range applies: 10 to 360 minutes (tutorial) or 30 to 360 (Graph reference)?
- Will the roadmap item's In development status be updated to match the general availability stated on Learn in May 2026?

<!-- rationale
risk: Low. Device preparation runs only where an admin links a policy to a Cloud PC provisioning policy; the main exposure is a failed or slow install leaving shared Cloud PCs unusable or incomplete.
cost: Low. Device preparation needs one of the Intune-bearing subscriptions on its requirements page and Cloud PCs need Windows 365 Flex licences already held; no separate charge is published, so the cost is admin time.
impact: Low. Intune and Windows 365 admins configure it; shared Cloud PC users notice only that the apps and scripts chosen by the admin are already installed when they connect.
-->

<!-- verifier-findings (2026-12-19, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Who; changes / availability: The May 11, 2026 Autopilot release note announces general availability for Flex shared automatic device preparation. | Found: Date added: May 11, 2026 Use Windows Autopilot device preparation policies in the automatic flow to provision Cloud PCs at creation. This feature is generally available for: - Windows 365 Enterprise - Windows 365 Flex (dedicated) - Windows 365 Flex (shared) | Fix: Keep the dated announcement and add: 'The Autopilot device preparation FAQ still lists automatic deployment for Frontline shared devices as in preview.' Cite https://learn.microsoft.com/autopilot/device-preparation/faq, which says 'Automatic deployment for Windows 365 Frontline for shared devices (in preview).' | Source: https://learn.microsoft.com/autopilot/device-preparation/whats-new
- [supported, minor] What's changing; Scope: Who / availability: Automatic device preparation is in public preview for Windows 365 Reserve. | Found: This feature is in public preview for Windows 365 Reserve licenses. | Fix: Keep the May 11 announcement explicitly historical. Replace the Reserve qualification in Scope with: 'The Windows 365 release notes for the week of August 24, 2026 announce general availability for Reserve, although the Autopilot overview still says public preview.' The already cited https://learn.microsoft.com/windows-365/enterprise/whats-new says 'Autopilot Device Preparation for Windows 365 Reserve is now generally available.' | Source: https://learn.microsoft.com/windows-365/enterprise/autopilot-device-preparation
- [supported, minor] Why it matters / behaviour: Microsoft states that all user data is deleted when a user signs out of a shared Cloud PC. | Found: When a user signs out from the Cloud PC, all user data is deleted and the Cloud PC is released for another user to start using. | Fix: Replace the deletion statement with: 'User data is deleted from the shared Cloud PC after sign-out and the Cloud PC is released for another user; when User Experience Sync (UES) is enabled, user-specific app data and Windows settings are stored in the cloud.' The same cited page's comparison table explicitly gives this UES qualification. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: At rollout / admin-path: The printed Intune shared provisioning-policy creation route reaches the Windows Autopilot policy-link setting. | Found: Under Windows Autopilot: Next to Autopilot Device preparation policy, use the drop-down menu to select the automatic Windows Autopilot device preparation policy | Fix: Set controls[0].ui.path and its rendered counterpart to 'Devices > Device onboarding > Windows 365 > Provisioning policies > Create policy > General > Experience > Access a full Cloud PC desktop > License type > Frontline > Frontline type > Shared > Image > Configuration > Windows Autopilot > Autopilot Device preparation policy'. The existing path stops on the right settings page. | Source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy
- [supported, minor] controls[1].ui; controls[1].note; Governance controls table / admin-path: The printed Intune shared provisioning-policy creation route reaches the failure-or-timeout connection control. | Found: To prevent users from connecting to the Cloud PC if the deployment fails or times out, select the option Prevent users from connection to Cloud PC upon installation failure or timeout. | Fix: Set controls[1].ui.path and its rendered counterpart to 'Devices > Device onboarding > Windows 365 > Provisioning policies > Create policy > General > Experience > Access a full Cloud PC desktop > License type > Frontline > Frontline type > Shared > Image > Configuration > Windows Autopilot > Prevent users from connection to Cloud PC upon installation failure or timeout'. | Source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy
- [supported, minor] controls[2].ui; controls[2].note; Governance controls table; At rollout / admin-path: The printed Intune shared provisioning-policy creation route reaches the device preparation timeout setting. | Found: Next to Minutes allowed before device preparation fails, enter a value between 10 - 360 minutes | Fix: Set controls[2].ui.path and its rendered counterpart to 'Devices > Device onboarding > Windows 365 > Provisioning policies > Create policy > General > Experience > Access a full Cloud PC desktop > License type > Frontline > Frontline type > Shared > Image > Configuration > Windows Autopilot > Minutes allowed before device preparation fails'. | Source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy
- [supported, minor] controls[3].ui; controls[3].note; Governance controls table; At rollout / admin-path: The printed Automatic-policy creation path reaches Configuration settings, containing Apps > Add and Scripts > Add. | Found: Under the Apps section: Select Add. The Select Apps pane opens. Under the Scripts section: Select Add. The Select Scripts pane opens. | Fix: Set controls[3].ui.path and its rendered counterpart to 'Devices > By platform > Windows > Device onboarding > Enrollment > Windows Autopilot device preparation > Device preparation policies > Create > Automatic > Introduction > Basics > Device group > Configuration settings > Apps > Add'. Keep the note's parallel 'Scripts > Add' route. | Source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-autopilot-policy
- [supported, minor] controls[4].ui; controls[4].note; Governance controls table / admin-path: Tenant administration > Roles > Manage > All roles > Create > Intune role > Basics > Permissions reaches the custom role permission controls. | Found: In the Permissions page, under Select a category below to configure settings., find the following settings. After you find a setting, expand it, and then change to the following permissions: | Fix: Set controls[4].ui.path and its rendered counterpart to 'Tenant administration > Roles > Manage > All roles > Create > Intune role > Basics > Permissions > category > permission'. In the note, specify: 'Device configurations: Read, Delete, Assign, Create, Update = Yes; Enrollment programs: Enrollment time device membership assignment = Yes; Managed apps, Mobile apps and Organization: Read = Yes.' The current path stops on the correct Permissions page. | Source: https://learn.microsoft.com/autopilot/device-preparation/requirements
- [supported, minor] Scope: Prerequisites; Governance guidance: Before rollout / applicability: Device preparation uses an assigned device group. | Found: The device group specified in the Windows Autopilot device preparation policy needs to be an assigned security device group. | Fix: Change 'an assigned device group' to 'an assigned security device group' in Scope and the matching checklist wording. Add https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-device-group to sources. | Source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-device-group
- [supported, minor] Scope: Join type / applicability: The Windows 365 page says device preparation can be used with Entra join and Hybrid Entra join provisioning policies. | Found: Windows 365 supports both Entra join and Hybrid Entra join during provisioning. Device Preparation can be used in provisioning policies with these features enabled. | Fix: Replace the bullet with: 'For this shared-mode provisioning route, the tutorial instructs admins to select Microsoft Entra Join.' Cite the already listed https://learn.microsoft.com/autopilot/device-preparation/tutorial/automatic/automatic-cloud-pc-provisioning-policy. Add: 'The Windows 365 overview says Hybrid Entra join is supported, while the Autopilot FAQ says only Microsoft Entra join is supported.' Cite https://learn.microsoft.com/autopilot/device-preparation/faq. | Source: https://learn.microsoft.com/windows-365/enterprise/autopilot-device-preparation
- [contradicted, minor] Governance guidance: Before rollout and After rollout; Governance controls / consistency: The governance checklist's controls are all represented in the controls table. | Found: Checklist: 'Create an assigned device group'; 'Set each script to run in the System context'; 'Check Windows Autopilot device preparation deployment status'. Table: policy link, failure access, timeout, app/script selection, custom-role permissions. | Fix: Remove the Before rollout bullets beginning 'Create an assigned device group' and 'Set each script to run', and the After rollout bullet beginning 'Check Windows Autopilot device preparation deployment status'. These checklist controls have no table rows; do not add rows for this correction.
-->
