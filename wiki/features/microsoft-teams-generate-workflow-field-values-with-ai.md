---
title: "Microsoft Teams: generate workflow field values with AI in the Workflows app"
slug: "microsoft-teams-generate-workflow-field-values-with-ai"
roadmapId: 582564
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to let people building workflows in Teams describe a field's value in plain language and have AI generate it at run time. The default, any admin switch and metering are not yet published; review who can use the Workflows app."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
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
  - title: "Overview of licensing (AI Builder)"
    url: "https://learn.microsoft.com/ai-builder/administer-licensing"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Whether the Workflows app is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    kind: "learn"
videos: []
related: ["m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","microsoft-teams-add-multiple-steps-when-building-a-workflow-from-scratch","microsoft-teams-ai-workflows-in-workflows-app","app-management","m365-copilot-add-m365-copilot-to-teams-workflows"]
controls:
  - governs: "Tenant-wide switch for AI-generated workflow field values"
    scope: "tenant"
    ui: null
    api: null
    note: "No switch for this option is documented as of December 2026. The Workflows app controls below act on the whole app."
  - governs: "Whether the Workflows app is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    note: "Acts on the whole Workflows app. The reference's examples describe both true and false as unblocking; use the admin UI to block the app rather than relying on either example."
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
    note: "Uses app centric management. Changes take up to 24 hours; in rare cases up to six days to reflect in the client. Governs the app, not the AI option within it."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned AI-generated field values in the Teams Workflows app, with the Workflows app controls that govern it today."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 43 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Workflows app block command, the availability timing (up to six days in rare cases), the admin role wording, the summary's licensing wording, and narrowed unsupported claims about data passed to AI, review and posting."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Added that the Users and groups availability route requires app-centric management, and how non-migrated and migrated tenants allow the Workflows app."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Microsoft 365 admin center route to Integrated apps (Show all > Settings > Integrated apps) and cited the page that gives it."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-08"
    note: "Roadmap now lists Web alongside Desktop and Mac; re-checked the Workflows app controls and added the AI Builder premium-flow rule as context for the unpublished meter."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "69c164f5a3c604d712e791cbf042ea8f"
---

## What's changing

Microsoft plans to let people who build workflows in Microsoft Teams use AI to fill in supported fields. Instead of picking the right dynamic content from earlier steps, the builder describes the value in natural language, and the roadmap item states that AI uses information available from earlier steps in the workflow to generate the value when the workflow runs.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said which fields are supported, what the builder sees before saving, or whether a generated value can be reviewed before it is used.

People create flows in Teams from a template or from scratch in the Workflows app; building from scratch opens the full Power Automate designer inside Teams. Learn states that any flow created from the Workflows app is located in the organisation's default environment.

The roadmap item is **In development**, targeted for **January CY2027** for General Availability, on Desktop, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud. No Message center post has been supplied for it.

## Why it matters

With this change a field can hold an instruction, and the actual value is written by AI each time the workflow runs, according to the roadmap. Expect workflows that post to channels, send messages or update records to produce wording nobody approved word for word, and expect support questions when a generated value is wrong or differs between runs.

Microsoft has not stated whether the option appears for all workflow builders on arrival or needs an administrator to enable it, and no source says existing workflows change. The decision for service owners is whether the people who can use the Workflows app today should get AI-written values in unattended workflows; the controls documented today manage access to the whole Workflows app.

## Risk assessment

**Data exposure**
- The roadmap says AI uses information available from earlier workflow steps to generate values at run time. Confirm which earlier-step data is supplied to the AI before workflow owners use the option with sensitive information.
- If message fields support the option, generated content could reach a channel or chat audience before anyone reads it.

**Security & identity**
- Microsoft has not published which identity or connection the AI generation runs under. Confirm it before the option is used in workflows that handle sensitive data.

**Autonomy & actions**
- The value is produced when the workflow runs, not when it is built, so confirm whether generated values can be reviewed before later actions use them. Microsoft Learn documents no switch for this option at the time of writing (December 2026); the documented controls block or limit the whole Workflows app.

**Change & support**
- Workflow owners will need to test generated values across realistic inputs, because a value that is right in testing may differ on the next run. Help desks should expect reports of odd or incorrect automated posts.

## Cost and licensing

