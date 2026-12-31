---
title: "Dynamics 365 Contact Center: route returning customers to a previous or preferred expert"
slug: "dynamics-365-contact-center-unified-routing-assign-conversation-to-expert-who-engaged-with"
roadmapId: 576746
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Contact Center"]
summary: "Unified routing playbooks can send a returning customer to the expert who handled them before, or to a mapped preferred expert, with fallback to the queue. Nothing is active until an admin publishes a playbook; publishing uses Copilot Credits."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: "June CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Learn says specific licensing requirements apply to configure and use conversation orchestration in Dynamics 365 Contact Center and points to the Dynamics 365 Licensing Guide. Publishing playbooks consumes Copilot Credits through consumption-based billing."
audiences: ["service-owner","finops","change-adoption"]
tags: ["contact-center","unified-routing","conversation-orchestration","dynamics-365","copilot-credits","usage-based-billing"]
sources:
  - title: "Microsoft 365 Roadmap 576746"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576746"
    kind: "roadmap"
  - title: "Configure routing to preferred or previously engaged representatives"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent"
    kind: "learn"
  - title: "Configure conversation orchestration by using natural language playbooks"
    url: "https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration"
    kind: "learn"
  - title: "Responsible AI FAQ for conversation orchestration"
    url: "https://learn.microsoft.com/dynamics365/contact-center/implement/conversation-orchestration-rai-faq"
    kind: "learn"
  - title: "Manage consumption-based billing and capacity"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/setup-pay-as-you-go"
    kind: "learn"
  - title: "CC User Prompt (msdyn_ccuserprompt) table/entity reference"
    url: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_ccuserprompt"
    kind: "docs"
  - title: "Preferred Agent (msdyn_preferredagent) table/entity reference"
    url: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_preferredagent"
    kind: "docs"
videos: []
related: ["dynamics-365-contact-center-unified-routing-orchestrate-conversation-distribution-with-nat","copilot-credits","dynamics-365-contact-center-use-bullseye-routing-with-user-groups-to-orchestrate-conversat"]
controls:
  - governs: "Whether a previous or preferred expert playbook is published for a queue"
    scope: "other"
    ui:
      surface: "Copilot Service admin center"
      path: "Customer support > Conversation orchestration > Prompt gallery > Assign to a previous or preferred expert scenario > Assign to a previous or preferred expert"
      docs: "https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration"
    api: null
    note: "System administrator or Omnichannel administrator. Save keeps a draft; Publish activates the playbook and consumes Copilot Credits."
  - governs: "Whether returning asynchronous chats keep the same expert, with presence and active conversation limit checks"
    scope: "other"
    ui:
      surface: "Copilot Service admin center"
      path: "Customer support > Conversation orchestration > Prompt gallery > Assign to a previous or preferred expert scenario > Keep the same expert for async chats"
      docs: "https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent"
    api: null
    note: "Messaging queues with representative affinity enabled. Presences, the active conversation limit check and fallback are set in the playbook; Publish activates it."
  - governs: "Which preferred representatives are mapped to a contact"
    scope: "other"
    ui:
      surface: "Copilot Service admin center"
      path: "Routing > Preferred representative routing > Manage > Preferred representatives matrix > Add a contact > Add user"
      docs: "https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent"
    api:
      kind: "rest"
      call: "POST /msdyn_preferredagents"
      docs: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_preferredagent"
    note: "Omnichannel Administrator (Contact Center) or CSR Manager (Customer Service). Turn on Enable preferred representative routing first. Up to three representatives per contact."
confidence: "high"
created: "2026-11-20"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-20"
    note: "New briefing: previous and preferred expert assignment in Contact Center unified routing, its playbook controls and the Copilot credit charge on publish."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected: the playbook publish row no longer names an API call, the CC User Prompt columns are stated as the reference lists them, and the active conversation limit is described as a representative-level attribute."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 85 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 90 statements confirmed"
  - date: "2026-12-09"
    note: "Re-checked against Learn: added the Copilot Credits Estimator, the billing models, and the push-based workstream limit for preferred representatives; admin paths now end at the playbook template."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 83
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "a13cbbe26749eb13f4b0ef919f1edf7a"
---

