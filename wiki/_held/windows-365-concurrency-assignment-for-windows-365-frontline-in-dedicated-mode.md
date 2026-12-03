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
  - title: "cloudPcManagementGroupAssignmentTarget resource type"
    url: "https://learn.microsoft.com/graph/api/resources/cloudpcmanagementgroupassignmenttarget?view=graph-rest-beta"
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
      path: "Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > License type > Windows 365 Flex > Windows 365 Flex type > Dedicated > Assignments > Select groups > Assignment > Number of licenses"
      docs: "https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy"
    api: null
    note: "Optional step after choosing a Cloud PC size for the group. Path documented for creating a policy."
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
    note: "Conditions, Settings and Notifications are edited on the System rule page. The request body sets enabled. Intune Administrator or Windows 365 Administrator role."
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
updated: "2026-12-03"
roadmapModified: "2025-01-08T00:15:04"
changes:
  - date: "2026-12-03"
    note: "New briefing: per-group reservation of Windows 365 Flex (Frontline) Dedicated-mode sessions, which Learn lists as generally available since June 2025."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 56
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "a60fb0a0b1ce3992590970eb50185449"
---

## What's changing

Administrators can set aside part of the tenant's Windows 365 Frontline concurrent sessions for each Microsoft Entra group assigned to a Dedicated-mode provisioning policy. Microsoft Learn's What's new page describes it as allocating "concurrent sessions for Windows 365 Frontline Cloud PCs in Dedicated mode for each Microsoft Entra group assigned in the provisioning policy", so that sessions reserved for one group are not consumed by others. Microsoft Learn now documents the product under the name Windows 365 Flex.

In Dedicated mode, one Windows 365 Flex licence lets you provision up to three Cloud PCs, each assigned to one user, and provides one concurrent session. The tenant's maximum number of active sessions equals the number of Flex licences purchased, and sessions are released for other users when someone signs off. The new step sits on the **Assignments** page of the provisioning policy: after choosing a group and a Cloud PC size, an administrator can optionally create an assignment and enter a **Number of licenses** to reserve for that group's members. The page also shows the number of unassigned licences.

The roadmap item lists the change as In development, with preview targeted for February CY2025 and general availability for June CY2025, for the Worldwide (Standard Multi-Tenant) cloud on Desktop. Microsoft Learn is further on than the record: its What's new page announced the capability in the week of February 3, 2025 and, in the week of June 2, 2025, said Dedicated mode concurrency management "has moved out of preview and into general availability".

## Why it matters

Without reservations, every Dedicated-mode Cloud PC in the tenant competes for one shared pool of sessions. When the limit is reached, the next users cannot connect to their Cloud PCs, so a large shift in one department can lock out a smaller team elsewhere. Reserving licences per group lets a service owner guarantee capacity to critical teams, such as clinical or operations staff on rotation, and makes it clearer which group is driving demand for more licences.

If nobody acts, the reservation is not set: Microsoft Learn presents it as an optional step, and the tenant continues to share its sessions across all groups. The trade-off is that capacity reserved for one group cannot be used by another, so reservations sized from guesswork can create the lockouts they are meant to prevent. Size them from the Connected Windows 365 Flex Cloud PCs report.

## Risk assessment

**Data exposure**
- No change: the setting decides how many sessions a group may use and gives no access to new data.

**Security & identity**
- Reservations follow Microsoft Entra group membership on the provisioning policy assignment. Whoever can change membership of those groups can move a user into or out of a reserved share; review who owns those groups.

**Autonomy & actions**
- No change: nothing runs on its own. Windows 365 still manages sessions automatically within the limits set.

**Change & support**
- When the maximum concurrency limit is reached, Microsoft Learn says subsequent users won't be able to connect to their Cloud PCs. A share set too small for a group's peak will surface as connection failures at shift changes; the documented remedies include restarting Cloud PCs, redistributing licences across the Entra group assignments and buying more licences.
- The concurrency buffer lets a tenant temporarily exceed the limit up to four times per day for at most one hour each time, and excessive use blocks the buffer temporarily or permanently. Microsoft Learn does not say how the buffer interacts with per-group reservations.

## Cost and licensing

