---
title: "Microsoft Teams: meeting and call troubleshooting in the Teams admin center lists issues, root causes and recommended actions"
slug: "microsoft-teams-troubleshoot-meetings-and-calls-with-automatic-issue-identification-and-re"
roadmapId: 526784
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams admin center's meeting and call troubleshooting now lists quality issues with likely root causes and recommended actions, and drops the Advanced and Debug sections. Support teams need updated runbooks; access follows existing Teams admin roles."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says meeting troubleshooting data is available for all Teams users regardless of licence type. Real-time telemetry is kept seven days after a meeting only for Teams Premium and Teams Rooms Pro users; the Copilot option needs at least one Copilot licence in the organisation."
audiences: ["m365-admin","service-owner"]
tags: ["teams","diagnostics","telemetry","teams-premium","administrative-units","entra-id","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 526784"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526784"
    kind: "roadmap"
  - title: "Monitor and troubleshoot Teams meetings and calls from the Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/monitor-troubleshoot-teams-meetings-calls"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Administrative units for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-administrative-units"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Use Call Analytics to troubleshoot poor call quality (earlier experience)"
    url: "https://learn.microsoft.com/microsoftteams/use-call-analytics-to-troubleshoot-poor-call-quality"
    kind: "learn"
  - title: "Which administrators can open users' meeting and call troubleshooting details (Teams admin roles) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/fundamentals/users-assign-role-azure-portal"
    kind: "learn"
  - title: "Which administrators can open users' meeting and call troubleshooting details (Teams admin roles) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which users' real-time telemetry is kept for seven days after a meeting (Teams Premium or Teams Rooms Pro licence) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users' real-time telemetry is kept for seven days after a meeting (Teams Premium or Teams Rooms Pro licence) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["teams-premium","microsoft-teams-enhanced-issue-detection-in-teams-rooms-on-windows-and-auto-remediation-wi","microsoft-teams-call-quality-feedback-surveys-for-teams-rooms-on-android"]
controls:
  - governs: "Which administrators can open users' meeting and call troubleshooting details (Teams admin roles)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Users > user > Assigned roles > Add assignments"
      docs: "https://learn.microsoft.com/entra/fundamentals/users-assign-role-azure-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    note: "Body sets principalId, roleDefinitionId, directoryScopeId. The Entra UI procedure uses Privileged Role Administrator; for delegated Graph access it is the least privileged supported role, or a custom role with the permissions."
  - governs: "Which users' real-time telemetry is kept for seven days after a meeting (Teams Premium or Teams Rooms Pro licence)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Affects retention only: troubleshooting data is available for all Teams users regardless of licence type."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-01-30T00:15:33"
changes:
  - date: "2026-12-07"
    note: "New briefing: redesigned meeting and call troubleshooting in the Teams admin center, with the roles that open it and telemetry retention by licence."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: default state now unknown, participant-view exposure tied to the admin's role, and the Graph role requirement qualified for delegated access."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 90
  confirmed: 90
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "90f257e4174ab01160af6f5c631b0cfa"
---

## What's changing

The meeting and call troubleshooting pages in the Teams admin center are reorganised around the quality and reliability issues a user hit, each with a possible root cause and recommended actions, with detailed telemetry underneath. Administrators reach it from **Manage users** by selecting a user and then the **Meetings & calls** tab, which holds an **In-progress meetings** list and a **Completed meetings** list.

The Learn page describes three linked views: a user view with the user's meeting history and weekly quality and activity trends; a meeting view with participants, issue trends and suggested root cause analysis; and a participant view with session-level telemetry. Issues are grouped as Audio, Video, Screenshare or Other (call drops, call failures, system issues), and each is placed in a root cause area: Network, Compute, Device or Media. Once a meeting has ended, quality is judged by intelligent media classifiers (machine learning models trained on Teams call telemetry), and meeting and call quality is no longer categorised as Good or Poor. The **Advanced** and **Debug** sections are no longer available; their telemetry can be downloaded with **Export**. Where at least one user in the organisation has a Copilot licence, a **Troubleshoot** action opens Copilot in a chat window in the admin centre with a prefilled prompt about the user's meeting.

The roadmap item is **Rolling out**, with a target of January CY2026, as general availability on the web for Worldwide (Standard Multi-Tenant) and GCC. Microsoft's Teams admin release notes list the feature under February 11, 2026, and the Learn page gives the same two clouds.

## Why it matters

This changes the tool helpdesk and voice engineers use daily, not what users see. Runbooks, training and escalation criteria that point to the **Advanced** or **Debug** sections, or that count Good and Poor calls, stop matching the screen, and staff need to know that the old detail now comes through **Export**. Issues flagged during a live meeting are measured against target values, and the page warns that an issue "doesn't necessarily mean the user experienced degraded media quality", so support staff should not treat every flag as a fault.

Learn documents the updated troubleshooting experience, but Microsoft has not explicitly stated what happens on arrival. Retention shapes investigations too: real-time telemetry is kept for seven days only for Teams Premium and Teams Rooms Pro users, so a next-day complaint from anyone else can be investigated only from aggregated values.

## Risk assessment

**Data exposure**
- The participant view documents username and licence type, device, location based on public IP, and network telemetry including public egress IP; visibility depends on the administrator's role. Review who holds those roles (controls table, first row).
- For federated and external participants the page says end-user identifiable information is obfuscated; for peer-to-peer calls it is not, so troubleshooting a one-to-one call with an outside user shows that person's details.
- **Export** downloads completed meeting data for the 30-day period as a CSV file, plus advanced telemetry per meeting; once saved, those files are outside the admin centre's role checks.

**Security & identity**
- Access follows Microsoft Entra role assignment. Teams Reader cannot access Meetings & Calls details of users, and the Teams Device Administrator role does not provide access to call quality data or call analytics.
- Partner admins using Granular Delegated Admin Privileges (GDAP) must hold Teams Communications Support Specialist or Teams Communications Support Engineer in the customer tenant.
- Where administrative units are used, the admin's administrative unit assignment decides whose meetings they can see.

**Autonomy & actions**
- The page describes issues, possible root causes and recommended actions for an administrator to act on.
- The Copilot **Troubleshoot** action, available where at least one user has a Copilot licence, gives a detailed analysis of a user's experience in a meeting from a prefilled prompt.

**Change & support**
- Removing the **Advanced** and **Debug** sections and the Good/Poor rating breaks existing runbooks and any internal reporting built on poor-call counts.
- Completed meetings can take 30 minutes to 2 hours to appear after they end.
- For events, telemetry is available only for presenters and organisers, so attendee complaints about an event cannot be investigated from these views.

## Cost and licensing

**Licence.** The Learn page [Monitor and troubleshoot Teams meetings and calls](https://learn.microsoft.com/microsoftteams/monitor-troubleshoot-teams-meetings-calls) says meeting troubleshooting data, real-time granular and aggregate, is available for all Teams users regardless of licence type, and that the depth and retention period of telemetry varies by licence.

**Retention by licence.** Real-time telemetry is available for seven days after the meeting for users and accounts with **Teams Premium** and **Teams Rooms Pro** licences; for all other users it is kept for the duration of the meeting. Aggregated telemetry is available for all users for 30 days after the meeting. Extending real-time retention to more people means assigning one of those licences (controls table, second row).

**Copilot.** The **Troubleshoot** action and the Copilot prompts in the participant view are available only if at least one user in the organisation has a Copilot licence (same page).

**Indirect costs.** Admin time to rewrite runbooks and retrain support staff. Scoping troubleshooters with administrative units needs Microsoft Entra ID P1 or P2 for the administrative unit administrators ([Administrative units for Microsoft Teams](https://learn.microsoft.com/microsoftteams/teams-administrative-units)).

## Scope

- **What it covers:** conferences (including events) and calls across Windows, Mac, Android, iOS and web clients. In-progress meetings cover meetings and events; completed meetings cover conferences and calls, including peer-to-peer and PSTN calls. For events, only presenters' and organisers' telemetry is available.
- **Who can use it:** administrators with a supported Teams admin role in Microsoft Entra ID. The roles page gives Teams Administrator, Teams Communications Administrator and Teams Communications Support Engineer the advanced troubleshooting toolset; Teams Communications Support Specialist can only view user information for the specific user being searched for.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC on the roadmap record; the Learn page says Worldwide (Public) and GCC.
- **Platform:** web, in the Teams admin center.
- **Rollout:** Rolling out, target January CY2026, general availability.

## Governance guidance

### Before rollout
- Rewrite helpdesk runbooks that send staff to the **Advanced** or **Debug** sections or rely on Good and Poor ratings, so they use the issue list, root cause areas and **Export**.
- List who holds Teams Administrator, Teams Communications Administrator, Teams Communications Support Engineer and Teams Communications Support Specialist in Microsoft Entra ID, since those roles open users' meeting and call details.
- Confirm that partner admins working through GDAP hold Teams Communications Support Specialist or Teams Communications Support Engineer in your tenant.

### At rollout
- Brief support staff that completed meetings appear 30 minutes to 2 hours after they end and that issues flagged in a live meeting are measured against target values.
- Tell event support teams that only presenters' and organisers' telemetry is shown for events.
- Assign Teams Premium or Teams Rooms Pro where support needs real-time telemetry for seven days after a meeting, such as meeting rooms already licensed for Pro.

### After rollout
- Decide where CSV files downloaded with **Export** are kept, since they hold users' meeting telemetry outside the admin centre.
- Remove Teams communications roles from staff who no longer troubleshoot calls, or scope them to an administrative unit.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which administrators can open users' meeting and call troubleshooting details (Teams admin roles)</strong><br><small>Tenant</small><br><small class="controls__note">Body sets principalId, roleDefinitionId, directoryScopeId. The Entra UI procedure uses Privileged Role Administrator; for delegated Graph access it is the least privileged supported role, or a custom role with the permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Users › user › Assigned roles › Add assignments <a href="https://learn.microsoft.com/entra/fundamentals/users-assign-role-azure-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users' real-time telemetry is kept for seven days after a meeting (Teams Premium or Teams Rooms Pro licence)</strong><br><small>User</small><br><small class="controls__note">Affects retention only: troubleshooting data is available for all Teams users regardless of licence type.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Who can open the troubleshooting views is decided by Microsoft Entra role assignment, not by a Teams admin center setting for this feature. Assigning roles in the Microsoft Entra admin center is done as a Privileged Role Administrator. For delegated Graph access, Privileged Role Administrator is the least privileged supported role; a custom role granting the required permissions is also supported. To limit an admin to a set of users, scope the Teams role to an administrative unit: in Graph, the request body's directoryScopeId takes `/administrativeUnits/{administrativeunit-ID}`, and a scoped admin can perform real-time or past meetings troubleshooting only for users in that administrative unit. Teams Reader cannot access Meetings & Calls details of users. The licence row changes only how long a user's real-time telemetry is kept; aggregated telemetry stays available for 30 days for everyone. The page describes the obfuscation of federated and external participants' identifiable information as following Microsoft data handling policies.

## Open questions

- In the new views, does Teams Communications Support Specialist see the same session telemetry and **Export** as Teams Communications Support Engineer, given that the roles page still describes basic and advanced toolsets? Watch [Use Microsoft Teams administrator roles](https://learn.microsoft.com/microsoftteams/using-admin-roles).
- Which Copilot licence counts toward the "at least one user" condition for the **Troubleshoot** action? Watch the troubleshooting Learn page.
- Are an admin's views and exports of a user's meeting telemetry recorded in the audit log? Watch the Teams admin release notes.
- Which fields does the 30-day completed meetings CSV contain, in particular IP addresses and location? Watch the troubleshooting Learn page.

<!-- rationale
risk: Low. The views sit behind the same Microsoft Entra Teams admin roles that already opened users' meeting and call details; what changes is the layout and analysis, not who can see the data.
cost: Low. Microsoft says the troubleshooting data is available for all Teams users regardless of licence type; the cost is helpdesk retraining. Seven-day real-time telemetry needs Teams Premium or Teams Rooms Pro.
impact: Low. Only administrators and support staff who troubleshoot calls in the Teams admin center notice; end users see nothing new.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The role-assignment route is Microsoft Entra admin center > Entra ID > Users > user > Assigned roles > Add assignments. | Found: Browse to Entra ID > Users. ... Select Assigned roles from the side menu, then select Add assignments. ... Select a role to assign from the dropdown list ... Select an Assignment type. | Fix: Extend controls[0].ui.path and the rendered route to 'Entra ID > Users > user > Assigned roles > Add assignments > role > Assignment type', as documented at https://learn.microsoft.com/entra/fundamentals/users-assign-role-azure-portal. The existing route stops on the correct assignment panel. | Source: https://learn.microsoft.com/entra/fundamentals/users-assign-role-azure-portal
-->
