---
title: "Copilot Studio: share agents with other makers on the Microsoft Copilot harness"
slug: "microsoft-copilot-studio-agent-sharing-amongst-makers"
roadmapId: 569475
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Makers can share agents built on the Microsoft Copilot harness with other makers as Viewer or Editor. Launched per the roadmap; sharing is maker-driven, and admins limit it through Managed Environments sharing rules."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: "September CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The Learn page lists a Microsoft Copilot Studio per-user licence for users you share with, and says the harness uses usage-based billing that might consume Copilot Credits. No price for sharing itself is published."
audiences: ["power-platform-admin","maker","security","finops"]
tags: ["copilot-studio","copilot-harness","sharing","sharing-limits","security-roles","agents","managed-environments","copilot-credits"]
sources:
  - title: "Microsoft 365 Roadmap 569475"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569475"
    kind: "roadmap"
  - title: "Share agents with other users and makers (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent"
    kind: "learn"
  - title: "Control how agents are shared"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-sharing-controls-limits"
    kind: "learn"
  - title: "Limit sharing"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    kind: "learn"
  - title: "FAQ for agents powered by the Microsoft Copilot harness"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/faqs-copilot-harness"
    kind: "learn"
  - title: "Enable managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-enable"
    kind: "learn"
  - title: "About agents powered by the Microsoft Copilot harness"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/overview"
    kind: "learn"
videos: []
related: ["copilot-credits"]
controls:
  - governs: "Whether makers can share agents as Editor or Viewer, with security groups, and how many viewers"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > managed environment > Edit Managed Environments > Manage sharing > desired agent sharing rule"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    api:
      kind: "powershell"
      call: "Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName <EnvironmentId> -UpdatedGovernanceConfiguration $governanceConfiguration"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    note: "Rules: Let people grant Editor permissions when agents are shared; Let people grant Viewer permissions when agents are shared; Only share with individuals (no security groups); Limit number of viewers who can access each agent."
  - governs: "Tenant-wide switch that turns maker-to-maker agent sharing off"
    scope: "tenant"
    ui: null
    api: null
    note: "No tenant-wide setting found in the pages read; sharing is limited per environment."
confidence: "medium"
created: "2026-11-16"
updated: "2026-11-24"
roadmapModified: "2026-10-28T23:04:31"
changes:
  - date: "2026-11-16"
    note: "First briefing: records the roadmap's Viewer and Editor sharing against Learn's narrower wording, and the Managed Environments sharing rules that limit it."
  - date: "2026-11-16"
    note: "Corrected the PowerShell example for Editor sharing limits, narrowed the viewer visibility statement and aligned the risk rationale on connection credentials."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected: the Managed Environments sharing controls are now stated as identified by the harness FAQ, the Editor-to-individuals limit is stated as Learn gives it, and two unmatched checklist bullets were removed."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected: the roles needed to edit Managed Environments sharing settings are now stated; added the harness overview's licence note and the Viewer definition on the sharing-controls page."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 88 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected: the licence check in Before rollout now covers viewing and testing access only, and the sharing-rules path and note name the four agent sharing rules."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 86 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 8 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-18"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 69
  unconfirmed: 0
  contradicted: 8
  attempts: 1
  hash: "c529e2006976cfc13d5417d6830103b7"
---

## What's changing

Copilot Studio makers can share an agent built on the Microsoft Copilot harness (the redesigned agent-building experience in Copilot Studio) with other makers. The roadmap item says makers can grant **Agent Viewer** (view analytics and evaluations only) or **Editor** (view, edit, configure, share, publish) access, with security roles assigned automatically.

On Microsoft Learn, the sharing steps are: open the agent from the **Agents** page, select **Share** near **Publish**, enter users or security groups, and select **Share**. Viewers can see the agent in their list, open it to view details and test it, but cannot edit it. The Learn page lists prerequisites: user authentication set to **Authenticate with Microsoft**, a Microsoft Copilot Studio per-user licence for the users you share with, and the agent published to **Teams + Microsoft 365** with **Make agent available in Microsoft Copilot** turned on.

