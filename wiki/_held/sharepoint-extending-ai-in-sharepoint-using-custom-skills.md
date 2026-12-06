---
title: "SharePoint: custom skills turn Copilot in SharePoint prompts into reusable personal and site workflows"
slug: "sharepoint-extending-ai-in-sharepoint-using-custom-skills"
roadmapId: 559800
topic: "modern-work"
products: ["SharePoint"]
summary: "Users of Copilot in SharePoint can save multistep workflows as personal or site skills. Any site member with Edit permission can create a site skill that loads for View members. There is no admin switch for skills, so set site and spend controls."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: "April CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Creating and managing skills is listed as included with the Microsoft 365 Copilot licence. Skills in scheduled AI automations are advanced work that needs a spending policy covering Advanced work in SharePoint and consumes Copilot Credits."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","skills","m365-copilot","copilot-credits","spending-policies","restricted-content-discovery"]
sources:
  - title: "Extend Copilot in SharePoint with skills"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    kind: "learn"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 559800"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559800"
    kind: "roadmap"
videos: []
related: ["sharepoint-site-skills-in-copilot-in-sharepoint","m365-copilot-copilot-in-sharepoint","restricted-content-discovery","spending-policies","copilot-credits"]
controls:
  - governs: "Tenant-wide switch to turn skills on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "The skills page states there are no separate admin controls to turn skills on or off."
  - governs: "Whether Copilot in SharePoint, and so skills, appears on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Per the get-started page, Copilot in SharePoint and AI actions don't appear on a site with this enabled. Requires a Copilot licence and SharePoint Advanced Management."
  - governs: "Which site skills are enabled on a site"
    scope: "site"
    ui:
      surface: "SharePoint site"
      path: "Settings > Site skills > skill > Disable"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    api: null
    note: "Site owner control. New and uploaded skills are enabled by default."
  - governs: "Who can use advanced work in SharePoint, and monthly Copilot Credit limits for it"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta API. The request body sets periodLimit and perUserLimit. At the limit, usage-based features pause until the next month."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-17T23:15:06"
changes:
  - date: "2026-12-06"
    note: "New briefing: personal and site skills in Copilot in SharePoint, with licensing, Copilot Credits for scheduled automations and the site and spend controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 73
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "77f6646cd42e16818eb29aa6d11ced84"
---

## What's changing

Copilot in SharePoint can now save a repeatable, multistep workflow as a **skill** that users reuse in later prompts. A user asks Copilot in natural language to create one, the built-in **Create skill** capability drafts it, and the user reviews the draft before saving.

There are two kinds. A **personal skill** belongs to the user, is stored in their OneDrive and is available to them across SharePoint sites. A **site skill** is a Markdown file stored in the site's **Agent Assets** library under `/Agent Assets/Skills/<skill-name>/SKILL.md`, is owned and managed by the site admin, and is available only on that site. By default any user with **Edit** permission on a site can create a site skill and any user with **View** permission can use it. When a user prompts, Copilot in SharePoint automatically loads the skills it needs, and a skill indicator card in chat shows that one was loaded. New and uploaded site skills are enabled by default. Copilot in SharePoint also ships built-in skills, available by default, which users can list by typing `/skills` in chat.

Skills chain the same built-in capabilities of Copilot in SharePoint, such as summarising content, organising files and folders and working with lists. Microsoft states that skills can't connect to external systems or execute custom code, and that a skill can only perform actions the user already has permission to do.

The roadmap item is **Launched**, with a preview date of April CY2026 and a target of May CY2026, and lists both General Availability and Preview phases. The Learn get-started page for Copilot in SharePoint says the product is in public preview and that general availability begins rolling out on September 30, 2026.

## Why it matters

Skills let site members write reusable instructions that act on shared content, and Microsoft states there are no separate admin controls to turn skills on or off. So in any tenant where Copilot in SharePoint is available, use begins when a licensed user chooses to create a skill, and a site skill one member saves becomes something every other member's Copilot can load on that site. A badly written site skill that, for example, reorganises files or updates a shared list will do so for each person who triggers it, within that person's permissions.

The levers an administrator has are the ones around Copilot in SharePoint itself: Restricted Content Discovery per site, the site owner's **Site skills** page, and the spending policy that decides who can run advanced work in Copilot Credits. Tenants that limited Copilot in SharePoint with the preview `KnowledgeAgentScope` cmdlets should note that Microsoft honoured those settings only until November 1, 2026; after that date the page says to manage availability with Site AI settings and Restricted Content Discovery.

