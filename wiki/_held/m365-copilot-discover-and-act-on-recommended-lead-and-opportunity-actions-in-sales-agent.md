---
title: "Sales agent: recommended lead and opportunity actions in Microsoft 365 Copilot"
slug: "m365-copilot-discover-and-act-on-recommended-lead-and-opportunity-actions-in-sales-agent"
roadmapId: 579977
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Sales agent Home gives Dynamics 365 Sales sellers a prioritised list of lead and opportunity actions, on by default per the roadmap where source agents have recommended actions enabled. Check access, toggles and capacity."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Sales agent needs a Microsoft 365 Copilot licence plus Dynamics 365 Sales or Salesforce access (CRM data and Graph grounding), or Dynamics 365 Sales Enterprise or Premium access without that licence (CRM data only). The underlying Recommended Actions capability, also surfaced on the Sales agent home page, charges for actions processed by its prioritization engine."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sales-agent","m365-copilot","agents","dynamics-365","usage-based-billing","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 579977"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579977"
    kind: "roadmap"
  - title: "Work with recommended actions in Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/use-recommended-actions"
    kind: "learn"
  - title: "Sales agent FAQ"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/sales-m365-copilot-faq"
    kind: "learn"
  - title: "Set up Sales agent in Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/set-up-sales-chat"
    kind: "learn"
  - title: "Manage access to Sales agent and Dynamics 365 Sales plugins across Microsoft apps"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps"
    kind: "learn"
  - title: "msdyn_recommendedactionsourceagentconfig table/entity reference (Microsoft Dynamics 365)"
    url: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_recommendedactionsourceagentconfig"
    kind: "learn"
  - title: "Recommended actions overview"
    url: "https://learn.microsoft.com/dynamics365/sales/recommended-actions-overview"
    kind: "learn"
  - title: "Configure Recommended Actions agent"
    url: "https://learn.microsoft.com/dynamics365/sales/configure-recommended-actions"
    kind: "learn"
  - title: "Manage risks and prioritize actions based on AI recommendations"
    url: "https://learn.microsoft.com/dynamics365/sales/next-best-actions-to-manage-opportunities"
    kind: "learn"
  - title: "Manage consumption-based billing for agent capabilities"
    url: "https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing"
    kind: "learn"
  - title: "Welcome to Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/introduction"
    kind: "learn"
  - title: "Agents, Copilot, and AI capabilities in Dynamics 365 apps"
    url: "https://learn.microsoft.com/dynamics365/copilot/ai-get-started"
    kind: "learn"
  - title: "Quick start guide: Connect a custom agent to Recommended Actions"
    url: "https://learn.microsoft.com/dynamics365/sales/connect-custom-agent-recommended-actions"
    kind: "learn"
  - title: "Configure recommended actions for Sales Opportunity Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/configure-sales-opportunity-agent-connected-skills"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether Sales agent can be used in Microsoft 365 Copilot, and by which groups"
    scope: "tenant"
    ui:
      surface: "Sales agent administrator settings"
      path: "Tenant > Access settings > Allow access to Sales agent > Microsoft 365 Copilot"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps"
    api: null
    note: "Role: Global Administrator, Exchange Administrator or Power Platform Administrator. Governs Sales agent as a whole; Microsoft has not documented it as a switch for recommended actions."
  - governs: "Whether a source agent's actions appear in the recommended actions experience (Dynamics 365 Sales)"
    scope: "agent"
    ui:
      surface: "Dynamics 365 Sales Hub app settings"
      path: "Change area > App Settings > General settings > Dynamics 365 AI hub > Create and manage agents > agent > Connected skills > Recommended Actions"
      docs: "https://learn.microsoft.com/dynamics365/sales/configure-recommended-actions"
    api:
      kind: "rest"
      call: "PATCH /msdyn_recommendedactionsourceagentconfigs(msdyn_recommendedactionsourceagentconfigid)"
      docs: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_recommendedactionsourceagentconfig"
    note: "Sales agent Home requires recommended actions enabled for Sales Qualification Agent, Sales Opportunity Agent, or both in the connected Dynamics 365 environment. The request body sets msdyn_isrecommendedactionagentenabled."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-04"
