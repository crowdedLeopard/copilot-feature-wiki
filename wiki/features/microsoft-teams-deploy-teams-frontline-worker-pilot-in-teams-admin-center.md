---
title: "Microsoft Teams: start a frontline worker pilot from the Teams admin center"
slug: "microsoft-teams-deploy-teams-frontline-worker-pilot-in-teams-admin-center"
roadmapId: 498226
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams administrators can run a wizard that creates a pilot team for frontline workers and pins chosen apps through an app setup policy. Nothing reaches users until an admin deploys a pilot; check existing setup policies first."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The pilot page names no licence for the wizard. Pilot members use Teams, and Microsoft states that, except for joining meetings anonymously, each user must have a Teams licence before they can use Teams."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","frontline","admin-center","shifts","viva-connections","viva-engage"]
sources:
  - title: "Start a pilot for your frontline workers"
    url: "https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot"
    kind: "learn"
  - title: "Scale a pilot to your frontline organization"
    url: "https://learn.microsoft.com/microsoft-365/frontline/scale-pilot-to-your-frontline-organization"
    kind: "learn"
  - title: "Use setup policies to manage, install and pin agents and apps for users"
    url: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    kind: "learn"
  - title: "Assign policies to users and groups"
    url: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Deploy frontline teams with flexible membership"
    url: "https://learn.microsoft.com/microsoft-365/frontline/deploy-flexible-membership-teams-at-scale"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 498226"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498226"
    kind: "roadmap"
  - title: "Which app setup policy a user in several groups receives (group assignment ranking) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsappsetuppolicy"
    kind: "learn"
videos: []
related: ["app-management"]
controls:
  - governs: "Whether a frontline pilot is created, and which capabilities, members and owners it includes"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Frontline management > Frontline hub > Suggested actions > Start a pilot"
      docs: "https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot"
    api: null
    note: "Requires the Teams admin role. Up to five pilots per tenant. The Learn page marks the feature as public preview."
  - governs: "Which app setup policy a user in several groups receives (group assignment ranking)"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > Group policy assignment > Add group"
      docs: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsAppSetupPolicy -Group <group> -PolicyName <policy name> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsappsetuppolicy"
    note: "The ranking is set in the Assign policy to group pane. A pilot assigns its policy at rank 1; a direct user assignment takes precedence over any group assignment."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-12-02"
    note: "New briefing: frontline pilot wizard in the Teams admin center, its rank 1 app setup policy assignment and the controls around it."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 74
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "5aaebc4d640d630835152897a42fae4a"
---

## What's changing

The Teams admin center has a guided wizard that lets a Teams administrator start a pilot of Teams for a small group of frontline workers and their managers. The wizard selects the capabilities to pin to the Teams app bar (Microsoft lists Chat, Channels, Shifts, Tasks (Planner), Walkie Talkie, Connections - Home and Engage Communities), adds members and owners, names the pilot and deploys it. Microsoft documents it on [Start a pilot for your frontline workers](https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot).

Deploying a pilot does more than pin apps. All members of a pilot have access to Chat and are added to a team. Members and owners are added to a group that receives an app setup policy based on the selected capabilities, with the group policy rank set to 1, which the page says overrides previous policy assignments. Deployment can take up to 30 minutes, and pinned apps can take up to 24 hours to appear in the Teams client. A tenant can start up to five pilots. Deleting a pilot does not delete the team or channels: members' app bar reverts to the previous app policy, or to the default Teams experience if there was none.

