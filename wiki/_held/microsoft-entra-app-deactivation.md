---
title: "Microsoft Entra: deactivate an app registration to stop new tokens without deleting it"
slug: "microsoft-entra-app-deactivation"
roadmapId: 545894
topic: "governance"
products: ["Microsoft Entra"]
summary: "Administrators and app owners can deactivate an app registration so it gets no new tokens in any tenant, keeping its configuration for reactivation. Nothing is required; decide who may use it and remove owners first."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The Learn page lists Microsoft Entra roles and Graph permissions as prerequisites and names no licence, and the Microsoft Entra licensing page does not list app deactivation. Custom roles need Microsoft Entra ID P1 for every user assigned one."
audiences: ["m365-admin","security","service-owner"]
tags: ["entra-id","service-principals","microsoft-graph","auditing","lifecycle","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 545894"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=545894"
    kind: "roadmap"
  - title: "Deactivate an app registration"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    kind: "learn"
  - title: "Disable user sign-in for an application"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal"
    kind: "learn"
  - title: "Update application (beta)"
    url: "https://learn.microsoft.com/graph/api/application-update?view=graph-rest-beta"
    kind: "docs"
  - title: "Update application (v1.0)"
    url: "https://learn.microsoft.com/graph/api/application-update?view=graph-rest-1.0"
    kind: "docs"
  - title: "Microsoft Entra licensing"
    url: "https://learn.microsoft.com/entra/fundamentals/licensing"
    kind: "learn"
  - title: "Audit record of each deactivation and reactivation (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/directoryaudit-list?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-entra-microsoft-security-copilot-app-lifecycle-management-agent-in-microsoft-ent","auditing"]
controls:
  - governs: "Whether an app registration can obtain new tokens in any tenant (deactivation)"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "App registrations > app > Deactivate"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    api:
      kind: "graph"
      call: "PATCH /beta/applications/{applicationObjectId}"
      docs: "https://learn.microsoft.com/graph/api/application-update?view=graph-rest-beta"
    note: "The request body sets isDisabled. At least Cloud Application Administrator, or a custom role with microsoft.directory/applications/disablement/update. Reactivate in the home tenant."
  - governs: "Whether users in this tenant can sign in to an enterprise app (tenant-local alternative)"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Properties > Enabled for users to sign-in?"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal"
    api:
      kind: "powershell"
      call: "Update-MgServicePrincipal -ServicePrincipalId <id> -AccountEnabled:$false"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal"
    note: "Existing control: sets accountEnabled on this tenant's service principal only and does not deactivate the app registration. Cloud Application Administrator, Application Administrator or service principal owner."
  - governs: "Which app registrations are currently deactivated"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "App registrations > Deactivated applications"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    api:
      kind: "graph"
      call: "GET /beta/applications"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    note: "Read-only view. The page filters the list with $filter=isDisabled eq true."
  - governs: "Audit record of each deactivation and reactivation"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Monitoring & health > Audit logs > Update application > Modified Properties"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration"
    api:
      kind: "graph"
      call: "GET /v1.0/auditLogs/directoryAudits"
      docs: "https://learn.microsoft.com/graph/api/directoryaudit-list?view=graph-rest-1.0"
    note: "Service Core Directory, category ApplicationManagement, activity Update application; the isDisabled property shows old and new values."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-20T00:00:24"
changes:
  - date: "2026-11-29"
    note: "New briefing: app registration deactivation, its global scope, owner reactivation risk, the beta Graph call and the tenant-local sign-in alternative."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 63 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 59
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "1c15dcbcd95f4db42dfe1b7d31ae274f"
---

## What's changing

Microsoft Entra ID can now deactivate an app registration: the app stops receiving new access tokens and users can't sign in to it, but the app is not deleted. The Learn page describes this as a reversible alternative to deletion that preserves the app's metadata, permissions and configuration, so it can be reactivated later. Existing access tokens stay valid until their configured lifetime expires.

Deactivation is set on the app registration (the application object) through the **isDisabled** property, and its scope is global: the Learn comparison table gives "Global (all tenants)" for deactivation, against "Single tenant only" for the older option of disabling sign-in on a tenant's service principal. The app stays visible in **Enterprise applications** in tenants that have an instance of it. Users who try to sign in get an error saying the application has been disabled by its owner. Reactivation is done in the app's home tenant.

The Deactivate button sits on each app registration page in the Microsoft Entra admin center, and the same change can be made through Microsoft Graph. Deactivation happens when an administrator or owner selects **Deactivate** or sets **isDisabled** to true; Microsoft Learn documents no tenant-wide setting that switches the capability on or off at the time of writing (November 2026).

The roadmap item is **Rolling out**, with a preview date of November CY2025 and a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Web.

## Why it matters

