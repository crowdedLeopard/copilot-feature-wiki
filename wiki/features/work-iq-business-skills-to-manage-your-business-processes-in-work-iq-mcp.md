---
title: "Work IQ: business skills for agents through Work IQ MCP"
slug: "work-iq-business-skills-to-manage-your-business-processes-in-work-iq-mcp"
roadmapId: 573290
topic: "copilot-studio"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Dataverse","Work IQ"]
summary: "Business skills are natural-language process instructions stored in Dataverse that agents discover through Work IQ MCP to follow organisational processes."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: "September CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Preview. Billing follows the consuming experience: licensed Microsoft 365 Copilot Chat grounding is in the applicable entitlement, Cowork use is attributed to Cowork, and direct custom or coding-agent calls are billed under Work IQ API."
audiences: ["power-platform-admin","service-owner","maker","security"]
tags: ["work-iq","mcp","business-skills","dataverse","agents"]
sources:
  - title: "Microsoft 365 Roadmap item 573290"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573290"
    kind: "roadmap"
  - title: "Business skills overview (preview)"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-overview"
    kind: "learn"
  - title: "Create and use business skills (preview)"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills"
    kind: "learn"
  - title: "Business Applications in Work IQ default settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    kind: "learn"
  - title: "Manage feature settings - Power Platform"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview"
    kind: "learn"
  - title: "Understand costs for Business Applications in Work IQ (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/understand-costs"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Work IQ participation for a Dataverse environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation#environment-features-for-work-iq"
    kind: "learn"
  - title: "Business Applications data in Work IQ available to Copilot (tenant) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#cascading-control-settings"
    kind: "learn"
  - title: "Allowed MCP clients for the Dataverse MCP server (Power Platform admin center)"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse#enable-business-skills-in-dataverse"
    kind: "learn"
  - title: "Allowed MCP clients for the Dataverse MCP server (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    kind: "learn"
  - title: "Work IQ MCP server access in Microsoft 365 (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access#work-iq-mcp-server-access-control"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Work IQ participation for a Dataverse environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > environment > Settings > Product > Features > Work IQ"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation#environment-features-for-work-iq"
    api: null
  - governs: "Business Applications data in Work IQ available to Copilot (tenant)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Business Applications data in Work IQ available to Copilot"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#cascading-control-settings"
    api: null
  - governs: "Allowed MCP clients for the Dataverse MCP server"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Advanced Settings > Allowed MCP Clients"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse#enable-business-skills-in-dataverse"
    api:
      kind: "rest"
      call: "PATCH [organization URI]/api/data/v9.2/allowedmcpclients({allowedmcpclientid})"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    note: "The request body sets isenabled to false to disable the client."
  - governs: "Work IQ MCP server access in Microsoft 365"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Block"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access#work-iq-mcp-server-access-control"
    api: null
confidence: "high"
created: "2026-11-14"
updated: "2026-11-19"
roadmapModified: "2026-11-11T00:53:34"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 573290."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after the independent check: default state is now on (Microsoft's default enablement from November 2026, with exceptions), skill-access and activation wording, mixed licensing, cloud availability, and the Allowed MCP Clients API."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-16"
    note: "Corrected after the independent check: the Work IQ environment path now matches the Learn page (no separate Environments step), and two checklist steps without a controls-table row were removed."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after the independent check: removed the September 30 and EU/EFTA general-availability statements, noted Microsoft has deferred default enablement for existing environments, and moved the Allowed MCP Clients request body out of the call."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after the independent check: replaced the EU/EFTA public-preview wording with the current two-setting route and noted that the general feature-settings reference lists the Work IQ setting default as Off."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 6
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dd7db981b55e41342ed2380333cda964"
---

## What's changing

Business skills are natural-language instructions that capture how an organisation gets work done, covering steps, required information and business rules. Agents discover the skills they can access at runtime through Work IQ MCP and follow them, so several agents use the same process.

Per Microsoft Learn, skills have frontmatter (name, description, metadata), instructions and attached resource files. Agents query the frontmatter to find relevant skills and retrieve the full instructions only when needed. Skills are not executable code.

