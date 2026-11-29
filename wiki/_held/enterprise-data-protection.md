---
kind: "concept"
title: "Enterprise data protection: which Copilot prompts and responses do Microsoft's enterprise terms cover?"
slug: "enterprise-data-protection"
summary: "Enterprise data protection (EDP) is Microsoft's name for the commitments and controls covering Copilot and Copilot Chat prompts and responses for work accounts. Administrators use it to judge what stays inside those terms and what falls outside, such as web queries, Anthropic models and agents."
created: "2026-11-29"
updated: "2026-11-29"
version: 1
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
  - title: "Anthropic models in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
related: ["web-search","data-residency","sensitivity-labels","retention","auditing","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","m365-copilot-excel-agent","microsoft-edge-rewrite-by-copilot-in-edge-is-being-upgraded-to-include-enterprise-data-pro"]
controls:
  - governs: "Whether Copilot and Copilot Chat may send web search queries to Bing, outside EDP"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api: null
    note: "Cloud Policy service for Microsoft 365; applies to users or groups; three options when enabled"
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
    note: "Beta API; requires a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All"
confidence: "high"
dependents: 7
changes:
  - date: "2026-11-29"
    note: "New concept page: what enterprise data protection covers for Copilot prompts and responses, what falls outside it, and the controls for those flows."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 76 statements contradicted, 4 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 68
  unconfirmed: 4
  contradicted: 4
  attempts: 1
  hash: "db533c18d9f87662b707541fb592cd6a"
---

## What it is

Enterprise data protection (EDP) is not a setting. It is Microsoft's label for the controls and commitments, under the Microsoft Products and Services Data Protection Addendum (DPA) and the Product Terms, that apply to customer data for users of Microsoft Copilot and Copilot Chat, with Microsoft acting as a data processor. In practice, prompts and responses are covered by the same contractual terms as email in Exchange and files in SharePoint.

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

The edges matter more than the core. Microsoft documents three flows with different terms: web search queries sent to Bing, Claude models from Anthropic, and agents with their own terms. Each has its own admin control, listed below. EDP also says nothing about what a user can reach: Copilot respects existing permissions, so overshared content is still available to it. See [Restricted Content Discovery](/concepts/restricted-content-discovery/) and [sensitivity labels](/concepts/sensitivity-labels/).

## Cost and licensing

Microsoft states that EDP is available in Copilot Chat at no extra cost. The Microsoft Copilot overview marks EDP as "Yes" for Copilot Chat (Basic), Microsoft 365 Copilot (Basic), Microsoft 365 Copilot (Premium) and usage-based billing capabilities. EDP has no meter of its own. However, the EDP page says the specific controls and policies vary with the underlying subscription plan, so which Purview capabilities back the commitment depends on what the tenant licenses. Pay-as-you-go agents are billed through [Copilot Credits](/concepts/copilot-credits/).

## Risks and limits

