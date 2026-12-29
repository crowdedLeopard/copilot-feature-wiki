---
title: "Power Automate: link desktop flow runs to execution logs in your own external logging system"
slug: "power-automate-access-desktop-flow-execution-logs-from-external-logging-systems"
roadmapId: 582583
topic: "power-platform"
products: ["Power Automate"]
summary: "Administrators will be able to set an external logging URL per environment so desktop flow run history links to the matching logs in the organisation's own logging system. Nothing to do unless you want to use it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "No licence specific to this feature is published. It sits in desktop flow run history, and Microsoft's Power Automate licensing page sets out which user and Process licences entitle desktop flow runs and RPA portal pages."
audiences: ["power-platform-admin","service-owner"]
tags: ["power-automate","desktop-flows","monitoring","power-platform-admin-center","gcc","gcc-high","dod"]
sources:
  - title: "Power Automate: Access desktop flow execution logs from external logging systems"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582583"
    kind: "roadmap"
  - title: "Desktop flow action logs configuration"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "Types of Power Automate licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types"
    kind: "learn"
  - title: "Organization table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    kind: "learn"
videos: []
related: ["power-automate-remote-monitoring-and-controlling-of-unattended-machine-runs","power-automate-desktop-flows-configure-notifications-for-desktop-flow-checker-in-admin-por"]
controls:
  - governs: "External logging URL that desktop flow runs in an environment link to"
    scope: "environment"
    ui: null
    api: null
    note: "The roadmap item says administrators set it in environment settings in the Power Platform admin center; Microsoft Learn documents no path or API at the time of writing (December 2026)."
  - governs: "Whether desktop flow run action logs are captured in Dataverse (existing control)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Desktop flow run action logs configuration > Activation status of run action logs"
      docs: "https://learn.microsoft.com/power-platform/admin/settings-features"
    api:
      kind: "rest"
      call: "PATCH <organization-uri>/api/data/v9.2/organizations(<organization-id>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    note: "Options Enabled (default), On run failure, Disabled. The request body sets desktopflowrunactionlogsstatus. Governs Microsoft-held logs, not the external link."
  - governs: "Default verbosity of desktop flow action logs in an environment (existing control)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Desktop flow run action logs configuration > Action logs verbosity"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs"
    api:
      kind: "rest"
      call: "PATCH <organization-uri>/api/data/v9.2/organizations(<organization-id>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    note: "The request body sets desktopflowrunactionlogverbosity. Makers can raise, not lower, verbosity per flow. Governs Microsoft-held logs, not the external link."
confidence: "low"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:03:53"
changes:
  - date: "2026-12-29"
    note: "New briefing: planned environment-level external logging URL for desktop flow runs, with today's Dataverse action log controls."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 39
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "8810e91fa29e6b319ff72af076cac43a"
---

## What's changing

Microsoft plans to let administrators set an **external logging URL** for a Power Automate environment, so that a desktop flow run in Power Automate carries a link to that run's logs in the organisation's own logging system. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that administrators configure the URL in the environment settings in the Power Platform admin center, and that Power Automate then displays a link for desktop flow runs. Power Automate uses the environment and run identifiers to send the user to the matching execution logs, so nobody has to search the external system for the run by hand. The roadmap describes a link to logs the organisation already stores elsewhere; it does not describe Power Automate sending logs to that system.

This sits beside the logs Power Automate already keeps. Desktop flow run action logs are captured in Dataverse by default: the **Activation status of run action logs** setting is **Enabled** by default for existing and new environments, and the logs are stored in Dataverse file capacity (V1) or Dataverse log capacity (V2), according to [Desktop flow action logs configuration](https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs).

The roadmap status is **In development**, with General Availability targeted for **January CY2027**, for Worldwide, GCC, GCC High and DoD, on the Desktop platform.

## Why it matters

Organisations that already forward robotic process automation (RPA) logs to a central logging platform get a one-click route from a failed run in Power Automate to the detailed record, which shortens troubleshooting for support teams. The roadmap describes the link as appearing once an administrator configures the URL, so environments where nobody sets it should see no change.

