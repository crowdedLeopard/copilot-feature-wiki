---
title: "Microsoft Purview DSPM: data risk assessments scan Microsoft Fabric workspaces for oversharing"
slug: "microsoft-purview-data-security-posture-management-for-ai-fabric-integration-in-data-risk"
roadmapId: 553217
topic: "governance"
products: ["Microsoft Purview"]
summary: "Data risk assessments in Purview DSPM gain a Fabric tab that scans Fabric workspaces for overshared items. Nothing runs until admins register an Entra app and open two Fabric admin API tenant settings to it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The current DSPM prerequisites ask for 'a supporting license for this Microsoft Purview solution' and point to the Purview service description. The service description names no licence for DSPM. Its DSPM for AI line links back to a considerations page that names none either. No licence specific to Fabric data risk assessments is published."
audiences: ["security","compliance","service-owner"]
tags: ["purview","dspm","microsoft-fabric","oversharing","service-principals","dlp","sensitivity-labels","power-bi","role-groups"]
sources:
  - title: "Microsoft 365 Roadmap 553217"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553217"
    kind: "roadmap"
  - title: "Prevent oversharing with data risk assessments from Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-oversharing"
    kind: "learn"
  - title: "Considerations for DSPM for AI to manage data security and compliance protections for AI interactions - (classic)"
    url: "https://learn.microsoft.com/purview/dspm-for-ai-considerations"
    kind: "learn"
  - title: "Considerations for Microsoft Purview Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-considerations"
    kind: "learn"
  - title: "Permissions for Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-permissions"
    kind: "learn"
  - title: "Admin API tenant settings"
    url: "https://learn.microsoft.com/fabric/admin/service-admin-portal-admin-api-settings"
    kind: "learn"
  - title: "Tenant settings index"
    url: "https://learn.microsoft.com/fabric/admin/tenant-settings-index"
    kind: "learn"
  - title: "About tenant settings"
    url: "https://learn.microsoft.com/fabric/admin/about-tenant-settings"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Get started with data loss prevention policies for Fabric and Power BI"
    url: "https://learn.microsoft.com/purview/dlp-powerbi-get-started"
    kind: "learn"
  - title: "Get started with Data Security Posture Management - (classic)"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-get-started"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Which service principals can call Fabric read-only admin APIs (REST API)"
    url: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    kind: "learn"
  - title: "Who can create and view data risk assessments (Purview role-group membership) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Who can create and view data risk assessments (Purview role-group membership) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-dspm-new-microsoft-purview-data-security-posture-management-experience","microsoft-purview-dspm-data-risk-assessments-item-level-investigation-and-remediation","microsoft-purview-compliance-portal-data-loss-prevention-restrict-access-action-support-fo","microsoft-purview-new-microsoft-purview-data-security-posture-management-experience","role-groups"]
controls:
  - governs: "Whether DSPM connects to Fabric and runs the weekly default assessment"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "DSPM > Discover > Data risk assessments > Fabric > Set config"
      docs: "https://learn.microsoft.com/purview/data-security-posture-management-oversharing"
    api: null
    note: "Needs the Entra app's Application (client) ID and a federated credential or client secret. Nothing is shown until this is saved."
  - governs: "Which service principals can call Fabric read-only admin APIs"
    scope: "tenant"
    ui:
      surface: "Fabric admin portal"
      path: "Tenant settings > Admin API settings > Service principals can access read-only admin APIs"
      docs: "https://learn.microsoft.com/purview/dspm-for-ai-considerations"
    api:
      kind: "rest"
      call: "POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update"
      docs: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    note: "Fabric administrator. Apply to Specific security groups. The request body sets enabled and enabledSecurityGroups."
  - governs: "Which service principals can call Fabric admin APIs used for updates"
    scope: "tenant"
    ui:
      surface: "Fabric admin portal"
      path: "Tenant settings > Admin API settings > Service principals can access admin APIs used for updates"
      docs: "https://learn.microsoft.com/purview/dspm-for-ai-considerations"
    api:
      kind: "rest"
      call: "POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update"
      docs: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    note: "Fabric administrator. Required for Fabric data risk assessments. The request body sets enabled and enabledSecurityGroups."
  - governs: "Who can create and view data risk assessments (Purview role-group membership)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The Microsoft Purview Compliance Administrator role group can create assessments. View-only groups such as Data Security Viewers can view them. Needs the Role Management role."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-17T22:15:50"