- **Web search queries are outside EDP.** Bing operates separately from Microsoft 365 under the Microsoft Services Agreement and the Microsoft Privacy Statement, with Microsoft as an independent data controller. The EU Data Boundary and HIPAA compliance do not apply to these queries. Queries are sent without user or tenant identifiers, but terms from a prompt or an uploaded file can still reach Bing. See [web search](/concepts/web-search/).
- **The Office privacy setting does not govern web search.** Microsoft states that the optional connected experiences setting in Microsoft 365 apps has no effect on whether web search is available. Turning it off leaves Bing queries running.
- **Anthropic models sit outside the EU Data Boundary.** Claude models from Anthropic are currently excluded from the EU Data Boundary and, where they apply, in-country processing commitments. They are disabled by default for customers within the EU Data Boundary and in the UK. If you opt in so that features such as the Excel and PowerPoint agents work, those features process data outside those commitments.
- **Agents bring their own terms.** Microsoft tells customers to check each agent's privacy statement and terms of use. An agent from another publisher is not covered by EDP simply because it runs inside Copilot.
- **Coverage depends on the account.** Microsoft documents EDP for Entra work or school sign-ins. If the green shield is missing, the session is not under EDP.
- **LLM processing can cross regions.** For users outside the EU, Copilot Chat traffic can be sent to the EU and other regions for processing. See [data residency](/concepts/data-residency/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot and Copilot Chat may send web search queries to Bing, outside EDP</strong><br><small>Group</small><br><small class="controls__note">Cloud Policy service for Microsoft 365; applies to users or groups; three options when enabled</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Anthropic models, which are outside the EU Data Boundary, are available to the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Global Administrator; off by default in the EU Data Boundary and the UK</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can use Anthropic models in Copilot</strong><br><small>Group</small><br><small class="controls__note">Enforced across Microsoft Copilot and Copilot Studio experiences</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Choose who can access Anthropic models for Copilot and generative AI experiences <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an agent, which may carry its own data terms, is blocked for the whole organisation</strong><br><small>Agent</small><br><small class="controls__note">Beta API; requires a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

EDP itself has no on/off setting. The controls above govern the flows that leave its terms, plus the agents users can reach. The **Allow web search in Copilot** policy is set in Cloud Policy service for Microsoft 365 and applies to both Microsoft Copilot and Copilot Chat. When it is enabled, admins choose one of three options, including disabling web search in Microsoft Copilot Work mode only. In GCC and DoD, web search stays off unless this policy is configured. Changing the Anthropic subprocessor setting requires the AI Administrator or Global Administrator role. User and group assignments for Anthropic apply across Microsoft Copilot and Copilot Studio. The Graph block call needs a Microsoft Agent 365 licence and the CopilotPackages.ReadWrite.All permission. It is a beta API. Retention and audit of Copilot interactions are covered on [retention](/concepts/retention/) and [auditing](/concepts/auditing/).

## What to check

- Confirm that users reach Copilot Chat with Entra work or school accounts and see the green shield.
- Review the Allow web search in Copilot policy in Cloud Policy service, and decide which groups may send queries to Bing.
- Check the AI providers operating as Microsoft subprocessors page, and record whether Anthropic is enabled and for whom.
- Review the agents listed under Agents > All agents, read the terms of any third-party agent, and block those whose terms you have not accepted.
- Confirm that retention policies and audit cover Copilot interactions under your subscription plan.

## Open questions

- Which EDP controls apply under each subscription plan? The EDP page says they vary but does not list them.
- Is there a Microsoft Graph or PowerShell way to set the Allow web search in Copilot policy or the Anthropic subprocessor setting? None is documented at the time of writing (November 2026).
- How does an administrator see in audit records which Copilot interactions used Anthropic models or sent web queries?

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; Why it matters; Governance controls / applicability: Anthropic models are a flow outside EDP's terms, governed by the subprocessor control. | Found: Unless models are labeled "Anthropic models with Data Retention," the Microsoft Product Terms and Microsoft Data Protection Addendum (DPA) apply ... Such use is also covered under our Enterprise Data Protection. | Fix: Replace the summary's examples with 'web queries and agents with their own terms; Anthropic subprocessor models remain under EDP but are outside regional processing commitments'. In Why it matters, replace the three-flows sentence with 'Web queries and some agent or model uses have separate terms. Ordinary Anthropic subprocessor use is covered by EDP but excluded from the EU Data Boundary and applicable in-country processing commitments.' Replace the Governance controls sentence with 'These controls govern web queries outside the DPA, access to Anthropic models excluded from regional processing commitments, and access to agents.' | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [unsupported, blocker] Cost and licensing / cost: EDP has no meter of its own. | Found: Searched: enterprise data protection Copilot disable turn off separate meter price; Copilot enterprise data protection no meter. Opened EDP, privacy-and-protections and copilot-overview. No-extra-cost Copilot Chat coverage is stated; a general no-meter assertion is not. | Fix: Remove 'EDP has no meter of its own.' Keep the sourced statement that EDP is available in Copilot Chat at no extra cost.
- [unsupported, major] Risks and limits: The Office privacy setting / behaviour: Turning off the optional connected experiences setting leaves Bing queries running. | Found: Searched: Allow web search in Copilot Graph PowerShell Cloud Policy. Opened manage-public-web-access: user privacy changes mean web search 'can still be available'; this does not establish that queries necessarily run. | Fix: Replace 'Turning it off leaves Bing queries running' with 'Turning off that user privacy setting does not by itself disable web search.'
- [unsupported, blocker] Risks and limits: Agents / applicability: An agent from another publisher is not covered by EDP simply because it runs inside Copilot. | Found: Searched: enterprise data protection third-party agents; enterprise data protection agent publisher. Opened EDP, copilot-agent-install and microsoft-365-copilot-privacy. They require reviewing agent terms but do not state this publisher-based coverage rule. | Fix: Remove 'An agent from another publisher is not covered by EDP simply because it runs inside Copilot.' Keep the documented instruction to check the agent's privacy statement and terms to determine how it handles organizational data.
- [unsupported, blocker] Risks and limits: Coverage depends on the account / applicability: If the green shield is missing, the session is not under EDP. | Found: Searched: Copilot Chat green shield missing enterprise data protection not shown; enterprise data protection not shield. Opened privacy-and-protections, copilot-overview and Windows Copilot documentation. They describe the indicator and Entra coverage, not loss of coverage when an indicator is missi | Fix: Remove 'If the green shield is missing, the session is not under EDP.' Retain the sourced account requirement and the description of the green shield as an EDP indicator.
- [contradicted, blocker] controls[0].ui / admin-path: The cited Cloud Policy overview documents Customization > Policy Management > Create > Configure Settings > Allow web search in Copilot. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Configure Settings page, select the policies that you want to include in the policy configuration. | Fix: Set controls[0].ui.docs and its rendered Learn link to https://learn.microsoft.com/copilot/plan/manage-public-web-access, which documents the setting itself; keep the Cloud Policy overview in sources for the way into the wizard. The printed route is supported by those two cited pages together; the omitted scope-selection and name-entry steps are permitted omissions. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, blocker] Open questions: Graph or PowerShell web-search policy / absence: No Microsoft Graph or PowerShell way to set Allow web search in Copilot is documented in November 2026. | Found: Tenant Configuration Management (TCM) drift remediation and applyOnce monitors change workload configuration ... available in preview through Microsoft Graph beta. ... TCM supports these settings only in tenant-level policies ... microsoft.copilot.allowwebsearch | Fix: Replace the second Open questions bullet with 'Microsoft documents tenant-level web-search configuration through the TCM Microsoft Graph beta preview using microsoft.copilot.allowwebsearch. It does not support this setting when configured in a group-level policy. No Graph or PowerShell operation for the Anthropic subprocessor setting was found at the time of writing (November 2026).' Cite https://learn.microsoft.com/graph/utcm-copilot-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: The Office privacy setting / applicability: The optional connected experiences privacy setting available to users in Microsoft 365 apps does not govern web-search availability. | Found: The privacy setting for optional connected experiences available to users in Microsoft 365 apps ... has no effect on the availability of web search. | Fix: Change the bullet heading to 'The user privacy setting does not govern web search.' Specify 'the optional connected experiences privacy setting available to users' in its first sentence so readers do not confuse it with the administrator's Allow the use of additional optional connected experiences in Office policy, which the same source says can restrict web search when the Copilot web-search policy is unconfigured. | Source: https://learn.microsoft.com/copilot/plan/manage-public-web-access
- [supported, minor] controls[0].api / absence: Microsoft has not documented automation that sets this group-scoped web-search control. | Found: Searched: Allow web search in Copilot Graph PowerShell Cloud Policy. Opened graph/utcm-copilot-resources and utcm-remediation-applyonce-resources: TCM supports tenant-level policies only and fails if the setting is in any group-level policy; no group-setting operation found. | Fix: Keep api null for the group-scoped row, but add to its note: 'No group-scoped automation is documented; Microsoft's TCM Graph preview supports tenant-level policies only and fails when this setting is configured in a group-level policy.' Cite https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources for the qualification.
- [supported, minor] controls[3].governs; Governance controls; What to check / applicability: Blocking an agent restricts its use across the organization. | Found: Block or unblock agents for the entire organization ... However, blocking an agent that you created by using SharePoint or Microsoft Foundry only impacts its availability in Microsoft Copilot Chat. | Fix: Add to controls[3].note: 'For SharePoint and Microsoft Foundry agents, blocking affects only availability in Copilot Chat. The API blocks a Copilot package; do not assume that a selected-agent block also blocks its whole plugin package.' The agent-actions page states both limitations. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions
- [contradicted, minor] What to check: retention and audit; Governance controls table / consistency: The checklist tells readers to confirm retention policies and audit, but neither control has a table row. | Found: Confirm that retention policies and audit cover Copilot interactions under your subscription plan. ... Table rows cover web search, tenant Anthropic access, group Anthropic access, and agent blocking. | Fix: Replace the final checklist bullet with 'Review the retention and auditing concept pages for the controls available under your subscription plan.' This removes the unmatched direct control-check instruction without adding unverified control rows.
- [supported, minor] sources / behaviour: The permission and oversharing premise, agent prerequisites, and Copilot Credits billing statement are supported by Microsoft pages missing from the source list. | Found: These agents exclusively use Anthropic's AI models. This AI model must be enabled. | Fix: Add these supporting sources: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy ; https://learn.microsoft.com/copilot/manage/wordexcelppt-agents ; https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing . If applying the web-search automation qualifications, also add https://learn.microsoft.com/graph/utcm-copilot-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources . | Source: https://learn.microsoft.com/copilot/manage/wordexcelppt-agents
-->