- **Licence:** the Learn page *Use flows in Microsoft Teams* states that there are no additional licensing requirements when you use Power Automate with Microsoft Teams. The roadmap item names no separate licence for AI-generated values.
- **Meter:** whether each AI-generated value consumes AI Builder credits, Copilot Credits or another meter is not yet published. For comparison, Microsoft's AI Builder licensing page states that a Power Automate flow that uses any AI Builder action is a premium flow and requires Power Automate premium licensing; Microsoft has not said whether this option is delivered as an AI Builder action.
- **Caps:** Microsoft documents no spending control specific to this feature at the time of writing.
- **Indirect costs:** time for workflow owners to test and monitor generated values, and for help desks handling incorrect automated posts.

## Scope

- **Who:** people who build workflows in the Microsoft Teams Workflows app. Learn states the Workflows app must be enabled in the Microsoft Teams admin center for flow creation in Teams to work.
- **Where flows live:** flows created from the Workflows app are located in the organisation's default environment.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only. Learn separately states that the Workflows app isn't available in Microsoft 365 Government tenants.
- **Platforms:** Desktop, Mac and Web, per the roadmap.
- **Roles:** the Teams admin center page states that you must have a Teams Administrator role to use it; some admins with a higher privilege role can also do app governance tasks, and Microsoft recommends the lower privilege role where possible.
- **Supported fields:** not yet published.

## Governance guidance

### Before rollout
- Check whether the Workflows app is allowed and who it is available to in the Teams admin center (Teams apps > Manage apps), and decide whether that group should get AI-written values.
- Identify owners of automated and scheduled workflows that post to large channels, so they hear about the change before January CY2027.
- Watch Message center and the Power Automate in Teams documentation for the supported fields, any admin setting and any credit consumption.

### At rollout
- Ask workflow owners who adopt the option to test each AI-generated field with several real inputs before turning the workflow on.
- Limit Workflows app availability to specific users or groups through the app's Users and groups tab if you want a pilot; this route uses app centric management.

### After rollout
- Ask the help desk to log reports of incorrect automated posts from workflows in the first weeks, and trace each to its workflow owner.
- Revisit the decision once Microsoft publishes licensing, a meter or an admin setting for AI-generated values.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for AI-generated workflow field values</strong><br><small>Tenant</small><br><small class="controls__note">No switch for this option is documented as of December 2026. The Workflows app controls below act on the whole app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Acts on the whole Workflows app. The reference's examples describe both true and false as unblocking; use the admin UI to block the app rather than relying on either example.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>Group</small><br><small class="controls__note">Uses app centric management. Changes take up to 24 hours; in rare cases up to six days to reflect in the client. Governs the app, not the AI option within it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType UsersAndGroups -OperationType Add -Groups &lt;group id&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns AI-generated field values on or off separately (December 2026). The documented app controls act on the whole Workflows app in Teams: Learn states the app must be enabled for flow creation in Teams to work, so blocking it removes more than the AI option. App availability changes take up to 24 hours to take effect; in rare cases, changes can take up to six days to reflect in the client.

If your organisation isn't migrated to unified app management, the Teams admin center page says to allow or block an app in the Teams admin center and under the **Integrated apps** page in the Microsoft 365 admin center; migrated organisations can use either admin centre. See [/concepts/app-management/](/concepts/app-management/).

## Open questions

- Which workflow fields support AI-generated values, and can the builder preview a generated value before saving? Watch the Power Automate in Teams documentation.
- Does each AI-generated value consume AI Builder credits, Copilot Credits or another meter, and does using it make a flow premium? Watch Message center.
- Will there be a tenant or environment setting to turn this option off without blocking the Workflows app?
- Where is the information from earlier steps processed when the value is generated, and is any of it retained?
- Does the option also appear when the same flows are edited in Power Automate outside Teams?

<!-- rationale
risk: Medium. The roadmap plans values written by AI each time a workflow runs, from earlier-step data; Microsoft documents no switch for this option, only controls that act on the whole Workflows app.
cost: Low. Learn says Power Automate with Teams has no additional licensing requirements; whether AI-generated values consume credits is not yet published, so the known cost is admin and support time.
impact: Medium. People who build workflows in the Teams Workflows app notice it first; recipients of their workflows' posts and messages may see AI-written content, depending on which fields Microsoft supports.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Meter / licensing: The cited AI Builder licensing overview says a flow using any AI Builder action is a premium flow. | Found: A Power Automate flow that uses any AI Builder action is a premium flow. | Fix: Remove the comparison sentence beginning 'For comparison'. Its cited overview supports it, but https://learn.microsoft.com/ai-builder/credit-management says: 'In Power Automate, adding an AI Builder action to a flow doesn't transform it into a premium flow.' The Microsoft pages disagree; removing the comparison avoids presenting only one side. | Source: https://learn.microsoft.com/ai-builder/administer-licensing
-->