This gives incident responders a middle step between leaving a suspicious app running and deleting it. Learn's comparison table marks deletion as not preserving configuration, with a 30-day recycle bin; deactivation keeps the evidence (permissions, certificates, settings) in place while cutting off new tokens everywhere the app is used. Expect it to become the first move in app-compromise playbooks, with one caveat to plan around: tokens already issued keep working until they expire, so it is not an instant kill switch.

The governance angle is ownership. The Learn page says deactivation is set by "the app owner or administrator", and tells administrators to remove other owners before deactivating if they want to stop someone else reactivating the app. In a tenant where many developers own app registrations, an owner can also deactivate a multi-tenant app that other organisations rely on. No source says existing apps change on arrival; nothing is deactivated until someone chooses to.

## Risk assessment

**Data exposure**
- No change: deactivation reads or moves no data. It reduces exposure by stopping new tokens for an app's access to protected resources.

**Security & identity**
- Existing access tokens remain valid until their lifetime expires; the page says expiry depends on the default expiration time and token lifetime policy. Responders should not treat a deactivated app as fully contained at the moment of deactivation.
- Remaining owners of a deactivated app can reactivate it. The page's remedy is to remove all owners before deactivating, leaving reactivation to holders of Cloud Application Administrator or a custom role with the disablement action (first row of the controls table).

**Autonomy & actions**
- An owner or administrator in the home tenant can deactivate an app that other tenants use, and it stops issuing tokens in all of them. Owners of multi-tenant apps in your tenant hold that power over your customers' sign-ins.

**Change & support**
- Users of a deactivated app see an error saying the app was disabled by its owner, which differs from invalid-credential or access-denied errors. Brief the service desk so they route these to the app's owner or the identity team.
- The **Activation status** shown on an enterprise app reads **Deactivated** for tenant-local sign-in disablement too, so the label alone doesn't tell support staff which control was used.

## Cost and licensing

- **Licence:** Not yet published. The Learn page (Deactivate an app registration) lists roles and Graph API permissions as its prerequisites and names no licence, and the Microsoft Entra licensing page does not list app deactivation.
- **Roles:** using built-in roles such as Cloud Application Administrator is free; a custom role with the `microsoft.directory/applications/disablement/update` action requires a Microsoft Entra ID P1 licence for every user with a custom role assignment (Microsoft Entra licensing page).
- **Meter:** no meter is documented for this feature at the time of writing.
- **Indirect cost:** admin time to decide who may deactivate apps, to update incident playbooks, and to brief the service desk on the new sign-in error.

## Scope

- **Who can deactivate:** at least Cloud Application Administrator, or Application Administrator, or a custom role with `microsoft.directory/applications/disablement/update`; app owners, per the page's description of **isDisabled**.
- **Graph permissions:** `Application.ReadWrite.All` (delegated or application) or `Application.ReadWrite.OwnedBy` (application, owned apps only).
- **What it applies to:** the app registration in its home tenant, with the effect reflected on its service principals in every tenant.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Platform: Web.
- **API version:** the beta Update application reference documents **isDisabled**; the v1.0 Update application reference lists no **isDisabled** property at the time of writing (November 2026), although the Learn page's reactivation example uses a v1.0 request.

## Governance guidance

### Before rollout
- Decide which role your incident responders use to deactivate apps (Cloud Application Administrator, or a custom role with the disablement action, which needs Microsoft Entra ID P1 per assignee).
- Add deactivation to the app-compromise playbook as the step before deletion, noting that issued tokens stay valid until they expire.
- List multi-tenant app registrations in your tenant and their owners, since any owner can deactivate them for every tenant that uses them.

### At rollout
- Remove all other owners in the **Deactivate app registration** pane before deactivating an app under investigation, so only administrators can reactivate it.
- Brief the service desk on the "disabled by its owner" sign-in error and on the ambiguous **Activation status** label.
- Use **Enabled for users to sign-in?** on the enterprise app instead when only your own tenant should be cut off from an app registered elsewhere.

