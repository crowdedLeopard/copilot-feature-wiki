---
title: "Microsoft 365: AI workflows in the Teams Workflows app and SharePoint document libraries"
slug: "m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries"
roadmapId: 499420
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Microsoft plans AI-powered workflow templates that users build in the Teams Workflows app and SharePoint libraries. It is In development; no switch, licence or default for this item is documented yet, so review Workflows app and data policy settings."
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
  notes: "Not yet published for AI workflows. The AI Builder licensing overview says a Power Automate flow that uses any AI Builder action is a premium flow; the AI Builder credits page says adding one doesn't make a flow premium. Microsoft has not said whether AI workflows use AI Builder actions."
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
  - title: "Licensing and AI Builder credits"
    url: "https://learn.microsoft.com/ai-builder/credit-management"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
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
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest"
    kind: "learn"
videos: []
related: ["app-management","connectors"]
controls:
  - governs: "Tenant-wide switch for AI workflows in Teams and SharePoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No separate switch explicitly associated with item 499420 is documented as of December 2026. Learn describes Teams AI Workflows access through Teams app management under item 500379; its link to this item is not explicit."
  - governs: "Whether the Workflows app is available in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app ID> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps"
    note: "Whole Workflows app, not AI workflows alone or SharePoint. Teams Administrator role. The reference documents -IsBlocked as app state but describes its $true example as unblocking; do not treat that as a verified blocking value."
  - governs: "Which connectors flows in the default environment may combine"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Data policy > New Policy > Add an environment > Available > environment > Add to policy > Assign connectors"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy GUID> -Connectors <connector objects> -Classification Confidential"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest"
    note: "Applies to flows in the policy's scope; Microsoft has not said whether AI workflows are such flows. Confidential places the connectors in the Business group; connector objects require id, type and name."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-09-18T23:15:06"
changes:
  - date: "2026-12-03"
    note: "New briefing: AI workflows planned for the Teams Workflows app and SharePoint libraries, with the app and default-environment controls available today."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: Workflows app blocking cmdlet value, data policy cmdlet and path, data policy roles, Government tenant availability, AI Builder licensing disagreement; removed an unsupported mechanism claim and an unbacked checklist step."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-03"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "068c745ab7ce35d4279e96238f0aa5fc"
---

## What's changing

Microsoft plans to add AI workflows to the Workflows app in Microsoft Teams and to SharePoint document libraries. The roadmap item states that users will be able to build custom AI-powered templates to automate complex tasks, and that admins can enable the feature. Learn describes AI Workflows in Teams in its November 4, 2026 Microsoft 365 Copilot release notes under roadmap item 500379; it does not explicitly identify that release as this GCC/DoD item, so what follows about this item's behaviour is the roadmap's description.

The Workflows app is the Teams app formerly called Power Automate. Learn documents that flows created from within it are always created in the organisation's default Power Platform environment, and that the app must be enabled in the Teams admin center for this to work. On the SharePoint side, Learn documents a Copilot in SharePoint quick action that sets up rules in a document library from a natural-language description; Microsoft has not said whether that experience is part of this roadmap item.

The roadmap record lists the item as **In development**, with preview targeted for September CY2025 and general availability for October CY2025, both now past. Release phases listed are General Availability, Preview and Targeted Release, on Desktop, Mac and Web. Microsoft has not stated what happens on arrival: whether AI workflows are off until an admin enables them or available by default.

## Why it matters

If AI workflows are built the way other Workflows app flows are, they will land in the default environment, which all employees can reach. The governance that matters is therefore the governance you already have, or lack, for that environment: a tenant with no data policy on the default environment gives these workflows the same freedom as any other flow there.

Microsoft has not stated what happens if nobody acts. The roadmap says admins can enable the feature, but no switch specific to this roadmap item is documented, so plan on checking the Workflows app's status in the Teams admin center and the default environment's data policy now, and watch for the setting when Learn documents it.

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

The AI Builder licensing page (Overview of licensing) states that in Power Apps and Power Automate, AI Builder features consume either AI Builder credits or Copilot Credits, and that a Power Automate flow using any AI Builder action is a premium flow requiring Power Automate premium licensing. Microsoft's AI Builder credits page (Licensing and AI Builder credits) says instead that in Power Automate, adding an AI Builder action to a flow doesn't transform it into a premium flow; these pages disagree. Microsoft has not said whether AI workflows use AI Builder actions, so treat that as a possible meter and licence to confirm, not as the feature's pricing.

Indirect costs are admin time to review the Workflows app's status and the default environment's data policy, and support for users.

## Scope

- **Surfaces:** the Workflows app in Microsoft Teams and SharePoint document libraries, per the roadmap.
- **Platforms:** Desktop, Mac and Web.
- **Clouds:** the record lists GCC and DoD. The Workflows installation page says the app isn't available in Microsoft 365 Government tenants, so the guidance on this page about the Workflows app and its flows must not be assumed usable in those clouds.
- **Release phases:** General Availability, Preview and Targeted Release.
- **Environment:** Workflows app flows are created in the organisation's default environment.
- **Roles:** managing apps in the Teams admin center needs the Teams Administrator role. Tenant-level data policies require Power Platform Administrator. Environment-level policies require Power Apps Environment Admin, or System Administrator instead for environments with a Dataverse database. Environment admins cannot edit policies created by the tenant admin.
- **Who gets it, and whether admins must enable it:** not yet documented.

## Governance guidance

### Before rollout
- Check, where the Workflows app is available, the app's status in the Teams admin center (Teams apps > Manage apps) and decide whether it should stay allowed.
- Confirm, where the Workflows app is available, that a data policy covers the default environment in the Power Platform admin center, since Workflows app flows are created there.

