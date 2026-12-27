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
  model: "included"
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
  - title: "Create provisioning policies for Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    kind: "learn"
  - title: "Edit provisioning policies for Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy"
    kind: "learn"
  - title: "Azure network connections"
    url: "https://learn.microsoft.com/windows-365/enterprise/azure-network-connections"
    kind: "learn"
  - title: "cloudPcDomainJoinConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcdomainjoinconfiguration?view=graph-rest-1.0"
    kind: "learn"
  - title: "cloudPcProvisioningPolicy: assign"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta"
    kind: "learn"
  - title: "Which Azure region a shared-mode provisioning policy provisions Cloud PCs in (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["data-residency","microsoft-intune-autopilot-device-preparation-for-windows-365-frontline-shared-general-ava","windows-365-concurrency-assignment-for-windows-365-frontline-in-dedicated-mode"]
controls:
  - governs: "Which Azure region a shared-mode provisioning policy provisions Cloud PCs in"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Access a full Cloud PC desktop > Windows 365 Flex > Shared > Microsoft Entra Join > Microsoft hosted network > Geography > Region"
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
      path: "Devices > Provision Cloud PCs > Provisioning policies > policy > Properties > Assignments > Edit"
      docs: "https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign"
      docs: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta"
    note: "Body sets assignments; target.groupId names the group. Beta: subject to change, not supported in production. Removing the group from a shared-mode policy deprovisions its Cloud PCs without a grace period."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-10"
roadmapModified: "2026-03-13T22:00:48"
changes:
  - date: "2026-12-09"
    note: "New briefing: regional expansion for shared Windows 365 Frontline (Flex) Cloud PCs, with Learn's status for each named region."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 47 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: shared-mode data deletion now notes User Experience Sync; existing policies can be edited and reprovisioned; licensing model is included; both admin paths fixed; assignment now triggers provisioning."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: removed the open question suggesting UAE North might not apply to Flex Shared mode; the Requirements page lists UAE North for Windows 365 Flex."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "95ebce9224fbf4d9887c1747279bff91"
---

## What's changing

Microsoft plans to let organisations provision Windows 365 Frontline Cloud PCs in Shared mode in more Azure regions in Switzerland, Norway and the United Arab Emirates. Microsoft Learn documents this offering as Windows 365 Flex in Shared mode: one licence provisions one Cloud PC that a group of users shares, one at a time. User data is deleted after each session; when User Experience Sync is enabled, user-specific app data and Windows settings are stored in the cloud.

The roadmap record is inconsistent about which regions are meant. Its title lists Switzerland North, Switzerland West, Norway East (twice), Norway West, UAE central and UAE north; its description names only Switzerland West, Norway West and UAE central. Microsoft Learn's What's new page announced Switzerland North for Flex in Shared mode in the week of March 9, 2026 and Norway East in the week of March 16, 2026. The supported regions table on Requirements for Windows 365 lists UAE North among the regions for Windows 365 Enterprise and Windows 365 Flex. At the time of writing (December 2026) that table does not list Switzerland West, Norway West or UAE Central as provisioning regions.

A shared-mode policy uses exactly one region: Microsoft Learn says Flex in Shared mode "requires selection of one specific Azure region" and that multi-region selection is not available for it. Existing policies therefore stay where they are; a new region is used only when an administrator selects it.

The roadmap item is **In development**, targeted for **December CY2025**, for Targeted Release in the Worldwide (Standard Multi-Tenant) cloud on Desktop. That target has passed, and Learn already documents two of the named regions as available, so the record and Learn disagree on status for those two.

## Why it matters

For organisations in Switzerland, Norway or the UAE, this decides whether shared Cloud PCs for shift and front-desk staff can run in-country. Microsoft's What's new entries describe the March 2026 additions as supporting "lower latency and local data residency requirements". Where shared Cloud PCs for these users run today in another country's region, a local region may change where session compute sits and how responsive sessions are.

Nothing happens if nobody acts: a shared-mode policy keeps provisioning in the region already selected in it. Administrators can edit an existing provisioning policy. For Windows 365 Flex in Shared mode, applying the changed configuration uses Reprovision and replaces Cloud PCs.

## Risk assessment

**Data exposure**
- Choosing a local region changes where the Cloud PCs are provisioned. If User Experience Sync is on, user app data and Windows settings are kept in central cloud storage; Microsoft Learn does not say in which region that storage sits for these regions.

**Security & identity**
- No change: identity, join type and assignment work as for any shared-mode policy. For a policy on an Azure network connection, Learn states the connection must be in the same region as the shared Cloud PCs, so a new region needs a virtual network there.

