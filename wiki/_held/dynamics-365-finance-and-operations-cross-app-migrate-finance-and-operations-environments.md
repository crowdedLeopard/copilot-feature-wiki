---
title: "Dynamics 365 finance and operations: migrate environments from Lifecycle Services to Power Platform admin center"
slug: "dynamics-365-finance-and-operations-cross-app-migrate-finance-and-operations-environments"
roadmapId: 573244
topic: "power-platform"
products: ["Dynamics 365 Finance","Dynamics 365 Supply Chain Management","Dynamics 365 Project Operations","Dynamics 365 Commerce","Microsoft Dataverse","Dynamics 365 Finance and Operations cross-app","Microsoft Power Platform governance and administration"]
summary: "Self-service migration moves management of a finance and operations apps environment from Lifecycle Services to the Power Platform admin center. It is one-way and causes downtime, and an administrator starts it per environment."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "September CY2026"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Finance and operations apps require appropriate product subscription licences, such as Dynamics 365 Finance or Dynamics 365 Supply Chain Management. No migration-specific licence or migration price is published as of November 2026. After migration the environment consumes Power Platform capacity."
audiences: ["power-platform-admin","service-owner","change-adoption"]
tags: ["dynamics-365","finance-and-operations","lifecycle-services","migration","power-platform-admin-center","power-platform"]
sources:
  - title: "Microsoft 365 Roadmap 573244"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573244"
    kind: "roadmap"
  - title: "Migrate finance and operations environments from Lifecycle Services to Power Platform admin center (preview)"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center"
    kind: "learn"
  - title: "Overview of unified admin experience for finance and operations apps"
    url: "https://learn.microsoft.com/power-platform/admin/unified-experience/finance-operations-apps-overview"
    kind: "learn"
  - title: "Finance and operations storage capacity"
    url: "https://learn.microsoft.com/power-platform/admin/finance-operations-storage-capacity"
    kind: "learn"
  - title: "Enable Power Platform integration"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/enable-power-platform-integration"
    kind: "learn"
  - title: "Stay compliant with user licensing requirements"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/stay-compliant-user-license-requirement"
    kind: "learn"
  - title: "Tenant Capacity Details - Get Tenant Capacity Details"
    url: "https://learn.microsoft.com/rest/api/power-platform/licensing/tenant-capacity-details/get-tenant-capacity-details"
    kind: "docs"
videos: []
related: []
controls:
  - governs: "Starting the migration of a finance and operations environment to Power Platform admin center"
    scope: "environment"
    ui:
      surface: "Lifecycle Services"
      path: "project > Environments > environment > Full details > Power Platform migration (Preview) > Migrate to Power Platform Admin Center"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center"
    api: null
    note: "Public preview. One-way; performed per environment. The person must be an administrator of the linked Power Platform environment."
  - governs: "Finance and operations storage capacity that must be free before migration"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Capacity add-ons > Finance and Operations"
      docs: "https://learn.microsoft.com/power-platform/admin/finance-operations-storage-capacity"
    api:
      kind: "power-platform-api"
      call: "GET https://api.powerplatform.com/licensing/tenantCapacity?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/rest/api/power-platform/licensing/tenant-capacity-details/get-tenant-capacity-details"
    note: "Existing report. The API reports tenant capacity and consumption for FinOpsDatabase and FinOpsFile and availability through capacitySummary.finOpsStatus; it is not a migration control."
  - governs: "Whether a Power Platform environment is linked to the finance and operations environment (migration prerequisite)"
    scope: "environment"
    ui:
      surface: "Lifecycle Services"
      path: "project > Environments > environment > Full details > Power Platform migration (Preview) > Power Platform environment is linked"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center"
    api:
      kind: "rest"
      call: "GET [Organization URI]/api/data/v9.1/RetrieveFinanceAndOperationsIntegrationDetails"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/enable-power-platform-integration"
    note: "The Dataverse call verifies Power Platform integration status; it is not a migration control."
