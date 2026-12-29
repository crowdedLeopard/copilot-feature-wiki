---
title: "Microsoft 365 Copilot: Copilot Tuning templates in Agent Builder for agents tuned on organisational data"
slug: "m365-copilot-customize-m365-copilot-for-your-organization-with-copilot-tuning"
roadmapId: 552589
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Tuning adds Agent Builder task templates and lets users tune an agent's context, tools and model on chosen SharePoint content. Earlier preview guidance made it on by default in eligible tenants; confirm current enablement and decide who may tune."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "June CY2026"
previewDate: "February CY2026"
risk: "high"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Earlier Copilot Tuning preview guidance allowed Microsoft Copilot-licensed users in eligible tenants to tune agents and specified at least 5,000 Microsoft Copilot licences. The current Frontier Tuning FAQ asks administrators to confirm private-preview eligibility. Licensing at general availability is not yet published."
audiences: ["m365-admin","security","compliance","service-owner"]
tags: ["m365-copilot","copilot-tuning","agent-builder","agents","sharepoint","dlp","retention","data-residency","frontier-program","agent-governance"]
sources:
  - title: "Manage Frontier Tuning in your organization"
    url: "https://learn.microsoft.com/copilot/manage/copilot-tuning-admin-guide"
    kind: "learn"
  - title: "Frontier Tuning overview (Frontier)"
    url: "https://learn.microsoft.com/copilot/manage/copilot-tuning-overview"
    kind: "learn"
  - title: "Copilot Tuning Document Writing agent template (Frontier)"
    url: "https://learn.microsoft.com/copilot/manage/copilot-tuning-document-writing-template"
    kind: "learn"
  - title: "Frontier Tuning FAQ"
    url: "https://learn.microsoft.com/copilot/manage/copilot-tuning-faq"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 552589"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552589"
    kind: "roadmap"
  - title: "Blocking or unblocking an agent, including one built in Agent Builder, for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Blocking or unblocking an agent, including one built in Agent Builder, for the whole organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
videos: []
related: ["agent-registry","frontier-program","app-management"]
controls:
  - governs: "Blocking or unblocking an agent, including one built in Agent Builder, for the whole organisation"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Blocking an Agent Builder agent affects its availability in Microsoft Copilot and other host products. The beta Graph call needs a Microsoft Agent 365 licence and is not supported in production applications."
confidence: "high"
created: "2026-11-26"
updated: "2026-12-04"
roadmapModified: "2026-01-30T20:30:28"
changes:
  - date: "2026-11-26"
    note: "New briefing: Copilot Tuning templates and tuning in Agent Builder, its default-on preview setting, snapshot data handling and the block control for tuned agents."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected how limiting versus disabling tuning affects tuning jobs; noted the admin guide's conflicting statement on tuned-agent use when disabled, the ADR default exception and the beta status of the Graph block API."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 83 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Removed the 'not yet documented' DLP and retention row: the current Frontier Tuning admin guide documents Purview DLP and retention for supported content. Attributed default, licence, 5,000-licence and ADR statements to earlier preview guidance; added the private-preview no-charge statement."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 103 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Removed the claim that pulling back after rollout means blocking or deleting agents one by one; default state now shown as Not stated, since the on-by-default statement comes from earlier preview guidance."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 101 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 107
  confirmed: 107
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "304fc07be65b75d1eb1e30f50da7beb8"
---

## What's changing

Microsoft 365 Copilot Tuning adds task templates to Agent Builder, and lets users who have tuning enabled refine agents built from them using their organisation's own content. Microsoft's preview documentation lists templates for document writing, document summary, expert answers, document validation, style editing and optimisation.

An agent built from a tunable template can be tuned in three ways. **Context tuning** sets the agent's goal, examples and evaluation rubrics. **Tool tuning** adds other agents or tools to its workflow. **Model tuning** applies supervised fine-tuning and reinforcement learning to the underlying model, using example output files from a SharePoint folder the user selects; the Document Writing template needs at least 20 example files, each at least one page long. For tuning, the system takes a snapshot copy of the selected SharePoint content. Tuned agents are then shared with chosen users or Microsoft Entra security groups and used in Microsoft Copilot experiences such as the Microsoft Copilot app and Copilot Chat in Microsoft Teams.

