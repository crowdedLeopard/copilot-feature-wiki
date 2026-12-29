---
kind: "concept"
title: "Service principals: which apps act in your tenant without a person, and how do you stop them?"
slug: "service-principals"
summary: "A service principal is an application's identity in one Microsoft Entra tenant. Administrators use it to let apps own flows, join Power Platform environments and call admin APIs, and to block, deactivate or restrict those apps."
created: "2026-12-29"
updated: "2026-12-29"
version: 1
tags: ["service-principals","entra-id","power-platform","power-automate","microsoft-fabric","dataverse","conditional-access","least-privilege","automation"]
covers: ["service-principal"]
sources:
  - title: "Application and service principal objects in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity-platform/app-objects-and-service-principals"
    kind: "learn"
  - title: "Support for service principal owned flows"
    url: "https://learn.microsoft.com/power-automate/service-principal-support"
    kind: "learn"
  - title: "Conditional Access for workload identities"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/workload-identity"
    kind: "learn"
  - title: "Create conditionalAccessPolicy (beta)"
    url: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-beta"
    kind: "learn"
  - title: "Disable user sign-in for an application"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal"
    kind: "learn"
  - title: "Deactivate an app registration"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    kind: "learn"
  - title: "Manage application users in the Power Platform admin center"
    url: "https://learn.microsoft.com/power-platform/admin/manage-application-users"
    kind: "learn"
  - title: "Create a Dataverse application user (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser"
    kind: "learn"
  - title: "Admin API tenant settings"
    url: "https://learn.microsoft.com/fabric/admin/service-admin-portal-admin-api-settings"
    kind: "learn"
  - title: "Tenants - Update Tenant Setting"
    url: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    kind: "learn"
related: ["microsoft-entra-app-deactivation","microsoft-copilot-studio-service-principal-owner-for-workflows","microsoft-purview-data-security-posture-management-for-ai-fabric-integration-in-data-risk","app-consent","agent-identity","conditional-access","security-roles"]
controls:
  - governs: "Whether a service principal can get tokens in this tenant (disable sign-in)"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Properties > Enabled for users to sign-in?"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal"
    api:
      kind: "powershell"
      call: "Update-MgServicePrincipal -ServicePrincipalId <id> -AccountEnabled:$false"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal"
    note: "Single tenant only. Cloud Application Administrator, Application Administrator or service principal owner."
  - governs: "Whether an app registration can get new tokens in any tenant (deactivation)"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "App registrations > app > Deactivate"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    api:
      kind: "graph"
      call: "PATCH /beta/applications/{applicationObjectId}"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    note: "The request body sets isDisabled. Existing tokens stay valid until they expire."
  - governs: "Which service principals are blocked by location or risk (Conditional Access for workload identities)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Policies > New policy > Assignments > Users or workload identities > What does this policy apply to? > Workload identities"
      docs: "https://learn.microsoft.com/entra/identity/conditional-access/workload-identity"
    api:
      kind: "graph"
      call: "POST /beta/identity/conditionalAccess/policies"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-beta"
    note: "Needs Workload Identities Premium. The request body sets includeServicePrincipals under conditions.clientApplications. Single-tenant service principals only."
  - governs: "Which Entra app registrations exist as application users in an environment, and their security roles"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Users + permissions > Application users > + New app user > + Add an app"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-application-users"
    api:
      kind: "power-platform-api"
      call: "POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser"
    note: "API is in preview and always assigns System Administrator. Roles are changed with Edit security roles on the Application users page."
  - governs: "Whether a flow is owned by a service principal application user"
    scope: "maker"
    ui:
      surface: "Power Automate (maker)"
      path: "flow > Details > Edit > Owner"
      docs: "https://learn.microsoft.com/power-automate/service-principal-support"
    api: null
    note: "Maker-side. A service principal can't be a co-owner."
  - governs: "Which service principals can call Fabric read-only admin APIs"
    scope: "tenant"
    ui:
      surface: "Microsoft Fabric"
      path: "OneLake catalog > Govern > Configurations > Tenant settings > Service principals can access read-only admin APIs"
      docs: "https://learn.microsoft.com/fabric/admin/service-admin-portal-admin-api-settings"
    api:
      kind: "rest"
      call: "POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update"
      docs: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    note: "Access is by security group; the request body sets enabled and enabledSecurityGroups. Required for Purview DSPM for AI Fabric data risk assessments."
  - governs: "Which service principals can call Fabric admin APIs used for updates"
    scope: "tenant"
    ui:
      surface: "Microsoft Fabric"
      path: "OneLake catalog > Govern > Configurations > Tenant settings > Service principals can access admin APIs used for updates"
      docs: "https://learn.microsoft.com/fabric/admin/service-admin-portal-admin-api-settings"
    api:
      kind: "rest"
      call: "POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update"
      docs: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    note: "Access is by security group; the request body sets enabled and enabledSecurityGroups."