## What's changing

Dynamics 365 Contact Center unified routing can assign a conversation to an expert who engaged with the customer before, or to a preferred expert mapped to the contact. Administrators write the logic as a natural-language playbook in conversation orchestration, using the **Assign to a previous or preferred expert** playbook, and set the precedence order and the look-back period. Learn says admins can change the priority between preferred and previous experts; the default order is preferred expert, then previous expert, then fallback.

Before assigning, the system checks that the expert is in an allowed presence status, is a member of the relevant queue, and, for a previous expert, that the earlier interaction falls inside the recency window. Learn gives 7, 10 or 30 days as examples and says the system supports up to a 30-day cut-off. If no preferred or previous expert qualifies, the queue's configured assignment method picks the next best available expert. The preferred-expert option needs preferred representatives configured first.

For asynchronous chats, a second playbook, **Keep the same expert for async chats**, reconnects a returning customer to the previous representative when the representative's presence is allowed and their total active conversations are below their active conversation limit. Otherwise an administrator-chosen fallback assigns the chat to the next best expert or keeps it unassigned in the queue. It applies to queues where representative affinity is enabled.

The roadmap record shows status Launched, with a target of October CY2026 and a preview date of June CY2026, for Worldwide (Standard Multi-Tenant) on the web. Conversation orchestration is available for voice and messaging channels only.

## Why it matters

Learn describes a saved playbook in Draft status as not active; a playbook orchestrates conversations only once published. If nobody publishes one, existing routing carries on. The decision for a service owner is whether continuity with a named expert is worth the effect on queue balance and on Copilot Credit spend.

Microsoft's stated aim is fewer repeat explanations and faster resolution. The trade-off is that preferred and previous experts can attract more work than the queue's normal method would give them, and the playbook is converted by a language model, so it needs testing against real queues before it is trusted for high-value customers.

## Risk assessment

**Data exposure**
- Previous-expert assignment retrieves previous experts from the customer's interaction history, so who handled a customer before now drives routing.
- Preferred-expert assignment relies on contacts mapped to representatives. Learn says representatives can be mapped to contacts only, with up to three per contact, and the contact has to be identified on the channel (for example, authenticated chat users or the phone number for voice).

**Security & identity**
- Conversation orchestration needs the System administrator or Omnichannel administrator role. Preferred representatives need Omnichannel Administrator (Contact Center) or CSR Manager (Customer Service); a custom role also needs access to the msdyn_preferredagent and msdyn_preferredagentcustomeridentity tables.

**Autonomy & actions**
- A published playbook assigns conversations without a supervisor approving each one. Learn warns that the language-model conversion might not fully capture the intended logic and that deviations can be identified only during runtime. The Responsible AI FAQ says Microsoft will introduce a human review step for the converted output.
- A returning async chat is reconnected to the same representative when their total is below the active conversation limit, even when that limit exceeds the configured capacity profile.
- Learn states the feature should not be used for decisions that affect an employee's employment, compensation or similar rights.

**Change & support**
- Two active playbooks for the same scenario and queue conflict, and the conflict prevents publishing. Deleting an active playbook stops conversation orchestration for that queue immediately.
- The Responsible AI FAQ says the system currently supports English only.

## Cost and licensing

The conversation orchestration page lists as a prerequisite that specific licensing requirements apply to configure and use conversation orchestration in Dynamics 365 Contact Center, and points to the Dynamics 365 Licensing Guide; it names no licence itself.

The meter is Copilot Credits. Learn says conversation orchestration consumes Copilot Credits only when you publish a playbook; a published playbook then processes any number of conversations without consuming extra credits, and saving a draft or enabling orchestration consumes none. For a rate, Learn points to the Copilot Credits Estimator (Contact Center Intelligence, Service Operations Agent, Orchestration) and does not print a per-playbook figure.