roadmapModified: "2026-11-13T19:37:39"
changes:
  - date: "2026-11-16"
    note: "First briefing for this item. Learn documents no Sales agent page for it yet, so cost, controls and behaviour rest on neighbouring Dynamics 365 Sales pages and are marked as background."
  - date: "2026-11-16"
    note: "Corrected after the independent check: cost rating changed to low, the unsupported 'without notice' wording replaced, and the Copilot credits wording and Sales Opportunity Agent preview toggle added."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after the independent check: licensing now states the two Sales agent licence options, the setup prerequisites are cited, and the Dynamics 365 source-agent control has its Dataverse Web API operation."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 13 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected after the independent check: Learn now documents recommended actions on Sales agent Home, so the page gives its Dynamics 365-only scope, prerequisites and seller steps, sets cost to variable and licensing to mixed, and removes the unsupported absences."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-31"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 73
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "84d1d861e4acb3e314d0f3f1559422c5"
---

## What's changing

Microsoft plans to give sellers one prioritised list of recommended lead and opportunity actions inside Sales agent. The roadmap item says sellers can review each recommended action, see its details and business context, and act from the same place, without watching each agent separately. Learn clarifies that sellers review recommendations on Home but complete the underlying sales task in Dynamics 365 Sales, not directly on Home.

The roadmap item says the initial release covers lead outreach actions from Sales qualification agent and opportunity risk actions from Sales opportunity agent. It states that recommended actions will be turned on by default, and that additional agents, including custom agents, are a future direction and not part of this initial commitment. Current Learn setup instructions require recommended actions to be enabled for at least one supported agent in the connected Dynamics 365 environment; if already enabled, Home needs no separate sign-up.

The roadmap record lists the item as In development, with a target date of November CY2026 and no preview date. It lists Worldwide (Standard Multi-Tenant), General Availability and Web. These are Microsoft's targets, not commitments. The supplied roadmap still says In development, but the Sales agent FAQ now describes Home with recommended actions as generally available, with no separate sign-up or preview enrollment.

Microsoft Learn documents recommended actions on the Home tab of Sales agent, combining lead and opportunity recommendations from Dynamics 365 Sales. The Dynamics 365 Sales Recommended Actions overview, which describes an agent that "evaluates actions from multiple agents and presents them in a single, prioritized experience", explicitly links this capability to the Sales agent home page.

## Why it matters

For Dynamics 365 Sales users whose connected environment already has recommended actions enabled for a supported source agent, Home requires no separate sign-up, so the first notice may be a seller asking why Sales agent is now ranking their leads. Enabling Sales agent alone does not enable recommended actions, and Salesforce-connected users do not see Home. Service owners need to know who sees it, what it can trigger and what it consumes.

The larger gap is spend. The Recommended Actions overview links to Sales agent Home and meters actions evaluated and prioritised by its engine. The billing guide calls its units Copilot Studio messages, while the custom-agent guide calls them Copilot credits. Finance and capacity owners should check which capacity is charged now rather than find out from a bill or a depleted quota.

## Risk assessment

**Data exposure**

- The roadmap item describes lead and opportunity recommendations drawn from Sales qualification agent and Sales opportunity agent. Learn says users can access only the CRM environments, records, tables and fields their assigned security roles and privileges permit, so CRM security roles are the boundary to check.

**Security & identity**

- Sales agent access is controlled per application with Microsoft Entra security groups (see the controls table). Learn states these settings control access only and do not grant access to CRM data.
- The default after automatic installation matters: Learn says auto-installed users are blocked in Microsoft 365 Copilot by default, while other eligible users have access.

**Autonomy & actions**

- The roadmap item says sellers act on a recommended step from the same experience. Sellers review the recommendation and supporting research on Home, then open the lead or opportunity in Dynamics 365 Sales to complete the sales task. Suggested CRM updates are not included on Home in this release.
- Learn describes Sales Qualification Agent as able to send outreach emails, so lead outreach actions touch external recipients. Home opens the lead in Dynamics 365 Sales for the seller to complete an outreach task; the sales task is not completed directly on Home.

**Change & support**

- The roadmap says recommended actions will be on by default; current Learn setup instructions require recommended actions to be enabled for at least one supported agent in the connected Dynamics 365 environment. Plan seller communication accordingly, and a support answer for "why is this lead ranked first".
- Learn documents thumbs up or thumbs down feedback on action cards in Dynamics 365 Sales; it does not say whether the same feedback exists here.

## Cost and licensing

