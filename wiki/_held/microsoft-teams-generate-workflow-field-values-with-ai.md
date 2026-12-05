---
title: "Microsoft Teams: generate workflow field values with AI in the Workflows app"
slug: "microsoft-teams-generate-workflow-field-values-with-ai"
roadmapId: 582564
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to let people building workflows in Teams describe a field's value in plain language and have AI generate it at run time. Licensing, default and admin switch are not yet published; review Workflows app availability."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Microsoft Teams. Whether AI-generated field values consume AI Builder credits, Copilot Credits or another meter is not yet published."
audiences: ["m365-admin","power-platform-admin","service-owner"]
tags: ["teams-workflows","power-automate","teams","ai","automation","app-management"]
sources:
  - title: "Microsoft 365 Roadmap 582564"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582564"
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
  - title: "Whether the Workflows app is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Workflows app is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    kind: "learn"
  - title: "Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
videos: []
related: ["m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","app-management"]
controls:
  - governs: "Tenant-wide switch for AI-generated workflow field values"
    scope: "tenant"
    ui: null
    api: null
    note: "No switch for this option is documented as of December 2026. Use the Workflows app controls below, which act on the whole app."
  - governs: "Whether the Workflows app is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    note: "Blocks the whole Workflows app, not only AI-generated values. Requires the Teams Administrator role."
  - governs: "Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType UsersAndGroups -OperationType Add -Groups <group id>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    note: "Availability changes can take up to 24 hours to take effect. Governs the app, not the AI option within it."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:10:32"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned AI-generated field values in the Teams Workflows app, with the Workflows app controls that govern it today."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 43 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 33
  unconfirmed: 5
  contradicted: 5
  attempts: 1
  hash: "3b99c14d761ca49267d8b036e1ed7625"
---

## What's changing

Microsoft plans to let people who build workflows in Microsoft Teams use AI to fill in supported fields. Instead of picking the right dynamic content from earlier steps, the builder describes the value in natural language, and the roadmap item states that AI uses information from earlier steps in the workflow to generate the value when the workflow runs.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said which fields are supported, what the builder sees before saving, or whether the generated value can be reviewed before it is used.

People create flows in Teams from templates or from scratch in the Workflows app, and Learn states that any flow created from the Workflows app is located in the organisation's default environment.

The roadmap item is **In development**, targeted for **January CY2027** for General Availability, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud. No Message center post has been supplied for it.

## Why it matters

Today a workflow field holds either fixed text or dynamic content the builder chose, so its output is predictable. With this change a field can hold an instruction, and the actual value is written by AI each time the workflow runs, from whatever the earlier steps returned. Expect workflows that post to channels, send messages or update records to produce wording nobody approved, and expect support questions when a generated value is wrong or inconsistent between runs.

Microsoft has not stated whether the option appears for all workflow builders on arrival or needs an administrator to enable it, and no source says existing workflows change. The decision for service owners is whether the people who can use the Workflows app today should get AI-written values in unattended workflows, and that decision currently rests on who can use the app.

## Risk assessment

**Data exposure**
- The roadmap says AI reads information from earlier workflow steps to generate the value, so whatever those steps fetch (message text, list items, email content) is passed to the AI at run time.
- Generated values can land in channels and chats the workflow posts to, so content drawn from one source may be reworded into a wider audience than the builder intended.

**Security & identity**
- Which identity or connection the AI generation runs under is not yet published. Confirm it before workflow owners use the option in workflows that handle sensitive data.

**Autonomy & actions**
- The value is produced when the workflow runs, not when it is built, so an automated or scheduled workflow can act on AI-written text with no person reviewing it. Microsoft Learn documents no switch for this option at the time of writing (December 2026); the documented control is blocking or limiting the Workflows app.

**Change & support**
- Workflow owners will need to test generated values across realistic inputs; a value that is right in testing may differ on the next run. Help desks should expect reports of odd or incorrect automated posts.

## Cost and licensing

- **Licence:** the Learn page *Use flows in Microsoft Teams* states that there are no additional licensing requirements when you use Power Automate with Microsoft Teams. The roadmap item names no separate licence for AI-generated values.
- **Meter:** whether each AI-generated value consumes AI Builder credits, Copilot Credits or another meter is not yet published.
- **Caps:** no spending control specific to this feature is documented.
- **Indirect costs:** time for workflow owners to test and monitor generated values, and for help desks handling incorrect automated posts.

## Scope