Learn search still exposes early-access Copilot Tuning guidance, while the live overview, admin guide and FAQ now describe Frontier Tuning and its private preview. The Document Writing page still describes the earlier template experience. That page says tuning is currently available to a limited set of customers through early access programmes, with access through the Microsoft Frontier programme planned for April 2026, and that features and requirements are subject to change. Earlier Copilot Tuning preview guidance describes **Enable for all users** as the eligible-tenant default, with Copilot Tuning appearing in the admin centre and enabled by default in a tenant that meets the eligibility threshold, except in tenants with Advanced Data Residency commitments; the live Frontier Tuning admin guide no longer states that default, so confirm current tenant enablement before relying on it.

The roadmap item is **In development**, with preview targeted for February CY2026 and general availability for June CY2026, Worldwide (Standard Multi-Tenant) only, on desktop and web. The June CY2026 target has passed while the status still reads In development.

## Why it matters

Copilot Tuning lets Copilot-licensed users turn a folder of SharePoint documents into training data for a model. Earlier snapshot guidance in the admin guide says DLP and retention policies on the original content do not automatically apply to snapshot data, that permissions are captured at tuning time, and that the snapshot does not update when the source changes. The current Frontier Tuning admin guide documents Purview DLP for supported content and interactions, and Data Lifecycle Management retention and deletion policies for supported content, including training or evaluation data persisted in SharePoint Embedded containers; coverage must be checked for each artifact. A document deleted under a retention policy, or re-permissioned after an oversharing clean-up, can live on in a tuned agent until it is retrained or deleted.

Earlier Copilot Tuning preview guidance describes **Enable for all users** as the eligible-tenant default; the live Frontier Tuning admin guide no longer states that default, so confirm current tenant enablement before relying on it. If that default holds, a large Copilot tenant that does nothing lets every Copilot-licensed user start tuning jobs as soon as the feature reaches it. Decide before then whether tuning should be open, limited to a pilot group, or off, and whether open-source base models are acceptable.

## Risk assessment

**Data exposure**
- Model tuning copies the SharePoint folder a user selects into a snapshot stored in a tenant-isolated Microsoft 365 environment. Earlier snapshot guidance says source-content DLP and retention policies do not automatically apply to it, and that it is kept for as long as the tuned agent is active, up to a two-year maximum for tuning data in public preview. The current Frontier Tuning admin guide documents Purview DLP and Data Lifecycle Management retention for supported content, including training or evaluation data persisted in SharePoint Embedded containers; coverage must be checked for each artifact.
- Snapshot permissions reflect the access control lists at tuning time. Fixing oversharing on the source sites later does not change what a tuned agent learned; the agent must be retrained or deleted.
- The agent owner decides who the tuned agent is shared with and can change that at any time.

**Security & identity**
- In the Document Writing template, model tuning asks the creator to choose Microsoft Entra security groups or restrict access to themselves. Who may tune at all is the tenant availability setting (all users, specific users or groups, or disabled).
- Microsoft says it has no default access to tuning data at rest; access requires approval through Customer Lockbox.

**Autonomy & actions**
- Tool tuning lets an agent call other agents or tools in its workflow under custom orchestration instructions. The documented templates draft, summarise, validate and edit content; the Document Writing agent delivers drafts to the user's inbox.

**Change & support**
- Earlier public-preview guidance says tuning data follows macro-region residency, Multi-Geo commitments do not apply, and Advanced Data Residency tenants do not get tuning by default and must waive ADR through their Microsoft account team. The current Frontier Tuning admin guide instead asks customers to confirm release-specific ADR and residency commitments before deployment; do not infer them from container location.
- Restricting or disabling tuning is forward-looking: existing tuned agents stay usable and are not rolled back. The same guide's description of **Disable tuning** says it prevents use of tuned agents until tuning is reenabled; see the notes under the controls table.

## Cost and licensing