## Risk assessment

**Data exposure**
- Skills do not widen access: Microsoft states a skill can act only on sites and content the person running it can already access. Exposure therefore follows existing site permissions, so oversharing on a site carries into what skills there can touch.
- Skill definitions are files. Personal skills sit in OneDrive and are subject to OneDrive retention, sensitivity, auditing and lifecycle policies; site skill files take standard SharePoint file governance (permissions, retention, sensitivity labels, auditing).

**Security & identity**
- The page ties a skill's reach to the permissions of the person running it, not its author. A skill written by one member can make changes under another member's access when their prompt loads it.
- Skills can't connect to external systems or execute custom code, per the feature page.

**Autonomy & actions**
- Copilot loads matching skills automatically, so a user can trigger a site skill without naming it. Microsoft's own example site skill adds documents to a list and creates the list if it doesn't exist.
- Skills in scheduled AI automations are listed as advanced work in Copilot Credits; per-user and policy credit limits govern that spend (see the spending policy row).

**Change & support**
- Microsoft documents no tenant-wide switch for skills; site owners enable, disable, version and delete site skills on **Settings > Site skills**, and expect questions from owners who find skills they did not create.
- The **Agent Assets** library is created automatically with the first site skill and can't be deleted. Editing the .md file directly can break how Copilot interprets the skill; earlier versions can be restored from the **Versions** tab.

## Cost and licensing

**Licence.** Users need an active Microsoft 365 Copilot licence to use Copilot in SharePoint. The get-started page lists **Create and manage skills** among the capabilities included with that licence, with no opt-in step.

**Meter.** Advanced work in Copilot in SharePoint consumes Copilot Credits through usage-based billing, and the page lists "multistep, complex AI workflows, such as skills in scheduled AI automations" in that column. It needs a spending policy in the Microsoft 365 admin center that includes **Advanced work in SharePoint**, and available credits. Users with credits are asked to approve credit use before Copilot continues; users without credits are told what Copilot can't complete. The page says consumption varies with the type and complexity of the task and the nature and volume of content, and points to the Copilot Credits Guide for examples.

**Limits.** The spending policy's **Limits and alerts** set a monthly limit. When it is reached, usage-based features pause until the next month; users are warned when 20% remains and can request more credits from that prompt. Existing cost management policies might automatically include newly available services if **Allow new agents and services as they become available** is turned on.

**Indirect costs.** Site owner time to review site skills, and admin time to scope the spending policy.

## Scope

- **Users:** people with a Microsoft 365 Copilot licence on sites where Copilot in SharePoint is available. **Edit** permission is needed to create a skill and **View** to run one.
- **Ownership:** personal skills belong to the user; site skills are owned and managed by the site admin, and site owners use the **Site skills** page.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only. The get-started page states that GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** Web, per the roadmap item.
- **Prerequisites:** none beyond site access; Copilot activates Agent Assets and creates the library when the first site skill is created.

## Governance guidance

### Before rollout
- List sites under permissions review or holding regulated content, and turn on **Restrict content from Microsoft Copilot** for them so Copilot in SharePoint, and with it skills, does not appear there.
- Check every existing spending policy for **Allow new agents and services as they become available**, since such a policy might pick up Advanced work in SharePoint without a decision.
- Brief site owners that any Edit member can save a site skill that View members' Copilot will load, and that **Settings > Site skills** is where they review and disable skills.

### At rollout
- Add a spending policy that includes **Advanced work in SharePoint** for the security groups that run skills at scale (Microsoft suggests content managers and site managers first), with limits and alerts set.
- Tell users that a skill acts only with their own permissions and that the skill indicator card in chat shows when one was loaded.

