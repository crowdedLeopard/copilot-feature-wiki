---
title: "Windows 365 Flex (formerly Frontline) in Shared mode: provisioning regions in Germany and South Korea"
slug: "windows-365-frontline-in-shared-mode-availability-for-germany-west-central-korea-central-k"
roadmapId: 495262
topic: "modern-work"
products: ["Windows 365"]
summary: "Shared-mode Windows 365 Flex Cloud PCs can be provisioned in more Azure regions. Learn lists Germany West Central and Korea Central; Korea South, named in the roadmap title, is not listed. Admins choose the region per provisioning policy."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Covered by Windows 365 Flex licences, which are pooled at tenant level and bought in the Microsoft 365 admin center. Each user also needs Windows Enterprise, Microsoft Intune and Microsoft Entra ID P1. No region-specific price is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["windows-365","frontline","intune","data-residency"]
sources:
  - title: "Microsoft 365 Roadmap 495262"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495262"
    kind: "roadmap"
  - title: "Requirements for Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/requirements"
    kind: "learn"
  - title: "What is Windows 365 Flex?"
    url: "https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex"
    kind: "learn"
  - title: "What's new in Windows 365 Enterprise and Windows 365 Flex"
    url: "https://learn.microsoft.com/windows-365/enterprise/whats-new"
    kind: "learn"
  - title: "Create provisioning policies"
    url: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    kind: "learn"
  - title: "Windows 365 Flex licensing"
    url: "https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license"
    kind: "learn"
  - title: "GPU Cloud PCs in Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/gpu-cloud-pc"
    kind: "learn"
  - title: "cloudPcDomainJoinConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-1.0"
    kind: "docs"
  - title: "Azure region in which a policy's Shared-mode Cloud PCs are provisioned (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which Entra groups a provisioning policy is assigned to (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["windows-365-concurrency-assignment-for-windows-365-frontline-in-dedicated-mode","microsoft-intune-autopilot-device-preparation-for-windows-365-frontline-shared-general-ava","data-residency"]
controls:
  - governs: "Azure region in which a policy's Shared-mode Cloud PCs are provisioned"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > License type > Windows 365 Flex > Windows 365 Flex type > Shared > Join type > Microsoft Entra Join > Network > Microsoft hosted network > Geography > Region"
      docs: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/{id}"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0"
    note: "Shared mode takes one specific region. The request body sets domainJoinConfigurations. Needs CloudPC.ReadWrite.All."
  - governs: "Which Entra groups a provisioning policy is assigned to"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > Assignments > Select groups"
      docs: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta"
    note: "Removing the group from a Shared-mode policy deprovisions its Cloud PCs without a grace period. Beta API."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-03-13T22:00:48"
changes:
  - date: "2026-12-09"
    note: "New briefing: Learn lists Germany West Central and Korea Central for Shared mode; Korea South is not yet listed."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 57
  unconfirmed: 2
  contradicted: 5
  attempts: 1
  hash: "46c5c704629c0229aedb5672e5022a4b"
---

## What's changing

Microsoft is adding Azure regions in which Windows 365 Flex Cloud PCs in Shared mode can be provisioned. Windows 365 Frontline was renamed Windows 365 Flex in May 2026; Microsoft says the product, licensing and capabilities are unchanged. In Shared mode one licence provisions one Cloud PC that a group of users shares one at a time, and all user data is deleted when a user signs out.

The roadmap title names Germany West Central, Korea Central and Korea South, while its description mentions only Korea Central. Microsoft Learn's What's new page (week of March 9, 2026) states that Windows 365 Flex in Shared mode is now available in Germany West Central and Switzerland North. The supported-regions table on the Windows 365 requirements page, which the Flex page points to for Shared mode regions, lists Korea Central under South Korea. Korea South does not appear in that table at the time of writing (December 2026).