**Licence.** Earlier Copilot Tuning preview guidance allowed Microsoft Copilot-licensed users in eligible tenants to tune agents: the admin guide says that with **Enable for all users**, all Microsoft Copilot-licensed users in the tenant can tune agents. Earlier public-preview guidance specified at least 5,000 Microsoft Copilot licences; below that threshold the Copilot Tuning settings are not available. The live Frontier Tuning FAQ now requires confirmation of private-preview eligibility and does not restate that threshold; do not treat the older licence statement as sufficient proof of current service access.

**Meter.** The Copilot Credits usage-based billing page lists the services managed by usage-based billing and does not name Copilot Tuning. It does list **Copilot Agents with Work IQ**. Microsoft now states that Frontier Tuning has no charge during its private preview and that pricing details will be shared before broader availability. The admin guide also links published-asset access and consumption governance to Work IQ spending policies; do not generalise the tuning preview statement into free use of every connected service.

**Indirect costs.** Preparing tuning data (at least 20 one-page example outputs per Document Writing model tuning run), reviewing access, and assessing whether a data protection impact assessment is needed; the admin guide leaves that decision to the customer.

**Not yet published.** Licensing and eligibility at general availability; the preview pages say requirements are subject to change.

## Scope

- **Users:** Microsoft Copilot-licensed users in eligible tenants, per earlier Copilot Tuning preview guidance, which specified at least 5,000 Microsoft Copilot licences for public-preview eligibility. The live Frontier Tuning FAQ now requires confirmation of private-preview eligibility and does not restate that threshold.
- **Admins:** the admin guide says AI admins manage Copilot Tuning through Copilot controls in the Microsoft 365 admin center.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. Earlier public-preview guidance says tenants with Advanced Data Residency commitments are not enabled by default; the current admin guide asks customers to confirm release-specific ADR commitments before deployment.
- **Platforms:** Desktop and Web, per the record.
- **Rollout:** early access programmes now; Frontier access planned for April 2026 per the Learn pages; roadmap GA target June CY2026.
- **Data:** model tuning uses SharePoint content the user selects as a folder.

## Governance guidance

### Before rollout
- Agree with data owners which business tasks justify tuning and whether open-source base models are acceptable.
- Brief records and DLP owners that earlier snapshot guidance says source-content DLP and retention policies do not automatically apply to snapshot data, while the current Frontier Tuning admin guide documents Purview DLP and retention for supported content only, and agree which SharePoint libraries may be used as training data.
- Confirm with your Microsoft account team how your tenant's residency commitments apply if you rely on Multi-Geo or Advanced Data Residency.

### At rollout
- Agree which pilot users may tune agents and who approves their tuning access requests.
- Agree with agent creators which audiences a model-tuned agent may be shared with.

