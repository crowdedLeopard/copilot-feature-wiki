---
title: "Viva Learning: private SharePoint-hosted thumbnails for SAP SuccessFactors courses"
slug: "microsoft-viva-viva-learning-private-thumbnail-using-sharepoint-links-for-courses"
roadmapId: 357562
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to let Viva Learning show course thumbnails stored behind private SharePoint links for courses from SAP SuccessFactors. Only tenants using the integration are affected; no admin action is documented yet."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2025"
previewDate: "July CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states that a Viva Suite or Viva Learning licence is required to set up the SAP SuccessFactors integration. No licence or price specific to private thumbnails is published."
audiences: ["service-owner","m365-admin"]
tags: ["viva-learning","sap-successfactors","sharepoint","integration"]
sources:
  - title: "Microsoft 365 Roadmap 357562"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=357562"
    kind: "roadmap"
  - title: "Overview of SAP SuccessFactors"
    url: "https://learn.microsoft.com/viva/learning/sfsf-introduction"
    kind: "learn"
  - title: "Add SAP SuccessFactors as a content source"
    url: "https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source"
    kind: "learn"
  - title: "Manage permissions for SAP SuccessFactors"
    url: "https://learn.microsoft.com/viva/learning/sfsf-manage-permissions"
    kind: "learn"
  - title: "Set up Microsoft Viva Learning in the Teams admin center"
    url: "https://learn.microsoft.com/viva/learning/set-up-viva-learning"
    kind: "learn"
  - title: "Manage providers in Viva Learning"
    url: "https://learn.microsoft.com/viva/learning/use-tabs"
    kind: "learn"
  - title: "Use the employee learning API to integrate with Viva Learning"
    url: "https://learn.microsoft.com/graph/api/resources/viva-learning-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "SharePoint in Viva Learning Frequently Asked Questions"
    url: "https://learn.microsoft.com/viva/learning/sharepoint-faq"
    kind: "learn"
  - title: "Manage content sources for Viva Learning"
    url: "https://learn.microsoft.com/viva/learning/content-sources-365-admin-center"
    kind: "learn"
  - title: "Who holds Knowledge Administrator and can manage Viva Learning providers (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "IT Admins - Overview of external collaboration options in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/external-guest-access?view=o365-worldwide#unauthenticated-file-and-folder-access"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-learning-custom-user-mapping-for-successfactors-integration","microsoft-viva-viva-learning-notification-settings"]
controls:
  - governs: "Whether SAP SuccessFactors courses are ingested into Viva Learning"
    scope: "tenant"
    ui:
      surface: "Viva Learning app (Admin tab)"
      path: "Admin > Manage Providers > Add Provider > SAP SuccessFactors"
      docs: "https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source"
    api: null
    note: "Global Admin or Knowledge Admin role; Viva Suite or Viva Learning licence. Governs the integration, not thumbnails. The Graph employee learning API is documented for providers that push content, not this integration."
  - governs: "Who holds Knowledge Administrator and can manage Viva Learning providers"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Roles > Role assignments > Microsoft Entra ID > Knowledge Administrator > Assigned admins > Add"
      docs: "https://learn.microsoft.com/viva/learning/content-sources-365-admin-center"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "The Microsoft 365 admin center instructions specify a global administrator; the Microsoft Entra role-assignment guidance specifies at least Privileged Role Administrator."
  - governs: "Tenant-wide switch for private SharePoint thumbnails on SuccessFactors courses"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-10"
roadmapModified: "2025-05-27T23:15:03"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned private SharePoint-hosted thumbnails for SuccessFactors courses, against Learn's current public-URL guidance."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: the public image URL is now described as Microsoft's recommendation, not a requirement; the private-thumbnail setup is stated as not yet documented; role-assignment prerequisites narrowed; two checklist items without controls removed."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 40
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6b6085c0ebee41d9f174c1c885aec034"
---

## What's changing

