---
title: "Viva Engage: network analytics gets custom date ranges, faster refresh and people-manager filters"
slug: "microsoft-viva-network-analytics-enhancements"
roadmapId: 576274
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage network analytics is being redesigned, with custom date ranges, people-manager filters and wider organisational filters. Target moved to January CY2027. It affects network admins and corporate communicators; Microsoft names no admin action."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Microsoft Learn says Viva Engage Premium, needed for all analytics features, is bundled with the Viva Suite and Employee Communications and Communities licences. The Network analytics dashboard also needs at least 50% of the network's users licensed."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["viva-engage","analytics","privacy","admin-center","organizational-data-service"]
sources:
  - title: "Microsoft 365 Roadmap 576274"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576274"
    kind: "roadmap"
  - title: "Filter Viva Engage analytics"
    url: "https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering"
    kind: "learn"
  - title: "View and manage analytics in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/analytics"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Create engagementRoleMember"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-conversation-analytics","microsoft-viva-engage-frequent-contributor-analytics","microsoft-viva-engage-event-analytics","organizational-data-service"]
controls:
  - governs: "Whether users can filter network analytics by employee attributes"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Analytics and AI > Network Analytics > Organizational Data Filters"
      docs: "https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering"
    api: null
    note: "Verified Admins and Network Admins. Covers the documented Country, Department, Job title, Role and Manager organisational filters."
  - governs: "Who holds the Corporate Communicator role, which can use Network Analytics filtering"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Admin roles > Corporate communicator > Add user"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/employeeExperience/roles/{engagementRoleId}/members"
      docs: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    note: "Assigned by Engage, network and verified admins and other corporate communicators. Graph needs EngagementRole.ReadWrite.All. The Graph API supports native-mode networks only; it cannot manage legacy or external Viva Engage networks."
  - governs: "Separate switch for people-manager filters, custom date ranges or faster refresh"
    scope: "tenant"
    ui: null
    api: null
    note: "No such setting is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-31"
roadmapModified: "2026-12-11T00:05:21"
changes:
  - date: "2026-11-20"
    note: "First briefing for the Viva Engage network analytics enhancements; Learn documents today's filters but not the new manager filters."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Removed the claim that no licence is published for these enhancements and the two Before rollout checks with no controls row; corrected the dashboard licence-share bullet."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-11"
    note: "Target moved from December CY2026 to January CY2027; added the Corporate Communicator role and its Graph call as the control over who uses network analytics filtering."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Qualified the Graph role-assignment control: the Viva Engage Graph API supports native-mode networks only, not legacy or external networks."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 68 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-31"
    note: "Corrected: Learn now lists Manager and Role among Organizational Data Filters, which are on by default; refresh is every 2 hours, not 24; removed Date Range from the All filters list and the outdated privacy and toggle caveats."
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 72
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fdd70783fbc01d791dbddde1b208d321"
---

## What's changing

The roadmap item states that network analytics in Microsoft Viva Engage is gaining custom date ranges, faster activity data refreshes, updated dashboard and metric table designs, expanded organisational filters with search, and new people-manager filters for viewing direct reports or full reporting hierarchies. Microsoft's analytics page describes network analytics as where network admins and corporate communicators track organisation-wide engagement.

Learn now lists Country, Department, Job title, Role and Manager as Organizational Data Filters. The roadmap additionally describes direct-report and full-hierarchy views, expanded search and redesigned dashboards. The page on filtering Viva Engage analytics says the filters are used through the **All filters** panel in Network Analytics, users can already search for and select multiple values in each category, and Organizational Data Filters apply to all Network Analytics metrics except retention, engagement benchmarks, themes and sentiment. That page now names Manager as an organisational filter, but does not describe the direct-report and full-hierarchy modes in the roadmap.

The Learn analytics page says most analytics data refreshes every 2 hours and that conversation and community analytics update in near real time. The roadmap does not say how much faster the refresh will become.

