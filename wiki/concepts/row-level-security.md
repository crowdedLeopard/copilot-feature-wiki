---
kind: "concept"
title: "Row-level security in Dataverse: which records can each user or agent reach?"
slug: "row-level-security"
summary: "Row-level security grants access to individual records by their column values rather than by who owns them. In Dataverse it is filter-based security (preview): administrators decide which filters exist and which security roles grant them."
created: "2026-11-30"
updated: "2026-11-30"
version: 2
tags: ["row-level-security","dataverse","filter-based-security","security-roles","power-platform","authorisation","least-privilege","power-bi"]
covers: ["filter-based-security"]
sources:
  - title: "Filter-based security in Microsoft Dataverse (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/filter-based-security"
    kind: "learn"
  - title: "Filtered record ownership (preview)"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership"
    kind: "learn"
  - title: "Filtered record ownership by using code (preview)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership"
    kind: "learn"
  - title: "Create or edit a security role to manage access"
    url: "https://learn.microsoft.com/power-platform/admin/create-edit-security-role"
    kind: "learn"
  - title: "AddPrivilegesRole Action"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/addprivilegesrole"
    kind: "learn"
  - title: "RolePrivilege ComplexType"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/roleprivilege"
    kind: "learn"
  - title: "Row-level security (RLS) with Power BI"
    url: "https://learn.microsoft.com/fabric/security/service-admin-row-level-security"
    kind: "learn"
  - title: "Which security roles grant each filter privilege (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/filter-based-security#grant-filter-privileges-in-security-roles"
    kind: "learn"
related: ["security-roles","microsoft-power-platform-governance-and-administration-create-and-manage-filter-based-secu","microsoft-power-platform-governance-and-administration-secure-dataverse-record-with-column","m365-copilot-power-bi-integration-in-m365-copilot","agent-identity"]
controls:
  - governs: "Which rows a record filter selects (its FetchXML query)"
    scope: "environment"
    ui:
      surface: "Power Apps"
      path: "environment > Solutions > solution > + New > More > Other > Record Filter > FetchXML"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership"
    api:
      kind: "rest"
      call: "POST [Organization URI]/api/data/v9.2/recordfilters"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership"
    note: "Preview. The fetchxml property sets the filter. System Administrator role required."
  - governs: "Which table a record filter applies to (entity record filter)"
    scope: "environment"
    ui:
      surface: "Power Apps"
      path: "environment > Solutions > solution > + New > More > Other > EntityRecordFilter > Related Entity"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership"
    api:
      kind: "rest"
      call: "POST [Organization URI]/api/data/v9.2/entityrecordfilters"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership"
    note: "Preview. The objecttypecode property names the table; creating it generates the filter privileges."
  - governs: "Which security roles grant each filter privilege"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Users + permissions > Security roles > security role > table > filter privilege"
      docs: "https://learn.microsoft.com/power-platform/admin/filter-based-security#grant-filter-privileges-in-security-roles"
    api:
      kind: "rest"
      call: "POST [Organization URI]/api/data/v9.2/roles(<roleid>)/Microsoft.Dynamics.CRM.AddPrivilegesRole"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/addprivilegesrole"
    note: "The Privileges request-body collection uses RolePrivilege entries; RecordFilterId or RecordFilterUniqueName identifies the record filter."
  - governs: "Whether a new table uses filtered record ownership"
    scope: "environment"
    ui:
      surface: "Power Apps"
      path: "environment > Solutions > solution > New table > Table (advanced properties) > Record ownership > Filtered (preview)"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership"
    api:
      kind: "rest"
      call: "POST [Organization URI]/api/data/v9.2/EntityDefinitions"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership"
    note: "Set OwnershipType to Filtered in the request body. Cannot be changed after the table is created."
confidence: "medium"
dependents: 6
changes:
  - date: "2026-11-30"
    note: "New page explaining Dataverse filter-based (row-level) security, its preview status, its additive behaviour and where filters and filter privileges are set."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: the CRUD statement now applies to filtered ownership tables only; added the AddPrivilegesRole Web API for granting filter privileges; fixed the filter privilege docs link; removed an unsupported claim about solution customisers; extended two maker paths."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 72
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b91077cc42d7e3a09aefb803b6f9b0b5"
---