Consumption-based billing must be set up first. The Dynamics 365 billing page lists two models, prepaid capacity and pay-as-you-go; prepaid capacity is consumed first, and pay-as-you-go needs an active Azure subscription.

Editing an active playbook uses **Save & publish**, which publishes the changes immediately. Indirect costs are admin time to write, test and re-publish playbooks and to map preferred representatives to contacts.

## Scope

Applies to voice and messaging queues where an administrator publishes the playbook; it can apply to all queues, a list of queues, or all queues except those excluded. The Learn page applies to Dynamics 365 Contact Center (embedded and standalone) and Dynamics 365 Customer Service.

Prerequisites on Learn: the System administrator or Omnichannel administrator role, consumption-based billing, unified routing enabled for the environment, at least one queue and workstream for voice or messaging, and a configured voice or messaging channel. The preferred-expert option needs preferred representatives configured; Learn says preferred representative routing works only with conversations routed through push-based workstreams. The async playbook needs a messaging queue and workstream with representative affinity enabled.

The roadmap lists Worldwide (Standard Multi-Tenant) and the web platform only.

## Governance guidance

### Before rollout
- Confirm the conversation orchestration licensing requirements in the Dynamics 365 Licensing Guide, and set up consumption-based billing.
- Estimate the credits with the Copilot Credits Estimator before anyone publishes.
- Map preferred representatives to contacts in Copilot Service admin center if you plan to use the preferred-expert option, and check that each one is a member of the receiving queue.
- Decide the order of preferred, previous and fallback per customer segment, and the recency window (up to 30 days).

### At rollout
- Create the playbook from the Prompt gallery, select the queues, save it as a draft and review validation warnings before choosing Publish.
- Start with one queue, and check no other active playbook covers the same scenario and queue.
- Choose the async fallback (next best expert, or keep the chat unassigned) deliberately for each queue.

### After rollout
- Compare runtime assignments with the written playbook using the conversation orchestration diagnostics query, and revise it where they differ.
- Review active conversation limits for representatives in queues with the async playbook.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a previous or preferred expert playbook is published for a queue</strong><br><small class="controls__note">System administrator or Omnichannel administrator. Save keeps a draft; Publish activates the playbook and consumes Copilot Credits.</small></td><td data-label="Admin UI"><strong>Copilot Service admin center</strong><br>Customer support › Conversation orchestration › Prompt gallery › Assign to a previous or preferred expert scenario › Assign to a previous or preferred expert <a href="https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether returning asynchronous chats keep the same expert, with presence and active conversation limit checks</strong><br><small class="controls__note">Messaging queues with representative affinity enabled. Presences, the active conversation limit check and fallback are set in the playbook; Publish activates it.</small></td><td data-label="Admin UI"><strong>Copilot Service admin center</strong><br>Customer support › Conversation orchestration › Prompt gallery › Assign to a previous or preferred expert scenario › Keep the same expert for async chats <a href="https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which preferred representatives are mapped to a contact</strong><br><small class="controls__note">Omnichannel Administrator (Contact Center) or CSR Manager (Customer Service). Turn on Enable preferred representative routing first. Up to three representatives per contact.</small></td><td data-label="Admin UI"><strong>Copilot Service admin center</strong><br>Routing › Preferred representative routing › Manage › Preferred representatives matrix › Add a contact › Add user <a href="https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /msdyn_preferredagents</code> <a href="https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_preferredagent" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The playbook rows are the decisive controls: nothing routes through a playbook until it is published, and deleting an active one stops orchestration for that queue. The playbook editor sets the precedence order, recency window, allowed presences, active conversation limit check and fallback. Preferred-expert assignment also depends on **Enable preferred representative routing** being turned on in the preferred representative routing settings.

Roles: System administrator or Omnichannel administrator for conversation orchestration; Omnichannel Administrator (Contact Center) or CSR Manager (Customer Service) for preferred representatives.

