---
title: "Microsoft 365 Organizational Data Service: HR data import planned for GCC High"
slug: "m365-organizational-data-service-is-now-available-in-gcc-high"
roadmapId: 570431
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Microsoft plans to bring Microsoft 365 Organizational Data Service, which imports HR data for profiles, Copilot and Viva, to GCC High. Nothing is imported until an administrator provisions it and uploads data."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Mac"]
targetDate: "September CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's getting-started page says licensing varies by consuming app: at least one Exchange Online licence in the tenant for Microsoft 365 Profile, Viva Insights or Viva Glint licences for those apps, and Microsoft 365 Copilot or Viva for People Skills."
audiences: ["m365-admin","compliance","security"]
tags: ["organizational-data-service","hris-import","user-profiles","m365-admin-center","m365-copilot","viva-glint","viva-insights","sap-successfactors","auditing","privacy","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 570431"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570431"
    kind: "roadmap"
  - title: "Introduction to Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/organizational-data"
    kind: "learn"
  - title: "How to get started with Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/get-started"
    kind: "learn"
  - title: "Applications powered by Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/applications"
    kind: "learn"
  - title: "Understand how organizational data is used and retained in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/orgdata-data-usage"
    kind: "learn"
  - title: "Manage profile source precedence in Microsoft 365"
    url: "https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting"
    kind: "learn"
  - title: "Set up a Microsoft Viva Glint tenant"
    url: "https://learn.microsoft.com/viva/glint/setup/viva-glint-tenant-provision"
    kind: "learn"
  - title: "Supported Microsoft 365 environments for Viva Insights features"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments"
    kind: "learn"
  - title: "Who can import, change, delete and export organisational data (Organizational Data Source Administrator role) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Which users can see which organisational data attributes, for which population (access policies) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies"
    kind: "learn"
  - title: "Whether Microsoft Entra ID or Organizational Data Service supplies profile values (data precedence) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    kind: "learn"
  - title: "Whether Microsoft Entra ID or Organizational Data Service supplies profile values (data precedence) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/profilepropertysetting-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Searching audit records of organisational data events (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records of organisational data events (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["organizational-data-service","microsoft-viva-organizational-data-in-m365-is-now-available-in-gcc-moderate","m365-admin-center-organizational-data-granular-access-policy-controls-for-custom-attribute","user-profiles","auditing"]
controls:
  - governs: "Who can import, change, delete and export organisational data (Organizational Data Source Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Assigning needs at least Privileged Role Administrator. The request body sets roleDefinitionId and principalId."
  - governs: "Which users can see which organisational data attributes, for which population (access policies)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Organization-wide access policy > Edit access policies"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies"
    api: null
    note: "Global Administrator or Organizational Data Source Administrator. Reserved attribute policies are fixed. Custom-attribute policies apply only to custom attributes shared with Workforce Insights, and default to Staging."
  - governs: "Whether Microsoft Entra ID or Organizational Data Service supplies profile values (data precedence)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}"
      docs: "https://learn.microsoft.com/graph/api/profilepropertysetting-update?view=graph-rest-1.0"
    note: "Admin centre: Global Administrator; use the arrows in the table to re-order the list of connectors. Graph: body sets prioritizedSourceUrls; People Administrator is the least privileged role for delegated access."
  - governs: "Searching audit records of organisational data events"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Record types OrganizationalDataInM365 and WorkplaceAnalytics. The Graph reference marks this API unavailable in US Government L4 and L5 (DOD). Body sets recordTypeFilters."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-09-01T22:59:38"
changes:
  - date: "2026-12-06"
    note: "New briefing on the planned GCC High release of Microsoft 365 Organizational Data Service, with role, access policy, data precedence and audit controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 75 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: custom-attribute access policies now limited to attributes shared with Workforce Insights; stated that Viva Glint is not available for GCC High; removed the destination-app checklist step; clarified data precedence roles."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 87
  confirmed: 87
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "66bed472c23da8b6c70cb032ec737a62"
---

## What's changing

Microsoft plans to make Microsoft 365 Organizational Data Service available in GCC High (GCC-H). The service imports organisational and HR data (reporting lines, job functions, locations, skills and other employee attributes) from HR information systems (HRIS) through a single ingestion point, checks its quality, and passes it to Microsoft 365, Copilot and Viva apps.

Microsoft Learn describes the service in general and does not yet have a page specific to GCC High, so what follows about the GCC High release is the roadmap's description, and the behaviour described is the service as Learn documents it today. Learn lists five connector options: CSV import, Workday, SAP SuccessFactors, Azure Blob Storage, and an API-based connector marked Public Preview. A Global Administrator completes provisioning in the Microsoft 365 admin center, and only Global Administrators and Organizational Data Source Administrators can upload data.

The roadmap record lists the item as **In development**, release phase General Availability, with a target of **September CY2026**, a date that has passed while the status is unchanged (record last modified 1 September 2026). The record lists GCC High as the cloud and Mac as the platform.

## Why it matters

The roadmap item gives GCC High tenants a planned way to load HR attributes centrally into Microsoft 365 Profile, Copilot and Viva. Nothing is imported until an administrator provisions the service and uploads data, so the decision is whether and how to use it. Once data is imported, it travels beyond the admin centre: Microsoft's data-usage page says uploaded organisational data can be used by Viva, Microsoft 365 services, and non-Microsoft services that have access through the Microsoft Graph API.

For regulated tenants the questions are which HR attributes are allowed into Microsoft 365 at all, who sees each one, and whether profile values should come from Microsoft Entra ID or from the HR system. Settle those with HR and compliance before the first import, not after.

## Risk assessment

**Data exposure**
- Reserved attributes have fixed policies: Microsoft_JobTitle, Microsoft_ManagerID, Microsoft_HireDate and Microsoft_CompanyOfficeCity are Public (internal), visible to all users in the tenant. Leave out any reserved attribute that should not be tenant-wide.
- Access policies for custom attributes apply only to custom attributes shared with Workforce Insights. For those attributes, the default is the Staging policy, which releases data to no users until an administrator configures it.
- Users can see data that describes themselves, such as performance ratings, in addition to any policy. Microsoft's precedence page advises avoiding uploading sensitive personal data.

**Security & identity**
- The Organizational Data Source Administrator role can upload, update, delete and export organisational data and connect HR systems. Treat it as a privileged data role.
- The Workday and SAP SuccessFactors connectors pull data using credentials you provide, so those HR system accounts become part of the attack surface.

**Autonomy & actions**
- Uploading nulled values overwrites user data as soon as the update is processed, so a faulty file can wipe profile values.
- The Azure Blob Storage connector refreshes on each new file drop and the Workday and SAP SuccessFactors connectors support periodic refresh, so a bad source file can be picked up without an administrator re-running the import.

**Change & support**
- If an administrator gives Organizational Data Service precedence over Microsoft Entra ID, profile cards show the HR value (for example a different job title), which users and the help desk will notice.

## Cost and licensing

Microsoft's [getting-started page](https://learn.microsoft.com/microsoft-365-apps/org-data-service/get-started) says licensing requirements vary by the app that consumes the data:

- Microsoft 365 Profile: at least one Exchange Online licence in the tenant.
- Insights: a Microsoft Viva Insights licence, or a Microsoft 365 licence that includes Insights.
- Viva Glint: a Microsoft Viva Glint licence, or a Microsoft 365 licence that includes Viva Glint.
- People Skills: Microsoft 365 Copilot or Viva.

The page lists no licence for the service itself. No meter is documented for it. Indirect costs are admin and HR data-owner time. Microsoft says [Viva Glint is not available for GCC High entities](https://learn.microsoft.com/viva/glint/setup/viva-glint-tenant-provision). Viva Insights publishes [GCC High feature availability](https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments), including support for its Organizational data page; the destination-app support specific to this Organizational Data Service release remains to be confirmed.

## Scope

- **Cloud:** GCC High, as the roadmap record lists it. Platform: Mac, as the record lists it.
- **Roles:** a Global Administrator assigns the Organizational Data Source Administrator role and completes provisioning; either role can upload data and start exports. Assigning a role in the Microsoft Entra admin center needs at least Privileged Role Administrator.
- **Residency:** data is stored in the geographic location of the tenant's default mailbox location.
- **Retention:** data is kept while the user is active and licensed and no deletion request has been made; a removed tenant's data is purged within 30 days.

## Governance guidance

### Before rollout
- Agree with HR and compliance which attributes may be imported, checking the reserved attributes that carry a fixed Public (internal) policy.
- Assign the Organizational Data Source Administrator role to named data owners only, in the Microsoft Entra admin center.
- Decide whether Microsoft Entra ID or Organizational Data Service should supply profile values, and record the decision.
- Confirm with Microsoft which consuming apps (Profile, Insights, People Skills) are available in your GCC High tenant.

### At rollout
- Complete provisioning as a Global Administrator, then start with a CSV import for a pilot population.
- Set the Staging, Selected internal and Manager level access policies before applying any of them to custom attributes; access policies for custom attributes apply only to custom attributes shared with Workforce Insights.

### After rollout
- Search the audit log in the Microsoft Purview portal for record types OrganizationalDataInM365 and WorkplaceAnalytics.
- Upload refreshed data regularly; Microsoft recommends regular uploads, for example weekly, to keep profile data current.
- Review who holds the Organizational Data Source Administrator role each quarter.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can import, change, delete and export organisational data (Organizational Data Source Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Assigning needs at least Privileged Role Administrator. The request body sets roleDefinitionId and principalId.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can see which organisational data attributes, for which population (access policies)</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator or Organizational Data Source Administrator. Reserved attribute policies are fixed. Custom-attribute policies apply only to custom attributes shared with Workforce Insights, and default to Staging.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › Microsoft 365 Organizational Data Service › Settings › Organization-wide access policy › Edit access policies <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft Entra ID or Organizational Data Service supplies profile values (data precedence)</strong><br><small>Tenant</small><br><small class="controls__note">Admin centre: Global Administrator; use the arrows in the table to re-order the list of connectors. Graph: body sets prioritizedSourceUrls; People Administrator is the least privileged role for delegated access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › Microsoft 365 Organizational Data Service › Settings › Data prioritization › Edit data prioritization <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}</code> <a href="https://learn.microsoft.com/graph/api/profilepropertysetting-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of organisational data events</strong><br><small>Tenant</small><br><small class="controls__note">Record types OrganizationalDataInM365 and WorkplaceAnalytics. The Graph reference marks this API unavailable in US Government L4 and L5 (DOD). Body sets recordTypeFilters.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Which apps receive the data is chosen when an administrator creates an import; Microsoft's [applications page](https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/applications) describes this, and Microsoft 365 global attributes go automatically to Microsoft 365 Profile and the apps built on it, including Copilot and agents. Access policies cover Microsoft 365 Copilot, People Skills services and Microsoft 365 apps; Insights and Viva Glint do not use them and grant access to named users instead. Changing data precedence needs a Global Administrator in the admin centre; for delegated Graph access using a work or school account, People Administrator is the least privileged supported role. The Graph reference lists the audit query API as unavailable in the US Government L4 and L5 (DOD) deployments.

## Open questions

- When will Microsoft 365 Organizational Data Service reach GCC High tenants, given the September CY2026 target has passed? Watch the roadmap item and Message center.
- Which consuming apps (Microsoft 365 Profile, Insights, People Skills, Copilot) will receive the data in GCC High?
- Are all five connector options, including the API-based connector in preview, offered in GCC High?
- Will access policies for organisational data get an API, for tenants that manage settings by script?

<!-- rationale
risk: Medium. Nothing flows until an administrator uploads data, but once it does, reserved attributes such as job title, manager and hire date carry a fixed Public (internal) access policy visible to all users in the tenant.
cost: Low. Microsoft ties licensing to the apps that consume the data (for Microsoft 365 Profile, at least one Exchange Online licence in the tenant) and lists no licence for the service itself; the known cost is admin and HR data-owner time.
impact: Low. Global Administrators and Organizational Data Source Administrators notice it first; users only see imported values after an import is set up and distributed to apps.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls / admin-path: Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Organization-wide access policy > Edit access policies reaches access-policy configuration. | Found: Under the Organization-wide access policy section, select Edit access policies. ... To edit one of the configurable access policies, select the access policy from the list, then select Edit access policy. | Fix: The opening route is supported by the already-cited get-started page. Extend controls[1].ui.path and the matching table cell to 'Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Organization-wide access policy > Edit access policies > Configure policies > policy > Edit access policy', using https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies
-->
