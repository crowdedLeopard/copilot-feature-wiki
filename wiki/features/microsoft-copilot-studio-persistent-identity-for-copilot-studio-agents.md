---
title: "Copilot Studio: persistent identity (agent accounts) for agents"
slug: "microsoft-copilot-studio-persistent-identity-for-copilot-studio-agents"
roadmapId: 570430
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Copilot Studio makers can give an agent its own Microsoft 365 account, with mailbox and Teams presence. Documented today as a Frontier preview that admins must switch on in two places; it needs its own licence per agent."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: "September CY2026"
risk: "high"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Learn documents a Microsoft 365 Frontier for AI Teammates licence per agent account, a maker licence (Microsoft 365 E5 plus Agent 365, or Microsoft 365 E7), and separate usage charges. Prices are not given on the feature page."
audiences: ["m365-admin","power-platform-admin","security","finops"]
tags: ["copilot-studio","agent-identity","agent-users","entra-agent-id","agent-365","memory","licensing","copilot-credits","teams","exchange"]
sources:
  - title: "Microsoft 365 Roadmap 570430"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570430"
    kind: "roadmap"
  - title: "Give your agent an account (Frontier)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account"
    kind: "learn"
  - title: "FAQ for agent accounts (Frontier)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/faq-agent-accounts"
    kind: "learn"
  - title: "Microsoft Entra Agent IDs for Copilot Studio agents"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-use-entra-agent-identities"
    kind: "learn"
  - title: "Agent identities and authentication for Copilot Studio"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/govern-agents-identities-overview"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365-copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "copilotPackage: activate"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackageactivationresult-activate"
    kind: "learn"
  - title: "Configure data policies for agents"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    kind: "learn"
  - title: "Preview Microsoft Agent 365 features through the Frontier program"
    url: "https://learn.microsoft.com/microsoft-agent-365/frontier"
    kind: "learn"
videos: []
related: ["agent-identity","copilot-credits"]
controls:
  - governs: "Which users and groups can create agents with accounts (template activation)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "All Agents > filter Agent template: Yes > Copilot Studio (Frontier) > Activate > Users step"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/activate"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackageactivationresult-activate"
    note: "Reviewed beta contract, not supported in production; availability depends on release. Needs Agent 365, CopilotPackages.ReadWrite.All, Global or AI Administrator. Body sets agentManagerScope; packageVersion, policyTemplateId required."
  - governs: "Whether agents in an environment can have accounts"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Copilot > Settings > Copilot Studio > Agent accounts"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account"
    api: null
    note: "Turning it off hides the Agent account button. Also the only documented way to turn off shared memory. Preview."
  - governs: "Blocking a specific agent that has an account"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > select an agent > Block > Block agent > Save"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365-copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Blocking Copilot Studio agents affects availability and functionality in Microsoft Copilot and other host products such as Outlook and Teams. Beta API: needs Agent 365 and delegated CopilotPackages.ReadWrite.All; not for production."
  - governs: "Shared memory of an agent with an account"
    scope: "agent"
    ui: null
    api: null
    note: "FAQ: an admin cannot turn shared memory off independently of agent accounts; users cannot opt out."
confidence: "high"
created: "2026-11-16"
updated: "2026-11-24"
roadmapModified: "2026-09-30T23:31:03"
changes:
  - date: "2026-11-16"
    note: "First briefing: documents the Frontier preview of agent accounts, its two admin switches, per-agent licence and shared-memory behaviour."
  - date: "2026-11-16"
    note: "Corrected after verification: added the beta Graph block call to the agent-blocking row, replaced the claim that no tenant-level action control exists with the data policy scope, and added the Agent 365 Frontier prerequisites and licence pool."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected after verification: the agent-blocking path now ends at Block > Block agent > Save, and the unsupported statement about how agents ran before agent accounts was removed."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 85 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after verification: template activation now lists its reviewed beta Graph call, the Frontier enrolment path is given in full, and the block-agent note says what blocking affects."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 92 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after verification: removed the statement that Learn names no roles for the Power Platform admin center step."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 83
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8d9f6a24442c7f45def7205a0c14c5f9"
---

