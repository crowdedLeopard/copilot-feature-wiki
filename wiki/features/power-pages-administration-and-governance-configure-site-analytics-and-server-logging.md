---
title: "Power Pages: site analytics and server logging configuration"
slug: "power-pages-administration-and-governance-configure-site-analytics-and-server-logging"
roadmapId: 578071
topic: "power-platform"
products: ["Power Pages"]
summary: "Makers will configure Application Insights analytics for page views, forms and sessions, and see server-side errors and access logs for a Power Pages site."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "October CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Azure Application Insights billing applies. Power Pages licensing for the feature is not yet published."
audiences: ["power-platform-admin","compliance","maker","service-owner"]
tags: ["power-pages","application-insights","analytics","server-logging","privacy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 578071"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578071"
    kind: "roadmap"
  - title: "Debug your Power Pages site with the DevTools extension"
    url: "https://learn.microsoft.com/power-pages/configure/devtools-addon"
    kind: "learn"
  - title: "Power Pages FAQs"
    url: "https://learn.microsoft.com/power-pages/faq"
    kind: "learn"
  - title: "View error logs"
    url: "https://learn.microsoft.com/power-pages/admin/view-portal-error-log#enable-diagnostic-logging"
    kind: "learn"
  - title: "Monitor website traffic from the Power Platform admin center"
    url: "https://learn.microsoft.com/power-pages/admin/admin-center-analytics"
    kind: "learn"
  - title: "Configure site settings for Power Pages sites"
    url: "https://learn.microsoft.com/power-pages/configure/configure-site-settings"
    kind: "learn"
  - title: "Power Platform CLI support for Power Pages"
    url: "https://learn.microsoft.com/power-pages/configure/power-platform-cli"
    kind: "learn"
  - title: "Roles required for Power Pages administration"
    url: "https://learn.microsoft.com/power-pages/admin/admin-roles"
    kind: "learn"
  - title: "View Power Pages activity logs in Microsoft Purview"
    url: "https://learn.microsoft.com/power-platform/admin/activity-logging-auditing/activity-logs-power-pages"
    kind: "learn"
  - title: "Application Insights Geolocation and IP Address Handling"
    url: "https://learn.microsoft.com/azure/azure-monitor/app/ip-collection"
    kind: "learn"
  - title: "Monitor Power Pages server diagnostics with Application Insights (preview)"
    url: "https://learn.microsoft.com/power-pages/go-live/monitor-server-diagnostics-application-insights"
    kind: "learn"
  - title: "Set up telemetry monitoring"
    url: "https://learn.microsoft.com/power-pages/go-live/telemetry-monitoring"
    kind: "learn"
  - title: "Logging and monitoring overview for Power Pages"
    url: "https://learn.microsoft.com/power-pages/admin/logging-monitoring-overview"
    kind: "learn"
  - title: "Application Insights FAQ - Frequently Asked Questions"
    url: "https://learn.microsoft.com/azure/azure-monitor/app/application-insights-faq#what-is-the-application-insights-pricing-model"
    kind: "learn"
  - title: "Roles, permissions, and security in Azure Monitor"
    url: "https://learn.microsoft.com/azure/azure-monitor/fundamentals/roles-permissions-security"
    kind: "learn"
  - title: "Plan and manage costs for Azure Blob Storage"
    url: "https://learn.microsoft.com/azure/storage/common/storage-plan-manage-costs"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Diagnostic logs for a site to Azure Blob storage"
    scope: "site"
    ui:
      surface: "Power Platform admin center"
      path: "Resources > Power Pages sites > site > Site Actions > Enable diagnostics logs"
      docs: "https://learn.microsoft.com/power-pages/admin/view-portal-error-log#enable-diagnostic-logging"
    api: null
  - governs: "Site traffic analytics"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Products > Power Pages > Analytics (preview)"
      docs: "https://learn.microsoft.com/power-pages/admin/admin-center-analytics"
    api: null
    note: "Dynamics 365 admin, Power Platform admin, or System Administrator for their environments."
  - governs: "Site-level trace and debug logging"
    scope: "site"
    ui:
      surface: "Power Pages Management app"
      path: "Website > Site settings"
      docs: "https://learn.microsoft.com/power-pages/configure/configure-site-settings"
    api:
      kind: "pac-cli"
      call: "pac pages upload --path <site-folder> --modelVersion <model-version>"
      docs: "https://learn.microsoft.com/power-pages/configure/power-platform-cli"
    note: "Download the site, edit the UserTrace/Debug site setting, then upload. Upload deploys edited configuration; it is not a dedicated logging toggle."
  - governs: "Tenant-wide policy for analytics and server logging"
    scope: "tenant"
    ui: null
    api: null
    note: "A tenant-wide policy for this feature is not yet documented as of November 2026; the roadmap describes maker configuration per site, not a tenant-wide policy."
confidence: "medium"
created: "2026-11-14"
updated: "2026-12-24"
roadmapModified: "2026-10-23T22:46:07"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 578071 with related Learn logging guidance."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after the check: default state now maker-selected (user-opt-in, action review), PAC CLI route for the trace setting, tenant-wide policy note and closing controls paragraph."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 51 statements not yet confirmed"
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 57 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-24"
    note: "Corrected after the check: documented server-request telemetry fields replace a 'not yet documented' claim; autonomy line narrowed; IP masking, dashboard scope and configuration wording corrected; checklist steps without control rows removed."
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "09252d49ca2c46e5524bacd053550066"
---

## What's changing

Power Pages will gain integrated telemetry and analytics. The roadmap says makers can use Application Insights to monitor page views, form interactions, session details and client-side analytics, and can detect server-side errors, performance issues and access logs.

The roadmap describes maker configuration in the Set up workspace by adding an analytics provider script; current Learn guidance describes [tracking-code configuration](https://learn.microsoft.com/power-pages/go-live/telemetry-monitoring) through the management app, with different steps for standard and enhanced data models. The feature is enabled by admins, makers or marketers for end users. Microsoft Learn documents no separate tenant administrator switch for this capability at the time of writing (November 2026), so enablement reads as maker-selected, not as a documented tenant admin gate.

Preview is listed for October CY2026 and general availability for February CY2027, in Worldwide, GCC, GCC High and DoD. Learn today describes diagnostic logging, the UserTrace/Debug site setting and the Power Pages DevTools extension for server-side errors.

## Why it matters

Visitor analytics on a public site is a privacy matter as well as an operational one. Owners need to decide on consent, retention and where the data lands.

Server logs help support teams resolve issues faster, but they may include request details that need protecting.

## Risk assessment

**Data exposure**
- Analytics scripts collect visitor behaviour and session data, which may be personal data in some jurisdictions.
- Application Insights masks stored IP addresses by default. For classic Application Insights ingestion, retaining IP addresses requires setting `DisableIpMasking` to `true`; native OTLP ingestion does not retain the address regardless of that property. Current [preview documentation](https://learn.microsoft.com/power-pages/go-live/monitor-server-diagnostics-application-insights) describes server-request telemetry containing the HTTP method and path, URL, response status code, duration and website context; query parameter names and values are redacted, but URL paths remain visible.

**Security & identity**
- Access to the Application Insights resource needs controlling through Azure roles.

**Autonomy & actions**
- The roadmap describes telemetry and analytics, not autonomous remediation.

**Change & support**
- Consent banners and cookie policy may need updating before analytics go live.

## Cost and licensing

Application Insights is billed by Azure on data volume, so cost scales with site traffic. Power Pages licensing for the feature is not yet published. Include the Azure subscription and retention settings in planning.

## Scope

Power Pages makers and administrators. Clouds: Worldwide, GCC, GCC High and DoD per the roadmap.

## Governance guidance

### Before rollout
- Agree a privacy and consent position for site analytics.

### At rollout
- Pilot on one non-critical site.
- Add the analytics provider script only after the consent mechanism is in place.

### After rollout
- Review ingestion volumes and cost monthly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Diagnostic logs for a site to Azure Blob storage</strong><br><small>Site</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Resources › Power Pages sites › site › Site Actions › Enable diagnostics logs <a href="https://learn.microsoft.com/power-pages/admin/view-portal-error-log#enable-diagnostic-logging" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Site traffic analytics</strong><br><small>Tenant</small><br><small class="controls__note">Dynamics 365 admin, Power Platform admin, or System Administrator for their environments.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Products › Power Pages › Analytics (preview) <a href="https://learn.microsoft.com/power-pages/admin/admin-center-analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Site-level trace and debug logging</strong><br><small>Site</small><br><small class="controls__note">Download the site, edit the UserTrace/Debug site setting, then upload. Upload deploys edited configuration; it is not a dedicated logging toggle.</small></td><td data-label="Admin UI"><strong>Power Pages Management app</strong><br>Website › Site settings <a href="https://learn.microsoft.com/power-pages/configure/configure-site-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform CLI</strong><br><code>pac pages upload --path &lt;site-folder&gt; --modelVersion &lt;model-version&gt;</code> <a href="https://learn.microsoft.com/power-pages/configure/power-platform-cli" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide policy for analytics and server logging</strong><br><small>Tenant</small><br><small class="controls__note">A tenant-wide policy for this feature is not yet documented as of November 2026; the roadmap describes maker configuration per site, not a tenant-wide policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Diagnostic logging and trace settings are site-specific; the admin analytics dashboard covers public websites across the tenant, filtered by environment and Site ID; private sites are not included.

Management-app site settings can also be deployed with the Power Platform CLI (PAC CLI): download the site, edit its UserTrace/Debug site setting, then upload it. Upload deploys edited configuration; it is not a dedicated logging toggle. Microsoft Learn documents no dedicated API equivalent for enabling diagnostic Blob logging at the time of writing (November 2026).

Diagnostic logging writes to an Azure Blob storage account the tenant pays for. The documented **Select retention period** setting in Enable diagnostic logging (and Update diagnostic logging configuration) sets how long the log blobs are kept; it manages retained storage, not the Application Insights ingestion meter. The page notes that the UI currently displays only the default retention period of 30 days.

Power Pages activity logging to Purview is described in [Power Pages activity logs](https://learn.microsoft.com/power-platform/admin/activity-logging-auditing/activity-logs-power-pages) and needs no site setting. That article does expect preparation: a review of licensing and permissions, auditing turned on for the production environments to monitor, Purview auditing, and the Audit Logs or View-Only Audit Logs role. The [Power Pages admin roles page](https://learn.microsoft.com/power-pages/admin/admin-roles) lists the roles required for each administrative task.

## Open questions

- Will administrators be able to disable analytics for all sites in an environment?
- What retention should we configure for the server telemetry?
- How do consent requirements interact with the provider script?

<!-- rationale
risk: Medium. Client-side analytics collects visitor behaviour data, which brings privacy and consent obligations for public sites.
cost: Variable. Application Insights is an Azure service billed on data ingestion; the Power Pages feature itself has no published charge.
impact: Medium. It changes what site owners and makers can see; visitors are affected through tracking.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Site trace settings are managed in Power Pages Management app > Website > Site settings. | Found: Using the Portal Management app, select Site settings under the Website section. ... To edit an existing setting, select the Site Setting listed in the grid. | Fix: Complete the route as 'Website > Site settings > UserTrace/Debug' in controls[2].ui and its rendered table row. Add to the row note: 'Set Value to true to enable tracing', as documented at https://learn.microsoft.com/power-pages/configure/devtools-addon. The printed path already reaches the correct settings list. | Source: https://learn.microsoft.com/power-pages/configure/configure-site-settings
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist instruction to add the analytics provider script is represented in the governance controls table. | Found: Add the analytics provider script only after the consent mechanism is in place. | The table covers diagnostic Blob logging, traffic analytics, UserTrace/Debug and an absent tenant-wide policy, not provider-script configuration. | Fix: Remove the At rollout bullet 'Add the analytics provider script only after the consent mechanism is in place.' It directs configuration of a control with no corresponding table row; do not add a control row as part of this correction.
-->
