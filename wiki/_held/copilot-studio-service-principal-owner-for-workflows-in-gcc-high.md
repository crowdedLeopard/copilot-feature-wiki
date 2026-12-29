---
title: "Copilot Studio: service principal as owner of workflows in GCC High"
slug: "copilot-studio-service-principal-owner-for-workflows-in-gcc-high"
roadmapId: 583879
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Microsoft plans to let Copilot Studio workflows in GCC High be owned by a service principal (a Microsoft Entra app registration) instead of a named user. Learn does not describe it yet; no admin action is stated. Target: February CY2027."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Workflows use Copilot Studio capacity, are metered in Copilot Credits and need no separate Power Automate licence; Copilot Studio US government licensing is the same as public cloud. A licence rule specific to service principal ownership is not yet published."
audiences: ["power-platform-admin","security","maker","service-owner"]
tags: ["copilot-studio","workflows","copilot-harness","service-principals","entra-id","copilot-credits","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 583879"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583879"
    kind: "roadmap"
  - title: "Workflows overview (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview"
    kind: "learn"
  - title: "FAQ for workflows (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/faq-workflows"
    kind: "learn"
  - title: "Manage connections for a workflow (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow"
    kind: "learn"
  - title: "Edit and manage your workflow in the designer (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flow-designer"
    kind: "learn"
  - title: "Plan cost and credit consumption for workflows"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption"
    kind: "learn"
  - title: "Copilot Studio for US government customers"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc"
    kind: "learn"
  - title: "Manage application users in the Power Platform admin center"
    url: "https://learn.microsoft.com/power-platform/admin/manage-application-users"
    kind: "learn"
  - title: "Create a Dataverse application user (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser"
    kind: "learn"
  - title: "Support for service principal owned flows"
    url: "https://learn.microsoft.com/power-automate/service-principal-support"
    kind: "learn"
videos: []
related: ["microsoft-copilot-studio-service-principal-owner-for-workflows","agent-identity","connectors","copilot-credits"]
controls:
  - governs: "Whether a service principal can be set as owner of a workflow"
    scope: "environment"
    ui: null
    api: null
    note: "No tenant or environment switch is documented at the time of writing (December 2026)."
  - governs: "Which Entra app registrations exist as application users in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Users + permissions > Application users > + New app user > + Add an app"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-application-users"
    api:
      kind: "power-platform-api"
      call: "POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser"
    note: "Existing control; Learn does not state that workflows use it. API is preview; the request body sets servicePrincipalAppId and the user is added as System Administrator."
  - governs: "Which account each workflow connection reference runs with: end user or shared"
    scope: "maker"
    ui:
      surface: "Copilot Studio (maker)"
      path: "Workflows > workflow > Build > More options > Manage connections > End user account or Shared account"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow"
    api: null
    note: "Maker-side only. Microsoft says this feature is rolling out across supported regions and might not be available in every region yet."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:15:13"
changes:
  - date: "2026-12-29"
    note: "New briefing: roadmap plan for service principal ownership of Copilot Studio workflows in GCC High; Learn does not describe it yet."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-29"
    note: "Corrected the Manage connections path to include the Build tab that opens the workflow designer, and cited the designer page."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 65
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "a3ecc3f77f2cfa13e49070a128ee650d"
---

## What's changing

The roadmap item states that Copilot Studio workflows in GCC High can be owned by a service principal (a Microsoft Entra app registration) instead of a named user account. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Workflows are the automation experience in Copilot Studio that runs on the Microsoft Copilot harness. A workflow has a trigger and at least one action, built in a visual designer, and its connector steps can run with each user's own account or with a shared account that the maker chooses. The roadmap gives one sentence on the change: it does not say how a service principal is set as owner, which account its connections use, or what happens to workflows that users already own.

The roadmap status is In development, with a target of February CY2027, release phase General Availability, cloud GCC High and platform Web. The description says workflows "can now be" owned this way while the status is still In development, so treat the date as a target. A separate roadmap item covers the same capability for Worldwide tenants (see [the commercial briefing](/features/microsoft-copilot-studio-service-principal-owner-for-workflows/)).

## Why it matters

Ownership decides which identity a workflow is tied to. The roadmap describes a move from a named user to an app registration, which would separate a workflow from one person's account and its lifecycle. In GCC High that app registration lives in Microsoft Entra ID for Government, which Copilot Studio requires for customer identities there. Microsoft has not stated what happens on arrival, and no source says existing workflows change.

Power Automate already documents service principal application users owning and running cloud flows, as a way to insulate ownership from the owner's lifecycle. That is a separate product page, and Learn does not state that Copilot Studio workflows follow the same model, so use it to frame questions, not as a description of this feature.

## Risk assessment

**Data exposure**
- A workflow reaches data through connector steps, and each connection reference runs either as **End user account** or **Shared account**. Which of these a service-principal-owned workflow uses, and whose permissions a shared connection carries, is something to confirm before moving a workflow that reads sensitive sites or mailboxes.

**Security & identity**
- An app registration would own the workflow. Confirm who holds that registration's credentials in Microsoft Entra ID for Government and who answers for what the workflow does.
- In Power Platform, an application user is unlicensed and gets the security roles chosen for it; the preview `addAppUser` API always adds it as System Administrator. Whether workflows use application users is not stated.

**Autonomy & actions**
- An enabled workflow starts a new run whenever its trigger fires: on schedule, on a connector event or when an agent calls it. A workflow with a non-human owner has no person whose departure prompts a review, so it needs an accountable person recorded elsewhere.

**Change & support**
- When the environment has no Copilot Credits available, new workflow runs, test runs included, are blocked until credits are available; running workflows complete normally. A service principal owner does not change that rule as far as Learn states.

## Cost and licensing

Workflows use Copilot Studio capacity and do not need a separate Power Automate licence, as the [workflows FAQ](https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/faq-workflows) states. Microsoft's page on Copilot Studio for US government customers says licensing for Copilot Studio US government plans is the same as for public cloud.

The meter is Copilot Credits. Every workflow action consumes 0.13 credits, and AI nodes add usage-based consumption on top, per [Plan cost and credit consumption for workflows](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption). The [Workflows overview](https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview) directs administrators to Power Platform admin center > Licensing > Copilot Studio to review the Agent flow actions used by each workflow. See [Copilot Credits](/concepts/copilot-credits/).

For comparison only: Power Automate says a service principal application user is a non-interactive user that cannot be assigned a licence. A licence or rate specific to service principal ownership of Copilot Studio workflows is not yet published.

## Scope

- **Cloud:** the roadmap record lists GCC High only. Copilot Studio in GCC High is reached at high.powerva.microsoft.us, and its admin centre at high.admin.powerplatform.microsoft.us.
- **Platform and phase:** Web, General Availability, as the record gives them.
- **Identity:** Copilot Studio in GCC High requires Microsoft Entra ID for Government for customer identities, so the owning app registration would be registered there.
- **Roles and prerequisites:** who can assign a service principal as owner, and whether it must first exist as an application user in the environment, are not yet published.
- **Rollout:** a target month only, with no preview date.

## Governance guidance

### Before rollout
- List the app registrations that already exist as application users in each GCC High environment (Power Platform admin center > Manage > Environments > environment > Settings > Users + permissions > Application users).
- Decide who in your organisation administers any app registration proposed as a workflow owner, and which security roles it would get.
- Ask makers which connection references in their production workflows use **Shared account**, since that choice decides whose access a workflow carries.

### At rollout
- Watch Message center and the Workflows overview on Microsoft Learn for how a service principal is set as owner; the February CY2027 date is a target.
- Test with one low-risk workflow in a non-production GCC High environment, and confirm which identity its connections run under before moving a workflow that touches controlled data.

### After rollout
- Review application users and their security roles on the Application users page, and deactivate any that no workflow needs.
- Record an accountable person for each service-principal-owned workflow in your ownership register.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a service principal can be set as owner of a workflow</strong><br><small>Environment</small><br><small class="controls__note">No tenant or environment switch is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Entra app registrations exist as application users in an environment</strong><br><small>Environment</small><br><small class="controls__note">Existing control; Learn does not state that workflows use it. API is preview; the request body sets servicePrincipalAppId and the user is added as System Administrator.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Application users › + New app user › + Add an app <a href="https://learn.microsoft.com/power-platform/admin/manage-application-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>POST https://api.bap.microsoft.com/providers/Microsoft.BusinessAppPlatform/scopes/admin/environments/{environmentIdGuid}/addAppUser?api-version=2020-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/create-dataverseapplicationuser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which account each workflow connection reference runs with: end user or shared</strong><br><small>Maker</small><br><small class="controls__note">Maker-side only. Microsoft says this feature is rolling out across supported regions and might not be available in every region yet.</small></td><td data-label="Admin UI"><strong>Copilot Studio (maker)</strong><br>Workflows › workflow › Build › More options › Manage connections › End user account or Shared account <a href="https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No switch that decides whether a service principal can own a workflow is documented at the time of writing (December 2026), which is why the first row is empty.

The application user row is the existing Power Platform way to represent an app registration in an environment. Learn does not state that workflows use it, so it is listed as groundwork, not as a control over this feature. Its create API is in preview, callers must be Power Platform administrators or a Power Platform Service Principal application, and it always adds the user as System Administrator, so trim roles afterwards. The reference prints the commercial api.bap.microsoft.com host.

The connection choice is maker-side, set per connection reference, and Microsoft says the Manage connections feature is still rolling out across supported regions.

## Open questions

- Which identity does a workflow's connections use when a service principal owns it, and does **Shared account** keep the maker's connection? Watch the Workflows overview on Microsoft Learn.
- Must the service principal exist as an application user in the environment, and with which security role? Watch Message center.
- Is there an admin setting or API that limits who can make a service principal a workflow owner? Watch the Power Platform admin documentation.
- What happens to workflows a user already owns, and is the option off until someone chooses it? Watch Message center for a GCC High notice.
- Which API host do GCC High tenants use to create application users? Watch the Power Platform programmability documentation.

<!-- rationale
risk: Medium. An app registration would own automation in place of a person, and Microsoft has not said which identity the workflow's connections then use or who can assign the owner.
cost: Variable. Workflows consume Copilot Credits at 0.13 credits per action plus usage-based charges for AI nodes; no charge specific to service principal ownership is published.
impact: Low. Makers and Power Platform administrators who own or govern workflows notice it; people who only run workflows see no stated change.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing; rationale: cost / cost: AI nodes add usage-based charges on top of the action charge, without a licence-coverage qualification. | Found: the workflow action itself still incurs the 0.13 charge, but the Microsoft Copilot execution is covered by the user's Microsoft 365 Copilot license if the user has one. | Fix: After the AI-node consumption sentence add: 'For a Copilot node, Microsoft Copilot execution is covered by the user's Microsoft 365 Copilot licence if they have one; the workflow action still consumes 0.13 credits.' Replace the cost rationale with: 'Variable. Every workflow action consumes 0.13 Copilot Credits; AI-node work adds usage-based consumption, except Microsoft Copilot execution covered by the user's Microsoft 365 Copilot licence. No charge specific to service principal ownership is published.' Keep the existing workflows-credit-consumption citation. | Source: https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Data exposure; Governance guidance: Before rollout / behaviour: Shared account makes workflow runners use a shared connection selected by the maker. | Found: Shared account: Everyone who runs the workflow uses the shared connection that you select, such as your own maker connection. | Fix: Add: 'Microsoft Learn guidance conflicts here: the preview Add a workflow to your agent as a tool page says that, when an agent calls a workflow, Shared account on the workflow tool does not apply to connector actions and each connector action uses the invoking user. Confirm this in the pilot.' Cite https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/tools-add-workflow#understand-workflow-connections alongside the existing Manage connections source. | Source: https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow
-->