The sources do not fully agree. The Learn page says that with the new share experience "you can only give viewing rights to agents you share" and sends makers to the standard harness or to environment security roles for editing rights. In its preview section on sharing autonomous agents for users to run, the same page shows a Share panel whose permission list includes **Can edit** and **Can view analytics**. Neither the Learn page nor the roadmap item says how the roadmap's Agent Viewer and Editor map to the Learn wording. The separate Control how agents are shared page defines Viewer differently again: makers with the Viewer assignment can only chat with the agent. This briefing reports all of these rather than choosing.

The roadmap item shows status Launched, with a preview date of September CY2026 and a target date of October CY2026, release phases General Availability and Preview, Worldwide (Standard Multi-Tenant) only, on the web.

## Why it matters

Sharing with makers moves an agent from one person's project to a team's, and an Editor can then change instructions, tools and publication. In most tenants that means more people able to change what an agent does, with no admin switch needed, because the roadmap and Learn describe sharing as something makers do.

If nobody acts, the controls that decide who may share are those already set in each Managed Environment. Check them now, particularly for environments where makers build on the Microsoft Copilot harness, and test them with a non-production agent.

## Risk assessment

**Data exposure**
- Learn says viewers can open the agent to view details and test it; it does not specify which instructions or knowledge configuration details are visible. Sharing to security groups widens this; the **Only share with individuals (no security groups)** rule restricts it where it applies.
- Learn warns that connections are tied to the identity of each individual agent user, so a shared agent might work for its maker and fail for others. That is a support effect rather than an exposure.

**Security & identity**
- Learn states that when a tool uses a maker's credentials, other users of the agent can perform operations by using the permissions associated with those credentials. Sharing with an Editor extends who can configure such tools.
- Learn states that Editor permissions can only be given to individual users, not security groups.

**Autonomy & actions**
- An Editor can edit, configure, share and publish the agent per the roadmap item and the Editor definition on Learn, so changes to what the agent does can be made by someone other than the owner. No approval step for those changes is documented.

**Change & support**
- Sharing rules are enforced when a user tries to share and do not affect access that existed before the rules were set; after rules are saved, enforcement can take up to an hour.
- Learn's page and the roadmap describe viewer and editor access differently, which will generate maker questions until the pages align.

## Cost and licensing

Sharing has no separate charge documented. The cost that applies is the harness's. The Learn page says: "The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits." Shared agents are therefore a way for more people to consume credits; see [Copilot Credits](/concepts/copilot-credits/).

The Learn sharing page lists, as a prerequisite, that users you share with have a Microsoft Copilot Studio per-user licence, and that users without one can sign up for a trial. The same page does not say whether that applies to makers given Editor access. The harness overview separately says an individually assigned Copilot Studio user licence is not needed to access the Microsoft Copilot harness experience; creating agents depends on Copilot Studio and environment permissions. The FAQ names admin cost controls in the Power Platform admin center, including environment credit allocations and agent limits; the paths were not read for this briefing.

Not yet published: any pricing specific to Agent Viewer or Editor access, and whether the roadmap's Editor access carries a licence requirement beyond the one on the Learn page.

## Scope

Worldwide (Standard Multi-Tenant) is the only cloud on the roadmap record; the platform is the web. The record lists General Availability and Preview release phases without saying which parts are in which phase.

It applies to agents built on the Microsoft Copilot harness. Learn says the classic experience is described on a different page, and that the Share steps above are for the new agent experience. To enable or edit managed environments, you need the Power Platform Administrator or Dynamics 365 Administrator role in Microsoft Entra ID. The Limit sharing page says the rules apply in managed environments.

## Governance guidance

### Before rollout
- Identify which Managed Environments host Microsoft Copilot harness agents and read their **Manage sharing** rules in the Power Platform admin center.
- Decide whether makers may grant Editor access, and whether sharing with security groups is acceptable, then set the matching sharing rules.
- Check that the people who will receive viewing and testing access hold a Microsoft Copilot Studio per-user licence, as the Learn sharing page prerequisites require.

### At rollout
- Test with a non-production agent: share it as Viewer and as Editor, and check whether the environment's sharing rules block each case.
- Tell makers that the Learn page and the roadmap describe viewer and editor rights differently, and point them to the sharing steps on Learn.
- Review agents that use maker credentials before they are shared; see [Copilot Studio: block maker-provided credentials](/features/copilot-studio-block-maker-provided-credentials/).

