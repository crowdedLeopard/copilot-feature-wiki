---
title: "Microsoft Teams: add multiple steps when building a workflow from scratch in the Workflows app"
slug: "microsoft-teams-add-multiple-steps-when-building-a-workflow-from-scratch"
roadmapId: 569209
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "People building a workflow from scratch in the Teams Workflows app can add more than one step. Launched; no admin switch for it is documented. Check the data policy on the default environment, where these workflows are created."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Microsoft Teams. Users on Microsoft 365 license plans can only access standard connectors; premium connectors need another Power Automate licence. Nothing specific to multi-step building is published."
audiences: ["m365-admin","power-platform-admin","service-owner"]
tags: ["teams-workflows","power-automate","teams","automation","data-policies","connectors","app-management"]
sources:
  - title: "Microsoft 365 Roadmap 569209"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569209"
    kind: "roadmap"
  - title: "Create flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/teams-app-create"
    kind: "learn"
  - title: "Use flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/overview"
    kind: "learn"
  - title: "Install the Workflows app in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/install-teams-app"
    kind: "learn"
  - title: "Power Automate licensing FAQ"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs"
    kind: "learn"
  - title: "Secure the default environment"
    url: "https://learn.microsoft.com/power-platform/guidance/adoption/secure-default-environment"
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
related: ["microsoft-teams-ai-workflows-in-workflows-app","microsoft-teams-generate-workflow-field-values-with-ai","m365-copilot-add-m365-copilot-to-teams-workflows","data-policies","app-management"]
controls:
  - governs: "Separate switch for multi-step building from scratch in the Workflows app"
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
    note: "Requires the Teams Administrator role. Acts on the whole app, not on multi-step building."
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
    note: "Changes can take up to 24 hours to take effect."
  - governs: "Which connectors workflows in the default environment may use and combine (data policy groups)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > Move to Business"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorToBusinessDataGroup -PolicyName <policy name> -ConnectorName <connector name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup"
    note: "Applies to Power Automate makers in the environments in the policy's scope, including the default environment where Workflows app flows are created."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-13T23:01:05"
changes:
  - date: "2026-12-07"
    note: "New briefing: multi-step building from scratch in the Teams Workflows app, launched, with the app and default-environment data policy controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 48 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 46
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "1c95e584bbc081826bdaf529537e69ae"
---

## What's changing

People who build a workflow from scratch in the Workflows app in Microsoft Teams can add multiple steps to it. The roadmap item states only this: "You will now be able to add multiple steps to your workflow when building one from scratch." Microsoft Learn does not yet describe the multi-step building experience itself, so what follows about its behaviour is the roadmap's description.

The Workflows app (formerly the Power Automate app in Teams) lets users create flows from a template or from scratch. Microsoft's page [Create flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/teams-app-create) says that selecting **Create a flow** "opens the full Power Automate designer experience within Microsoft Teams". That page has not been updated to describe this item, so how the new from-scratch builder relates to that designer is not yet documented. Flows created from the Workflows app are always created in the organisation's default environment.

The roadmap record lists the item as **Launched**, with a target of September CY2026, for General Availability and Targeted Release, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Making multi-step workflows easier to build from scratch is likely to mean more, and more capable, workflows in the default environment, built by people who are not Power Platform makers. A workflow with several steps can use several connectors, so the data policy on the default environment decides which services one workflow can join together. Microsoft's guidance calls a data policy on the default environment "especially critical" because all employees have access to it.

If nobody acts, the option is simply there for anyone who opens the Workflows app and chooses to build from scratch; Microsoft documents no separate switch for it. Tenants that already govern the Workflows app and the default environment need nothing new; tenants that do not should treat this as the prompt to do so.

## Risk assessment

**Data exposure**
- A multi-step workflow can read from one service and write to another under the builder's connections. The data policy on the default environment decides which connectors can be used together in one workflow.

