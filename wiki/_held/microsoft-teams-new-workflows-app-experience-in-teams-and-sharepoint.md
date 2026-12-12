---
title: "Microsoft Teams: redesigned Workflows app for building automations in Teams, with SharePoint lists and libraries to follow"
slug: "microsoft-teams-new-workflows-app-experience-in-teams-and-sharepoint"
roadmapId: 491632
topic: "modern-work"
products: ["Microsoft Teams","SharePoint"]
summary: "A simpler Workflows app lets everyday Teams users build Power Automate flows in three steps or less; SharePoint lists and libraries follow. Flows land in the default environment, so check its data policy and who can use the app."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2026"
previewDate: "September CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Flows built in the Workflows app are Power Automate cloud flows. Microsoft 365 seeded licences entitle users to create and run cloud flows with standard connectors; premium, on-premises and custom connectors need a standalone Power Apps or Power Automate licence. Nothing specific to the new experience is published."
audiences: ["m365-admin","power-platform-admin","service-owner","change-adoption"]
tags: ["teams-workflows","power-automate","teams","sharepoint","sharepoint-lists","app-management","data-policies","connectors"]
sources:
  - title: "Microsoft 365 Roadmap 491632"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=491632"
    kind: "roadmap"
  - title: "Install the Workflows app in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/install-teams-app"
    kind: "learn"
  - title: "Create flows in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/teams-app-create"
    kind: "learn"
  - title: "Use SharePoint and Power Automate to build workflows"
    url: "https://learn.microsoft.com/power-automate/sharepoint-overview"
    kind: "learn"
  - title: "Create and send messages"
    url: "https://learn.microsoft.com/microsoftteams/platform/webhooks-and-connectors/how-to/connectors-using"
    kind: "learn"
  - title: "Deep dive on specific licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license"
    kind: "learn"
  - title: "Power Platform licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq"
    kind: "learn"
  - title: "Secure the default environment"
    url: "https://learn.microsoft.com/power-platform/guidance/adoption/secure-default-environment"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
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
  - title: "Which connectors Power Automate flows in the default environment may use and combine (data policy) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-add-multiple-steps-when-building-a-workflow-from-scratch","microsoft-teams-ai-workflows-in-workflows-app","m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","data-policies","app-management"]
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
    note: "The Create flows page states the Workflows app must be enabled in the Teams admin center for it to work."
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
    note: "App centric management. Governs the app in Teams, not the SharePoint experience."
  - governs: "Which connectors Power Automate flows in the default environment may use and combine (data policy)"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > New Policy"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "New-DlpPolicy -DisplayName <String> -EnvironmentType <String> -Environments <Object>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy"
    note: "Connectors are assigned to Business, Non-Business or Blocked in the policy wizard. Tenant-level policies need the Power Platform Administrator role."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-06T00:00:43"
changes:
  - date: "2026-12-12"
    note: "New briefing: the redesigned Workflows app in Teams, with its app availability controls, default-environment data policy and Microsoft 365 connector licensing."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 53
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "d4d08bdbfe3fd0501f666519295c85d7"
---

## What's changing

Microsoft is redesigning the Workflows app so that everyday Teams and SharePoint users can create automations in three steps or less. The roadmap item states that the new experience is fully launched in Teams and is coming to SharePoint lists and libraries soon.

Microsoft Learn does not describe the redesigned experience yet, so what follows about it is the roadmap's description. Learn does document the Workflows app it builds on. The Power Automate app in Teams is now called Workflows, and the flows it creates are Power Automate cloud flows that can also be opened in Power Automate. Any flow created from the Workflows app is located in the organisation's default environment, and the app must be enabled in the Teams admin center for it to work. Makers sign in to each connector a flow uses when they set it up.

The roadmap record lists the item as Launched, with a preview date of September CY2025 and a target date of February CY2026, for General Availability and Targeted Release, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud. The record gives no separate date for SharePoint. Microsoft has not stated whether the new experience replaces the current one for every user or what users see on arrival.

## Why it matters

The point of the redesign is more automation by people who are not makers today. Every one of those flows is a Power Automate flow in the default environment, owned by the person who built it and running on their connections. If the default environment has no data policy, a flow built in three steps can move Teams or SharePoint content to any connector the user's licence allows. Microsoft's own guidance calls a data policy especially critical for the default environment because all employees have access to it.

