---
title: "Microsoft Teams: create workflows with slash commands from the compose box"
slug: "microsoft-teams-create-workflows-with-slash-commands"
roadmapId: 558544
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users on desktop and Mac can start creating a workflow by typing a slash command in the compose box. Launched; no admin switch for it is documented. Check who can use the Workflows app and the data policy on the default environment."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Microsoft Teams. Microsoft 365 licences cover standard connectors; premium connectors need a Power Automate licence. Nothing specific to the slash command is published."
audiences: ["m365-admin","power-platform-admin","service-owner"]
tags: ["teams","teams-workflows","power-automate","app-management","data-policies","connectors"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Create workflows with slash commands"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558544"
    kind: "roadmap"
  - title: "Create flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/teams-app-create"
    kind: "learn"
  - title: "Install the Workflows app in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/install-teams-app"
    kind: "learn"
  - title: "Use flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/overview"
    kind: "learn"
  - title: "Deep dive on specific licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license"
    kind: "learn"
  - title: "Create flows by using the Power Apps app in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/create-flows-power-apps-app"
    kind: "learn"
  - title: "Create and send messages"
    url: "https://learn.microsoft.com/microsoftteams/platform/webhooks-and-connectors/how-to/connectors-using"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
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
  - title: "Which connectors flows in the default environment may use and combine (data policy groups) (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Which connectors flows in the default environment may use and combine (data policy groups) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup"
    kind: "learn"
videos: []
related: ["microsoft-teams-slash-commands-for-apps","microsoft-teams-add-multiple-steps-when-building-a-workflow-from-scratch","app-management","data-policies","microsoft-teams-ai-workflows-in-workflows-app"]
controls:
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
    note: "Teams Administrator role. Learn says the Workflows app must be enabled for creating flows in Teams; its effect on the slash command is not documented."
  - governs: "Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Availability changes take up to 24 hours to take effect; in rare cases, they might take up to six days to reflect in the client."
  - governs: "Which connectors flows in the default environment may use and combine (data policy groups)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorToBusinessDataGroup -PolicyName <policy name> -ConnectorName <connector name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup"
    note: "Applies to Power Apps and Power Automate resources in the environments in the policy's scope. Workflows app flows are created in the default environment."
  - governs: "Tenant or policy switch for creating workflows with slash commands"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to the workflow slash command is documented; use the Workflows app rows above."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-17T23:15:06"
changes:
  - date: "2026-12-10"
    note: "New briefing: creating Teams workflows with slash commands, with the Workflows app and default-environment data policy controls that govern them."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the cost rationale on premium-connector licensing, reworded the risk rationale to leave the Workflows app dependency open, added the rare six-day delay for app availability changes, and removed the co-owner checklist step."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 54
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "86fabd5e59e2b0a2c6b2ef4d628472f2"
---

## What's changing

Teams users can create a workflow by typing a slash command directly in the compose box, instead of first opening the Workflows app. The roadmap item describes it in one sentence: "Now you can create workflows quickly and easily using slash commands directly from the Teams compose box."

Microsoft Learn does not describe this slash-command entry point yet, so what follows about its behaviour is the roadmap's description. In Teams, workflows are the Power Automate flows built with the Workflows app (Learn notes that "The Power Automate app in Teams is now called Workflows"). Learn states that flows created from within the Workflows app are always created in the organisation's default environment; whether workflows started from a slash command follow the same rule is not yet documented.

The roadmap item is **Launched**, with a target of April CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud, on Desktop and Mac. No Message Center post was supplied for this item.

## Why it matters

This lowers the effort of starting an automation from a conversation, so expect more workflows, created by more people, in whichever environment they land in. If that is the default environment, as it is for the Workflows app, the data policy on the default environment decides which connectors those workflows can combine. Tenants that never set one should look at it now.

The roadmap says users "can" create workflows this way, and Microsoft Learn documents no admin switch specific to it at the time of writing (December 2026), so each user chooses whether to use it. What an administrator can govern is the Workflows app itself and the connectors workflows may use.

## Risk assessment

**Data exposure**
- Workflows move data between Teams and the services their connectors reach. A data policy (Power Platform's connector rules) that puts connectors in separate groups stops makers combining them in Power Automate resources in the environments in its scope; without one, a workflow can join any connectors its creator can sign in to.

**Security & identity**
- Learn says that when users access Power Automate flows from within Teams, Teams performs a token exchange with the Power Automate service, and Conditional Access requirements must be consistent between Teams and Power Automate. Where a policy targets individual apps and the requirements differ, users see an authentication error when they try to view or run flows from Teams.

**Autonomy & actions**
- The slash command changes how a workflow is started. What the workflow then does is set by the template or steps chosen and by the apps and services its creator signs in to while building it.

**Change & support**
- Learn states that workflows are linked only to specific users (their owners) and not to a Teams team or channel. Learn adds that workflows can become orphan flows if they have no owner and no co-owners, and that admins can add co-owners. Quick creation from a chat makes that more likely; plan for it.

## Cost and licensing

The page [Use flows in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/overview) states: "There are no additional licensing requirements when you use Power Automate with Microsoft Teams." Microsoft 365 licences are seeded licences that entitle users to create and run cloud flows with standard connectors ([Deep dive on specific licenses](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license)). Premium connectors need a Power Automate licence ([Create flows by using the Power Apps app in Microsoft Teams](https://learn.microsoft.com/power-automate/teams/create-flows-power-apps-app)).

No price, meter or licence specific to creating workflows with slash commands is published. The indirect cost is admin time to review the default environment's data policy and to handle orphaned workflows.

## Scope

- **Users:** the roadmap item names no licence or role; Learn's prerequisite for the Workflows app is an account with access to Microsoft Teams.
- **Platforms:** Desktop and Mac, as the roadmap record lists them.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record. Learn states that the Workflows app isn't available in Microsoft 365 Government tenants.
- **Release:** General Availability and Targeted Release; status Launched.
- **Prerequisite:** Learn states that the Workflows app must be enabled in the Teams admin center for creating flows in Teams to work.

## Governance guidance

### Before rollout
- Check the Workflows app's status and availability in the Teams admin center (Teams apps > Manage apps), and decide whether it should stay available to everyone.
- Check that a data policy covers the default environment in the Power Platform admin center, and which connectors it puts in the Business, Non-business and Blocked groups.

### At rollout
- Tell Teams users that workflows they create are owned by them personally, not by the team or channel they were created in.
- Tell help desk staff that premium connectors need a Power Automate licence beyond Microsoft 365.

### After rollout
- Confirm, in a test chat, which environment a workflow created by slash command lands in, and adjust the data policy scope if it is not the default environment.
- Review flows in the default environment for owners who have left.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Teams Administrator role. Learn says the Workflows app must be enabled for creating flows in Teams; its effect on the slash command is not documented.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Availability changes take up to 24 hours to take effect; in rare cases, they might take up to six days to reflect in the client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which connectors flows in the default environment may use and combine (data policy groups)</strong><br><small>Environment</small><br><small class="controls__note">Applies to Power Apps and Power Automate resources in the environments in the policy's scope. Workflows app flows are created in the default environment.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorToBusinessDataGroup -PolicyName &lt;policy name&gt; -ConnectorName &lt;connector name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectortobusinessdatagroup" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or policy switch for creating workflows with slash commands</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to the workflow slash command is documented; use the Workflows app rows above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the slash-command entry point on or off by itself at the time of writing (December 2026); the Teams messaging policy has no parameter for it. The rows below are the existing controls over the Workflows app and the connectors flows can use. That the slash command depends on the Workflows app, and creates its workflows in the default environment, is the wiki's reading and not yet documented: confirm both before relying on these rows.

The Teams admin center rows need the Teams Administrator role. Availability changes take up to 24 hours to take effect; in rare cases, they might take up to six days to reflect in the client. Guests can't use an app set to specific users or groups.

## Open questions

- Does the workflow slash command depend on the Workflows app, so that blocking the app or limiting its availability also removes the command? Watch the Power Automate in Teams pages on Microsoft Learn.
- In which environment are workflows started from a slash command created: always the default environment, as for the Workflows app, or one the user chooses?
- Which slash command or commands appear, and do they offer templates, a blank designer or a Copilot-assisted description?
- Will the slash command reach Teams on the web and mobile, which the roadmap record does not list?

<!-- rationale
risk: Low. This is a quicker entry point into workflow creation. Confirm its dependency on the Workflows app and the environment it uses before relying on existing controls.
cost: Low. Microsoft Learn states there are no additional licensing requirements to use Power Automate with Teams; the cost is admin time, with appropriate Power Automate licensing required for premium connectors beyond Microsoft 365 standard-connector entitlements.
impact: Medium. Noticed by Teams users on desktop and Mac who build workflows, and by the Power Platform admins who look after the flows they create.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first sentence / behaviour: Users can start workflow creation from the compose box without first opening the Workflows app. | Found: Slash commands let you quickly take actions with apps without leaving the message box. Run app actions quickly – For example, create tasks or start workflows directly from the compose box. | Fix: Cite https://support.microsoft.com/office/use-commands-in-microsoft-teams-88f61508-284d-417f-a53d-9e082164050b beside the first sentence of What's changing; it documents starting workflows directly from the compose box and lists /workflows as 'Set up and manage workflows.' | Source: https://support.microsoft.com/office/use-commands-in-microsoft-teams-88f61508-284d-417f-a53d-9e082164050b
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The Teams flow overview states there are no additional licensing requirements when using Power Automate with Teams. | Found: There are no additional licensing requirements when you use Power Automate with Microsoft Teams. | Fix: Keep the attributed quotation, but add: 'Microsoft's Power Automate licensing FAQ says users running cloud flows in managed environments need qualifying coverage even when the flow uses only standard connectors; Power Apps Premium or Power Automate Premium can satisfy this requirement, and other qualifying licenses or flow-level capacity can also provide coverage.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs#what-licenses-do-cloud-flows-in-managed-environments-need. | Source: https://learn.microsoft.com/power-automate/teams/overview
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: Microsoft 365 seeded licences entitle users to create and run cloud flows with standard connectors. | Found: Those licenses entitle the user to create and run cloud flows with standard connectors. | Fix: Qualify the standard-connector statement with: 'For cloud flows in managed environments, users need qualifying coverage even if the flow uses only standard connectors.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs#what-licenses-do-cloud-flows-in-managed-environments-need. The qualification after the Teams overview quotation can serve both statements. | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license
- [supported, minor] front matter: licensing.notes; Cost and licensing; Governance guidance; rationale: cost / licensing: Premium connectors require Power Automate licensing beyond Microsoft 365 standard-connector entitlements. | Found: You need a Power Automate license to access all Power Automate connectors, including the premium connectors. Users with a Microsoft 365 license can use all standard connectors. | Fix: Keep the cited requirement, but append: 'Microsoft's Power Automate licensing FAQ separately lists premium connectors under Office 365 as included only in Dataverse for Teams environments; that exception does not establish which environment the slash command uses.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs#office-365-license-questions, whose table says 'Premium connectors | Only in Dataverse for Teams environments'. | Source: https://learn.microsoft.com/power-automate/teams/create-flows-power-apps-app
- [supported, minor] controls[2].ui; Governance controls; Governance guidance / admin-path: Power Platform admin center > Security > Settings > Data and privacy > Data policy reaches the data-policy page. | Found: Select Security in the navigation pane. In the Security pane, under Settings, select Data and privacy. In the Data protection and privacy screen, select the Data policy section. | Fix: Complete the path for the Business-group operation shown in the API column: 'Security > Settings > Data and privacy > Data policy > policy > Edit Policy > Prebuilt connectors > connector > Move to Business'. The cited page documents selecting a policy and Edit Policy, the Prebuilt connectors step, and Move to Business. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
-->