### After rollout
- Review the **Deactivated applications** tab in App registrations to find apps left deactivated after an investigation closes.
- Monitor **Update application** audit events for changes to **isDisabled** to see who deactivated or reactivated each app.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an app registration can obtain new tokens in any tenant (deactivation)</strong><br><small>App</small><br><small class="controls__note">The request body sets isDisabled. At least Cloud Application Administrator, or a custom role with microsoft.directory/applications/disablement/update. Reactivate in the home tenant.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>App registrations › app › Deactivate <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/applications/{applicationObjectId}</code> <a href="https://learn.microsoft.com/graph/api/application-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users in this tenant can sign in to an enterprise app (tenant-local alternative)</strong><br><small>App</small><br><small class="controls__note">Existing control: sets accountEnabled on this tenant's service principal only and does not deactivate the app registration. Cloud Application Administrator, Application Administrator or service principal owner.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Properties › Enabled for users to sign-in? <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgServicePrincipal -ServicePrincipalId &lt;id&gt; -AccountEnabled:$false</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which app registrations are currently deactivated</strong><br><small>Tenant</small><br><small class="controls__note">Read-only view. The page filters the list with $filter=isDisabled eq true.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>App registrations › Deactivated applications <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/applications</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit record of each deactivation and reactivation</strong><br><small>Tenant</small><br><small class="controls__note">Service Core Directory, category ApplicationManagement, activity Update application; the isDisabled property shows old and new values.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Monitoring &amp; health › Audit logs › Update application › Modified Properties <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/deactivate-app-registration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /v1.0/auditLogs/directoryAudits</code> <a href="https://learn.microsoft.com/graph/api/directoryaudit-list?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Deactivation and tenant-local sign-in disablement are separate settings. Reactivating an app registration doesn't enable sign-in on a service principal whose **accountEnabled** is still false, and enabling sign-in doesn't override deactivation; check both when an app stays blocked. The Graph automation for deactivation is documented under `/beta/`. Tenant-local sign-in can also be disabled by the service principal's owner, not only by administrators. Deactivation and reactivation are both recorded as **Update application** events in the Core Directory audit log, with **isDisabled** under Modified Properties.

## Open questions

- Will **isDisabled** be added to the v1.0 Update application reference, so automation need not depend on the beta endpoint? Watch the Graph changelog and the Update application page.
- Will Microsoft offer a tenant setting to stop app owners, as opposed to administrators, from deactivating or reactivating apps? Watch the Deactivate an app registration page.
- Does deactivating an app registration require any licence beyond the roles listed? Watch the Microsoft Entra licensing page.
- Is there an alert or notification to tenants that consume a multi-tenant app when its publisher deactivates it? Watch Message center and the Learn page.

<!-- rationale
risk: Low. Deactivation is an action someone takes on one app; the remaining exposure is that app owners can also deactivate and reactivate their apps unless they are removed as owners.
cost: Low. The only cost the sources show is admin time; a licence for app deactivation is not yet published, and a custom role used for it needs Microsoft Entra ID P1 for each assignee.
impact: Low. Administrators and app owners use it; users notice only when an app they rely on is deactivated and sign-in fails with a 'disabled by its owner' error.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters / default: The arrival default is user-opt-in, and nothing is deactivated until someone chooses to. | Found: Searched: "app registration" "deactivation" "default" "isDisabled"; Entra app deactivation tenant wide switch restrict owners disablement update enabled default. Read Deactivate an app registration and beta Update application: they describe manual changes, not the rollout default. | Fix: Set defaultState to unknown. Replace 'No source says existing apps change on arrival; nothing is deactivated until someone chooses to.' with 'Microsoft has not stated what happens on arrival; no source says existing apps change on arrival.' Do not infer a rollout default from the manual Deactivate procedure.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Deactivation reads or moves no data. | Found: Searched: "deactivation" "reads" "data" Microsoft Entra. Read Deactivate an app registration and beta Update application. They state preservation and blocked new token requests, not that the operation reads or moves no data. | Fix: Remove 'No change: deactivation reads or moves no data.' Retain the following sentence about reducing exposure by stopping new tokens.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Scope; Governance controls; rendered controls table / command: PATCH /beta/applications/{applicationObjectId} updates isDisabled to deactivate the application. | Found: PATCH /applications/{applicationObjectId} isDisabled | Boolean | Specifies whether the service principal of the app in a tenant or across tenants for multi-tenant apps can obtain new access tokens or access protected resources. | Fix: Keep the call and isDisabled note. Add to the note: 'Microsoft Graph beta APIs are subject to change; use in production applications is not supported.' This warning appears at https://learn.microsoft.com/graph/api/application-update?view=graph-rest-beta. | Source: https://learn.microsoft.com/graph/api/application-update?view=graph-rest-beta
- [contradicted, minor] Governance guidance: Before rollout and At rollout / consistency: The checklist's app-owner inventory and removal instructions have corresponding governance-control rows. | Found: List multi-tenant app registrations in your tenant and their owners Remove all other owners in the Deactivate app registration pane The table covers deactivation, tenant-local sign-in, deactivated-app listing and audit records, not ownership management. | Fix: The owner-inventory step under Before rollout and owner-removal step under At rollout have no ownership-management row. Remove these two checklist bullets; retain the supported owner-removal explanation in Why it matters and Risk assessment. Do not add an unverified row.
- [contradicted, minor] What's changing; Governance controls / consistency: The stated absence of a tenant-wide capability switch is represented in the controls table. | Found: Microsoft Learn documents no tenant-wide setting that switches the capability on or off The controls table contains four populated rows and no null/null row for a tenant-wide capability switch. | Fix: Remove the tenant-wide-switch absence clause from What's changing. The standard requires a null/null row for an absence stated in prose, but this correction should not add rows; retain the narrower future-facing question about restricting app owners.
-->
