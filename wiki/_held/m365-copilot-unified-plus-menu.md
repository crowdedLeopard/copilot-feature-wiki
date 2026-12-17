---
title: "Microsoft Copilot Chat: one Plus menu (+) for content, tools, agents and grounding sources"
slug: "m365-copilot-unified-plus-menu"
roadmapId: 552596
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat's prompt box gathers adding content, tools and agents, and grounding sources under one Plus menu (+). It is launched; no admin switch for the menu is documented, so check the agent and web search settings and update user guides."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Learn says Copilot Chat is available to users with an eligible Microsoft 365 subscription; Microsoft Copilot needs a Copilot licence plus a qualifying prerequisite licence. No separate licence or charge for the Plus menu is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["copilot-chat","m365-copilot","user-experience","agent-and-plugin-access","web-search","file-upload","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap item 552596"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552596"
    kind: "roadmap"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Which users or groups can access agents and plugins (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access"
    kind: "learn"
  - title: "Which users or groups can access agents and plugins (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether Copilot and Copilot Chat can use web search (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-chat-tools-control","m365-copilot-add-agents-and-skills-from-the-plus-menu","web-search","plugins","cloud-policy"]
controls:
  - governs: "Admin switch for the Plus menu (+) layout in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no control over the prompt box layout at the time of writing (November 2026)."
  - governs: "Which users or groups can access agents and plugins"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > User access"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Default All users. Graph: TCM preview; mode applyOnce, resourceType microsoft.agent.useraccess, userAssignmentCategory everyone or noOne. AI Administrator."
  - governs: "Whether Copilot and Copilot Chat can use web search"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Policy name from the web search page. Graph: TCM preview, tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.allowwebsearch, value 0, 1 or 2."
confidence: "low"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-22T23:30:25"
changes:
  - date: "2026-11-28"
    note: "New briefing: the unified Plus menu in Copilot Chat, with the agent access and web search controls that govern what sits behind it."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected the web search policy row: its admin path now includes Start with the basics and links to the web search page; narrowed wording that called every Plus menu action an existing one or said Copilot Chat's reach is unchanged."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-17"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "7f5338f08e59690d4e1479b93a8de7e0"
---

## What's changing

Microsoft has gathered several actions in the Copilot Chat prompt box (the input box where users type a prompt) under one Plus menu (+). The roadmap item states that the menu "will continue to allow users to add content to prompts, while also letting them access tools/agents and manage data sources used to ground Copilot".