The roadmap item gives the status as Launched, with a target of November CY2025, release phases General Availability and Targeted Release, the web platform and the Worldwide (Standard Multi-Tenant) cloud. The Learn page still carries a note that the feature is in public preview. A follow-on step, [Scale a pilot to your frontline organization](https://learn.microsoft.com/microsoft-365/frontline/scale-pilot-to-your-frontline-organization), extends a pilot to the wider frontline workforce; that page says it is in private preview.

## Why it matters

For most tenants this is an administrator's shortcut: it bundles team creation, membership and an app setup policy into one wizard. Nothing reaches users until a Teams administrator runs the wizard and selects **Deploy**, so leaving it alone changes nothing. The point to watch is the app setup policy. Because the pilot's group assignment is placed at rank 1, it wins over the app setup policies pilot members inherit through other groups, so apps another team pinned for them can disappear from their app bar. Users with a policy assigned directly keep it and do not see the pilot's apps, which Microsoft gives as the first reason a pilot user does not see the selected capabilities.

The pilot also creates a real team with owners. Owners can add private and shared channels from the Teams client, and members they add adopt the pilot configuration, while the Teams admin center shows only the standard channels administrators create. Treat the pilot team like any other team, including deciding what happens to it when the pilot ends.

## Risk assessment

**Data exposure**
- The pilot creates a team and gives every member Chat; content posted there sits in an ordinary Teams team. No new data path is described on the Learn page.
- Pilot owners can add private and shared channels in the Teams client, and the pilot view in the Teams admin center shows only the standard channels administrators create, so it is not a full inventory of the team's channels.

**Security & identity**
- Starting a pilot needs the Teams admin role, according to the pilot page.
- Pilot owners receive team owner permissions. Microsoft recommends frontline managers, department heads or other senior staff as owners.

**Autonomy & actions**
- No change: the wizard acts only when an administrator deploys a pilot. Members a team owner adds from the Teams client adopt the pilot configuration.

**Change & support**
- The pilot's app setup policy group assignment is set to rank 1, overriding members' other group assignments; a direct user assignment takes precedence over it.
- Owners added after the pilot is created do not see the pinned apps from the pilot configuration.
- A user in two pilots receives the app configuration of the most recently created pilot.
- Users can unpin an admin-pinned app, but pinned apps reset to the pilot configuration when they sign in again.

## Cost and licensing

The pilot page lists the Teams admin role as the first prerequisite and names no licence for the pilot itself. Pilot members are using Teams, and [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access) states that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams licence before they can use Teams.

The pilot page publishes no meter or separate charge for the wizard at the time of writing (December 2026). The indirect costs are administrator time, and the devices and training the pilot page tells administrators to provide to pilot members.

Plan for the step after the pilot. [Deploy frontline teams with flexible membership](https://learn.microsoft.com/microsoft-365/frontline/deploy-flexible-membership-teams-at-scale), which the pilot page points to for wider rollout, requires a Microsoft 365 F1, F3, E3 or E5 licence for the admin using the Frontline Deployment tool, and a Microsoft 365 F3, F1, E3 or E5 licence for team owners and users, or a Microsoft Entra ID P1 add-on for users without one. That requirement is written for that tool, not for pilots.

## Scope

- **Who configures it:** an administrator with the Teams admin role.
- **Who receives it:** the members and owners added in the wizard. On the **Members** tab, administrators can add members or owners up to 20 at a time. A tenant can start up to five pilots; to start another, delete an existing one.
- **Capabilities:** Chat, Channels, Shifts, Tasks (Planner), Walkie Talkie, Connections - Home and Engage Communities, plus further apps (including third-party apps) added after the wizard.
- **Channels:** administrators can add only standard channels to the pilot in the Teams admin center; pilot owners can add standard, private and shared channels in the Teams client.
- **Cloud and platform:** the roadmap item lists Worldwide (Standard Multi-Tenant) and the web platform.
- **Prerequisites:** a Teams licence for each pilot member, as for any Teams user.

## Governance guidance

### Before rollout
- Check which app setup policies pilot candidates already receive, directly and through groups, in Teams apps > Setup policies, because the pilot's rank 1 group assignment overrides other group assignments and a direct assignment overrides the pilot.
- Choose the pilot's owners before deploying, since owners added after creation do not see the pinned apps from the pilot configuration.
- Confirm every pilot member holds a licence that includes Teams.
- Keep each user in one pilot only; a user in two pilots gets the app configuration of the most recently created one.

### At rollout
- Start the pilot from Frontline management > Frontline hub > Start a pilot, as a Teams administrator.
- Allow up to 30 minutes for deployment and up to 24 hours for pinned apps before judging whether the pilot works.
- Check the pilot status reads Active; if it reads Failed, select Retry on the banner.
- Share the download link or QR code with pilot members and owners, with the devices and training they need.

### After rollout
- Measure adoption on the Usage insights tab, filtered by Pilots; usage data for Shifts, Tasks, Engage Communities and Connections Home is not yet in the report.
- Confirm on the app setup policy's Group policy assignment tab that the pilot group still has rank 1 when members report missing apps.
- Decide what happens to the pilot team when the pilot ends: deleting the pilot leaves the team and its channels in place.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a frontline pilot is created, and which capabilities, members and owners it includes</strong><br><small>Group</small><br><small class="controls__note">Requires the Teams admin role. Up to five pilots per tenant. The Learn page marks the feature as public preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Frontline management › Frontline hub › Suggested actions › Start a pilot <a href="https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which app setup policy a user in several groups receives (group assignment ranking)</strong><br><small>Group</small><br><small class="controls__note">The ranking is set in the Assign policy to group pane. A pilot assigns its policy at rank 1; a direct user assignment takes precedence over any group assignment.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › Group policy assignment › Add group <a href="https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsAppSetupPolicy -Group &lt;group&gt; -PolicyName &lt;policy name&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows need a Teams administrator: the pilot page asks administrators to confirm they have the Teams admin role, and the setup policies page says a Teams Administrator or an admin with a higher role can manage app setup policies.

Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph API for creating or managing frontline pilots at the time of writing (December 2026). The app setup policy a pilot assigns is an ordinary group policy assignment: the Get-CsGroupPolicyAssignment cmdlet lists the policies assigned to a group. In the Teams admin center, changing the ranking of a group assignment means removing the group policy assignment first and assigning it again.

Microsoft's pages use different navigation labels. The pilot page uses Frontline management > Frontline hub, refers to Manage frontline teams for managing pilots and to Frontline Deployment for Usage insights; the scale-up page uses Frontline > Frontline hub and Frontline > Manage organization > Pilots. Follow the labels your tenant shows.

## Open questions

- Is the frontline pilot generally available, as the roadmap's Launched status says, or still in public preview, as the Learn page notes? Watch the Learn page.
- What are the names of the group and app setup policy a pilot creates, and are they removed when the pilot is deleted? The pilot page says only that the app bar reverts.
- Does any pinned capability need a particular plan (F1, F3, E3 or E5) for pilot members, as the flexible-membership tool requires for its users?
- Will Microsoft publish PowerShell or Graph support for creating and managing pilots?
- When will Usage insights include Shifts, Tasks, Engage Communities and Connections Home?

<!-- rationale
risk: Low. Nothing happens until a Teams administrator deploys a pilot, and the pilot uses existing Teams capabilities; the catch is that its app setup policy is assigned at rank 1 and overrides members' other group assignments.
cost: Low. The pilot page names no licence or meter for the wizard; pilot members need a licence that includes Teams, and the cost is admin time, devices and training.
impact: Low. Teams administrators and the small groups of frontline workers and managers they add to a pilot notice; a tenant can run up to five pilots.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Teams admin center > Teams apps > Setup policies > Group policy assignment > Add group reaches the interface for assigning a group policy and its rank. | Found: Select the Group policy assignment tab. Select Add group, and then in the Assign policy to group pane, do the following: ... Set the ranking for the group assignment. | Fix: Extend controls[1].ui.path and the rendered table to 'Teams apps > Setup policies > Group policy assignment > Add group > Assign policy to group > ranking'. The cited setup-policies page supplies the first two steps; the current docs URL supplies the remaining steps. The pre-check's missing words are not a wrong route. | Source: https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups
- [supported, minor] Risk assessment: Security & identity; Why it matters / role: Pilot owners have team-owner permissions. | Found: Owner and member are the two user roles within Microsoft Teams. ... Owners and members have different types of permissions and capabilities when interacting with a team and its channels. | Fix: Add https://learn.microsoft.com/microsoftteams/assign-roles-permissions to sources for the team-owner permissions statement. The pilot page identifies the pilot's owners as team owners and links to owner/member privileges. | Source: https://learn.microsoft.com/microsoftteams/assign-roles-permissions
- [supported, minor] Risk assessment: Change & support / behaviour: Pilot users can temporarily unpin an app pinned by the administrator. | Found: What happens if a pilot user unpins an app which was pinned by the admin? ... Users can unpin an app temporarily. | Fix: Replace the bullet with: 'The pilot FAQ says users can temporarily unpin apps and pilot pins return at the next sign-in. The general app setup policy documentation says users can unpin policy-pinned apps if user pinning is allowed in the policy.' Cite https://learn.microsoft.com/microsoftteams/teams-app-setup-policies alongside the pilot page. | Source: https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Teams apps > Setup policies is the checklist's starting point for reviewing pilot candidates' existing direct and group app setup policies. | Found: Sign in to the Teams admin center and go to Teams apps > Setup policies. ... To view the policies ... go to Users > Manage users. ... Select View policies under the Policies assigned column. | Fix: Replace the first Before rollout bullet with: 'Check pilot candidates in Teams admin center > Users > Manage users > user > View policies under Policies assigned. Review group setup-policy assignments in Teams apps > Setup policies > Group policy assignment; the pilot is assigned rank 1, while direct user assignments take precedence.' | Source: https://learn.microsoft.com/microsoftteams/teams-app-setup-policies
- [supported, minor] Governance guidance: At rollout, first bullet / admin-path: Frontline management > Frontline hub > Start a pilot is the checklist route to launching the pilot wizard. | Found: Go to the Teams admin center > Frontline management > Frontline hub, then select Start a pilot under Suggested actions. | Fix: Replace this checklist route with 'Teams admin center > Frontline management > Frontline hub > Suggested actions > Start a pilot'. Suggested actions is an omitted heading; controls[0].ui already includes it. | Source: https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot
- [supported, minor] Governance guidance: After rollout, first bullet / admin-path: Pilot adoption is measured on Usage insights with Pilots selected in the Teams filter. | Found: Use the Usage insights tab (under Frontline Deployment in the left navigation bar) to measure adoption. Filter by Pilots under the Teams dropdown, choose a date range, then select Generate report. | Fix: Give the complete reporting instruction: 'Measure adoption in Teams admin center > Frontline Deployment > Usage insights; select Pilots in the Teams dropdown, choose a date range and select Generate report.' The Governance controls notes already identify the navigation parent. | Source: https://learn.microsoft.com/microsoft-365/frontline/startafrontlinepilot
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist instructs administrators to check licences, but the controls table has no corresponding licensing row. | Found: Checklist: 'Confirm every pilot member holds a licence that includes Teams.' The table contains only pilot creation and group app setup policy ranking. | Fix: Move 'Confirm every pilot member holds a licence that includes Teams' from the governance checklist to Cost and licensing. This checklist control has no table row; do not add a row as part of this correction.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist instructs administrators to check Usage insights, but the controls table has no corresponding reporting row. | Found: Checklist: 'Measure adoption on the Usage insights tab, filtered by Pilots'. The table contains only pilot creation and group app setup policy ranking. | Fix: Move the Usage insights instruction from After rollout to the Governance controls notes as: 'Measure adoption in Teams admin center > Frontline Deployment > Usage insights; select Pilots in the Teams dropdown, choose a date range and select Generate report. Usage data for Shifts, Tasks, Engage Communities and Connections Home is not yet in the report.' Do not add a row.
-->
