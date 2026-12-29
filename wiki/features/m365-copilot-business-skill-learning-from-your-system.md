---
title: "Power Apps business skills: suggested skills learned from your flows, plug-ins and Dataverse schema"
slug: "m365-copilot-business-skill-learning-from-your-system"
roadmapId: 579976
topic: "copilot-studio"
products: ["Power Apps","Microsoft Copilot (Microsoft 365)","Work IQ"]
summary: "Microsoft plans to suggest business skills by analysing Power Automate flows, business process flows, Dataverse plug-ins and schema. Suggestions need approval before agents use them; decide who reviews them."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "November CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Learning from your system consumes Copilot Credits and requires an active spending policy including Business Apps in Work IQ, with sufficient credits available; a Microsoft 365 billing administrator configures the policy. Creating business skills needs a Work IQ-enabled Dataverse environment and skill permissions."
audiences: ["power-platform-admin","maker","service-owner"]
tags: ["business-skills","work-iq","dataverse","power-automate","plug-ins","power-apps","skills","agent-governance"]
sources:
  - title: "Microsoft 365 Roadmap 579976"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579976"
    kind: "roadmap"
  - title: "Learn business skills from your system (preview)"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-learning"
    kind: "learn"
  - title: "Business skills overview"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-overview"
    kind: "learn"
  - title: "Create and use business skills"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills"
    kind: "learn"
  - title: "Business Applications in Work IQ default settings"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    kind: "learn"
  - title: "Understand costs for Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/understand-costs"
    kind: "learn"
  - title: "Work IQ API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/api-overview"
    kind: "learn"
  - title: "Whether business skills, and so skill suggestions, are available in an environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    kind: "learn"
  - title: "Whether a business skill is active for agents to discover (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/skill"
    kind: "learn"
videos: []
related: ["business-skills","work-iq-business-skills-to-manage-your-business-processes-in-work-iq-mcp","work-iq","security-roles","m365-copilot-use-dataverse-business-skills-in-sales-agent"]
controls:
  - governs: "Whether business skills, and so skill suggestions, are available in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > environment > Settings > Product > Features > Work IQ"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    api: null
    note: "Power Platform Administrator role. Also turns semantic modelling and Copilot Chat access to Dataverse data on or off for the environment."
  - governs: "Separate switch for analysing flows, plug-ins and schema into skill suggestions"
    scope: "maker"
    ui:
      surface: "Power Apps (maker)"
      path: "environment > More > Business skills > Set up learning > Learn from your system"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-learning"
    api: null
    note: "Select Learn from your system to opt in to learning."
  - governs: "Whether a business skill is active for agents to discover"
    scope: "agent"
    ui:
      surface: "Power Apps (maker)"
      path: "environment > More > Business skills > skill > Deactivate"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills"
    api:
      kind: "rest"
      call: "PATCH /skills(<skillid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/skill"
    note: "Dataverse Web API. The request body sets statecode and statuscode (SetState). Activate on the same page reverses it."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-11"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing from roadmap item 579976: suggested business skills learned from flows, plug-ins and Dataverse schema."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the Environment Maker role: it can create and share only skills it owns; noted Copilot Cowork's Work IQ access is in preview; removed two checklist steps that had no control row."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 73 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected against the Learn from your system preview page: learning is a maker opt-in that runs every two weeks and consumes Copilot Credits under a spending policy; added the opt-in path to the controls table and removed answered questions."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 80
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e6acf5d6032843734acf98b2f2d51af7"
---

## What's changing

Microsoft plans to have Power Apps propose business skills (natural-language instructions that Copilot and agents follow to complete a process) by analysing what already runs in a Dataverse environment. The roadmap item states that learning analyses Power Automate flows, business process flows in apps, Dataverse plug-ins and Dataverse schema to uncover business procedures and rules, and turns them into skill suggestions. Each suggestion is reviewed, refined and activated by a person: the roadmap says no suggested skill becomes active without approval.

[Microsoft Learn now documents Learn from your system as a preview](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-learning), while the roadmap record still says In development. Business skills are managed on the **Business skills** page in Power Apps, in an environment where a Power Platform administrator has turned on **Work IQ**. They are stored in Dataverse, are user-owned by default, and agents use only a skill's active version. The Business Skill (Skill) table reference already lists an **Origin** column with a **Learning Agent** option and a **Suggested** status reason; Microsoft has not documented whether suggestions from this feature are recorded with them.