Microsoft Learn does not describe this menu yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated what happens on arrival, which items the menu lists, or whether a setting changes the layout. Learn notes that Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat ([Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat)), and that Researcher has a **Web search** toggle in the input box ([web search in Microsoft Copilot](https://learn.microsoft.com/copilot/plan/manage-public-web-access)).

The roadmap lists the item as Launched, for general availability, with a target date of February CY2026. It names desktop and web as platforms and lists the Worldwide (Standard Multi-Tenant) cloud only.

## Why it matters

The roadmap describes bringing user actions together under one Plus menu (+). The roadmap says the menu continues to allow adding content and also provides access to tools, agents and grounding sources, so the settings that already govern those actions decide what users find behind the (+): who can use agents and plugins, whether web search is allowed, and whether files can be uploaded. Putting tools, agents and grounding sources one click from the prompt is likely to make them more visible, so this is a good moment to confirm those settings say what you intend.

Microsoft has not stated what happens on arrival or whether users can keep the earlier layout. No source says that the agent, web search or upload settings change with the menu. The visible cost is support: training material, screenshots and helpdesk scripts that point to the old buttons go out of date.

## Risk assessment

**Data exposure**
- The roadmap describes the menu as a new home for actions: adding content to prompts, reaching tools and agents, and managing grounding sources. Microsoft documents no new data access for it.
- Web search sends generated search queries to the Bing search service. The **Allow web search in Copilot** policy decides whether it is available (row 3); when an admin turns web search off, the user's **Web content** toggle is turned off and dimmed.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- Agents and plugins reached from the menu are subject to **User access** under Agents settings (row 2), whose default is **All users**. Learn says plugins include tools, MCP servers, connectors and skills.

**Change & support**
- Users who learned where upload, the agent picker or the grounding switches sat will look in a new place. Expect "where did it go" tickets until guides are updated.

## Cost and licensing

- **Licence.** Learn states that Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that Microsoft Copilot needs a Microsoft Copilot licence and a qualifying prerequisite licence ([Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements)). The Plus menu is part of the Copilot Chat prompt box, so it comes with whichever of those the user has.
- **Meter.** Microsoft publishes no separate price or meter for the Plus menu. The Tenant Configuration Management page for agent user access notes that in pay-as-you-go deployments, allowing access to agents can increase costs ([Agent resources](https://learn.microsoft.com/graph/utcm-agent-resources)). The **User access** setting (row 2) decides who can use agents; it is an access setting, not a spending limit.
- **Indirect.** Admin and adoption time to update user guides and service desk scripts.

## Scope

- **Users:** Copilot Chat users. The roadmap lists Desktop and Web as platforms.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only.
- **Rollout:** Microsoft says Copilot features are introduced with a safe deployment model, gradually rolling out to a subset of users in a tenant before expanding ([release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes)).
- **Roles:** Learn names **AI Administrator** as an appropriate role for Copilot settings in the Microsoft 365 admin center, and **Office Apps Administrator** as the recommended role for Cloud Policy, where the web search policy is set.
- **Prerequisites:** a work or school account in Microsoft Entra ID.

## Governance guidance

### Before rollout
- Check **User access** in the Microsoft 365 admin center (Agents > Settings > User access); it is **All users** by default, so choose specific users or groups if agents and plugins should not be one click away for everyone.
- Decide the **Allow web search in Copilot** policy in the Microsoft 365 Apps admin center, since web grounding is one of the sources users manage from the prompt box.
- Find the Copilot Chat guides, screenshots and service desk scripts that show the old upload, agent and grounding buttons, and plan their update.

### At rollout
- Tell users that adding content, choosing tools or agents, and managing grounding sources now start from the Plus menu (+).
- Brief the service desk that a missing button is likely to be under the (+), and that what an admin setting turns off stays off there.

### After rollout
- Recheck **User access** after new agents or plugins are published in your organisation, because the menu makes them easy to reach.
- Watch the Copilot release notes and the Copilot settings page for a control over the menu itself.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin switch for the Plus menu (+) layout in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no control over the prompt box layout at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can access agents and plugins</strong><br><small>Tenant</small><br><small class="controls__note">Default All users. Graph: TCM preview; mode applyOnce, resourceType microsoft.agent.useraccess, userAssignmentCategory everyone or noOne. AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot and Copilot Chat can use web search</strong><br><small>Group</small><br><small class="controls__note">Policy name from the web search page. Graph: TCM preview, tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.allowwebsearch, value 0, 1 or 2.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **No switch for the menu itself.** The Copilot settings page lists settings for user access, data access, Copilot actions and other settings, and none for the prompt box layout or the Plus menu. The Copilot resources in Tenant Configuration Management include none either. Microsoft Learn documents no such control at the time of writing (November 2026).
- **The Graph rows use Tenant Configuration Management (TCM), in preview.** Set mode to applyOnce. For agent user access, userAssignmentCategory takes everyone or noOne. The Copilot resources are Office Cloud Policy Service settings that TCM supports only in tenant-level policies; if the same setting is configured in a group-level policy, applyOnce fails for that resource. **AI Administrator** is the least-privileged role for the signed-in user.
- **File upload** is governed by an Office Cloud Policy Service setting that TCM exposes as microsoft.copilot.allowfileupload: 0 allows uploads in Microsoft 365 Copilot and Copilot Chat, 1 prevents them in both, 2 disables them in Web mode and Copilot Chat while allowing them in Work mode ([Copilot resources](https://learn.microsoft.com/graph/utcm-copilot-resources)).
- **Users keep their own switch.** When an admin turns web search on, users can still turn off the **Web content** toggle; when an admin turns it off, users can't turn the toggle on.
- Blocking the Copilot app through Integrated Apps removes Copilot Chat as a whole, not the menu alone ([Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat)).

## Open questions

- Will Microsoft add a setting that hides individual items in the Plus menu (+), or keeps the earlier prompt box layout? Watch the Copilot settings page and Message center.
- Which grounding sources does the menu let users switch (work content, web, specific files), and does it show web search as unavailable when the **Allow web search in Copilot** policy turns it off?
- Does the same menu appear in Copilot Chat inside Outlook, Teams and Edge, or only in the desktop and web experiences the roadmap lists?
- Does the menu list only the agents that the **User access** setting allows for that user, or show others as unavailable?

<!-- rationale
risk: Low. The roadmap describes a new place for actions, and Microsoft documents no new data access specifically for the menu; agents and web search behind the menu stay under their existing admin settings.
cost: Low. The menu is part of Copilot Chat, which Learn says is available with an eligible Microsoft 365 subscription; Microsoft publishes no separate charge. The cost is updating guides and support scripts.
impact: High. The roadmap describes a change to the Copilot Chat input box itself, where every Copilot Chat user on desktop and web types prompts.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Existing agent, web search and upload settings decide what users find behind the Plus menu. | Found: Searched: Copilot Chat Plus menu grounding sources User access file upload settings visibility. Read agent settings, web search guidance and TCM resources; they govern use but do not describe unified-menu rendering. | Fix: Replace the clause beginning 'so the settings' through 'whether files can be uploaded' with 'Microsoft documents existing controls over who can use agents and plugins, whether web search is allowed, and whether files can be uploaded.'
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / licensing: Microsoft Copilot also requires a qualifying prerequisite licence. | Found: You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: In licensing.notes and the Licence bullet, replace the prerequisite-licence requirement with: 'Microsoft Copilot needs a Microsoft Copilot licence; it can be purchased without a qualifying Microsoft 365 subscription, and users need licences for the Microsoft 365 apps and services where they use it.' The current fetched requirements page explicitly supersedes the older prerequisite wording still returned in some search excerpts. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
- [unsupported, major] Governance guidance: Before rollout / behaviour: Web grounding is specifically one of the sources users manage from the prompt box. | Found: Searched: Copilot Chat Plus menu grounding sources User access file upload settings visibility. Read roadmap and web search guidance: the roadmap doesn't identify the sources, and the general user route is Settings > Personalization > Advanced > Web search. | Fix: Remove 'since web grounding is one of the sources users manage from the prompt box' from the Before rollout bullet. Retain the advice to decide the Allow web search in Copilot policy.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: Copilot Chat is available with an eligible Microsoft 365 subscription. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Cite https://learn.microsoft.com/copilot/plan/copilot-overview alongside the eligible-subscription statement and add it to sources; the currently fetched requirements page no longer states that entitlement explicitly. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] controls[2].ui / admin-path: The web search route is Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot, as repeated in the table. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: Use 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot' in front matter and the rendered table. The omitted item is a page heading, not a missing choice. Keep the existing web search docs URL: it supplies the policy name and Cloud Policy applicability; the already-cited Cloud Policy overview supplies the wizard route. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
