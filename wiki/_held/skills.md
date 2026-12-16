---
kind: "concept"
title: "Agent skills: which reusable instructions can Copilot load, and who controls them?"
slug: "skills"
summary: "A skill is a SKILL.md package of task instructions, with optional files and scripts, that Copilot or an agent loads when a request matches. Administrators decide which skill packages users can reach, and site owners decide which site skills run."
created: "2026-12-10"
updated: "2026-12-10"
version: 2
tags: ["skills","copilot-in-sharepoint","copilot-chat","cowork","declarative-agents","plugins","agent-governance","admin-controls","agent-365"]
covers: []
sources:
  - title: "Extend Copilot in SharePoint with skills"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    kind: "learn"
  - title: "Build skills for Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/plugins/build-copilot-chat-skills"
    kind: "learn"
  - title: "Skills in declarative agents"
    url: "https://learn.microsoft.com/plugins/declarative-agent-skills"
    kind: "learn"
  - title: "Manage plugins, skills, and MCP servers"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "Govern access, tools, and connections for plugins and agents"
    url: "https://learn.microsoft.com/plugins/manage"
    kind: "learn"
  - title: "Use Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/use-cowork"
    kind: "learn"
  - title: "Manage Copilot Cowork for your organization"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Update Copilot package"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "List packages"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list"
    kind: "learn"
  - title: "Business skills overview"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-overview"
    kind: "learn"
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
related: ["plugins","business-skills","declarative-agents","spending-policies","brand-kits","sharepoint-extending-ai-in-sharepoint-using-custom-skills","microsoft-copilot-studio-discover-and-add-skills-from-the-skill-catalog","powerpoint-skills-in-brand-kit"]
controls:
  - governs: "Blocking a standalone skill package, or a plugin that bundles skills, for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin or skill > Block > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta API; requires a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All (delegated). Blocks the whole package, not one skill inside it."
  - governs: "Which users and groups can use a skill package"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin or skill > Users > All users / No users / Specific users and groups"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Request-body properties availableTo and allowedUsersAndGroups. Beta API."
  - governs: "Installing a skill package for users without them adding it themselves"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > plugin or skill > Install > All users or Specific users or groups > Next > Install"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Request-body properties deployedTo and acquireUsersAndGroups. Uninstall is on the same page."
  - governs: "Inventory of skill packages in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "GET https://graph.microsoft.com/v1.0/copilot/admin/catalog/packages"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list"
    note: "Filter elementTypes on AgentSkills; an unfiltered request returns only titles that contain an agent."
  - governs: "Which site skills are enabled on a SharePoint site"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site skills > skill > Enable or Disable"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    api: null
    note: "Site owner control. New and uploaded site skills are enabled by default."
confidence: "medium"
dependents: 17
changes:
  - date: "2026-12-10"
    note: "New page: what an agent skill is, where each kind of skill is stored, and the package and site controls that govern skills."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the Graph permissions note: only the block and update calls are beta and need delegated ReadWrite; the list call is v1.0 and accepts Read.All. Removed an unsupported checklist item and cited the Business skills and People Skills pages."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "0e89432414daa5839264c3f048964023"
---

## What it is

A skill is a reusable set of written instructions that tells Copilot, or an agent, how to carry out one task the same way each time. Microsoft describes it as a file directory with a required `SKILL.md` file, plus optional resource files and scripts; `SKILL.md` holds the instructions that direct the model.

Copilot loads a skill when a request matches it, or when the user names it. In Copilot Chat, users can pick an installed skill or let Copilot choose it, and they control automatic invocation for each skill.

### Where skills live

| Kind | Where it lives | Who governs it |
| --- | --- | --- |
| Copilot in SharePoint personal skill | Owner's OneDrive | The user, under OneDrive policies |
| Copilot in SharePoint site skill | Site's Agent Assets library, `/Agent Assets/Skills/<skill-name>/SKILL.md` | Site admin, under SharePoint permissions |
| Copilot Chat uploaded skill | Tenant-scoped SharePoint Embedded containers | User; sensitivity labels honoured |
| Copilot Cowork skill | User's OneDrive `/Documents/Cowork/skills/` | User |
| Standalone or plugin skill package | Microsoft 365 admin center, Agents > Tools | Administrator, under Agents > Tools |
| Declarative agent skill | Attached to the agent | Agent author and agent controls |

Copilot in SharePoint also ships built-in skills that Microsoft maintains and users cannot edit.

The word has two other senses. Business skills are process instructions stored in Dataverse for agents; see [/concepts/business-skills/](/concepts/business-skills/). People Skills, the skills on a person's profile card, is a separate feature and is not covered here.

## Why it matters

A skill changes what Copilot does without changing what it can reach. Microsoft states that neither personal nor site skills expand user permissions, so the risk is not new access but new behaviour: a shared skill steers every run that loads it, and by default a site skill created by any member with Edit permission can be used by members with View permission.

Controls sit in two places. Packaged skills (standalone skill packages, and skills inside plugins) are governed in the Microsoft 365 admin center with the same actions as plugins. Skills that users and site members write in Copilot in SharePoint have no admin switch; Microsoft states there are no separate admin controls to turn them on or off. They are governed as files, through site permissions, retention, sensitivity labels and auditing.

## Cost and licensing

- A separate licence or meter for skills themselves: Not yet documented. Check the licence of each host that runs skills: Copilot Chat, Copilot in SharePoint, Cowork and agents.
- Copilot Cowork, one host that runs skills, is reached through a spending policy that selects Cowork; see [/concepts/spending-policies/](/concepts/spending-policies/) and [/concepts/copilot-credits/](/concepts/copilot-credits/).
- Managing skill packages through the Package Management API in Microsoft Graph requires a Microsoft Agent 365 licence.