- **Who:** people who build workflows in the Microsoft Teams Workflows app. Learn states the Workflows app must be enabled in the Microsoft Teams admin center for flow creation in Teams to work.
- **Where flows live:** flows created from the Workflows app are located in the organisation's default environment.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only. Learn separately states that the Workflows app isn't available in Microsoft 365 Government tenants.
- **Platforms:** Desktop and Mac, per the roadmap.
- **Roles:** managing apps in the Teams admin center requires the Teams Administrator role.
- **Supported fields:** not yet published.

## Governance guidance

### Before rollout
- Check whether the Workflows app is allowed and who it is available to in the Teams admin center (Teams apps > Manage apps), and decide whether that group should get AI-written values.
- Identify owners of automated and scheduled workflows that post to large channels, so they hear about the change before January CY2027.
- Watch Message center and the Power Automate in Teams documentation for the supported fields, any admin setting and any credit consumption.

### At rollout
- Ask workflow owners who adopt the option to test each AI-generated field with several real inputs before turning the workflow on.
- Limit Workflows app availability to specific users or groups through the app's Users and groups tab if you want a pilot.

### After rollout
- Ask the help desk to log reports of incorrect automated posts from workflows in the first weeks, and trace each to its workflow owner.
- Revisit the decision once Microsoft publishes licensing or a meter for AI-generated values.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for AI-generated workflow field values</strong><br><small>Tenant</small><br><small class="controls__note">No switch for this option is documented as of December 2026. Use the Workflows app controls below, which act on the whole app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Blocks the whole Workflows app, not only AI-generated values. Requires the Teams Administrator role.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>Group</small><br><small class="controls__note">Availability changes can take up to 24 hours to take effect. Governs the app, not the AI option within it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType UsersAndGroups -OperationType Add -Groups &lt;group id&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns AI-generated field values on or off separately (December 2026). The documented controls act on the whole Workflows app in Teams: Learn states the app must be enabled for flow creation in Teams to work, so blocking it removes more than the AI option. Managing apps in the Teams admin center requires the Teams Administrator role, and availability changes can take up to 24 hours to take effect.

## Open questions

- Which workflow fields support AI-generated values, and can the builder preview a generated value before saving? Watch the Power Automate in Teams documentation.
- Does each AI-generated value consume AI Builder credits, Copilot Credits or another meter, and against which licence? Watch Message center.
- Will there be a tenant or environment setting to turn this option off without blocking the Workflows app?
- Where is the information from earlier steps processed when the value is generated, and is any of it retained?
- Does the option also appear when the same flows are edited in Power Automate outside Teams?