### At rollout
- Watch Message center for the admin setting the roadmap says will enable AI workflows, and record its default.
- Confirm, once Learn publishes it, whether AI workflows use AI Builder actions and so need premium licensing or consume credits.

### After rollout
- Review, where the Workflows app is available, new flows in the default environment for AI workflows that combine SharePoint or Teams data with connectors outside your business data group.
- Revisit the Workflows app's status if usage outgrows your support model.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for AI workflows in Teams and SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">No separate switch explicitly associated with item 499420 is documented as of December 2026. Learn describes Teams AI Workflows access through Teams app management under item 500379; its link to this item is not explicit.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Workflows app is available in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Whole Workflows app, not AI workflows alone or SharePoint. Teams Administrator role. The reference documents -IsBlocked as app state but describes its $true example as unblocking; do not treat that as a verified blocking value.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app ID&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which connectors flows in the default environment may combine</strong><br><small>Environment</small><br><small class="controls__note">Applies to flows in the policy's scope; Microsoft has not said whether AI workflows are such flows. Confidential places the connectors in the Business group; connector objects require id, type and name.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Data policy › New Policy › Add an environment › Available › environment › Add to policy › Assign connectors <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy GUID&gt; -Connectors &lt;connector objects&gt; -Classification Confidential</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roadmap says admins can enable AI workflows, but no separate tenant-wide switch explicitly associated with roadmap item 499420 is documented on Learn at the time of writing (December 2026). Learn's November 4, 2026 Microsoft 365 Copilot release notes describe access to AI Workflows in Teams through Teams app management under roadmap item 500379; its relationship to this GCC/DoD item is not explicit. Until Microsoft documents a setting for this item, the documented controls govern the Workflows app as a whole and the default environment it writes to, not AI workflows specifically. Blocking the Workflows app needs the Teams Administrator role. Tenant-level data policies require Power Platform Administrator. Environment-level policies require Power Apps Environment Admin, or System Administrator instead for environments with a Dataverse database. Environment admins cannot edit policies created by the tenant admin. No control is documented for the SharePoint document library side of this feature.

## Open questions

- Where is the admin setting that enables AI workflows, and is the feature off or on before an admin acts? Watch Message center and the Workflows app pages on Learn.
- Are AI workflows saved as Power Automate cloud flows in the default environment, so that its data policy applies?
- Do AI workflows use AI Builder actions, making them premium flows that consume AI Builder credits or Copilot Credits?
- Is the SharePoint side the Copilot in SharePoint rules experience already documented, or something new, and does it need a Microsoft 365 Copilot licence?
- With the October CY2025 target passed and the status still In development, when will the item ship?

<!-- rationale
risk: Medium. Where the Workflows app is available, flows created in it run in the default environment, which every employee can reach; the app block and data policies cover that, but no control specific to this roadmap item is documented.
cost: Low. The only cost shown is admin time. Licensing for AI workflows is not yet published; AI Builder actions in Power Automate flows consume credits, and Microsoft's AI Builder pages disagree on whether they make a flow premium.
impact: Medium. Users who build automations in Teams or SharePoint libraries notice it; nothing in the record says other users' experience changes.
-->

<!-- verifier-findings (2026-12-03, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Data exposure; Scope: Environment; rationale: risk / behaviour: Learn says flows created within the Workflows app are always created in the default environment. | Found: When you create flows from within the Workflows app in Microsoft Teams, they're always created in your organization's default environment. | Fix: Qualify this as the Power Automate cloud-flow documentation, not a universal rule for everything in Workflows. Add: 'Learn separately documents Teams AI workflow templates using the Microsoft 365 environment, whose fixed DLP policy is not governed by tenant-level or environment-level DLP policies; it does not explicitly connect that documentation to item 499420.' Cite https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts. Keep the existing uncertainty about this Government-cloud item's implementation. | Source: https://learn.microsoft.com/power-automate/teams/teams-app-create
- [supported, minor] front matter: licensing.model and notes; summary; Cost and licensing; rationale: cost / licensing: Licensing for this GCC/DoD AI workflows item is not yet published. | Found: Searched: '"AI Workflows" "Workflows app" license'; '"AI workflow templates" "license" Teams'; '499420'. Read recurring-copilot-prompts and Teams prerequisites. A Copilot licence is documented for Teams AI templates, but not explicitly mapped to this GCC/DoD item. | Fix: Narrow the blanket sentence 'Licensing for AI workflows is not yet published' to 'Microsoft has not explicitly established the entitlement for this GCC/DoD roadmap item. For the documented Teams AI workflow templates, Learn requires a Microsoft 365 Copilot licence with the Microsoft Copilot with graph-grounded chat app; its relationship to item 499420 is not explicit.' Cite https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts. Keep unknown scoped to this item's unresolved entitlement, rather than suggesting no Teams AI-workflow licensing documentation exists.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The stated data-policy wizard route through Add an environment and Add to policy reaches Assign connectors. | Found: Select Next. The Add an environment page appears. To add an environment to your data policy, select the environment in the Available tab, and then select Add to policy. Select Next. The Assign connectors page appears. | Fix: Complete the path to the classification control using the alternative walkthrough at https://learn.microsoft.com/power-platform/admin/prevent-data-loss: 'Security > Data and privacy > Data policy > New Policy > Pre-built connectors > Assign connectors > connector > Move to Business', and set controls[2].ui.docs to that URL. Note that the Copilot Studio walkthrough orders environment selection before connector assignment, whereas this walkthrough orders connector classification first. | Source: https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention
-->
