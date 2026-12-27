---
title: "Microsoft Purview DSPM: item-level investigation and remediation of overshared SharePoint items in data risk assessments (Worldwide)"
slug: "microsoft-purview-dspm-data-risk-assessments-item-level-investigation-and-remediati-523202"
roadmapId: 523202
topic: "governance"
products: ["Microsoft Purview"]
summary: "In the Worldwide cloud, custom data risk assessments in Purview DSPM can list overshared SharePoint items and resolve, notify, label or remove sharing links. It needs an admin-registered Entra app with Graph write permissions."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's DSPM (classic) get-started page states that DSPM needs a Microsoft 365 E5 or Microsoft Purview Suite licence; the current DSPM prerequisites page asks for a supporting licence as set out in the Purview service description. No licence or charge specific to item-level scanning is published."
audiences: ["compliance","security","m365-admin","service-owner"]
tags: ["purview","dspm","oversharing","sharepoint","sharing","sensitivity-labels","role-groups","service-principal","microsoft-graph"]
sources:
  - title: "Prevent oversharing with data risk assessments from Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-oversharing"
    kind: "learn"
  - title: "Considerations for DSPM for AI to manage data security and compliance protections for AI interactions - (classic)"
    url: "https://learn.microsoft.com/purview/dspm-for-ai-considerations"
    kind: "learn"
  - title: "Considerations for Microsoft Purview Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-considerations"
    kind: "learn"
  - title: "Get started with Data Security Posture Management - (classic)"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-get-started"
    kind: "learn"
  - title: "Permissions for Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-permissions"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Configure app permissions for a web API"
    url: "https://learn.microsoft.com/entra/identity-platform/quickstart-configure-app-access-web-apis"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 523202"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523202"
    kind: "roadmap"
  - title: "Whether item-level scanning and remediation can run: the Graph application permissions of the DSPM app (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/serviceprincipal-post-approleassignedto"
    kind: "learn"
  - title: "Who can create data risk assessments (Compliance Administrator role group membership) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Who can create data risk assessments (Compliance Administrator role group membership) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-dspm-data-risk-assessments-item-level-investigation-and-remediation","microsoft-purview-dspm-new-microsoft-purview-data-security-posture-management-experience","sensitivity-labels","role-groups"]
controls:
  - governs: "Whether item-level scanning and remediation can run: the Graph application permissions of the DSPM app"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > App registrations > app > API permissions > Add a permission > Microsoft Graph > Application permissions > Select permissions > permission"
      docs: "https://learn.microsoft.com/entra/identity-platform/quickstart-configure-app-access-web-apis"
    api:
      kind: "graph"
      call: "POST /v1.0/servicePrincipals/{id}/appRoleAssignedTo"
      docs: "https://learn.microsoft.com/graph/api/serviceprincipal-post-approleassignedto"
    note: "Registering the app needs Cloud Application Administrator, Application Administrator or Privileged Role Administrator. The request body sets appRoleId, principalId (the DSPM app's service principal) and resourceId."
  - governs: "Running an item-level scan in a custom data risk assessment"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "DSPM > Discover > Data risk assessments > Create custom assessment > Scan level > Item-level"
      docs: "https://learn.microsoft.com/purview/data-security-posture-management-oversharing"
    api: null
    note: "Then select Authenticate to give the Entra app details. SharePoint sites only, up to 10 sites."
  - governs: "Who can create data risk assessments (Compliance Administrator role group membership)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The DSPM permissions page also lists the Entra Compliance Administrator and Global Administrator roles as able to create assessments."
  - governs: "Who can view file details in data risk assessments (Content Explorer role groups)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Role groups named on the DSPM permissions page: Content Explorer Content Viewer and Content Explorer List Viewer."
  - governs: "Setting to disable individual remediation actions such as Remove sharing link"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-25T23:15:06"