Microsoft Learn's default-settings page (prerelease documentation) says Business Applications in Work IQ is on by default for new public production environments created for new or existing tenants, subject to the exceptions below. Microsoft has deferred the previously documented November 2026 plan to turn on Business Applications in Work IQ for eligible existing environments; the current page gives no replacement date. The default applies to public production environments. The exceptions are EU and EFTA environments (customers can turn on Work IQ by enabling both the tenant-level setting in the Microsoft 365 admin center and the environment-level setting in the Power Platform admin center), government-related environments, and nonproduction (trial, sandbox and developer) environments. The business skills overview describes the manual route: a Power Platform administrator turns on Work IQ in the environment. The general feature-settings reference still lists the Dataverse intelligence (Work IQ) setting's default as Off; the dedicated default-settings page describes the new-environment default above.

The roadmap target is November 2026, status In development; the Learn page is marked preview.

## Why it matters

Skills become a governed layer that shapes agent behaviour. Work IQ has to be on in a Dataverse environment before business skills are used there, either automatically under Microsoft's default for eligible new environments or manually by a Power Platform admin, and skill selection is probabilistic, so testing matters before broad sharing.

Review whether existing environments should participate; Microsoft has deferred their automatic enablement from November 2026.

## Risk assessment

**Data exposure**
- Resource files and instructions may contain policy or process detail; sharing settings control who can read them.

**Security & identity**
- Access follows Dataverse security roles, ownership and sharing. Users accessing a skill through security-role sharing need both the selected Dataverse security role and Skill Sharing Role. General access and direct sharing are separate access methods.

**Autonomy & actions**
- Skills guide what agents do with their connected tools, so they influence actions.

**Change & support**
- Activating an updated skill changes the instructions available to agents that use it; editing and saving a working copy alone does not change the active version.

## Cost and licensing

Billing follows the experience that uses the skill, according to the preview cost page for Business Applications in Work IQ. Licensed Microsoft 365 Copilot Chat business-data grounding is included in the applicable entitlement and is not charged extra as a Work IQ API interaction. Work IQ consumption that supports a Cowork task is attributed to Cowork. Coding agents or custom integrations that call Work IQ directly appear under Work IQ API, and Work IQ API usage consumes Copilot Credits shared with other eligible services.

Learn also says that for consumption-based services, usage of underlying application services may continue to incur licence fees during the preview period. Specific pricing for business skills is not yet published.

## Scope

Dataverse environments where Work IQ is on, either through Microsoft's default for eligible new public production environments (see What's changing for the exceptions) or because a Power Platform admin turned it on. Used in Copilot, Work IQ connected agents and agents connected to the Dataverse MCP server.

The roadmap lists Worldwide (Standard Multi-Tenant). Learn states that Business Applications in Work IQ is not currently available in sovereign or government cloud environments, including DoD, GCC and GCC High.

## Governance guidance

### Before rollout
- Decide which environments take part in Work IQ.

### At rollout
- Write descriptions that state what a skill does and when to use it.
- Test representative requests before sharing widely.

### After rollout
- Track agent outcomes against the intended process.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Work IQ participation for a Dataverse environment</strong><br><small>Environment</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › environment › Settings › Product › Features › Work IQ <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation#environment-features-for-work-iq" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Business Applications data in Work IQ available to Copilot (tenant)</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Business Applications data in Work IQ available to Copilot <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#cascading-control-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Allowed MCP clients for the Dataverse MCP server</strong><br><small>Environment</small><br><small class="controls__note">The request body sets isenabled to false to disable the client.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Advanced Settings › Allowed MCP Clients <a href="https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse#enable-business-skills-in-dataverse" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [organization URI]/api/data/v9.2/allowedmcpclients({allowedmcpclientid})</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Work IQ MCP server access in Microsoft 365</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Block <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access#work-iq-mcp-server-access-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The tenant setting cascades over the environment features. Who can author and share a skill is a Dataverse matter: ownership, sharing and security roles including the Skill Sharing Role. Skills are shared in Power Apps by selecting a skill and then **Share**; **Manage access** shows who has access and lets you change or remove it ([Create and use business skills](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills#share-a-business-skill)).