Sales agent in Microsoft 365 Copilot has two licensing options on its setup page (Set up Sales agent in Microsoft 365 Copilot). The first is an appropriate Microsoft 365 Copilot licence plus access to Dynamics 365 Sales or Salesforce, which gives CRM data and Microsoft 365 Graph grounding. The second is Dynamics 365 Sales Enterprise or Premium access without a Microsoft 365 Copilot licence, which gives CRM data only. A Microsoft 365 Copilot licence is required for Sales agent to access Microsoft 365 Graph grounded data. The Sales agent FAQ still says a Microsoft 365 Copilot licence is required to access Sales agent, while the setup page lists a CRM-only option without it. The underlying Recommended Actions capability, also surfaced on the Sales agent home page, charges for actions processed by its prioritization engine.

Another page says access to either Dynamics 365 Sales Enterprise or Dynamics 365 Sales Premium can make a user eligible for Sales agent and automatic distribution, and that additional Microsoft 365 licences or entitlements might be required for Microsoft 365-grounded features.

For the meter, the Dynamics 365 Sales recommended actions overview says the system "charges for recommended actions based on the number of actions the prioritization engine processes", and lists Sales Opportunity Agent and Sales Qualification Agent as charged. The Recommended Actions overview includes the Sales agent home page and states that each action evaluated and prioritised by the engine counts toward usage. The billing page says these capabilities use Microsoft Copilot Studio messages, with prepaid capacity or pay-as-you-go, and that when quota is depleted "the AI capability is unavailable until more capacity is added". The Dynamics 365 Sales page on connecting a custom agent to Recommended Actions instead says "Recommended Actions uses Copilot credits", so the two pages use different terms. A rate per action for recommended actions is not yet published.

## Scope

The record lists Worldwide (Standard Multi-Tenant) and the Web platform, at General Availability. It does not list the US Government clouds.

Recommended actions on Home are available only for Dynamics 365 Sales connections with recommended actions enabled for Sales Qualification Agent, Sales Opportunity Agent, or both. Salesforce-connected users do not see Home. Learn says Sales agent works with Dynamics 365 Sales and Salesforce, and is useful only when users are connected to a CRM system. The roadmap item names only Sales qualification agent and Sales opportunity agent as sources in the initial release.

Sales agent prerequisites are documented in Set up Sales agent in Microsoft 365 Copilot. For Home, the organisation must connect Sales agent to Dynamics 365 Sales and enable recommended actions for Sales Qualification Agent, Sales Opportunity Agent, or both in that connected environment. The roles that can change Sales agent access settings are Global Administrator, Exchange Administrator or Power Platform Administrator.

## Governance guidance

### Before rollout

- Confirm in Sales agent administrator settings (Tenant > Access settings > Allow access to Sales agent > Microsoft 365 Copilot) which applications are on and whether **Restrict auto-installed users** is set, so you know who would see recommended actions.
- Decide on a pilot group. Learn suggests clearing **Restrict auto-installed users** and using **Allow access** groups to limit a pilot to selected users.
- Ask your Microsoft account team which capacity or pay-as-you-go plan would be charged for the actions the Recommended Actions engine processes.
- Check that Sales Qualification Agent and Sales Opportunity Agent are configured, because those are the two sources the roadmap names.

### At rollout

- Verify the Sales agent access toggle for Microsoft 365 Copilot and the Entra security groups under **Allow access** and **Restrict access** match your intended audience.
- Check the Recommended Actions toggle under **Connected skills** for each source agent in Dynamics 365 Sales; Sales agent Home requires recommended actions enabled for Sales Qualification Agent, Sales Opportunity Agent, or both in the connected Dynamics 365 environment.
- Tell Dynamics 365 Sales sellers that a ranked list appears on the Sales agent Home tab once recommended actions are enabled, and where to report wrong rankings.

### After rollout

