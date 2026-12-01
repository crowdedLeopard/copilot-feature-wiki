---
kind: "concept"
title: "Table permissions: which Dataverse records can a Power Pages visitor see or change?"
slug: "table-permissions"
summary: "Table permissions are the Power Pages rules that grant web roles access to records in Dataverse tables. Administrators use them to decide which tables, which records and which operations a site's signed-in and anonymous visitors get."
created: "2026-12-01"
updated: "2026-12-01"
version: 4
tags: ["table-permissions","power-pages","dataverse","web-roles","web-api","least-privilege"]
covers: ["web-roles"]
sources:
  - title: "Configuring table permissions"
    url: "https://learn.microsoft.com/power-pages/security/table-permissions"
    kind: "learn"
  - title: "Assign table permissions"
    url: "https://learn.microsoft.com/power-pages/security/assign-table-permissions"
    kind: "learn"
  - title: "Create and assign web roles"
    url: "https://learn.microsoft.com/power-pages/security/create-web-roles"
    kind: "learn"
  - title: "Enable enhanced authorization (preview)"
    url: "https://learn.microsoft.com/power-pages/security/unify-pages-security-with-dataverse"
    kind: "learn"
  - title: "Apply security best practices to your Power Pages site"
    url: "https://learn.microsoft.com/power-pages/security/security-best-practices"
    kind: "learn"
  - title: "Portals Web API overview"
    url: "https://learn.microsoft.com/power-pages/configure/web-api-overview"
    kind: "learn"
  - title: "How to: Use portal Web API"
    url: "https://learn.microsoft.com/power-pages/configure/webapi-how-to"
    kind: "learn"
  - title: "Configure site settings for websites"
    url: "https://learn.microsoft.com/power-pages/configure/configure-site-settings"
    kind: "learn"
  - title: "Power Platform licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq"
    kind: "learn"
  - title: "Roles required for website administration"
    url: "https://learn.microsoft.com/power-pages/admin/admin-roles"
    kind: "learn"
  - title: "Table Permission (mspp_entitypermission) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_entitypermission"
    kind: "learn"
  - title: "Web Role (mspp_webrole) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_webrole"
    kind: "learn"
  - title: "Site Setting (mspp_sitesetting) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_sitesetting"
    kind: "learn"
  - title: "Site (powerpagesite) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/powerpagesite"
    kind: "learn"
  - title: "Compose HTTP requests and handle errors"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors"
    kind: "learn"
  - title: "Troubleshoot common Portal Management app issues"
    url: "https://learn.microsoft.com/troubleshoot/power-platform/power-pages/troubleshoot-portal-management-app"
    kind: "learn"