Microsoft has not stated what happens on arrival. No source says the app's availability or existing flows change, so the work is to confirm that the Workflows app is available to the people you intend, that the default environment carries a data policy you are content with, and that the help desk knows the new screens, before the experience also reaches SharePoint.

## Risk assessment

**Data exposure**
- Flows from the Workflows app sit in the default environment. A tenant-level data policy that covers the default environment decides which connectors those flows can combine; without one, the redesign lowers the effort needed to send business content to outside services.
- The SharePoint version will put the same building experience on lists and libraries. Microsoft has not described which data it reads or which connectors it offers there.

**Security & identity**
- Teams performs a token exchange with the Power Automate service. Where Conditional Access policies target individual apps with different requirements, users see an authentication error when they view or run flows from Teams, and a Terms of Use requirement can break existing flow connections. Microsoft's guidance is to target Office 365 or All cloud apps, or include Microsoft Flow Service alongside Teams. SharePoint lists and libraries perform the same token exchange for flows run there.

**Autonomy & actions**
- Workflows are linked to their owners, not to a team or channel, and become orphaned if the owner leaves with no co-owner. Admins can add co-owners to keep a business process running ([manage orphan flows](https://learn.microsoft.com/microsoftteams/platform/webhooks-and-connectors/how-to/connectors-using)).

**Change & support**
- Users who know the current Workflows app and its Create tab will meet a different layout. Expect questions about where existing flows are and why a premium connector is unavailable.

## Cost and licensing

**Licence.** Power Automate seeded licences come with Microsoft 365 and entitle the user to create and run cloud flows with standard connectors ([Deep dive on specific licenses](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license)). A standalone Power Apps or Power Automate plan licence is required for all premium, on-premises and custom connectors ([Power Platform licensing FAQs](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq)). The Create flows page lists an account with access to Microsoft Teams as the prerequisite for the Workflows app.

**Meter.** No meter specific to the redesigned experience is published.

**Indirect costs.** Admin time to review the default environment's data policy and the app's availability, help desk preparation, and premium licences if users build flows that need premium connectors.

**Not yet published.** Any licensing or limit specific to the new Workflows experience, in Teams or in SharePoint.

## Scope

- **Users:** Teams users with access to the Workflows app; SharePoint list and library users when the experience reaches SharePoint, at a date the record does not give.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. The Workflows app page states that the app isn't available in Microsoft 365 Government tenants.
- **Platforms:** Desktop and Mac, per the record.
- **Rollout:** General Availability and Targeted Release, per the record.
- **Where flows live:** the organisation's default Power Platform environment.
- **Roles:** creating, editing or deleting data policies needs Environment Admin or Power Platform admin permissions; tenant-level policies need the Power Platform Administrator role.

## Governance guidance

### Before rollout
- Confirm in the Teams admin center whether the Workflows app is allowed, since the app must be enabled there to work.
- Set who can use the Workflows app (Everyone, specific users or groups, or No one) under the app's Users and groups tab.
- Review or create a tenant-level data policy that includes the default environment, classifying the connectors flows built by everyday users may combine (Power Platform Administrator).

### At rollout
- Brief the help desk that flows built in the Workflows app are Power Automate flows in the default environment and can also be opened in Power Automate.
- Tell users which connectors their Microsoft 365 licence covers and that premium connectors need a Power Automate or Power Apps licence.

### After rollout
- Watch Message center for the SharePoint lists and libraries release and repeat the availability and data policy review before it lands.
- Add co-owners to business-critical workflows so they do not become orphaned when their owner leaves.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Workflows app is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">The Create flows page states the Workflows app must be enabled in the Teams admin center for it to work.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>User</small><br><small class="controls__note">App centric management. Governs the app in Teams, not the SharePoint experience.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which connectors Power Automate flows in the default environment may use and combine (data policy)</strong><br><small>Tenant</small><br><small class="controls__note">Connectors are assigned to Business, Non-Business or Blocked in the policy wizard. Tenant-level policies need the Power Platform Administrator role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › New Policy <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpPolicy -DisplayName &lt;String&gt; -EnvironmentType &lt;String&gt; -Environments &lt;Object&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The Teams admin center rows govern the Workflows app in Teams; they are documented for Teams apps, not for SharePoint lists and libraries.
- Until a tenant is migrated to unified app management, Microsoft asks admins to keep blocked apps and org-wide app settings synchronised between the Teams admin center and the Integrated apps page of the Microsoft 365 admin center.
- A data policy applies to Power Automate flows in the environments in its scope; the default environment, where Workflows app flows are created, has to be in that scope for the policy to govern them.
- Conditional Access is not a separate row here: its effect on this app is a consistency requirement between Teams, SharePoint and Power Automate, described under Risk assessment.

## Open questions

- When will the Workflows experience reach SharePoint lists and libraries, and which SharePoint setting will govern it? Watch Message center and the SharePoint Learn pages.
- Does the redesigned app replace the current Workflows experience for every user, and do existing flows appear in it unchanged? Watch the Workflows app pages on Learn.
- Will the three-step experience offer premium connectors to users without a premium licence, or limit itself to standard connectors?
- Will flows built in SharePoint lists and libraries also be created in the default environment?

<!-- rationale
risk: Medium. Making flow creation easier puts more user-owned flows in the default environment, which every employee can reach; the Teams app controls and Power Platform data policies cover it once they are set.
cost: Low. Microsoft 365 licences carry the right to create and run cloud flows with standard connectors; premium connectors need a standalone Power Apps or Power Automate licence. The visible cost is admin time and user guidance.
impact: Medium. Teams users who build or manage workflows see the redesigned app; SharePoint list and library users meet it when it reaches SharePoint.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / behaviour: Every flow built through the experience runs on its creator's connections. | Found: As an owner, you can specify whether run-only users need to provide their own connections or you can use a connection already defined in the flow. | Fix: Remove 'and running on their connections' from Why it matters. The cited setup guidance supports makers authenticating connectors, not a guarantee that every execution uses the creator's connections. | Source: https://learn.microsoft.com/power-automate/create-team-flows
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; Governance guidance; rationale: cost / licensing: A standalone Power Apps or Power Automate licence is required for all premium, on-premises and custom connectors, without a Power Apps context qualification. | Found: However, flows need to run within the context of the app, which refers to using the same data sources for triggers or actions as the app. Consuming standalone Power Automate flows unrelated to the app(s) requires purchase of a Power Automate license. | Fix: Replace the blanket premium-licence assertion wherever repeated with 'Microsoft 365 seeded licences do not include premium connectors, custom connectors or on-premises gateways.' This is stated in the comparison table at https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license. Do not present a standalone Power Apps licence as sufficient for unrelated cloud flows. | Source: https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq
- [contradicted, blocker] Scope: Roles / role: Environment Admin or Power Platform admin permissions suffice for creating, editing or deleting data policies, without a Dataverse qualification. | Found: To follow the steps for environment-level policies, you need to have Power Apps Environment Admin permissions. For environments with a Dataverse database, you need to be assigned the System Administrator role instead. | Fix: Remove the generic Environment Admin assertion and retain the narrower, relevant sentence: 'For the tenant-level data policy recommended here, sign in with the Power Platform Administrator role.' The cited page states this tenant-level requirement explicitly. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [contradicted, blocker] controls[2].api; Governance controls table / command: New-DlpPolicy -DisplayName <String> -EnvironmentType <String> -Environments <Object> sets which connectors flows may use and combine. | Found: The New-DlpPolicy cmdlet creates a new DLP policy for the logged in admin's tenant. | Fix: Replace the call with 'Set-DlpPolicy -PolicyName <String> -UpdatedPolicy <Object>' and docs with https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-dlppolicy. Add to the note: 'UpdatedPolicy supplies the policy definition with the revised connector classifications.' Cite https://learn.microsoft.com/power-platform/admin/data-loss-prevention-sdk, which documents updating policies to move connectors across Business, Non-business and Blocked groups. The printed New-DlpPolicy call supplies no connector-classification setting. | Source: https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Power Platform admin center > Security > Settings > Data and privacy > Data policy > New Policy is the route given for connector classification. | Found: In the Data protection and privacy screen, select the Data policy section. Select + New Policy. In the Pre-built connectors page, review the various attributes and settings you can make on the Assign connectors screen. | Fix: Extend the path to 'Security > Settings > Data and privacy > Data policy > New Policy > Pre-built connectors > Assign connectors'. The current path opens the correct wizard but stops before its connector classification page. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [contradicted, minor] Governance guidance: After rollout / consistency: The governance checklist tells administrators to add co-owners, but the controls table has no ownership-management row. | Found: Add co-owners to business-critical workflows so they do not become orphaned when their owner leaves. Controls table: app blocking, app user availability, and connector data policy. | Fix: The After rollout checklist step 'Add co-owners to business-critical workflows so they do not become orphaned when their owner leaves' has no corresponding row in the existing controls table.
-->
