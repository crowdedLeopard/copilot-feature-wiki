---
title: "Microsoft 365 Copilot: Learning agent personalises its homepage from Copilot memory"
slug: "m365-copilot-learning-agent-personalization-updates"
roadmapId: 579904
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans for the Learning agent to personalise each user's homepage and learning from memory built on Teams chats, emails and meeting transcripts. Check the Enhanced personalization control and who has the agent."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "November CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Learn's Learning agent FAQ says a Microsoft Copilot licence is mandatory for full functionality, Viva Learning Premium unlocks advanced features and seeded licences give limited access. No price or licence specific to this update is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["learning-agent","m365-copilot","memory","personalisation","work-iq","viva-learning","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 579904"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579904"
    kind: "roadmap"
  - title: "Learning agent"
    url: "https://learn.microsoft.com/viva/learning/learning-agent-overview-deployment-steps"
    kind: "learn"
  - title: "Overview of Learning agent"
    url: "https://learn.microsoft.com/viva/learning/learning-agent-overview"
    kind: "learn"
  - title: "Set up Learning agent"
    url: "https://learn.microsoft.com/viva/learning/learning-agent-setup"
    kind: "learn"
  - title: "Learning Agent: Responsible AI FAQ"
    url: "https://learn.microsoft.com/viva/learning/transparency-note"
    kind: "learn"
  - title: "Enhanced personalization control"
    url: "https://learn.microsoft.com/graph/control-enhanced-personalization-privacy"
    kind: "learn"
  - title: "Manage Copilot personalization and memory"
    url: "https://learn.microsoft.com/copilot/manage/copilot-personalization-memory"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Whether Copilot memory is generated for the organisation, with an optional Entra group it is disabled for (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether the Learning agent is blocked for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Whether the Learning agent is blocked for the whole organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Which users or groups the Learning agent is deployed to (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
videos: []
related: ["m365-copilot-learning-agent-in-m365-copilot","memory","m365-copilot-enhanced-personalization-with-memory-in-copilot","m365-copilot-ai-and-copilot-upskilling-nudges-in-microsoft-teams-by-learning-agent","work-iq"]
controls:
  - governs: "Whether Copilot memory is generated for the organisation, with an optional Entra group it is disabled for"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/settings/people/enhancedpersonalization"
      docs: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    note: "Body sets isEnabledInOrganization and disabledForGroup. People Administrator is least privileged. On by default. Learn does not list the Learning agent among dependent features."
  - governs: "Whether the Learning agent is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta API; requires a Microsoft Agent 365 licence. Blocks the whole agent, not only its personalisation."
  - governs: "Which users or groups the Learning agent is deployed to"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Registry > Status > Available > agent > Install > Deploy agent to selected users"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Request body sets deployedTo and acquireUsersAndGroups. Beta API; requires a Microsoft Agent 365 licence. Setup page names Global Administrator for deployment."
  - governs: "Whether the Learning agent uses memory to personalise, separately from other Copilot features"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to the Learning agent's personalisation is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:11:17"
changes:
  - date: "2026-12-16"
    note: "First briefing: the Learning agent's planned memory-based homepage, the Enhanced personalization control and where Learn's agent FAQ still disagrees."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 79 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 75
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "c6a15fa7413879d20489020edd5f4d1b"
---

## What's changing

Microsoft plans for the Learning agent to personalise learning for each user from Copilot memory. The roadmap item states that, "based on the memory across Teams, chats, emails, meeting transcripts", the agent provides a personalised homepage and learning experience. Microsoft Learn does not describe this update yet, so what follows about its behaviour is the roadmap's description.

The Learning agent is a Microsoft-built agent in Microsoft Copilot that offers learning recommendations, learning paths, role play and assessments. Learn's overview says its experiences "are personalized through role information, skills signals, and task inferencing". The memory the roadmap names is described on Learn's [Enhanced personalization control](https://learn.microsoft.com/graph/control-enhanced-personalization-privacy) page: Microsoft processes user data such as Teams chats, Outlook emails and meeting transcripts to generate memory that helps Copilot and agents understand individual users.

Learn's pages on the agent currently say otherwise about its data. The Learning agent FAQ says it "doesn't access private files or Teams chats", and the Responsible AI FAQ says it "does not access or use customer content" within Teams, Word, Excel and PowerPoint. The roadmap now describes personalisation from memory built over chats and emails. Expect Learn to be revised, and treat the roadmap as the plan until it is.

The item is In development. Preview is targeted for November CY2026 and general availability for December CY2026, on the Web platform, for Worldwide (Standard Multi-Tenant). Microsoft has not stated whether the update reaches existing Learning agent users without admin action.

## Why it matters

This moves the Learning agent from role and learning-profile signals to memory that Microsoft builds from each user's mail, chats and meetings. The page that describes that memory says only data the user can already reach is processed and that generated memory is not shared with other users, so the change is about how personal the agent's suggestions become rather than about new people seeing content. The questions for a service owner are whether memory generation is on in the tenant (Enhanced personalization is on by default), and whether privacy leads and works councils have accepted memory feeding a learning tool.

Microsoft has not stated what happens on arrival for tenants that already deploy the Learning agent. No source says the agent's reach changes, but expect users who already have it to see a different homepage, and plan the explanation of where its suggestions come from before they ask.

## Risk assessment

**Data exposure**
- The roadmap names Teams chats, emails and meeting transcripts as the basis of personalisation. The Enhanced personalization page says only data accessible to the user is processed and that generated memory is not shared with other users.
- Copilot memories are stored in the user's Exchange mailbox in a hidden folder. Purview retention policies and retention labels don't apply to Copilot memory, so a chat retention policy does not trim what feeds the homepage.

**Security & identity**
- Enhanced personalization governs consent to the processing that generates memory. A Global Administrator can disable it for the organisation or for specific groups; through Microsoft Graph, People Administrator is the least privileged role. Learn does not yet list the Learning agent among the features that depend on it, so confirm the effect on this agent in a pilot.
- Learn says Enhanced personalization does not, by itself, decide which agents can access memory through Work IQ MCP.

**Autonomy & actions**
- No change: the roadmap describes a homepage and learning experience, and no new actions on the user's behalf.

**Change & support**
- The Learning agent FAQ still says the agent doesn't access Teams chats, which contradicts the roadmap. Users and privacy reviewers who read it will expect the old behaviour.
- Memory and personalization actions don't generate audit log entries in Purview, and Learn says admins can't restrict what type of information is added to Copilot memory.

## Cost and licensing

Learn's [Learning agent](https://learn.microsoft.com/viva/learning/learning-agent-overview-deployment-steps) FAQ, worded for the Private Preview, says: "A Microsoft Copilot license is mandatory for full functionality. Viva Learning Premium unlocks advanced features like custom academies and assignments, while seeded licenses provide limited access." The same page lists a Viva Suite licence or Viva Premium as not mandatory. The [setup page](https://learn.microsoft.com/viva/learning/learning-agent-setup) says capabilities are enabled based on assigned licences and refers to a licensing matrix.

A price, meter or licence specific to the personalisation update is not yet published. The Microsoft Graph package management calls in the controls table require a Microsoft Agent 365 licence, according to their reference pages; the admin centre paths are the alternative.

The indirect cost is admin time to review Enhanced personalization and the agent's deployment scope, and communication with privacy leads and users.

## Scope

**Users.** People to whom an administrator has deployed the Learning agent, with the licences above. Learn lists English (en US) as the supported language.

**Roles.** The setup page names Global Administrator for deploying and governing the agent at tenant level, and Knowledge Administrator for learning-specific configuration, including content sources and feature settings.

**Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and Web. The setup page lists Microsoft Copilot (web and desktop) and Microsoft Teams (web and desktop) as where the agent is available.

**Maturity.** The roadmap lists both Preview and General Availability phases. Learn's Learning agent page still says the agent is in Private Preview through the Frontier program, and Copilot personalization and memory are documented as in preview.

## Governance guidance

### Before rollout
- Decide whether Enhanced personalization stays on for the organisation or is disabled for an Entra group, and set it through Microsoft Graph with a People Administrator account.
- Check which users and groups the Learning agent is deployed to in the Microsoft 365 admin center, since they are the people who will see the personalised homepage.
- Brief privacy leads that memory is built from Teams chats, Outlook emails and meeting transcripts, is not covered by Purview retention policies and is not audited.
- Prepare a support note explaining that the Learning agent FAQ's statement about Teams chats predates this update.

### At rollout
- Open the Learning agent with a pilot account in Microsoft Copilot on the web and record what the homepage shows and what it says its suggestions are based on.
- Test the agent with a pilot account in a group where Enhanced personalization is disabled, to see whether the homepage still personalises.
- Block the Learning agent for the organisation from Agents > All agents if the privacy review is not finished.

### After rollout
- Re-read the Learning agent FAQ and the Enhanced personalization page's list of dependent features for changes that bring this agent into scope.
- Widen the Learning agent's deployment to further groups only after the pilot findings are accepted.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot memory is generated for the organisation, with an optional Entra group it is disabled for</strong><br><small>Tenant</small><br><small class="controls__note">Body sets isEnabledInOrganization and disabledForGroup. People Administrator is least privileged. On by default. Learn does not list the Learning agent among dependent features.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/settings/people/enhancedpersonalization</code> <a href="https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Learning agent is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Beta API; requires a Microsoft Agent 365 licence. Blocks the whole agent, not only its personalisation.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups the Learning agent is deployed to</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets deployedTo and acquireUsersAndGroups. Beta API; requires a Microsoft Agent 365 licence. Setup page names Global Administrator for deployment.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Registry › Status › Available › agent › Install › Deploy agent to selected users <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Learning agent uses memory to personalise, separately from other Copilot features</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to the Learning agent's personalisation is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents no admin centre setting for Enhanced personalization at the time of writing (December 2026); the memory management page points administrators to Microsoft Graph. Turning it off stops Copilot applying saved memories and custom instructions but does not remove them; details from chat history are deleted after 30 days.

The agent block and deployment calls are beta and need a Microsoft Agent 365 licence; the admin centre paths do the same job without it. For a data subject request, Learn says admins can search users' memory with Microsoft Purview eDiscovery or Content Search, using the item class IPM.Contact.

No Learning agent feature appears in Viva feature access management's feature table, so availability of the agent is the narrowest documented switch for this personalisation.

## Open questions

- Does disabling Enhanced personalization stop the Learning agent's personalised homepage, and what does the homepage show without memory? Watch the Enhanced personalization page's dependent features list.
- Does the update reach existing Learning agent users automatically, or does it need a redeployment? Watch Message center for a post on this item.
- Will Microsoft revise the Learning agent FAQ statement that the agent doesn't access Teams chats?
- Does the Learning agent read memory through Work IQ MCP, so that Work IQ MCP policy also governs it?
- Does the personalised homepage reach Teams and desktop, given the roadmap record lists Web only?

<!-- rationale
risk: Medium. The agent is planned to draw on memory built from users' Teams chats, emails and meeting transcripts; the documented tenant control, Enhanced personalization, is on by default and Learn does not yet tie it to this agent.
cost: Low. No price or meter is published for this update. The Learning agent needs a Microsoft Copilot licence for full functionality, so the known new cost is admin and communication time.
impact: Medium. People the Learning agent is deployed to get a personalised homepage and learning suggestions; administrators and privacy leads have to explain where the suggestions come from.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: Before rollout / behaviour: The Learning agent FAQ's statement about Teams chats predates this update. | Found: Searched: "Learning Agent" "personalization" "homepage". Read roadmap and Learning agent FAQ; neither establishes when the FAQ statement was written relative to the update. | Fix: Replace the final Before rollout bullet with 'Prepare a support note explaining that the Learning agent FAQ says it does not access Teams chats, while the roadmap describes planned personalisation from memory across chats, emails and meeting transcripts.'
- [unsupported, major] What's changing; Why it matters / behaviour: The memory named in the Learning agent roadmap is specifically the Copilot memory described on the Enhanced personalization page. | Found: Searched: "Learning agent" "memory" personalization setting Microsoft Graph; "Learning Agent" "personalization" "homepage". Read roadmap, Learning agent pages, Enhanced personalization and Manage Copilot personalization and memory; none explicitly identifies the update's memory mechanism. | Fix: Change 'from Copilot memory' to 'from memory' in What's changing. Replace 'The memory the roadmap names is described on Learn's' with 'As background, Copilot memory is described on Learn's'. In Why it matters, replace 'This moves the Learning agent from role and learning-profile signals to memory that Microsoft builds from each user's mail, chats and meetings.' with 'The roadmap plans personalisation from memory across Teams, chats, emails and meeting transcripts; it does not identify the memory mechanism.'
- [unsupported, blocker] Risk assessment: Data exposure; Governance guidance: Before rollout / applicability: Purview retention policies do not trim the memory feeding the Learning agent's personalised homepage. | Found: Searched: "Learning agent" "memory" personalization setting Microsoft Graph. Read roadmap, Learning agent pages and Manage Copilot personalization and memory; the retention exclusion is stated for Copilot memory, but no source places this update's memory in that mechanism. | Fix: Remove ', so a chat retention policy does not trim what feeds the homepage' from Risk assessment, retaining the sourced statement about Copilot memory generally. Remove 'is not covered by Purview retention policies' from the Before rollout privacy-leads bullet; no read source establishes that exclusion for this update.
- [unsupported, blocker] Governance guidance: Before rollout / applicability: The memory used by this Learning agent personalisation update is not audited. | Found: Searched: "Learning agent" "memory" personalization setting Microsoft Graph. Read Learning agent pages and Manage Copilot personalization and memory; the latter excludes Copilot memory actions from Purview audit logs but does not identify this update's memory or logging. | Fix: Replace the Before rollout privacy-leads bullet with 'Brief privacy leads that the roadmap describes personalisation based on memory across Teams, chats, emails and meeting transcripts.' Retain the separate, sourced Risk assessment statement about Copilot memory and personalization actions generally.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; controls[0].note; Governance controls / command: PATCH https://graph.microsoft.com/beta/copilot/settings/people/enhancedpersonalization updates isEnabledInOrganization and disabledForGroup. | Found: PATCH https://graph.microsoft.com/beta/copilot/settings/people/enhancedpersonalization ... "isEnabledInOrganization": true, "disabledForGroup": "edbfe4fb-ec70-4300-928f-dbb2ae86c981" | Fix: Prefix controls[0].note and its rendered table note with 'Beta API; use in production applications is not supported.' The cited reference explicitly gives that restriction; retain the endpoint and property names. | Source: https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta
- [supported, minor] Governance controls / behaviour: Administrators can search users' Copilot memory through Microsoft Purview eDiscovery or Content Search. | Found: Admins can search their users' memory in Microsoft Copilot via Microsoft Purview eDiscovery or Content Search. Custom instructions aren't yet discoverable in these solutions. | Fix: Append 'Custom instructions are not yet discoverable in these solutions.' to the data subject request sentence in Governance controls. | Source: https://learn.microsoft.com/copilot/manage/copilot-personalization-memory
- [supported, minor] Cost and licensing; Governance controls / licensing: Admin-centre deployment and blocking are alternatives that do not require the separate Agent 365 licence required for package management APIs. | Found: Admin agent governance actions (publish, deploy, block, delete, approve, assign, reassign owner, pin, etc.) | Microsoft 365 admin center | Yes | Yes | Yes | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365 to sources for the statement that admin-centre deployment and blocking are core capabilities included with a Microsoft cloud subscription. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365
-->
