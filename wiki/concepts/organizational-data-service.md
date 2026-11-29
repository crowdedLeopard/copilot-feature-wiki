---
kind: "concept"
title: "Microsoft 365 Organizational Data Service: which HR data reaches Microsoft 365, and who can see it?"
slug: "organizational-data-service"
summary: "The service in the Microsoft 365 admin center that imports employee data from HR and business systems and distributes it to Microsoft 365 Profile, Copilot and Viva apps. Administrators use it to decide which apps get which attributes, who can see them, and whether HR or Entra ID values win."
created: "2026-11-29"
updated: "2026-11-29"
version: 2
tags: ["organizational-data-service","hris-import","user-profiles","privacy","m365-admin-center","m365-copilot","viva-glint","viva-insights","entra-id"]
covers: ["hris-import"]
sources:
  - title: "Introduction to Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/organizational-data"
    kind: "learn"
  - title: "How to get started with Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/get-started"
    kind: "learn"
  - title: "How Microsoft 365 Organizational Data Service works"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/how-org-data-service-works"
    kind: "learn"
  - title: "Set access policies for data in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies"
    kind: "learn"
  - title: "Import and manage your organizational data with a .csv file"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata"
    kind: "learn"
  - title: "Manage data precedence for organizational data"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    kind: "learn"
  - title: "Manage profile source precedence in Microsoft 365"
    url: "https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting"
    kind: "learn"
  - title: "Update profilePropertySetting"
    url: "https://learn.microsoft.com/graph/api/profilepropertysetting-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Assign Microsoft Entra roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Create unifiedRoleAssignment"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    kind: "learn"
  - title: "Consuming data from Microsoft 365 Organizational Data Service in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/modis-data-consumption"
    kind: "learn"
  - title: "Applications powered by Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/applications"
    kind: "learn"
related: ["m365-admin-center-organizational-data-granular-access-policy-controls-for-custom-attribute","microsoft-viva-import-hris-data-in-viva-glint-from-microsoft-admin-center","m365-copilot-workforce-insights-agent","m365-admin-center-data-quality-report-for-profile-data","viva-feature-access-management"]
controls:
  - governs: "Who can upload, update, delete and export organisational data (Organizational Data Source Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    note: "Privileged Role Administrator is the least privileged role for both. Global Administrators can also upload data."
  - governs: "Which users see each custom attribute, for which population, and whether delegates inherit access (access policies)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Setup > Migration and Imports > Microsoft 365 Organizational Data Service > Settings > Organization-wide access policy > Edit access policies"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies"
    api: null
    note: "Applies in Microsoft 365, Copilot and Workforce Insights, not Insights or Viva Glint. Custom attributes default to Staging, released to no additional users by default; employees retain access to data describing themselves in Microsoft 365."
  - governs: "Whether Entra ID or Organizational Data Service values win in the Microsoft 365 User Profile (data precedence)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}"
      docs: "https://learn.microsoft.com/graph/api/profilepropertysetting-update?view=graph-rest-1.0"
    note: "Admin centre: Global Administrator. Graph: PeopleSettings.ReadWrite.All, People Administrator least privileged; the request body sets prioritizedSourceUrls."
  - governs: "Which apps receive app-specific and custom attributes from an import"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Data connections > New import > Select connection type > Start CSV import > Update current data > apps and services"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata"
    api: null
    note: "A later step sets attribute access. Public reserved attributes are shared with all apps. Selections can be changed later in Settings."
  - governs: "Whether imported data is held for review before it is shared with apps (data staging)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Data connections > New import > Start CSV import > Update current data > apps and services > Import locally > Set up CSV import settings > Turn on data staging"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata"
    api: null
    note: "Data sharing must be approved within 48 hours, after which the ingestion is no longer available. Import locally is chosen on the Setup CSV import details page; upload the file before continuing to the staging setting."