The record lists the item as In development, with a target date of January CY2027 (the previous version of this page gave December CY2026), release phase General Availability, platform Web and cloud Worldwide (Standard Multi-Tenant). The description says the updates are "rolling out", which is ahead of the status; treat January CY2027 as a target.

## Why it matters

Network analytics is where communications teams judge whether Viva Engage reaches the right people. People-manager filters would let a corporate communicator or network admin cut engagement by a manager's direct reports or reporting hierarchy, which is a finer view of named parts of the organisation than country, department or job title.

Learn lists Manager among Organizational Data Filters, which are enabled by default. It does not state rollout defaults for the redesigned dashboard or custom date ranges. Plan on the dashboard looking different to the people who use it, and on the manager filters depending on accurate organisational data, as Microsoft's page says Viva Engage does no data cleaning on uploaded data.

## Risk assessment

**Data exposure**
- People-manager filters would narrow analytics to a manager's direct reports or full hierarchy. Learn lists Manager among Organizational Data Filters and states that attributes with fewer than 10 users are grouped under **Other** to maintain privacy. Organisational data filters include only Microsoft 365 accounts active in the last 30 days.
- Organisational attributes come from the Entra ID directory by default, or from a CSV a Microsoft 365 admin uploads. Errors in that data will appear in filtered results.

**Security & identity**
- The Learn filtering page says Verified Admins, Network Admins and Corporate Communicators can use analytics filtering in the Network Analytics dashboard. No new role is described for the enhancements.
- Corporate communicators can be assigned by Engage admins, network admins, verified admins and other corporate communicators, so the group that can see filtered network analytics can grow without a central admin. Review it in the Corporate communicator role list (see the controls table).

**Autonomy & actions**
- No change: the roadmap describes reporting views and filters, and no action taken on a user's behalf.

**Change & support**
- The redesigned dashboard and metric tables will change what analytics users see. Expect questions from communications teams about layout, the new date range control and why numbers differ from earlier views after the faster refresh.
- Learn's analytics page requires at least 50% of network users to hold Viva Suite, Employee Communications and Communities or the Viva Engage premium licence for the dashboard to be visible; the filtering page lists only the first two.

## Cost and licensing

Learn's analytics page says that to use all analytics features, users must have Viva Engage Premium, which is bundled with the *Viva Suite* and *Employee Communications and Communities* licences. It also says the **Network analytics** dashboard is visible only when at least 50% of the network's users are licensed for Viva Suite, Employee Communications and Communities, or the Viva Engage premium licence.

The filtering page calls Organizational Data Filters a Viva Engage premium feature. Microsoft publishes no separate price or meter for the network analytics enhancements at the time of writing (December 2026).

Indirect costs are admin time to check organisational data in Entra ID or prepare a CSV upload, and communications time to brief the people who use the dashboard.

## Scope

The audience is network admins, Verified Admins and corporate communicators who open Network Analytics. Learn lists Verified Admins and Network Admins as the roles that can manage Organizational Data Filters in the Viva Engage admin center.

The record lists Worldwide (Standard Multi-Tenant) as the only cloud, with Web as the platform. Other clouds are not listed on the roadmap item.

Prerequisites documented today: Viva Engage Premium licensing as above, and organisational attributes (country, department, job title) either from the Entra ID directory or from a CSV uploaded through the Microsoft 365 admin center. The CSV must include the Microsoft_PersonEmail column. Which attribute the people-manager filters read is not yet documented; see [Microsoft 365 Organizational Data Service](/concepts/organizational-data-service/) for how organisational data reaches Microsoft 365.

## Governance guidance

### Before rollout
- Tell network admins and corporate communicators that the network analytics dashboard is being redesigned, with a target of January CY2027.
- Review who holds the Corporate Communicator role in the Viva Engage admin center, since corporate communicators can use network analytics filtering.