- Re-check Message center and the Sales agent Learn page on recommended actions (Work with recommended actions in Sales agent) for changes to what Home shows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Sales agent can be used in Microsoft 365 Copilot, and by which groups</strong><br><small>Tenant</small><br><small class="controls__note">Role: Global Administrator, Exchange Administrator or Power Platform Administrator. Governs Sales agent as a whole; Microsoft has not documented it as a switch for recommended actions.</small></td><td data-label="Admin UI"><strong>Sales agent administrator settings</strong><br>Tenant › Access settings › Allow access to Sales agent › Microsoft 365 Copilot <a href="https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a source agent's actions appear in the recommended actions experience (Dynamics 365 Sales)</strong><br><small>Agent</small><br><small class="controls__note">Sales agent Home requires recommended actions enabled for Sales Qualification Agent, Sales Opportunity Agent, or both in the connected Dynamics 365 environment. The request body sets msdyn_isrecommendedactionagentenabled.</small></td><td data-label="Admin UI"><strong>Dynamics 365 Sales Hub app settings</strong><br>Change area › App Settings › General settings › Dynamics 365 AI hub › Create and manage agents › agent › Connected skills › Recommended Actions <a href="https://learn.microsoft.com/dynamics365/sales/configure-recommended-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /msdyn_recommendedactionsourceagentconfigs(msdyn_recommendedactionsourceagentconfigid)</code> <a href="https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_recommendedactionsourceagentconfig" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Recommended actions for Home depend on the supported source agents in the connected Dynamics 365 environment. Their Recommended Actions toggles control whether their insights appear; disabling a source leaves that source agent running.

The tenant access settings control whether Sales agent can be used in each application and by whom. They do not install apps, assign licences or grant CRM data access. The changes can take up to 15 minutes to take effect, and Entra group membership changes up to one hour.

The Dynamics 365 toggle is documented for the Recommended Actions agent in Dynamics 365 Sales. Learn says disabling it keeps the source agent running but its insights no longer appear in the recommended actions interface. A separate Learn page marks the Sales Opportunity Agent integration with recommended actions as a preview feature and places its toggle under Advanced > Connected skills > Recommended action. No automation equivalent was found for the tenant Sales agent access settings at the time of writing; the Dynamics 365 source-agent configuration has the Dataverse Web API operation shown in the table.

## Open questions

- Will Microsoft publish a rate per action for recommended actions processed for Sales agent Home, and will the billing pages settle on Copilot Studio messages or Copilot credits as the unit? Watch the Dynamics 365 billing pages.
- Will suggested CRM updates, which Learn says are not on Home in this release, be added later, and will they need a seller's confirmation? Watch the Work with recommended actions in Sales agent page.

<!-- rationale
risk: Medium. The roadmap item says recommended actions will be on by default, and sellers act on CRM leads and opportunities, but the documented Sales agent access settings and CRM privileges still apply. Recommended actions for Home depend on the source agents' Recommended Actions toggles in the connected Dynamics 365 environment.
cost: Variable. The underlying Recommended Actions engine charges for each action it evaluates and prioritises, and its overview includes the Sales agent home page. The Dynamics 365 billing guide calls the units Copilot Studio messages; the custom-agent guide calls them Copilot credits.
impact: Medium. Dynamics 365 Sales sellers see Home with no separate sign-up where recommended actions are already enabled for a supported source agent; enabling Sales agent alone does not enable them, and Salesforce-connected users do not see Home.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Cost and licensing; Open questions; rationale: cost / cost: The Dynamics 365 billing guide calls the billing units Copilot Studio messages, unlike the custom-agent guide's Copilot credits terminology. | Found: Selected Copilot and agent capabilities in Dynamics 365 Sales consume Copilot Credits for AI interactions and tasks, such as retrieving information and responding to prompts. | Fix: In Why it matters, replace the sentences about different units and checking which capacity is charged with 'The billing guide specifies Copilot Credits, with prepaid capacity or pay-as-you-go billing.' In Cost and licensing, replace 'Microsoft Copilot Studio messages' with 'Copilot Credits' and remove the sentence claiming the two pages use different terms. In Open questions, remove 'and will the billing pages settle on Copilot Studio messages or Copilot credits as the unit'. In rationale: cost, replace the final sentence with 'The Dynamics 365 billing guide specifies Copilot Credits, with prepaid capacity or pay-as-you-go billing.' The current source is https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing. | Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance; Governance controls / admin-path: Sales agent administrator settings > Tenant > Access settings > Allow access to Sales agent > Microsoft 365 Copilot reaches the application access toggle and its group settings. | Found: If you turn on access, expand the application and, under **Who can use this feature?**, select one of the following options: | Fix: Keep the existing path to the application toggle. Add to controls[0].note and the rendered row note: 'For security groups, expand Microsoft 365 Copilot, then select Who can use this feature? > Set access restrictions > Allow access or Restrict access.' This supplies the remaining steps at https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps. | Source: https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps
-->