Microsoft Learn documents no API operation that publishes a playbook at the time of writing (December 2026). The CC User Prompt (msdyn_ccuserprompt) table reference lists record operations such as Create and Delete, and Learn describes moving playbooks between environments by adding CC User Prompt to a solution and using solution export and import.

## Open questions

- How many Copilot Credits does publishing a playbook for this scenario consume, and does each Save & publish of an edited active playbook count again? Watch the conversation orchestration page.
- Which Dynamics 365 licence does an administrator or representative need for conversation orchestration? Watch the Dynamics 365 Licensing Guide.
- How long is the interaction history used to find previous experts kept, and which retention setting governs it?
- When will the human review step for converted playbooks, promised in the Responsible AI FAQ, arrive?

<!-- rationale
risk: Medium. A published playbook changes which representative receives a conversation, and a returning asynchronous chat can be reconnected to the same representative even when the active conversation limit exceeds the capacity profile.
cost: Variable. Publishing a conversation orchestration playbook consumes Copilot Credits (Learn points to an estimator rather than a rate), on top of the Dynamics 365 Contact Center licensing requirements.
impact: Medium. Administrators, supervisors and representatives in queues covered by a published playbook notice first, and returning customers may reach a different person than the queue's normal method would pick.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The previous/preferred-expert playbook is reached through Customer support, Conversation orchestration, Prompt gallery, the named scenario category and Assign to a previous or preferred expert. | Found: In Copilot Service admin center, go to **Customer support** > **Conversation Orchestration**. ... select **Prompt gallery**. ... select a scenario category, and then select a playbook template. ... select **Publish** to activate the playbook. | Fix: Extend controls[0].ui.path and the corresponding rendered path to 'Customer support > Conversation orchestration > Prompt gallery > Assign to a previous or preferred expert scenario > Assign to a previous or preferred expert > Publish'. Keep the configuration note. The cited orchestration page documents publishing and the template; the already-cited https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent confirms the scenario-category label. | Source: https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The async playbook is reached through Customer support, Conversation orchestration, Prompt gallery, Assign to a previous or preferred expert scenario and Keep the same expert for async chats. | Found: In the category dropdown, select **Assign to a previous or preferred expert scenario**, and then choose the **Keep the same expert for async chats** template. ... select **Publish** to activate it. | Fix: Extend controls[1].ui.path and the corresponding rendered path to 'Customer support > Conversation orchestration > Prompt gallery > Assign to a previous or preferred expert scenario > Keep the same expert for async chats > Publish'. Retain the note explaining the presence, active conversation limit and fallback configuration before publishing, as documented at https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/configure-preferred-agent
- [supported, minor] controls[2].api; Governance controls table / command: POST /msdyn_preferredagents creates a preferred-representative mapping. | Found: Preferred Agent Table, table used to store the mapping between the system user and contact/account ... `Create`Event: True | `POST` /msdyn\_preferredagents ... LogicalName | `msdyn_recordid` ... LogicalName | `msdyn_systemuserid` | Fix: Keep POST /msdyn_preferredagents unchanged. Append to controls[2].note and the rendered note: 'The request body sets the contact lookup msdyn_recordid and representative lookup msdyn_systemuserid.' Both writable lookup columns are documented at https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_preferredagent. | Source: https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_preferredagent
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The controls table covers the billing setup that the Before rollout checklist instructs readers to configure. | Found: Before rollout: 'set up consumption-based billing'. The controls table covers playbook publication, returning async chats and preferred-representative mappings, but not billing setup. | Fix: Remove ', and set up consumption-based billing' from the first Before rollout bullet. Retain the documented billing prerequisite in Cost and licensing and Scope; do not add a control row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The controls table covers the representative-level limit values that the After rollout checklist instructs readers to review. | Found: After rollout: 'Review active conversation limits for representatives in queues with the async playbook.' The async control row covers enabling a playbook check, not the representative-level limit values. | Fix: Remove the After rollout bullet 'Review active conversation limits for representatives in queues with the async playbook.' Retain the documented playbook limit check and routing behavior; do not add a control row.
-->