Shared mode takes one region per policy: the requirements page says it "requires selection of one specific Azure region" and that multi-region selection is not available for this SKU. On a Microsoft hosted network the administrator picks a Geography and then a Region; with an Azure network connection (ANC), the ANC must be in the same region.

The roadmap record lists the item as In development, with a target of July CY2025, for General Availability and Targeted Release in the Worldwide cloud on Desktop. Learn already documents Germany West Central as available, so the record and Learn disagree on status.

## Why it matters

For organisations with shift workers in Germany or South Korea, these regions put shared Cloud PCs closer to the people using them. Microsoft says the Germany West Central expansion supports lower latency and local data residency requirements for shift-based and shared access, which matters where works councils or data protection officers ask where session hosts run.

The change reaches nobody by itself. A Cloud PC is provisioned in one of these regions only when an administrator selects it in a Shared-mode provisioning policy. The practical work is moving existing shared users: a group removed from a Shared-mode policy's assignment has its Cloud PCs deprovisioned with no grace period, so a region change needs a planned cut-over between shifts.

## Risk assessment

**Data exposure**
- Shared-mode Cloud PCs run in the region chosen in the provisioning policy. A policy left on another region keeps sessions there; the **Region** setting in the policy is the control.
- User data on a shared Cloud PC is deleted at sign-out, so moving region does not carry user files across. Where User Experience Sync is on, app data and Windows settings are stored in cloud storage.

**Security & identity**
- Access is still by Microsoft Entra group assignment on the policy, and removing a user from the group removes access. The region expansion documents no new identity path.

**Autonomy & actions**
- Once a policy is created and assigned, Windows 365 starts provisioning Cloud PCs automatically. Nothing about the new regions provisions anything without such a policy.

**Change & support**
- Removing the group from an existing Shared-mode policy deprovisions its Cloud PCs without a grace period, so users lose their session host until the new policy has provisioned.
- Cross region disaster recovery is listed as not yet supported for Windows 365 Flex, so a Shared-mode pool in one of these regions depends on that region.
- Korea South is named on the roadmap but not in Learn's region table; users promised a Korea South host will not find it in the Region list.

## Cost and licensing

Shared mode uses Windows 365 Flex licences. The [Windows 365 Flex licensing page](https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license) says these are pooled licences applied at tenant level, bought through the Microsoft 365 admin center, and that each user must be licensed for Windows 11 Enterprise or Windows 10 Enterprise, Microsoft Intune and Microsoft Entra ID P1. Those three are included in, among others, Microsoft 365 E3, E5, F3 and Business Premium.

In Shared mode a single licence provisions one Cloud PC and provides one concurrent session, and the [Flex overview](https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex) says the concurrency buffer does not exist for Shared mode. The number of licences allocated to the group sets the maximum active sessions.

The licensing page publishes no price difference by region. The indirect cost is admin time to build or rebuild provisioning policies and to plan the cut-over.

## Scope

- **Users:** members of the Microsoft Entra group assigned to a Shared-mode provisioning policy, licensed as above.
- **Roles:** Intune Administrator or Windows 365 Administrator to provision Cloud PCs.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Flex page says Shared mode is currently only available for Azure Global Cloud.
- **Platforms:** Desktop, per the record.
- **Regions:** Learn documents Germany West Central (announced week of March 9, 2026) and lists Korea Central; Korea South is not listed. The GPU page lists Korea Central, but not Germany West Central, among regions for GPU Flex Cloud PCs in shared mode.
- **Prerequisites:** Intune default enrollment restrictions must allow the Windows (MDM) platform for corporate enrollment; an ANC used with Shared mode must be in the same region.

## Governance guidance

### Before rollout
- Confirm that Germany West Central or Korea Central appears in the **Region** list when creating a Shared-mode provisioning policy in the Microsoft Intune admin center, before promising users a local host.
- Check that every member of the target Entra group holds Windows Enterprise, Microsoft Intune and Microsoft Entra ID P1 licences.
- Place the virtual network for any Azure network connection in the same region as the policy.
- Decide how many Windows 365 Flex licences to allocate to the group, since that number sets its maximum concurrent sessions.

