---
title: "Microsoft Teams: build workflows from scratch by describing them in natural language in the Workflows app"
slug: "microsoft-teams-build-workflows-from-scratch-with-natural-language-in-teams-workflows"
roadmapId: 583104
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "People building a workflow from scratch in the Teams Workflows app will be able to describe it in plain language and have AI draft the steps for review. Targeted for February CY2027; no separate admin switch is documented yet."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Microsoft Teams; Office 365 seeded rights cover standard connectors. Nothing specific to natural-language building, including any AI meter, is yet published."
audiences: ["m365-admin","power-platform-admin","service-owner","change-adoption"]
tags: ["teams-workflows","power-automate","teams","ai","data-policies","connectors","app-management","automation"]
sources:
  - title: "Microsoft 365 Roadmap 583104"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583104"
    kind: "roadmap"
  - title: "Create flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/teams-app-create"
    kind: "learn"
  - title: "Use flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/overview"
    kind: "learn"
  - title: "Power Automate licensing FAQ"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs"
    kind: "learn"
  - title: "Important changes (deprecations) coming in Power Platform"
    url: "https://learn.microsoft.com/power-platform/important-changes-coming"
    kind: "learn"
  - title: "Overview of AI in Microsoft Teams for IT admins"
    url: "https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview"
    kind: "learn"
  - title: "Whether the Workflows app is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Workflows app is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Which connectors workflows in the default environment may use and combine (data policy groups) (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Which connectors workflows in the default environment may use and combine (data policy groups) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup"
    kind: "learn"
videos: []
related: ["microsoft-teams-generate-workflow-field-values-with-ai","microsoft-teams-add-multiple-steps-when-building-a-workflow-from-scratch","microsoft-teams-ai-workflows-in-workflows-app","app-management","connectors"]
controls:
  - governs: "Separate switch for natural-language building in the Workflows app"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented as of December 2026. Use the Workflows app and data policy controls below."
  - governs: "Whether the Workflows app is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Requires the Teams Administrator role. Acts on the whole Workflows app, not on natural-language building."
  - governs: "Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Availability changes take up to 24 hours to take effect; in rare cases, they might take up to six days to appear in the client."
  - governs: "Which connectors workflows in the default environment may use and combine (data policy groups)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > connectors > Move to Business"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorToBusinessDataGroup -PolicyName <policy name> -ConnectorName <connector name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup"
    note: "Applies to Power Automate makers in the environments in the policy's scope, including the default environment where Workflows app flows are created."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-12-12"
    note: "New briefing: natural-language building from scratch in the Teams Workflows app, in development for February CY2027, with the Workflows app and default-environment data policy controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the app availability timing (up to six days in rare cases), the roles needed for tenant- and environment-level data policies, and the data policy admin path."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 56
  unconfirmed: 3
  contradicted: 1
  attempts: 2
  hash: "8af10464698d51aead913c1de9a86434"
---

## What's changing

Microsoft plans to let people describe what they want to automate in plain language when they build a workflow from scratch in the Workflows app in Microsoft Teams. The roadmap item states that "AI helps create the workflow steps for you to review and refine." Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Today, Microsoft's page [Create flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/teams-app-create) says the Workflows app creates flows "from a template or from scratch", and that selecting **Create a flow** "opens the full Power Automate designer experience within Microsoft Teams". The same page says flows created from the Workflows app are always created in the organisation's default environment. Microsoft has not said how the natural-language step relates to that designer, or whether the drafted steps can be changed in it.

For context, Microsoft's [deprecations page](https://learn.microsoft.com/power-platform/important-changes-coming) states that **Describe it to design it** in Power Automate (creating a cloud flow by describing it) and Copilot in the cloud flow designer both retire on November 30, 2026. Microsoft has not said whether the Teams capability is related to either.