<!-- rationale
risk: Medium. Values written by AI at run time go into unattended workflows without a person seeing them first, and Microsoft documents no switch for this option; the only documented control is the Workflows app itself.
cost: Low. Learn says Power Automate with Teams needs no additional licence; whether AI-generated values consume credits is not yet published, so the known cost is admin and support time.
impact: Medium. People who build workflows in the Teams Workflows app notice it, along with the channels and chats their workflows post into; other users see no change.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / command: Update-M365TeamsApp -Id <app id> -IsBlocked $true is the script to block the Workflows app. | Found: Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -IsBlocked $true Unblocks Bookings app (App ID 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b). | Fix: Replace the call with 'Update-M365TeamsApp -Id <app id> -IsBlocked <Boolean>' and add to the row note: 'The reference documents the Boolean app-state parameter but describes examples using both true and false as unblocking. Use the documented admin UI to block the app rather than treating either example as a verified blocking command.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps
- [contradicted, blocker] controls[2].note; Governance controls table; Governance controls / behaviour: App availability changes take up to 24 hours to take effect. | Found: It takes up to 24 hours for the availability changes to take effect. In rare cases, it might take up to six days for the changes to reflect in the client. | Fix: Replace each timing statement with 'App availability changes take up to 24 hours to take effect; in rare cases, changes can take up to six days to reflect in the client.' | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [contradicted, blocker] Why it matters / behaviour: Today a workflow field holds either fixed text or dynamic content chosen by the builder. | Found: Data is passed to scripts as static values, expressions, or dynamic content. | Fix: Remove 'Today a workflow field holds either fixed text or dynamic content the builder chose, so its output is predictable.' This source documents expressions as another input type, and no source establishes the claimed predictable output. | Source: https://learn.microsoft.com/office/dev/scripts/develop/power-automate-integration#data-transfer-in-flows-for-scripts
- [unsupported, major] Why it matters / behaviour: Existing workflow-field output is predictable because the builder chooses its content. | Found: Searched: Power Automate workflow input fields fixed text dynamic content expressions predictable output Teams. Read teams-app-create and expression-cookbook excerpts; none guarantees predictable field output. | Fix: Remove the first sentence of Why it matters, including 'so its output is predictable'.
- [unsupported, major] Risk assessment: Data exposure; Why it matters / behaviour: Whatever earlier steps fetch, including message text, list items and email content, is passed to AI at run time. | Found: Searched: Power Automate Teams AI workflow field values identity connection processing retention review approval runtime; "generate workflow field values" "AI" Teams. Read roadmap and teams-app-create; neither specifies all fetched data or these particular input categories. | Fix: Replace the Data exposure bullet with 'The roadmap says AI uses information available from earlier workflow steps to generate values at run time. Confirm which earlier-step data is supplied before using the option with sensitive information.' Replace 'from whatever the earlier steps returned' in Why it matters with 'using information available from earlier steps, according to the roadmap'.
- [unsupported, major] Risk assessment: Data exposure; rationale: impact / behaviour: This feature's generated values can be used in workflow posts to channels and chats. | Found: Searched: "Teams" "workflow" "AI-generated" "fields"; Teams Workflows generate workflow field values AI supported fields runtime preview default admin switch 582564. Read teams-app-create; general Teams posting examples do not identify this option's supported fields. | Fix: Replace the second Data exposure bullet with 'If message fields support the option, assess the risk of generated content reaching a wider audience than intended.' Replace 'along with the channels and chats their workflows post into' in the impact rationale with 'with potential effects on recipients depending on which fields Microsoft supports'.
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: Automated or scheduled workflows can use this feature's AI-written text without anyone reviewing it first. | Found: Searched: Power Automate Teams AI workflow field values identity connection processing retention review approval runtime. Read roadmap, teams-app-create and the Run a prompt human-review excerpt; none states this option's review behavior. | Fix: Replace 'so an automated or scheduled workflow can act on AI-written text with no person reviewing it' with 'confirm whether generated values can be reviewed before downstream actions use them'. Replace the first clause of the risk rationale with 'Medium. The roadmap plans AI-generated values at run time; confirm review behaviour before using them in unattended workflows'.
- [contradicted, blocker] summary; front matter: licensing.model / consistency: The summary's statement that licensing is not yet published agrees with the included licensing model and product-level licence statement. | Found: Summary: 'Licensing, default and admin switch are not yet published'; licensing.model: 'included'; notes: 'Microsoft Learn states there are no additional licensing requirements when you use Power Automate with Microsoft Teams.' | Fix: Replace 'Licensing, default and admin switch are not yet published' in the summary with 'Feature-specific metering, default and admin switch are not yet published'. Keep the supported product-level licensing statement.
- [contradicted, blocker] rationale: risk; Why it matters; Risk assessment: Autonomy & actions / applicability: The Workflows app itself is the only documented control governing these workflows. | Found: It queries all data policies in your tenant and finds the applicable environments that are in scope. It recurses every environment and find Power Automate flows which are in violation of applicable policy | Fix: Replace 'the only documented control is the Workflows app itself' in the risk rationale with 'the documented app-access controls below act on the whole Workflows app, not this option separately'. Replace 'that decision currently rests on who can use the app' with 'the app-access decision can be managed through Workflows app availability'. Do not describe app availability as the only governance control: Microsoft also documents data policies governing Power Automate flows. | Source: https://learn.microsoft.com/power-platform/admin/identify-blocked-flows-data-policies
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Scope: Roles; Governance controls / role: Managing apps in the Teams admin center requires the Teams Administrator role. | Found: To use Teams admin center, you must have a Teams Administrator role. Some admins with a higher privilege role can accomplish agent and app governance tasks but we recommend using the lower privilege role where possible. | Fix: Replace the role wording in the note and prose with 'Microsoft recommends the Teams Administrator role; some administrators with higher-privilege roles can also manage apps.' | Source: https://learn.microsoft.com/microsoftteams/manage-apps
- [unsupported, minor] rationale: impact / default: Other users see no change. | Found: Searched: Teams Workflows generate workflow field values AI supported fields runtime preview default admin switch 582564. Read roadmap and teams-app-create; no source states that other users see no change. | Fix: Remove '; other users see no change' from the impact rationale. The briefing already correctly states that the arrival default and supported fields are not published.
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance: Before rollout / behaviour: Flows managed through the Teams Workflows app can be automated or scheduled. | Found: Type: Shows the type of flow. Flows can be Automated, Instant, or Scheduled. | Fix: Add 'Manage flows in Microsoft Teams' at https://learn.microsoft.com/power-automate/teams/teams-app-home to sources to support the references to automated and scheduled workflows. | Source: https://learn.microsoft.com/power-automate/teams/teams-app-home
-->