confidence: "medium"
created: "2026-11-17"
updated: "2026-11-25"
roadmapModified: "2026-10-01T23:00:07"
changes:
  - date: "2026-11-17"
    note: "New briefing: documents the Lifecycle Services to Power Platform admin center environment migration, its one-way and downtime effects, preview limits and prerequisites."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected the cost statement: the Learn migration page lists no licence and publishes no migration price, rather than stating there is no charge."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected the cost rating to medium and the licensing model to included, citing the finance and operations user licensing page and the capacity effect."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected: added the last-sandbox warning that production updates cannot be promoted until production is migrated; scope now says the prerequisites specify no project role; removed the unsupported access-review advice."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected: the finance and operations storage capacity row now lists the Power Platform API tenant capacity operation, and the absence now covers only an API for starting the migration."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-13"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 69
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "f151353a955e144ce5925454a940072f"
---

## What's changing

The self-service environment migration feature moves management of an existing finance and operations apps environment from Microsoft Dynamics Lifecycle Services to the Power Platform admin center. Migration is performed separately for each environment in a Lifecycle Services project, and it does not migrate the Lifecycle Services project itself.

Microsoft Learn describes the change as one to the control plane: environment metadata is updated across Microsoft services, the database is not moved and the environment infrastructure is not materially changed. Afterwards, the Power Platform admin center is the management experience for lifecycle operations such as copy, backup, restore, servicing, updates and monitoring, and Learn says to use Azure Pipelines and Power Platform deployment capabilities for application lifecycle management (ALM) and code deployment.

Migration is a one-way operation. After an environment is migrated, its management experience is read-only in Lifecycle Services, and Learn says you cannot move management back through a customer-initiated operation. The environment is unavailable during part of the migration: Learn advises planning for approximately 15 minutes of downtime for each Application Object Server (AOS) instance.

The Learn page is marked as prerelease and says the feature is in public preview. During public preview, Microsoft recommends migrating sandbox environments first and not using the feature for production environments. The roadmap item is "In development", with a preview date of September CY2026 and a target date of December CY2026 for general availability; both are Microsoft's targets, and the roadmap lists Worldwide (Standard Multi-Tenant) only.

## Why it matters

This is an opt-in change that rewires how an environment is operated, so the main decision is when to take it and in what order. The Learn steps start with an administrator selecting **Migrate to Power Platform Admin Center** and typing the environment name. If nobody acts, the documented steps do not start.

The cost of getting the order wrong falls on the team that runs deployments. After a sandbox is migrated, Lifecycle Services deployment and promotion workflows no longer manage it, so Azure Pipelines that produce Power Platform unified packages need to exist and be tested first. Keep at least one sandbox in Lifecycle Services until you are ready to migrate production; migrating the last sandbox while production remains there prevents promotion of updates, including custom code changes, to production until production is migrated. The roadmap lists Dynamics 365 Commerce among the products, yet the Learn page says environments that use Commerce functionality are not supported in public preview and that the prerequisite check does not detect Commerce usage, so that check falls to the administrator.

## Risk assessment

**Data exposure**

- Learn says the database is not moved and the infrastructure is not materially changed, so no new data location is documented. Check the overview page's statement that in Power Platform a backup is kept in the cloud and never downloaded as a SQL `.bak` or `.bacpac` file, and confirm whether any offline-copy process you rely on in Lifecycle Services still works.

**Security & identity**

- The person who starts the migration must be an administrator of the linked Power Platform environment, and the Lifecycle Services page checks this. Learn's fix for a failed check is to have an existing administrator assign an appropriate environment admin role.

**Autonomy & actions**

- The migration is started manually per environment and needs the environment name typed to confirm. Learn tells you not to start other lifecycle operations while it runs. The action cannot be reversed by a customer-initiated operation, so a wrong environment choice cannot be rolled back through Lifecycle Services.

**Change & support**

- Downtime is about 15 minutes per AOS instance, and environments with more AOS instances take longer.
- Cloud-hosted developer environments are not supported; Learn points to Unified Developer Environments or a downloadable virtual hard disk (VHD).
- A self-service production environment may show the migration action, but Learn does not recommend production migration during public preview.
- Commerce usage is not detected by the prerequisite check, so an environment that uses Commerce functionality can show all checks green and still be unsupported.

## Cost and licensing

Finance and operations apps require appropriate product subscription licences, such as Dynamics 365 Finance or Dynamics 365 Supply Chain Management, as the [user licensing requirements page](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/stay-compliant-user-license-requirement) states. The Learn migration page lists no licence among its prerequisites. No migration-specific licence or migration price is published as of November 2026. After migration the environment consumes Power Platform capacity.

