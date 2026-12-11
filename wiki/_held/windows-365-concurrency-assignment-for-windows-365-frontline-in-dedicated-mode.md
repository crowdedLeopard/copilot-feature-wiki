---
title: "Windows 365 Frontline (Flex) in Dedicated mode: reserve concurrent sessions for each assigned group"
slug: "windows-365-concurrency-assignment-for-windows-365-frontline-in-dedicated-mode"
roadmapId: 473454
topic: "modern-work"
products: ["Windows 365"]
summary: "Administrators can reserve a number of Windows 365 Flex (Frontline) licences, and so concurrent sessions, for each Entra group in a Dedicated-mode provisioning policy. Optional; nothing is reserved unless set."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2025"
previewDate: "February CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Part of Windows 365 Flex (formerly Frontline): Microsoft Learn says Windows 365 Flex licences are required to create a Flex provisioning policy, and each licence gives one concurrent session in Dedicated mode. No separate charge for the reservation itself is published."
audiences: ["m365-admin","service-owner","finops"]
tags: ["windows-365","frontline","intune","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 473454"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=473454"
    kind: "roadmap"
  - title: "What's new in Windows 365 Enterprise and Windows 365 Flex"
    url: "https://learn.microsoft.com/windows-365/enterprise/whats-new"
    kind: "learn"
  - title: "Create provisioning policies"
    url: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    kind: "learn"
  - title: "What is Windows 365 Flex?"
    url: "https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex"
    kind: "learn"
  - title: "Concurrency buffer for Windows 365 Flex Cloud PCs in Dedicated mode"
    url: "https://learn.microsoft.com/windows-365/enterprise/concurrency-buffer"
    kind: "learn"
  - title: "Connected Windows 365 Flex Cloud PCs report"
    url: "https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs"
    kind: "learn"
  - title: "Alerts in Windows 365"
    url: "https://learn.microsoft.com/windows-365/enterprise/alerts"
    kind: "learn"
  - title: "Windows 365 Flex licensing"
    url: "https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license"
    kind: "learn"
  - title: "Windows 365 service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/windows-365-service-description"
    kind: "learn"
  - title: "cloudPcManagementGroupAssignmentTarget resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcmanagementgroupassignmenttarget?view=graph-rest-beta"
    kind: "docs"
  - title: "cloudPcProvisioningPolicyAssignment resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcprovisioningpolicyassignment?view=graph-rest-beta"
    kind: "docs"
  - title: "Which Entra groups a provisioning policy is assigned to (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta"
    kind: "learn"
  - title: "Alerting when the Windows 365 Flex maximum concurrency threshold is reached (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/devicemanagement-alertrule-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Monitoring concurrent connections against the limit, by Cloud PC size and group assignment (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/cloudpcreports-getfrontlinereport?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-intune-autopilot-device-preparation-for-windows-365-frontline-shared-general-ava","licensing","intune-rbac"]
controls:
  - governs: "How many Windows 365 Flex licences (concurrent sessions) are reserved for each group in a Dedicated-mode policy"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > Experience type > Access a full Cloud PC desktop > License type > Windows 365 Flex > Windows 365 Flex type > Dedicated > Assignments > Assignment > Number of licenses"
      docs: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    api: null
    note: "Optional step. On Assignments, first Select groups and choose a size (Select one > Available sizes). Experience type and License type are on the General page. Path documented for creating a policy."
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
    note: "The request body sets assignments; the documented target has groupId and servicePlanId but no licence count. Requires CloudPC.ReadWrite.All."
  - governs: "Alerting when the Windows 365 Flex maximum concurrency threshold is reached"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Cloud PC Alerts > Alert rules > rule"
      docs: "https://learn.microsoft.com/windows-365/enterprise/alerts"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/monitoring/alertRules/{alertRuleId}"
      docs: "https://learn.microsoft.com/graph/api/devicemanagement-alertrule-update?view=graph-rest-beta"
    note: "Conditions, Settings and Notifications are edited on the System rule page. The request body sets enabled. To see alerts: Windows 365 Enterprise and the Intune Administrator or Windows 365 Administrator role."
  - governs: "Monitoring concurrent connections against the limit, by Cloud PC size and group assignment"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Reports > Cloud PC overview > Connected Windows 365 Flex Cloud PCs (preview) > Cloud PC size"
      docs: "https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/virtualEndpoint/reports/getFrontlineReport"
      docs: "https://learn.microsoft.com/graph/api/cloudpcreports-getfrontlinereport?view=graph-rest-beta"
    note: "Read-only. The report needs the SharedUseLicenseUsageReport and SharedUseServicePlans permissions."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-04"
