---
title: "Microsoft 365: AI workflows in the Teams Workflows app and SharePoint document libraries"
slug: "m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries"
roadmapId: 499420
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Microsoft plans AI-powered workflow templates that users build in the Teams Workflows app and SharePoint libraries. Status is In development; no admin switch, licence or default is documented yet, so review existing Workflows app and data policy settings."
status: "in-development"
releasePhase: ["General Availability","Preview","Targeted Release"]
clouds: ["GCC","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "October CY2025"
previewDate: "September CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for AI workflows. The AI Builder licensing page says a Power Automate flow that uses any AI Builder action is a premium flow, but Microsoft has not said whether AI workflows use AI Builder actions."
audiences: ["m365-admin","power-platform-admin","service-owner","finops"]
tags: ["teams-workflows","power-automate","sharepoint","teams","automation","data-policies","app-management","gcc","dod"]
sources:
  - title: "Microsoft 365 Roadmap 499420"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499420"
    kind: "roadmap"
  - title: "Create flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/teams-app-create"
    kind: "learn"
  - title: "Install the Workflows app in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/install-teams-app"
    kind: "learn"
  - title: "Automate workflows in a SharePoint document library"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Secure the default environment"
    url: "https://learn.microsoft.com/power-platform/guidance/adoption/secure-default-environment"
    kind: "learn"
  - title: "Overview of licensing"
    url: "https://learn.microsoft.com/ai-builder/administer-licensing"
    kind: "learn"
  - title: "Whether the Workflows app is available in Teams (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Workflows app is available in Teams (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    kind: "learn"
  - title: "Which connectors flows in the default environment may combine (Power Platform admin center)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    kind: "learn"
  - title: "Which connectors flows in the default environment may combine (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest"
    kind: "learn"
videos: []
related: ["app-management","connectors"]
controls:
  - governs: "Tenant-wide switch for AI workflows in Teams and SharePoint"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap says admins can enable the feature; no setting is documented on Learn at the time of writing (December 2026)."
  - governs: "Whether the Workflows app is available in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app ID> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    note: "Governs the whole Workflows app, not AI workflows alone, and not SharePoint libraries. Teams Administrator role."
  - governs: "Which connectors flows in the default environment may combine"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Data policy > New Policy > Assign connectors"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    api:
      kind: "powershell"
      call: "New-DlpPolicy -NewPolicy $NewPolicy"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest"
    note: "Applies to flows in the environments in the policy's scope. Microsoft has not said whether AI workflows are stored as such flows. Environment Admin or Power Platform admin."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-09-18T23:15:06"
changes:
  - date: "2026-12-03"
    note: "New briefing: AI workflows planned for the Teams Workflows app and SharePoint libraries, with the app and default-environment controls available today."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 39
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "e32afd12b166400cd84b710f5e9f46c4"
---

## What's changing

Microsoft plans to add AI workflows to the Workflows app in Microsoft Teams and to SharePoint document libraries. The roadmap item states that users will be able to build custom AI-powered templates to automate complex tasks, and that admins can enable the feature. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The Workflows app is the Teams app formerly called Power Automate. Learn documents that flows created from within it are always created in the organisation's default Power Platform environment, and that the app must be enabled in the Teams admin center for this to work. On the SharePoint side, Learn documents a Copilot in SharePoint quick action that sets up rules in a document library from a natural-language description; Microsoft has not said whether that experience is part of this roadmap item.

The roadmap record lists the item as **In development**, with preview targeted for September CY2025 and general availability for October CY2025, both now past. Release phases listed are General Availability, Preview and Targeted Release, on Desktop, Mac and Web. Microsoft has not stated what happens on arrival: whether AI workflows are off until an admin enables them or available by default.

## Why it matters

If AI workflows are built the way other Workflows app flows are, they will land in the default environment, which all employees can reach, and act on Teams and SharePoint content under the builder's connections. The governance that matters is therefore the governance you already have, or lack, for that environment: a tenant with no data policy on the default environment gives these workflows the same freedom as any other flow there.

Microsoft has not stated what happens if nobody acts. The roadmap says admins can enable the feature, but no switch is documented, so plan on checking the Workflows app's status in the Teams admin center and the default environment's data policy now, and watch for the setting when Learn documents it.

## Risk assessment

**Data exposure**
- Flows created in the Workflows app run in the default environment; a data policy there decides which connectors a flow can combine with SharePoint and Teams. Microsoft has not said whether AI workflows are stored as such flows.
- What data the AI step reads, and where it is processed, is not yet documented.

**Security & identity**
- Learn states that if Conditional Access policies target individual apps with differing requirements, users see an authentication error when they view or run flows from Teams. Align Teams and Power Automate requirements before users build AI workflows.
- Which identity an AI workflow runs under is not yet documented.

**Autonomy & actions**
- The roadmap describes automating complex tasks; which actions an AI workflow may take without a person approving is not yet documented.

**Change & support**
- The record's target dates have passed while the status remains In development, so expect a Message center post before rollout and plan support for users building templates in two places.

## Cost and licensing

Licensing for AI workflows is **not yet published**. Learn lists, as the Workflows app's prerequisite, an account with access to Microsoft Teams.

The AI Builder licensing page (Overview of licensing) states that in Power Apps and Power Automate, AI Builder features consume either AI Builder credits or Copilot Credits, and that a Power Automate flow using any AI Builder action is a premium flow requiring Power Automate premium licensing. Microsoft has not said whether AI workflows use AI Builder actions, so treat that as a possible meter and licence to confirm, not as the feature's pricing.

Indirect costs are admin time to review the Workflows app's status and the default environment's data policy, and support for users.

## Scope

- **Surfaces:** the Workflows app in Microsoft Teams and SharePoint document libraries, per the roadmap.
- **Platforms:** Desktop, Mac and Web.
- **Clouds:** the record lists GCC and DoD.
- **Release phases:** General Availability, Preview and Targeted Release.
- **Environment:** Workflows app flows are created in the organisation's default environment.
- **Roles:** managing apps in the Teams admin center needs the Teams Administrator role; creating or editing data policies needs Environment Admin or Power Platform admin permissions.
- **Who gets it, and whether admins must enable it:** not yet documented.

## Governance guidance

### Before rollout
- Check the Workflows app's status in the Teams admin center (Teams apps > Manage apps) and decide whether it should stay allowed.
- Confirm a data policy covers the default environment in the Power Platform admin center, since Workflows app flows are created there.
- Align Conditional Access requirements for Teams and Power Automate so flows run from Teams do not fail authentication.

### At rollout
- Watch Message center for the admin setting the roadmap says will enable AI workflows, and record its default.
- Confirm, once Learn publishes it, whether AI workflows use AI Builder actions and so need premium licensing or consume credits.

### After rollout
- Review new flows in the default environment for AI workflows that combine SharePoint or Teams data with connectors outside your business data group.
- Revisit the Workflows app's status if usage outgrows your support model.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for AI workflows in Teams and SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap says admins can enable the feature; no setting is documented on Learn at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Workflows app is available in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Governs the whole Workflows app, not AI workflows alone, and not SharePoint libraries. Teams Administrator role.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app ID&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which connectors flows in the default environment may combine</strong><br><small>Environment</small><br><small class="controls__note">Applies to flows in the environments in the policy's scope. Microsoft has not said whether AI workflows are stored as such flows. Environment Admin or Power Platform admin.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Data policy › New Policy › Assign connectors <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpPolicy -NewPolicy $NewPolicy</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roadmap says admins can enable AI workflows, but Microsoft Learn documents no setting for it at the time of writing (December 2026). Until it does, the documented controls govern the Workflows app as a whole and the default environment it writes to, not AI workflows specifically. Blocking the Workflows app needs the Teams Administrator role; data policies need Environment Admin or Power Platform admin permissions. No control is documented for the SharePoint document library side of this feature.

## Open questions

- Where is the admin setting that enables AI workflows, and is the feature off or on before an admin acts? Watch Message center and the Workflows app pages on Learn.
- Are AI workflows saved as Power Automate cloud flows in the default environment, so that its data policy applies?
- Do AI workflows use AI Builder actions, making them premium flows that consume AI Builder credits or Copilot Credits?
- Is the SharePoint side the Copilot in SharePoint rules experience already documented, or something new, and does it need a Microsoft 365 Copilot licence?
- With the October CY2025 target passed and the status still In development, when will the item ship?

<!-- rationale
risk: Medium. Flows created in the Workflows app run in the default environment, which every employee can reach; the app block and data policies cover that, but no control specific to AI workflows is documented.
cost: Low. The only cost shown is admin time. Licensing for AI workflows is not yet published, although AI Builder actions in Power Automate flows are premium and consume credits.
impact: Medium. Users who build automations in Teams or SharePoint libraries notice it; nothing in the record says other users' experience changes.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: If AI workflows are built like other Workflows app flows, they act on Teams and SharePoint content under the builder's connections. | Found: Searched: '"AI workflows" "Teams" "identity" "data"', '"AI workflows" "Workflows app" data processing identity approval connectors'. Read Teams flow creation and release-note passages; neither establishes this item's execution identity or connection ownership. | Fix: Remove 'and act on Teams and SharePoint content under the builder's connections' from the first paragraph of Why it matters. Retain the explicit open question about execution identity instead of proposing a mechanism.
- [contradicted, blocker] controls[1].api; Governance controls table / command: Update-M365TeamsApp -Id <app ID> -IsBlocked $true is the automation to block the app. | Found: PS C:\> Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -IsBlocked $true Unblocks Bookings app (App ID 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b). | Fix: Replace the call with 'Update-M365TeamsApp -Id <app ID> -IsBlocked <Boolean>' and add to the row note: 'The reference documents -IsBlocked as app state but describes its $true example as unblocking; do not use that example as a verified blocking value.' Do not substitute $false as a blocking value: the reference does not establish that either. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps
- [unsupported, blocker] controls[2].api; Governance controls table / command: New-DlpPolicy -NewPolicy $NewPolicy is the documented operation for configuring which connectors may be combined. | Found: Searched: 'New-DlpPolicy NewPolicy connectorGroups classification policy definition', '"New-DlpPolicy" "connectorGroups"'. Opened New-DlpPolicy and Add-ConnectorsToPolicy references. The former documents policy creation, without documenting connector-group settings in NewPolicy. | Fix: Replace the call with 'Add-ConnectorsToPolicy -PolicyName <policy GUID> -Connectors <connector objects> -Classification Confidential' and its docs URL with https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest. Add to the note: 'Confidential places the specified connectors in the Business group; connector objects require id, type and name.' This reference explicitly documents moving connectors between groups.
- [contradicted, blocker] controls[2].note; Scope: Roles; Governance controls / role: Environment Admin or Power Platform admin permissions suffice for creating or editing data policies without further qualification. | Found: To follow the steps for environment-level policies, you need to have Power Apps Environment Admin permissions. For environments with a Dataverse database, you need to be assigned the System Administrator role instead. | Fix: Replace each data-policy role statement with: 'Tenant-level policies require Power Platform Administrator. Environment-level policies require Power Apps Environment Admin, or System Administrator instead for environments with a Dataverse database. Environment admins cannot edit policies created by the tenant admin.' Cite https://learn.microsoft.com/power-platform/admin/prevent-data-loss. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [contradicted, blocker] Governance guidance: Before rollout; Scope; rationale: risk / applicability: The current Workflows app and its default-environment guidance can be used without a cloud qualification for the GCC/DoD audience listed for this item. | Found: The Workflows app isn't available in Microsoft 365 Government tenants. | Fix: Add to Scope: 'The roadmap lists GCC and DoD, but the Workflows installation page says the app is unavailable in Microsoft 365 Government tenants. The present app-management and app-flow guidance below must not be assumed usable in those clouds.' Qualify the Teams-app/default-environment checklist and risk rationale with 'Where the Workflows app is available'. Retain the roadmap cloud fields unchanged. | Source: https://learn.microsoft.com/power-automate/teams/install-teams-app
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Microsoft Learn does not describe this feature yet / absence: Learn has no description specifically identified with this roadmap item. | Found: Searched: '"499420"', '"AI workflows" "Workflows app"'. Opened Teams creation/install pages and Copilot release notes. The latter describe AI Workflows under 500379, not 499420; no explicit association with this item was found. | Fix: Replace the blanket documentation claim with: 'Learn describes AI Workflows in Teams in its November 4, 2026 Copilot release notes under roadmap item 500379; it does not explicitly identify that release as this GCC/DoD item.' Cite https://learn.microsoft.com/microsoft-365/copilot/release-notes#november-4,-2026. Do not transfer that other item's release status to this record.
- [supported, minor] controls[0]; summary; Why it matters; Governance controls; rationale: risk / absence: No separate tenant-wide AI-workflows switch explicitly associated with item 499420 is documented. | Found: Searched: '"AI workflows" admin setting PowerShell Microsoft Graph SharePoint tenant enable', '"AI workflows" "Workflows app"'. Read Teams app management, command references and release notes; found app-management access for 500379, no separate switch for 499420. | Fix: Narrow the row note and repeated blanket statements to: 'No separate tenant-wide switch explicitly associated with roadmap item 499420 was found as of December 2026. Learn describes Teams AI Workflows access through Teams app management under item 500379; its relationship to this GCC/DoD item is not explicit.' Cite https://learn.microsoft.com/microsoft-365/copilot/release-notes#november-4,-2026.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The cited licensing overview says a flow using any AI Builder action is premium and requires Power Automate premium licensing. | Found: A Power Automate flow that uses any AI Builder action is a premium flow. It requires Power Automate premium licensing. | Fix: Keep the attribution to the licensing overview, but add: 'Microsoft's AI Builder credits page says instead that adding an AI Builder action does not transform a Power Automate flow into a premium flow; these pages disagree.' Cite https://learn.microsoft.com/ai-builder/credit-management alongside the existing overview. Do not resolve the disagreement by inference. | Source: https://learn.microsoft.com/ai-builder/administer-licensing
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Power Platform route Security > Data and privacy > Data policy > New Policy > Assign connectors reaches the connector configuration page. | Found: Select Next. The Add an environment page appears. To add an environment to your data policy, select the environment in the Available tab, and then select Add to policy. Select Next. The Assign connectors page appears. | Fix: Expand the path to 'Security > Data and privacy > Data policy > New Policy > Add an environment > Available > environment > Add to policy > Assign connectors'. The printed steps are in order; the omission is the environment-selection step, not a wrong route. | Source: https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist's instruction to align Conditional Access requirements has no corresponding control row. | Found: Checklist: 'Align Conditional Access requirements for Teams and Power Automate'. Controls table: tenant-wide AI switch, Workflows app availability, and connector data policy only. | Fix: The Conditional Access alignment step has no row in the controls table. Remove that checklist bullet, retaining the already sourced authentication warning in Risk assessment; do not add an unverified control row.
-->
