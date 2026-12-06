---
title: "Planner: Connected Plans link related plans across projects"
slug: "planner-connected-plans"
roadmapId: 569929
topic: "modern-work"
products: ["Planner"]
summary: "Microsoft plans to let teams link related Planner plans and move between them. The Planner service description lists connected plans as a Planner and Project Plan 3 capability, view only for other licences. No dedicated admin switch is documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "The Planner service description lists connected plans as Yes for Planner and Project Plan 3, View only for Planner included in Microsoft 365 and for Planner Plan 1, and No for Microsoft 365 Copilot. It is currently available only in unified plans."
audiences: ["m365-admin","service-owner","finops"]
tags: ["planner","licensing","teams","powershell"]
sources:
  - title: "Microsoft 365 Roadmap: Planner: Connected Plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569929"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Which users hold Planner and Project Plan 3, the licence listed as able to use connected plans (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold Planner and Project Plan 3, the licence listed as able to use connected plans (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether the Planner app is available in Teams (coarse alternative, not specific to connected plans) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["planner-sprints-and-backlogs-in-unified-plans","planner-task-hierarchy-for-unified-plans","planner-local-custom-fields-columns","licensing","planner-capacity-view"]
controls:
  - governs: "Which users hold Planner and Project Plan 3, the licence listed as able to use connected plans"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Service description: Yes for Planner and Project Plan 3; View only for Microsoft 365 and Planner Plan 1; No for Microsoft 365 Copilot."
  - governs: "Tenant-wide switch for connected plans"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); Set-PlannerConfiguration has no documented connected-plans parameter."
  - governs: "Whether Planner is turned on for the organisation (all of Planner, not connected plans alone)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. Applies to basic plans in Teams and web and other Planner endpoints; premium plans are covered by Project for the web."
  - governs: "Whether the Planner app is available in Teams (coarse alternative, not specific to connected plans)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Blocks the whole Planner app in Teams, not one capability."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-08-25T23:13:41"
changes:
  - date: "2026-12-06"
    note: "New briefing: connected plans are listed in the Planner service description as a Planner and Project Plan 3 capability; no dedicated admin switch is documented."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 43
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "b26fa79163ca0e112d841697df0c4efe"
---

## What's changing

Microsoft plans to let teams link related Planner plans together as Connected Plans, so that people can move from one plan to another and find related work across projects and initiatives. The roadmap item lists Teams and Surface Devices and Web as platforms, the Worldwide (Standard Multi-Tenant) cloud, and General Availability as the release phase.

Microsoft Learn has no page that describes how a connection is made, who can make one, or what a person sees in a connected plan they are not a member of, so what follows about behaviour is the roadmap's description. The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) already lists **Connected plans** in its feature table: **Yes** for Planner and Project Plan 3, **View only** for Planner included in Microsoft 365 and for Planner Plan 1, and **No** for Microsoft 365 Copilot. Its footnote says the capability is currently available only in unified plans; [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) says basic plans are now unified plans.

The roadmap record gives the status as In development, with a target of September CY2026. That target has passed (this briefing is dated December 2026) and the status has not moved, while the service description already lists the capability. Treat the service description as Microsoft's statement of who is entitled, and the roadmap status as the signal for whether it has reached tenants.

## Why it matters

The decision this change puts in front of a service owner is licensing more than risk. Linking plans is listed as a Planner and Project Plan 3 capability, so project managers who want to group related plans will ask for that licence, and those who already hold it may start linking plans that colleagues on Microsoft 365 licences can only view. Planner for admins says a unified plan doesn't require every member to have the same licence and that each user's capabilities depend on their assigned licence, so expect mixed teams in which only some members can change connections.

Microsoft has not stated what happens on arrival: whether connected plans appear for licensed users automatically, or whether any tenant setting governs them. No source says existing plans change. Microsoft Learn documents no setting specific to connected plans at the time of writing (December 2026), so the controls available are licence assignment and the switches that govern Planner as a whole.

## Risk assessment

**Data exposure**
- A connection points from one plan to another. Microsoft has not documented whether someone who can open one plan sees the name or tasks of a connected plan they are not a member of. Confirm how access is checked before teams link plans whose names or contents are sensitive.

**Security & identity**
- No change described: the roadmap item covers linking and navigation between plans, and names no new sign-in, sharing or permission setting.

**Autonomy & actions**
- No change: the roadmap item describes something a person does (linking plans), with nothing that runs on its own.

**Change & support**
- Users with Microsoft 365 or Planner Plan 1 licences are listed as view only for connected plans. Expect questions from people who can see a connection but cannot create or change one, and route them to the licence decision in the first row of the controls table.

## Cost and licensing

**Licence.** The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists connected plans as **Yes** for Planner and Project Plan 3, **View only** for Planner included in Microsoft 365 and for Planner Plan 1, and **No** for Microsoft 365 Copilot. The same page describes Planner Plan 1 and Planner and Project Plan 3 as subscriptions that bring additional capabilities beyond those included with Microsoft 365 and Office 365 suites. In practice, each person who needs to create connections needs a Planner and Project Plan 3 licence.

**Meter.** The service description lists connected plans as a licence entitlement and names no meter for it.

**Caps.** Spending is governed by how many Planner and Project Plan 3 licences are assigned (first row of the controls table).

**Indirect costs.** Admin time to decide who receives Planner and Project Plan 3 and to answer requests from view-only users.

## Scope

- **Licences:** Yes for Planner and Project Plan 3; View only for Planner included in Microsoft 365 and for Planner Plan 1; No for Microsoft 365 Copilot ([service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description)).
- **Plan type:** currently unified plans only, according to the service description's footnote.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Teams and Surface Devices, and Web. The service description says Planner's Teams integration requires a Microsoft Teams licence.
- **Release:** General Availability, targeted for September CY2026; status In development.
- **Roles:** no role specific to connected plans is documented. Turning Planner off for the organisation is documented as a global admin task in PowerShell.

## Governance guidance

### Before rollout
- Identify which project managers already hold Planner and Project Plan 3 (Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses), since the service description lists only that licence as able to use connected plans.
- Decide how requests for Planner and Project Plan 3 licences made in order to link plans will be approved and charged.
- Tell plan owners that colleagues on Microsoft 365 or Planner Plan 1 licences are listed as view only for connected plans.

### At rollout
- Assign Planner and Project Plan 3 to the people who need to link plans, in the admin centre or with Set-MgUserLicense.
- Ask a licensed plan owner to test, on two plans with different members, what a non-member of one plan sees through a connection before teams link plans with sensitive names.

### After rollout
- Watch Message center and the Planner service description for a connected-plans setting or a change to the licence table.
- Review Planner and Project Plan 3 assignments with the project managers who requested them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold Planner and Project Plan 3, the licence listed as able to use connected plans</strong><br><small>User</small><br><small class="controls__note">Service description: Yes for Planner and Project Plan 3; View only for Microsoft 365 and Planner Plan 1; No for Microsoft 365 Copilot.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for connected plans</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); Set-PlannerConfiguration has no documented connected-plans parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is turned on for the organisation (all of Planner, not connected plans alone)</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Applies to basic plans in Teams and web and other Planner endpoints; premium plans are covered by Project for the web.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams (coarse alternative, not specific to connected plans)</strong><br><small>App</small><br><small class="controls__note">Blocks the whole Planner app in Teams, not one capability.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting for connected plans at the time of writing (December 2026). The Set-PlannerConfiguration switches Microsoft documents cover Planner as a whole and other named features, such as Outlook calendar sync, Roster container creation, the Planner tab in shared and private channels and Planner Agent, not connected plans. Licence assignment is therefore the practical control over who can create connections.