changes:
  - date: "2026-11-29"
    note: "New briefing for the Worldwide roadmap item: item-level scanning and remediation in DSPM custom data risk assessments, its Entra app prerequisite, limits, roles and licensing."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 88
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "acc365fee72f71a2e860f7f9a8b40d6f"
---

## What's changing

Custom data risk assessments in Microsoft Purview Data Security Posture Management (DSPM) can scan individual SharePoint items, show which ones are potentially overshared, and let an administrator act on selected items from the assessment. Microsoft Learn documents that the scan flags an item as potentially overshared when it has a sharing link for external or anonymous users, and shows any applied sensitivity label and the owner of each item.

Item-level scanning is an option in a custom assessment, not in the default weekly assessment. The [data risk assessments page](https://learn.microsoft.com/purview/data-security-posture-management-oversharing) says Microsoft 365 custom assessments "optionally support item-level scanning with remediation actions when you complete a one-time authentication process", which needs a registered Microsoft Entra application. Findings appear on the **Potentially overshared items** tab, with four actions: **Resolve** (for an item you decide is not at risk), **Apply sensitivity label**, **Notify** (a non-customisable email to the site owner) and **Remove sharing link**. The site owner's email links to the SharePoint site and to a read-only view in the Microsoft Purview portal that shows only items and sites they own.

The roadmap record lists this item (523202) as Launched, for the Worldwide (Standard Multi-Tenant) cloud on the web, with release phases General Availability and Preview, a preview date of November CY2025 and a target of March CY2026. Microsoft lists the same feature for GCC, GCC High and DoD under roadmap item 557557 (target April CY2026). The Learn page does not distinguish between clouds.

## Why it matters

The assessment can apply labels and delete sharing links on selected SharePoint items. To do that, the tenant registers an Entra app holding Microsoft Graph application permissions that include Files.ReadWrite.All and Sites.ReadWrite.All, protected by a client secret. That app, and whoever holds its secret, becomes part of the tenant's attack surface whether or not anyone runs another assessment.

Item-level scanning is not available until an administrator completes the one-time authentication with that app and chooses **Item-level** in a custom assessment. For tenants with external or anonymous sharing links on sensitive SharePoint sites, it gives a direct way to find and close those links, within a limit of 10 sites per item-level scan.

## Risk assessment

**Data exposure**
- The scan surfaces owners, labels and sharing-link details for up to 10 SharePoint sites to whoever can view the assessment. Viewing file details needs the Content Explorer Content Viewer or Content Explorer List Viewer role group, so control membership of those groups.
- Exported results (Excel, CSV, JSON or TSV) leave the portal's access controls; treat exports as sensitive.

**Security & identity**
- The Entra app needs six Graph application permissions, including Files.ReadWrite.All and Sites.ReadWrite.All, with admin consent and a client secret that is shown only once. Treat the secret as a high-value credential and record where it is stored.
- Creating the app needs Cloud Application Administrator, Application Administrator or Privileged Role Administrator in Microsoft Entra.

**Autonomy & actions**
- The roadmap item describes remediation of selected items, so each action follows an administrator's choice in the assessment.
- **Remove sharing link** removes the link, and Microsoft says to use it sparingly because it could stop legitimate access; the site or item owner then has to set a less permissive link.

**Change & support**
- Site owners receive an email whose text cannot be customised. Expect questions to the help desk unless owners are told first.
- Users who lose a link will report broken access; the fix sits with the item owner, not with Purview.

## Cost and licensing

- **Licence.** Microsoft's [DSPM (classic) get-started page](https://learn.microsoft.com/purview/data-security-posture-management-get-started) states: "To access and use DSPM, you need a Microsoft 365 E5 or Microsoft Purview Suite (formerly known as Microsoft 365 E5 Compliance) license." The [current DSPM prerequisites](https://learn.microsoft.com/purview/data-security-posture-management-considerations) ask for "a supporting license for this Microsoft Purview solution" and point to the Microsoft Purview service description, which says any user benefiting from the service requires a licence and gives as examples users with a Purview role assigned in the portal and the owners or members of SharePoint sites where a Purview feature is used.
- **Meter.** The [Purview billing models page](https://learn.microsoft.com/purview/purview-billing-models) does not list data risk assessments among its pay-as-you-go capabilities at the time of writing (November 2026). It does list on-demand classification of SharePoint and OneDrive content, which the default assessment's **Identify** tab offers to start; that is a separate action from item-level scanning.
- **Indirect costs.** Admin time to register and look after the Entra app and its secret, to work through findings before each assessment's 30-day expiry, and support time when removed links break access.
- **Not yet published.** Any licence or price specific to item-level investigation and remediation.

## Scope

- **Content.** SharePoint sites only: item-level scanning applies to Microsoft 365 and is "currently restricted to SharePoint sites"; OneDrive is not currently supported.
- **Limits.** A current maximum of 10 SharePoint sites for item-level scanning, and a maximum of 200,000 items per location. Results take at least 48 hours to appear after a custom assessment runs, and expire after 30 days; duplicate the assessment to rerun it.
- **Roles.** Microsoft Entra Compliance Administrator, Microsoft Entra Global Administrator and the Microsoft Purview Compliance Administrator role group can create data risk assessments. Viewing file details needs Content Explorer Content Viewer or Content Explorer List Viewer.
- **Prerequisite.** An Entra app registered for accounts in this organisational directory only, with Graph application permissions Application.Read.All, Directory.Read.All, Files.ReadWrite.All, SensitivityLabels.Read.All, Sites.ReadWrite.All and User.Read.All, admin consent and a client secret.
- **Clouds and platform.** The roadmap record lists Worldwide (Standard Multi-Tenant), on the web. GCC, GCC High and DoD are covered by roadmap item 557557.

## Governance guidance

### Before rollout
- Decide whether the tenant will run item-level assessments at all, since the prerequisite is an app with Files.ReadWrite.All and Sites.ReadWrite.All application permissions.
- Register the Entra app with the six documented Graph application permissions, using a Cloud Application Administrator, Application Administrator or Privileged Role Administrator, and grant admin consent.
- Record who holds the client secret and where it is kept; it is shown only once.
- Limit membership of the Compliance Administrator and Content Explorer role groups to the people who will run and review assessments.
- Tell the owners of the sites you plan to scan that they may receive a Purview email about overshared items.

### At rollout
- Create a custom assessment in DSPM, select **Item-level** on the **Scan level** page and choose no more than 10 SharePoint sites.
- Export results before the 30-day expiry if you need a record of what was found.

### After rollout
- Duplicate the assessment to rerun it after 30 days and check whether flagged links have been closed.
- Review the DSPM app's Graph application permissions in the Entra admin center on a schedule.
- Review Compliance Administrator and Content Explorer role group membership when assessment owners change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether item-level scanning and remediation can run: the Graph application permissions of the DSPM app</strong><br><small>App</small><br><small class="controls__note">Registering the app needs Cloud Application Administrator, Application Administrator or Privileged Role Administrator. The request body sets appRoleId, principalId (the DSPM app's service principal) and resourceId.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › App registrations › app › API permissions › Add a permission › Microsoft Graph › Application permissions › Select permissions › permission <a href="https://learn.microsoft.com/entra/identity-platform/quickstart-configure-app-access-web-apis" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/servicePrincipals/{id}/appRoleAssignedTo</code> <a href="https://learn.microsoft.com/graph/api/serviceprincipal-post-approleassignedto" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Running an item-level scan in a custom data risk assessment</strong><br><small>Tenant</small><br><small class="controls__note">Then select Authenticate to give the Entra app details. SharePoint sites only, up to 10 sites.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>DSPM › Discover › Data risk assessments › Create custom assessment › Scan level › Item-level <a href="https://learn.microsoft.com/purview/data-security-posture-management-oversharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create data risk assessments (Compliance Administrator role group membership)</strong><br><small>User</small><br><small class="controls__note">The DSPM permissions page also lists the Entra Compliance Administrator and Global Administrator roles as able to create assessments.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can view file details in data risk assessments (Content Explorer role groups)</strong><br><small>User</small><br><small class="controls__note">Role groups named on the DSPM permissions page: Content Explorer Content Viewer and Content Explorer List Viewer.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting to disable individual remediation actions such as Remove sharing link</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The Entra app is the gate for this feature: item-level scanning and its remediation actions need the one-time authentication with it. Its permissions are set in Microsoft Entra, not in Purview.
- The DSPM permissions page lists who can create and view data risk assessments; it does not list remediation actions as separate activities, so it does not say whether a view-only role can take them.
- Microsoft Learn documents no setting that turns off individual remediation actions, such as **Remove sharing link**, and no PowerShell or Graph operation for data risk assessments, at the time of writing (November 2026).
- Adding role-group members in the portal needs an admin account assigned the Role management role.

## Open questions

- Which audit activities record **Resolve**, **Notify**, **Apply sensitivity label** and **Remove sharing link**, and do they show the administrator or the Entra app as the actor? Watch the Purview audit log activities page.
- Which roles can take remediation actions, as distinct from creating or viewing an assessment? Watch the DSPM permissions page.
- Can the item-level app authenticate with a certificate or federated credential instead of a client secret, as Fabric assessments can with Federated Credentials? Watch the DSPM prerequisites page.
- Will the 10-site limit and the OneDrive exclusion be lifted? Watch Message center and roadmap item 523202.

<!-- rationale
risk: Medium. Nothing runs until an admin registers an Entra app, but that app needs Files.ReadWrite.All and Sites.ReadWrite.All application permissions and a client secret, and Remove sharing link can cut off legitimate access.
cost: Low. DSPM needs Microsoft 365 E5 or Microsoft Purview Suite; Microsoft publishes no separate meter for item-level scanning, so the known cost is admin time to set up the app and work through findings.
impact: Low. Compliance administrators use it; owners of the up to 10 scanned sites may get a notification email, and people relying on a removed sharing link lose that route to the item.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Clouds and platform / record: Microsoft lists the same feature for GCC, GCC High and DoD under roadmap item 557557. | Found: 557557: "title": "Microsoft Purview: DSPM data risk assessments: item-level investigation & remediation"; "clouds": ["GCC", "GCC High", "DoD"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=557557 to sources for the government-cloud statement.
- [supported, minor] What's changing: government-cloud target / record: Roadmap item 557557 has a target of April CY2026. | Found: 557557: "targetDate": "April CY2026" | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=557557 for the April CY2026 target; the source addition for the government-cloud statement also resolves this finding.
- [supported, minor] Scope: Limits / behaviour: The assessment limit is 200,000 items per location. | Found: A maximum of 200,000 items per location, which applies to both a custom data risk assessment and a default data risk assessment. The count of files reported might not be accurate when there are more than 100,000 files per location. | Fix: Add after the 200,000-item limit: 'The count of files reported might not be accurate when there are more than 100,000 files per location.' This qualification is documented at https://learn.microsoft.com/purview/data-security-posture-management-oversharing. | Source: https://learn.microsoft.com/purview/data-security-posture-management-oversharing
- [supported, minor] Governance guidance: Before rollout, app setup and admin consent / role: The DSPM setup instructions associate the three app-registration roles with configuring the required app and granting tenant admin consent. | Found: You must have one of the following Entra roles to create and configure the required registered app: Cloud Application Administrator; Application Administrator; Privileged Role Administrator ... Grant admin consent for your tenant | Fix: Retain the registration-role list, but add: 'The DSPM prerequisite page lists those three roles for setup; Entra consent guidance excludes Microsoft Graph application permissions from Cloud Application Administrator and Application Administrator consent powers. Use Privileged Role Administrator to grant these permissions.' Cite https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent, which states this exception. | Source: https://learn.microsoft.com/purview/dspm-for-ai-considerations
-->