The roadmap record lists the item as In development, with preview targeted for November CY2026 and general availability for February CY2027, in Worldwide (Standard Multi-Tenant) on the Web. The preview target month has passed while the status still reads In development.

## Why it matters

Rules such as approval thresholds, routing and validation often live in plug-in code and flow logic that only their developers read. This feature writes them down as instructions that, once activated and shared, guide Copilot Chat, Copilot Cowork (Business Applications access is in preview) and connected agents. Two things follow: a rule the analysis misreads becomes agent behaviour as soon as someone activates it, and logic that was buried in code becomes text that anyone the skill is shared with can read. The approval step is the control that matters, so decide in advance who in each environment reviews suggestions.

In an environment with Work IQ enabled and the required spending policy, a maker opts in by selecting **Learn from your system** in Power Apps. After a maker enables Learn from your system, learning runs every two weeks; **Start run** starts the first run without waiting for the schedule. No source says existing agent behaviour changes: by the roadmap's account, suggestions stay inactive until approved.

## Risk assessment

**Data exposure**
- The roadmap says the analysis reads flows, business process flows, plug-ins and schema. Microsoft has not said where unapproved suggestions are stored or who can see them.
- Sharing with **Anyone can view** makes an activated skill available to everyone in the environment, so sensitive rules (pricing, credit limits) should be shared by security role or direct access instead.

**Security & identity**
- Skills follow Dataverse security: Basic User can create skills they own; Environment Maker can create and share skills they own; System Administrator or System Customizer can create and share skills. Microsoft has not said which identity runs the analysis or who owns the resulting suggestions.

**Autonomy & actions**
- Skills are not executable code, but agents follow their instructions with whatever tools they are connected to. An inaccurate suggestion that is activated steers every agent that discovers it. **Deactivate** on the Business skills page stops agents discovering a skill and keeps its content (controls row 3).

**Change & support**
- The Business skills page does not show per-skill runtime usage or feedback, so faults from a learned skill surface through agent logs and user reports, not the skills page.

## Cost and licensing

**Licence.** Learning from your system consumes Copilot Credits and requires an active spending policy including Business Apps in Work IQ, with sufficient credits available; a Microsoft 365 billing administrator configures the policy ([Learn business skills from your system](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-learning)). The Learn page *Create and use business skills* lists as prerequisites a Dataverse environment with Work IQ enabled, permissions to create or use skills, and, to use skills through Business Applications in Work IQ, access to a supported Copilot experience or connected agent under the Work IQ licensing requirements.

**Meter.** *Understand costs for Business Applications in Work IQ* says charges follow the experience used: the Microsoft 365 Copilot Chat entitlement includes business-data grounding in the licensed chat scenario, Work IQ consumption supporting a Cowork task is attributed to Cowork, and direct Work IQ calls appear under Work IQ API. The *Work IQ API overview* says the Work IQ API is paid for through a usage-based model that uses Copilot Credits. Learning from your system consumes Copilot Credits.

**Indirect cost.** Expect reviewer time for each suggestion, from someone who knows the flow or plug-in it came from.

## Scope

- **Who:** makers and administrators with skill permissions in environments where Work IQ is on. A Power Platform Administrator manages the Work IQ environment setting; the Skill Sharing Role is needed alongside a shared role for security-role access to a skill.
- **Environments:** Learn states Business Applications in Work IQ is on by default for new public production environments, except EU and EFTA, government-related and nonproduction environments; enablement of existing environments has been deferred.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only. Learn states Business Applications in Work IQ isn't currently available in sovereign or government clouds, including DoD, GCC and GCC High.
- **Platform:** Web. Products named on the record: Power Apps, Microsoft Copilot (Microsoft 365) and Work IQ.
- **Sources analysed (per roadmap):** Power Automate flows, business process flows, Dataverse plug-ins and Dataverse schema.

## Governance guidance

### Before rollout
- Decide which environments should have business skills at all, using the **Work IQ** setting in each environment (controls row 1), remembering that new public production environments outside the documented exceptions have it on by default.
- List the environments whose plug-ins and flows hold sensitive rules, such as pricing, credit limits or fraud checks, and name a reviewer for suggestions in each.

### At rollout
- Compare each suggested skill with the flow or plug-in behind it, including the tables and columns it names, before selecting **Save and activate** (controls row 3).
- Test each activated skill with the repeatable test steps on the *Create and use business skills* page before sharing it widely.