**Security & identity**
- Teams exchanges a token with the Power Automate service when users open flows. Microsoft's page says Conditional Access requirements must be consistent between Teams and Power Automate, or users see an authentication error.

**Autonomy & actions**
- Microsoft has not documented whether the new builder changes which triggers or actions are offered; the item itself adds steps, not new connectors.

**Change & support**
- Expect more workflows owned by individual users in the default environment, and questions from users whose multi-step workflow fails a data policy or needs a premium connector.

## Cost and licensing

- **Licence.** [Use flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/overview) states: "There are no additional licensing requirements when you use Power Automate with Microsoft Teams." The Workflows app's prerequisite is "an account with access to Microsoft Teams" ([Create flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/teams-app-create)).
- **Connectors.** The [Power Automate licensing FAQ](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs) says users with the free plan or one of the Microsoft 365 license plans can only access standard connectors. A step that needs a premium connector needs another Power Automate licence.
- **Meter.** Microsoft publishes no meter or charge specific to multi-step building at the time of writing (December 2026).
- **Indirect costs.** Admin time to review the default environment's data policy and to support users.

## Scope

- **Who:** users who can open the Workflows app in Teams; the app must be enabled in the Teams admin center for it to work.
- **Where it is created:** the organisation's default environment, for every flow created from the Workflows app.
- **Roles:** Teams Administrator to manage the Workflows app in the Teams admin center.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. Microsoft's install page states the Workflows app isn't available in Microsoft 365 Government tenants.
- **Platforms:** Desktop and Mac.
- **Release:** Launched; General Availability and Targeted Release.

## Governance guidance

### Before rollout
- Check which data policy covers the default environment in the Power Platform admin center, and which connectors sit in its Business, Non-business and Blocked groups.
- Confirm whether the Workflows app is allowed and who it is available to on its details page in the Teams admin center.

### At rollout
- Tell workflow builders that flows they create from scratch live in the default environment and fall under its data policy.
- Tell them which connectors are premium and need another Power Automate licence.

### After rollout
- Review the number and owners of flows in the default environment for growth after this item.
- Move connectors between data groups as new multi-step patterns appear, using the data policy or Add-ConnectorToBusinessDataGroup.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for multi-step building from scratch in the Workflows app</strong><br><small>Tenant</small><br><small class="controls__note">Not documented as of December 2026. Use the Workflows app and data policy controls below.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Requires the Teams Administrator role. Acts on the whole app, not on multi-step building.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>User</small><br><small class="controls__note">Changes can take up to 24 hours to take effect.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which connectors workflows in the default environment may use and combine (data policy groups)</strong><br><small>Environment</small><br><small class="controls__note">Applies to Power Automate makers in the environments in the policy's scope, including the default environment where Workflows app flows are created.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › + New Policy › Pre-built connectors › Move to Business <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorToBusinessDataGroup -PolicyName &lt;policy name&gt; -ConnectorName &lt;connector name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns multi-step building on or off by itself at the time of writing (December 2026). The controls that reach it are the Workflows app's availability in the Teams admin center, which needs the Teams Administrator role, and the data policy on the default environment, which applies to Power Automate makers in the environments in its scope. See [/concepts/data-policies/](/concepts/data-policies/) and [/concepts/app-management/](/concepts/app-management/).

## Open questions

- Is the multi-step from-scratch builder a new simplified experience, or the full Power Automate designer that the Learn page already describes? Watch [Create flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/teams-app-create).
- Does the new builder offer every connector and action the default environment's data policy allows, or a reduced set?
- Will Microsoft add a setting to limit building from scratch while leaving templates available? Watch Message center.