changes:
  - date: "2026-11-28"
    note: "New briefing: Fabric tab in DSPM data risk assessments, its Entra app and Fabric admin API prerequisites, and the controls that gate it."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 75 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 69
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "831af2304a568afa76d1c5de769d5cc2"
---

## What's changing

Data risk assessments in Microsoft Purview Data Security Posture Management (DSPM) now have a **Fabric** tab alongside the **Microsoft 365** tab. It looks for potentially overshared items in Microsoft Fabric workspaces. Data risk assessments are under Microsoft Purview portal > **DSPM** > **Discover** > **Data risk assessments**.

The Fabric tab stays empty until there is a one-time setup. An administrator registers an app in Microsoft Entra, adds it to a security group, and allows that group in two Fabric admin API tenant settings. A compliance administrator then selects **Set config**, enters the app's details using **Federated Credentials** or a **Client Secret**, and tests the connection. Once that is saved, the default assessment starts scanning. After that, it runs weekly for the top 100 Fabric workspaces by usage. Custom assessments can target selected users or specific workspaces. Results take at least 48 hours to appear.

The scan covers dashboards, reports, data explorations, data pipelines, KQL query sets, lakehouses, notebooks, SQL analytics endpoints and warehouses. For each workspace it shows the sensitive information types found and which items have sensitivity labels. It also shows who can reach the items: specific people, the whole organisation, external users or groups. The workspace pane recommends a DLP policy or a default sensitivity label (**Protect** tab), and offers a Microsoft Entra access review (**Monitor** tab). The item-level scanning and remediation that DSPM offers for SharePoint applies to Microsoft 365 only. It does not cover Fabric.

The roadmap item is **Launched**, with an April CY2026 target and a General Availability release phase, for the Worldwide (Standard Multi-Tenant) cloud. Its description still calls DSPM a preview.

## Why it matters

This gives Purview teams their first view inside Fabric for oversharing, using the same assessment model they already run for SharePoint. Report and lakehouse owners may hear about it first when a DLP policy or label change follows a finding. The price is a standing, highly privileged identity. Microsoft's Fabric documentation says a service principal in the allowed group gets read-only access to all information available through admin APIs, now and in future, including user names and emails. The updates setting gives full access to that information. Treat the app's credential like a Fabric administrator's.

If nobody acts, nothing changes. The Fabric tab shows no results until the setup is complete, so the decision is whether the visibility is worth the identity, and who owns it.

## Risk assessment

**Data exposure**
- The assessment reads Fabric item metadata, sensitivity labels, sensitive information types and access lists across workspaces. Results can be exported to Excel, CSV, JSON or TSV. Control who can view them through the Purview role groups (controls table, last row). Viewing file details needs Content Explorer Content Viewer or Content Explorer List Viewer.
- Every service principal in the security group named in the two tenant settings gets the same admin API access. A shared group widens that exposure beyond DSPM.

**Security & identity**
- A client secret is shown once and must be stored securely. Microsoft recommends federated credentials as the more secure option. A leaked secret gives tenant-wide Fabric admin API read access.
- Microsoft has not said which update operations DSPM calls through the **Service principals can access admin APIs used for updates** setting, though it is required.

**Autonomy & actions**
- The default assessment rescans weekly without further action once configured. Remediation from the **Protect** tab creates DLP policies or default labels that an administrator chooses. Microsoft does not document Fabric remediation that DSPM applies by itself.

**Change & support**
- Three teams take part: Entra app administrators, Fabric administrators and Purview compliance administrators. A credential that expires or a group membership that changes will break the connection with no notice documented by Microsoft.

## Cost and licensing

