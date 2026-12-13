---
title: "Microsoft 365 Copilot: exclude specific domains from web grounding"
slug: "m365-copilot-domain-exclusion-web-grounding"
roadmapId: 503144
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Admins can list up to 1,000 sites to exclude from web grounding in Microsoft 365 Copilot and Copilot Chat using a PowerShell script. Only web page results are filtered; news results might still cite them."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Copilot Chat (Basic) is included with eligible Microsoft 365 licenses; the full Copilot experience uses the Microsoft 365 Copilot add-on license. Feature-specific domain-exclusion licensing is not yet published."
audiences: ["m365-admin","security","compliance","service-owner"]
tags: ["m365-copilot","copilot-chat","web-grounding","web-search","domain-exclusion","powershell","cloud-policy","cowork"]
sources:
  - title: "Microsoft 365 Roadmap 503144"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503144"
    kind: "roadmap"
  - title: "Domain exclusion overview"
    url: "https://learn.microsoft.com/copilot/implement/domain-exclusion"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Add knowledge sources to your declarative agent"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/knowledge-sources#web-and-scoped-web-search"
    kind: "learn"
  - title: "Microsoft Copilot prompt defense in depth"
    url: "https://learn.microsoft.com/copilot/plan/copilot-prompt-defense-in-depth"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "New-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule?view=exchange-ps"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Whether web search is allowed at all (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#it-admin-control-for-both-microsoft-copilot-and-microsoft-copilot-chat"
    kind: "learn"
videos: []
related: ["purview-dlp-block-sensitive-data-in-copilot-web-search"]
controls:
  - governs: "Which domains are excluded from web grounding"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "ConfigureTenantDomainExclusions.ps1 -Create -FromFile <csv>"
      docs: "https://learn.microsoft.com/copilot/implement/domain-exclusion"
    note: "Search Administrator or Global Administrator; needs the Az.Accounts module. The script also supports get, update, delete and template."
  - governs: "Whether web search is allowed at all"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#it-admin-control-for-both-microsoft-copilot-and-microsoft-copilot-chat"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI: tenant or group scope. Graph: preview, tenant-level only; fails if the setting is in a group-level policy; needs the signed-in user's AI Administrator role."
  - governs: "Sensitive content sent to web search"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -Policy <policy> -RestrictWebGrounding $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule?view=exchange-ps"
    note: "Security & Compliance PowerShell documents RestrictWebGrounding as a DLP rule action that blocks web grounding; configure the sensitive-information condition on the rule."
confidence: "high"
created: "2026-11-13"
updated: "2026-11-24"
roadmapModified: "2026-09-01T23:00:02"
changes:
  - date: "2026-11-13"
    note: "Initial briefing"
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-17"
    note: "Correction: domain exclusion filters web page results only; default set to admin opt-in; licensing marked not yet published and cost rated low; Cloud Policy and Purview paths, roles and query-data wording corrected; unsupported claims removed."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Correction: shortened the Cloud Policy path in the web search control row to the steps its Learn page documents; the policy name stays in the prose."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: added the Microsoft Graph automation call for the web search policy, removed the DLP policy-creation command, raised impact to high and set licensing to included from the product-level Learn text."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: the DLP row now lists the documented New-DlpComplianceRule -RestrictWebGrounding automation, and the Cloud Policy path ends at the Allow web search in Copilot policy."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 72 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: the web search policy row now links the Learn page that documents the Allow web search in Copilot policy; the rest of the page is unchanged."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 7
verification:
  status: "held"
  date: "2026-12-13"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 73
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "9341e1f2765ad7b3abcdd509d724fc62"
---

## What's changing

When web search is enabled, Microsoft 365 Copilot and Copilot Chat may ground a response in public web content. **Domain exclusion** lets an administrator specify up to 1,000 sites to exclude from that grounding. The configuration supports up to two levels of subdomain and is managed with the `ConfigureTenantDomainExclusions.ps1` PowerShell script (download at aka.ms/Copilot/DomainExclusionScript), which can export the current list to CSV, create or update the list from CSV, delete it, and generate a template.

Microsoft's page says that, currently, domain exclusions support filtering on web page results only. Results from other answer verticals, such as news, might still be cited.

The default settings do not include a domain exclusion configuration; the tenant opts in by running the script. Cowork uses the same exclusion policy. The roadmap shows the feature rolling out, with General Availability targeted for September CY2026.

This sits alongside the existing coarse control, the **Allow web search in Copilot** policy in Cloud Policy service for Microsoft 365 (enable, disable, or disable in work mode only), and the Purview DLP action that blocks web search when a prompt contains sensitive information types.

## Why it matters

Few organisations want to turn web grounding off entirely; it is what makes Copilot useful for current events, vendor documentation and public standards. But most have a short list of sites they would rather not see cited in work output, such as competitor marketing, unreliable content farms or domains under legal dispute. Domain exclusion is the surgical option between "web on" and "web off", with the limit that it filters web page results only, so a listed site might still appear through other answer verticals such as news.

It is also part of Microsoft's prompt-injection defence story: excluding domains known to host adversarial content reduces one path for indirect prompt injection into Copilot responses.

## Risk assessment

**Data exposure**
- Domain exclusion filters incoming web results; it does not prevent generated search queries being sent to Bing. Those queries are a few words informed by the prompt, not entire Microsoft 365 files, but they can be informed by organisational data, such as document content or a manager's name. Very short prompts can themselves form the query. Purview DLP can block external web search when prompt text matches configured sensitive information types.

**Security & identity**
- The script is run by a Search Administrator or Global Administrator; store the CSV in source control so changes are reviewable.

**Autonomy & actions**
- Not applicable.

**Change & support**
- Microsoft has not documented domain-exclusion user messaging at the time of writing (November 2026). Publish the exclusion policy internally so people understand.
- Limit of 1,000 entries and two subdomain levels; wildcard-style blocking of whole TLDs is not described.

## Cost and licensing

- Copilot Chat (Basic) is included with eligible Microsoft 365 licenses; the full Copilot experience uses the Microsoft 365 Copilot add-on license ([Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview)).
- Feature-specific licensing and pricing are not yet published; no domain-exclusion meter is documented at the time of writing (November 2026). The [Domain exclusion overview](https://learn.microsoft.com/copilot/implement/domain-exclusion) lists administrator roles, PowerShell and CSV requirements as its prerequisites and names no licence.
- Indirect: maintaining the CSV and running the script when the list changes.

## Scope

- Microsoft 365 Copilot and Copilot Chat (desktop and web) where web search is enabled; Cowork honours the same list.
- Worldwide (standard multi-tenant). Government clouds have web search off by default and are not listed for this item.
- Declarative agents can scope web search to specific sites in their manifest ([knowledge sources](https://learn.microsoft.com/microsoft-365/copilot/extensibility/knowledge-sources#web-and-scoped-web-search)). Microsoft has not documented how tenant domain exclusions interact with declarative agents that scope web search to an excluded site at the time of writing (November 2026).

## Governance guidance

### Before rollout
- Agree ownership of the exclusion list (information security or legal) and a change process.
- Confirm the current web search posture in Cloud Policy service (enabled, disabled, work-mode disabled) so exclusion is applied where it matters.

### At rollout
- Generate the template CSV with the script, populate from your web filtering deny categories where relevant, and create the configuration.
- Export and store the configuration; record the run in your change log.

### After rollout
- Review the list quarterly alongside web filtering policies.
- Watch Message center for an admin center UI replacing the script, and for GCC availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which domains are excluded from web grounding</strong><br><small>Tenant</small><br><small class="controls__note">Search Administrator or Global Administrator; needs the Az.Accounts module. The script also supports get, update, delete and template.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>ConfigureTenantDomainExclusions.ps1 -Create -FromFile &lt;csv&gt;</code> <a href="https://learn.microsoft.com/copilot/implement/domain-exclusion" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether web search is allowed at all</strong><br><small>Group</small><br><small class="controls__note">UI: tenant or group scope. Graph: preview, tenant-level only; fails if the setting is in a group-level policy; needs the signed-in user's AI Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Start with the basics › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access#it-admin-control-for-both-microsoft-copilot-and-microsoft-copilot-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Sensitive content sent to web search</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell documents RestrictWebGrounding as a DLP rule action that blocks web grounding; configure the sensitive-information condition on the rule.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -Policy &lt;policy&gt; -RestrictWebGrounding $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents domain exclusion management through the PowerShell script at the time of writing (November 2026). The web search policy is linked from the Microsoft 365 admin center under Copilot > Settings > Data access > Web search for Microsoft Copilot and Microsoft Copilot Chat, as described in [Configure Copilot settings](https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-data-access), but it is set in Cloud Policy. Users keep a personal web search toggle unless the policy turns it off.

The Graph call for the web search policy creates a Tenant Configuration Management monitor in `applyOnce` mode, whose baseline resource has `resourceType` `microsoft.copilot.allowwebsearch`, `resourceVersion` 1 and `properties.value` as a string: `0` enables web search, `1` disables it, `2` disables it in Microsoft 365 Copilot Work mode while enabling it in Web mode and Copilot Chat. See [Supported Copilot resources](https://learn.microsoft.com/graph/utcm-copilot-resources#allowwebsearch-resource-type) and [Supported resources for remediation and applyOnce](https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources).

The Purview rule for blocking web search uses **Content contains** > **Sensitive information types** with the action **Prevent Copilot from processing content** > **Performing Web Searches**; save and turn on the policy. The DLP action is covered in the [Purview DLP briefing](/features/purview-dlp-block-sensitive-data-in-copilot-web-search/).

## Open questions

- Will a Microsoft 365 admin center UI replace the PowerShell script?
- How do tenant domain exclusions interact with declarative agents that scope web search to a site on the exclusion list?
- Will domain exclusion become available in government clouds?

<!-- rationale
risk: Low. A restrictive control that narrows web grounding; no new data movement.
cost: Low. Maintaining the CSV and running the script take administrator time; feature-specific licensing and pricing are not yet published.
impact: High. The tenant exclusion list changes which web page sources Copilot and Copilot Chat users may see cited once configured.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].note; What's changing; Risk assessment: Data exposure; Governance controls: final paragraph / applicability: Administrators can configure the described Purview DLP action to block external web search when prompts match sensitive information types. | Found: Your tenant must have an E5 license to configure the following DLP controls ... Content contains > Sensitive information types with the Prevent Copilot from processing content > Performing Web Searches action | Fix: Qualify the DLP guidance and controls[2].note (including its rendered note) with: 'Your tenant must have an E5 license to configure the Performing Web Searches DLP action.' Add the same qualification to the DLP statement in What's changing and Risk assessment, and the final DLP setup paragraph. The cited Purview page explicitly requires it and says to verify E5 if the rule cannot be saved. Keep the domain-exclusion licensing model unchanged. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed Purview path reaches the Copilot DLP location in a Custom policy. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Complete controls[2].ui.path and the rendered path as 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitive information types > Prevent Copilot from processing content > Performing Web Searches'. The current path stops early on the correct configuration page; these remaining steps are documented at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#block-sensitive-information-types-in-web-search. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].api; Governance controls table and Graph paragraph / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the web-search policy through an applyOnce baseline. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in monitorOnly mode, or applies a desired-state baseline once in applyOnce mode. | Fix: Keep the call. Append to controls[1].note and the rendered note: 'Request body: mode=applyOnce; baseline.resources uses resourceType=microsoft.copilot.allowwebsearch, resourceVersion=1 and properties.value as a string (0 enables, 1 disables, 2 disables Work mode only).' These properties are documented at https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta and https://learn.microsoft.com/graph/utcm-copilot-resources#allowwebsearch-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] front matter: licensing.notes; Cost and licensing / licensing: The full Copilot experience uses the Microsoft 365 Copilot add-on license. | Found: Microsoft 365 Copilot (Premium) is the full add-on licensed experience | Fix: Replace the clause in licensing.notes and Cost and licensing with: 'The overview describes Microsoft 365 Copilot (Premium) as the full add-on licensed experience. Microsoft's license-options page also says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on, and can be purchased without a qualifying Microsoft 365 subscription; available experiences depend on users' app and service licenses.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options, which states those alternatives. Keep the included licensing model. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