related: ["power-pages-professional-developer-experiences-control-power-pages-components-using-client","power-pages-power-pages-copilot-use-power-pages-mcp-server-capabilities","power-pages-design-studio-configure-authentication-with-security-agent","security-roles","row-level-security"]
controls:
  - governs: "Which table, access type and privileges a table permission grants"
    scope: "site"
    ui:
      surface: "Power Pages design studio"
      path: "Security > Protect > Table permissions > table permission"
      docs: "https://learn.microsoft.com/power-pages/security/table-permissions"
    api:
      kind: "rest"
      call: "PATCH /api/data/v9.2/mspp_entitypermissions(<mspp_entitypermissionid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_entitypermission"
    note: "Body sets mspp_entitylogicalname, mspp_scope, mspp_read, mspp_write, mspp_create, mspp_delete, mspp_append and mspp_appendto. Enhanced data model sites; create with POST /mspp_entitypermissions."
  - governs: "Whether a table permission is in effect (deactivate or activate)"
    scope: "site"
    ui:
      surface: "Power Pages design studio"
      path: "Security > Protect > Table permissions > table permission > More commands > Deactivate"
      docs: "https://learn.microsoft.com/power-pages/security/table-permissions"
    api:
      kind: "rest"
      call: "PATCH /api/data/v9.2/mspp_entitypermissions(<mspp_entitypermissionid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_entitypermission"
    note: "Body sets statecode (0 Active, 1 Inactive) with statuscode. Deactivating a parent makes its child permissions ineffective."
  - governs: "Which web role unauthenticated visitors receive by default"
    scope: "site"
    ui:
      surface: "Portal Management (standard) / Power Pages Management (enhanced data model)"
      path: "Security > Web Roles > New > Anonymous Users Role"
      docs: "https://learn.microsoft.com/power-pages/security/create-web-roles"
    api:
      kind: "rest"
      call: "PATCH /api/data/v9.2/mspp_webroles(<mspp_webroleid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_webrole"
    note: "Body sets mspp_anonymoususersrole; mspp_authenticatedusersrole sets the signed-in default. Open the app from design studio: More items (…) > Portal Management."
  - governs: "Whether the portals Web API exposes a table, and which columns"
    scope: "site"
    ui:
      surface: "Portal Management (standard) / Power Pages Management (enhanced data model)"
      path: "Website > Site settings > New"
      docs: "https://learn.microsoft.com/power-pages/configure/configure-site-settings"
    api:
      kind: "rest"
      call: "POST /api/data/v9.2/mspp_sitesettings"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_sitesetting"
    note: "Name Webapi/<table-name>/enabled and Webapi/<table-name>/fields; body sets mspp_name and mspp_value. Table permissions still apply to every request."
  - governs: "Whether Dataverse, rather than Power Pages, evaluates a site's permissions (enhanced authorization)"
    scope: "site"
    ui:
      surface: "Power Pages"
      path: "environment > site > ... > Admin center > Edit > Enable Enhanced Authorization"
      docs: "https://learn.microsoft.com/power-pages/security/unify-pages-security-with-dataverse"
    api:
      kind: "rest"
      call: "PATCH /api/data/v9.2/powerpagesites(<powerpagesiteid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/powerpagesite"
    note: "Preview; needs Power Pages Core 1.1.2605.258 and Dataverse Base Portal 9.3.2605.265 or later. Writable enhancedauthorization: 0 Disabled, 1 Migration in progress, 2 Migration Failed, 3 Enabled; migration start not described."
confidence: "high"
dependents: 7
changes:
  - date: "2026-12-01"
    note: "New concept page explaining Power Pages table permissions and web roles, their access types, enforcement models, licensing and controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: under enhanced authorization plug-ins run as the calling user unless configured otherwise, and Dataverse column security profiles replace Web API column permissions; app names by data model; checklist limited to controls in the table."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 95 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: the first control row now says the table permission call sets the table, access type and privileges; web roles are linked through a separate association."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 102 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: enhanced authorization now lists the documented Dataverse API (PATCH on the Site table's enhancedauthorization field) instead of none; the open question asks how automation starts and monitors migration."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 97 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 97
  confirmed: 96
  unconfirmed: 0
  contradicted: 1
  attempts: 4
  hash: "161cf44773e3a6e208c1e7c87741a1db"
---

## What it is

Table permissions are the rules in a Power Pages site that decide which Microsoft Dataverse records its visitors can read or change. Microsoft states that access to Dataverse records is automatically restricted in Power Pages when using forms, lists, Liquid, the Portals Web API and other components, so a visitor reaches a table's data only once a table permission grants it.

### How a permission is built

Each permission names one table, an access type, the privileges it grants (Read, Write, Create, Delete, Append, Append To) and the web roles it applies to. In the Dataverse reference each privilege defaults to No.

| Access type | Records covered |
|---|---|
| Global | All records in the table |
| Contact | Records associated to the signed-in user |
| Account | Records associated to the signed-in user's account |
| Self | Only the user's own contact record |
| Parent | Records reached from a parent permission; set in the Portal Management app only |
| Custom (preview) | Records that match a FetchXML filter |

A child permission extends a parent permission along a relationship to another table and inherits the parent's roles. A permission with no web role has no effect.

### Web roles

A web role is a collection of permissions to a site's content, held by site users (contact records). A user can hold several web roles. A site can have one **Authenticated Users Role**, the default for signed-in users, and one **Anonymous Users Role** for visitors who do not sign in; the anonymous role respects only table permissions. Both options default to No on a new role.