Microsoft plans to let Viva Learning display course thumbnails that are stored in SharePoint and reached through private (non-public) SharePoint links, for courses hosted in SAP SuccessFactors. The roadmap item states: "Private thumbnail using SharePoint links for courses hosted at SuccessFactors can be displayed at Viva Learning." Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Today's documented behaviour is different. The [SAP SuccessFactors overview](https://learn.microsoft.com/viva/learning/sfsf-introduction) says that images hosted or uploaded in SuccessFactors as part of the "Image" property are not part of the SuccessFactors data extract package, so Viva Learning cannot display them, and gives as best practice a publicly accessible URL in the "Image URL:" property. The feature therefore appears aimed at organisations that do not want course images on publicly reachable URLs. Microsoft has not stated whether it is on by default or needs configuring, nor how Viva Learning will authorise access to a private SharePoint image.

The roadmap record lists the item as **In development**, with preview and general availability both targeted for **July CY2025**, Worldwide (Standard Multi-Tenant) only, on Desktop. That target has passed while the status is still In development, and at the time of writing (December 2026) Microsoft Learn still describes the public-URL approach. The record was last modified on 27 May 2025.

## Why it matters

For tenants that integrate SuccessFactors with Viva Learning, Microsoft currently recommends a publicly accessible URL in the course image property. That is a small but real exposure: anything put on a public URL can be fetched by anyone who has the link. Being able to keep images in SharePoint behind organisational permissions removes the need for public hosting, but it also means that someone has to decide which SharePoint site holds the images and who can read them.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, so there is nothing documented to configure today. Treat it as an option to evaluate with the SuccessFactors learning administrators once Microsoft documents it.

## Risk assessment

**Data exposure**
- The feature concerns thumbnail images, not course content or learner records. Its main effect, in the wiki's view, is to allow images now on public URLs to move behind SharePoint permissions. Microsoft has not documented whose permissions apply when a learner's card loads a private image, so confirm that before moving images that are themselves sensitive.

**Security & identity**
- How Viva Learning authenticates to the SharePoint link is not yet documented. Confirm which identity reads the image before restricting the SharePoint library, or learners may see blank cards.

**Autonomy & actions**
- No change: the feature displays an image and takes no action.

**Change & support**
- The current course image URL is a property in SuccessFactors; Microsoft has not yet documented the setup procedure for private SharePoint thumbnails. Expect support tickets about missing thumbnails if images are moved to SharePoint before the feature reaches the tenant, since Learn still documents public URLs as the working approach.

## Cost and licensing