confidence: "high"
dependents: 8
changes:
  - date: "2026-12-29"
    note: "New page: what a service principal is, how Power Platform and Fabric use it, and the Entra, Power Platform and Fabric controls that block or limit it."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 92 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 85
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "87bbdabe17263479ba02777b0915ff3d"
---

## What it is

A **service principal** is the identity an application has inside one Microsoft Entra tenant: the object Entra authenticates when the app signs in, and the one that holds the access and permissions the app has there. A user principal represents a person; a service principal represents software, so it can own and run resources with nobody signed in.

### App registration and service principal

Registering an app creates an **application object** (the app registration) and a service principal in the app's home tenant. The application object is the global representation of the app; the service principal is the local representation in one tenant. A multitenant app gets a further service principal in each tenant where a user has consented to it. App registrations are managed on the **App registrations** page of the Microsoft Entra admin center, service principals on the **Enterprise applications** page.

| Type | What it represents |
|---|---|
| Application | The local instance of an app registration: what the app can do in this tenant, who can access it and what it can reach |
| Managed identity | An identity for a resource; it has no app registration and can't be updated directly |
| Legacy | An app created before app registrations, usable only in the tenant where it was created |

### How other services use it

Services wrap the service principal in their own objects. In Power Platform, an Entra app registration is added to a Dataverse environment as an **application user**, which takes security roles and can own flows and have connections shared with it. In Microsoft Fabric, a service principal can call admin APIs once a tenant setting admits a security group that contains it. Agents acting with their own identity are explained on [Agent identity](/concepts/agent-identity/); how an app is granted permissions to organisational data is on [App consent](/concepts/app-consent/).

## Why it matters

Work owned by a service principal does not depend on a person. Microsoft's guidance is to use a service principal application user to run mission-critical flows because it insulates the flow from the owner leaving the organisation or losing a premium licence. See [Copilot Studio: service principal as owner of workflows](/features/microsoft-copilot-studio-service-principal-owner-for-workflows/) for the same idea arriving in Copilot Studio.

That independence is also the risk. Microsoft describes workload identities as unable to perform multifactor authentication, often without a formal lifecycle process and needing stored credentials, which puts them at higher risk of compromise. A service principal's reach is set in separate places: Entra permissions and consent, Dataverse security roles on the application user, and per-service settings such as Fabric's admin API tenant settings. A review of one place does not show what is granted in the others.

## Cost and licensing

- **Conditional Access for service principals** needs Workload Identities Premium licences to create or modify policies scoped to service principals. In a tenant without them, existing policies keep working but can't be modified.
- **Power Platform application users** are created unlicensed, and a licence can't be assigned to a service principal application user. Service principal-owned flows are subject to non-licensed user request limits, and premium automated or scheduled flows need a Process or per-flow licence, a flow group with a Process licence, or a designated co-owner whose licence covers them. The detail, including request pools, is on [Support for service principal owned flows](https://learn.microsoft.com/power-automate/service-principal-support).

## Risks and limits