**Licence.** The [DSPM considerations page](https://learn.microsoft.com/purview/data-security-posture-management-considerations) requires a supporting licence for the solution and refers to the Purview service description. That page names no licence for DSPM. The [DSPM (classic) getting-started page](https://learn.microsoft.com/purview/data-security-posture-management-get-started) names Microsoft 365 E5 or Microsoft Purview Suite for the classic version. Microsoft does not say that this applies to Fabric data risk assessments in the current version. A licence specific to this feature is not yet published.

**Meter.** The [Purview billing models page](https://learn.microsoft.com/purview/purview-billing-models) lists no pay-as-you-go meter for data risk assessments at the time of writing (November 2026).

**Indirect costs.** The remediation can cost money. The [DLP for Fabric and Power BI page](https://learn.microsoft.com/purview/dlp-powerbi-get-started) says DLP evaluation workloads affect capacity consumption. The billing models page counts Fabric items in scope of a DLP policy as assets and charges for each day a policy covers an asset. Its example: a policy scoped to five workspaces of 50 assets each counts 250 assets. Expect admin time in three portals to set up and maintain the app credential.

## Scope

- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. Platform: Web.
- **Item types scanned:** Dashboard, Report, DataExploration, DataPipeline, KQLQuerySet, Lakehouse, Notebook, SQLAnalyticsEndpoint and Warehouse.
- **Default coverage:** the top 100 Fabric workspaces by usage, weekly. Custom assessments cover chosen users or workspaces. Custom results expire after 30 days, and a duplicate is needed to see them again.
- **Roles:**
  - Cloud Application Administrator, Application Administrator or Privileged Role Administrator registers the Entra app and adds it to the group.
  - A Fabric administrator sets the tenant settings.
  - Microsoft Entra Compliance Administrator, Microsoft Entra Global Administrator or the Microsoft Purview Compliance Administrator role group can create assessments.
  - View-only roles, such as the Data Security Viewers role group, can view them.
- **Out of scope:** item-level scanning and remediation, which applies to Microsoft 365 only.

## Governance guidance

### Before rollout
- Decide with the Fabric administrator whether an Entra app may hold read access to everything Fabric's admin APIs return, including user names and emails.
- Create a dedicated security group that contains only the DSPM app, so no other service principal gains admin API access through these tenant settings.
- Choose federated credentials over a client secret. If a secret is used, record its expiry and who rotates it.
- Confirm which staff need to create assessments and add them to the Microsoft Purview Compliance Administrator role group. Use a view-only role group for staff who only read results.

### At rollout
- Turn on **Service principals can access read-only admin APIs** and **Service principals can access admin APIs used for updates**, each applied to the dedicated group only. Allow up to 15 minutes for the change to take effect.
- Select **Set config** on the Fabric tab, enter the app details, and run **Test connection** before saving.
- Wait at least 48 hours, then check the first default assessment before running custom assessments on sensitive workspaces.

### After rollout
- Review the weekly default assessment for items accessible to the whole organisation or externally, and agree remediation with workspace owners.
- Estimate pay-as-you-go asset counts before you scope a DLP policy to Fabric workspaces from the **Protect** tab.
- Check the membership of the security group and the scope of both tenant settings on a schedule, so the group never grows beyond the DSPM app.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether DSPM connects to Fabric and runs the weekly default assessment</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Entra app's Application (client) ID and a federated credential or client secret. Nothing is shown until this is saved.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>DSPM › Discover › Data risk assessments › Fabric › Set config <a href="https://learn.microsoft.com/purview/data-security-posture-management-oversharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which service principals can call Fabric read-only admin APIs</strong><br><small>Tenant</small><br><small class="controls__note">Fabric administrator. Apply to Specific security groups. The request body sets enabled and enabledSecurityGroups.</small></td><td data-label="Admin UI"><strong>Fabric admin portal</strong><br>Tenant settings › Admin API settings › Service principals can access read-only admin APIs <a href="https://learn.microsoft.com/purview/dspm-for-ai-considerations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update</code> <a href="https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which service principals can call Fabric admin APIs used for updates</strong><br><small>Tenant</small><br><small class="controls__note">Fabric administrator. Required for Fabric data risk assessments. The request body sets enabled and enabledSecurityGroups.</small></td><td data-label="Admin UI"><strong>Fabric admin portal</strong><br>Tenant settings › Admin API settings › Service principals can access admin APIs used for updates <a href="https://learn.microsoft.com/purview/dspm-for-ai-considerations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update</code> <a href="https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can create and view data risk assessments (Purview role-group membership)</strong><br><small>Tenant</small><br><small class="controls__note">The Microsoft Purview Compliance Administrator role group can create assessments. View-only groups such as Data Security Viewers can view them. Needs the Role Management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The two Fabric tenant settings are the real gate. Without them, **Set config** cannot connect, and turning either off closes DSPM's access. They are tenant-wide Fabric settings, so check what else depends on the same group before you change them.
- Fabric's own documentation places tenant settings under **OneLake catalog** > **Govern** > **Configurations** > **Tenant settings**. During the regional rollout of that route, use **Settings** (gear) > **Admin portal** > **Tenant settings**. The Purview page gives the route as Fabric admin portal > Tenant settings > Admin API settings.
- The Fabric Update Tenant Setting API needs a Fabric administrator or a service principal. It is limited to 25 requests per minute.
- Microsoft Learn documents no API or PowerShell for creating data risk assessments or for the **Set config** connection at the time of writing (November 2026).

## Open questions

- Which update operations does DSPM perform through **Service principals can access admin APIs used for updates**, and can Fabric scanning run with the read-only setting alone? Watch the DSPM considerations page.
- What happens to the weekly default assessment when the client secret expires or the app leaves the security group? Is an alert raised?
- Which licence covers Fabric data risk assessments in the current DSPM? Watch the Purview service description.
- Will item-level scanning and remediation, available today for SharePoint, extend to Fabric items?
- The roadmap description calls DSPM a preview while the record says General Availability. Which applies to the Fabric tab?

<!-- rationale
risk: Medium. Setting it up gives an Entra app read access to everything Fabric's admin APIs return, including user names and emails, plus the admin APIs used for updates. Nothing is scanned until an administrator does this.
cost: Low. The known cost is admin time across Purview, Entra and Fabric. Microsoft publishes no licence or meter for this feature. DLP policies created as remediation can add pay-as-you-go charges for Fabric items.
impact: Low. Only compliance, security and Fabric administrators see the Fabric tab. Fabric users notice only if remediation changes labels or access.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: This gives Purview teams their first view inside Fabric for oversharing. | Found: Searched: 'Purview Fabric data risk assessments first oversharing visibility history'; read the oversharing page and classic DSPM for AI excerpts. They describe Fabric assessments, not an absence of all earlier Fabric oversharing visibility. | Fix: Replace 'This gives Purview teams their first view inside Fabric for oversharing' with 'This gives Purview teams a view of potential oversharing in Fabric workspaces'.
- [unsupported, major] Risk assessment: Change & support / behaviour: A credential that expires or a group membership that changes will break the connection. | Found: Searched: 'Fabric DSPM data risk assessment disable updates tenant setting expired secret notification alert automatic remediation'; read prerequisites and oversharing. Neither specifies connection-failure behaviour, and not every membership change removes the app's access. | Fix: Replace the sentence with 'Plan to maintain the app credential and its membership in the allowed security group.' Keep the question about expiry and removal in Open questions.
- [unsupported, blocker] Governance controls: first bullet / applicability: Turning either Fabric tenant setting off closes DSPM's access. | Found: Searched: 'Fabric DSPM data risk assessment disable updates tenant setting expired secret notification alert automatic remediation'; read Admin API tenant settings, prerequisites and oversharing. These state prerequisites, not complete access revocation by either setting. | Fix: Replace 'Without them, Set config cannot connect, and turning either off closes DSPM's access' with 'Microsoft documents both settings as prerequisites for Fabric data risk assessments'. Do not promise that disabling one revokes access granted through the other.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] rationale: impact / role: Only compliance, security and Fabric administrators see the Fabric tab. | Found: Roles and role groups that can view-only in Data Security Posture Management: ... Data Security Viewers role group and Data Security Viewer role ... AI Administrator role from Entra ... View data risk assessments | ✓ | ✓ | ✓ | ✓ | ✓ | Fix: Replace 'Only compliance, security and Fabric administrators see the Fabric tab' with 'The impact is concentrated on staff who create or view assessments'. The documented viewers include view-only roles, not just administrators. | Source: https://learn.microsoft.com/purview/data-security-posture-management-permissions
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: The security-group membership control named in the checklist is represented in the controls table. | Found: Create a dedicated security group that contains only the DSPM app ... Check the membership of the security group ... The table has Fabric tenant-setting scope rows, but no Entra group-membership row. | Fix: The Before rollout group-creation bullet and After rollout group-membership check have no Entra membership row. Remove the group-creation checklist bullet and narrow the After rollout bullet to 'Check the scope of both tenant settings on a schedule, so they remain restricted to the dedicated DSPM group'. Keep the group prerequisite in What's changing.
- [contradicted, minor] Governance guidance: After rollout / consistency: The Fabric DLP policy scoping control named in the checklist is represented in the controls table. | Found: Estimate pay-as-you-go asset counts before you scope a DLP policy to Fabric workspaces from the Protect tab. ... The table has no DLP policy row. | Fix: Narrow the checklist bullet to 'Estimate potential remediation costs using the Fabric asset-counting example in Cost and licensing'. Do not add a control row without independently verified paths and automation.
-->