For Allowed MCP Clients, the Dataverse Web API reference documents the allowedmcpclients entity set, and the Dataverse CLI reference documents `dataverse mcp allow <appId>` for allowing an application ([Dataverse CLI reference](https://learn.microsoft.com/power-apps/developer/data-platform/cli/reference)). Microsoft Learn documents no API for the other three settings at the time of writing (November 2026). The [quickstart](https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/quickstart) walks through enabling an environment end to end.

## Open questions

- Pricing and metering at general availability.
- Audit coverage of skill creation and use.
- On what date will EU and EFTA environments be enabled by default?

<!-- rationale
risk: Medium. Skills steer agent behaviour across surfaces, so a wrong or over-shared skill changes how agents act on business processes.
cost: Variable. The meter is Copilot Credits for Work IQ API and Cowork use; licensed Microsoft 365 Copilot Chat business-data grounding is included in the applicable entitlement. No rate specific to business skills is published.
impact: Medium. Affects makers, process owners and users of agents that discover skills.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; licensing.notes; Cost and licensing; sources: preview labels / availability: The briefing broadly describes business skills and their Learn documentation as preview or prerelease. | Found: Dataverse intelligence (preview) ... [This section is prerelease documentation and is subject to change.] ... This is a preview feature. | Fix: Report the documentation distinction instead of a blanket preview label: replace 'the Learn page is marked preview' with 'Learn describes Business Applications access through Work IQ MCP and Microsoft Copilot Studio as generally available; access through Cowork is in public preview.' Cite https://learn.microsoft.com/power-apps/user/use-business-apps-work-iq. Remove '(prerelease documentation)' after 'default-settings page', the standalone 'Preview.' in licensing.notes, and 'preview' before 'cost page'. Remove '(preview)' from the overview, create-and-use, default-settings and understand-costs source titles; retain the general feature-settings reference's preview qualification. | Source: https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview
- [supported, minor] rationale: cost / cost: Cowork use consumes Copilot Credits. | Found: Copilot Cowork, Copilot Studio agents, and Work IQ API can consume Copilot credits from a shared tenant pool. | Fix: Add https://learn.microsoft.com/plugins/cost-considerations#manage-shared-copilot-credits to sources with title 'Plan licensing and cost' and kind 'learn' to support the existing Cowork Copilot Credits statement. | Source: https://learn.microsoft.com/plugins/cost-considerations#manage-shared-copilot-credits
- [supported, minor] controls[1].ui; Governance controls: second row / admin-path: The tenant setting is at Microsoft 365 admin center > Copilot > Settings > View all > Business Applications data in Work IQ available to Copilot. | Found: select Copilot > Settings. ... select View all > Business Applications data in Work IQ available to Copilot. ... To turn off access for everyone, select No users. | Fix: Complete the path from the correct pane to its disabling option: set controls[1].ui.path and its rendered path to 'Copilot > Settings > View all > Business Applications data in Work IQ available to Copilot > No users'. Keep the documentation link. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#cascading-control-settings
- [supported, minor] controls[2].ui; Governance controls: third row / admin-path: Allowed MCP Clients is reached in Power Platform admin center through Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Advanced Settings > Allowed MCP Clients. | Found: Go to Manage > Environments ... Settings ... Product ... Features ... Dataverse Model Context Protocol ... Go to Advanced Settings. ... In Advanced Settings > Allowed MCP Clients, open Enterprise Copilot Platform, set Is Enabled to No | Fix: Complete the route from the client list to its setting: set controls[2].ui.path and its rendered path to 'Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Go to Advanced Settings > Allowed MCP Clients > client > Is Enabled'. Keep the documentation link. | Source: https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse#enable-business-skills-in-dataverse
- [supported, minor] controls[3].ui; Governance controls: fourth row / admin-path: The tenant-wide Work IQ MCP server is blocked in Microsoft 365 admin center at Agents > Tools > Work IQ MCP > Block. | Found: This control applies to the entire Work IQ MCP server ... Select Agents > Tools. ... Select Work IQ MCP. ... To block access to the server, select Block. | Fix: Keep the route supported by the cited feature page, but add this sentence after the table: 'The general MCP administration guide includes the Registry tab: Agents > Tools > Registry > Work IQ MCP > Block.' Cite https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers#block-or-allow-an-mcp-server and add that URL to sources. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access#work-iq-mcp-server-access-control
-->