<!-- rationale
risk: Low. Workflows built this way are created in the default environment, where the Workflows app's allow or block setting and Power Platform data policies already apply; the item adds no new data access of its own.
cost: Low. Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Microsoft Teams; Microsoft 365 plans reach standard connectors only, so the known cost is admin time.
impact: Medium. It is noticed by the people who build workflows from scratch in Teams, not by every Teams user.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The item adds steps but no new connectors. | Found: Searched: Teams Workflows from scratch multiple steps new builder connectors triggers actions; "Workflows" "Teams" "scratch" "multiple steps". Read teams-app-create and the roadmap; neither states that the change adds no connectors. | Fix: Replace 'the item itself adds steps, not new connectors' with 'the roadmap description mentions adding multiple steps but does not say whether connectors change'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: A workflow can read from one service and write to another using the builder's connections. | Found: You can use connections to perform these tasks: Update a SharePoint list. Get data from an Excel workbook in your OneDrive for Business or Dropbox account. Send email in Microsoft 365. ... Follow the steps to enter your credentials to configure the connection. | Fix: Cite https://learn.microsoft.com/power-automate/add-manage-connections in the Data exposure bullet for the existing read/write capability. | Source: https://learn.microsoft.com/power-automate/add-manage-connections
- [supported, minor] Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Teams workflows have individual users as owners. | Found: Workflows are linked only to specific users (referred to as owners of the workflow) and not to a Teams team or channel. | Fix: Cite https://learn.microsoft.com/microsoftteams/m365-custom-connectors for the existing statement about workflows owned by individual users. | Source: https://learn.microsoft.com/microsoftteams/m365-custom-connectors
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence; rationale: cost / licensing: The Teams overview states that using Power Automate with Teams has no additional licensing requirements. | Found: There are no additional licensing requirements when you use Power Automate with Microsoft Teams. | Fix: Retain the attributed overview statement, but add to licensing.notes, the Licence bullet and the cost rationale: 'The licensing FAQ separately requires qualifying coverage for users who run cloud flows in managed environments, even with standard connectors; Power Apps Premium or Power Automate Premium can satisfy this, and other qualifying licenses or flow-level capacity can also provide coverage.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs#what-licenses-do-cloud-flows-in-managed-environments-need. | Source: https://learn.microsoft.com/power-automate/teams/overview
- [supported, minor] front matter: licensing.notes; Cost and licensing: Connectors; Governance guidance: At rollout / licensing: Premium connectors need another Power Automate licence. | Found: If an instant flow has premium connectors, every user who runs the flow needs a Power Automate Premium license. In such cases, instead of licensing every user, you can license the flow with a Process license. | Fix: Replace the assertion that premium connectors need another Power Automate licence in licensing.notes and the Connectors bullet with 'Premium connectors are not included in the standard-connector access provided by these plans.' Change the At rollout instruction to 'Tell them which connectors are premium and are outside their standard-connector entitlement.' The separate https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters page documents preview billing for premium flows instead of standalone licences, so the absolute purchasing instruction is too broad. | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs
- [supported, minor] controls[2].note; Governance controls table / behaviour: App-availability changes can take up to 24 hours to take effect. | Found: It takes up to 24 hours for the availability changes to take effect. In rare cases, it might take up to six days for the changes to reflect in the client. | Fix: Replace the note in front matter and the table with 'Availability changes take up to 24 hours to take effect; in rare cases, they can take up to six days to reflect in the client.' | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The printed Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > Move to Business path reaches connector classification. | Found: In the Pre-built connectors page, review the various attributes and settings you can make on the Assign connectors screen. ... Select one or more pre-built connectors. ... select Move to Business from the top menu bar. | Fix: Replace the path in front matter and the table with 'Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > Assign connectors > connector > Move to Business' to include the omitted heading and target selection. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [unsupported, minor] rationale: risk / behaviour: The item adds no new data access of its own. | Found: Searched: Teams Workflows from scratch multiple steps new builder connectors triggers actions; "Workflows" "Teams" "scratch" "multiple steps". Read the roadmap, teams-app-create and Secure the default environment; none states that this change adds no data access. | Fix: Remove '; the item adds no new data access of its own' from the risk rationale.
-->
