---
kind: "concept"
title: "Enterprise data protection: which Copilot prompts and responses do Microsoft's enterprise terms cover?"
slug: "enterprise-data-protection"
summary: "Enterprise data protection (EDP) is Microsoft's name for the commitments and controls covering Copilot and Copilot Chat prompts and responses for work accounts. Web queries fall outside it; check each agent's privacy statement and terms to determine how it handles organisational data."
created: "2026-11-29"
updated: "2026-11-29"
version: 3
tags: ["enterprise-data-protection","copilot","copilot-chat","privacy","eu-data-boundary","web-search","anthropic","data-residency"]
covers: []
sources:
  - title: "Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/enterprise-data-protection"
    kind: "learn"
  - title: "Privacy and protections"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
related: ["web-search","data-residency","sensitivity-labels","retention","auditing","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","m365-copilot-excel-agent","microsoft-edge-rewrite-by-copilot-in-edge-is-being-upgraded-to-include-enterprise-data-pro"]
controls:
  - governs: "Whether Copilot and Copilot Chat may send web search queries to Bing, outside EDP"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    api: null
    note: "Cloud Policy service; applies to users or groups; three options when enabled. Microsoft's TCM Graph preview supports this setting only in tenant-level policies and fails when it is set in a group-level policy."
  - governs: "Whether Anthropic models, which are outside the EU Data Boundary, are available to the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    api: null
    note: "AI Administrator or Global Administrator; off by default in the EU Data Boundary and the UK"
  - governs: "Which users or groups can use Anthropic models in Copilot"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Choose who can access Anthropic models for Copilot and generative AI experiences"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    api: null
    note: "Enforced across Microsoft Copilot and Copilot Studio experiences"
  - governs: "Whether an agent, which may carry its own data terms, is blocked for the whole organisation"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta API; needs a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All. For SharePoint and Microsoft Foundry agents, blocking affects only availability in Copilot Chat."
confidence: "high"
dependents: 7
changes:
  - date: "2026-11-29"
    note: "New concept page: what enterprise data protection covers for Copilot prompts and responses, what falls outside it, and the controls for those flows."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 76 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: Anthropic subprocessor use is covered by EDP but outside regional processing commitments; removed unsupported meter, agent-publisher and green-shield claims; web-search control now cites its Learn page and the TCM Graph preview."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 86 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: removed the unsupported statements that EDP is not a setting and has no on/off switch; the summary now says to check each agent's privacy statement and terms rather than that agents fall outside EDP; fuller web-search policy path; dropped an unmatched checklist item."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-13"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 83
  unconfirmed: 0
  contradicted: 6
  attempts: 1
  hash: "9cfc721b7964e5e042833271e1f90262"
---

## What it is

Enterprise data protection (EDP) is Microsoft's label for the controls and commitments, under the Microsoft Products and Services Data Protection Addendum (DPA) and the Product Terms, that apply to customer data for users of Microsoft Copilot and Copilot Chat, with Microsoft acting as a data processor. In practice, prompts and responses are covered by the same contractual terms as email in Exchange and files in SharePoint.

### What the commitment contains

Microsoft's EDP page groups it under five headings:

| Heading | What Microsoft states |
|---|---|
| Security | Encryption at rest and in transit, physical security controls, isolation between tenants |
| Privacy | Data used only as the customer instructs; support for GDPR, the EU Data Boundary and ISO/IEC 27018 |
| Your controls apply | Copilot respects your identity model and permissions, inherits sensitivity labels, applies retention policies, supports audit and follows admin settings |
| AI risks | Protection against harmful content and prompt injection; protected material detection and the Customer Copyright Commitment |
| Training | Prompts, responses and data accessed through Microsoft Graph aren't used to train foundation models |

### Who it covers and how users see it

Microsoft documents EDP for users who sign in to Copilot Chat with a Microsoft Entra work or school account. The Microsoft Copilot overview lists Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) as covered when users sign in with Entra accounts. Copilot Chat shows a green shield at the top of the screen, next to the New Chat button, when EDP applies.

Before Copilot returns a response, the prompt and response are logged and stored in Exchange for auditing and eDiscovery. Files that users upload to Copilot Chat are stored in their OneDrive for Business as part of EDP.

## Why it matters

Briefings say a feature "gains enterprise data protection" because that moves its prompts and responses under the DPA. Where that is so, they are covered by the processor terms, retention, audit and eDiscovery that an organisation already relies on for Exchange and SharePoint. Approving a Copilot feature usually means checking which of its data flows fall inside EDP.

The edges matter more than the core. Web queries and some agent or model uses have separate terms. Ordinary Anthropic subprocessor use is covered by EDP but excluded from the EU Data Boundary and applicable in-country processing commitments. Each has its own admin control, listed below. EDP also says nothing about what a user can reach: Copilot respects existing permissions, so overshared content is still available to it. See [Restricted Content Discovery](/concepts/restricted-content-discovery/) and [sensitivity labels](/concepts/sensitivity-labels/).