**Licence.** The create provisioning policies page states that you must have Windows 365 Flex licences to create a provisioning policy for Windows 365 Flex Cloud PCs. The What is Windows 365 Flex page says that in Dedicated mode a single licence lets you provision up to three Cloud PCs and provides one concurrent session, and that the maximum number of active sessions in the organisation equals the number of Flex licences purchased (for example, 10 licences allow up to 30 Cloud PCs, of which 10 can be active at a time).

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
<tr><td data-label="Control"><strong>How many Windows 365 Flex licences (concurrent sessions) are reserved for each group in a Dedicated-mode policy</strong><br><small>Group</small><br><small class="controls__note">Optional step after choosing a Cloud PC size for the group. Path documented for creating a policy.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › General › License type › Windows 365 Flex › Windows 365 Flex type › Dedicated › Assignments › Select groups › Assignment › Number of licenses <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Entra groups a provisioning policy is assigned to</strong><br><small>Group</small><br><small class="controls__note">The request body sets assignments; the documented target has groupId and servicePlanId but no licence count. Requires CloudPC.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Provision Cloud PCs › Provisioning policies › Create policy › Assignments › Select groups <a href="https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/provisioningPolicies/{id}/assign</code> <a href="https://learn.microsoft.com/graph/api/cloudpcprovisioningpolicy-assign?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Alerting when the Windows 365 Flex maximum concurrency threshold is reached</strong><br><small>Tenant</small><br><small class="controls__note">Conditions, Settings and Notifications are edited on the System rule page. The request body sets enabled. Intune Administrator or Windows 365 Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Cloud PC Alerts › Alert rules › rule <a href="https://learn.microsoft.com/windows-365/enterprise/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/monitoring/alertRules/{alertRuleId}</code> <a href="https://learn.microsoft.com/graph/api/devicemanagement-alertrule-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monitoring concurrent connections against the limit, by Cloud PC size and group assignment</strong><br><small>Tenant</small><br><small class="controls__note">Read-only. The report needs the SharedUseLicenseUsageReport and SharedUseServicePlans permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Reports › Cloud PC overview › Connected Windows 365 Flex Cloud PCs (preview) › Cloud PC size <a href="https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/virtualEndpoint/reports/getFrontlineReport</code> <a href="https://learn.microsoft.com/graph/api/cloudpcreports-getfrontlinereport?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The per-group reservation is set in the Intune admin centre only. Microsoft Graph's beta provisioning policy assign operation assigns groups, but at the time of writing (December 2026) its documented assignment target carries only the group ID and a service plan ID, with no licence count. Alerts require the Intune Administrator or Windows 365 Administrator role; the Connected Windows 365 Flex Cloud PCs report needs the SharedUseLicenseUsageReport and SharedUseServicePlans permissions, assigned through a custom Windows 365 role. The report and the alert observe the limit; neither changes it.

## Open questions

- When all licences reserved for a group are in use, can its members draw on the tenant's unreserved licences, or are they blocked? Watch the create provisioning policies page.
- Does the concurrency buffer apply within each group's reservation or only to the tenant-wide limit? Watch the Concurrency buffer page.
- Will Microsoft Graph expose the per-group licence count so reservations can be scripted? Watch the cloudPcProvisioningPolicyAssignment reference.
- Does the Windows 365 Flex concurrency alert fire per group assignment or only for the tenant? Watch the Alerts in Windows 365 page.
- Will the roadmap item, still In development, be updated to match Learn's statement of general availability? Watch the roadmap entry.