**Autonomy & actions**
- No change: the feature adds regions to choose from and acts on nothing by itself.

**Change & support**
- A shared-mode policy sits in a single region, and Learn lists cross region disaster recovery among features not yet supported for Windows 365 Flex. Provisioning a shared pool in a newly added region still puts that pool in one region.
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

### At rollout
- Create a new Windows 365 Flex provisioning policy of type Shared and select the new region (Intune Administrator or Windows 365 Administrator).
- Assign the new policy to the Microsoft Entra group to trigger provisioning. Verify the new Cloud PCs are ready before removing the old policy assignment.

### After rollout
- Remove the old policy's group assignment once users connect in the new region, knowing its Cloud PCs are deprovisioned at once without a grace period.
- Record that the shared pool now sits in a single region with no cross region disaster recovery.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Azure region a shared-mode provisioning policy provisions Cloud PCs in</strong><br><small class="controls__note">The request body sets provisioningType (shared) and domainJoinConfigurations, whose regionName names the Azure region. Shared mode takes one specific region.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › General › Access a full Cloud PC desktop › Windows 365 Flex › Shared › Microsoft Entra Join › Microsoft hosted network › Geography › Region <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/virtualEndpoint/provisioningPolicies</code> <a href="https://learn.microsoft.com/graph/api/virtualendpoint-post-provisioningpolicies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Entra groups a provisioning policy is assigned to</strong><br><small>Group</small><br><small class="controls__note">Body sets assignments; target.groupId names the group. Beta: subject to change, not supported in production. Removing the group from a shared-mode policy deprovisions its Cloud PCs without a grace period.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › policy › Properties › Assignments › Edit <a href="https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both controls are set in the Microsoft Intune admin center; Requirements for Windows 365 names the Intune Administrator or Windows 365 Administrator role for provisioning Cloud PCs. A Flex shared-mode policy holds one region. Administrators can edit an existing provisioning policy; for Windows 365 Flex in Shared mode, applying the changed configuration uses Reprovision and replaces Cloud PCs. The Graph create call fixes provisioningType at creation, since the reference says it cannot be changed afterwards.

## Open questions

- Does this roadmap item still cover Switzerland West, Norway West and UAE Central, which the Requirements page does not list as provisioning regions at the time of writing? Watch the Windows 365 What's new page.
- In which region is User Experience Sync data stored for shared Cloud PCs provisioned in these regions?
- Will the roadmap item move to Launched, given that Learn already lists Switzerland North and Norway East as available?

<!-- rationale
risk: Low. A shared-mode provisioning policy provisions in the one region an administrator selects, so new regions change nothing until someone chooses them.
cost: Low. Shared Cloud PCs need Windows 365 Flex licences in any region; the cost of this change is the admin time to create a new policy, or edit and reprovision an existing one, in a new region.
impact: Low. Only Intune administrators planning shared Cloud PCs for users in Switzerland, Norway or the UAE notice; users see a change only if a policy is moved.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance guidance: After rollout / behaviour: The Flex introduction lists cross region disaster recovery among unsupported features for Windows 365 Flex. | Found: The following features aren't yet supported for Windows 365 Flex. ... Cross region disaster recovery | Fix: After the unsupported-features sentence, add: 'Microsoft's Windows 365 operations guide separately says cross region disaster recovery is available for Flex Cloud PCs in Dedicated mode.' Cite https://learn.microsoft.com/windows-365/enterprise/windows-365-operations-guide#windows-365-flex-operations. Keep the Shared-mode guidance unchanged. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: Requirements for Windows 365 states that Flex users must have Windows E3 licences. | Found: Windows 365 Flex: Users must ... Have licenses for Windows E3, Intune, Microsoft Entra ID P1. | Fix: Retain the attribution to Requirements and add: 'The separate Flex licensing page describes the Windows prerequisite as Windows 11 Enterprise or Windows 10 Enterprise.' Cite https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license#license-requirements. | Source: https://learn.microsoft.com/windows-365/enterprise/requirements
- [supported, minor] controls[0].ui / admin-path: The printed Intune path reaches regional selection for a full-desktop Flex Shared-mode policy using Microsoft Entra Join and a Microsoft hosted network. | Found: Devices > Provision Cloud PCs > Provisioning policies > Create policy ... General ... Access a full Cloud PC desktop ... Windows 365 Flex ... Shared ... Microsoft Entra Join ... Microsoft hosted network: Select a Geography ... Then, for Region | Fix: Keep the path supported by Create provisioning policies. Add: 'The User Experience Sync setup page uses Flex under License type and Shared under Flex mode for the same policy choices.' Cite https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-experience-sync-set-up#enable-user-experience-sync-on-a-new-policy. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
-->
