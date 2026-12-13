---
title: "Microsoft Intune Endpoint Privilege Management: support approval requests from users who are not the device's primary user"
slug: "microsoft-intune-intune-suite-support-approvals-can-now-be-requested-by-non-primary-users"
roadmapId: 499156
topic: "governance"
products: ["Microsoft Intune"]
summary: "Any user of a Windows device, not only its primary user, can send an Endpoint Privilege Management support approval request. No setting is involved; approvers should expect requests from more users, especially on shared devices."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Endpoint Privilege Management \"requires a subscription in addition to Microsoft Intune Plan 1 or Plan 2\" (EPM deployment planning page). Microsoft publishes nothing specific to this change. The optional Analyze with Copilot check needs a Security Copilot licence."
audiences: ["m365-admin","security","service-owner"]
tags: ["intune","intune-suite","endpoint-privilege-management","least-privilege","intune-rbac","endpoint-security","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 499156"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499156"
    kind: "roadmap"
  - title: "Support approved file elevations for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    kind: "learn"
  - title: "Plan and Prepare for Endpoint Privilege Management Deployment"
    url: "https://learn.microsoft.com/intune/epm/deployment-planning"
    kind: "learn"
  - title: "Creating elevation rules with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    kind: "learn"
  - title: "Managing elevation settings with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    kind: "learn"
  - title: "revoke action"
    url: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-revoke?view=graph-rest-beta"
    kind: "learn"
  - title: "Create deviceManagementConfigurationPolicy"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Approval of a pending elevation request (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta"
    kind: "learn"
  - title: "Denial of a pending elevation request (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-deny?view=graph-rest-beta"
    kind: "learn"
  - title: "Which administrators can view and decide elevation requests (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which administrators can view and decide elevation requests (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Record of how elevation requests were handled (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    kind: "learn"
  - title: "Record of how elevation requests were handled (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-intune-suite-endpoint-privilege-management-virtual-account-support","microsoft-intune-intune-suite-improved-elevation-detection","intune-rbac","microsoft-intune-intune-suite-endpoint-privilege-management-on-single-session-azure-virtua","microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker"]
controls:
  - governs: "Which files need an admin's support approval before they run elevated"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Rule properties > Elevation conditions > Elevation type"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api: null
    note: "Set Elevation type to Support approved. Rules assigned to devices apply to every user of the device; rules assigned to users apply to those users only."
  - governs: "Default response to elevation requests for files with no rule"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Default elevation response"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Require support approval sends unmatched files to the approval queue. Device-scoped: applies to all users on the device. Not Configured functions as Deny all requests."
  - governs: "Approval of a pending elevation request"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Elevation requests > request > Approve"
      docs: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve"
      docs: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta"
    note: "The request body sets reviewerJustification. Approval lets the requesting user run the file elevated on that device for 24 hours."
  - governs: "Denial of a pending elevation request"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Elevation requests > request > Deny"
      docs: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/deny"
      docs: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-deny?view=graph-rest-beta"
    note: "The request body sets reviewerJustification. Intune does not notify the user of a denial."
  - governs: "Which administrators can view and decide elevation requests"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Grant the Endpoint Privilege Management Elevation Requests permission. The request body sets rolePermissions."
  - governs: "Limiting support approval requests to the device's primary user"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn states requests can be submitted by all users of a device and documents no setting to restrict this (December 2026)."
  - governs: "Record of how elevation requests were handled"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Audit logs"
      docs: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    api:
      kind: "graph"
      call: "GET /v1.0/deviceManagement/auditEvents"
      docs: "https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0"
    note: "Read-only record. Auditing is enabled for all customers and can't be disabled."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2025-10-01T23:01:01"
changes:
  - date: "2026-12-01"
    note: "New briefing: any user of a device can send EPM support approval requests; covers approver roles, the 24-hour approval and the Graph approve and deny actions."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 70 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-13"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "7effa69f77e02bfd0fbfb6465718162a"
---

## What's changing

Endpoint Privilege Management (EPM, the Intune capability that lets standard users run approved files with administrator rights) will accept support approval requests from any user of a device, not only from its primary user. The roadmap item states that such requests previously failed and will now be processed successfully.

A support approval request starts when a user right-clicks a file managed by a *Support approved* rule, or covered by a default elevation response of *Require support approval*, and selects **Run with elevated access**. The user enters a business reason, and the request goes to the **Elevation requests** tab in the Microsoft Intune admin center with the user's name, device and file name. An admin approves or denies it. Microsoft Learn already describes the new behaviour: "Elevation requests that require support approval can be submitted by all users of a device", and support approved requests "aren't limited to the device's primary user". The page describes no setting for it.

The roadmap record lists the item as In development, General Availability, with a target of November CY2025, for Worldwide, GCC, GCC High and DoD on desktop. The Learn page already documents the behaviour as current, so the record and Learn disagree on status.

## Why it matters

Approvers can no longer assume that the person asking is the device's primary user. On shared devices, or devices where someone else signs in to help, any signed-in user can now ask for a file to run elevated, and an approval lets that user run the file elevated on that device for 24 hours. The request carries the user's name, so the check that matters is whether that person should run that file on that device.

If nobody acts, the change applies wherever support approved rules or a *Require support approval* default already reach a device. Elevation rules deployed to a device apply to every user of that device, and the default elevation response is device-scoped, so tenants that relied on the primary-user failure to limit who could ask will see more requests. Intune sends no notification of new requests, so the queue grows quietly.

## Risk assessment

**Data exposure**
- No change: the request holds the same details (user's name, device, file name, business reason) as before; it can now name more users.

**Security & identity**
- An approval lets the requesting user run the file elevated on that device for the next 24 hours. The support approvals page says there is no current support for cancelling an approval before the 24 hours expire, so check the requester against the device before approving.
- Only admins with the **Endpoint Privilege Management Elevation Requests** permission can view or decide requests, and only within their configured scope.

**Autonomy & actions**
- No change: nothing is elevated without an admin's approval. Denials are not sent to the device and the user is not told, so the admin has to tell them.

**Change & support**
- Request volume can rise on shared devices. Intune does not notify admins of new requests, so pending requests wait until someone checks the tab.
- Microsoft Learn documents no setting that limits support approval requests to the primary user at the time of writing (December 2026). Use device-assigned or user-assigned rules to decide who meets a support approved rule.

## Cost and licensing

- **Licence:** the EPM deployment planning page states that Endpoint Privilege Management "requires a subscription in addition to Microsoft Intune Plan 1 or Plan 2" and points to Microsoft Intune plans and pricing for the options. Microsoft publishes nothing specific to this change.
- **Meter:** Microsoft documents no meter for support approval requests.
- **Optional:** the **Analyze with Copilot** option on a request needs the tenant to be licensed for Microsoft Security Copilot, in addition to the EPM prerequisites (support approvals page).
- **Indirect cost:** approver time, which rises with the number of users who can now send requests.

## Scope

- **Users:** all users of a device covered by a support approved rule or a *Require support approval* default elevation response. Rules deployed to a device apply to every user of that device; rules deployed to a user apply to that user on each device they use.
- **Approvers:** admins with the Endpoint Privilege Management Elevation Requests permission. The built-in **Endpoint Privilege Manager** and **Endpoint Security Manager** roles include all of its rights.
- **Platforms:** desktop (Windows), on the operating system versions the EPM deployment planning page lists.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** the roadmap target is November CY2025, with status In development. The support approvals page already describes the behaviour.

## Governance guidance

### Before rollout
- List the elevation rules policies that use the **Support approved** elevation type, and whether each is assigned to devices or to users.
- Check each Windows elevation settings policy's **Default elevation response**, which applies to every user of the device when set to *Require support approval*.
- Check which custom roles grant the **Endpoint Privilege Management Elevation Requests** permission, and that approvers' scope covers shared devices.

### At rollout
- Tell approvers that a request can come from any user of the device, and to confirm the named user should run the file on that device before selecting **Approve**.
- Agree how approvers tell users about denials, since Intune does not notify the user.

### After rollout
- Check the **Elevation requests** tab on a set schedule, because Intune does not alert admins to new requests.
- Review EPM entries in **Tenant administration > Audit logs** for approvals of requests from users who are not the primary user.
- Turn files approved repeatedly into elevation rules assigned to the right user groups.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which files need an admin's support approval before they run elevated</strong><br><small>Group</small><br><small class="controls__note">Set Elevation type to Support approved. Rules assigned to devices apply to every user of the device; rules assigned to users apply to those users only.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Create › Basics › Configuration settings › Edit instance › Rule properties › Elevation conditions › Elevation type <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default response to elevation requests for files with no rule</strong><br><small>Group</small><br><small class="controls__note">Require support approval sends unmatched files to the approval queue. Device-scoped: applies to all users on the device. Not Configured functions as Deny all requests.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Default elevation response <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Approval of a pending elevation request</strong><br><small class="controls__note">The request body sets reviewerJustification. Approval lets the requesting user run the file elevated on that device for 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Elevation requests › request › Approve <a href="https://learn.microsoft.com/intune/epm/manage-support-approvals" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve</code> <a href="https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Denial of a pending elevation request</strong><br><small class="controls__note">The request body sets reviewerJustification. Intune does not notify the user of a denial.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Elevation requests › request › Deny <a href="https://learn.microsoft.com/intune/epm/manage-support-approvals" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/deny</code> <a href="https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-deny?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators can view and decide elevation requests</strong><br><small>Tenant</small><br><small class="controls__note">Grant the Endpoint Privilege Management Elevation Requests permission. The request body sets rolePermissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Limiting support approval requests to the device's primary user</strong><br><small>Tenant</small><br><small class="controls__note">Learn states requests can be submitted by all users of a device and documents no setting to restrict this (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Record of how elevation requests were handled</strong><br><small>Tenant</small><br><small class="controls__note">Read-only record. Auditing is enabled for all customers and can't be disabled.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Audit logs <a href="https://learn.microsoft.com/intune/governance/monitor-audit-logs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /v1.0/deviceManagement/auditEvents</code> <a href="https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- No documented setting turns this change off or limits requests to the primary user; who can ask is decided by where support approved rules and the default elevation response are assigned. Device-assigned rules and the device-scoped default reach every user of the device.
- EPM policies appear in Microsoft Graph beta as configuration policies (the Create deviceManagementConfigurationPolicy reference lists `endpointPrivilegeManagement` as a `technologies` value), but no reference gives the setting for an elevation rule's Elevation type or the Default elevation response at the time of writing (December 2026).
- Approving and denying through Graph needs the `DeviceManagementConfiguration.ReadWrite.All` permission. In the admin centre, deciding requests needs the Modify elevation requests right of the Endpoint Privilege Management Elevation Requests permission.

## Open questions

- Can an approval be revoked before the 24 hours end? The support approvals page says cancellation is not supported, while Graph beta documents a `revoke` action and the custom role reference says the permission allows admins to "approve, deny, or revoke" requests. Watch the support approvals page.
- Will Microsoft add a setting to limit support approval requests to the primary user, for tenants that relied on the old behaviour? Watch the Intune What's new page.
- When will the roadmap item move from In development, given that Learn already describes the behaviour? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. Every request still needs an Intune admin with the Endpoint Privilege Management Elevation Requests permission to approve it; what changes is that requests can come from any user of the device.
cost: Low. Support approval is part of Endpoint Privilege Management, which needs a subscription in addition to Intune Plan 1 or Plan 2; Microsoft publishes no separate charge for this change. The new cost is approvers' time.
impact: Low. Only tenants that use the Support approved elevation type notice it: users of devices they are not the primary user of, and the admins who review requests.
-->

<!-- verifier-findings (2026-12-13, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The request holds the same details as before the non-primary-user update. | Found: Searched: Endpoint Privilege Management non-primary users support approval request unchanged user name device file business reason previously. Read manage-support-approvals and deployment-planning; they describe current request fields, not unchanged historical fields. | Fix: Replace the Data exposure bullet with: "The request contains the user's name, device, file name and business reason; requests can now come from users other than the device's primary user." Remove "No change", "same" and "as before".
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Scope; controls[5].note; rationale: risk / behaviour: Microsoft Learn describes support approval requests as available to all users of a device, not only its primary user. | Found: Elevation requests that require support approval can be submitted by all users of a device. ... Support approved elevation requests aren't limited to the device's primary user. | Fix: Add after the roadmap-versus-Learn status sentence: "Microsoft's Intune In development page also still describes this expansion as forthcoming and says current requests are limited to the device's primary user or the user who enrolled the device." Cite https://learn.microsoft.com/intune/whats-new/in-development, whose 'Expanded support for Endpoint Privilege Management support approved elevation requests' section says: "Soon Endpoint Privilege Management (EPM) will support the use of support approved elevation requests by all users of a device." | Source: https://learn.microsoft.com/intune/epm/manage-support-approvals
-->