### After rollout
- Review tuned agents in the Agent 365 inventory, and block any trained on content that should not have been used (Microsoft 365 admin center > Agents > All agents > agent > Block).
- Agree with the privacy team who decides when a tuned agent must be retrained after a GDPR deletion request touches its training data; the overview says a valid deletion request requires retraining.
- Agree with site owners how tuned agents are reviewed after permission clean-ups on their source sites, since earlier snapshot guidance says snapshots keep tuning-time permissions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Blocking or unblocking an agent, including one built in Agent Builder, for the whole organisation</strong><br><small>Agent</small><br><small class="controls__note">Blocking an Agent Builder agent affects its availability in Microsoft Copilot and other host products. The beta Graph call needs a Microsoft Agent 365 licence and is not supported in production applications.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Tenant tuning availability.** The [Copilot Tuning admin guide](https://learn.microsoft.com/copilot/manage/copilot-tuning-admin-guide) documents three options (Enable for all users, which earlier preview guidance describes as the default for eligible tenants; Enable for specific users or groups; Disable tuning), an in-product access request flow with approval in the Microsoft 365 admin center, and an open-source model option. It says AI admins manage these through Copilot controls in the Microsoft 365 admin center but gives no navigation path, and the Copilot settings page does not list it. The Microsoft Graph Copilot policy settings resource supports five setting identifiers, none of them for tuning (November 2026).

**DLP and retention.** The current Frontier Tuning admin guide documents Purview DLP and retention for supported tuning-environment content, including content persisted in SharePoint Embedded containers. Coverage must be confirmed for each artifact; these controls do not establish coverage for all model weights or interactions.

**How the controls interact.** Disabling tuning blocks new and in-flight tuning; limiting tuning blocks it for users who lose access, while authorised users can continue tuning. The admin guide's transition table and lifecycle section say existing tuned agents stay usable for inference. The same admin guide contradicts its transition table and lifecycle section: its **Disable tuning** option says it prevents use of tuned agents until tuning is reenabled. Confirm the actual behaviour before relying on this setting. To stop a tuned agent being used, block it. The admin guide says deleting a tuned agent also deletes its fine-tuned model and snapshot data; the Microsoft 365 admin center's delete action is a soft delete with a 30-day recovery window.

**Role.** The Copilot settings page names AI Administrator as an appropriate role for Copilot settings. The Graph block call requires the CopilotPackages.ReadWrite.All delegated permission and a Microsoft Agent 365 licence.

## Open questions

- Will tuning still default to **Enable for all users**, and keep the 5,000-licence threshold, at general availability? Watch Message center and the [admin guide](https://learn.microsoft.com/copilot/manage/copilot-tuning-admin-guide).
- Where exactly in the Microsoft 365 admin center is the Copilot Tuning setting, and will a Graph setting identifier be added for it?
- Do tuning jobs or use of tuned agents consume Copilot Credits, for example under **Copilot Agents with Work IQ**, and will spending policies cover them?
- Which Microsoft Purview audit events record tuning jobs, snapshot creation and tuned-agent publication?
- When an admin soft-deletes a tuned agent in the Microsoft 365 admin center, is the snapshot data deleted at once or after the 30-day recovery window?

<!-- rationale
risk: High. Model tuning copies the SharePoint content a user selects into a snapshot that, per earlier snapshot guidance, source-content DLP and retention policies do not automatically cover, and earlier Copilot Tuning preview guidance describes Enable for all users as the eligible-tenant default.
cost: Low. Microsoft states there is no charge for Frontier Tuning during its private preview, and earlier preview guidance tied tuning to existing Microsoft Copilot licences; the known cost is admin and data-owner time.
impact: Medium. Agent creators in Agent Builder see the new templates and the tune option; colleagues notice only when a tuned agent is shared with them.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: Tenant tuning availability; Risk assessment: Security & identity / behaviour: The guide describes tenant tuning options for all users, selected users or groups, or disabling tuning. | Found: Three availability options are supported: ... Enable for all users: ... Enable for specific users or groups: ... Disable tuning: | Fix: Start Tenant tuning availability with 'Earlier Copilot Tuning preview guidance documents three options' and attribute that paragraph's access-request flow, open-source model option and AI-admin management statement to earlier guidance. In Security & identity, replace the tenant-availability sentence with 'Earlier Copilot Tuning preview guidance gives tenant availability options for all users, specific users or groups, or disabling tuning.' The live Frontier Tuning admin guide no longer lists these options. | Source: https://learn.microsoft.com/copilot/manage/copilot-tuning-admin-guide
- [supported, minor] Risk assessment: Change & support; Governance controls: How the controls interact / behaviour: The transition and lifecycle guidance says existing tuned agents remain usable for inference after tuning is restricted or disabled. | Found: Inference is unaffected. Users can continue to use existing agents for inference, subject to the agent's sharing and permission settings. | Fix: Begin the Change & support lifecycle bullet with 'Earlier Copilot Tuning preview guidance says restricting or disabling tuning is forward-looking'. Begin How the controls interact with 'Earlier Copilot Tuning preview guidance says'. Attribute its transition table, lifecycle section, conflicting Disable tuning option and model/snapshot deletion statements to that earlier guidance, rather than to the current Frontier Tuning guide, which no longer contains those passages. | Source: https://learn.microsoft.com/copilot/manage/copilot-tuning-admin-guide#eligibility-requirements
-->
