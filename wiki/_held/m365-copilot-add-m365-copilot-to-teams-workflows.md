---
title: "Microsoft Teams: Microsoft 365 Copilot steps in Teams workflows, with optional human review"
slug: "m365-copilot-add-m365-copilot-to-teams-workflows"
roadmapId: 582104
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let Teams workflows use Microsoft 365 Copilot to summarise, generate and transform content, with optional human review steps. Target January CY2027. Default and licensing for this item are not yet published; review Workflows app access now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "per-user"
  notes: "For the Workflows app's AI workflow templates, Learn states the user must be assigned a Microsoft 365 Copilot licence with the Microsoft Copilot with graph-grounded chat app. Licensing specific to the custom workflows and review steps in this item is not yet published."
audiences: ["m365-admin","power-platform-admin","service-owner","compliance"]
tags: ["m365-copilot","teams-workflows","teams","power-platform","data-policies","app-management","human-in-the-loop","licensing","data-residency"]
sources:
  - title: "Microsoft 365 Roadmap 582104"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582104"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft 365 environment for recurring Copilot prompts"
    url: "https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts"
    kind: "learn"
  - title: "Create flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/teams-app-create"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Whether the Workflows app is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","app-management","data-policies","licensing","conditional-access"]
controls:
  - governs: "Whether the Workflows app is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Whole Workflows app, all flows in it. Teams Administrator role. Release notes say AI Workflows (500379) access is controlled through Teams app management."
  - governs: "Which users and groups the Workflows app is available to"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -AppAssignmentType UsersandGroups -OperationType Add -Users <user IDs>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Availability changes can take up to 24 hours. Covers the whole Workflows app, not Copilot steps alone."
  - governs: "Which users hold a Microsoft 365 Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Learn requires this licence for provisioning in the Microsoft 365 environment used by AI workflow templates; not a switch for this item alone."
  - governs: "Separate setting for Copilot steps in Teams workflows"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting separate from Workflows app management is documented at the time of writing (December 2026)."
  - governs: "Tenant or custom data policies on the Microsoft 365 environment"
    scope: "environment"
    ui: null
    api: null
    note: "For AI workflow templates. Learn states the environment has a fixed data policy and tenant or environment-level policies don't apply to it."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:10:39"
changes:
  - date: "2026-12-05"
    note: "New briefing: Microsoft 365 Copilot steps planned for Teams workflows, with the Workflows app, licence and environment controls Learn documents today."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "5a0565f00e562f1c93bb507a4182243b"
---

## What's changing

Microsoft plans to add Microsoft 365 Copilot to workflows in Microsoft Teams. The roadmap item states that users will be able to start from prebuilt templates or build custom workflows that use Copilot to summarise information, generate content and transform data, and to include human review steps when needed. Microsoft Learn does not yet describe this item, so what follows about its behaviour is the roadmap's description.

It builds on two things Learn already documents. The Workflows app in Teams creates flows from a template or from scratch, and flows created in it are always created in the organisation's default Power Platform environment. Separately, the Microsoft 365 Copilot release notes for November 4, 2026 describe **AI Workflows in Workflows app** (roadmap item 500379) as Copilot-powered scheduled prompts, controlled through Teams app management settings and "off by default unless the Workflows app is enabled". Learn's page on the Microsoft 365 environment for recurring Copilot prompts lists AI workflow templates from the Workflows app among the features that run there. Microsoft has not said whether the custom workflows in this item run in that environment or in the default environment.

The roadmap record lists the item as **In development**, targeted for general availability in January CY2027, in Worldwide (Standard Multi-Tenant) only, on Android, Desktop, iOS and Mac. Microsoft has not stated what happens on arrival for this item.

## Why it matters

This puts Copilot's output into automated processes in Teams, and the roadmap presents human review as a step added when needed rather than a fixed gate. The governance question is less whether Copilot is allowed than which environment and which data policy cover each workflow. For the existing AI workflow templates, Learn says the Microsoft 365 environment has a fixed data policy that tenant-level and environment-level policies do not touch, so a tenant's own Power Platform data policies would not shape those runs.

