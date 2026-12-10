---
title: "Windows 365: Cloud PCs can be provisioned in the New Zealand North Azure region"
slug: "windows-365-available-from-new-zealand-north"
roadmapId: 481149
topic: "modern-work"
products: ["Windows 365"]
summary: "Windows 365 Enterprise and Flex Cloud PCs can be provisioned in New Zealand North. Policies set to the Australia & New Zealand geography can place new Cloud PCs there, so admins with Australia-only data rules should check region selections."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Covered by the licences Cloud PCs already need: Windows E3, Intune, Microsoft Entra ID P1 and Windows 365 for Enterprise; Windows E3, Intune and Microsoft Entra ID P1 for Flex users. The requirements page names no licence specific to a region."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["windows-365","data-residency","intune","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap 481149"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481149"
    kind: "roadmap"
  - title: "Requirements for Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/requirements"
    kind: "learn"
  - title: "What's new in Windows 365 Enterprise and Windows 365 Flex"
    url: "https://learn.microsoft.com/windows-365/enterprise/whats-new"
    kind: "learn"
  - title: "Enhance Microsoft Hosted Network Cloud PC Resiliency with Multi-Region Selection"
    url: "https://learn.microsoft.com/windows-365/enterprise/enhanced-resiliency-mhn"
    kind: "learn"
  - title: "Create provisioning policies"
    url: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    kind: "learn"
  - title: "Edit provisioning policies"
    url: "https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy"
    kind: "learn"
  - title: "Cloud PC Move"
    url: "https://learn.microsoft.com/windows-365/enterprise/move-cloud-pc"
    kind: "learn"
  - title: "Privacy, customer data, and customer content in Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/privacy-personal-data"
    kind: "learn"
  - title: "Configuration guidance for Windows 365 aligned to the ASD Blueprint"
    url: "https://learn.microsoft.com/compliance/anz/blueprint-windows365"
    kind: "learn"
  - title: "Geography, region group or region in which a new provisioning policy places Cloud PCs (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Region an existing provisioning policy uses for Cloud PCs provisioned from now on (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Moving a policy's existing Cloud PCs to the region now set in the policy (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-apply?view=graph-rest-beta"
    kind: "learn"
  - title: "Which Azure region each Cloud PC is currently in (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/virtualendpoint-list-cloudpcs?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["data-residency","windows-365-frontline-in-shared-mode-availability-for-germany-west-central-korea-central-k","windows-365-frontline-in-shared-mode-availability-for-switzerland-north-switzerland-west-n"]
controls:
  - governs: "Geography, region group or region in which a new provisioning policy places Cloud PCs"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Access a full Cloud PC desktop > Enterprise > Microsoft Entra Join > Microsoft hosted network > Geography > Region"
      docs: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies"
      docs: "https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0"
    note: "For Flex, choose Windows 365 Flex and Dedicated or Shared instead of Enterprise; Shared takes one region. The request body sets domainJoinConfigurations. Needs CloudPC.ReadWrite.All."
  - governs: "Region an existing provisioning policy uses for Cloud PCs provisioned from now on"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > policy > Properties > General > Edit"
      docs: "https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/{id}"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0"
    note: "Geography and Region are changed under Join type details. Existing Cloud PCs are unchanged until the change is applied (row 3). The request body sets domainJoinConfigurations."
  - governs: "Moving a policy's existing Cloud PCs to the region now set in the policy"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > policy > Apply this configuration > Region"
      docs: "https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/apply"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-apply?view=graph-rest-beta"
    note: "Enterprise and Flex Dedicated. Cloud PCs shut down and users are disconnected; restore points from the old region are deleted. The apply action covers settings such as region. Beta API."
  - governs: "Which Azure region each Cloud PC is currently in"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > All Cloud PCs > Region"
      docs: "https://learn.microsoft.com/windows-365/enterprise/enhanced-resiliency-mhn"
    api:
      kind: "graph"
      call: "GET /beta/deviceManagement/virtualEndpoint/cloudPCs"
      docs: "https://learn.microsoft.com/graph/api/virtualendpoint-list-cloudpcs?view=graph-rest-beta"
    note: "Region is a column hidden by default. The response's deviceRegionName gives each Cloud PC's region. Needs CloudPC.Read.All. Beta API."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2025-02-24T18:30:16"
changes:
  - date: "2026-12-10"
    note: "New briefing: New Zealand North is live in Microsoft Learn for Enterprise, Flex Dedicated and Flex Shared; covers how ANZ geography policies can place Cloud PCs there."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "90d3ee284d70795332c295773d6f3faa"
---

## What's changing