## What it is

Row-level security decides which individual records (rows) in a table a user can create, read, change or delete, based on the values in those records, such as City equals Redmond. In Microsoft Dataverse it is called **filter-based security** and is in preview: access is granted through record data that satisfies filter criteria, rather than through record ownership, teams and business units.

### How it works

| Part | What it does |
| --- | --- |
| Record filter | Stores a FetchXML query that defines which rows qualify |
| Entity record filter | Associates a record filter with a Dataverse table |
| Filter privilege | Created by Dataverse when a filter is associated with a table; grants Create, Read, Write, Delete, Append or Append To on the matching rows |
| Security role | Grants filter privileges to users and teams |

Dataverse combines every filter a user receives from their security roles and team memberships; a record that matches any of them receives the corresponding access. The roles themselves are explained on [Dataverse security roles](/concepts/security-roles/).

### Two ways to use it

- **Filtered record ownership tables.** A table ownership type chosen at creation (**Filtered (preview)**). Rows have no owner, cannot be assigned or shared, and filter privileges are the only thing that decides access. Dataverse creates a global **All records** filter privilege and grants it to the System Administrator role.
- **Existing user or team owned and organisation owned tables.** Filters add row-level access on top of the ownership model. They don't replace or reduce access granted through ownership, sharing or role privileges.

### The other sense: Power BI

Power BI has its own row-level security, defined as DAX filters within roles on a semantic model. It restricts data only for users with **Viewer** permissions and does not apply to workspace Admin, Member or Contributor roles. It is configured in Power BI, not Dataverse; see [Microsoft 365 Copilot: answers from Power BI reports and semantic models](/features/m365-copilot-power-bi-integration-in-m365-copilot/).

## Why it matters

Filter-based security lets an organisation grant access by business attributes (territory, department, data classification) instead of by who created or owns a record. Microsoft positions filtered ownership for attribute-based access control, regulatory boundaries and sensitivity-based authorisation. On filtered record ownership tables, create, read, update and delete calls are secured according to the filters in the calling user's security roles. For which identity an agent uses, see [Agent identity](/concepts/agent-identity/).

On user, team and organisation owned tables, filters only widen access. A filter that looks restrictive does nothing to narrow a role that already grants broader access to the same table, so a filter-based design works only when the other role privileges are reviewed alongside it.

## Cost and licensing

Not yet documented. Microsoft has not published whether filter-based security needs a licence, add-on or meter beyond the Dataverse access users already have, or whether that will change when the preview ends. Record filters and entity record filters are stored as rows in Dataverse tables (recordfilter and entityrecordfilter) in the environment.

## Risks and limits