## Risks and limits

- **No tenant switch for SharePoint skills.** Microsoft documents no admin control to turn Copilot in SharePoint skills on or off; site skills are limited through site permissions and the Site skills page.
- **Edit means author.** By default any user with Edit permission on a site can create a site skill and any user with View permission can use it. New and uploaded site skills are enabled by default, so a member's skill is live for the site when saved.
- **You cannot block one skill inside a plugin.** Blocking applies to the whole package. Blocking a package also does not revoke the permissions or credentials of the services it connects to.
- **Delete only removes your own uploads.** Delete applies only to plugins and skills uploaded to your tenant; deleting is not available for skills from the Microsoft 365 Store.
- **Information Barriers turn Chat skills off.** In tenants that use Microsoft Purview Information Barriers, skills are not supported in Copilot Chat, and end users cannot add skills to declarative agents they create.
- **Scripts are limited.** Skill scripts in Copilot Chat cannot install packages or make authenticated network calls at runtime. Skills in Copilot in SharePoint cannot connect to external systems or run custom code.
- **Chat skill files lose some protection.** User-defined permissions and Double Key Encryption are not supported on uploaded Chat skill files.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Blocking a standalone skill package, or a plugin that bundles skills, for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Beta API; requires a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All (delegated). Blocks the whole package, not one skill inside it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin or skill › Block › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use a skill package</strong><br><small>User</small><br><small class="controls__note">Request-body properties availableTo and allowedUsersAndGroups. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin or skill › Users › All users / No users / Specific users and groups <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Installing a skill package for users without them adding it themselves</strong><br><small>User</small><br><small class="controls__note">Request-body properties deployedTo and acquireUsersAndGroups. Uninstall is on the same page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin or skill › Install › All users or Specific users or groups › Next › Install <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Inventory of skill packages in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Filter elementTypes on AgentSkills; an unfiltered request returns only titles that contain an agent.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET https://graph.microsoft.com/v1.0/copilot/admin/catalog/packages</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which site skills are enabled on a SharePoint site</strong><br><small>Site</small><br><small class="controls__note">Site owner control. New and uploaded site skills are enabled by default.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site skills › skill › Enable or Disable <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The admin-centre actions apply to a skill package as a whole. Managing a skill uses the same actions and steps as managing a plugin; publisher-category settings are explained on [/concepts/plugins/](/concepts/plugins/).
- The block and update calls use beta and require delegated CopilotPackages.ReadWrite.All. The list call uses v1.0 and accepts delegated or application CopilotPackages.Read.All, with CopilotPackages.ReadWrite.All as a higher-privileged permission. An unfiltered list returns only titles that contain an agent, so filter `elementTypes` on `AgentSkills` to see skills.
- For site skills, restrict who can author by breaking permission inheritance on the Agent Assets library. Personal skills follow OneDrive retention, sensitivity, auditing and lifecycle policies; site skill files take SharePoint permissions, retention, sensitivity labels and auditing like other site content.
- Cowork access is set by spending policy, not by these controls. In Cowork, tenant plugin settings can stop plugins from appearing to users.
- Microsoft documents no admin control over personal skills in Copilot in SharePoint; they are governed as OneDrive files.

## What to check

- List skill packages in Agents > Tools, or through the packages API filtered on `AgentSkills`, and decide which to keep.
- Set user availability on each skill package to the users or groups who need it.
- Block any skill package you do not want agents or users to reach.
- Review Settings > Site skills on sites with many Edit members, and disable skills the site owner has not approved.
- Check whether your tenant uses Information Barriers before planning Copilot Chat skills.

## Open questions

- Will Microsoft add a tenant or per-site setting to turn Copilot in SharePoint skills off, or to stop members creating site skills?
- Which audit events record the creation, editing and running of a skill, and under which activity names?
- Does the Agent and plugin access publisher setting apply to standalone skill packages as well as plugins?
- Is there an admin control for skills that users upload to Copilot Chat or save in Cowork?

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is, second paragraph; Cost and licensing / licensing: In Copilot Chat, users can pick an installed skill, without a stated restriction to Premium users. | Found: Skills in Copilot Chat are currently available only to users with Microsoft Copilot (Premium). They aren't available to Copilot Chat (Basic) users. | Fix: Qualify the Copilot Chat description with: 'Skills in Copilot Chat are available only to users with Microsoft Copilot (Premium); they are not available to Copilot Chat (Basic) users.' Cite https://learn.microsoft.com/plugins/build-copilot-chat-skills. Retain the separate statement about checking each host's licence. | Source: https://learn.microsoft.com/plugins/build-copilot-chat-skills
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Where skills live, Copilot Cowork skill / behaviour: Copilot Cowork skills live in the user's OneDrive /Documents/Cowork/skills/ folder. | Found: Cowork saves the skill to your OneDrive `/Documents/Cowork/skills/` folder, where it becomes available in your next session. | Fix: Change the table's Kind cell from 'Copilot Cowork skill' to 'Copilot Cowork custom skill'. The cited storage instructions describe custom skills, not every built-in or plugin skill. | Source: https://learn.microsoft.com/copilot/cowork/use-cowork
- [contradicted, minor] What to check, Information Barriers bullet / consistency: The checklist tells readers to check their tenant's Information Barriers configuration, but the controls table has no Information Barriers row. | Found: Checklist: 'Check whether your tenant uses Information Barriers before planning Copilot Chat skills.' The five controls rows cover package blocking, availability, installation, inventory and site skill enablement only. | Fix: Remove the final What to check bullet about checking Information Barriers. Keep the documented Information Barriers restriction in Risks and limits; no additional control row is requested.
-->