The link is a convenience, not a replacement for Microsoft's own logs. Microsoft warns that changing the run action log settings can significantly affect run failure troubleshooting and auditing, so turning off or reducing Dataverse action logs because an external system now holds them is a decision to take deliberately, not a side effect of this feature.

## Risk assessment

**Data exposure**
- The link uses the environment and run identifiers to reach the run's logs in the external system. The roadmap says Power Automate provides the link when users investigate a desktop flow run, so the external system's own sign-in and permissions decide who can read the logs behind it. Confirm the external system requires its own authentication before setting the URL.
- Dataverse-held action logs keep their existing protection: both log versions use Dataverse role-based access control, inheriting permissions from the parent flow session record.

**Security & identity**
- No change described: the roadmap item names no new identity, connection or permission for the link.

**Autonomy & actions**
- No change: the feature adds a link for people to follow and performs no action on its own.

**Change & support**
- A wrong or outdated URL sends support staff to the wrong place or to nothing. The URL is set per environment, so a tenant with many RPA environments has as many values to keep correct.
- Reducing **Activation status of run action logs** to **On run failure** or **Disabled** in favour of the external system removes the in-product record that Microsoft says run failure troubleshooting and auditing rely on.

## Cost and licensing

**Licence.** No licence specific to this feature is published. [Types of Power Automate licenses](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types) states that the attended RPA entitlement is needed to access RPA management portal pages, that a Process license allocated to a machine provides an unattended bot, and that multiple monitoring pages in the Power Automate portal are displayed only to Power Automate Premium users. [Desktop flow action logs configuration](https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs) lists a Premium Power Automate license and administrative privileges as prerequisites to configure log settings.

**Meter.** Microsoft publishes no meter or charge for the external logging link at the time of writing (December 2026).

**Indirect costs.** Storage and licensing of the external logging system sit outside Power Automate. Dataverse-held action logs consume Dataverse file capacity (V1) or Dataverse log capacity (V2), and this feature does not change that unless the log settings are changed.

**Not yet published.** Whether the link needs any licence beyond what desktop flow runs already need.

## Scope

- **Who sees it:** people investigating desktop flow runs in Power Automate, per the roadmap item.
- **Who configures it:** administrators, in the environment settings in the Power Platform admin center, per the roadmap item. The exact role and path are not yet documented.
- **Granularity:** one external logging URL per environment.
- **Clouds (roadmap):** Worldwide (Standard Multi-Tenant), GCC, GCC High, DoD.
- **Platform (roadmap):** Desktop.
- **Release:** General Availability, targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- List the environments that run desktop flows and decide which of them forward logs to an external logging system that should receive the link.
- Confirm with the logging team that the external system can open a view for a given Power Automate environment identifier and run identifier, since that is what the roadmap says the link uses.
- Confirm the external system enforces its own sign-in and permissions, so seeing the link in Power Automate does not mean reading the logs.
- Record the current **Activation status of run action logs** and **Action logs verbosity** values per environment before anyone proposes reducing them.

### At rollout
- Check the Power Platform admin center environment settings for the external logging URL once Microsoft documents it, and set it only in environments that need it.
- Test the link from one failed and one successful desktop flow run before telling support teams it is available.