confidence: "medium"
dependents: 7
changes:
  - date: "2026-11-29"
    note: "New concept page: how the service imports HR data, who sees each attribute, data precedence against Entra ID, licensing by consuming app and five controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 95 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: Staging releases custom attributes to no additional users, while employees still see data about themselves; fuller wizard paths for app selection and data staging; removed an unsupported 'at once' and an audit-events question Microsoft already answers."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-11-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 107
  confirmed: 107
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ac43bca484398f6c9a6cfc4b277ebefa"
---

## What it is

Microsoft 365 Organizational Data Service is where an organisation brings employee data from HR and other business systems into Microsoft 365, through one ingestion point in the Microsoft 365 admin center. Microsoft describes three jobs: ingesting the data, improving its quality before it is served, and distributing it to Microsoft 365, Copilot and Viva apps with controls over who and which apps can see it.

### How data gets in

Each import route is called a connector:

| Connector | How it works |
| --- | --- |
| CSV import | An administrator uploads a .csv file, locally or from SharePoint, up to 2 GB |
| Workday, SAP SuccessFactors | Microsoft pulls from the HR system's APIs with credentials you provide, on a periodic refresh |
| Azure Blob Storage | Microsoft pulls a .csv file from a Blob container on each new file drop |
| API-based connector (public preview) | You send a .csv file to a Microsoft API |

Each import maps file columns to reserved attributes, whose names carry the `Microsoft_` prefix (for example `Microsoft_PersonEmail`). Columns not mapped to a reserved attribute become custom attributes, which cannot be renamed. Microsoft allows up to 24 hours for processing, and up to 72 hours for the first upload.

### Who sees what

- **Public data** (department, job title, cost centre and similar) is automatically available to the Microsoft 365 User Profile, Microsoft Copilot and Viva apps, and through them to People Card, Org Explorer, Outlook, Teams and other apps. Public means visible to users inside the tenant, not outside it. Availability of specific attributes and experiences depends on the receiving app; not all apps use every imported attribute.
- **App-specific and custom attributes** reach only the apps an administrator selects for the import, such as Insights or Viva Glint.
- **Access policies** decide which users can see each attribute, and for which population, in Microsoft 365 Copilot and agents including Workforce Insights, People Skills services and Microsoft 365 apps. Reserved attributes carry fixed policies; custom attributes start on **Staging**.

### Where it meets Microsoft Entra ID

The Microsoft 365 User Profile can receive the same property from Entra ID and from this service. By default Entra ID takes precedence, and the service's value is used only where Entra ID has none. Data precedence (profile source precedence) can reverse that order.

## Why it matters

This service decides what colleagues, Copilot and agents can learn about any employee from HR data. Some reserved attributes carry a fixed Public (internal) policy, visible to every user in the tenant: `Microsoft_HireDate` is one. Mapping a column to such a reserved attribute is therefore a decision to show it tenant-wide, and the policy on a reserved attribute cannot be edited. Custom attributes are the opposite: they stay on Staging, released to no additional users by default, until an administrator configures a policy; employees retain access to data describing themselves in Microsoft 365.

Data precedence decides which job title or department people and Copilot see when HR and Entra ID disagree. Left at Entra ID, HR corrections appear in the User Profile only where Entra ID holds no value; moved to this service, profile values change for users across Microsoft 365 apps. Both are tenant-wide choices, and HR, identity and privacy owners should agree them before the first import.

## Cost and licensing

Microsoft's get-started page sets licensing by the app that consumes the data, not by the service:

- **Microsoft 365 Profile**: at least one Exchange Online licence in the tenant.
- **Insights**: a Microsoft Viva Insights licence, or a Microsoft 365 licence that includes Insights.
- **Viva Glint**: a Microsoft Viva Glint licence, or a Microsoft 365 licence that includes Viva Glint.
- **People Skills**: Microsoft 365 Copilot or Viva.

The page lists no separate licence, price or meter for the service itself. For agents that consume the data, such as Workforce Insights, see the [Workforce Insights briefing](/features/m365-copilot-workforce-insights-agent/).

## Risks and limits