<!-- rationale
risk: Low. The setting only divides the tenant's existing concurrent-session limit between groups; it reads no new data, and the reservation is an optional step in the provisioning policy.
cost: Low. It works within the Windows 365 Flex licences a Dedicated-mode policy already needs; the cost is admin time to size each group's share, plus more licences if peak demand outgrows them.
impact: Low. Endpoint administrators configure it; Flex users notice only if their group's share is set too low and they cannot connect at peak times.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Cost and licensing / licensing: The Dedicated-mode maximum active sessions equal all Flex licences purchased by the tenant. | Found: Maximum active sessions are limited by | The total number of Windows 365 Flex licenses purchased for the tenant, excluding licenses used for Shared mode Cloud PCs | Fix: Replace the maximum-session statement in both sections with: 'The Dedicated-mode maximum is the tenant's purchased Windows 365 Flex licences, excluding licences used for Shared-mode Cloud PCs.' Qualify the 10-licence example with 'If all 10 licences are available for Dedicated mode'. Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex. | Source: https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex
- [contradicted, blocker] controls[0].ui; rendered controls table / admin-path: The printed reservation path proceeds from Select groups directly to Assignment > Number of licenses. | Found: For Windows 365 Flex in Dedicated mode, you must also select a Cloud PC size for each group in the policy. Choose Select one > select a size under Available sizes > Select. | Fix: Include the required size selection before Assignment. Replace the path with 'Devices > Provision Cloud PCs > Provisioning policies > Create policy > General > Experience type > Access a full Cloud PC desktop > License type > Windows 365 Flex > Windows 365 Flex type > Dedicated > Assignments > Select groups > group > Select one > Available sizes > size > Assignment > Number of licenses'. Keep the existing note that this is the create-policy route. Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy. | Source: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy
- [contradicted, blocker] controls[2].note; Governance controls / role: The account requirements for alerts are the Intune Administrator or Windows 365 Administrator role. | Found: To see alerts, your account must meet the following requirements: Windows 365 Enterprise; One of the following roles: Intune Administrator; Windows 365 Administrator | Fix: Replace the alert-requirements text in the note and prose with: 'To see alerts, Microsoft's Alerts in Windows 365 page requires Windows 365 Enterprise and either the Intune Administrator or Windows 365 Administrator role.' Source: https://learn.microsoft.com/windows-365/enterprise/alerts. | Source: https://learn.microsoft.com/windows-365/enterprise/alerts
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The reservation setting gives no new data access and reads no new data. | Found: Searched: Windows 365 reservation data group. Read What's new, create provisioning policies, Flex introduction and Graph assignment reference; these describe allocation, not an assurance about data read or data-access changes. | Fix: Replace the Data exposure bullet with 'The documented setting reserves licences for group members.' Remove 'it reads no new data' from the risk rationale. Source for the narrower statement: https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; licensing.notes; What's changing / behaviour: Microsoft now calls Windows 365 Frontline Windows 365 Flex. | Found: Windows 365 is available in five editions: Business, Enterprise, Government, Flex (formerly Frontline), and Reserve. | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/windows-365-service-description to sources for the explicit former-name statement. | Source: https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/windows-365-service-description
- [supported, minor] controls[2].ui; rendered controls table / admin-path: Tenant administration > Cloud PC Alerts > Alert rules > rule reaches the alert configuration page in Intune. | Found: Tenant administration > Cloud PC Alerts > Alert rules. ... Select a rule from the list. ... On the System rule page, make any changes that you want in the Conditions, Settings, and Notifications sections. | Fix: The path reaches the right page but stops before its settings. Use 'Tenant administration > Cloud PC Alerts > Alert rules > rule > System rule > Notifications' for the email-notification guidance. Source: https://learn.microsoft.com/windows-365/enterprise/alerts. | Source: https://learn.microsoft.com/windows-365/enterprise/alerts
- [supported, minor] Risk assessment: Security & identity / behaviour: Assignment membership follows Entra group membership, so changing group membership changes the targeted user set. | Found: assignedUsers ... The assignment targeted users for the provisioning policy. This list of users is computed based on assignments, licenses, group memberships, and policies. | Fix: Add https://learn.microsoft.com/graph/api/resources/cloudpcprovisioningpolicyassignment?view=graph-rest-beta to sources for the membership-dependent assignment claim. | Source: https://learn.microsoft.com/graph/api/resources/cloudpcprovisioningpolicyassignment?view=graph-rest-beta
- [supported, minor] Why it matters / licensing: Without group reservations, Dedicated-mode sessions use a tenant-level licence pool. | Found: Windows 365 Flex licenses are pooled licenses applied at the tenant level, not assigned directly to users. | Fix: Add https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license to sources for the explicit tenant-level pooling statement. | Source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license
-->