## What's changing

Makers will be able to give a Copilot Studio agent its own account, so the agent becomes a named identity in Microsoft 365. Microsoft Learn describes the account as giving the agent "its own Microsoft Entra ID, mailbox, and presence across Microsoft 365".

Once the agent is published, it has its own mailbox (it can send and receive email and be added to distribution lists), appears in Microsoft Teams and the organisation's directory, and can be @mentioned by colleagues. Supported tools can use the agent's own scoped access, and tools set to end-user authentication use the agent's identity and consent. Learn lists current limits: the agent does not respond to anyone outside its tenant, replies in email only with up to 250 people, cannot co-author existing documents, and cannot read documents protected by sensitivity labels such as Confidential or Internal Only.

The feature is not generally available. The roadmap item (In development) lists a preview date of September CY2026 and a target date of November CY2026, with Preview and General Availability phases, for the Worldwide (Standard Multi-Tenant) cloud on the web. The Learn page "Give your agent an account (Frontier)" is prerelease documentation for the Frontier preview programme, so its limits and licensing describe the preview and may change before general availability.

## Why it matters

This creates a new kind of identity in the tenant: an agent that is addressable like a colleague, holds a mailbox and a licence, and keeps a memory shared across its users. Your service desk, records and eDiscovery owners, and Teams owners will start to meet agents as directory members rather than as apps.

Nothing happens until an admin activates the Copilot Studio (Frontier) template and turns on Agent accounts for an environment, so the decision is yours. The shared-memory behaviour is the point to settle first: Learn says shared memory has no privacy boundary between users and cannot be switched off without turning off agent accounts altogether. Treat the first pilot as a small, internal, non-sensitive team process.

## Risk assessment

**Data exposure**

- Shared memory: the agent keeps one memory across everyone it works with, and Learn says the People card warns that shared files and chats "can be summarized and included in the agent's responses to any user, even users without permissions to the files or chats and regardless of sensitivity label". Memory is deleted after 28 days without interaction, and users cannot opt out.
- Protected documents: Learn states agents with an account cannot read documents protected with sensitivity labels such as Confidential. Labelling therefore limits what the agent ingests, but people can still paste or share content in chats, which memory can retain.

**Security & identity**

- Each agent with an account has a Microsoft Entra account plus a separate Microsoft Entra Agent ID that admins manage separately. Plan reviews of both, as the identity inventory now holds two objects per agent.
- The account does not automatically grant every tool permission, so check which identity each tool uses; tools set to end-user authentication use the agent's identity and consent.
- The agent's email address cannot be changed after publishing, and the maker-based alias prefix and reporting line cannot be changed in the preview.

**Autonomy & actions**

- Agents with an account can be triggered and can send email and generate documents as themselves. Tenant-scoped Copilot Studio data policies can restrict connector tools and supported capabilities; this is not a universal per-account action allow-list. Learn says policies with a tenant scope apply to all agents in all environments across the tenant.

**Change & support**

- Publishing fails when no Microsoft 365 Frontier for AI Teammates licence is free, which makers will report as an error. In the European Economic Area the agent appears in Teams only if Teams is separately licensed.

## Cost and licensing

Learn lists these requirements on "Give your agent an account (Frontier)": a maker licence of Microsoft 365 E5 with the Microsoft Agent 365 add-on, or Microsoft 365 E7 (which includes Agent 365); tenant enrolment in the Microsoft Frontier Program with the Agent 365 Terms of Service accepted; and Microsoft 365 Frontier for AI Teammates licences. The Agent 365 Frontier page adds a separate tenant prerequisite: at least one Microsoft E7 licence to access Agent 365 preview features. Each Frontier for AI Teammates licence is assigned per agent and used when the maker publishes. When none is free, publishing fails until an admin removes a licence from another agent or acquires more.