roadmapModified: "2025-01-08T00:15:04"
changes:
  - date: "2026-12-03"
    note: "New briefing: per-group reservation of Windows 365 Flex (Frontline) Dedicated-mode sessions, which Learn lists as generally available since June 2025."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the Dedicated-mode session maximum (excludes Shared-mode licences), the reservation admin path (adds the Cloud PC size steps) and the alert access requirements; narrowed the data exposure statement."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the reservation admin path to include the General page's Experience type choice (Access a full Cloud PC desktop) before License type; group and size selection moved to the row note."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-11"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 68
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "49ce5a2057bef57ec1cbb8f7fa80d89f"
---

## What's changing

Administrators can set aside part of the tenant's Windows 365 Frontline concurrent sessions for each Microsoft Entra group assigned to a Dedicated-mode provisioning policy. Microsoft Learn's What's new page describes it as allocating "concurrent sessions for Windows 365 Frontline Cloud PCs in Dedicated mode for each Microsoft Entra group assigned in the provisioning policy", so that sessions reserved for one group are not consumed by others. Microsoft Learn now documents the product under the name Windows 365 Flex.

In Dedicated mode, one Windows 365 Flex licence lets you provision up to three Cloud PCs, each assigned to one user, and provides one concurrent session. The Dedicated-mode maximum is the tenant's purchased Windows 365 Flex licences, excluding licences used for Shared-mode Cloud PCs, and sessions are released for other users when someone signs off. The new step sits on the **Assignments** page of the provisioning policy: after choosing a group and a Cloud PC size, an administrator can optionally create an assignment and enter a **Number of licenses** to reserve for that group's members. The page also shows the number of unassigned licences.

The roadmap item lists the change as In development, with preview targeted for February CY2025 and general availability for June CY2025, for the Worldwide (Standard Multi-Tenant) cloud on Desktop. Microsoft Learn is further on than the record: its What's new page announced the capability in the week of February 3, 2025 and, in the week of June 2, 2025, said Dedicated mode concurrency management "has moved out of preview and into general availability".

## Why it matters

Without reservations, every Dedicated-mode Cloud PC in the tenant competes for one shared pool of sessions. When the limit is reached, the next users cannot connect to their Cloud PCs, so a large shift in one department can lock out a smaller team elsewhere. Reserving licences per group lets a service owner guarantee capacity to critical teams, such as clinical or operations staff on rotation, and makes it clearer which group is driving demand for more licences.

If nobody acts, the reservation is not set: Microsoft Learn presents it as an optional step, and the tenant continues to share its sessions across all groups. The trade-off is that capacity reserved for one group cannot be used by another, so reservations sized from guesswork can create the lockouts they are meant to prevent. Size them from the Connected Windows 365 Flex Cloud PCs report.

## Risk assessment

**Data exposure**
- The documented setting reserves licences for group members.

**Security & identity**
- Reservations follow Microsoft Entra group membership on the provisioning policy assignment. Whoever can change membership of those groups can move a user into or out of a reserved share; review who owns those groups.

**Autonomy & actions**
- No change: nothing runs on its own. Windows 365 still manages sessions automatically within the limits set.

**Change & support**
- When the maximum concurrency limit is reached, Microsoft Learn says subsequent users won't be able to connect to their Cloud PCs. A share set too small for a group's peak will surface as connection failures at shift changes; the documented remedies include restarting Cloud PCs, redistributing licences across the Entra group assignments and buying more licences.
- The concurrency buffer lets a tenant temporarily exceed the limit up to four times per day for at most one hour each time, and excessive use blocks the buffer temporarily or permanently. Microsoft Learn does not say how the buffer interacts with per-group reservations.

## Cost and licensing

**Licence.** The create provisioning policies page states that you must have Windows 365 Flex licences to create a provisioning policy for Windows 365 Flex Cloud PCs. The What is Windows 365 Flex page says that in Dedicated mode a single licence lets you provision up to three Cloud PCs and provides one concurrent session, and its planning table gives the Dedicated-mode maximum as the tenant's purchased Windows 365 Flex licences, excluding licences used for Shared-mode Cloud PCs. If all 10 licences are available for Dedicated mode, 10 licences allow up to 30 Cloud PCs, of which 10 can be active at a time.

**Meter.** The reservation divides licences the tenant already holds; Microsoft Learn describes no meter for it.

**Indirect costs.** Admin time to measure each group's peak and set its share. Where reserved shares leave a group short, the Connected Windows 365 Flex Cloud PCs report page lists purchasing more licences among the ways to unblock users, and says its concurrent connection history can help you decide whether to buy more licences.

## Scope