Microsoft has not stated whether this item is on by default. Until it does, treat access to the Workflows app in the Teams admin center and Microsoft 365 Copilot licence assignment as the levers Learn documents today, and check them before January CY2027.

## Risk assessment

**Data exposure**
- For AI workflow templates, the Microsoft 365 environment's fixed data policy blocks all connectors except Microsoft 365 Copilot actions, Microsoft Teams and Outlook (Office 365 Outlook); tenant and environment data policies do not apply and custom ones cannot be added. Whether this item's custom workflows run there is not yet documented.
- The environment is created in the region closest to the default region of the Microsoft Entra tenant, which matters where data residency commitments are tight.

**Security & identity**
- Learn states that if Conditional Access policies target Teams and Power Automate individually with differing requirements, users see an authentication error when they view or run flows from Teams.
- In the Microsoft 365 environment, users get the **Microsoft 365 Copilot Actions Access** role, not **Environment Maker**, and cannot create, execute or share connections. Whose identity Copilot steps use in custom workflows is not yet documented.

**Autonomy & actions**
- The roadmap item describes human review steps to include "when needed". Microsoft has not said whether any Copilot step requires review, or which actions a Copilot step may trigger without one.

**Change & support**
- Learn ties the existing AI workflow templates to a Microsoft 365 Copilot licence, so plan communication for Workflows app users who do not hold one.

## Cost and licensing

**Licence.** Learn's page on the Microsoft 365 environment for recurring Copilot prompts states that the user must be assigned a Microsoft 365 Copilot licence with the Microsoft Copilot with graph-grounded chat app to be provisioned in that environment, which runs the Workflows app's AI workflow templates. Licensing specific to this item's custom workflows and review steps is not yet published.

**Meter.** No meter, price or credit rate for Copilot steps in Teams workflows is published at the time of writing (December 2026).

**Indirect costs.** Storage used by the Microsoft 365 environment is excluded from the tenant's Power Platform capacity calculations, according to the same page. Expect admin time on licence assignment and user communication.

## Scope

- **Users:** the roadmap does not say which users; for the existing AI workflow templates Learn requires a Microsoft 365 Copilot licence.
- **Roles:** the Teams Administrator role manages apps in the Teams admin center.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Platforms:** Android, Desktop, iOS and Mac.
- **Prerequisite:** Learn states the Workflows app must be enabled in the Teams admin center for flows to be created in Teams.
- **Rollout:** general availability targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- Check whether the Workflows app is allowed and to whom it is available in the Teams admin center (Teams apps > Manage apps).
- Confirm which users hold Microsoft 365 Copilot licences, since Learn ties the existing AI workflow templates to that licence.
- Brief the data protection team that, for AI workflow templates, tenant data policies do not apply to the Microsoft 365 environment and its fixed policy allows Copilot actions, Teams and Outlook.

### At rollout
- Watch Message center for a post on roadmap item 582104 that states the default and the licence.
- Ask owners of workflows that post to shared channels or send mail to add a human review step before the Copilot output leaves the workflow.