### After rollout
- Review the external logging URL whenever the logging platform's address changes or an environment is copied or restored.
- Keep Dataverse action logs at a level that still supports troubleshooting and auditing unless the logging team has confirmed the external record covers the same runs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>External logging URL that desktop flow runs in an environment link to</strong><br><small>Environment</small><br><small class="controls__note">The roadmap item says administrators set it in environment settings in the Power Platform admin center; Microsoft Learn documents no path or API at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether desktop flow run action logs are captured in Dataverse (existing control)</strong><br><small>Environment</small><br><small class="controls__note">Options Enabled (default), On run failure, Disabled. The request body sets desktopflowrunactionlogsstatus. Governs Microsoft-held logs, not the external link.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Desktop flow run action logs configuration › Activation status of run action logs <a href="https://learn.microsoft.com/power-platform/admin/settings-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH &lt;organization-uri&gt;/api/data/v9.2/organizations(&lt;organization-id&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default verbosity of desktop flow action logs in an environment (existing control)</strong><br><small>Environment</small><br><small class="controls__note">The request body sets desktopflowrunactionlogverbosity. Makers can raise, not lower, verbosity per flow. Governs Microsoft-held logs, not the external link.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Desktop flow run action logs configuration › Action logs verbosity <a href="https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH &lt;organization-uri&gt;/api/data/v9.2/organizations(&lt;organization-id&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The external logging URL itself has no documented admin path or API at the time of writing (December 2026); the roadmap item places it in the environment settings in the Power Platform admin center. The other two rows are today's controls over the logs Power Automate keeps in Dataverse. They do not govern the external link, but they decide what remains in Microsoft's own record if the external system is treated as the main one. Makers can override verbosity for a single desktop flow, but only to a level equal to or higher than the environment default. Configuring log settings needs a Premium Power Automate license and administrative privileges, per the logs configuration page.

## Open questions

- Which role is needed to set the external logging URL, and where exactly does it sit in the environment settings? Watch the Desktop flow action logs configuration page and Manage feature settings on Microsoft Learn.
- Can the URL be set through the Dataverse Web API, the Power Platform API or the Power Platform CLI, for consistent configuration across many environments?
- How are the environment and run identifiers placed in the URL, and can the URL template be shaped to fit different logging platforms?
- Does the link appear for local attended runs started from Power Automate for desktop as well as for runs started from cloud flows?
- Does the link need any licence beyond what desktop flow runs already need?

<!-- rationale
risk: Low. The roadmap item describes a link that appears only once an administrator sets an external logging URL for the environment, pointing to logs the organisation already holds.
cost: Low. The only cost shown is admin time to set the URL per environment; no licence or meter specific to this feature is published, and desktop flows already need Power Automate licensing.
impact: Low. Administrators who set the URL and the people who investigate desktop flow runs are the ones who notice the new link.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Data exposure, first bullet / applicability: The external logging system's own sign-in and permissions decide who can read the logs reached through the new link. | Found: Searched: Power Automate external logging authentication; Power Automate external logging sign-in permissions logs. Read the roadmap and Desktop flow action logs configuration; no source describes authentication or permission enforcement for the new external link. | Fix: Remove 'so the external system's own sign-in and permissions decide who can read the logs behind it.' Keep the following advice to confirm that the external system requires its own authentication, without presenting an undocumented security mechanism as fact.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature performs no action on its own. | Found: Searched: Power Automate external logging URL desktop flow environment run identifiers logging system. Read the roadmap and Desktop flow action logs configuration; the roadmap describes a user-followed link but does not state this unrestricted negative. | Fix: Replace the bullet with 'The roadmap describes a link that users follow when investigating a desktop flow run.'
- [contradicted, blocker] Risk assessment: Change & support, second bullet / behaviour: Selecting either On run failure or Disabled removes the in-product record used for run failure troubleshooting and auditing. | Found: However, if an error does occur, all logs for that particular run are available, including both successful and failed actions. | Fix: Replace the bullet with 'On run failure captures action logs only when a runtime error occurs, retaining all action logs for that failed run. Disabled turns off desktop flow run action logs. Microsoft warns that changing these settings can significantly affect troubleshooting and auditing.' Source: https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs | Source: https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs
- [unsupported, major] Cost and licensing: Indirect costs / behaviour: The external logging feature cannot change Dataverse action-log storage unless log settings are changed. | Found: Searched: Power Automate external logging Dataverse storage capacity. Read the roadmap and Desktop flow action logs configuration; neither guarantees the new feature leaves Dataverse logging unchanged unless settings change. | Fix: Delete ', and this feature does not change that unless the log settings are changed'. Retain the verified statement that V1 consumes Dataverse file capacity and V2 consumes Dataverse log capacity.
-->