After migration the environment consumes capacity under the Power Platform capacity model, and available database capacity is validated before migration, so a Power Platform storage capacity deficit has to be resolved first. The capacity page says to delete unneeded environments and data or buy more capacity if you have a deficit, and that exceeding storage entitlements currently does not affect the availability of the service. The migration page also says the Lifecycle Services environment slot is not returned or made available for another environment, and that future provisioning is based on available Power Platform capacity instead of Lifecycle Services slots.

Indirect costs are admin time, an out-of-hours maintenance window, and the work to build Unified Developer Environments and Azure Pipelines before migrating.

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform, with release phases General Availability and Preview. Learn lists self-service sandbox environments as supported and self-service production as possibly showing the action but not recommended during public preview. Cloud-hosted developer environments are not supported, and environments that use Dynamics 365 Commerce functionality are not supported during public preview.

Prerequisites on the Learn page: the environment is healthy with status **Deployed** in Lifecycle Services, it is linked to a Power Platform environment, any Power Platform storage capacity deficit is resolved, and the person starting the migration is an administrator of the linked Power Platform environment. The page says you do not have to enable dual-write to migrate. The migration prerequisites do not specify a Lifecycle Services project role.

## Governance guidance

### Before rollout

- List every environment in each Lifecycle Services project and identify any that use Dynamics 365 Commerce functionality, because the migration prerequisite check does not detect it.
- Review the Finance and Operations storage capacity report (see the controls table) and resolve any deficit, since database capacity is validated before migration.
- Confirm each candidate environment is in **Deployed** status and linked to a Power Platform environment, and confirm the person starting migration is an administrator of the linked environment.
- Deploy Unified Developer Environments and build and test Azure Pipelines that produce Power Platform unified packages before the first migration.

### At rollout

- Migrate a less critical sandbox first, from the **Power Platform migration (Preview)** section in Lifecycle Services, outside business hours.
- Reserve a maintenance window of about 15 minutes per AOS instance plus extra time, and tell users that the environment is unavailable and that migration cannot be reversed through Lifecycle Services.
- Keep the window open and avoid other lifecycle operations on the environment until **Migration status** shows **Migrated**.

### After rollout

- Validate sign-in, environment details, monitoring, backup, restore, copy and update operations in the Power Platform admin center, and deploy a validated customisation through the new Azure Pipelines process.
- Run an environment copy and validate the target before migrating further environments, and hold further migrations if validation finds an issue.
- Plan production last, and re-read the Learn page before then for the production recommendation. Keep at least one sandbox in Lifecycle Services until you are ready to migrate production; migrating the last sandbox while production remains there prevents promotion of updates, including custom code changes, to production until production is migrated.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Starting the migration of a finance and operations environment to Power Platform admin center</strong><br><small>Environment</small><br><small class="controls__note">Public preview. One-way; performed per environment. The person must be an administrator of the linked Power Platform environment.</small></td><td data-label="Admin UI"><strong>Lifecycle Services</strong><br>project › Environments › environment › Full details › Power Platform migration (Preview) › Migrate to Power Platform Admin Center <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Finance and operations storage capacity that must be free before migration</strong><br><small>Tenant</small><br><small class="controls__note">Existing report. The API reports tenant capacity and consumption for FinOpsDatabase and FinOpsFile and availability through capacitySummary.finOpsStatus; it is not a migration control.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Capacity add-ons › Finance and Operations <a href="https://learn.microsoft.com/power-platform/admin/finance-operations-storage-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>GET https://api.powerplatform.com/licensing/tenantCapacity?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/rest/api/power-platform/licensing/tenant-capacity-details/get-tenant-capacity-details" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Power Platform environment is linked to the finance and operations environment (migration prerequisite)</strong><br><small>Environment</small><br><small class="controls__note">The Dataverse call verifies Power Platform integration status; it is not a migration control.</small></td><td data-label="Admin UI"><strong>Lifecycle Services</strong><br>project › Environments › environment › Full details › Power Platform migration (Preview) › Power Platform environment is linked <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>GET [Organization URI]/api/data/v9.1/RetrieveFinanceAndOperationsIntegrationDetails</code> <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/enable-power-platform-integration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The migration is started in Lifecycle Services, not in the Power Platform admin center; the Power Platform admin center becomes the management experience once it completes. Learn documents the prerequisite checks as four green-check conditions on the migration section: **Environment is in Deployed status**, **Power Platform environment is linked**, **Database storage capacity is available**, and **You are an administrator of the linked Power Platform environment**.