Windows 365 adds New Zealand North to the Azure regions in which Cloud PCs can be provisioned. Microsoft Learn's [What's new](https://learn.microsoft.com/windows-365/enterprise/whats-new) page records it in two steps: in the week of February 9, 2026, Windows 365 Enterprise and Windows 365 Frontline (Dedicated mode) became available in New Zealand North, and in the week of March 23, 2026, Windows 365 Flex in Shared mode became available there and selectable in Shared provisioning policies in Microsoft Intune. The [supported-regions table](https://learn.microsoft.com/windows-365/enterprise/requirements) lists New Zealand North in the New Zealand region group of the Australia & New Zealand (ANZ) geography, beside Australia East in the Australia region group.

The region is chosen in each provisioning policy, the Intune object that decides how and where Cloud PCs are built. On a Microsoft hosted network the administrator picks a **Geography**, then for **Region** all default regions in it, one region group, or specific regions; Shared mode requires one specific region. Microsoft's [multi-region selection page](https://learn.microsoft.com/windows-365/enterprise/enhanced-resiliency-mhn) says that by default all regions in the selected geography are opted in when Microsoft hosted network is selected, and that new Cloud PCs under multi-region policies are distributed across all selected regions that are in optimal health. A policy left at the ANZ geography level can therefore place new Cloud PCs in New Zealand North as well as Australia East.

For existing policies the page gives two signals. Its text says existing policies automatically map to the same regions previously selected in the older two-tier experience; its mapping table shows a policy that had Geography Australia with Region Automatic mapping to the ANZ geography with region groups Australia and New Zealand. Microsoft labels that table as configuration-mapping guidance, not an authoritative list. Changing a policy's region does not move Cloud PCs already provisioned until the change is applied.

The roadmap item is still marked In development, with a target of June CY2025, for General Availability in Worldwide (Standard Multi-Tenant) on Desktop. Microsoft Learn describes the region as already available, so the documentation is ahead of the roadmap status.

## Why it matters

This is a data location decision. Microsoft's [privacy page](https://learn.microsoft.com/windows-365/enterprise/privacy-personal-data) says the Cloud PC virtual disk, customer content, data and storage associated with a Cloud PC live in the Azure region the Cloud PC is provisioned in. For organisations in New Zealand, the region lets Cloud PCs sit in the country and closer to users, which Microsoft says helps improve performance.

For Australian organisations the question runs the other way. A policy set at the ANZ geography level can now put new Cloud PCs in New Zealand, and Microsoft's [ASD Blueprint configuration guidance for Windows 365](https://learn.microsoft.com/compliance/anz/blueprint-windows365) recommends Geography Australia with Region Automatic (recommended), the older selection that the mapping table maps to both the Australia and New Zealand region groups. The same guidance notes that the ISM has no mandatory requirements on data storage location, so whether New Zealand is acceptable is the organisation's own policy call. The region is already available; expect any policy that includes it to use it for new Cloud PCs without a further prompt, and check each ANZ policy now rather than after users are provisioned.

## Risk assessment

**Data exposure**
- Cloud PC disks and user data are stored in the region a Cloud PC is provisioned in. A provisioning policy with the ANZ geography and its default region selection can place new Cloud PCs in New Zealand North. Restricting the policy to the Australia region group or a specific region (controls rows 1 and 2) keeps new Cloud PCs in Australia.
- The privacy page says management data such as the machine name and diagnostic data is stored in Azure datacentres in North America, Europe or Asia Pacific, as defined by the tenant's location.

**Security & identity**
- With an Azure network connection the region is set by the connection in the policy, and for Flex in Shared mode the connection must be in the same region.

**Autonomy & actions**
- Windows 365 distributes new Cloud PCs across the selected regions on its own. The **Auto opt-in** checkbox on the Region choice adds future regions or region groups automatically as they become available, so a policy with it set takes new regions without a review.

**Change & support**
- Applying a new region to existing Cloud PCs shuts them down and disconnects users, and moving a Cloud PC to another region permanently deletes its restore points from the previous location (row 3).

## Cost and licensing

The [requirements page](https://learn.microsoft.com/windows-365/enterprise/requirements) states that Windows 365 Enterprise users must have licences for Windows E3, Intune, Microsoft Entra ID P1 and Windows 365, and that Windows 365 Flex users must have Windows E3, Intune and Microsoft Entra ID P1 and be in the security group of the provisioning policy. Provisioning in New Zealand North uses those licences; the page names no licence specific to a region.

The indirect costs are admin time to review each ANZ provisioning policy, and user downtime if existing Cloud PCs are moved, since a move shuts the Cloud PC down and can take several hours.

## Scope

- **Products:** Windows 365 Enterprise and Windows 365 Flex in Dedicated mode (from the week of February 9, 2026) and Flex in Shared mode (from the week of March 23, 2026), per Microsoft Learn.
- **Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant); platform Desktop.
- **Network:** Microsoft hosted network, where New Zealand North sits in the ANZ geography, or an Azure network connection in that region. Shared mode takes one specific region.
- **Roles:** Intune Administrator or Windows 365 Administrator to provision Cloud PCs. The Move device action (preview) needs an Intune role with the **Cloud PCs > Relocate** permission.
- **Existing Cloud PCs:** stay where they are until a region change is applied or they are moved.

## Governance guidance

### Before rollout
- List every provisioning policy whose geography is Australia & New Zealand (ANZ) in the Microsoft Intune admin center and note whether it selects the whole geography, a region group or specific regions (row 2).
- Decide with the data protection or compliance owner whether Cloud PC data may be stored in New Zealand, Australia, or both.
- Restrict policies that must stay in Australia to the Australia region group or Australia East (row 2), and confirm the Auto opt-in checkbox is clear on them.

### At rollout
- Create a policy for New Zealand users that selects New Zealand North, or the New Zealand region group (row 1); for Flex in Shared mode, select New Zealand North as the single region.
- Apply a changed region to existing Enterprise and Flex Dedicated Cloud PCs with **Apply this configuration** (row 3) in a maintenance window, after warning users that they will be disconnected.
- Record that restore points from the old region are deleted on a move, and take any needed copies first.

### After rollout
- Show the Region column in **All Cloud PCs**, or query deviceRegionName (row 4), to confirm which Cloud PCs sit in New Zealand North.
- Repeat the region check after each Windows 365 region announcement for policies that keep a geography-level selection.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Geography, region group or region in which a new provisioning policy places Cloud PCs</strong><br><small class="controls__note">For Flex, choose Windows 365 Flex and Dedicated or Shared instead of Enterprise; Shared takes one region. The request body sets domainJoinConfigurations. Needs CloudPC.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › General › Access a full Cloud PC desktop › Enterprise › Microsoft Entra Join › Microsoft hosted network › Geography › Region <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies</code> <a href="https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Region an existing provisioning policy uses for Cloud PCs provisioned from now on</strong><br><small class="controls__note">Geography and Region are changed under Join type details. Existing Cloud PCs are unchanged until the change is applied (row 3). The request body sets domainJoinConfigurations.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › policy › Properties › General › Edit <a href="https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/{id}</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Moving a policy's existing Cloud PCs to the region now set in the policy</strong><br><small class="controls__note">Enterprise and Flex Dedicated. Cloud PCs shut down and users are disconnected; restore points from the old region are deleted. The apply action covers settings such as region. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › policy › Apply this configuration › Region <a href="https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/apply</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-apply?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Azure region each Cloud PC is currently in</strong><br><small>Tenant</small><br><small class="controls__note">Region is a column hidden by default. The response's deviceRegionName gives each Cloud PC's region. Needs CloudPC.Read.All. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › All Cloud PCs › Region <a href="https://learn.microsoft.com/windows-365/enterprise/enhanced-resiliency-mhn" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/deviceManagement/virtualEndpoint/cloudPCs</code> <a href="https://learn.microsoft.com/graph/api/virtualendpoint-list-cloudpcs?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Region is a setting of each provisioning policy, not a tenant switch: rows 1 and 2 set where new Cloud PCs go, and row 3 moves those already provisioned. Editing a policy's region changes nothing for existing Cloud PCs until the configuration is applied. For Flex in Shared mode the edit page applies changes with **Reprovision** on the policy page instead of Apply this configuration. For individual Windows 365 Enterprise Cloud PCs, the [Move device action](https://learn.microsoft.com/windows-365/enterprise/move-cloud-pc) (preview, rolling out gradually from Microsoft Ignite 2026) moves selected Cloud PCs without changing their policy; a later reprovision returns them to the policy's region. The **Auto opt-in** checkbox, described on the [create page](https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy) beside the Region choice, decides whether future regions join a policy automatically. Provisioning requires the Intune Administrator or Windows 365 Administrator role; the Graph calls need CloudPC.ReadWrite.All, or CloudPC.Read.All for the list call.

## Open questions

- Did existing policies set to Geography Australia with Region Automatic, or to the ANZ geography level, start placing new Cloud PCs in New Zealand North when it launched? The multi-region page's text and its mapping table point different ways; watch that page.
- Will New Zealand North gain an alternate region for Cross-region Disaster Recovery and Disaster Recovery Plus? The alternate-regions table on the requirements page lists Australia Southeast for Australia East and nothing for New Zealand North.
- When will the roadmap item, still In development with a June CY2025 target, move to Launched to match Microsoft Learn?

<!-- rationale
risk: Medium. Cloud PC disks and user data live in the region a Cloud PC is provisioned in, and a policy set to the Australia & New Zealand geography opts in every region in it by default, so new Cloud PCs can land in New Zealand.
cost: Low. The region uses the Windows 365 Enterprise or Flex licences and their Windows E3, Intune and Microsoft Entra ID P1 prerequisites; the cost the sources show is admin time to review policies and plan moves.
impact: Low. Intune and Windows 365 administrators make the region choice; users notice only if their Cloud PC is moved, which shuts it down and disconnects them.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].governs; Governance controls: rows 1 and 2 set where new Cloud PCs go / applicability: Editing a policy changes the region used for Cloud PCs provisioned from now on, without a mode qualification. | Found: If you don't bulk Reprovision after making provisioning policy changes, any policy changes (for example a new image) will not apply on new Cloud PCs added to the pool, or to devices that are individually reprovisioned with a device action. | Fix: Change controls[1].governs to 'Region an existing Enterprise or Flex Dedicated provisioning policy uses for subsequently provisioned Cloud PCs'. Replace 'rows 1 and 2 set where new Cloud PCs go, and row 3 moves those already provisioned' with 'Row 1 selects placement for a new policy; row 2 changes placement for subsequently provisioned Enterprise and Flex Dedicated Cloud PCs; row 3 moves their existing Cloud PCs. For Flex Shared, bulk Reprovision on the policy page is required before policy changes apply even to new Cloud PCs added to the pool.' Keep the existing Shared Reprovision guidance. Source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy. | Source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api / command: POST /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies creates a policy with domainJoinConfigurations that can specify its provisioning region. | Found: POST https://graph.microsoft.com/v1.0/deviceManagement/virtualEndpoint/provisioningPolicies | Fix: Keep the call. Cite https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-1.0 for the regional configuration and change the regional API note to 'For a specific Microsoft-hosted region, set regionName inside domainJoinConfigurations with domainJoinType azureADJoin and leave onPremisesConnectionId empty.' That reference documents regionName as writable and regionGroup as read-only; do not imply this API documents the full three-tier geography selector. | Source: https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0
- [supported, minor] controls[1].ui / admin-path: Devices > Provision Cloud PCs > Provisioning policies > policy > Properties > General > Edit reaches the policy's editable general settings. | Found: On the provisioning policy page, under Properties, you can edit the General information, Image, and Assignments by selecting Edit next to each header. | Fix: Complete the path as 'Devices > Provision Cloud PCs > Provisioning policies > policy > Properties > General > Edit > Join type details > Geography > Region'. The remaining Microsoft-hosted setting labels are documented at the already cited https://learn.microsoft.com/windows-365/enterprise/move-cloud-pc under Bulk move all Cloud PCs in a policy. | Source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy
- [supported, minor] controls[1].api / command: PATCH /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/{id} updates domainJoinConfigurations for a policy's provisioning region. | Found: PATCH https://graph.microsoft.com/v1.0/deviceManagement/virtualEndpoint/provisioningPolicies/1d164206-bf41-4fd2-8424-a3192d39ffff | Fix: Keep the call. Cite https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-1.0 and make the setting explicit in the note: 'For a specific Microsoft-hosted region, update regionName inside domainJoinConfigurations with domainJoinType azureADJoin and leave onPremisesConnectionId empty.' | Source: https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-update?view=graph-rest-1.0
- [supported, minor] controls[2].ui / admin-path: The policy path ending Apply this configuration > Region applies a region change to existing Enterprise and Flex Dedicated Cloud PCs. | Found: From the policy page, select Apply this configuration. 3. Select the configuration change to apply to existing Cloud PCs from the available list including: 1. Region. | Fix: Keep the path supported by the edit page, but add this qualification to the row note: 'The Cloud PC Move page instead documents Devices > Windows 365 (under Provisioning) > Provisioning policies and labels the policy-wide choice Region or Azure network connections for all devices.' Source: https://learn.microsoft.com/windows-365/enterprise/move-cloud-pc. | Source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy
- [supported, minor] controls[2].api / command: POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/apply applies the policy's current region to its Cloud PCs. | Found: | policySettings | cloudPcPolicySettingType | The target property of the apply action. The possible values are: `region`, `singleSignOn`, `unknownFutureValue`. The default value is `region`. This action applies `region` as a value if this parameter is `null`. | | Fix: Keep the call and add 'The request body sets policySettings to region' to controls[2].note, as documented at https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-apply?view=graph-rest-beta. | Source: https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-apply?view=graph-rest-beta
-->