### After rollout
- Deactivate any skill that drives wrong agent behaviour from the Business skills page (controls row 3); content and version history are kept.
- Recheck active skills learned from a flow or plug-in whenever that flow or plug-in changes.
- Collect evidence of skill use from agent logs and traces, since the Business skills page shows no per-skill usage.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether business skills, and so skill suggestions, are available in an environment</strong><br><small>Environment</small><br><small class="controls__note">Power Platform Administrator role. Also turns semantic modelling and Copilot Chat access to Dataverse data on or off for the environment.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › environment › Settings › Product › Features › Work IQ <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for analysing flows, plug-ins and schema into skill suggestions</strong><br><small>Maker</small><br><small class="controls__note">Select Learn from your system to opt in to learning.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>environment › More › Business skills › Set up learning › Learn from your system <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-learning" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a business skill is active for agents to discover</strong><br><small>Agent</small><br><small class="controls__note">Dataverse Web API. The request body sets statecode and statuscode (SetState). Activate on the same page reverses it.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>environment › More › Business skills › skill › Deactivate <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /skills(&lt;skillid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/skill" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The **Work IQ** environment setting turns business skills on or off for the whole environment; it is the broadest documented control, and turning it off also removes semantic modelling and Dataverse access through Microsoft 365 Copilot Chat, Research and Agent Builder in that environment. Makers opt in through Learn from your system on the Business skills page. Activation is per skill, by its owner or anyone with edit access; deactivating keeps the content and history, while deleting is permanent. Work IQ participation settings do not prevent agentic access to environment data; App Access controls govern that.

## Open questions

- Who owns a suggested skill, and who can see it before anyone activates it?
- Which flows and plug-ins are analysed: all in the environment, or only those the requesting user can read?
- Are suggestions stored in the Skill table with Origin **Learning Agent** and status reason **Suggested**, so administrators can list them through the Dataverse Web API?

<!-- rationale
risk: Medium. It turns business logic held in flows and plug-ins into readable instructions that agents follow once activated; the roadmap says nothing activates without approval, but a wrong or over-shared suggestion becomes agent behaviour.
cost: Variable. Learning runs consume Copilot Credits; reviewing each suggestion also takes staff time.
impact: Low. Makers and administrators who manage business skills in Work IQ-enabled environments see suggestions; agent users notice only skills someone has activated.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Power Apps > environment > More > Business skills > Set up learning > Learn from your system reaches the learning opt-in. | Found: Select Set up learning on the command bar, or select the Let your system learn card. 4. In the Let your system learn pane, select the Learn from your system checkbox. | Fix: Set controls[1].ui.path and the corresponding rendered path to 'environment > More > Business skills > Set up learning > Let your system learn > Learn from your system'. The omitted pane is a nonselectable container, not a blocking navigation choice. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skill-learning
- [supported, minor] Cost and licensing: Licence / licensing: Using skills through Business Applications in Work IQ requires access to a supported Copilot experience or connected agent under Work IQ licensing requirements. | Found: To use skills through Business Applications in Work IQ, you need access to a supported Copilot experience or connected agent. | Fix: After the prerequisites sentence, add: 'The older Dataverse intelligence page also lists a configured Dataverse MCP environment as a business-skills prerequisite, whereas Create and use business skills requires it only for direct Dataverse MCP connections, not Work IQ MCP.' Cite https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-intelligence#business-skills-prerequisites alongside https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills#prerequisites. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-business-skills
- [supported, minor] Scope: Environments; Governance guidance: Before rollout / default: Business Applications in Work IQ is on by default for new public production environments outside the documented exceptions. | Found: Business Applications in Work IQ is on by default for new public production environments created for new or existing tenants. The following environments are exceptions: | Fix: Keep the qualified new-environment statement. Add: 'Microsoft's general Manage feature settings reference still lists the default for Turn on Dataverse intelligence (Work IQ) for agents and AI experiences as Off, unlike the new-environment default described here.' Cite https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview, whose setting table gives the default value as Off. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings
- [supported, minor] controls[0].note; Governance controls / applicability: Turning off the Work IQ environment switch removes Dataverse access through Copilot Chat, Research and Agent Builder. | Found: The Work IQ setting turns on business skills, semantic modeling, and access to Dataverse data through Microsoft 365 Copilot Chat, Research, and Agent Builder. If you turn off this setting, these features aren't available in the environment. | Fix: After this statement, add: 'Microsoft's Manage participation page separately distinguishes enabling environment features from allowing Work IQ to reason over and return environment data.' Cite https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation#environment-features-for-work-iq, which says these are separate decisions. Keep the existing default-settings citation for the stated switch effects. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings
-->