Microsoft Learn documents no API for starting the migration at the time of writing (November 2026). The Power Platform API reports tenant finance and operations capacity, consumption and availability. The Dataverse call in the last row only reports whether a link exists and returns the finance and operations environment details; the page does not state which role may call it.

## Open questions

- What will general availability look like: does Microsoft lift the sandbox-first and no-production recommendation, and will the Commerce restriction go? Watch the Learn migration page and the roadmap item for the December CY2026 target.
- Will the prerequisite check come to detect Commerce usage, so an unsupported environment is blocked rather than left to the administrator?
- Which Lifecycle Services project role is needed to see and start the migration, beyond being an administrator of the linked Power Platform environment?
- Will Microsoft introduce a separate migration licence or price once the feature reaches general availability? Watch Message center and the Learn page.

<!-- rationale
risk: Medium. Migration starts only when an administrator chooses it, but it is one-way, takes the environment offline for about 15 minutes per AOS instance, and Learn does not recommend production use during public preview.
cost: Medium. The migrated environment consumes Power Platform capacity, and a storage deficit must be cleared by freeing or purchasing capacity before migration. Admin time and downtime are indirect costs; a separate migration price is not yet published.
impact: Medium. Environment administrators and developers change from Lifecycle Services to Power Platform admin center and Azure Pipelines, and users of a migrated environment notice the downtime window.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; controls[0].note; sources: migration page title / availability: The Learn migration page marks this feature as prerelease and in public preview. | Found: Searched: migrate-lifecycle-services-environments-power-platform-admin-center preview production. Opened the full migration page: no prerelease banner or public-preview designation for migration remains; a separate unified admin user management feature is marked preview. | Fix: Replace the preview-status sentence with 'Learn documents migration for both sandbox and production environments, while the roadmap record still says In development.' Remove the migration-specific 'Public preview' note and '(preview)' source-title suffix. Do not infer a general-availability date from Learn.
- [contradicted, blocker] What's changing; Risk assessment: Change & support; Scope; Open questions; rationale: risk / availability: Learn does not recommend production migration during public preview and describes production as only possibly showing the migration action. | Found: Self-service production | Supported. Migrate production last. | Fix: Replace the production warning wherever repeated with 'Self-service production migration is supported; migrate production last, after sandbox and ALM validation.' Remove the question asking whether Microsoft will lift its no-production recommendation. Retain the sandbox-first advice, downtime and one-way warnings. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center
- [contradicted, blocker] Scope: prerequisites; Governance guidance: Before rollout / applicability: The integration prerequisite is stated simply as linkage to a Power Platform environment, without a schema qualification. | Found: Make sure that the linked Power Platform environment was created with Dynamics 365 apps enabled (Full schema). If it's a Dataverse-only (Standard-schema) environment, move your integration to a Full-schema environment before you migrate. | Fix: Qualify the linked-environment prerequisite in Scope and its Before rollout check: 'The linked Power Platform environment must have Dynamics 365 apps enabled (Full schema); move a Dataverse-only (Standard-schema) integration to a Full-schema environment before migration.' Cite https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: At rollout / admin-path: Lifecycle Services > project > Environments > environment > Full details > Power Platform migration (Preview) > Migrate to Power Platform Admin Center reaches migration. | Found: In the Environments section, find the environment that you want to migrate, and then select Full details. ... expand Power Platform migration. ... Select Migrate to Power Platform Admin Center. | Fix: Remove the obsolete preview suffix: set controls[0].ui.path to 'project > Environments > environment > Full details > Power Platform migration > Migrate to Power Platform Admin Center', and use 'Power Platform migration' in the At rollout bullet. The route and control are otherwise unchanged. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center
- [supported, minor] controls[2].ui / admin-path: Lifecycle Services > project > Environments > environment > Full details > Power Platform migration (Preview) > Power Platform environment is linked reaches the linkage prerequisite check. | Found: select Full details. ... expand Power Platform migration. ... Verify that all the following prerequisite checks have a green check mark: ... Power Platform environment is linked. | Fix: Remove the obsolete preview suffix: set controls[2].ui.path to 'project > Environments > environment > Full details > Power Platform migration > Power Platform environment is linked'. The route and check are otherwise unchanged. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center
-->
