---
title: "Windows 365 Frontline (Flex) in Shared mode: more Azure regions in Switzerland, Norway and the UAE"
slug: "windows-365-frontline-in-shared-mode-availability-for-switzerland-north-switzerland-west-n"
roadmapId: 495263
topic: "modern-work"
products: ["Windows 365"]
summary: "Microsoft plans more Swiss, Norwegian and UAE Azure regions for shared Windows 365 Frontline (now Flex) Cloud PCs. Nothing moves on its own: a region is used only when an admin picks it in a shared-mode provisioning policy."
status: "in-development"
releasePhase: ["Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Each shared Cloud PC uses one Windows 365 Flex licence, and users need Windows E3, Intune and Microsoft Entra ID P1 licences (Requirements for Windows 365). Nothing region-specific is stated on the roadmap item."
audiences: ["m365-admin","compliance"]
tags: ["windows-365","frontline","data-residency","intune"]
sources:
  - title: "Microsoft 365 Roadmap 495263"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495263"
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
  - title: "cloudPcDomainJoinConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which Azure region a shared-mode provisioning policy provisions Cloud PCs in (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which Entra groups a provisioning policy is assigned to (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["data-residency","microsoft-intune-autopilot-device-preparation-for-windows-365-frontline-shared-general-ava","windows-365-concurrency-assignment-for-windows-365-frontline-in-dedicated-mode"]
controls:
  - governs: "Which Azure region a shared-mode provisioning policy provisions Cloud PCs in"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Windows 365 Flex > Shared > Microsoft Entra Join > Microsoft hosted network > Geography > Region"
      docs: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies"
      docs: "https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0"
    note: "The request body sets provisioningType (shared) and domainJoinConfigurations, whose regionName names the Azure region. Shared mode takes one specific region."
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
    note: "Removing the group from a shared-mode policy deprovisions its Cloud PCs without a grace period."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-03-13T22:00:48"
changes:
  - date: "2026-12-09"
    note: "New briefing: regional expansion for shared Windows 365 Frontline (Flex) Cloud PCs, with Learn's status for each named region."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 47 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 38
  unconfirmed: 2
  contradicted: 7
  attempts: 1
  hash: "febcc79cd67082fa7891f077a66ba979"
---

## What's changing

Microsoft plans to let organisations provision Windows 365 Frontline Cloud PCs in Shared mode in more Azure regions in Switzerland, Norway and the United Arab Emirates. Microsoft Learn documents this offering as Windows 365 Flex in Shared mode: one licence provisions one Cloud PC that a group of users shares, one at a time, and all user data is deleted when a user signs out.

The roadmap record is inconsistent about which regions are meant. Its title lists Switzerland North, Switzerland West, Norway East (twice), Norway West, UAE central and UAE north; its description names only Switzerland West, Norway West and UAE central. Microsoft Learn's What's new page announced Switzerland North for Flex in Shared mode in the week of March 9, 2026 and Norway East in the week of March 16, 2026. The supported regions table on Requirements for Windows 365 lists UAE North among the regions for Windows 365 Enterprise and Windows 365 Flex. At the time of writing (December 2026) that table does not list Switzerland West, Norway West or UAE Central as provisioning regions.

A shared-mode policy uses exactly one region: Microsoft Learn says Flex in Shared mode "requires selection of one specific Azure region" and that multi-region selection is not available for it. Existing policies therefore stay where they are; a new region is used only when an administrator selects it.

The roadmap item is **In development**, targeted for **December CY2025**, for Targeted Release in the Worldwide (Standard Multi-Tenant) cloud on Desktop. That target has passed, and Learn already documents two of the named regions as available, so the record and Learn disagree on status for those two.

## Why it matters

For organisations in Switzerland, Norway or the UAE, this decides whether shared Cloud PCs for shift and front-desk staff can run in-country. Microsoft's What's new entries describe the March 2026 additions as supporting "lower latency and local data residency requirements". Where shared Cloud PCs for these users run today in another country's region, a local region may change where session compute sits and how responsive sessions are.

Nothing happens if nobody acts: a shared-mode policy keeps provisioning in the region already selected in it. The work is a deliberate choice to build a policy in the new region, which for shared mode means new Cloud PCs rather than a setting flipped on existing ones.

## Risk assessment

**Data exposure**
- No change to what the Cloud PCs can reach. Choosing a local region changes where the Cloud PCs are provisioned. If User Experience Sync is on, user app data and Windows settings are kept in central cloud storage; Microsoft Learn does not say in which region that storage sits for these regions.

**Security & identity**
- No change: identity, join type and assignment work as for any shared-mode policy. For a policy on an Azure network connection, Learn states the connection must be in the same region as the shared Cloud PCs, so a new region needs a virtual network there.

**Autonomy & actions**
- No change: the feature adds regions to choose from and acts on nothing by itself.

**Change & support**
- A shared-mode policy sits in a single region, and Learn lists cross region disaster recovery among features not yet supported for Windows 365 Flex. Moving users to a smaller regional site such as a newly added region puts the whole shared pool in that one region.
- Removing a group from a shared policy's assignment deprovisions its Cloud PCs at once, without a grace period, so plan a cut-over to a new regional policy before unassigning the old one.

## Cost and licensing

**Licence.** Requirements for Windows 365 states that Windows 365 Flex users must have licences for Windows E3, Intune and Microsoft Entra ID P1 and be added to the security group in the provisioning policy. What is Windows 365 Flex? states that a single Flex licence in Shared mode lets you provision one Cloud PC shared non-concurrently by a group and provides one concurrent session. These pages state the licence requirements for Flex Cloud PCs without distinguishing between regions.

**Meter.** None of the pages cited here describes a meter for shared-mode Cloud PCs; they are licensed per Cloud PC.

**Indirect costs.** Admin time to create a policy in the new region and move users. For a policy on your own network, an Azure virtual network in the same region.

**Not yet published.** The roadmap item gives no price or licensing change for these regions.

## Scope

- **Who:** groups of users assigned to Windows 365 Flex provisioning policies of type Shared.
- **Roles:** Requirements for Windows 365 states that an administrator must be an Intune Administrator or a Windows 365 Administrator in Microsoft Entra ID to provision Cloud PCs.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Learn states that Windows 365 Flex in Shared mode is currently only available for Azure Global Cloud.
- **Platforms and release:** Desktop, Targeted Release, per the record.
- **Regions:** as listed in What's changing; check the Requirements page table before planning on Switzerland West, Norway West or UAE Central.

## Governance guidance

### Before rollout
- Check the supported regions table on Requirements for Windows 365 for the exact region you plan to use, since the roadmap record and Learn name different regions.
- Confirm with your data protection lead whether in-country provisioning is a requirement for the shift workers who use shared Cloud PCs.
- Create an Azure virtual network and Azure network connection in the new region first if the policy will not use the Microsoft hosted network.

### At rollout
- Create a new Windows 365 Flex provisioning policy of type Shared and select the new region (Intune Administrator or Windows 365 Administrator).
- Assign the policy to the Microsoft Entra group of shared users only after the new Cloud PCs are ready to take them.

### After rollout
- Remove the old policy's group assignment once users connect in the new region, knowing its Cloud PCs are deprovisioned at once without a grace period.
- Record that the shared pool now sits in a single region with no cross region disaster recovery.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Azure region a shared-mode provisioning policy provisions Cloud PCs in</strong><br><small class="controls__note">The request body sets provisioningType (shared) and domainJoinConfigurations, whose regionName names the Azure region. Shared mode takes one specific region.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › General › Windows 365 Flex › Shared › Microsoft Entra Join › Microsoft hosted network › Geography › Region <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies</code> <a href="https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Entra groups a provisioning policy is assigned to</strong><br><small>Group</small><br><small class="controls__note">Removing the group from a shared-mode policy deprovisions its Cloud PCs without a grace period.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › Assignments › Select groups <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both controls are set in the Microsoft Intune admin center and need the Intune Administrator or Windows 365 Administrator role. A Flex shared-mode policy holds one region; to use a newly added region, create a policy in it rather than editing an existing one. The Graph create call fixes provisioningType at creation, since the reference says it cannot be changed afterwards.

## Open questions

- Does this roadmap item still cover Switzerland West, Norway West and UAE Central, which the Requirements page does not list as provisioning regions at the time of writing? Watch the Windows 365 What's new page.
- Is UAE North selectable for Flex in Shared mode now, or does the Requirements table list it only for Enterprise and Dedicated mode?
- In which region is User Experience Sync data stored for shared Cloud PCs provisioned in these regions?
- Will the roadmap item move to Launched, given that Learn already lists Switzerland North and Norway East as available?

<!-- rationale
risk: Low. A shared-mode provisioning policy provisions in the one region an administrator selects, so new regions change nothing until someone chooses them.
cost: Low. Shared Cloud PCs need Windows 365 Flex licences in any region; the cost of this change is the admin time to create or rebuild a policy in a new region.
impact: Low. Only Intune administrators planning shared Cloud PCs for users in Switzerland, Norway or the UAE notice; users see a change only if a policy is moved.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: first paragraph / behaviour: All user data is deleted when a user signs out of a shared Cloud PC, without qualification. | Found: User data is deleted after each session. When UES (User Experience Sync) is enabled, user-specific app data and Windows settings are stored in the cloud. | Fix: Replace the unqualified deletion clause with: 'User data is deleted after each session; when User Experience Sync is enabled, user-specific app data and Windows settings are stored in the cloud.' This qualification is in the cited Flex introduction's comparison table. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [contradicted, blocker] Why it matters; Governance controls; rationale: cost / behaviour: Using another region for Shared mode requires creating a new provisioning policy rather than editing an existing policy. | Found: ## Apply the current configuration for Windows 365 Flex in Shared mode To apply a configuration to existing Cloud PCs: 1. Modify and save the changes to an existing provisioning policy. 2. From the policy page, select **Reprovision**. | Fix: Remove the assertion that a new policy is required. Replace it with: 'Administrators can edit an existing provisioning policy. For Windows 365 Flex in Shared mode, applying the changed configuration uses Reprovision and replaces Cloud PCs.' Cite https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy. A separate new policy may remain a cut-over recommendation, not a product requirement. | Source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy
- [unsupported, major] Risk assessment: Data exposure / behaviour: Choosing a local region makes no change to what the Cloud PCs can reach. | Found: Searched: 'Windows 365 Flex shared mode no changes identity network access additional regions'; opened What's new, Create provisioning policies and Azure network connection overview. None guarantees unchanged resource reachability across a regional/network change. | Fix: Remove 'No change to what the Cloud PCs can reach.' Retain the narrower supported sentence: 'Choosing a local region changes where the Cloud PCs are provisioned.'
- [unsupported, major] Risk assessment: Change & support / behaviour: A newly added region is a smaller regional site. | Found: Searched: 'Windows 365 Flex shared Switzerland North Norway East UAE North smaller region capacity site'. Read What's new and Requirements; neither compares the size or capacity of these regions. | Fix: Replace 'Moving users to a smaller regional site such as a newly added region puts the whole shared pool in that one region' with 'Provisioning a shared pool in a newly added region still puts that pool in one region.'
- [contradicted, blocker] front matter: licensing.model / licensing: The licensing model for this additional regional option is add-on. | Found: Windows 365 Flex has two different modes: Dedicated mode and Shared mode. Windows 365 Flex licenses can be applied to either mode. | Fix: Set licensing.model to 'included': this is a provisioning-region option inside Windows 365 Flex, under the Flex licence the product already requires, not a separately documented regional add-on. Keep the Flex and user-prerequisite licence requirements in licensing.notes, as required by the schema's definition of included. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [contradicted, blocker] controls[0].ui / admin-path: The region-selection creation path proceeds from General directly to Windows 365 Flex, Shared, Microsoft Entra Join, Microsoft hosted network, Geography and Region. | Found: 3. Choose **Experience type:** - Access a full Cloud PC desktop: Users connect to a full Windows desktop experience. - Access only apps which run on a Cloud PC: Users connect to Cloud Apps. | Fix: Include the required experience choice before the licence and mode choices. Use: 'Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Experience type > Access a full Cloud PC desktop > License type > Windows 365 Flex > Shared > Microsoft Entra Join > Microsoft hosted network > Geography > Region'. Apply the same correction to the rendered table. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
- [contradicted, blocker] controls[1].ui / admin-path: The shared-user group assignment path goes directly from Create policy to Assignments and Select groups. | Found: If you choose **Windows 365 Flex**, you must also select a **Windows 365 Flex type**: - **Dedicated**: Provision Cloud PCs in dedicated mode. - **Shared**: Provision Cloud PCs in shared mode. | Fix: The creation route omits required branching choices, including the experience, licence and Shared mode. Use the documented existing-policy assignment route instead: 'Devices > Provision Cloud PCs > Provisioning policies > policy > Properties > Assignments > Edit'. Set this side's docs to https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy and add that page to sources; it documents navigation to the policy and editing Assignments. Update the rendered table too. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
- [contradicted, blocker] Governance guidance: At rollout / behaviour: Administrators should assign the new policy to the shared-user group only after its new Cloud PCs are ready. | Found: After the provisioning policy is created and assigned, Windows 365 automatically starts to provision Cloud PCs. | Fix: Replace the bullet with: 'Assign the new policy to the Microsoft Entra group to trigger provisioning. Verify the new Cloud PCs are ready before removing the old policy assignment.' The published sequence cannot provision this new policy's Cloud PCs before assignment. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: new Cloud PCs rather than an in-place switch / behaviour: Applying a new shared-mode configuration replaces Cloud PCs rather than preserving the existing Cloud PCs through an in-place move. | Found: When you apply a new configuration via the **Reprovision** operation, Cloud PCs are shut down and replaced with new Cloud PCs. | Fix: Cite https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy for the shared-mode replacement behaviour; the current sources omit this page. | Source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy
- [supported, minor] Risk assessment: Security & identity; Cost and licensing: Indirect costs; Governance guidance / behaviour: Using the organisation's own network requires a customer Azure virtual network associated with the ANC. | Found: Network details: The Azure subscription, resource group, virtual network, and subnet to associate with the Cloud PC. | Fix: Add https://learn.microsoft.com/windows-365/enterprise/azure-network-connections to sources for the customer virtual-network requirement. | Source: https://learn.microsoft.com/windows-365/enterprise/azure-network-connections
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: Requirements for Windows 365 says Flex users must have Windows E3, Intune and Microsoft Entra ID P1 licences. | Found: Windows 365 Flex: Users must - Have licenses for Windows E3, Intune, Microsoft Entra ID P1. | Fix: Retain the attribution to Requirements, but add: 'The Windows 365 Flex licensing page instead describes the Windows prerequisite as Windows 11 Enterprise or Windows 10 Enterprise, alongside Microsoft Intune and Microsoft Entra ID P1.' Cite https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license, which states those requirements. | Source: https://learn.microsoft.com/windows-365/enterprise/requirements
- [supported, minor] Scope: Roles; Governance guidance: At rollout; Governance controls / role: Requirements names Intune Administrator or Windows 365 Administrator for provisioning Cloud PCs, and the page presents those as required for both controls. | Found: Admin role: You must be an Intune Administrator in Microsoft Entra ID or Windows 365 Administrator to provision Cloud PCs. | Fix: Preserve the attribution to Requirements, but replace the exclusive statement that both controls need one of those roles with: 'Requirements names Intune Administrator or Windows 365 Administrator for provisioning. The RBAC page also documents the Cloud PC Administrator role and custom permissions for creating and assigning provisioning policies.' Cite https://learn.microsoft.com/windows-365/enterprise/role-based-access. | Source: https://learn.microsoft.com/windows-365/enterprise/requirements
- [supported, minor] controls[1].api / command: POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign assigns a provisioning policy to Entra groups. | Found: The collection of Cloud PC provisioning policy resources each to be assigned to the corresponding target group. Only Microsoft 365 groups and security groups in Microsoft Entra ID are currently supported. | Fix: Keep the call. Add to the row note: 'The request body sets assignments, with target.groupId identifying the group. This Graph beta API is subject to change and is not supported for production applications.' Both the body properties and the beta warning appear on the cited reference. | Source: https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The governance checklist instructs administrators to create an Azure network connection, but the controls table has no ANC-creation row. | Found: Create an Azure virtual network and Azure network connection in the new region first | Which Azure region a shared-mode provisioning policy provisions Cloud PCs in | Which Entra groups a provisioning policy is assigned to | Fix: Remove the separate ANC-creation checklist instruction; keep the already documented same-region network prerequisite in Risk assessment and Cost and licensing. Do not add a control row as part of this correction.
-->