### Where it is enforced

In the standard model, Power Pages evaluates permissions after retrieving data from Dataverse through an application user with elevated privilege. Enhanced authorization (preview) moves evaluation into Dataverse: each contact maps to a system user and each web role to a Dataverse security role (see [Dataverse security roles](/concepts/security-roles/)).

## Why it matters

Table permissions are the data boundary of a Power Pages site. The portals Web API follows the table permissions given to users through their web roles, so whatever a role's permissions allow can be read or written by script as well as through forms and lists. Briefings on features that work over site data, such as the [client API](/features/power-pages-professional-developer-experiences-control-power-pages-components-using-client/) and the [MCP server](/features/power-pages-power-pages-copilot-use-power-pages-mcp-server-capabilities/), link here for that reason.

The risk is over-granting rather than under-granting. Microsoft's best-practice guidance says Global access grants the associated web roles access to all records in the table, that the risk is amplified when the table is exposed through the Web API, and that anonymous table permissions should be treated as public data access. A Global permission on the Authenticated Users or Anonymous Users role reaches every signed-in user or every visitor at once.

## Cost and licensing

The Power Platform licensing FAQ publishes no separate licence or meter for table permissions; they are configuration of a Power Pages site. Power Pages licensing is capacity based, as **Authenticated users per website/month** and **Anonymous users per website/month**, each bought as a subscription or charged through a pay-as-you-go meter. Rates are on the [Power Platform licensing FAQs](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq#power-pages).

Enhanced authorization creates a Dataverse system user for each contact. Microsoft states that these system users don't require additional licensing and that access continues to be governed by Power Pages licensing.

## Risks and limits

- **Anonymous Users role on a permission.** Microsoft states that when the Anonymous users web role is granted access to a table, any user who visits the site can access the data in the table.
- **Client-side filtering is not security.** Users can bypass or modify JavaScript filters; only server-side controls such as table permissions keep records from being returned.
- **Column permissions do not cover every path.** Web API column permissions do not protect data exposed through search, Liquid, FetchXML, forms or lists.
- **Enhanced authorization changes column security.** With it enabled, column permissions configured in Power Pages for the Web API are bypassed and Dataverse column security profiles apply instead, and plug-ins run as the calling user unless explicitly configured otherwise. A site switched over without profiles loses its Web API column restrictions.
- **Parent and child permissions.** A deactivated parent makes its active children ineffective, and deleting a parent deletes all its child permissions. Polymorphic lookups are not supported in parent-child permissions.
- **Custom access type.** It is in preview, available only on sites enabled for enhanced authorization, and evaluates only the filter element of the FetchXML.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which table, access type and privileges a table permission grants</strong><br><small>Site</small><br><small class="controls__note">Body sets mspp_entitylogicalname, mspp_scope, mspp_read, mspp_write, mspp_create, mspp_delete, mspp_append and mspp_appendto. Enhanced data model sites; create with POST /mspp_entitypermissions.</small></td><td data-label="Admin UI"><strong>Power Pages design studio</strong><br>Security › Protect › Table permissions › table permission <a href="https://learn.microsoft.com/power-pages/security/table-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /api/data/v9.2/mspp_entitypermissions(&lt;mspp_entitypermissionid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_entitypermission" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a table permission is in effect (deactivate or activate)</strong><br><small>Site</small><br><small class="controls__note">Body sets statecode (0 Active, 1 Inactive) with statuscode. Deactivating a parent makes its child permissions ineffective.</small></td><td data-label="Admin UI"><strong>Power Pages design studio</strong><br>Security › Protect › Table permissions › table permission › More commands › Deactivate <a href="https://learn.microsoft.com/power-pages/security/table-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /api/data/v9.2/mspp_entitypermissions(&lt;mspp_entitypermissionid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_entitypermission" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which web role unauthenticated visitors receive by default</strong><br><small>Site</small><br><small class="controls__note">Body sets mspp_anonymoususersrole; mspp_authenticatedusersrole sets the signed-in default. Open the app from design studio: More items (…) &gt; Portal Management.</small></td><td data-label="Admin UI"><strong>Portal Management (standard) / Power Pages Management (enhanced data model)</strong><br>Security › Web Roles › New › Anonymous Users Role <a href="https://learn.microsoft.com/power-pages/security/create-web-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /api/data/v9.2/mspp_webroles(&lt;mspp_webroleid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_webrole" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the portals Web API exposes a table, and which columns</strong><br><small>Site</small><br><small class="controls__note">Name Webapi/&lt;table-name&gt;/enabled and Webapi/&lt;table-name&gt;/fields; body sets mspp_name and mspp_value. Table permissions still apply to every request.</small></td><td data-label="Admin UI"><strong>Portal Management (standard) / Power Pages Management (enhanced data model)</strong><br>Website › Site settings › New <a href="https://learn.microsoft.com/power-pages/configure/configure-site-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /api/data/v9.2/mspp_sitesettings</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/mspp_sitesetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Dataverse, rather than Power Pages, evaluates a site's permissions (enhanced authorization)</strong><br><small>Site</small><br><small class="controls__note">Preview; needs Power Pages Core 1.1.2605.258 and Dataverse Base Portal 9.3.2605.265 or later. Writable enhancedauthorization: 0 Disabled, 1 Migration in progress, 2 Migration Failed, 3 Enabled; migration start not described.</small></td><td data-label="Admin UI"><strong>Power Pages</strong><br>environment › site › ... › Admin center › Edit › Enable Enhanced Authorization <a href="https://learn.microsoft.com/power-pages/security/unify-pages-security-with-dataverse" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /api/data/v9.2/powerpagesites(&lt;powerpagesiteid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/powerpagesite" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Who sets them.** Microsoft documents table permissions as per-site settings made in the design studio and the Portal Management app. By default, the design studio allows only system administrators to edit websites; the System Customizer role can be adjusted to let other makers edit sites. Roles are added to a permission in the same edit pane (**Add roles**); in Dataverse they are linked through the mspp_entitypermission_webrole relationship.

**Which tables the calls write to.** The calls above use the mspp_ virtual tables of the enhanced data model. Standard data model sites store configuration in adx_ tables. A site's **Data Model** field is shown under Power Platform admin center > Resources > Power Pages sites > site > Manage.

**Web API exposure is a second gate.** A table reaches the Web API only when its Webapi/<table-name>/enabled site setting is on; the Web API still applies table permissions; with enhanced authorization, Dataverse column security profiles replace Power Pages Web API column permissions.

**Watching it.** In the standard model Microsoft states customers do not have native visibility or auditability into requests executed on behalf of end users. With enhanced authorization, when auditing is enabled on a Dataverse table, operations from the site are tracked under the site user. Portals Web API request headers carry a contact ID for auditing. For an anonymous user, the value is null.

## What to check

- List each site's table permissions grouped by table and find every Global permission on a table that holds personal or business data.
- Open the web role marked **Anonymous Users Role** and review every table permission it holds.
- Review the Webapi/<table-name>/enabled and Webapi/<table-name>/fields site settings and confirm each exposed table lists explicit columns.

## Open questions

- When will enhanced authorization and the Custom access type leave preview, and will enhanced authorization become the default for new sites?
- How should automation initiate and monitor enhanced-authorization migration through the documented enhancedauthorization field?
- Can administrators see or edit the Dataverse security roles that enhanced authorization creates for web roles, and do changes there flow back to the web role?
- Will Microsoft publish a tenant-wide report of table permissions across sites, so that Global and anonymous grants can be reviewed without opening each site?

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: Which tables the calls write to / consistency: All the automation calls above use mspp_ virtual tables of the enhanced data model. | Found: Page: 'The calls above use the mspp_ virtual tables of the enhanced data model.' Its enhanced-authorization row calls /powerpagesites. Microsoft reference: EntitySetName | powerpagesites; TableType | Standard. | Fix: Replace 'The calls above use the mspp_ virtual tables of the enhanced data model.' with 'The table-permission, web-role and site-setting calls above use the mspp_ virtual tables of the enhanced data model.' This leaves the separately documented powerpagesites call correctly outside that statement. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/powerpagesite
-->