- **Who:** users in Microsoft Entra groups assigned to a Windows 365 Flex provisioning policy in Dedicated mode. Shared mode has its own per-group licence count and no concurrency buffer.
- **Configured in:** the Microsoft Intune admin center, on the Assignments page of a provisioning policy.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** Desktop, per the roadmap record.
- **Prerequisites:** Windows 365 Flex licences in the tenant. The create provisioning policies page notes that nested groups aren't currently supported for assignments.
- **Excluded:** the concurrency buffer doesn't apply to GPU-enabled Cloud PCs or to Shared mode.

## Governance guidance

### Before rollout
- Open the Connected Windows 365 Flex Cloud PCs report and record each Cloud PC size's peak concurrent connections over 28 days before deciding any group's share.
- List the Entra groups on each Dedicated-mode provisioning policy and confirm none relies on nested groups, which assignments don't support.
- Decide which groups need a guaranteed share and how many licences to leave unassigned for everyone else.

### At rollout
- Set the Number of licenses on each chosen group's assignment in the provisioning policy, and note the unassigned count the page shows.
- Turn on email notifications for the Windows 365 Flex concurrency alert rule in Cloud PC Alerts so service owners hear when a threshold is reached.
- Tell team leads of reserved groups how many people can be connected at once.

### After rollout
- Review the report's concurrent connection history, filtered by group assignment, after the first few shift cycles and move licences between assignments where one group hits its limit and another does not.
- Watch for concurrency buffer use in the report; repeated use can block the buffer for 48 hours or permanently.
- Re-size reservations when licences are added or removed, since the shares are set as counts of licences.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>How many Windows 365 Flex licences (concurrent sessions) are reserved for each group in a Dedicated-mode policy</strong><br><small>Group</small><br><small class="controls__note">Optional step. On Assignments, first Select groups and choose a size (Select one &gt; Available sizes). Experience type and License type are on the General page. Path documented for creating a policy.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › Experience type › Access a full Cloud PC desktop › License type › Windows 365 Flex › Windows 365 Flex type › Dedicated › Assignments › Assignment › Number of licenses <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Entra groups a provisioning policy is assigned to</strong><br><small>Group</small><br><small class="controls__note">The request body sets assignments; the documented target has groupId and servicePlanId but no licence count. Requires CloudPC.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › Assignments › Select groups <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Alerting when the Windows 365 Flex maximum concurrency threshold is reached</strong><br><small>Tenant</small><br><small class="controls__note">Conditions, Settings and Notifications are edited on the System rule page. The request body sets enabled. To see alerts: Windows 365 Enterprise and the Intune Administrator or Windows 365 Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Cloud PC Alerts › Alert rules › rule <a href="https://learn.microsoft.com/windows-365/enterprise/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/monitoring/alertRules/{alertRuleId}</code> <a href="https://learn.microsoft.com/graph/api/devicemanagement-alertrule-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monitoring concurrent connections against the limit, by Cloud PC size and group assignment</strong><br><small>Tenant</small><br><small class="controls__note">Read-only. The report needs the SharedUseLicenseUsageReport and SharedUseServicePlans permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Reports › Cloud PC overview › Connected Windows 365 Flex Cloud PCs (preview) › Cloud PC size <a href="https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/reports/getFrontlineReport</code> <a href="https://learn.microsoft.com/graph/api/cloudpcreports-getfrontlinereport?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The per-group reservation is set in the Intune admin centre only. Microsoft Graph's beta provisioning policy assign operation assigns groups, but at the time of writing (December 2026) its documented assignment target carries only the group ID and a service plan ID, with no licence count. To see alerts, Microsoft's Alerts in Windows 365 page requires Windows 365 Enterprise and either the Intune Administrator or Windows 365 Administrator role. The Connected Windows 365 Flex Cloud PCs report needs the SharedUseLicenseUsageReport and SharedUseServicePlans permissions, assigned through a custom Windows 365 role. The report and the alert observe the limit; neither changes it.

## Open questions

- When all licences reserved for a group are in use, can its members draw on the tenant's unreserved licences, or are they blocked? Watch the create provisioning policies page.
- Does the concurrency buffer apply within each group's reservation or only to the tenant-wide limit? Watch the Concurrency buffer page.
- Will Microsoft Graph expose the per-group licence count so reservations can be scripted? Watch the cloudPcProvisioningPolicyAssignment reference.
- Does the Windows 365 Flex concurrency alert fire per group assignment or only for the tenant? Watch the Alerts in Windows 365 page.
- Will the roadmap item, still In development, be updated to match Learn's statement of general availability? Watch the roadmap entry.