The roadmap record lists the item as **In development**, with a target of February CY2027, for General Availability, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Describing a workflow in plain language lowers the bar for building one, so expect more workflows in the default environment, built by people who are not Power Platform makers and who may accept steps they did not write. Each workflow acts through the connections its builder signs in with, so the data policy on the default environment decides which services one workflow may join together. Makers whose own path to natural-language flow building in the Power Automate portal was retired in November 2026 may move to the Workflows app for it.

Microsoft has not stated whether the capability will be on for all Workflows app users on arrival. No source says existing workflows change. Tenants that already govern the Workflows app and the default environment's data policy have the controls that apply to what gets built; what they cannot yet govern separately is the AI drafting itself.

## Risk assessment

**Data exposure**
- A drafted workflow can read from one service and write to another under the builder's connections. The data policy on the default environment decides which connectors can share data in one flow; connectors in the Business group cannot share data with connectors in other groups.
- Where the plain-language description is processed, and whether it is stored, is not yet documented for this feature.

**Security & identity**
- Teams exchanges a token with the Power Automate service when users open flows. Microsoft's page says Conditional Access requirements must be consistent between Teams and Power Automate, or users see an authentication error when they view or run flows from Teams.

**Autonomy & actions**
- The roadmap says users review and refine the AI-drafted steps, so a person still decides what is saved. Once saved, the workflow runs like any other flow. Microsoft has not documented whether the drafting can propose premium connectors or actions the builder is not licensed for.

**Change & support**
- Expect questions from users whose drafted workflow fails a data policy check or needs a premium connector, and from users who relied on the retired **Describe it to design it** option in Power Automate.

## Cost and licensing

Microsoft's page [Use flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/overview) states: "There are no additional licensing requirements when you use Power Automate with Microsoft Teams." The [Power Automate licensing FAQ](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs) says Office 365 licences include automated, scheduled and button cloud flows and standard connectors, with premium connectors "Only in Dataverse for Teams environments"; workflows built in the Workflows app are created in the default environment, so the Office 365 rights do not extend to a premium connector in a drafted workflow.

With no meter documented for the drafting, there is no spending setting to configure for it. Indirect costs are support time and any premium licences users request for the workflows they build. A licence, meter or AI credit consumption specific to natural-language building is not yet published.

## Scope

- **Users:** people with access to Microsoft Teams who can use the Workflows app; the Learn page names an account with access to Microsoft Teams as the prerequisite for the app.
- **Where workflows land:** the organisation's default Power Platform environment.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop and Mac.
- **Rollout:** In development, General Availability targeted for February CY2027. Rollout mechanics and the default state are not yet published.
- **Prerequisite:** Microsoft's page says the Workflows app must be enabled in the Teams admin center for the app's functionality to work.

## Governance guidance

### Before rollout
- Check whether the Workflows app is allowed and to whom it is available in the Teams admin center (Teams apps > Manage apps), since that is the documented boundary for who can build here.
- Confirm that a data policy covers the default environment and that the connectors holding sensitive data sit in the Business group, apart from consumer connectors.
- Tell help desk and Power Platform champions that plain-language building is coming to the Workflows app, and that the Power Automate portal's Describe it to design it option has retired.

### At rollout
- Watch Message center and the Create flows in Microsoft Teams page for the default state and any admin setting for the AI drafting.
- Restrict the Workflows app's availability to specific users or groups if the organisation wants a pilot before wider use.

### After rollout
- Review new flows in the default environment for connector combinations the data policy should block, and adjust the policy's Business group.
- Track requests for premium Power Automate licences that arise from drafted workflows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for natural-language building in the Workflows app</strong><br><small>Tenant</small><br><small class="controls__note">Not documented as of December 2026. Use the Workflows app and data policy controls below.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Requires the Teams Administrator role. Acts on the whole Workflows app, not on natural-language building.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>User</small><br><small class="controls__note">Availability changes take up to 24 hours to take effect; in rare cases, they might take up to six days to appear in the client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which connectors workflows in the default environment may use and combine (data policy groups)</strong><br><small>Environment</small><br><small class="controls__note">Applies to Power Automate makers in the environments in the policy's scope, including the default environment where Workflows app flows are created.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › + New Policy › Pre-built connectors › connectors › Move to Business <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorToBusinessDataGroup -PolicyName &lt;policy name&gt; -ConnectorName &lt;connector name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting, in the Teams admin center or in PowerShell, that turns the natural-language drafting on or off separately from the Workflows app at the time of writing (December 2026). The controls in the table act on the whole app or on every flow in the environments a data policy covers, not on the drafting. Allowing or blocking apps in the Teams admin center needs the Teams Administrator role. Availability changes take up to 24 hours to take effect; in rare cases, they might take up to six days to appear in the client. Tenant-level data policies require the Power Platform Administrator role. Environment-level data policies require Power Apps Environment Admin permissions, or the System Administrator role for environments with a Dataverse database.