### After rollout
- Look in the Power Platform admin center for the environment named Microsoft 365 and confirm whether custom workflows with Copilot steps run there or in the default environment.
- Narrow the Workflows app's availability to specific users or groups if Copilot workflows reach channels you did not intend.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Whole Workflows app, all flows in it. Teams Administrator role. Release notes say AI Workflows (500379) access is controlled through Teams app management.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups the Workflows app is available to</strong><br><small>User</small><br><small class="controls__note">Availability changes can take up to 24 hours. Covers the whole Workflows app, not Copilot steps alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType UsersandGroups -OperationType Add -Users &lt;user IDs&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence</strong><br><small>User</small><br><small class="controls__note">Learn requires this licence for provisioning in the Microsoft 365 environment used by AI workflow templates; not a switch for this item alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate setting for Copilot steps in Teams workflows</strong><br><small>Tenant</small><br><small class="controls__note">No setting separate from Workflows app management is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or custom data policies on the Microsoft 365 environment</strong><br><small>Environment</small><br><small class="controls__note">For AI workflow templates. Learn states the environment has a fixed data policy and tenant or environment-level policies don't apply to it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Teams admin center needs the Teams Administrator role. Blocking the Workflows app or narrowing its availability affects every flow in it, not only Copilot steps; Learn's release notes say access to AI Workflows (item 500379) is controlled through Teams app management settings. The Update-M365TeamsApp reference describes its `-IsBlocked $true` example as unblocking an app, so test the value before scripting a block. Licence assignment decides who can be provisioned in the Microsoft 365 environment; it is not a switch for this item alone. Admins can delete that environment in the Power Platform admin center, but Learn says it is recreated when the feature is used again.

## Open questions

- Do custom workflows with Copilot steps run in the Microsoft 365 environment with its fixed data policy, or in the default environment where tenant data policies apply? Watch the Learn page for recurring Copilot prompts.
- Is this item on by default for users who can use the Workflows app, or does an admin enable it? Watch Message center.
- Does a Copilot step in a custom workflow need a Microsoft 365 Copilot licence for the workflow owner, each run, or each recipient, and is anything metered?
- Whose identity does a Copilot step use when a workflow runs on a schedule or a trigger?
- Will there be a setting for Copilot in workflows separate from blocking the whole Workflows app?

<!-- rationale
risk: Medium. Copilot steps can run inside automated workflows; for the existing AI workflow templates, Learn says tenant and environment data policies do not apply to the environment they run in, and the roadmap makes human review optional.
cost: Medium. Learn requires a Microsoft 365 Copilot licence for users of the Workflows app's existing AI workflow templates; licensing or any meter specific to this item is not yet published.
impact: Medium. Users of the Teams Workflows app who hold Microsoft 365 Copilot licences notice it, along with the people and channels their workflows post to.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls / admin-path: Teams apps > Manage apps > app > Allow or Block is sufficient to allow or block the app for the organisation. | Found: If your organization isn't migrated to unified app management, allow or block the agent or app in Teams admin center and under the Integrated apps page in Microsoft 365 admin center. | Fix: Keep the documented Teams path, but add to controls[0].note and the governance prose: 'If the organisation is not migrated to unified app management, allow or block the app in both Teams admin center and Microsoft 365 admin center > Integrated apps; migrated organisations can use either admin center.' Cite https://learn.microsoft.com/microsoftteams/manage-apps. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The availability path is Teams apps > Manage apps > app > Users and groups > Availability > Edit availability > Available to. | Found: Select the Users and groups tab. Under Select to manage who this app is installed for or available to in your organization, select Availability. Select Edit availability. Select the required option from Available to menu. | Fix: Use 'Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to'. The omitted text is a heading, not a selectable intermediate step. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [supported, minor] Risk assessment: Security & identity / role: Users are not given Environment Maker permissions in the Microsoft 365 environment. | Found: By default, users aren't given Environment Maker permissions. | Fix: Replace 'not Environment Maker' with 'and are not given Environment Maker permissions by default' to retain the source's qualification. | Source: https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts
- [supported, minor] controls[1].note / behaviour: App availability changes can take up to 24 hours. | Found: It takes up to 24 hours for the availability changes to take effect. In rare cases, it might take up to six days for the changes to reflect in the client. | Fix: Append 'In rare cases, changes can take up to six days to appear in the client.' to controls[1].note and its rendered copy. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist asks for environment inspection, but the controls table does not cover that task. | Found: Checklist: 'Look in the Power Platform admin center for the environment named Microsoft 365'. Table: app blocking, app availability, licence assignment, separate Copilot setting and custom data policies; no environment inventory control. | Fix: Remove the 'Look in the Power Platform admin center...' checklist bullet; retain the environment-location question in Open questions. Do not add a control row.
-->