- **Conditional Access has gaps.** It applies to single-tenant service principals registered in your tenant. Microsoft and third-party SaaS apps, multitenant apps and managed identities are not covered, and a policy assigned to a group containing a service principal is not enforced for it: assign the service principal directly. Block access is the only grant option.
- **Deactivation is not instant revocation.** A deactivated app registration gets no new tokens, but existing access tokens stay valid until they expire.
- **Two switches, one label.** Disabling sign-in on the enterprise app acts in one tenant only; deactivating the app registration acts in all tenants. Reactivating the registration does not restore tenant-local sign-in, and restoring sign-in does not override deactivation. Both show as **Deactivated** in Activation status.
- **Owners can undo a deactivation.** Remove all other owners first, so only a Cloud Application Administrator or a role with the disablement action can reactivate.
- **Deleting is not cleanly reversible.** Deleting an application object deletes its home-tenant service principal, and restoring the application through the app registrations UI won't restore the service principal.
- **The preview addAppUser API grants System Administrator.** It always adds the application user with that role; trim the roles afterwards.
- **Environment security groups do not keep application users out.** Application users can run in environments secured with a security group without being members of it.
- **Fabric read-only admin API access is broad.** A service principal in the allowed group can read all information available through admin APIs, current and future, including user names and emails.
- **Flow ownership is all or nothing.** A service principal application user can't be a co-owner of a flow, and a non-solution flow needs its connections shared with it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a service principal can get tokens in this tenant (disable sign-in)</strong><br><small>App</small><br><small class="controls__note">Single tenant only. Cloud Application Administrator, Application Administrator or service principal owner.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Properties › Enabled for users to sign-in? <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgServicePrincipal -ServicePrincipalId &lt;id&gt; -AccountEnabled:$false</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an app registration can get new tokens in any tenant (deactivation)</strong><br><small>App</small><br><small class="controls__note">The request body sets isDisabled. Existing tokens stay valid until they expire.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>App registrations › app › Deactivate <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/applications/{applicationObjectId}</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which service principals are blocked by location or risk (Conditional Access for workload identities)</strong><br><small>Tenant</small><br><small class="controls__note">Needs Workload Identities Premium. The request body sets includeServicePrincipals under conditions.clientApplications. Single-tenant service principals only.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Policies › New policy › Assignments › Users or workload identities › What does this policy apply to? › Workload identities <a href="https://learn.microsoft.com/entra/identity/conditional-access/workload-identity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/identity/conditionalAccess/policies</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Entra app registrations exist as application users in an environment, and their security roles</strong><br><small>Environment</small><br><small class="controls__note">API is in preview and always assigns System Administrator. Roles are changed with Edit security roles on the Application users page.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Application users › + New app user › + Add an app <a href="https://learn.microsoft.com/power-platform/admin/manage-application-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a flow is owned by a service principal application user</strong><br><small>Maker</small><br><small class="controls__note">Maker-side. A service principal can't be a co-owner.</small></td><td data-label="Admin UI"><strong>Power Automate (maker)</strong><br>flow › Details › Edit › Owner <a href="https://learn.microsoft.com/power-automate/service-principal-support" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which service principals can call Fabric read-only admin APIs</strong><br><small>Tenant</small><br><small class="controls__note">Access is by security group; the request body sets enabled and enabledSecurityGroups. Required for Purview DSPM for AI Fabric data risk assessments.</small></td><td data-label="Admin UI"><strong>Microsoft Fabric</strong><br>OneLake catalog › Govern › Configurations › Tenant settings › Service principals can access read-only admin APIs <a href="https://learn.microsoft.com/fabric/admin/service-admin-portal-admin-api-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update</code> <a href="https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which service principals can call Fabric admin APIs used for updates</strong><br><small>Tenant</small><br><small class="controls__note">Access is by security group; the request body sets enabled and enabledSecurityGroups.</small></td><td data-label="Admin UI"><strong>Microsoft Fabric</strong><br>OneLake catalog › Govern › Configurations › Tenant settings › Service principals can access admin APIs used for updates <a href="https://learn.microsoft.com/fabric/admin/service-admin-portal-admin-api-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update</code> <a href="https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Disabling sign-in needs Cloud Application Administrator, Application Administrator or ownership of the service principal. Deactivating an app registration needs Cloud Application Administrator, Application Administrator or a custom role with `microsoft.directory/applications/disablement/update`. Conditional Access policies need at least Conditional Access Administrator. The addAppUser API accepts Power Platform administrators or a Power Platform service principal application; the Fabric tenant setting API accepts a Fabric administrator or a service principal.