### After rollout
- Re-check the sharing rules after each Learn update, since enforcement applies only to new sharing and existing access stays.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether makers can share agents as Editor or Viewer, with security groups, and how many viewers</strong><br><small>Environment</small><br><small class="controls__note">Rules: Let people grant Editor permissions when agents are shared; Let people grant Viewer permissions when agents are shared; Only share with individuals (no security groups); Limit number of viewers who can access each agent.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › managed environment › Edit Managed Environments › Manage sharing › desired agent sharing rule <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName &lt;EnvironmentId&gt; -UpdatedGovernanceConfiguration $governanceConfiguration</code> <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch that turns maker-to-maker agent sharing off</strong><br><small>Tenant</small><br><small class="controls__note">No tenant-wide setting found in the pages read; sharing is limited per environment.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The sharing rules are a Managed Environments control, so they need a managed environment. The Microsoft Copilot harness FAQ identifies Managed environment sharing controls and environment security groups as controls over who agents are shared with. The Limit sharing page and the Copilot Studio page that describes the rules cover the Editor and Viewer model; test a non-production agent to see how the rules behave on the Share panel.

The PowerShell call in the table is the last step of the Learn script that turns off sharing with individuals as Editors. Before it, the script retrieves the environment with `Get-AdminPowerAppEnvironment -EnvironmentName <EnvironmentId>`, assigns `$governanceConfiguration = $environment.Internal.properties.governanceConfiguration`, and adds `bot-authoringSharingDisabled` with value `True` using `$governanceConfiguration.settings.extendedSettings | Add-Member -MemberType NoteProperty -Name 'bot-authoringSharingDisabled' -Value True -Force`. That example disables Editor sharing only; the same Limit sharing page documents `bot-limitSharingMode` and `bot-maxLimitUserSharing` for the security group and viewer limits.

The rules are enforced only when someone tries to share and apply only to agents that require authentication. They can be applied at scale through environment groups and rules.

Assigning editing rights through environment security roles is a separate route described on the Learn sharing page; its admin path was not read for this briefing. The documented controls are per environment: no tenant-wide switch for maker-to-maker sharing was found at the time of writing (November 2026).

## Open questions

- How do the roadmap's Agent Viewer and Editor map to the Learn wording, which says the new share experience can only give viewing rights? Watch the Learn page on sharing agents (Microsoft Copilot) and the roadmap item.
- Which security roles are assigned automatically, and are they visible in the Power Platform admin center?
- Is a Microsoft Copilot Studio per-user licence needed for makers given Editor access, or only for viewers and users?
- Will Microsoft publish how sharing changes on harness agents are logged and reported? Watch the Learn sharing page and Message center.

<!-- rationale
risk: Medium. An Editor can edit, configure, share and publish an agent per the roadmap, and when tools use maker-provided credentials, shared-agent users can act with the maker's permissions; tools set to end-user credentials use each user's own connection.
cost: Variable. Microsoft Learn says the Microsoft Copilot harness uses usage-based billing, so using, building, testing and evaluating shared agents might consume Copilot Credits; no separate charge for sharing is documented.
impact: Medium. Makers and the people they share with notice it; end users who only chat with an agent do not need Editor or Viewer access.
-->

