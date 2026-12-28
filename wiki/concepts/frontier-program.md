---
kind: "concept"
title: "Microsoft Frontier program: who in your tenant gets pre-release features?"
slug: "frontier-program"
summary: "The Frontier program is Microsoft's opt-in release audience for Microsoft 365 features before general availability. An administrator uses it to decide whether the tenant joins, which users and groups receive Frontier features and agents, and which Frontier agents stay available."
created: "2026-11-21"
updated: "2026-12-14"
version: 4
tags: ["frontier-program","m365-admin-center","admin-controls","m365-copilot","agents","licensing"]
covers: []
sources:
  - title: "Get started with the Microsoft Frontier Program"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Manage agent requests in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-requests"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
related: ["m365-copilot-frontier-and-microsoft-agent-user-request-approval-flow-in-m365-admin-center","m365-copilot-workforce-insights-agent","m365-copilot-sales-development-agent-is-now-available","copilot-credits","spending-policies","licensing"]
controls:
  - governs: "Whether the tenant opts in to Frontier, and whether all users or specific users and groups receive it"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Release preferences > Turn on Frontier"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier"
    api: null
    note: "Roles: AI Administrator, Security Administrator or Office Apps Administrator. The existing path Copilot > Settings > View all > Copilot Frontier > Turn on Frontier remains."
  - governs: "Whether Microsoft-built agents, including Frontier agents, are allowed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agent > Settings > Agent and plugin access > Allow agents and plugins built by Microsoft"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview TCM, applyOnce mode: resource microsoft.agent.allowedagenttypes, property areMicrosoftAppsAllowed. Signed-in user needs at least AI Administrator."
  - governs: "Whether a specific Frontier agent is blocked for the whole organisation"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block > Block agent"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta; needs a Microsoft Agent 365 licence and the CopilotPackages.ReadWrite.All delegated permission. Global service only."
  - governs: "Whether users can access experimental Frontier features in Microsoft 365 web apps (Cloud Policy setting)"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview TCM, mode applyOnce: resource microsoft.copilot.frontier, property value (string \"0\" disables; \"1\" enables). Tenant-level policies in the Microsoft 365 Apps admin center only; must not also be set in a group-level policy."
confidence: "medium"
dependents: 20
changes:
  - date: "2026-11-21"
    note: "New concept page on the Frontier program: enrolment, licences, preview terms and the controls that decide which users and agents it reaches."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after the independent check: added the preview Graph automation for Microsoft-built agent access, narrowed the enrolment claims to agents published from 29 March 2026, and replaced the audit-event absence with the documented UpdateTenantSettings operation."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 87 statements confirmed"
  - date: "2026-12-14"
    note: "Re-checked against Microsoft Learn: added Targeted release retirement, the request flow for blocked Microsoft-built agents and the preview TCM Frontier resource; removed the unsupported government-cloud statement and the conflicting Agent 365 FAQ licence note."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 89 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected after the independent check: the Frontier Cloud Policy row now links to the Create configurationMonitor reference, its link to enrolment is stated as undocumented, TCM cloud availability notes the differing pages, and the checklist drops request review."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 83
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9f76c5002cc54502d1578d8b1fa74bd9"
---

## What it is

The Microsoft Frontier program is an opt-in release audience that gives an organisation preview access to Microsoft 365 capabilities before general availability (GA). It covers new Copilot agents as well as other AI and non-AI experiences, and Microsoft states that Frontier features are preview and subject to change.

Frontier is one of three audiences in Microsoft's audience-based release model:

| Audience | What it is |
| --- | --- |
| Frontier (opt-in) | Features before GA, for users who want to evaluate and prepare |
| Standard release | The default: features as soon as they are generally available |
| Deferred release | About 30 days after rollout to Standard release begins, for environments that need time to validate |

The choices combine: a user can be opted in to Frontier and also assigned to Standard or Deferred release. Frontier decides when the user receives eligible pre-GA features; for everything else, the Standard or Deferred preference decides when they arrive at GA. Frontier is not Targeted release, which gave early access within GA and retires in January 2027; users already enrolled in Frontier stay enrolled after that retirement.

Frontier is managed at the tenant level. An administrator turns it on and chooses **All users** or **Specific users and groups**. Enrolment is not the only gate: the user also needs a licence for the product the feature belongs to, and agents keep their own controls. Frontier agents published from 29 March 2026 are available only to Frontier-enrolled users, and appear in the Agent Store with **(Frontier)** in the name. Changes can take up to three hours to reach users.

## Why it matters

Frontier is the switch that decides who in the tenant meets pre-GA features and newly published Frontier agents. Choosing **All users** exposes everyone holding the right licence to experiences that Microsoft says may be modified, suspended or discontinued; enrolling a security group lets you run a pilot first. Frontier agents published before 29 March 2026 remain available to all users with a Microsoft Copilot licence whatever the enrolment, so a Frontier label alone does not tell you whether enrolment gates an agent.

The enrolment decision is also a compliance decision, because Frontier experiences lack HIPAA BAA coverage and ISO 27001, 27002 and 27018 compliance. Microsoft does not document whether Frontier is on or off in a tenant where nobody has changed the setting, so record the current state before assuming either.

## Cost and licensing

Enrolling users needs the AI Administrator, Security Administrator or Office Apps Administrator role. A Microsoft Copilot licence is not required to enrol users, but enrolled users without one are not shown Copilot-related Frontier features; likewise Teams-related Frontier features need a licence that includes Teams. Microsoft says that once the unified release preferences experience is available, admins will no longer need a licence that includes Copilot to opt in.

Microsoft names no separate fee for the program, but states that certain Frontier experiences may only be available on a paid basis and points to its Copilot Credits guide for consumption. Charges belong to each feature: see [Copilot Credits](/concepts/copilot-credits/), [Spending policies](/concepts/spending-policies/) and the feature's own briefing.

## Risks and limits

- **Preview terms apply.** Frontier experiences may be modified, suspended or discontinued, may not be covered by standard support commitments or SLAs, and may carry Frontier-specific preview terms. A business process built on one can stop working.
- **Reduced compliance coverage.** HIPAA Business Associate Agreement coverage is not included, and Frontier features do not comply with ISO 27001, ISO 27002 or ISO 27018. Enrolling regulated users without review can breach your obligations.
- **"All users" is tenant-wide.** Every licensed user then automatically receives Frontier features and agents; use **Specific users and groups** for a pilot.
- **Frontier does not override agent controls.** An agent turned off in the Agent view is unavailable regardless of enrolment, so enrolling users does not by itself give them a blocked agent.
- **Frontier never enables AI providers for you.** A Frontier feature that relies on a provider such as Anthropic is unusable until you approve that provider.
- **Unlicensed admin accounts see less.** Without a licence for the product, some Frontier settings and agents might not appear in the Microsoft 365 admin center.
- **Automation is preview.** The Tenant Configuration Management (TCM) APIs used below are beta. The remediation and applyOnce resource documentation says TCM is global-service only; the general Create configurationMonitor reference also lists US Government L4 and L5.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the tenant opts in to Frontier, and whether all users or specific users and groups receive it</strong><br><small>Tenant</small><br><small class="controls__note">Roles: AI Administrator, Security Administrator or Office Apps Administrator. The existing path Copilot &gt; Settings &gt; View all &gt; Copilot Frontier &gt; Turn on Frontier remains.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Turn on Frontier <a href="https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft-built agents, including Frontier agents, are allowed</strong><br><small>Tenant</small><br><small class="controls__note">Preview TCM, applyOnce mode: resource microsoft.agent.allowedagenttypes, property areMicrosoftAppsAllowed. Signed-in user needs at least AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agent › Settings › Agent and plugin access › Allow agents and plugins built by Microsoft <a href="https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a specific Frontier agent is blocked for the whole organisation</strong><br><small>Agent</small><br><small class="controls__note">Beta; needs a Microsoft Agent 365 licence and the CopilotPackages.ReadWrite.All delegated permission. Global service only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block › Block agent <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can access experimental Frontier features in Microsoft 365 web apps (Cloud Policy setting)</strong><br><small>Tenant</small><br><small class="controls__note">Preview TCM, mode applyOnce: resource microsoft.copilot.frontier, property value (string &quot;0&quot; disables; &quot;1&quot; enables). Tenant-level policies in the Microsoft 365 Apps admin center only; must not also be set in a group-level policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Enrolment and the agent controls are separate gates. Enrolment decides who receives Frontier features and agents; **Allow agents and plugins built by Microsoft** and the per-agent **Block** action decide whether an agent is available at all. Microsoft describes **Allow agents and plugins built by Microsoft** as the setting that allows Microsoft Frontier agents.

To give a pilot group a Frontier agent without relying on the Agent Store, add users or a Microsoft Entra ID security group on the agent's **Users** tab under **Agents** > **All agents** and select **Install**; Microsoft notes those users must also be assigned in Frontier admin control.

When a Microsoft-built agent is blocked, users can still request it; requests appear under **Agents** > **All agents** > **Requests**, and the agent must be unblocked before a request can be accepted. This workflow supports only Microsoft-built agents.

TCM applyOnce monitors need delegated permissions, and the signed-in user needs at least AI Administrator for these resources. The `microsoft.copilot.frontier` resource is an Office Cloud Policy Service setting supported only in tenant-level policies in the Microsoft 365 Apps admin center; Microsoft does not document whether this resource controls Frontier enrolment. Changes to Copilot settings are audited as **UpdateTenantSettings** (Updated a Copilot setting); no Frontier-specific operation is listed.

## What to check

- Open **Release preferences** (or **Copilot Frontier**) and record whether **Turn on Frontier** is on and set to **All users** or **Specific users and groups**.
- Confirm you hold AI Administrator, Security Administrator or Office Apps Administrator, and a licence for the products you will preview.
- Enrol a Microsoft Entra ID security group as a pilot before widening access.
- Check that **Allow agents and plugins built by Microsoft** is set as you intend.
- List which Frontier agents are blocked under **Agents** > **All agents**.
- Ask your compliance owner whether the missing HIPAA BAA and ISO coverage affects the users you plan to enrol.

## Open questions

- Is Frontier on or off in a tenant that has never changed the setting? Microsoft does not state a default.
- Is there a supported API or PowerShell cmdlet for Frontier enrolment, and is the TCM `microsoft.copilot.frontier` resource the same switch?
- Is the Frontier program available in GCC, GCC High and DoD tenants? The enrolment page does not say.

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Deferred release row / behaviour: Deferred release provides about 30 days after rollout to Standard release begins for validation. | Found: Deferred release is for audiences in more complex environments that need additional time (approximately 30 days after rollout to the Standard release audience begins) to validate changes before deployment. | Fix: Replace the row description with 'Eligible major features about 30 days after rollout to Standard release begins, for environments that need time to validate.' Add 'Eligible features are tagged both Major update and Deferred feature in Message center.' The release-options FAQ supplies that qualification. Add the supplementary Microsoft pages used for this and the source comparisons together to sources: https://learn.microsoft.com/microsoft-365/admin/manage/release-options-faq, https://learn.microsoft.com/microsoft-365/admin/manage/plan-for-change-management and https://learn.microsoft.com/microsoft-agent-365/frontier. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier
- [supported, minor] What it is: Targeted release comparison / date: Targeted release retires in January 2027. | Found: With the retirement of Targeted release in January 2027 | Fix: Replace 'retires in January 2027' with 'retires in January 2027 for commercial clouds and February 2027 for government clouds'. The cited Frontier page gives January without qualification, but https://learn.microsoft.com/microsoft-365/admin/manage/plan-for-change-management states 'January 2027 for commercial clouds and February 2027 for government clouds.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier
- [supported, minor] Cost and licensing: first paragraph, final sentence / licensing: Once unified release preferences are available, admins no longer need a Copilot-inclusive licence to opt in. | Found: Once the unified release preferences experience is available, admins will no longer be required to have a license that includes Copilot to opt in to Frontier via the existing experience or the new unified release preferences experience. | Fix: Keep the conditional statement and add: 'The Agent 365 Frontier FAQ still advises purchasing a Microsoft 365 Copilot or Microsoft E7 licence if Copilot Frontier is missing under Copilot Settings; this differs from the general enrolment guidance above.' The differing guidance is at https://learn.microsoft.com/microsoft-agent-365/frontier#frontier-program-for-microsoft-agent-365-faq. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier
- [supported, minor] controls[0].ui; Governance controls: first row; What to check / admin-path: Frontier enrolment is at Microsoft 365 admin center > Settings > Org settings > Organization profile > Release preferences > Turn on Frontier. | Found: go to Settings > Org settings. Under the Organization profile tab, select Release preferences. To opt in to Frontier preview, toggle Turn on Frontier to On. | Fix: Keep the path and add to controls[0].note: 'The unified release preferences experience is rolling out gradually from mid-November 2026 and might not yet be available in your organisation; use the existing Copilot Frontier experience if it is absent.' The cited page explicitly qualifies availability this way. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier
- [supported, minor] Open questions: government-cloud availability / absence: The enrolment page does not say whether Frontier is available in GCC, GCC High and DoD. | Found: Searched: "Frontier" "GCC" program availability. Read Get started with Frontier (no government availability statement) and Modern change management, which states 'Currently, Frontier isn't available in government cloud environments.' | Fix: The enrolment-page silence is narrowly true, but Microsoft answers the broader open question elsewhere. Replace the bullet with 'Microsoft states that Frontier is not currently available in government cloud environments.' The answer appears in https://learn.microsoft.com/microsoft-365/admin/manage/plan-for-change-management, in the paragraph identifying GCC, GCC High and DoD.
-->