- **Preview.** Microsoft says preview features aren't meant for production use and may have restricted functionality.
- **Filters add, they do not subtract**, on user, team and organisation owned tables. An existing role with broader access to the same table still applies, so users may see more than the filter suggests.
- **Ownership type is permanent.** A table's record ownership type cannot be changed after it is created, so an organisation owned table cannot be converted to filtered ownership later.
- **No owner, no sharing.** Rows in a filtered ownership table cannot be assigned or shared, so exceptions must be handled with another filter and role.
- **Rows only.** Row-level security can't restrict access to tables, columns or views.
- **Query cost.** Every query applies filter permissions; Microsoft says efficient data model and filter design should mitigate performance problems.
- **Not for virtual tables.** Filter permissions can't currently be used on external virtual tables.
- **Dataverse Search and linked tables.** For filters that use a link-entity relationship, Dataverse Search returns results from the primary table only.
- **Deleting a filter changes access.** Deleting a record filter also deletes its entity record filters, which removes the access every role granted through it.
- **Administrators see everything.** The System Administrator role holds the **All records** filter, so testing as an administrator hides row restrictions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which rows a record filter selects (its FetchXML query)</strong><br><small>Environment</small><br><small class="controls__note">Preview. The fetchxml property sets the filter. System Administrator role required.</small></td><td data-label="Admin UI"><strong>Power Apps</strong><br>environment › Solutions › solution › + New › More › Other › Record Filter › FetchXML <a href="https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [Organization URI]/api/data/v9.2/recordfilters</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which table a record filter applies to (entity record filter)</strong><br><small>Environment</small><br><small class="controls__note">Preview. The objecttypecode property names the table; creating it generates the filter privileges.</small></td><td data-label="Admin UI"><strong>Power Apps</strong><br>environment › Solutions › solution › + New › More › Other › EntityRecordFilter › Related Entity <a href="https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [Organization URI]/api/data/v9.2/entityrecordfilters</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which security roles grant each filter privilege</strong><br><small>Environment</small><br><small class="controls__note">The Privileges request-body collection uses RolePrivilege entries; RecordFilterId or RecordFilterUniqueName identifies the record filter.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Security roles › security role › table › filter privilege <a href="https://learn.microsoft.com/power-platform/admin/filter-based-security#grant-filter-privileges-in-security-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [Organization URI]/api/data/v9.2/roles(&lt;roleid&gt;)/Microsoft.Dynamics.CRM.AddPrivilegesRole</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/addprivilegesrole" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a new table uses filtered record ownership</strong><br><small>Environment</small><br><small class="controls__note">Set OwnershipType to Filtered in the request body. Cannot be changed after the table is created.</small></td><td data-label="Admin UI"><strong>Power Apps</strong><br>environment › Solutions › solution › New table › Table (advanced properties) › Record ownership › Filtered (preview) <a href="https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [Organization URI]/api/data/v9.2/EntityDefinitions</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/filtered-record-ownership" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

A user with the System Administrator security role must configure the feature and the security roles. The System Administrator role itself can't be edited; copy it to make changes. Record filters and entity record filters are created in an unmanaged solution, and a change to a filter applies to every role that grants it. Assigning the roles to users and teams is covered on [Dataverse security roles](/concepts/security-roles/).

## What to check

- List the entity record filters on each sensitive table and read the FetchXML of each record filter.
- Review which security roles grant each filter privilege, and which other privileges those roles grant on the same table.
- Identify tables created with filtered record ownership, since that choice cannot be reversed.
- Test access with a non-administrator account that holds only the intended roles.
- Review every role that grants a filter before changing or deleting it.

## Open questions

- When does filter-based security leave preview, and will it need a licence or add-on then?
- Are changes to record filters, entity record filters and filter privileges recorded in Dataverse auditing or Microsoft Purview Audit?
- Is there a limit on the number of record filters per table or per role?

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The table association is configured in Power Apps at environment > Solutions > solution > + New > More > Other > EntityRecordFilter > Related Entity. | Found: Select EntityRecordFilter. Enter a Name, such as City of Redmond. Select the Record Filter, such as City of Redmond. Enter the Related Entity, the logical name of the table, such as account. | Fix: Include the Record Filter picker in controls[1].ui.path and the rendered table: environment > Solutions > solution > + New > More > Other > EntityRecordFilter > Record Filter > Related Entity. The printed path reaches the correct form but omits this field selection. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/filtered-view-record-ownership
- [supported, minor] controls[2].api / command: POST [Organization URI]/api/data/v9.2/roles(<roleid>)/Microsoft.Dynamics.CRM.AddPrivilegesRole adds privileges to the specified role. | Found: POST [Organization Uri]/api/data/v9.2/roles(44ee44ee-ff55-aa66-bb77-88cc88cc88cc)/Microsoft.Dynamics.CRM.AddPrivilegesRole HTTP/1.1 | Fix: Add https://learn.microsoft.com/power-apps/developer/data-platform/webapi/web-api-functions-actions-sample#section-8-bound-action-addprivilegesrole to sources. It explicitly shows the versioned POST request. Retain the existing AddPrivilegesRole reference link, which documents the role-bound action. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/web-api-functions-actions-sample#section-8-bound-action-addprivilegesrole
-->
