---
title: "Microsoft Teams: AI workflow templates in the Workflows app"
slug: "microsoft-teams-ai-workflows-in-workflows-app"
roadmapId: 500379
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users get Copilot-powered AI workflow templates in the Workflows app. They are off unless the Workflows app is enabled, run in an auto-created Microsoft 365 environment, and need a Microsoft 365 Copilot licence. Check the app's status now."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "September CY2025"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "off"
action: "prepare"
licensing:
  model: "per-user"
  notes: "The Power Platform page for the environment behind Teams AI workflows says a user must be assigned a Microsoft 365 Copilot licence with the Microsoft Copilot with graph-grounded chat app to be provisioned in it. No meter or price specific to AI workflows is published."
audiences: ["m365-admin","power-platform-admin","service-owner","end-user"]
tags: ["teams-workflows","teams","m365-copilot","scheduled-prompts","app-management","data-policies","power-platform-admin-center","automation"]
sources:
  - title: "Microsoft 365 Roadmap 500379"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500379"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft 365 environment for recurring Copilot prompts"
    url: "https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts"
    kind: "learn"
  - title: "Install the Workflows app in Microsoft Teams"
    url: "https://learn.microsoft.com/power-automate/teams/install-teams-app"
    kind: "learn"
  - title: "Manage scheduled prompts for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/manage/scheduled-prompts"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Whether the Workflows app, and so AI workflows, is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Workflows app, and so AI workflows, is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, required to be provisioned in the environment that runs AI workflows (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, required to be provisioned in the environment that runs AI workflows (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","app-management","microsoft-teams-generate-workflow-field-values-with-ai","m365-copilot-add-m365-copilot-to-teams-workflows"]
controls:
  - governs: "Whether the Workflows app, and so AI workflows, is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Covers the whole Workflows app. The release notes say AI Workflows are off by default unless the Workflows app is enabled. Tenants not migrated to unified app management also allow it under Integrated apps."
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
    note: "The reference lists Everyone, UsersandGroups and Noone for -AppAssignmentType. Changes take up to 24 hours to apply."
  - governs: "Which users hold a Microsoft 365 Copilot licence, required to be provisioned in the environment that runs AI workflows"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Licence requirement stated on the Power Platform page for the Microsoft 365 environment for recurring Copilot prompts."
  - governs: "Switch for AI workflows separate from the rest of the Workflows app"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents access to AI Workflows only through Teams app management settings for the Workflows app."
  - governs: "Customer data policy over the connectors AI workflows use in the Microsoft 365 environment"
    scope: "environment"
    ui: null
    api: null
    note: "Microsoft sets a fixed data policy allowing Microsoft 365 Copilot actions, Teams and Outlook; tenant and environment data policies don't apply and custom ones cannot be applied."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-07"
    note: "New briefing: launched AI workflow templates in the Teams Workflows app, the Microsoft 365 environment that runs them, and the Workflows app and licence controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: Workflows app access guidance now notes that tenants not migrated to unified app management must also allow the app on the Integrated apps page; impact rationale narrowed to Power Platform administrators."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "b2f3c7072636cab4da060c81ff111b57"
---

## What's changing

AI Workflows add Copilot-powered templates to the Workflows app in Microsoft Teams (the Teams app formerly called Power Automate). Microsoft's Microsoft 365 Copilot release notes of November 4, 2026 describe them as "Copilot-powered scheduled prompts" that users pick from templates and customise to automate recurring tasks.

On arrival, the release notes state that admins control access through Teams app management settings, and that AI Workflows are off by default unless the Workflows app is enabled. In a tenant where the Workflows app is already allowed, that condition may already be met.

Behind the scenes, Power Platform creates a production environment named **Microsoft 365** the first time a user with a Copilot licence uses a recurring Copilot feature; Microsoft's page for that environment names AI workflow templates from the Workflows app in Microsoft Teams as one such feature, alongside scheduled prompts from Microsoft 365 Copilot. Only one such environment is created per tenant, in the region closest to the default region of the Microsoft Entra tenant.

The roadmap record lists the item as **Launched**, targeted for September CY2025, in General Availability and Targeted Release, on Desktop and Mac, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The governance that applies here is not the Power Platform governance you may already run. The Microsoft 365 environment has a fixed data policy that allows only Microsoft 365 Copilot actions, Microsoft Teams and Outlook (Office 365 Outlook) connectors, and Microsoft states that tenant-level and environment-level data policies don't apply to it. That narrows what these workflows can connect to, but it also means your own data policies are not the control: the Workflows app's status in the Teams admin center and who holds a Microsoft 365 Copilot licence are. For tenants not migrated to unified app management, Microsoft's app centric management page says to allow apps in both the Teams admin center and the **Integrated apps** page in the Microsoft 365 admin center; for migrated tenants, allowing them in either admin centre is sufficient.

If nobody acts, the outcome depends on the Workflows app. Where it is already enabled, expect Copilot-licensed users to find AI workflows there and a new **Microsoft 365** environment to appear in the Power Platform admin center the first time one is used. Confirm the app's status now rather than learning of the feature from that environment.

## Risk assessment

**Data exposure**
- The environment's fixed data policy blocks all connectors except Microsoft 365 Copilot actions, Microsoft Teams and Outlook (Office 365 Outlook). Tenant and environment data policies don't apply to this environment, so your own Power Platform data policies do not change what it allows. Confirm what data each AI workflow template reads before allowing the app widely.
- Environment storage is excluded from the tenant's capacity calculations and does not appear on capacity pages, so capacity reports will not show its growth.

**Security & identity**
- Users get the **Microsoft 365 Copilot Actions Access** security role through the environment's default team and are not given **Environment Maker** permissions by default. They have no direct access to create, run or share connections or to create apps, flows, custom connectors or bots there.

**Autonomy & actions**
- Microsoft describes AI workflows as scheduled prompts, so expect each one to run on its schedule after the user sets it up, rather than only when the user asks.

**Change & support**
- Deleting the **Microsoft 365** environment does not stop the feature: Microsoft states it is recreated automatically when recurring Copilot prompts are used again. Expect questions from Power Platform administrators about an environment nobody requested.

## Cost and licensing

**Licence.** Microsoft's page on the Microsoft 365 environment for recurring Copilot prompts states that a user must be assigned a Microsoft 365 Copilot licence with the Microsoft Copilot with graph-grounded chat app to be provisioned in the environment. That environment is the one Microsoft names as supporting Teams AI workflows.

**Meter.** No meter, Copilot Credits rate or price specific to AI workflows is published at the time of writing (December 2026).

**Indirect costs.** Storage used by the environment is excluded from the tenant's Power Platform capacity calculations, per the same page. Expect admin time to review the Workflows app's availability and to explain the new environment.

**Not yet published.** Whether users without a Microsoft 365 Copilot licence see AI workflow templates in the Workflows app at all.

## Scope

- **Users:** Teams users with access to the Workflows app; provisioning in the environment requires a Microsoft 365 Copilot licence with the Microsoft Copilot with graph-grounded chat app.
- **Platforms:** Desktop and Mac, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. Microsoft's Workflows app page states the Workflows app isn't available in Microsoft 365 Government tenants.
- **Rollout:** Launched; General Availability and Targeted Release.
- **Roles:** the Workflows app is managed in the Teams admin center; admins see and can delete the **Microsoft 365** environment in the Power Platform admin center.

## Governance guidance

### Before rollout
- Check the Workflows app's status in the Teams admin center (Teams apps > Manage apps) to know whether AI workflows are already reachable; if your organisation isn't migrated to unified app management, check the **Integrated apps** page in the Microsoft 365 admin center too, since the app must be allowed in both.
- Decide which users and groups should have the Workflows app, and set its availability through app centric management.
- List who holds Microsoft 365 Copilot licences, since only they are provisioned in the environment that runs AI workflows.
- Brief Power Platform administrators that a **Microsoft 365** environment will be created automatically and is governed by a fixed data policy, not by tenant data policies.

### At rollout
- Block the Workflows app, or narrow its availability, if your organisation is not ready for Copilot-powered scheduled prompts in Teams.
- Tell users that AI workflows are scheduled Copilot prompts and need a Microsoft 365 Copilot licence.

### After rollout
- Watch the Power Platform admin center for the **Microsoft 365** environment, and record it as Microsoft-managed rather than deleting it, since it is recreated on next use.
- Review Microsoft 365 Copilot licence assignments when users ask for AI workflows they cannot see.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Workflows app, and so AI workflows, is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Covers the whole Workflows app. The release notes say AI Workflows are off by default unless the Workflows app is enabled. Tenants not migrated to unified app management also allow it under Integrated apps.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Workflows app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">The reference lists Everyone, UsersandGroups and Noone for -AppAssignmentType. Changes take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, required to be provisioned in the environment that runs AI workflows</strong><br><small>User</small><br><small class="controls__note">Licence requirement stated on the Power Platform page for the Microsoft 365 environment for recurring Copilot prompts.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for AI workflows separate from the rest of the Workflows app</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents access to AI Workflows only through Teams app management settings for the Workflows app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Customer data policy over the connectors AI workflows use in the Microsoft 365 environment</strong><br><small>Environment</small><br><small class="controls__note">Microsoft sets a fixed data policy allowing Microsoft 365 Copilot actions, Teams and Outlook; tenant and environment data policies don't apply and custom ones cannot be applied.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft's release notes say access to AI Workflows is controlled through Teams app management settings, so the Workflows app rows are the deciding controls; they cover the whole Workflows app, not AI workflows alone. For tenants not migrated to unified app management, allow the Workflows app in both the Teams admin center and the **Integrated apps** page in the Microsoft 365 admin center. For migrated tenants, allowing it in either admin centre is sufficient. Availability changes through app centric management take up to 24 hours, and in rare cases up to six days, to reach clients. The Update-M365TeamsApp reference describes -IsBlocked as the app's state in the tenant, but its examples describe -IsBlocked $true as unblocking; test the value before scripting a block. The environment's data policy is set by Microsoft: tenant-level and environment-level data policies don't apply to it and custom policies cannot be applied.

## Open questions

- In a tenant where the Workflows app is already allowed, do AI workflows appear for users with no further admin step? Watch the Microsoft 365 Copilot release notes.
- Do users without a Microsoft 365 Copilot licence see AI workflow templates in the Workflows app, or only fail when running them?
- Does the **Allow the use of connected experiences in Office** setting, which governs legacy scheduled prompts, also affect Teams AI workflows?
- Are AI workflows listed anywhere an admin can inventory them, given that other Workflows app flows sit in the default environment?
- Will a setting for AI workflows separate from the Workflows app be added to the Teams admin center?

<!-- rationale
risk: Medium. AI workflows run in a Microsoft-managed Power Platform environment whose fixed data policy your own tenant and environment data policies do not reach; the Workflows app's status in Teams is the documented gate.
cost: Medium. Microsoft documents a Microsoft 365 Copilot licence as the requirement for users to be provisioned in the environment that runs Teams AI workflows; no separate meter for AI workflows is documented.
impact: Medium. Copilot-licensed Teams users who open the Workflows app on desktop or Mac notice it; Power Platform administrators see a new Microsoft 365 environment appear in the Power Platform admin center.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; rationale: impact / behaviour: AI Workflows provide Copilot-powered templates in the Microsoft Teams Workflows app. | Found: AI Workflows are available in the Workflows app in Microsoft Teams. Users can use these Copilot-powered scheduled prompts to automate complex tasks and support day-to-day work. | Fix: Add: 'The roadmap lists this item as launched and the Copilot release notes describe it as available, but Microsoft Support still labels the Workflows app public preview.' Cite https://support.microsoft.com/topic/b7023604-c62a-44d3-a097-fddb68e41ff3?preview=true, which states: 'The Workflows app in Microsoft Teams is available as part of the public preview program'. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes
- [supported, minor] What's changing, third paragraph / behaviour: The environment page lists Microsoft 365 Copilot scheduled prompts alongside Teams AI workflow templates. | Found: The following list includes examples of Copilot features that support recurrence: - Scheduled prompts from Microsoft 365 Copilot - AI workflow templates from the Workflows app in Microsoft Teams | Fix: Replace 'alongside scheduled prompts from Microsoft 365 Copilot' with 'alongside legacy Power Platform scheduled prompts from Microsoft 365 Copilot; the scheduled-prompts management page says those retire on January 25, 2027, while replacement scheduled tasks no longer use a Power Platform environment'. The qualification is documented at the already-cited https://learn.microsoft.com/copilot/manage/scheduled-prompts. Do not extend that retirement to Teams AI workflows. | Source: https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts
- [supported, minor] Risk assessment: Security & identity / role: Users receive the Microsoft 365 Copilot Actions Access security role through the environment's default team. | Found: A security role, Microsoft 365 Copilot Actions Access, is created in the environment and is assigned to the default team, which provides users with the permissions to use the feature. | Fix: Append to the role sentence: '; the parallel legacy scheduled-prompts environment page names the role Microsoft Copilot Actions Access instead.' Cite https://learn.microsoft.com/copilot/manage/scheduled-prompts-environment, which states: 'Power Platform creates a security role for the environment named Microsoft Copilot Actions Access.' Retain the role name given by the Teams-relevant recurring-prompts page. | Source: https://learn.microsoft.com/power-platform/admin/recurring-copilot-prompts
- [contradicted, minor] Governance guidance: Before rollout, first bullet; Governance controls / consistency: Every control the governance checklist asks readers to check has a controls-table row. | Found: Checklist: 'check the Integrated apps page in the Microsoft 365 admin center too'. The table covers Teams app status, Teams app availability, Copilot licensing and two absent controls, but has no Integrated apps row. | Fix: Remove '; if your organisation isn't migrated to unified app management, check the Integrated apps page in the Microsoft 365 admin center too, since the app must be allowed in both' from the first Before rollout bullet. Preserve the supported both-admin-centres qualification in Why it matters and Governance controls. Do not add a control row.
-->