### After rollout
- Review the **Site skills** page on sensitive sites for each skill's creator and status, and disable skills the site owner has not agreed.
- Revisit the spending policy's monthly and per-user limits after the first month of use.
- Remove Restricted Content Discovery from sites once their review is complete; Microsoft describes it as a temporary governance control.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn skills on or off</strong><br><small>Tenant</small><br><small class="controls__note">The skills page states there are no separate admin controls to turn skills on or off.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint, and so skills, appears on a site</strong><br><small>Site</small><br><small class="controls__note">Per the get-started page, Copilot in SharePoint and AI actions don't appear on a site with this enabled. Requires a Copilot licence and SharePoint Advanced Management.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which site skills are enabled on a site</strong><br><small>Site</small><br><small class="controls__note">Site owner control. New and uploaded skills are enabled by default.</small></td><td data-label="Admin UI"><strong>SharePoint site</strong><br>Settings › Site skills › skill › Disable <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can use advanced work in SharePoint, and monthly Copilot Credit limits for it</strong><br><small>Group</small><br><small class="controls__note">Beta API. The request body sets periodLimit and perUserLimit. At the limit, usage-based features pause until the next month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft states there are no separate admin controls to turn skills on or off. Control comes from where Copilot in SharePoint appears, who holds Copilot Credits, and site permissions.
- Restricted Content Discovery: by default only SharePoint administrators can manage it; `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` lets site administrators manage it for their own sites. It requires a Copilot licence and SharePoint Advanced Management.
- Site owners can also use **Settings > Site AI** to hide the Copilot button on site pages for site visitors only; this does not remove Copilot for members.
- To restrict who creates site skills, the feature page says you can break permission inheritance on the **Agent Assets** library and apply more restrictive permissions.
- The preview `KnowledgeAgentScope` settings were honoured only until November 1, 2026.

## Open questions

- Will Microsoft add a SharePoint admin center setting or a `Set-SPOTenant` or `Set-SPOSite` parameter to turn skills off, or a tenant-wide list of site skills? Watch the skills Learn page and Message center.
- How many Copilot Credits does a skill consume when run in a scheduled AI automation? Watch the Copilot Credits Guide.
- Does the Learn page's public preview status, with general availability rolling out from September 30, 2026, apply to skills, given the roadmap item shows Launched with both General Availability and Preview phases?

<!-- rationale
risk: Medium. Any member with Edit permission can save a site skill that Copilot loads for everyone with View permission, and Microsoft states there are no separate admin controls for skills; skills act only within the running user's permissions and cannot reach external systems.
cost: Variable. Creating and managing skills is included with the Microsoft 365 Copilot licence, but skills in scheduled AI automations are advanced work billed in Copilot Credits through a spending policy.
impact: Medium. Users with a Microsoft 365 Copilot licence and site owners notice: skills appear in Copilot in SharePoint chat and on each site's Site skills page.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].api / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} configures both who can use advanced work in SharePoint and their credit limits. | Found: The following properties can be updated: displayName, periodLimit, perUserLimit, and billingMethods. | Fix: Keep the call, but narrow controls[3].governs to 'Monthly policy-wide and per-user Copilot Credit limits for advanced work in SharePoint'. Add to its note: 'This PATCH updates credit limits, not group assignments or service enablement.' The cited update reference documents only displayName, periodLimit, perUserLimit and billingMethods; audience and service settings use separate operations. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [contradicted, blocker] Scope: Prerequisites / licensing: There are no prerequisites beyond site access. | Found: To use Copilot in SharePoint: ... Users must have an active Microsoft 365 Copilot license. | Fix: Replace 'Prerequisites: none beyond site access' with 'Prerequisites: an active Microsoft 365 Copilot licence, access to a site where Copilot in SharePoint is available, and Edit permission to create skills or View permission to run them.' Keep the following automatic Agent Assets setup statement. The licence is documented at https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started and the site permissions at https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action / consistency: The act-now rating fits this user-opt-in custom-skills capability. | Found: action: "act-now"; defaultState: "user-opt-in"; 'use begins when a licensed user chooses to create a skill'. The standard defines review for an optional capability that changes nothing until an admin or maker chooses it. | Fix: Set action to 'review'. This briefing describes optional skill creation and use, not an unavoidable change or a supplied Microsoft act-by deadline; a Launched status alone does not require act-now.
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: Every control the governance checklist tells readers to check appears in the controls table. | Found: 'Check every existing spending policy for Allow new agents and services as they become available'. The spending-policy row gives the Add spending policy route and periodLimit/perUserLimit, not this existing-policy option. | Fix: Remove the Before rollout checklist bullet that tells readers to check 'Allow new agents and services as they become available'; no table row documents that control's route or operation. Keep the supported explanation of this setting in Cost and licensing. Do not add a control row as part of this correction.
-->