- **Licence:** the [Manage permissions for SAP SuccessFactors](https://learn.microsoft.com/viva/learning/sfsf-manage-permissions) page states that a Viva Suite or Viva Learning licence is required to set up the SAP SuccessFactors integration, and the [SuccessFactors overview](https://learn.microsoft.com/viva/learning/sfsf-introduction) describes the integration as available to organisations with a Viva Learning Premium licence. The [set-up page](https://learn.microsoft.com/viva/learning/set-up-viva-learning) says Microsoft 365 or Office 365 Enterprise subscriptions include Viva Learning with basic features and premium features need a Viva Learning or Viva Suite licence. This feature sits inside that integration.
- **Meter:** no meter is documented for this feature at the time of writing.
- **Indirect costs:** time for SuccessFactors content owners to upload images to SharePoint and update course image links, plus SharePoint storage for the images.
- **Not yet published:** any licence, price or condition specific to private thumbnails.

## Scope

- **Who:** tenants that have configured SAP SuccessFactors as a provider in Viva Learning, and their learners.
- **Licences:** the SuccessFactors integration requires a Viva Suite or Viva Learning licence.
- **Roles:** adding a provider in Viva Learning requires the Global Admin or Knowledge Admin role; knowledge managers have read-only access to Manage Providers. The image URL is a property of the course in SuccessFactors, where learning administrators manage learning content.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop, as the roadmap record lists.
- **Rollout:** preview and general availability both targeted for July CY2025; status In development. The SuccessFactors page states that synchronisation occurs twice a day.

## Governance guidance

### Before rollout
- Confirm with the SuccessFactors learning administrators whether any course images are currently on publicly accessible URLs, as Learn's best practice describes.
- Check who holds the Knowledge Administrator role, since it can add, edit or delete the SuccessFactors provider in Viva Learning.
- Watch the roadmap item and Message center for documentation of how private SharePoint links are authorised.

### At rollout
- Test one course with an image in a SharePoint library that learners can read, and one they cannot, before moving the catalogue.

### After rollout
- Retire the public copies of course images once the SharePoint-hosted versions display correctly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether SAP SuccessFactors courses are ingested into Viva Learning</strong><br><small>Tenant</small><br><small class="controls__note">Global Admin or Knowledge Admin role; Viva Suite or Viva Learning licence. Governs the integration, not thumbnails. The Graph employee learning API is documented for providers that push content, not this integration.</small></td><td data-label="Admin UI"><strong>Viva Learning app (Admin tab)</strong><br>Admin › Manage Providers › Add Provider › SAP SuccessFactors <a href="https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds Knowledge Administrator and can manage Viva Learning providers</strong><br><small>Tenant</small><br><small class="controls__note">The Microsoft 365 admin center instructions specify a global administrator; the Microsoft Entra role-assignment guidance specifies at least Privileged Role Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Roles › Role assignments › Microsoft Entra ID › Knowledge Administrator › Assigned admins › Add <a href="https://learn.microsoft.com/viva/learning/content-sources-365-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for private SharePoint thumbnails on SuccessFactors courses</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting for private thumbnails is documented at the time of writing (December 2026): Microsoft Learn describes the SuccessFactors course image as an "Image URL:" property set in SuccessFactors. Microsoft Learn documents the Microsoft Graph employee learning API for apps that register a provider and push content into Viva Learning, and does not describe it as configuring the out-of-the-box SuccessFactors integration, which Viva Learning pulls from the LMS. The [Microsoft 365 admin center instructions](https://learn.microsoft.com/viva/learning/content-sources-365-admin-center) specify a global administrator; the [Microsoft Entra role-assignment guidance](https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal) specifies at least Privileged Role Administrator.

## Open questions

- Will private thumbnails be on for every tenant with the SuccessFactors integration, or need a setting? Watch Message center and the [SuccessFactors overview](https://learn.microsoft.com/viva/learning/sfsf-introduction).
- Whose permissions does Viva Learning use to read a private SharePoint image: the learner's or a service identity?
- Do the existing 16:9 and other image rules apply to SharePoint-hosted SuccessFactors thumbnails?
- With the July CY2025 target passed and the item still In development, when will it reach preview?

<!-- rationale
risk: Low. The roadmap describes only the display of thumbnail images for SuccessFactors courses in Viva Learning, though Microsoft has not described how private links are authorised.
cost: Low. The SuccessFactors integration already needs a Viva Learning or Viva Suite licence; the known cost is the time to move course images to SharePoint. Nothing specific to this feature is published.
impact: Low. Only tenants that run the SAP SuccessFactors integration are affected, and learners notice a course image rather than a change in behaviour.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: first table row / admin-path: Viva Learning Admin > Manage Providers > Add Provider > SAP SuccessFactors leads into integration setup. | Found: Go to the Admin tab in Viva Learning and select Manage Providers. Select Add Provider. Select SAP SuccessFactors from the Provider list and select Next. | Fix: The route correctly starts setup but stops before its configuration pages. Extend controls[0].ui.path and the rendered route to 'Admin > Manage Providers > Add Provider > SAP SuccessFactors > SuccessFactors API Configuration > Create PGP Keys > Configure SuccessFactors', as documented at https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source. | Source: https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source
- [supported, minor] controls[1].api; Governance controls: second table row / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a Microsoft Entra directory role. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments {"@odata.type":"#microsoft.graph.unifiedRoleAssignment","principalId":"<Object ID of user or group>","roleDefinitionId":"<ID of role definition>","directoryScopeId":"/"} | Fix: Keep the call unchanged. Append to controls[1].note and the rendered note: 'The request body sets principalId to the assignee object ID, roleDefinitionId to the Knowledge Administrator role definition ID, and directoryScopeId to "/" for tenant scope.' These properties are documented at https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
-->