- **A blank cell does not delete.** New uploads merge with earlier data, and an included attribute left blank keeps its previous value. Deleting needs the documented conventions (for example `-1` for integers); otherwise stale HR data stays in profiles.
- **Full Viva Glint import marks people inactive.** With **Update the entire Viva Glint dataset** selected, anyone missing from the file is marked Inactive in Viva Glint, including active users supplied by other connectors.
- **Staging expires.** With data staging on, data sharing must be approved within 48 hours or the ingestion is no longer available.
- **Access policies do not govern Insights or Viva Glint.** Those apps grant access to specific users themselves, so a restrictive policy here does not limit what their analysts see.
- **Custom-attribute policies cover only attributes shared with Workforce Insights.** For other destinations, the per-app attribute selection is the control.
- **Users always see data about themselves**, such as performance ratings, whatever the policy says.
- **Reserved attribute policies are fixed.** `Microsoft_HourlyRate` is Manager level; `Microsoft_HireDate` is Public (internal). Neither can be edited.
- **Sensitive data.** Microsoft advises against uploading sensitive personal data and recommends refreshing regularly (for example, weekly) so profiles do not go stale.
- **Legacy connectors.** New connectors cannot be ordered below a **Legacy** connector in data prioritization.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can upload, update, delete and export organisational data (Organizational Data Source Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Privileged Role Administrator is the least privileged role for both. Global Administrators can also upload data.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users see each custom attribute, for which population, and whether delegates inherit access (access policies)</strong><br><small>Tenant</small><br><small class="controls__note">Applies in Microsoft 365, Copilot and Workforce Insights, not Insights or Viva Glint. Custom attributes default to Staging, released to no additional users by default; employees retain access to data describing themselves in Microsoft 365.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Setup › Migration and Imports › Microsoft 365 Organizational Data Service › Settings › Organization-wide access policy › Edit access policies <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Entra ID or Organizational Data Service values win in the Microsoft 365 User Profile (data precedence)</strong><br><small>Tenant</small><br><small class="controls__note">Admin centre: Global Administrator. Graph: PeopleSettings.ReadWrite.All, People Administrator least privileged; the request body sets prioritizedSourceUrls.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › Microsoft 365 Organizational Data Service › Settings › Data prioritization › Edit data prioritization <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}</code> <a href="https://learn.microsoft.com/graph/api/profilepropertysetting-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps receive app-specific and custom attributes from an import</strong><br><small>Tenant</small><br><small class="controls__note">A later step sets attribute access. Public reserved attributes are shared with all apps. Selections can be changed later in Settings.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › Microsoft 365 Organizational Data Service › Data connections › New import › Select connection type › Start CSV import › Update current data › apps and services <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether imported data is held for review before it is shared with apps (data staging)</strong><br><small>Tenant</small><br><small class="controls__note">Data sharing must be approved within 48 hours, after which the ingestion is no longer available. Import locally is chosen on the Setup CSV import details page; upload the file before continuing to the staging setting.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › Microsoft 365 Organizational Data Service › Data connections › New import › Start CSV import › Update current data › apps and services › Import locally › Set up CSV import settings › Turn on data staging <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Roles.** Only Global Administrators and Organizational Data Source Administrators can upload data. The Entra role can upload, update, delete and export organisational data and manage which applications can access it. Existing app-specific admin roles are not converted to it automatically. Both roles create and manage access policies. Data prioritization in the admin centre applies to the Global Administrator; the Graph call needs `PeopleSettings.ReadWrite.All`, with People Administrator the least privileged role.

**How they interact.** App selection decides which apps receive app-specific and custom attributes; access policies then decide which users see them in Microsoft 365, Copilot and Workforce Insights. Access policy changes apply to data from every connector. Viva Glint also needs **Organizational Data Imports** turned on under **General Settings > Technical Configuration** in Viva Glint.

**Two ways in.** Microsoft documents the service under **Settings > Viva > Data management** and, on the access-policies page, under **Settings > Setup > Migration and Imports**.

**Monitoring.** Validation and import status appear on the **Data connections** page. Viva Glint audits each organisational data import.

## What to check