Usage is charged separately. Learn says account licensing and usage-based service charges are separate, and that using, building, testing and evaluating agents on this harness might consume Copilot Credits (see /concepts/copilot-credits/). The feature page does not publish the price of the Frontier for AI Teammates licence. The Agent 365 Frontier page tells a global admin to confirm 25 active Microsoft 365 Frontier for AI Teammates licences at Billing > Licenses after enrolling. For general availability, that page says Agent 365 is licensed per user, and agents managed or owned by a licensed user do not need their own Agent 365 or Microsoft 365 E7 license. The feature page does not say whether that rule is the general-availability licensing for agent accounts; check the Copilot Credits Licensing Guide it links and Message center.

## Scope

Only users and groups selected in the activation wizard of the Copilot Studio (Frontier) template can create agents with accounts. Admin switches apply per environment: Learn requires the environment to use the early release cycle, and makers build in Copilot Studio Preview.

The roadmap lists the Worldwide (Standard Multi-Tenant) cloud and the web platform. Learn says agent accounts are available to customers in the European Economic Area. Tenant admins activate the template, and a global admin enrols the tenant in Frontier from Agents > Overview > Try now > I agree in the Microsoft 365 admin center.

## Governance guidance

### Before rollout

- Decide whether to pilot: read the Learn page and the prerequisites under Cost and licensing, and note that a retired agent's licence can be removed to free the pool.
- Name a small group of makers and a non-sensitive internal process for the first agent; only they will be selected at the template's Users step.
- Brief colleagues that the agent's memory is shared across all users and that files and chats they share can appear in responses to others; ask the records and privacy owners to agree wording.
- Agree an alias and job-title convention, because the email address cannot be changed after publishing.

### At rollout

- Activate the Copilot Studio (Frontier) template in the Microsoft 365 admin center and select only the pilot users or groups.
- Turn on Agent accounts only in an early release environment used for the pilot, in the Power Platform admin center.
- Ask pilot makers to avoid sensitive labelled content, since agents with an account cannot read protected documents and testing must use approved, non-sensitive samples.

### After rollout

- Review the agents in the Microsoft 365 admin center agent list and block any that should not run.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can create agents with accounts (template activation)</strong><br><small>Tenant</small><br><small class="controls__note">Reviewed beta contract, not supported in production; availability depends on release. Needs Agent 365, CopilotPackages.ReadWrite.All, Global or AI Administrator. Body sets agentManagerScope; packageVersion, policyTemplateId required.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>All Agents › filter Agent template: Yes › Copilot Studio (Frontier) › Activate › Users step <a href="https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/activate</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackageactivationresult-activate" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether agents in an environment can have accounts</strong><br><small>Environment</small><br><small class="controls__note">Turning it off hides the Agent account button. Also the only documented way to turn off shared memory. Preview.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Copilot › Settings › Copilot Studio › Agent accounts <a href="https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Blocking a specific agent that has an account</strong><br><small>Agent</small><br><small class="controls__note">Blocking Copilot Studio agents affects availability and functionality in Microsoft Copilot and other host products such as Outlook and Teams. Beta API: needs Agent 365 and delegated CopilotPackages.ReadWrite.All; not for production.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › select an agent › Block › Block agent › Save <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365-copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Shared memory of an agent with an account</strong><br><small>Agent</small><br><small class="controls__note">FAQ: an admin cannot turn shared memory off independently of agent accounts; users cannot opt out.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Switching Agent accounts off in an environment hides the **Agent account** button for agents there; the shared-memory feature cannot be disabled on its own, so turning off agent accounts is the only documented way to turn off shared memory. The two on-switches work together: a maker needs both the template activation (user or group selection) and the environment setting. Blocking an agent in the Microsoft 365 admin center uses the controls that work for any other app, and for Copilot Studio agents affects availability in Microsoft Copilot and in host products such as Outlook and Teams. The Graph block call is a beta API that requires a Microsoft Agent 365 licence. At the time of writing (November 2026), Microsoft Learn documents no PowerShell, Graph or Power Platform API for the Agent accounts setting. Microsoft documents a reviewed beta Graph contract for template activation; deployed availability is not established by API-review approval. Microsoft Entra Agent IDs created by Copilot Studio are managed separately in the Microsoft Entra admin center.