### At rollout
- Create the Shared-mode provisioning policy with the specific region, using an account with the Intune Administrator or Windows 365 Administrator role.
- Assign the policy to the Entra group, and remove the group from the old policy only after the new Cloud PCs have provisioned, because removal deprovisions without a grace period.
- Tell shift supervisors which Cloud PC friendly name users will see in Windows App.

### After rollout
- Check the Windows 365 utilization report for Flex licence use, as the Microsoft 365 admin center shows Flex licences as assigned to zero users.
- Watch the requirements page's region table and the What's new page for Korea South before planning a second Korean region.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Azure region in which a policy's Shared-mode Cloud PCs are provisioned</strong><br><small class="controls__note">Shared mode takes one specific region. The request body sets domainJoinConfigurations. Needs CloudPC.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › General › License type › Windows 365 Flex › Windows 365 Flex type › Shared › Join type › Microsoft Entra Join › Network › Microsoft hosted network › Geography › Region <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/{id}</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Entra groups a provisioning policy is assigned to</strong><br><small>Group</small><br><small class="controls__note">Removing the group from a Shared-mode policy deprovisions its Cloud PCs without a grace period. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › Assignments › Select groups <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both controls sit on the provisioning policy, so the region and the group are decided together. The Graph update call sets the region through the policy's **domainJoinConfigurations**; the [cloudPcDomainJoinConfiguration resource](https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-1.0) names the Azure region in **regionName**, which is used with Microsoft Entra joined Cloud PCs and left empty when an **onPremisesConnectionId** is given. Both Graph calls need the CloudPC.ReadWrite.All permission. Provisioning needs the Intune Administrator or Windows 365 Administrator role.

## Open questions

- Will Korea South be added to the supported-regions table for Shared mode, or has the roadmap title been superseded by the description, which names only Korea Central? Watch the Windows 365 requirements page.
- When will the roadmap item move from In development, given that Learn already lists Germany West Central as available for Shared mode?
- Will GPU Flex Cloud PCs in shared mode be offered in Germany West Central? Watch the GPU Cloud PCs page.