<!-- rationale
risk: Low. The setting only divides the tenant's existing concurrent-session limit between groups, and the reservation is an optional step in the provisioning policy.
cost: Low. It works within the Windows 365 Flex licences a Dedicated-mode policy already needs; the cost is admin time to size each group's share, plus more licences if peak demand outgrows them.
impact: Low. Endpoint administrators configure it; Flex users notice only if their group's share is set too low and they cannot connect at peak times.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing, second paragraph; Cost and licensing: Licence / licensing: The Dedicated-mode maximum, including the cited planning table's maximum, is the tenant's purchased Flex licences minus Shared-mode licences. | Found: Maximum active connections are limited by | The assignment's reserved concurrency, or the remaining concurrency for that Cloud PC size if no reservation is configured. | Fix: Replace the maximum statement in both paragraphs with: 'A Dedicated assignment is limited to its reserved concurrency, or, without a reservation, shares the remaining concurrency for its Cloud PC size after Dedicated reservations and Shared-mode allocations. The concurrency buffer can temporarily allow additional connections.' Cite https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [contradicted, blocker] Why it matters, first and second paragraphs / licensing: Without reservations every Dedicated-mode Cloud PC in the tenant competes for one shared session pool across all groups. | Found: Assignments without reserved sessions: Cloud PCs in these Dedicated assignments all share the unallocated concurrency limit. This shared limit is based on purchased licenses of the same Cloud PC size, minus Dedicated reservations and Shared-mode allocations. | Fix: Replace the first sentence of Why it matters with 'Without reservations, Dedicated assignments of the same Cloud PC size share the available concurrency for that size, excluding Shared-mode allocations.' Replace 'the tenant continues to share its sessions across all groups' with 'assignments without reservations continue to share the remaining concurrency for their Cloud PC size'. Cite https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [contradicted, blocker] Cost and licensing: Licence, worked example / licensing: If all ten licences are available for Dedicated mode, they allow thirty Cloud PCs with ten active at a time without further qualifications. | Found: if you purchase 10 licenses of the same size, all 10 are available for Dedicated mode, and you haven't reserved sessions for any assignments, you can provision up to 30 Dedicated Cloud PCs, with up to 10 connected users at a time. | Fix: Replace the example with: 'For example, with 10 licences of the same Cloud PC size, all available for Dedicated mode and no assignment reservations, you can provision up to 30 Dedicated Cloud PCs with up to 10 connected users at a time, excluding temporary concurrency-buffer use.' Cite https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [contradicted, blocker] Open questions, first bullet / absence: Whether a reserved group's members can use the unreserved pool when their reserved sessions are exhausted remains undocumented. | Found: Assignments with reserved sessions: Cloud PCs in the assignment share its reserved number of connections. They can't borrow unused connections from other assignments or the remaining unallocated concurrency limit. | Fix: Replace the first Open questions bullet with: 'Microsoft documents that Dedicated assignments with reserved sessions cannot borrow unused connections from other assignments or the remaining unallocated concurrency limit. See Concurrency management: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex#concurrency-management.' Keep the separate question about buffer allocation. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Intune Create policy route through Dedicated and Assignments > Assignment > Number of licenses reaches the reservation control. | Found: On the General page, enter a Name and Description (optional) for the new policy. ... For Number of licenses, enter the number of licenses that you want to reserve for the group. | Fix: Insert the General heading after Create policy in controls[0].ui.path and the rendered path: 'Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Experience type > Access a full Cloud PC desktop > License type > Windows 365 Flex > Windows 365 Flex type > Dedicated > Assignments > Assignment > Number of licenses'. Retain the note describing Select groups and Select one > Available sizes. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Intune Tenant administration > Cloud PC Alerts > Alert rules > rule reaches the alert configuration page. | Found: Select a rule from the list. ... On the System rule page, make any changes that you want in the Conditions, Settings, and Notifications sections. | Fix: Complete controls[2].ui.path and the rendered path as 'Tenant administration > Cloud PC Alerts > Alert rules > rule > System rule > Settings'. Retain the note that Conditions and Notifications are also edited on that page. | Source: https://learn.microsoft.com/windows-365/enterprise/alerts
- [supported, minor] Risk assessment: Change & support, first bullet / behaviour: Microsoft's documented remedies include redistributing licences across Entra group assignments. | Found: For Dedicated mode, use the session length information to identify sessions to end or Cloud PCs to restart, and review the available licenses and any configured reservations. | Fix: Narrow the attribution to the current guidance: replace 'the documented remedies include restarting Cloud PCs, redistributing licences across the Entra group assignments and buying more licences' with 'Microsoft advises using session length information to identify sessions to end or Cloud PCs to restart, and reviewing available licences and configured reservations'. Cite https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs. | Source: https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs
-->