**How they interact.** The Entra controls act on token issuance, so they stop the app in every service; the Power Platform and Fabric controls decide only what it can do inside that service.

**Watching.** Deactivation and reactivation are recorded in the Microsoft Entra audit log as **Update application** events under **Monitoring & health > Audit logs**. Service principal sign-ins, with Conditional Access evaluation, are under **Entra ID > Monitoring & health > Sign-in logs > Service principal sign-ins**.

## What to check

- Review **Enterprise apps > All applications** for service principals nobody uses, and disable sign-in for them.
- Remove other owners from any app registration you deactivate, and review the **Deactivated applications** tab.
- Check each environment's **Application users** page for application users holding System Administrator.
- Decide which single-tenant service principals belong in a Conditional Access policy for workload identities, and confirm you hold Workload Identities Premium licences before building one.
- Check which security groups the two Fabric service principal admin API settings allow, and who is in them.
- Identify mission-critical flows owned by people and decide whether a service principal application user should own them.

## Open questions

- Does Microsoft Entra apply any charge or object quota to app registrations and service principals?
- Will Copilot Studio workflows owned by a service principal follow the licensing and request limits that apply to service principal-owned Power Automate flows?
- Will Microsoft document an API for making a service principal application user the owner of a flow?

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].api; Open questions, flow ownership API / absence: Microsoft has not documented automation for making a service principal application user a flow owner. | Found: PATCH [Organization URI]/api/data/v9.2/workflows(7598c284-01ee-ed11-8849-000d3a993550) ... "ownerid@odata.bind": "systemusers(8061643d-ebf7-e811-a974-000d3a1e1c9a)" | Fix: Set controls[4].api to kind 'rest', call 'PATCH /api/data/v9.2/workflows(<workflowId>)', and docs https://learn.microsoft.com/power-automate/manage-flows-with-code. Add that URL to sources. Append to the note: 'For solution-aware cloud flows in Dataverse, the request body sets ownerid@odata.bind to systemusers(<applicationUserId>); the caller needs the required Dataverse privileges.' Remove the open question asking whether Microsoft will document this API. | Source: https://learn.microsoft.com/power-automate/manage-flows-with-code
- [contradicted, blocker] What it is, App registration and service principal / behaviour: Registering an application automatically creates both an application object and its home-tenant service principal. | Found: If you register/create an application using the Microsoft Graph APIs, creating the service principal object is a separate step. | Fix: Add immediately after the registration sentence: 'When an application is registered or created using Microsoft Graph APIs, creating its service principal is a separate step.' The cited page explicitly qualifies automatic creation this way. | Source: https://learn.microsoft.com/entra/identity-platform/app-objects-and-service-principals
- [contradicted, blocker] Cost and licensing, service principal-owned flow request limits / licensing: Service principal-owned flows are subject to non-licensed user request limits without qualification. | Found: Instant flows, such as button flows and flows triggered from a canvas app, use the invoking user's action limits unless the flow uses assigned capacity, even when a service principal owns the flow. | Fix: Add immediately after the request-limit statement: 'Instant flows use the invoking user's action limits unless the flow uses assigned capacity, even when a service principal owns the flow.' This exception is on the cited support page. | Source: https://learn.microsoft.com/power-automate/service-principal-support
- [contradicted, blocker] Cost and licensing, premium automated or scheduled flows / licensing: Premium automated or scheduled service principal-owned flows need one of the listed licensing options regardless of application context. | Found: Outside the Dynamics 365 app context, automated and scheduled flows owned by a service principal that use premium features need one of the following: | Fix: Qualify the licensing sentence with 'Outside the Dynamics 365 app context'. Add: 'Flows used exclusively within the context of a Dynamics 365 application are exempt from the Power Automate Process or per-flow licence requirement.' Both statements are explicit on the cited support page. | Source: https://learn.microsoft.com/power-automate/service-principal-support
- [contradicted, blocker] Cost and licensing, flow-group option / licensing: Membership in a Process-licensed flow group is a licensing option for premium service principal-owned flows without a solution-aware qualification. | Found: For a solution-aware flow, membership in a flow group that has a Process license assigned. | Fix: Replace 'a flow group with a Process licence' with 'for a solution-aware flow, membership in a flow group with a Process licence'. | Source: https://learn.microsoft.com/power-automate/service-principal-support
- [contradicted, blocker] Governance controls, How they interact / behaviour: Because Entra controls act on token issuance, they stop the app in every service. | Found: Existing access tokens remain valid until their configured lifetime expires | Fix: Replace 'The Entra controls act on token issuance, so they stop the app in every service' with 'The Entra controls restrict token issuance within their configured scope; app registration deactivation does not invalidate existing access tokens'. Keep the separate description of the service-local Power Platform and Fabric controls. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: The workload-identity Conditional Access path ends at New policy > Assignments > Users or workload identities > What does this policy apply to? > Workload identities. | Found: Under Assignments, select Users or workload identities. ... Under What does this policy apply to?, select Workload identities. | Fix: The path reaches the policy but stops before its restrictions. Keep it and append to the note: 'Then select the service principals under Include, target All resources, configure Conditions > Locations or Conditions > Service principal risk, and select Grant > Block access.' | Source: https://learn.microsoft.com/entra/identity/conditional-access/workload-identity
- [supported, minor] controls[2].api / command: POST /beta/identity/conditionalAccess/policies creates a Conditional Access policy. | Found: POST https://graph.microsoft.com/beta/identity/conditionalAccess/policies | Fix: Keep the call and append to the note: 'The Microsoft Graph beta API is subject to change and is not supported for production applications.' The cited reference explicitly gives this warning. | Source: https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-beta
- [supported, minor] controls[3].ui / admin-path: Application users are added through Manage > Environments > environment > Settings > Users + permissions > Application users > + New app user > + Add an app. | Found: Select + New app user to open the Create a new app user pane. ... Select + Add an app to choose the registered Microsoft Entra application | Fix: Keep the supported path, which stops at app selection, and append to the note: 'During creation, select the business unit and then use the edit icon to select security roles.' The existing note correctly gives Edit security roles for subsequent changes. | Source: https://learn.microsoft.com/power-platform/admin/manage-application-users
- [supported, minor] controls[3].api / command: The versioned addAppUser POST endpoint adds an Entra service principal as an application user in the target environment. | Found: POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01 | Fix: Keep the call and add to the note: 'The request body sets servicePrincipalAppId to the app registration client ID.' The reference documents that deciding body property. | Source: https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser
- [supported, minor] controls[4].ui / admin-path: A maker changes flow ownership at flow > Details > Edit > Owner in Power Automate. | Found: On Power Automate portal, open a flow. ... On the Details section, select Edit. ... Replace the Owner with the name of the service principal application user. | Fix: Expand the path to 'My flows > flow > Details > Edit > Owner'. Add https://learn.microsoft.com/power-automate/change-cloud-flow-owner to sources; it supplies the My flows entry point and calls the field 'Primary owner', unlike the cited page's 'Owner'. Mention that alternate field label in the note. | Source: https://learn.microsoft.com/power-automate/service-principal-support
- [supported, minor] What it is, type table, Legacy / behaviour: Legacy service principals represent apps created before app registrations. | Found: This type of service principal represents a legacy app, which is an app created before app registrations were introduced or an app created through legacy experiences. | Fix: Replace 'An app created before app registrations' with 'An app created before app registrations were introduced or through legacy experiences'. The source includes both origins; this descriptive qualification changes no control. | Source: https://learn.microsoft.com/entra/identity-platform/app-objects-and-service-principals
- [contradicted, minor] What to check, Remove other owners; Governance controls table / consistency: The checklist's instruction to remove application owners is represented by a controls-table row. | Found: What to check: "Remove other owners from any app registration you deactivate". The table covers sign-in, deactivation, Conditional Access, application users, flow ownership and Fabric API settings, but not application-owner management. | Fix: The application-owner removal step has no corresponding control row. Do not add a row during correction; remove 'Remove other owners from any app registration you deactivate, and' from that checklist bullet and capitalize 'Review'. Retain the already-supported owner-removal guidance in Risks and limits.
-->