<!-- rationale
risk: Low. Shared-mode Cloud PCs are provisioned only in the one region an administrator picks in a provisioning policy, so the new regions reach nobody until a policy uses them.
cost: Low. Shared mode runs on the Windows 365 Flex licences a tenant already buys; the only cost the sources show for a new region is admin time to create or rebuild a provisioning policy. No region-specific price is published.
impact: Low. Endpoint administrators notice it, and frontline users notice it only when they are moved to a shared Cloud PC provisioned in Germany West Central or Korea Central.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Risk assessment: Data exposure / behaviour: All user data is deleted when a Shared-mode user signs out, without an exception in this statement. | Found: User Experience Sync preserves a user's Windows settings, application settings, application data, and files across sessions. | Fix: Replace the deletion statement with: 'Without User Experience Sync, user data is deleted at sign-out. With User Experience Sync enabled, Windows settings, application settings, application data and files persist across sessions.' Cite https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-experience-sync-overview. Apply the qualification in What's changing and Data exposure; the existing cloud-storage sentence does not qualify the earlier promise that all data is deleted. | Source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-experience-sync-overview
- [unsupported, major] Risk assessment: Data exposure / behaviour: Sign-out deletion means moving region does not carry user files across. | Found: Searched: Windows 365 Flex shared mode User Experience Sync change region files migration. Opened Flex and User Experience Sync overviews and provisioning overview; these do not establish this unqualified inference from sign-out deletion to regional migration. | Fix: Remove 'so moving region does not carry user files across'. Keep the independently documented sign-out behaviour with its User Experience Sync qualification, rather than infer migration behaviour from it.
- [unsupported, blocker] Risk assessment: Change & support / availability: Users promised a Korea South host will not find Korea South in the portal's Region list. | Found: Searched: Windows 365 Flex shared mode Korea South provisioning policy Region list; Windows 365 Flex shared mode Korea South region availability. Read requirements, What's new and create-provisioning-policy; none establishes the contents of a tenant's live Region dropdown. | Fix: Replace the bullet with: 'Korea South is named on the roadmap but is not listed in the Learn supported-regions table at the time of writing (December 2026).' Do not turn absence from the table into a claim that the portal excludes it.
- [contradicted, blocker] controls[0].ui; Governance controls: first table row / admin-path: The printed Create policy route reaches the Shared-mode Region control without an Experience type choice. | Found: 3. Choose Experience type: - Access a full Cloud PC desktop - Access only apps which run on a Cloud PC 4. Choose a License type: | Fix: Replace the path with 'Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Experience type > Access a full Cloud PC desktop > License type > Windows 365 Flex > Windows 365 Flex type > Shared > Join type > Microsoft Entra Join > Network > Microsoft hosted network > Geography > Region'. The cited page requires the experience choice before License type; this route explicitly chooses the desktop experience discussed by the briefing. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
- [contradicted, blocker] controls[0].api and note; Governance controls: region update explanation / command: PATCH /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/{id} sets a Shared-mode policy's region. | Found: For Windows 365 Flex devices in Shared mode, you can't change Experience, Entra ID Join type, Network, Geography, or Region settings. | Fix: Replace the call with 'POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies' and its docs with https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-beta. Replace the update explanation and row note with: 'The region is set when creating the policy through domainJoinConfigurations, using regionName for Microsoft Entra joined Cloud PCs on a Microsoft hosted network. Shared-mode Region cannot be changed after policy creation; create a new policy for another region. Requires CloudPC.ReadWrite.All. Beta API.' Cite https://learn.microsoft.com/windows-365/enterprise/provisioning and https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-beta. The create reference documents domainJoinConfigurations; the beta resource documents regionName. Do not retain the claim that the generic PATCH can change a Shared-mode region. | Source: https://learn.microsoft.com/windows-365/enterprise/provisioning
- [contradicted, blocker] controls[1].ui; Governance controls: second table row / admin-path: Create policy leads straight to Assignments > Select groups without the intervening wizard choices. | Found: Choose Experience type: Choose a License type: If you choose Windows 365 Flex, you must also select a Windows 365 Flex type: On the Image page, for Image type, select one of the following options: | Fix: Replace the path with 'Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Experience type > Access a full Cloud PC desktop > License type > Windows 365 Flex > Windows 365 Flex type > Shared > Join type > Microsoft Entra Join > Network > Microsoft hosted network > Geography > Region > Image > Image type > Gallery image > Select > image > Configuration > Windows settings > Language & Region > Scope tags > Assignments > Select groups'. This gives the documented desktop, hosted-network and gallery-image route, instead of skipping the choices that determine the wizard's next pages. Names, field values and Next buttons can remain omitted. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api and note; Governance controls: second table row / command: POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign assigns a policy to Entra groups. | Found: POST /deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign assignments: The collection of Cloud PC provisioning policy resources each to be assigned to the corresponding target group. | Fix: Keep the call and Beta API qualification. Add to the row note: 'The request body sets assignments; each target identifies its group with groupId.' The cited reference and example document these properties. | Source: https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: The checklist asks administrators to decide licence allocation and check utilization, but the table has no corresponding controls. | Found: Checklist: 'Decide how many Windows 365 Flex licences to allocate to the group' and 'Check the Windows 365 utilization report'. Table: region selection and which Entra groups the policy is assigned to. | Fix: The licence-allocation and utilization-report checklist steps have no corresponding control rows. Remove these two checklist bullets; retain their verified background facts in Cost and licensing. Do not add unverified control rows.
-->