## Open questions

- Will natural-language building be on for every Workflows app user on arrival, and will there be an admin setting for it? Watch Message center and the Create flows in Microsoft Teams page.
- Does the AI drafting consume any meter, such as Copilot Credits or AI Builder credits, or require a Microsoft 365 Copilot licence?
- Where are the descriptions users type processed and stored, and are they covered by audit or Microsoft Purview?
- Can the drafting propose premium connectors, and does it warn when a step would break the default environment's data policy?

<!-- rationale
risk: Medium. AI will draft steps that run under the builder's own connections in the default environment; the data policy on that environment and the Workflows app controls cover the result, but how the AI drafting is processed and governed is not yet documented.
cost: Low. Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Teams; whether the AI drafting carries any licence or meter of its own is not yet published.
impact: Medium. Noticed by people who build their own workflows in the Teams Workflows app, and by the admins and help desk who support the flows they create.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: Each workflow acts through the connections its builder signs in with. | Found: As an owner, you can specify whether run-only users need to provide their own connections or you can use a connection already defined in the flow. | Fix: Replace the universal builder-identity statement with 'Workflows act through their configured connections.' In Data exposure and the risk rationale, replace 'the builder's connections' and 'the builder's own connections' with 'configured connections'. Cite https://learn.microsoft.com/power-automate/create-team-flows. | Source: https://learn.microsoft.com/power-automate/create-team-flows
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A person decides what is saved in the new AI-drafting experience. | Found: Searched: "Teams Workflows" "natural language" "save" "review". Read roadmap, Create flows in Microsoft Teams and Workflows agent FAQ. The roadmap promises review and refinement, but does not specify a saving or approval mechanism for this feature. | Fix: Remove ', so a person still decides what is saved'; retain 'The roadmap says users review and refine the AI-drafted steps.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The created workflow is an ordinary Power Automate flow at runtime. | Found: Searched: Teams Workflows natural language describe workflow from scratch AI premium connectors designer existing workflows. Read roadmap, Create flows in Microsoft Teams and Use flows in Microsoft Teams; no runtime behaviour is stated for this new drafting experience. | Fix: Remove 'Once saved, the workflow runs like any other flow.' The roadmap describes drafting, review and refinement, not the resulting workflow's runtime behaviour.
- [unsupported, blocker] Cost and licensing / absence: Because no drafting meter is documented, there is no spending setting to configure for it. | Found: Searched: "Teams Workflows" "natural language" "spending" "meter". Read Power Automate licensing FAQ, Use flows in Microsoft Teams and Teams AI overview. None states that this feature has no spending setting; an unpublished meter does not establish that. | Fix: Replace 'With no meter documented for the drafting, there is no spending setting to configure for it' with 'No meter or spending control specific to this drafting experience is documented at the time of writing (December 2026).'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The printed Power Platform Security > Settings > Data and privacy > Data policy > + New Policy route reaches connector classification and Move to Business. | Found: In the Pre-built connectors page, review the various attributes and settings you can make on the Assign connectors screen. Select one or more pre-built connectors. | Fix: Include the passed-through wizard page and screen headings: Power Platform admin center > Security > Settings > Data and privacy > Data policy > + New Policy > Policy name > Pre-built connectors > Assign connectors > connectors > Move to Business. Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
-->