### At rollout
- Open the Viva Engage admin center and check the **Organizational Data Filters** toggle is in the state you intend.
- Test the new date range and manager filters with a corporate communicator before wider use.

### After rollout
- Compare filtered results against known headcounts for a manager's team and note values grouped under **Other** or **Unspecified**.
- Watch Message center and the Learn filtering page for documentation of the people-manager filters.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can filter network analytics by employee attributes</strong><br><small>Tenant</small><br><small class="controls__note">Verified Admins and Network Admins. Covers the documented Country, Department, Job title, Role and Manager organisational filters.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Analytics and AI › Network Analytics › Organizational Data Filters <a href="https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role, which can use Network Analytics filtering</strong><br><small>User</small><br><small class="controls__note">Assigned by Engage, network and verified admins and other corporate communicators. Graph needs EngagementRole.ReadWrite.All. The Graph API supports native-mode networks only; it cannot manage legacy or external Viva Engage networks.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for people-manager filters, custom date ranges or faster refresh</strong><br><small>Tenant</small><br><small class="controls__note">No such setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The documented control is the **Organizational Data Filters** toggle. Learn says the feature is enabled by default in a network, and that Verified Admins and Network Admins can manage it. Learn lists Manager among the employee attributes governed by Organizational Data Filters. It does not say this toggle controls custom date ranges or refresh frequency.

The Microsoft Graph API for Viva Engage manages communities and roles, and documents no analytics setting at the time of writing (December 2026); Viva Feature Access Management lists AI Summarization as its Viva Engage feature, with no network analytics entry. For native-mode networks, role assignment is the lever Graph does offer: the Corporate Communicator role decides who, alongside network and verified admins, uses filtering in Network Analytics. Organisational data itself comes from Entra ID or a CSV upload in the Microsoft 365 admin center, so correcting filter values happens there, not in Viva Engage.

## Open questions

- Are custom date ranges or refresh frequency controlled by an administrator setting? Watch the Learn filtering page.
- Which user profile attribute defines direct reports and reporting hierarchy, and does the CSV upload need extra columns? Watch the Learn filtering page.
- Can an individual's activity be inferred from a small team when filtering by manager?
- When will the redesign reach tenants, given the record's In development status and January CY2027 target? Watch Message center and the roadmap item.

<!-- rationale
risk: Low. The roadmap describes new views and filters over analytics that network admins and corporate communicators can already open; it names no new data source or autonomous action.
cost: Low. Network analytics already depends on Viva Engage Premium licensing (Viva Suite or Employee Communications and Communities); Microsoft publishes no separate price or meter for these enhancements, so the known cost is admin time.
impact: Medium. The dashboard and metric tables are redesigned for the roles that use network analytics: network admins and corporate communicators. Other users are not the audience for this dashboard.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].governs; Security & identity; Scope; Governance controls / role: The filtering page says Verified Admins, Network Admins and Corporate Communicators can use Network Analytics filtering. | Found: Verified Admins, Network Admins, and Corporate Communicators can use analytics filtering in the Network Analytics dashboard. | Fix: Keep the attributed role list, but add: "Microsoft's employee-retention page instead says only Engage network admins and corporate communicators have access to the Network Analytics dashboard." Cite https://learn.microsoft.com/viva/engage/employee-retention-metric, whose note states that restriction. | Source: https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering
- [supported, minor] controls[1].api; Governance controls table / command: POST /v1.0/employeeExperience/roles/{engagementRoleId}/members assigns a Viva Engage role to a user. | Found: Create a new engagementRoleMember object that assigns a Viva Engage role to a user. POST https://graph.microsoft.com/v1.0/employeeExperience/roles/a40473a5-0fb4-a250-e029-f6fe33d07733/members userId | String | The Microsoft Entra ID of the user who has the role assigned. | Fix: Keep the call unchanged and append to controls[1].note: "The request body identifies the assignee with userId, the user's Microsoft Entra ID." The v1.0 reference lists that request-body property at https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0
-->