## Cost and licensing

Microsoft states that EDP is available in Copilot Chat at no extra cost. The Microsoft Copilot overview marks EDP as "Yes" for Copilot Chat (Basic), Microsoft 365 Copilot (Basic), Microsoft 365 Copilot (Premium) and usage-based billing capabilities. However, the EDP page says the specific controls and policies vary with the underlying subscription plan, so which Purview capabilities back the commitment depends on what the tenant licenses. Pay-as-you-go agents are billed through [Copilot Credits](/concepts/copilot-credits/).

## Risks and limits

- **Web search queries are outside EDP.** Bing operates separately from Microsoft 365 under the Microsoft Services Agreement and the Microsoft Privacy Statement, with Microsoft as an independent data controller. The EU Data Boundary and HIPAA compliance do not apply to these queries. Queries are sent without user or tenant identifiers, but terms from a prompt or an uploaded file can still reach Bing. See [web search](/concepts/web-search/).
- **The user privacy setting does not govern web search.** Microsoft states that the optional connected experiences privacy setting available to users in Microsoft 365 apps has no effect on whether web search is available. Turning off that user privacy setting does not by itself disable web search.
- **Anthropic models sit outside the EU Data Boundary.** Claude models from Anthropic are currently excluded from the EU Data Boundary and, where they apply, in-country processing commitments. They are disabled by default for customers within the EU Data Boundary and in the UK. If you opt in so that features such as the Excel and PowerPoint agents work, those features process data outside those commitments.
- **Agents bring their own terms.** Microsoft tells customers to check each agent's privacy statement and terms of use to determine how it handles organisational data.
- **Coverage depends on the account.** Microsoft documents EDP for Entra work or school sign-ins.
- **LLM processing can cross regions.** For users outside the EU, Copilot Chat traffic can be sent to the EU and other regions for processing. See [data residency](/concepts/data-residency/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot and Copilot Chat may send web search queries to Bing, outside EDP</strong><br><small>Group</small><br><small class="controls__note">Cloud Policy service; applies to users or groups; three options when enabled. Microsoft's TCM Graph preview supports this setting only in tenant-level policies and fails when it is set in a group-level policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Anthropic models, which are outside the EU Data Boundary, are available to the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Global Administrator; off by default in the EU Data Boundary and the UK</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can use Anthropic models in Copilot</strong><br><small>Group</small><br><small class="controls__note">Enforced across Microsoft Copilot and Copilot Studio experiences</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Choose who can access Anthropic models for Copilot and generative AI experiences <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an agent, which may carry its own data terms, is blocked for the whole organisation</strong><br><small>Agent</small><br><small class="controls__note">Beta API; needs a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All. For SharePoint and Microsoft Foundry agents, blocking affects only availability in Copilot Chat.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These controls govern web queries outside the DPA, access to Anthropic models excluded from regional processing commitments, and access to agents. The **Allow web search in Copilot** policy is set in Cloud Policy service for Microsoft 365 and applies to both Microsoft Copilot and Copilot Chat. When it is enabled, admins choose one of three options, including disabling web search in Microsoft Copilot Work mode only. In GCC and DoD, web search stays off unless this policy is configured. Changing the Anthropic subprocessor setting requires the AI Administrator or Global Administrator role. User and group assignments for Anthropic apply across Microsoft Copilot and Copilot Studio. The Graph block call needs a Microsoft Agent 365 licence and the CopilotPackages.ReadWrite.All permission. It is a beta API. Retention and audit of Copilot interactions are covered on [retention](/concepts/retention/) and [auditing](/concepts/auditing/).

## What to check

- Confirm that users reach Copilot Chat with Entra work or school accounts and see the green shield.
- Review the Allow web search in Copilot policy in Cloud Policy service, and decide which groups may send queries to Bing.
- Check the AI providers operating as Microsoft subprocessors page, and record whether Anthropic is enabled and for whom.
- Review the agents listed under Agents > All agents, read the terms of any third-party agent, and block those whose terms you have not accepted.

## Open questions

- Which EDP controls apply under each subscription plan? The EDP page says they vary but does not list them.
- Is there a Microsoft Graph or PowerShell way to set the Allow web search in Copilot policy for groups, or the Anthropic subprocessor setting? Microsoft documents tenant-level web-search configuration through the TCM Microsoft Graph beta preview using microsoft.copilot.allowwebsearch. It does not support this setting when configured in a group-level policy. No Graph or PowerShell operation for the Anthropic subprocessor setting is documented at the time of writing (November 2026).
- How does an administrator see in audit records which Copilot interactions used Anthropic models or sent web queries?

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risks and limits: Anthropic; controls[1].governs; Governance controls / applicability: Anthropic models, including those used by Excel and PowerPoint agents, are categorically outside the EU Data Boundary. | Found: As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary. Other Claude models aren't yet covered by the EU Data Boundary processing commitment. | Fix: Replace the blanket EU exclusion wherever repeated with: 'Eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the EU Data Boundary. Other Claude models aren't yet covered. To keep all processing within the EU Data Boundary, select Models hosted within the EU and disable flex routing.' Change the risk heading to 'Anthropic processing depends on the model and tenant settings' and controls[1].governs to 'Whether Anthropic models are available to the tenant'. Do not say that enabling the Excel and PowerPoint agents necessarily takes processing outside the EU Data Boundary. Retain the separate in-country exclusion. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] Risks and limits: Anthropic; controls[1].note / default: Anthropic models are off by default for customers within the EU Data Boundary. | Found: If you hadn't previously made any selection, the option is now set to All users. If you had selected any other option, including No users, your selection hasn't changed. | Fix: Replace the unqualified EU default in the risk bullet and controls[1].note with: 'On December 9, 2026, eligible tenants with no previous selection or All users for Microsoft 365 apps only selected changed to All users. Other selections, including No users, were unchanged. Check the tenant's Anthropic configuration.' Cite https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
- [contradicted, blocker] Risks and limits: Anthropic; controls[1].note / default: Anthropic models are off by default for customers in the UK. | Found: If the All users for Microsoft 365 apps only option was previously selected, the selection is now set to the All users option. If you hadn't previously made any selection, the option is now set to All users. | Fix: Remove the blanket UK off-by-default statement. Use the same replacement for the combined EU/UK default sentence: 'On December 9, 2026, eligible tenants with no previous selection or All users for Microsoft 365 apps only selected changed to All users. Other selections, including No users, were unchanged. Check the tenant's Anthropic configuration.' Cite https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
- [contradicted, blocker] controls[2].ui; Governance controls: Anthropic user-and-group path / admin-path: The Anthropic assignment path goes from AI providers operating as Microsoft subprocessors directly to Choose who can access Anthropic models for Copilot and generative AI experiences. | Found: under Available subprocessors for your organization, select Anthropic. Under Choose which users can access Anthropic models, select All users, or specify users and groups, and then select Save. | Fix: Replace controls[2].ui.path and its rendered equivalent with 'Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models'. The current page requires selecting Anthropic before the assignment setting and uses the new label. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] Open questions: identifying Anthropic interactions in audit / absence: Microsoft has not said how administrators identify Anthropic model use in Copilot audit records. | Found: Audit logs for Microsoft Copilot and Microsoft Copilot Chat include the model provider and model name when a request is processed. | Fix: Remove the Anthropic part of the final open question, or replace it with: 'Copilot audit records include model-provider information; Microsoft gives ModelProvider: Anthropic as an example. Provider and model details may not be available for every Auto request, and Cowork currently does not show provider details.' Cite https://learn.microsoft.com/purview/audit-copilot. | Source: https://learn.microsoft.com/purview/audit-copilot
- [contradicted, blocker] Open questions: identifying web use in audit / absence: Microsoft has not said how administrators identify web-search use in Copilot audit records. | Found: To identify if Copilot referenced the public web in a user interaction, review the AISystemPlugin.Id property in the CopilotInteraction audit record. AISystemPlugin.Id contains the value BingWebSearch when user Copilot requests use the public web via Microsoft Bing for additional data. | Fix: Remove the web-search part of the final open question, or replace it with: 'To identify public-web use, check for AISystemPlugin.Id = BingWebSearch in the CopilotInteraction audit record.' Cite https://learn.microsoft.com/purview/audit-copilot. The already-cited web-search page also documents auditing and eDiscovery of exact generated search queries. | Source: https://learn.microsoft.com/purview/audit-copilot
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: oversharing; sources / behaviour: Copilot can surface already-overshared content to users who have access. | Found: Copilot respects existing SharePoint and OneDrive permissions. If content is already overshared, Copilot can surface it to anyone who has access. | Fix: Add the Microsoft pages relied on but missing from sources: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing for oversharing, https://learn.microsoft.com/copilot/manage/wordexcelppt-agents for the Excel and PowerPoint dependency, and https://learn.microsoft.com/copilot/implement/copilot-capacity-packs for Copilot Credit billing. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [supported, minor] controls[0].ui; Governance controls: web-search path / admin-path: The web-search route is Microsoft 365 Apps admin center > Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: In the front matter and rendered table, use 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot'. The omitted Policy configurations heading is supplied by the already-cited Cloud Policy overview; its remaining wizard steps and the final label on the cited web-search page were checked. The pre-check's missing words do not invalidate the route or its docs link. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
