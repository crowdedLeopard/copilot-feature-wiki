---
title: "Microsoft Purview Endpoint DLP: scope policies to specific Mac devices and device groups"
slug: "microsoft-purview-endpoint-data-loss-prevention-mac-device-and-device-group-based-policy-s"
roadmapId: 526792
topic: "governance"
products: ["Microsoft Purview"]
summary: "Endpoint DLP policies can now target devices and device groups as well as users, including on macOS (build 101.25072 or newer). Nothing narrows until an admin picks devices; review it if you need different rules for one user on different Macs."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Endpoint DLP is Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance, per the Microsoft Purview service description. Nothing specific to device scoping is published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","dlp","endpoint-dlp","macos","device-onboarding","entra-id","policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 526792"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526792"
    kind: "roadmap"
  - title: "Create a DLP policy that uses device scoping"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Onboard macOS devices into Microsoft 365 overview"
    url: "https://learn.microsoft.com/purview/device-onboarding-macos-overview"
    kind: "learn"
  - title: "Get started with endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-getting-started"
    kind: "learn"
  - title: "Learn about Endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Set-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancepolicy"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Per-device configuration status, policy sync status and valid user for Endpoint DLP (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync"
    kind: "learn"
  - title: "Per-device configuration status, policy sync status and valid user for Endpoint DLP (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-security-runhuntingquery"
    kind: "learn"
videos: []
related: ["endpoint-dlp","microsoft-purview-endpoint-data-loss-prevention-device-health-reporting-dashboard-559267","microsoft-purview-endpoint-data-loss-prevention-endpoint-dlp-device-status-api-542792","microsoft-purview-endpoint-data-loss-prevention-allow-customer-to-scope-jit-audit-to-speci"]
controls:
  - governs: "Which devices and device groups an Endpoint DLP policy applies to"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > policies > Create policy > Enterprise applications & devices > Custom > Custom policy > Full directory > Devices > Edit > Specific devices and device groups"
      docs: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping"
    api: null
    note: "Default is All devices and device groups. The walkthrough accepts the default user scope All users, groups, and adaptive scopes; both scopes must match for enforcement."
  - governs: "Per-device configuration status, policy sync status and valid user for Endpoint DLP"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Device onboarding > Devices"
      docs: "https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync"
    api:
      kind: "graph"
      call: "POST /v1.0/security/runHuntingQuery"
      docs: "https://learn.microsoft.com/graph/api/security-security-runhuntingquery"
    note: "Read-only monitoring. Via Graph, query the DeviceInfo table's DlpInfo column; least privileged permission is ThreatHunting.Read.All."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-29"
    note: "New briefing: device and device-group scoping for Endpoint DLP policies, including Macs on build 101.25072 or newer."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 44
  unconfirmed: 6
  contradicted: 1
  attempts: 1
  hash: "a69d92d50c169f5ffe6b2e425deeb7da"
---

## What's changing

Microsoft Purview Endpoint data loss prevention (DLP) policies can now be scoped to devices and device groups as well as to users and user groups, and the roadmap item brings this to Mac devices. Microsoft's example is giving the same user different policies on different Mac devices.

The [DLP policy reference](https://learn.microsoft.com/purview/dlp-policy-reference#policy-scoping) states that a policy with the **Devices** location is enforced on an endpoint only when *both* the user and the device are in the policy scope: a user in scope on a device outside it is not covered, and the reverse is also true. The default setting for DLP policies is **All users and groups** on **All devices and device groups**. Administrators narrow it with **Specific devices and device groups** or **Exclude devices and device groups**. The device-scoping walkthrough uses dynamic device groups in Microsoft Entra ID as the usual way to define those groups.

On macOS the reference says to use build 101.25072 or higher for this feature, and the macOS onboarding page lists "101.25072 or newer build is required" against roadmap ID 526792. Device scoping does not support Microsoft Entra registered devices.

The roadmap record lists the item as Launched, at General Availability, with a target of December CY2025, for Worldwide, GCC, GCC High and DoD.

## Why it matters

Until a policy is changed, the device scope stays at the default of all devices and device groups, so existing Endpoint DLP policies keep applying to every onboarded device their users sign in to. The value is precision: a stricter USB or printing rule for shared or kiosk Macs, or a rule that applies on Windows devices but not on a user's Mac, without splitting users into separate groups.

The cost of that precision is a second condition that must hold for a policy to apply. A Mac that runs an older build, or that is only Entra registered, or that drops out of a dynamic device group, falls outside a device-scoped policy and is not covered by it. Plan to treat device group membership and Mac build level as part of the DLP policy, not as separate endpoint housekeeping.

## Risk assessment

**Data exposure**
- A device-scoped policy is enforced only when both the user and the device are in scope, so a Mac missing from the device group is not covered by that policy. Check coverage per device on **Settings > Device onboarding > Devices** (controls table).
- Device scoping does not support Microsoft Entra registered devices, so Macs that are only Entra registered are outside what device scope can target.

**Security & identity**
- Device groups are commonly defined as dynamic device groups in Microsoft Entra ID, so whoever can change those groups or their membership rules can change which Macs a DLP policy covers.
- Microsoft's getting-started page warns that where a policy is scoped to devices whose signed-in users do not meet the onboarding criteria, those users or devices should be explicitly excluded, or enforcement may behave unexpectedly.

**Autonomy & actions**
- No change: the feature adds a scoping condition and takes no new action on files.

**Change & support**
- Macs below build 101.25072 do not get the feature, which can make one user's experience differ between devices in ways the help desk will need to explain.
- Policy updates generally take about an hour to synchronise across the service, so a scope change is not immediate.

## Cost and licensing

The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-data-loss-prevention-endpoint-data-loss-protection-dlp) lists Endpoint Data Loss Prevention (DLP) as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. Device scoping is an option inside Endpoint DLP policies; no licence, price or meter specific to it is published.

Indirect costs are admin time: building and maintaining Entra ID device groups, updating Macs to build 101.25072 or newer, and testing device-scoped policies in simulation before enforcing them.

## Scope

- **Who configures it:** the device-scoping walkthrough is written for an unrestricted admin creating a full directory policy.
- **Devices:** onboarded Windows and macOS devices; on macOS, build 101.25072 or newer. Microsoft Entra registered devices are not supported for device scoping.
- **Prerequisites:** devices already onboarded and reporting into Activity explorer; a device group, commonly a dynamic device group in Microsoft Entra ID.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Status:** Launched, General Availability, target December CY2025.

## Governance guidance

### Before rollout
- Identify which Endpoint DLP rules need to differ by device (shared Macs, kiosk devices, finance machines) and which can stay user-scoped.
- Check Mac build levels and Entra join state on **Settings > Device onboarding > Devices**, since Macs below 101.25072 and Entra registered devices cannot be targeted.
- Create the Microsoft Entra ID dynamic device groups the policies will use, and restrict who can edit their membership rules.

### At rollout
- Create the device-scoped policy in the Purview portal under **Specific devices and device groups** on the **Devices** location, and keep the walkthrough's default of running it in simulation mode first.
- Exclude users or devices that do not meet the onboarding criteria, as Microsoft's getting-started page advises.

### After rollout
- Review the **Valid user** attribute and policy sync status for scoped Macs on the device onboarding page, or query the `DeviceInfo` table's `DlpInfo` column through advanced hunting.
- Recheck device group membership after Mac fleet changes, because a device that leaves the group drops out of the policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which devices and device groups an Endpoint DLP policy applies to</strong><br><small>Group</small><br><small class="controls__note">Default is All devices and device groups. The walkthrough accepts the default user scope All users, groups, and adaptive scopes; both scopes must match for enforcement.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › policies › Create policy › Enterprise applications &amp; devices › Custom › Custom policy › Full directory › Devices › Edit › Specific devices and device groups <a href="https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Per-device configuration status, policy sync status and valid user for Endpoint DLP</strong><br><small>Tenant</small><br><small class="controls__note">Read-only monitoring. Via Graph, query the DeviceInfo table's DlpInfo column; least privileged permission is ThreatHunting.Read.All.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Device onboarding › Devices <a href="https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/runHuntingQuery</code> <a href="https://learn.microsoft.com/graph/api/security-security-runhuntingquery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Device scope works alongside user scope: Microsoft documents that a policy applies only where both match, so narrowing either side narrows coverage. The policy wizard also offers **Exclude devices and device groups** under **All devices and device groups** for the opposite case. The device groups themselves are managed in Microsoft Entra ID, outside Purview, so the Entra group owners and administrators effectively control a device-scoped policy's reach.

The Security & Compliance PowerShell references for New-DlpCompliancePolicy and Set-DlpCompliancePolicy describe the Endpoint DLP location parameters as taking user accounts, and document no parameter for device or device-group scope at the time of writing (November 2026). The Set-DlpCompliancePolicy parameters for the Endpoint DLP location require the Compliance Administrator or Compliance Data Administrator role in Microsoft Entra ID.

## Open questions

- Which component on the Mac does build 101.25072 refer to, and how can admins report the build across the fleet? Watch the macOS onboarding page.
- Will Security & Compliance PowerShell gain a parameter for device and device-group scope, so device-scoped policies can be scripted? Watch the Set-DlpCompliancePolicy reference.
- Are group types other than dynamic device groups in Microsoft Entra ID supported for device scope, and is there a limit on the number of device groups per policy? Watch the DLP policy reference.
- How does a device-scoped policy behave on a Mac that is briefly outside its group while dynamic membership is being recalculated?

<!-- rationale
risk: Low. A policy's device scope defaults to All devices and device groups, so nothing changes until an admin narrows it; the exposure is a device-scoped policy that silently stops applying where a user or device falls outside the scope.
cost: Low. Endpoint DLP is included in Microsoft 365 E5/A5/G5 and the Purview and Information Protection & Governance plans the service description lists; the cost is admin time building device groups and updating Macs.
impact: Low. Only compliance and security admins see the new scoping option; end users notice only if a device-scoped policy is set up and changes which rules apply on their Mac.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: second paragraph / applicability: A Mac running an older build falls outside a device-scoped policy and is not covered by it. | Found: Searched: 'Endpoint DLP device scoping older macOS build enforcement policy ignored'; read DLP policy reference, macOS onboarding overview and Endpoint DLP learn-about. They require build 101.25072 but do not state enforcement behavior on older builds. | Fix: Replace the older-build enforcement assertion with 'Device scoping on macOS requires build 101.25072 or newer.' Do not infer that an older build causes a policy to stop applying. Source: https://learn.microsoft.com/purview/device-onboarding-macos-overview.
- [unsupported, blocker] Why it matters: second paragraph / applicability: A Mac that is only Entra registered falls outside a device-scoped policy and is not covered by it. | Found: Searched: 'Endpoint DLP device scoping macOS older build 101.25072 policy enforcement Entra registered device build join status'; read DLP policy reference and device-scoping walkthrough. Unsupported registration is stated, but its runtime enforcement outcome is not. | Fix: Remove the assertion that Entra registration causes a policy to stop applying; retain only 'Device scoping does not support Microsoft Entra registered devices.' Source: https://learn.microsoft.com/purview/dlp-policy-reference.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no new action on files. | Found: Searched: 'Endpoint DLP device scoping feature no new actions files'; read device-scoping walkthrough, DLP policy reference and Endpoint DLP learn-about. They describe scoping and existing protective actions, not an explicit guarantee of no new actions. | Fix: Replace the bullet with 'The feature adds device scope alongside user scope.' Source: https://learn.microsoft.com/purview/dlp-policy-reference.
- [unsupported, blocker] Governance guidance: Before rollout, second bullet / admin-path: Administrators can check the Mac build against 101.25072 at Purview Settings > Device onboarding > Devices. | Found: Searched: 'Purview Device onboarding Devices macOS build version Entra join status device scoping'; read dlp-edlp-tshoot-sync and macOS onboarding overview. Device details list Defender engine/client versions, but do not identify the field corresponding to build 101.25072. | Fix: Remove the claimed reporting location for the build check. Replace the second Before rollout bullet with 'Confirm that Macs meet the documented build 101.25072 prerequisite and that devices are not merely Microsoft Entra registered before using device scope.' Sources: https://learn.microsoft.com/purview/device-onboarding-macos-overview and https://learn.microsoft.com/purview/dlp-policy-reference.
- [unsupported, blocker] Governance guidance: Before rollout, second bullet / admin-path: Administrators can check Entra join state at Purview Settings > Device onboarding > Devices. | Found: Searched: 'Purview Devices list Entra join type device build version Device onboarding'; read dlp-edlp-tshoot-sync and Entra manage-device-identities search excerpts. Join type is documented in Entra's device list, not in the cited Purview device attributes. | Fix: Remove the assertion that Purview's device list reports Entra join state; use the narrowed Before rollout bullet specified for the build-location finding, without a reporting path.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The printed Purview policy-creation path reaches Specific devices and device groups. | Found: Select the **Custom** from the **Categories** then **Custom policy** template from **Regulations**. ... Accept the default **Full directory** under **Admin units**. ... Select **Edit** on the **Devices** location. ... Select **Specific devices and device groups** | Fix: Include the omitted headings: 'Data loss prevention > policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom policy > Admin units > Full directory > Devices > Edit > Specific devices and device groups'. Source: https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping. | Source: https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping
- [supported, minor] controls[1].ui; Risk assessment; Governance guidance: After rollout / admin-path: Settings > Device onboarding > Devices is the Purview page for per-device configuration, policy sync and valid-user information. | Found: Sign in to the Microsoft Purview portal > **Settings** (gear icon in the upper right corner) > **Device onboarding** > **Devices**. ... Select a device to open the details pane for more information on the specific device attributes under **Device details**. | Fix: Complete controls[1].ui.path as 'Settings > Device onboarding > Devices > device > Device details'. Source: https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync. | Source: https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync
- [supported, minor] controls[1].api / command: POST /v1.0/security/runHuntingQuery runs a read-only advanced-hunting query for device data. | Found: POST https://graph.microsoft.com/v1.0/security/runHuntingQuery ... In the request body, provide a JSON object with the `Query` property, and optionally include the `Timespan` and `workspaceId` properties. | Fix: Add to controls[1].note: 'The request body's Query property supplies the KQL query.' Keep the method and versioned path unchanged. Source: https://learn.microsoft.com/graph/api/security-security-runhuntingquery. | Source: https://learn.microsoft.com/graph/api/security-security-runhuntingquery
- [supported, minor] Security & identity; Governance controls: first paragraph / behaviour: Changing Entra dynamic group membership rules can change the devices a device-scoped policy covers. | Found: If users or devices satisfy a rule on a group, they're added as members of that group. If they no longer satisfy the rule, they're removed. You can't manually add or remove a member of a dynamic membership group. | Fix: Cite https://learn.microsoft.com/entra/identity/users/groups-dynamic-membership for the dynamic-membership premise. The effect on policy reach is the wiki's analysis based on the already-cited user-and-device scope rule. | Source: https://learn.microsoft.com/entra/identity/users/groups-dynamic-membership
- [unsupported, minor] rationale: impact / behaviour: Only compliance and security admins see the new scoping option. | Found: Searched: 'Purview Endpoint DLP device scoping administrator permissions view policy security reader compliance administrator'; read device-scoping walkthrough and DLP policy-reference permissions excerpts. No passage restricts visibility exclusively to these audiences. | Fix: Replace the first sentence of the impact rationale with 'Low. The new scoping option is an administrator configuration control.' Keep the existing conditional statement about end-user impact. Source: https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping.
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: The checklist asks administrators to create, restrict editing of and recheck Entra device groups, but the controls table has no group-management row. | Found: Create the Microsoft Entra ID dynamic device groups the policies will use, and restrict who can edit their membership rules. ... Recheck device group membership after Mac fleet changes ... The table lists only policy device scope and DLP device-status monitoring. | Fix: The Entra group-management steps have no corresponding controls-table row. Remove those checklist steps or narrow them to advice to confirm group readiness without directing configuration of an unlisted control; do not add a new row as part of this correction.
-->