Turning Planner off (IsPlannerAllowed) or blocking the Planner app in Teams removes far more than connected plans. The turn-off page applies to basic plans in the Planner app in Teams and on the web and to all plans in other Planner endpoints, and points to Project for the web for premium plans. The Teams admin page says settings and policies configured for Planner for the web also apply to Planner in Teams.

## Open questions

- Does a connection show a plan's name or tasks to people who are not members of that plan, and how are permissions checked? Watch Microsoft Planner for admins and the Planner support articles.
- Will Microsoft add a tenant or group setting for connected plans to Set-PlannerConfiguration? Watch Message center.
- Has the capability reached tenants, given that the service description lists it while the roadmap item still shows In development after its September CY2026 target?
- Are connections exposed through the Planner API in Microsoft Graph for reporting or clean-up? Watch the Graph beta Planner reference.
- What happens to connections when a linked plan is deleted, or converted between basic and premium plans?

<!-- rationale
risk: Low. The roadmap item describes linking and navigating between existing plans, with no new data source or automation; what a connection shows to people outside a linked plan is not yet documented.
cost: Medium. The Planner service description lists connected plans as Yes only for Planner and Project Plan 3; Microsoft 365 and Planner Plan 1 are listed as view only and Microsoft 365 Copilot as No, so people who link plans need that licence.
impact: Medium. Project managers and teams running several related plans notice it; other Planner users are listed as view only for connected plans.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Licence; Governance guidance; Governance controls; rationale: cost / licensing: Every person creating connections needs Planner and Project Plan 3, the only licence able to use connected plans. | Found: Existing customers may continue to use their subscriptions in line with applicable renewal and lifecycle policies. ... Plan 5 includes all Planner and Project Plan 3 capabilities, plus the following: | Fix: Replace the exclusive requirement with 'Connected plans are included with Planner and Project Plan 3; existing Planner and Project Plan 5 subscriptions also include all Plan 3 capabilities.' Use that qualification wherever the page says users must receive Plan 3 or only Plan 3 permits linking, including the cost rationale and rollout licence-assignment advice. Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description#planner-and-project-plan-5. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
- [contradicted, blocker] Cost and licensing: Caps / cost: Spending is governed by the number of Planner and Project Plan 3 licences assigned through the first control row. | Found: The payment method associated with your subscription or billing profile is charged as soon as you buy more licenses for a subscription. The licenses are immediately available for you to assign to users. | Fix: Replace the Caps paragraph with 'Licence assignment controls entitlement, not subscription spending. Subscription charges depend on licences purchased; unassigning a licence does not remove it from the subscription.' Cite https://learn.microsoft.com/microsoft-365/commerce/licenses/buy-licenses?view=o365-worldwide. Do not describe the first control row as a spending cap. | Source: https://learn.microsoft.com/microsoft-365/commerce/licenses/buy-licenses?view=o365-worldwide
- [contradicted, blocker] controls[2].governs; controls[2].note; Governance controls / applicability: IsPlannerAllowed governs all of Planner, although the row note and prose exclude premium plans in Teams and Web. | Found: This article applies to: ... Basic plans in the Planner app in Teams and Web ... All plans in other Planner endpoints ... premium plans, see Disable Project for the web or Roadmap from Microsoft 365. | Fix: Replace controls[2].governs and its rendered row heading with 'Whether basic plans in Planner in Teams and Web, and all plans in other Planner endpoints, are available'. Remove 'all of Planner' wherever it describes IsPlannerAllowed; retain the existing premium-plan qualification. Source: https://learn.microsoft.com/planner/disable-planner. | Source: https://learn.microsoft.com/planner/disable-planner
- [contradicted, blocker] controls[3].api; rendered controls table / command: Update-M365TeamsApp -Id <app-id> -IsBlocked $true blocks the Planner app in Teams. | Found: Example 3 ... Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -IsBlocked $true ... Unblocks Bookings app | Fix: Remove controls[3] and its rendered table row rather than reverse the Boolean or print an undocumented-automation absence. Retain the existing prose about blocking Planner in Teams, and append 'Microsoft's Update-M365TeamsApp reference does not consistently establish which Boolean blocks an app.' The cited example describes the same $true call as unblocking, and the parameter description does not resolve the conflict. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: documented switches / behaviour: Set-PlannerConfiguration documents a switch for Outlook calendar sync. | Found: Turn off or on Outlook calendar sync in Planner using PowerShell ... Set-PlannerConfiguration -AllowCalendarSharing $false | Fix: Cite https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync for the Outlook calendar-sync switch, or remove that example from the sentence. | Source: https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync
- [supported, minor] Governance controls: documented switches / behaviour: Set-PlannerConfiguration documents a switch for Roster container creation. | Found: run the following command to disable the creation of Roster containers in your tenant ... Set-PlannerConfiguration -AllowRosterCreation $false | Fix: Cite https://learn.microsoft.com/planner/disable-roster-containers for the Roster-container switch, or remove that example from the sentence. | Source: https://learn.microsoft.com/planner/disable-roster-containers
- [supported, minor] Governance controls: documented switches / behaviour: Set-PlannerConfiguration documents a switch for the Planner tab in shared and private channels. | Found: run the following command to disable the Planner tab for shared and private channels in your tenant ... Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false | Fix: Cite https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels for the channel-tab switch, or remove that example from the sentence. | Source: https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels
- [supported, minor] Governance controls: documented switches / behaviour: Set-PlannerConfiguration documents a switch for Planner Agent. | Found: To turn off Planner Agent and Planner Agent chat for all users: ... Set-PlannerConfiguration -AllowPlannerCopilot $false | Fix: Cite https://learn.microsoft.com/planner/turn-off-planner-agent for the Planner Agent switch, or remove that example from the sentence. | Source: https://learn.microsoft.com/planner/turn-off-planner-agent
- [supported, minor] summary; rationale: impact / licensing: Other licence holders are described generally as view only for connected plans. | Found: Connected plans^3^ | View only | View only | Yes | No ... Plan 5 includes all Planner and Project Plan 3 capabilities | Fix: Replace 'view only for other licences' in the summary with 'view only with Microsoft 365 or Planner Plan 1'. In the impact rationale, replace 'other Planner users are listed as view only' with 'Microsoft 365 and Planner Plan 1 users are listed as view only'. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
-->
