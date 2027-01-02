---
title: "Microsoft Purview Insider Risk Management: monitor agents (GCC, GCC High and DoD)"
slug: "microsoft-purview-insider-risk-management-insider-risk-management-for-agents"
roadmapId: 545063
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management extends to AI agents, with agent-specific indicators and a risk score. This is the GCC, GCC High and DoD roadmap item. Security and compliance teams should decide who investigates agent alerts."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Learn says Insider Risk Management needs a supported subscription and uses pay-as-you-go billing, per-user licensing or both. The Purview service description says capabilities for agents on Microsoft Foundry and Entra-connected AI apps will be supported by Microsoft 365 E7 and Agent365 SKUs. A rate or meter specific to Risky Agents monitoring is not yet published."
audiences: ["security","compliance","m365-admin"]
tags: ["purview","insider-risk-management","agents","agent-governance","copilot-studio","microsoft-foundry","auditing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 545063"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=545063"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 516032"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516032"
    kind: "roadmap"
  - title: "Monitoring agents in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-monitoring-agents"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Learn about Insider Risk Management policy templates"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policy-templates"
    kind: "learn"
  - title: "Create and manage Insider Risk Management policies"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policies"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Turn auditing on or off"
    url: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    kind: "learn"
  - title: "Manage agent registry in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Agent 365"
    url: "https://learn.microsoft.com/purview/ai-agent-365"
    kind: "learn"
  - title: "Microsoft Agent 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
videos: []
related: ["auditing","microsoft-purview-insider-risk-management-ds-triage-agent-for-irm-available-in-defender","microsoft-purview-insider-risk-management-policy-recommendation-panel-in-irm","microsoft-purview-introducing-irm-alert-classification"]
controls:
  - governs: "Agent policies, including the default Risky Agents policy and any custom agent policy"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Agent policy"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-policies"
    api: null
    note: "Policy dashboard separates User policy and Agent policy; Agent policy covers Copilot Studio and Microsoft Foundry agents. This route ends at the agent-policy dashboard; select a policy to see its details."
  - governs: "Whether the unified audit log records activity that Insider Risk Management policies read"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Start recording user and admin activity"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    api:
      kind: "powershell"
      call: "Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    note: "Prerequisite, not agent-specific. Needs the Audit Logs role in Exchange Online; run in Exchange Online PowerShell."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-16"
roadmapModified: "2026-11-04T00:02:09"
changes:
  - date: "2026-11-20"
    note: "New briefing for the GCC, GCC High and DoD roadmap item on Insider Risk Management for agents."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after the independent check: the Risky Agents policy is on by default per Learn, action is now act-now, and the alert-visibility sentence names unscoped users with alert-investigation permissions."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected licensing: added the Purview service description's future Microsoft 365 E7 and Agent365 support for agent workloads, called the Usage center a preview, and removed two checklist items that had no control row."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 74 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected after the independent check: the alert-access sentence now names the Insider Risk Management role groups that can investigate alerts, and the auditing note states the documented dependency on the audit log."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected after the independent check: the agent-score gap now names only the unpublished scoring formula, as Learn shows IRM-derived agent risk levels on the AI observability page; added the Agent 365 service description's GCC and premium-capability entries."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 84
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "143c8ca6678e55169eeeb2415d4f0512"
---

## What's changing

Microsoft Purview Insider Risk Management is being extended from users to AI agents. The roadmap item describes agent-specific indicators and an insider risk score built on agentic activity, and says agents can access and manipulate enterprise data and act in ways that resemble human insiders. Microsoft lists the feature under two roadmap items; this page covers 545063, which lists GCC, GCC High and DoD. The other item, 516032, lists Worldwide (Standard Multi-Tenant).

Microsoft Learn documents the capability in "Monitoring agents in Insider Risk Management". It describes a Risky Agents policy that detects risky prompts, agents generating sensitive responses, agents accessing sensitive data and accessing risky websites. The policy templates page adds agents sharing SharePoint files with people outside the organisation and activity above the agent's baseline for the day. Supported agents are Copilot Studio agents, Microsoft Foundry agents and agents built using the P4AI SDK. Alerts go through the standard Insider Risk Management alert workflow, and agent risk calculated in Insider Risk Management is shared with Data Security Posture Management for AI and the Microsoft 365 admin center.

The record gives status Launched, release phase General Availability, platform Web and target date October CY2026. Learn still labels the Risky Agents policy "preview" at the time of writing (November 2026). The roadmap and Learn therefore differ on maturity, and this page does not pick a side. The monitoring page names no cloud and does not explain an IRM-specific agent scoring formula.

## Why it matters

Agents that read SharePoint content, answer prompts and browse the web now produce signals that your insider risk analysts can be asked to triage. Learn says the Risky Agents policy is available by default to all organisations with supported licences and is automatically present and ready to generate alerts. Learn says the Risky Agents preview policy is automatically present and ready to generate alerts when Insider Risk Management is set up in an organisation with supported licences; it gives no separate cloud-specific rollout details.

The practical decision is who will see and act on agent alerts, and whether the default policy fits your agents. Alert visibility has gaps: Learn says administrative units are not supported for agent alerts, so a scoped analyst cannot see them. Plan the analyst roles before agent alerts start to arrive.

## Risk assessment

**Data exposure**
- The Risky Agents policy looks at agent prompts and responses and at agents accessing sensitive or priority SharePoint files. Analysts with Insider Risk Management alert access can review that activity, so keep that access to named role groups.
- For guest users interacting with agents, Learn says the full prompt and response content is not available for investigation; only indicators of sensitive information detected are shown.

**Security & identity**
- Agent risk calculated in Insider Risk Management is shared with Data Security Posture Management for AI and the Microsoft 365 admin center, so more teams see the result than the Insider Risk Management role groups alone.
- In Insider Risk Management, the Insider Risk Management, Insider Risk Management Analysts and Insider Risk Management Investigators role groups can access and investigate alerts; Global Administrator alone does not grant that access.

**Autonomy & actions**
- The policy detects and alerts, and Learn's agent monitoring page describes investigation of alerts rather than any block or remediation of the agent. Plan the containment step with the owner of the Copilot Studio or Microsoft Foundry agent.

**Change & support**
- Admin units are not supported for agent alerts, so scoped analysts cannot see them; unscoped users with alert-investigation permissions can.
- New alert volume lands on analysts. Learn offers a custom policy if the default does not meet your requirements, which is where tuning happens.

## Cost and licensing

Learn's Insider Risk Management setup page says administrators need to verify their organisation has a supported subscription and assign the appropriate licences to users; it points to a subscription requirements page and suggests Microsoft 365 Enterprise E5 for organisations that want to try the solution. The agent monitoring page points to that same section for licensing and says the policy is available by default to organisations with supported licences.

The setup page also says some Insider Risk Management indicators are only available with pay-as-you-go billing, and that the feature uses pay-as-you-go billing or per-user licensing for Microsoft Purview capabilities or both, with the preview Usage center in the Microsoft Purview portal showing usage. The Purview service description says security and compliance capabilities for agents on Microsoft Foundry and Entra-connected AI apps will be supported by Microsoft 365 E7 and Agent365 SKUs; it describes that support in future tense. The [Microsoft Agent 365 service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365) now lists extending Insider Risk Management to agents as a premium capability and says Agent 365 is available as a stand-alone subscription or included with Microsoft 365 E7. A rate or meter specific to Risky Agents monitoring is not yet published, so budget analyst time and confirm in the Usage center whether any meter accrues. Roadmap record: no licence information.

## Scope

- **Clouds:** the roadmap item lists GCC, GCC High and DoD. Learn's Risky Agents page names no cloud, so cloud availability beyond the record is not stated there. The [Microsoft Agent 365 service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365) separately lists GCC availability as No for extending Insider Risk Management to agents; this differs from roadmap item 545063.
- **Platform and phase:** Web; General Availability; status Launched; target date October CY2026.
- **Agents:** Copilot Studio agents, Microsoft Foundry agents and agents built using the P4AI SDK.
- **Prerequisites:** complete the steps in Get started with Insider Risk Management, including a supported subscription. Insider Risk Management uses the Microsoft 365 audit log, which Learn says is on by default for Microsoft 365 organisations. The auditing reference notes exceptions for Microsoft 365 Business Basic, Business Standard and Business Premium and unmanaged tenants using free enterprise trials.
- **Roles:** to access and configure recommended actions, users must be in the Insider Risk Management or Insider Risk Management Admins role groups.

## Governance guidance

### Before rollout
- Confirm which licence your organisation holds for Insider Risk Management, using the subscription requirements page that Learn links, and which of its indicators need pay-as-you-go billing.
- Check that auditing is on, because Insider Risk Management policies read the audit log (see the audit row in the controls table).

### At rollout
- Open Insider Risk Management > Policies and switch to Agent policy to see whether the Risky Agents policy is present in your tenant.
- Review the policy's detections against your Copilot Studio and Microsoft Foundry agents, and create a custom policy if the default does not fit.

### After rollout
- Triage agent alerts through the standard alert workflow and record which agent owners you contact.
- Watch the Learn page for the Risky Agents policy for the preview label to change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Agent policies, including the default Risky Agents policy and any custom agent policy</strong><br><small>Tenant</small><br><small class="controls__note">Policy dashboard separates User policy and Agent policy; Agent policy covers Copilot Studio and Microsoft Foundry agents. This route ends at the agent-policy dashboard; select a policy to see its details.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Agent policy <a href="https://learn.microsoft.com/purview/insider-risk-management-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the unified audit log records activity that Insider Risk Management policies read</strong><br><small>Tenant</small><br><small class="controls__note">Prerequisite, not agent-specific. Needs the Audit Logs role in Exchange Online; run in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Start recording user and admin activity <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true</code> <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Risky Agents policy and custom agent policies sit on the same Policies dashboard as user policies, in a separate Agent policy view. Learn documents no setting or API for turning the default policy off or scoping it at the time of writing (November 2026), and documents no API for managing Insider Risk Management policies.

The Insider Risk Management role groups decide who can configure policies and who can investigate alerts; they are managed on the Role groups page in the Microsoft Purview portal. Auditing is a prerequisite: Insider Risk Management policies and analytics scans use the Microsoft 365 audit log to detect risk activities. Turning auditing on or off needs the Audit Logs role in Exchange Online.

## Open questions

- When does Learn drop the preview label for the Risky Agents policy? Watch the Monitoring agents in Insider Risk Management page.
- How is an agent-specific Insider Risk Management score calculated? Learn documents IRM-derived risk levels on the DSPM AI observability page and in an agent's activities, but does not publish an IRM-specific scoring formula.
- Does monitoring agents add a pay-as-you-go meter beyond the Insider Risk Management subscription? Watch the Purview billing and licensing pages.
- Can the default Risky Agents policy be turned off or scoped to specific agents, and is there an API for it?

<!-- rationale
risk: Medium. Agent prompts, responses and file access become inputs to Insider Risk Management alerts, and Learn says the Risky Agents policy is present by default; role groups decide who can investigate them.
cost: Low. Budget admin and analyst time; the service description also names future Microsoft 365 E7 and Agent365 support for Foundry and Entra-connected agent workloads; no meter specific to agent monitoring is documented, though some Insider Risk Management indicators need pay-as-you-go billing.
impact: Low. Insider risk analysts, compliance administrators and the owners of monitored agents notice it; ordinary users and agent users see no change that the sources describe.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: At rollout; Governance controls / admin-path: The Microsoft Purview route Insider Risk Management > Policies > Agent policy reaches the agent-policy dashboard. | Found: Go to the Insider Risk Management solution. Select Policies in the left navigation. Your policies are separated into two categories: User policy and Agent policy. | Fix: For viewing a policy's details, extend controls[0].ui.path and the rendered route to 'Insider Risk Management > Policies > Agent policy > policy'. Keep the note that selecting a policy opens its details; the cited policies page documents this selection. | Source: https://learn.microsoft.com/purview/insider-risk-management-policies
- [supported, minor] Open questions / behaviour: The Agent 365 Purview guidance documents IRM-derived agent risk levels on the DSPM AI observability page. | Found: Review the overview of all agents in your organization with activities in the last 30 days, prioritized with the highest risk level determined by Insider Risk Management. | Fix: Add to the risk-score open question: 'The agent registry documentation separately says AI observability agent risk levels come from Dynamic Agent Risk (preview).' Its URL is https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview#agent-risks; the existing ai-agent-365 page attributes these levels to Insider Risk Management. | Source: https://learn.microsoft.com/purview/ai-agent-365
-->
