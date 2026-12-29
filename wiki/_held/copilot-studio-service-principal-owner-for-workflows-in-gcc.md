---
title: "Copilot Studio: service principal as owner of workflows in GCC"
slug: "copilot-studio-service-principal-owner-for-workflows-in-gcc"
roadmapId: 583878
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Microsoft plans to let Copilot Studio workflows in GCC be owned by a service principal (a Microsoft Entra app registration) instead of a named user. Learn does not describe it yet; no admin action is stated. Target: January CY2027."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Workflows consume Copilot Studio capacity for each action they execute, and Learn says licensing for Copilot Studio US government plans is the same as for public cloud. A licence, rate or charge specific to service principal ownership is not yet published."
audiences: ["power-platform-admin","security","maker","service-owner"]
tags: ["copilot-studio","workflows","copilot-harness","entra-id","service-principals","copilot-credits","automation","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 583878"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583878"
    kind: "roadmap"
  - title: "Workflows overview (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview"
    kind: "learn"
  - title: "Manage connections for a workflow (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow"
    kind: "learn"
  - title: "Copilot Studio for US government customers"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc"
    kind: "learn"
  - title: "Support for service principal owned flows"
    url: "https://learn.microsoft.com/power-automate/service-principal-support"
    kind: "learn"
  - title: "Manage application users in the Power Platform admin center"
    url: "https://learn.microsoft.com/power-platform/admin/manage-application-users"
    kind: "learn"
  - title: "Create a Dataverse application user (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser"
    kind: "learn"
videos: []
related: ["microsoft-copilot-studio-service-principal-owner-for-workflows","agent-identity","copilot-credits","microsoft-copilot-studio-share-workflows-with-co-owners-for-collaborative-editing"]
controls:
  - governs: "Whether a service principal can be set as a workflow owner"
    scope: "tenant"
    ui: null
    api: null
    note: "No tenant or environment switch for this is documented at the time of writing (December 2026)."
  - governs: "Which Entra app registrations exist as application users in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Users + permissions > Application users > + New app user > Create a new app user > + Add an app"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-application-users"
    api:
      kind: "power-platform-api"
      call: "POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser"
    note: "Existing control; Learn does not state that workflows use it. API is preview; the request body sets servicePrincipalAppId and the user is added as System Administrator."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:15:13"
changes:
  - date: "2026-12-29"
    note: "New briefing: roadmap plan for service principal ownership of Copilot Studio workflows in GCC; Learn does not describe it yet."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "7eaf33b7ad79094fccc0edbaafa6cd77"
---

## What's changing

The roadmap item states that, in GCC, Copilot Studio workflows can be owned by a service principal (a Microsoft Entra app registration) instead of a named user account. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Workflows are the automation experience built in Copilot Studio and powered by the Microsoft Copilot harness. A workflow has a trigger and at least one action, and for each connection it uses the maker chooses whether it runs with each user's own account (**End user account**) or a shared connection (**Shared account**). The roadmap's one sentence does not say how a service principal is chosen as owner, how ownership interacts with those connection choices, or what happens to workflows a user already owns.

The roadmap status is In development, with a target of January CY2027, release phase General Availability, cloud GCC and platform Web. The description says workflows "can now be" owned this way while the status is still In development, so treat the date as a target. A matching item for the worldwide cloud is covered in [Copilot Studio: service principal as owner of workflows](/features/microsoft-copilot-studio-service-principal-owner-for-workflows/).

## Why it matters

Ownership decides which identity a workflow is tied to. The roadmap describes a move from a named user account to an app registration, which would separate a workflow from one person's account. Microsoft has not stated what happens on arrival or whether existing workflows change, and no source says existing behaviour changes.

Power Automate already documents service principal application users owning and running cloud flows, with its own licensing rules. That is a separate product page and Learn does not state that Copilot Studio workflows follow it, so use it to frame questions, not as a description of this feature.

## Risk assessment

**Data exposure**
- A workflow reaches data through its actions, which include connectors to Microsoft 365 services, third-party services and custom connectors. Which identity those connections use when a service principal owns the workflow is something to confirm before moving a workflow that reads sensitive sites or mailboxes.

**Security & identity**
- An app registration would own the workflow in place of a person. Confirm who administers that registration's credentials and who is accountable for what the workflow does.
- In Power Platform, an application user is an unlicensed user that represents an Entra app registration in an environment and is given the security roles chosen for it. Whether workflows need an application user is not stated.

**Autonomy & actions**
- An enabled workflow's trigger starts a new run whenever it fires: on schedule, on a connector event, or when an agent calls it. A workflow without a named human owner needs its own entry in your inventory, because no person's account change will prompt a review.

**Change & support**
- When the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available; running workflows complete normally.

## Cost and licensing

Learn's workflows overview says workflows consume Copilot Studio capacity for each action they execute, and its connections page notes that using, building, testing and evaluating agents might consume Copilot Credits. The [Copilot Studio for US government customers](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc) page says licensing for Copilot Studio US government plans is the same as for public cloud.

Administrators review the **Agent flow actions** used by each workflow in the Power Platform admin center > **Licensing** > **Copilot Studio**. When the environment has no Copilot Credits available, new workflow runs are blocked until credits are available, and Learn suggests monitoring capacity and considering pay-as-you-go billing to avoid interruption. See [Copilot Credits](/concepts/copilot-credits/) for the shared meter.

A licence requirement, rate or charge specific to service principal ownership of workflows is not yet published. For comparison only, Power Automate documents that a service principal application user cannot be assigned a licence and that its premium automated flows need a Process or per-flow licence or a licensed co-owner; Learn does not say this applies to Copilot Studio workflows.

## Scope

The roadmap record lists GCC as the cloud, Web as the platform and General Availability as the release phase. In GCC, Copilot Studio is reached at gcc.powerva.microsoft.us and the Power Platform admin center at gcc.admin.powerplatform.microsoft.us, and GCC uses the public Microsoft Entra ID.

Who can assign a service principal as owner, which roles that needs, and any prerequisite such as an application user in the environment are not stated. Workflows are not listed in the GCC feature-limitations table on the US government page. Rollout mechanics are not stated: the roadmap gives a target month and no preview date.

## Governance guidance

### Before rollout
- List the Entra app registrations that already exist as application users in each GCC environment (Power Platform admin center > Manage > Environments > environment > Settings > Users + permissions > Application users).
- Agree who will administer any app registration proposed as a workflow owner, including its credentials, and which security roles it would hold.
- Identify workflows owned by people likely to leave or change role, so they are first candidates once Microsoft documents the option.

### At rollout
- Watch Message center and the Workflows overview on Microsoft Learn for the first description of how a service principal is set as owner; the target is January CY2027.
- Try one low-risk workflow in a non-production GCC environment and confirm, under **Manage connections**, which account each connection reference uses before moving a workflow that touches sensitive data.

### After rollout
- Review application users and their security roles on the Application users page, and deactivate those no workflow needs.
- Record an accountable person for each service-principal-owned workflow in your ownership register, since the owner is no longer a named user.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a service principal can be set as a workflow owner</strong><br><small>Tenant</small><br><small class="controls__note">No tenant or environment switch for this is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Entra app registrations exist as application users in an environment</strong><br><small>Environment</small><br><small class="controls__note">Existing control; Learn does not state that workflows use it. API is preview; the request body sets servicePrincipalAppId and the user is added as System Administrator.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Application users › + New app user › Create a new app user › + Add an app <a href="https://learn.microsoft.com/power-platform/admin/manage-application-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No separate switch for service principal ownership of workflows is documented at the time of writing (December 2026), which is why the first row has no path or call. The second row is the existing Power Platform control for representing an app registration in an environment; Learn does not state that workflows use it, so it is not yet shown to govern this feature.

The application user create endpoint is documented in preview. Its page says callers must be Power Platform administrators or a Power Platform Service Principal application, and that it always adds the application user as a System Administrator, so review roles after creating one. In GCC, use the GCC admin centre URL listed under Scope.

## Open questions

- Which identity does a workflow run under when a service principal owns it, and how does that interact with the End user account and Shared account connection choices? Watch the Workflows overview on Microsoft Learn.
- Does a service principal need to exist as an application user in the environment, and with which security role? Watch Message center.
- Is there an admin setting or API that limits who can make a service principal the owner of a workflow? Watch the Power Platform admin documentation.
- Is there a licence rule or rate specific to service-principal-owned workflows, as Power Automate has for flows? Watch the Copilot Studio licensing pages.
- Is the option off until someone chooses it, and are existing user-owned workflows affected? Watch Message center for a notice.

<!-- rationale
risk: Medium. Ownership would move from a named person to an Entra app registration, changing whose identity a workflow is tied to; Microsoft has not documented the controls or the default, so this is rated on today's behaviour continuing.
cost: Variable. Workflows consume Copilot Studio capacity (Copilot Credits) for each action they run; a rate or licence specific to service principal ownership is not yet published.
impact: Low. Makers and administrators who own and maintain workflows in GCC are the ones who notice; no source says end users see a change.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Power Automate comparison / licensing: Premium automated flows owned by a service principal need a Process or per-flow licence or a licensed co-owner. | Found: However, if a flow doesn't use premium connectors, or is used exclusively within the context of a Dynamics 365 application, it's exempted from the need for a Power Automate process or Power Automate per-flow license. | Fix: Remove the sentence beginning 'For comparison only, Power Automate documents'. It omits the Dynamics 365 exemption, the Process-licensed flow-group option for solution-aware flows, and the requirement that a designated co-owner's licence cover every premium feature. Retain the preceding sentence about unpublished ownership-specific licensing. | Source: https://learn.microsoft.com/power-automate/service-principal-support
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance; Governance controls table / consistency: The governance checklist names connection-account review, application-user role review and deactivation controls without corresponding table rows. | Found: Checklist: 'confirm, under Manage connections'; 'Review application users and their security roles ... and deactivate'. Table: ownership-switch absence and application-user creation only. | Fix: Remove the At rollout instruction to confirm connection accounts under Manage connections, and remove 'and their security roles' and 'and deactivate those no workflow needs' from the After rollout application-user review instruction. Those controls have no corresponding table rows.
-->