- List who holds Organizational Data Source Administrator and Global Administrator, since either can upload, change and export HR data.
- Open **Edit data prioritization** and confirm whether Entra ID or this service supplies User Profile values.
- Open **Edit access policies** and check which custom attributes are still on Staging, who Selected internal and Manager level release data to, and whether **Allow users to delegate access** is on.
- Review each connection's selected apps and attribute access before adding columns to an import.
- Turn on data staging for a first or changed import so validation can be reviewed before data is shared.

## Open questions

- Will Microsoft publish a Graph or PowerShell API for access policies and per-app attribute selection? Microsoft Learn documents none at the time of writing (November 2026).
- How does the connector order under **Data prioritization** map to the Graph `prioritizedSourceUrls` order when Copilot connectors for people data are also configured?

<!-- verifier-findings (2026-11-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: A blank cell does not delete / behaviour: A blank or empty value in an included attribute preserves its previously uploaded value. | Found: If you include an attribute but leave the value blank or empty, the previously uploaded value will be used and the existing value won't be updated. | Fix: Add after this bullet: 'Microsoft's GDPR/CCPA guidance says an empty included value deletes the current value, unlike the current CSV import guide; validate deletion behaviour before relying on blank cells.' Cite https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365#organizational-data-in-microsoft-365, whose excerpt states: 'If you include an attribute in the file but leave the value empty for a user, the current value of that attribute for the user is deleted.' | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata
- [supported, minor] controls[0].api / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a directory role. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments "roleDefinitionId": "c2cf284d-6c41-4e6b-afac-4b80928c9034", "principalId": "f8ca5a85-489a-49a0-b555-0a6d81e56f0d", "directoryScopeId": "/" | Fix: Append to controls[0].note: 'The request body selects the role through roleDefinitionId, the assignee through principalId and tenant-wide scope through directoryScopeId set to /.' Keep the call unchanged. | Source: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0
- [supported, minor] controls[1].ui / admin-path: Access policies are reached through Settings > Setup > Migration and Imports > Microsoft 365 Organizational Data Service > Settings > Organization-wide access policy > Edit access policies. | Found: Under the tools to migrate or import data table, select Microsoft 365 Organizational Data Service. On the Microsoft 365 Organizational Data Service page, select Settings. Under the Organization-wide access policy section, select Edit access policies. | Fix: Use 'Settings > Setup > Migration and Imports > tools to migrate or import data > Microsoft 365 Organizational Data Service > Settings > Organization-wide access policy > Edit access policies > policy > Edit access policy'. The existing route reaches the correct page but omits the table heading and the remaining route into a configurable policy. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/distribute/set-access-policies
- [supported, minor] controls[2].ui / admin-path: Data prioritization is reached through Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization. | Found: On the left, select Settings. Under Data prioritization, select Edit data prioritization. Use the arrows in the table to re-order the list of connectors based on how you'd like to prioritize the data. | Fix: Append '> arrows in the table' to controls[2].ui.path. The current route reaches the correct page; get-started supports its Settings > Viva > Data management entry point, so the pre-check's missing words are not contradictions. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
- [supported, minor] controls[4].ui / admin-path: Turn on data staging is reached through the CSV import wizard after choosing apps, Import locally and Set up CSV import settings. | Found: On the Setup CSV import details page, choose between "Import from SharePoint" and "Import locally." On the Set up CSV import settings page ... select Turn on data staging. | Fix: Use 'Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Data connections > New import > Select connection type > Start CSV import > Update current data > apps and services > Setup CSV import details > Import locally > Set up CSV import settings > Turn on data staging'. The omitted wizard-page names do not omit a branching choice. Add to the note: 'For a first import, select Get started instead of New import.' | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-orgdata
- [supported, minor] What to check: List who holds roles / role: Global Administrators can also export organizational data. | Found: Only users assigned the Global Administrator or Organizational Data Source Administrator role can initiate export actions. | Fix: Add https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/orgdata-data-usage to sources, titled 'Understand how organizational data is used and retained in Microsoft 365'. Its export section supports Global Administrator export access; the already-cited CSV import guide supports Global Administrator update access. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/orgdata-data-usage#export-data-from-microsoft-365-organizational-data-service
-->
