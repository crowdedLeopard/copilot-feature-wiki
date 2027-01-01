---
title: "Sales agent: follow Dataverse business skills for your sales processes"
slug: "m365-copilot-use-dataverse-business-skills-in-sales-agent"
roadmapId: 571394
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Sales agent can follow business skills: natural-language process instructions stored in Dataverse. Admins turn on Work IQ and Dataverse MCP access per environment. The roadmap item is now Launched; review fit before skills reach sellers."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "December CY2026"
previewDate: "September CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Learn lists Microsoft 365 Copilot and Dynamics 365 Sales licences as prerequisites for Sales agent users, and a Dynamics 365 Sales and Dataverse licence for the environment. A separate price or meter for business skills is not yet published."
audiences: ["power-platform-admin","m365-admin","maker","end-user"]
tags: ["sales-agent","business-skills","dataverse","work-iq","dataverse-mcp","mcp","skills","dynamics-365","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 571394"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571394"
    kind: "roadmap"
  - title: "Enable business skills in Dataverse for Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse"
    kind: "learn"
  - title: "Create and use business skills"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills"
    kind: "learn"
  - title: "Business skills overview"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-overview"
    kind: "learn"
  - title: "Manage participation in Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    kind: "learn"
  - title: "Business Applications in Work IQ default settings"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    kind: "learn"
  - title: "Use Sales agent in Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/use-sales-chat"
    kind: "learn"
  - title: "Read and update environment settings"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/organization-table"
    kind: "learn"
  - title: "Whether Sales agent can reach the Dataverse MCP server (Enterprise Copilot Platform client) (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    kind: "learn"
  - title: "Whether an individual business skill is available to agents (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/skill"
    kind: "learn"
videos: []
related: ["business-skills","m365-copilot-copilot-cowork-access-business-applications-with-work-iq","dataverse-mcp","work-iq","m365-copilot-create-and-update-crm-records-from-sales-agent"]
controls:
  - governs: "Whether Work IQ, and so business skills, is on in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > environment > Settings > Product > Features > Work IQ"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    api: null
    note: "Power Platform Administrator role. Learn says turning Work IQ off prevents agents using Dataverse business skills in the environment."
  - governs: "Whether Sales agent can reach the Dataverse MCP server (Enterprise Copilot Platform client)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Go to Advanced Settings > Active Allowed MCP Clients > Enterprise Copilot Platform > Is Enabled"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse"
    api:
      kind: "rest"
      call: "PATCH [organization URI]/api/data/v9.2/allowedmcpclients(allowedmcpclientid)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    note: "The request body sets isenabled. Blocks Sales agent MCP access."
  - governs: "Whether any MCP client can use the Dataverse MCP server in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Allow MCP clients to interact with Dataverse MCP server (GA version)"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse"
    api: null
    note: "Learn lists this as the way to block all MCP clients, not only Sales agent."
  - governs: "Whether an individual business skill is available to agents"
    scope: "environment"
    ui:
      surface: "Power Apps (maker)"
      path: "environment > More > Business skills > skill > Deactivate"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills"
    api:
      kind: "rest"
      call: "PATCH [organization URI]/api/data/v9.2/skills(skillid)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/skill"
    note: "The request body sets statecode. Deactivating keeps the skill's content and version history."
confidence: "high"
created: "2026-11-20"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:18:55"
changes:
  - date: "2026-11-20"
    note: "First briefing for this item, based on the preview Learn pages for enabling business skills in Dataverse for Sales agent."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after verification: a skill must exist, be active and be accessible to the seller; disabling the Enterprise Copilot Platform client blocks Sales agent MCP access; removed the Share step from the checklist."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected after verification: the controls notes no longer rank the three switches from broadest to narrowest; added that the feature settings page lists Work IQ as Off by default; removed the sharing-review and author-permission checklist lines that had no control row."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-16"
    note: "Status moved to Launched with a December CY2026 target; added that connected agents can create and update skills, Skill Builder and upload, and Sales agent's confirmed CRM updates."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 86
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a688a0713f340d17979e2dfb206170b8"
---

## What's changing

Sales agent in Microsoft 365 Copilot can use business skills: natural-language instructions, stored in Dataverse, that describe how your organisation does a piece of work. The roadmap item gives lead qualification, pipeline reviews, account planning, opportunity scoring and account briefs as examples. Sellers ask Sales agent questions in natural language, and the answers follow the skills their organisation has defined.

Microsoft's Learn page for this feature says that after the required Dataverse features are enabled, Sales agent discovers and uses these skills with your Dynamics 365 data through the Dataverse Model Context Protocol (MCP) server. An administrator turns on **Turn on Business Applications in Work IQ** in the environment, selects **Allow MCP clients to interact with Dataverse MCP server (GA version)**, and checks that the **Enterprise Copilot Platform** MCP client is enabled, which the page says is the client Sales agent uses. Skill authors then create a skill in Power Apps (from scratch with the Skill Builder agent, or by uploading a markdown or zip file), activate it, and test it by asking Sales agent "What business skills do I have?". Business skills are not supported when Sales agent is used on a mobile device.

The roadmap item now shows Launched, with a preview date of September CY2026 and a target date of December CY2026, and lists both the Preview and General Availability phases, Worldwide (Standard Multi-Tenant), and the Desktop and Web platforms.

## Why it matters

Business skills let an organisation put its own sales process in front of every seller who uses Sales agent, without changing the agent itself. That is also the risk: the text of a skill decides how the agent answers, and anyone who can author and share a skill, or an agent connected to Work IQ or the Dataverse MCP server that creates or updates one, can change what sellers are told.

The roadmap says administrators enable the required Dataverse capabilities, and the Learn steps ask for that, so a skill must exist, be active and be accessible to the seller before Sales agent uses it. Learn also says Business Applications in Work IQ is on by default for new public production environments (EU and EFTA, government-related and non-production environments are exceptions), so check which environments already have Work IQ on before you plan the rollout.

## Risk assessment

**Data exposure**

- Skills can carry attached reference files; Learn gives policy documents, standard operating procedures, templates, forms and calculations as examples, with a 20 MB limit. Treat each skill and its resources as content that sellers' agent sessions can retrieve.
- A skill can be made available to everyone in the environment (general access); skills are user-owned by default.

**Security & identity**

- Learn says business skills are stored in Dataverse and follow Dataverse security patterns. Users need at least the Basic User security role to see organisation-level skills, and the Basic User role can create skills its holder owns.
- Sharing a skill by security role needs the user to hold both that role and the **Skill Sharing Role**, so a role alone does not grant access.

**Autonomy & actions**

- Learn describes skills as natural-language instructions and not executable code, and says the agent uses its connected tools to carry out the process. The Use Sales agent page says Sales agent can update opportunity records and add notes, and that confirmation is required before any update is saved to your CRM.
- Copilot or an agent connected to Work IQ or the Dataverse MCP server can create or update a skill (the `upsert_skill` tool) or delete one (`delete_skill`), so skill content can change outside the Power Apps editor.
- Learn says agent selection of skills is probabilistic, so the same request may not always pick the same skill.

**Change & support**

- The Business skills page does not currently show per-skill runtime usage or feedback, so plan test cases for support questions.
- Changes to MCP or Work IQ settings apply to new agent interactions; users might need to refresh an existing session.

## Cost and licensing

Learn's page on enabling business skills for Sales agent lists these prerequisites: the environment has an appropriate licence for Dynamics 365 Sales and Dataverse, and users who access Sales agent have the required Microsoft 365 Copilot and Dynamics 365 Sales licences.

The Use Sales agent page gives two licensing options. A Microsoft 365 Copilot licence plus access to Dynamics 365 Sales or Salesforce gives CRM data and Microsoft 365 Graph grounding. Dynamics 365 Sales Enterprise or Premium access without a Microsoft 365 Copilot licence gives CRM data only.

A separate price, meter or credit rate for business skills is not yet published. The Work IQ default settings page notes that some features use extra storage for search indexes, naming semantic modelling and access to Power Apps and Dynamics 365 data through Microsoft 365 Copilot Chat. The other indirect cost is the time of the people who write, test and share skills.

## Scope

Sellers use skills through Sales agent in Microsoft 365 Copilot. The Learn page names System Administrator, System Customizer, Environment Maker or Power Platform Administrator permissions for administrators and skill authors in the Dynamics 365 environment, and at least the Basic User security role for each user who needs the skills.

Sales agent must be connected to the same Dynamics 365 organisation in which business skills are enabled; the page says to check this under **Sources** in Sales agent. The roadmap item lists Worldwide (Standard Multi-Tenant) only, and the Desktop and Web platforms. Business skills are not supported on mobile.

Learn documents a separate page for Sales agent connected to Salesforce; this briefing covers the Dataverse (Dynamics 365) route only.

## Governance guidance

### Before rollout

- Identify the Dynamics 365 environments that Sales agent is connected to, and check which of them already have **Work IQ** turned on (Power Platform Administrator).
- Agree a naming and review process for skills, so each skill has a clear description of what it does and when to use it.

### At rollout

- Turn on Work IQ for the pilot environment, select **Allow MCP clients to interact with Dataverse MCP server (GA version)**, and confirm that **Enterprise Copilot Platform** is enabled in the Allowed MCP Clients list.
- Create one simple read-only test skill, activate it, and ask Sales agent "What business skills do I have?" with a test seller account that holds at least the Basic User role.

### After rollout

- Review active skills and deactivate any that give wrong or outdated guidance.
- Collect seller feedback through test requests, since the Business skills page shows no per-skill usage.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Work IQ, and so business skills, is on in an environment</strong><br><small>Environment</small><br><small class="controls__note">Power Platform Administrator role. Learn says turning Work IQ off prevents agents using Dataverse business skills in the environment.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › environment › Settings › Product › Features › Work IQ <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Sales agent can reach the Dataverse MCP server (Enterprise Copilot Platform client)</strong><br><small>Environment</small><br><small class="controls__note">The request body sets isenabled. Blocks Sales agent MCP access.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Go to Advanced Settings › Active Allowed MCP Clients › Enterprise Copilot Platform › Is Enabled <a href="https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [organization URI]/api/data/v9.2/allowedmcpclients(allowedmcpclientid)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether any MCP client can use the Dataverse MCP server in an environment</strong><br><small>Environment</small><br><small class="controls__note">Learn lists this as the way to block all MCP clients, not only Sales agent.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Allow MCP clients to interact with Dataverse MCP server (GA version) <a href="https://learn.microsoft.com/microsoft-sales-copilot/business-skills-dataverse" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an individual business skill is available to agents</strong><br><small>Environment</small><br><small class="controls__note">The request body sets statecode. Deactivating keeps the skill's content and version history.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>environment › More › Business skills › skill › Deactivate <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [organization URI]/api/data/v9.2/skills(skillid)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/skill" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The first three rows are the switches Learn names for turning business skills for Sales agent on or off in an environment. Turning off Work IQ prevents agents from using Dataverse business skills in the environment; clearing the MCP setting blocks all MCP clients; disabling the Enterprise Copilot Platform client blocks Sales agent MCP access.

Microsoft Learn documents no automation for the two Features-page toggles at the time of writing (December 2026). The Enterprise Copilot Platform client is a record in the allowed MCP clients table, so the call in the table changes that record.

Who can see an individual skill is set with the **Share** command on the Business skills page (general access, security role access or direct access); see /concepts/business-skills/ and /concepts/security-roles/.

## Open questions

- Which tools can Sales agent call when it follows a skill, and can a skill lead it beyond the opportunity updates and notes the Use Sales agent page describes? Watch the Sales agent pages on Microsoft Learn.
- Will Microsoft publish a licence or meter specific to business skills now that the roadmap item shows Launched? Watch Message center and the Sales agent licensing page.
- How will existing environments be handled, given that Learn says the plan to turn on Business Applications in Work IQ for existing environments has been deferred?
- Will Microsoft document an API or CLI command for the Work IQ and Allow MCP clients toggles on the Features page? Watch the Power Platform API and pac CLI references.

<!-- rationale
risk: Medium. A business skill steers Sales agent's answers and can be shared with everyone in an environment, and agents connected to Work IQ or the Dataverse MCP server can create and update skills, so a wrong or over-shared skill reaches sellers.
cost: Low. Learn lists Microsoft 365 Copilot and Dynamics 365 Sales licences as prerequisites for Sales agent users; a separate charge for business skills is not yet published, so the known cost is admin and author time.
impact: Medium. Sellers using Sales agent notice changed answers once skills are active; admins, makers and skill authors do the set-up.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / default: Business Applications in Work IQ is on by default for new public production environments. | Found: Business Applications in Work IQ is on by default for new public production environments created for new or existing tenants. | Fix: Retain the default-settings statement and its exceptions. Add: 'The feature-settings reference separately lists Turn on Dataverse intelligence (Work IQ) for agents and AI experiences as Off by default.' Cite https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview in sources. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings
- [supported, minor] Scope / availability: Microsoft Learn provides separate instructions for business skills when Sales agent is connected to Salesforce. | Found: This article explains how to enable business skills in msdyn_viva, give Salesforce users access, add the required Salesforce metadata to each skill, and verify the setup in Sales agent. | Fix: Cite https://learn.microsoft.com/microsoft-sales-copilot/business-skills-salesforce for the existing sentence about separate Salesforce instructions and add that URL to sources. | Source: https://learn.microsoft.com/microsoft-sales-copilot/business-skills-salesforce
- [supported, minor] front matter: defaultState; summary / default: The Sales agent Dataverse business-skills route requires administrator opt-in. | Found: By default, the Microsoft Copilot Studio client for Dataverse MCP is enabled for all environments. You must enable the additional clients in the Power Platform admin center before you can connect to the client. | Fix: Keep defaultState as admin-opt-in. Add https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable to sources and add to the setup explanation: 'The MCP configuration page says clients other than the default Copilot Studio client must be enabled in the Power Platform admin center.' | Source: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable
-->