<!-- verifier-findings (2026-12-18, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: sharing steps / admin-path: The Learn sharing procedure is to open an agent, select Share, enter users or security groups, and select Share. | Found: In Add people, open Access level and choose the appropriate access. | Fix: Replace the sharing-steps sentence with: 'For the access-level dialog, open the agent from Agents, select Share in the toolbar, select the recipient in Add a name, group, or email, choose Access level in Add people, and select Share. The earlier People who can use the agent dialog instead accepts users or security groups before Share.' | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] What's changing: prerequisites / behaviour: Authenticate with Microsoft is a general prerequisite for the described sharing experience. | Found: For the Microsoft 365 sharing workflow, set user authentication to Authenticate with Microsoft. | Fix: Replace the authentication prerequisite with: 'For the Microsoft 365 sharing workflow, set user authentication to Authenticate with Microsoft.' Do not present this as a prerequisite for every sharing workflow. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] What's changing: prerequisites / behaviour: Publishing to Teams + Microsoft 365 is a general prerequisite for sharing. | Found: For the Microsoft 365 sharing workflow, set user authentication to Authenticate with Microsoft. Publish to Teams + Microsoft 365 with Make agent available in Microsoft Copilot turned on. | Fix: State the publication prerequisite only for the Microsoft 365 sharing workflow: 'For the Microsoft 365 sharing workflow, publish to Teams + Microsoft 365 with Make agent available in Microsoft Copilot turned on.' | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] What's changing: prerequisites / behaviour: Make agent available in Microsoft Copilot must be turned on for sharing generally. | Found: If Share is disabled and shows Publish to Microsoft 365 to enable sharing, review the publication requirements for that sharing entry. Don't publish to an unintended audience just to enable sharing. | Fix: Keep Make agent available in Microsoft Copilot only within the explicitly qualified Microsoft 365 sharing-workflow prerequisite; remove its implication as a requirement for all maker collaboration. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] front matter: licensing.notes; What's changing; Cost and licensing; Before rollout / licensing: Recipients, including people given viewing and testing access, generally require a Copilot Studio per-user licence. | Found: For the earlier viewing-and-testing workflow, recipients need a Copilot Studio per-user license. | Fix: At each occurrence, restrict the requirement to 'recipients using the earlier viewing-and-testing workflow'. Set licensing.notes to: 'The earlier viewing-and-testing workflow requires recipients to have a Copilot Studio per-user licence. The harness uses usage-based billing that might consume Copilot Credits. No price for sharing itself is published.' Replace the Before rollout licence bullet with: 'For recipients using the earlier viewing-and-testing workflow, check the Copilot Studio per-user licence requirement.' | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] What's changing: source disagreement; Change & support; At rollout; Open questions / behaviour: Learn says the new share experience can only give viewing rights and requires another route for editing. | Found: Use Can edit for authoring collaboration, Can view analytics for analytics access, and Can use for agent use. | Fix: Replace the viewing-only assertion with: 'Learn now distinguishes an access-level dialog offering Can edit, Can use and Can view analytics from an earlier viewing-and-testing dialog. Only the earlier viewing-only experience requires a separate authoring-permission path for editing.' Remove the obsolete 'you can only give viewing rights' quotation and its repetition in Open questions. In Change & support and At rollout, replace the claimed viewing-only conflict with the need to distinguish the two documented dialogs. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] What's changing: autonomous-sharing preview / behaviour: The autonomous-sharing preview procedure shows a permission list including Can edit and Can view analytics. | Found: Find and select the intended users or security groups. Choose Can use. For an existing shared recipient, change their permission to Can use. | Fix: Replace this sentence with: 'The general access-level dialog offers Can edit, Can use and Can view analytics; the autonomous-sharing preview procedure tells makers to choose Can use.' | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [contradicted, blocker] Risk assessment: Data exposure, connections / behaviour: Learn says connections are tied to the identity of each individual agent user. | Found: Connections to external services, such as Azure Databricks Genie, can be tied to each user's identity, so an agent might work for you but not for another person. | Fix: Replace the sentence with: 'Learn warns that connections to external services can be tied to each user's identity, so a shared agent might work for its maker and fail for others.' Do not state that all connections use each individual user's identity. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: viewers; Risk assessment: Data exposure / behaviour: Viewers can find the shared agent in their agent list. | Found: In this viewing-and-testing workflow, viewers can find the agent in their agent list, view its details, and test it, but can't edit the agent or its content. | Fix: Qualify the viewer-rights sentence and its repetition under Data exposure with 'In the earlier viewing-and-testing workflow'. This is not the description of Can view analytics in the access-level dialog. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
- [supported, minor] Cost and licensing: trial / licensing: Users without a licence can sign up for a Copilot Studio trial. | Found: You can sign up for Copilot Studio as an individual. After you finish the sign-up process, your free trial for Copilot Studio starts. | Fix: Change the trial clause to 'The sharing page links to the trial and subscription requirements for users without a licence' and cite https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions if retaining the sign-up statement. | Source: https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions
- [supported, minor] What's changing; Governance controls: editing rights / role: Learn describes standard-harness access or environment permissions and security roles as a separate editing route. | Found: For the earlier viewing-only sharing experience, editing access requires a separate authoring-permission path. | Fix: Qualify the separate-editing-route statement in Governance controls with 'For the earlier viewing-only sharing experience'. The access-level dialog now provides Can edit directly. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-share-agent
-->