## Open questions

- What will the Microsoft 365 Frontier for AI Teammates licence cost, and will the general-availability Agent 365 per-user licensing described on the Agent 365 Frontier page apply to agent accounts? Watch the Learn page and Message center.
- Will an admin be able to turn off shared memory, or restrict it by sensitivity or audience, independently of agent accounts?
- Is there an API or PowerShell route to turn Agent accounts on and off, or to audit which agents have accounts?
- Will the roadmap target of November CY2026 move general availability past the Frontier restrictions (early release environments, Frontier enrolment)?
- Do Conditional Access policies and Agent 365 controls apply to the agent's user account in the same way as to its Entra Agent ID?

<!-- rationale
risk: High. An agent with an account keeps one shared memory across everyone it works with, Microsoft says it can surface content to users who lack access to the source, and an admin cannot turn that memory off separately from agent accounts.
cost: Variable. Each agent account uses one Microsoft 365 Frontier for AI Teammates licence, makers need Microsoft 365 E5 with the Agent 365 add-on or Microsoft 365 E7, and usage may consume Copilot Credits.
impact: Medium. Only makers selected by an admin can create these agents, but colleagues will see the agent in Teams, email and the directory, and anyone who talks to it contributes to its shared memory.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: previewDate; What's changing / record: The roadmap preview date is September CY2026. | Found: "previewDate": "September CY2026" | Fix: Retain the attributed roadmap date. Append to What's changing: 'The Microsoft 365 Resources for Agents service description instead lists Copilot Studio Public Preview availability as December 7, 2026, for Frontier customers, with consumption billing beginning on availability.' Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents.
- [supported, minor] What's changing; Risk assessment: Security & identity / behaviour: Learn says tools configured for end-user authentication use the agent's identity and consent. | Found: Tools configured for end-user authentication use the agent's identity and consent. | Fix: Keep the attribution and append: 'The same page's Configure tools and end-user authentication section also says each person must complete the required authentication for tools that act under their identity; check which identity each tool uses.' | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account
- [supported, minor] Cost and licensing / licensing: The Agent 365 Frontier page requires at least one Microsoft E7 licence in the tenant to access Agent 365 preview features. | Found: To access Agent 365 preview features in the Frontier program, your tenant must have at least one license of Microsoft E7. | Fix: Retain the attribution and append: 'The Microsoft 365 Resources for Agents service description instead says Public Preview Frontier enrolment requires at least one Microsoft 365 Copilot or E7 licence.' Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents. | Source: https://learn.microsoft.com/microsoft-agent-365/frontier
- [supported, minor] front matter: licensing.model, licensing.notes; Cost and licensing; rationale: cost / licensing: The feature page supports a mixed model of maker licensing, per-agent account licensing and separate usage charges. | Found: An agent account requires a **Microsoft 365 Frontier for AI Teammates** license and tenant Frontier enrollment, as described in Prerequisites. Account licensing and usage-based service charges are separate. | Fix: Retain the attributed feature-page requirements and mixed model. Append to licensing.notes: 'The Microsoft 365 Resources for Agents service description instead describes automatic resource provisioning and consumption billing, not a manageable user licence.' Add to Cost and licensing: 'For Copilot Studio Public Preview, the Microsoft 365 Resources for Agents service description instead describes automatically provisioned resources, not a manageable user licence, with a recurring charge of 100 Copilot Credits per agent per month plus consumptive activity charges; the maker must have consumption billing enabled. The Agent 365 Frontier FAQ says agent blueprint experiences that reach Public Preview use these resources instead of the Frontier licence. These descriptions differ from the feature page.' Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents and retain https://learn.microsoft.com/microsoft-agent-365/frontier. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-account
-->
