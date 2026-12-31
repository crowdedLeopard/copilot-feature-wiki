---
title: "Microsoft Teams: per-app installation in the Teams admin center replaces Installed apps in app setup policies"
slug: "microsoft-teams-app-deployment-in-teams-admin-center"
roadmapId: 500637
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams admins now preinstall each app for everyone, chosen users and groups, or no one from the app's own page, and the Installed apps list in app setup policies becomes read only. Rebuild planned installs per app."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: []
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Teams Apps as available in Teams Business plans and Teams Enterprise plans. Microsoft publishes no separate licence or charge for per-app installation."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","app-management","admin-controls","migration","powershell","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 500637"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500637"
    kind: "roadmap"
  - title: "Preinstall apps for your users"
    url: "https://learn.microsoft.com/microsoftteams/install-teams-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "docs"
  - title: "Set-CsTeamsAppSetupPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    kind: "docs"
  - title: "Search audit logs for app management activities and events"
    url: "https://learn.microsoft.com/microsoftteams/audit-app-management-activities"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage consent to app permissions"
    url: "https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions"
    kind: "learn"
  - title: "Purchase third-party apps"
    url: "https://learn.microsoft.com/microsoftteams/purchase-third-party-apps"
    kind: "learn"
videos: []
related: ["microsoft-teams-app-centric-management-for-app-deployment-in-teams-admin-center","app-management","microsoft-teams-unified-agent-and-app-installation-management-across-m365-and-teams-admin","auditing"]
controls:
  - governs: "Who has an individual app preinstalled (everyone, specific users or groups, no one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Installs > Install app"
      docs: "https://learn.microsoft.com/microsoftteams/install-teams-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppInstallType UsersAndGroups -InstallForOperationType Add -InstallForGroups <group ids>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Installing also makes the app available to the selected users and groups. Apps that do not support admin installation scopes show as --."
  - governs: "Which users and groups can use each app (Everyone, Specific users or groups, No one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Availability, not installation. Changes take up to 24 hours, in rare cases up to six days."
  - governs: "Legacy installs listed in an app setup policy (read only; deletions only)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > policy > Installed apps"
      docs: "https://learn.microsoft.com/microsoftteams/install-teams-apps"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <policy name> -AppPresetList $AppPresetList"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "The cmdlet reference says not to use this cmdlet and to create and modify app setup policies in the admin centre."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-25"
roadmapModified: "2025-10-22T23:15:17"
changes:
  - date: "2026-12-03"
    note: "New briefing: per-app installation replacing Installed apps in app setup policies, with install and availability controls and the read-only legacy list."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 66 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-25"
    note: "Corrected after the independent check: default state set to Not stated, action raised to act now, stale audit retention sentence and two checklist steps without table rows removed, and consent and third-party licence pages cited."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 68
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5eb35bcf7f9960237a9e0041d4af2eba"
---

## What's changing

The roadmap item states that a new admin setting replaces the **Installed apps** section of Teams app setup policies, so that administrators decide per app whether it is preinstalled for all users, specific users and groups, or no users. Microsoft Learn's [Preinstall apps for your users](https://learn.microsoft.com/microsoftteams/install-teams-apps) page names this roadmap item (500637) and describes the new route: on **Teams apps > Manage apps**, select an app and choose **Edit installs**, or open the app's details page and select **Users and groups > Installs > Install app**, then choose whom to install it for.

Learn says that once app centric management is generally available, installs made through app setup policy are read only: existing installed apps remain intact, no new additions are permitted and only deletions are allowed. Other settings in app setup policies, including **Pinned apps**, remain unchanged. The same page also says that if you previously used app setup policies to install apps and then migrate, your policy settings will not be automatically migrated to the new experience. Installing an app per app also makes it available to the selected users and groups, with no separate availability step. Some apps cannot be preinstalled because they do not support the scopes admin installation needs; these show as -- on the **Manage apps** page. Microsoft does not state the initial setting of the new per-app installation control.

This builds on app centric management, which replaces app permission policies for deciding who can use each app; Learn states that tenants are automatically migrated to it starting from April 2025. The earlier per-app install item is covered in [the app centric management install briefing](/features/microsoft-teams-app-centric-management-for-app-deployment-in-teams-admin-center/).

The roadmap record lists this item as Rolling out, in General Availability, with a target of October CY2025, for the Worldwide (Standard Multi-Tenant) cloud. Learn points to Message Center post MC795355 for the timeline.

## Why it matters

Preinstalling is how an organisation puts an app such as an IT helpdesk tool in front of new joiners without them looking for it. After this change the list that did that inside app setup policies is frozen, and every new install is set on the app's own page. Because Learn says setup-policy install settings are not carried into the new experience, an organisation that assumes its old lists moved across may find that a new team or group never receives an app it expected.

The other change is that an install now grants availability at the same time. An administrator who installs an app for a broad group to help a pilot also lets that whole group use the app. Plan installs and availability together, per app, and keep pinning in mind: it stays in app setup policies, so two screens now decide which apps a user gets and where they appear.

## Risk assessment

**Data exposure**
- Installing an app makes it available to the selected users and groups, so an install wider than the intended audience also widens who can use the app and whatever organisational data it was [granted consent](https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions) to read. Check **Available to** on the same **Users and groups** tab after each install.

**Security & identity**
- Installs and availability are assigned to users and groups; the availability page lists security groups, Microsoft 365 groups, dynamic user membership groups, nested groups and distribution lists as supported for **Specific users or groups**, and says guests cannot use an app set that way.
- Consent to an app's permissions is separate; Learn lists granting consent as a prerequisite where an app needs access to organisation information.

**Autonomy & actions**
- No change: apps are installed only for the users and groups an administrator selects.

**Change & support**
- Setup-policy installs become read only and are not automatically migrated, according to Learn. Expect helpdesk calls if new joiners stop receiving an app that a setup policy used to install.
- Learn says availability changes take up to 24 hours and in rare cases up to six days to reach the client.

## Cost and licensing

- **Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Teams Apps as available in Teams Business plans and Teams Enterprise plans. Per-app installation is an admin setting for Teams apps, and the service description names no separate licence for it.
- **Meter.** Microsoft documents no meter or charge for per-app installation at the time of writing (December 2026).
- **Indirect costs.** Admin time to record each setup policy's **Installed apps** list, recreate the installs per app and check availability afterwards. An individual app may carry [its own licence from its publisher](https://learn.microsoft.com/microsoftteams/purchase-third-party-apps); that is outside this setting.

## Scope

- **Who configures it.** The Teams admin center overview for apps says you must have a Teams Administrator role to use the Teams admin center.
- **Who receives installs.** Everyone, or the users and groups an administrator selects; apps that do not support admin installation scopes cannot be selected.
- **Prerequisites.** Learn lists allowing apps in **Org-wide app settings**, allowing the app itself, and granting consent to its permissions where needed.
- **Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and names no platforms.
- **Unchanged.** Pinned apps and the other settings in app setup policies stay where they are.

## Governance guidance

### Before rollout
- Record the **Installed apps** list of each app setup policy, with the users and groups each policy is assigned to, because Learn says these settings are not automatically migrated.
- Decide for each preinstalled app whether it installs for everyone or for named groups, and use existing groups rather than individual users.
- Check whether each app's current **Available to** setting is narrower than the planned install audience, since installing widens availability.
### At rollout
- Install each app from **Teams apps > Manage apps > app > Users and groups > Installs > Install app**, or script many apps with `Update-M365TeamsApp -AppInstallType`.
- Review **Available to** on the same tab after each install.
### After rollout
- Compare the per-app install lists with the recorded setup-policy lists and close gaps for new joiners.
- Remove entries from setup-policy **Installed apps** only after confirming the app is installed per app for the same users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who has an individual app preinstalled (everyone, specific users or groups, no one)</strong><br><small>App</small><br><small class="controls__note">Installing also makes the app available to the selected users and groups. Apps that do not support admin installation scopes show as --.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Installs › Install app <a href="https://learn.microsoft.com/microsoftteams/install-teams-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppInstallType UsersAndGroups -InstallForOperationType Add -InstallForGroups &lt;group ids&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use each app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Availability, not installation. Changes take up to 24 hours, in rare cases up to six days.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Legacy installs listed in an app setup policy (read only; deletions only)</strong><br><small>User</small><br><small class="controls__note">The cmdlet reference says not to use this cmdlet and to create and modify app setup policies in the admin centre.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › policy › Installed apps <a href="https://learn.microsoft.com/microsoftteams/install-teams-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;policy name&gt; -AppPresetList $AppPresetList</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Installation and availability sit on the same **Users and groups** tab, and an install also grants availability to the users and groups chosen; set availability first where an app should be usable by more people than it is installed for. The `Update-M365TeamsApp` reference gives `-AppInstallType` values of Everyone, UsersandGroups and Noone, matching the three roadmap options; its syntax also lists `-InstallVersion`. The `Set-CsTeamsAppSetupPolicy` reference says the cmdlet is documented for completeness, should not be used, and that creation and modification of app setup policies should happen in the admin centre. Microsoft Graph documents installing an app in a single user's personal scope (`POST /v1.0/users/{user-id}/teamwork/installedApps`, see [Preinstall apps for your users](https://learn.microsoft.com/microsoftteams/install-teams-apps)), a per-user route beside the per-app setting.

## Open questions

- Do users newly assigned to an app setup policy still receive the apps in its read-only **Installed apps** list? Watch the Preinstall apps Learn page.
- How long does a per-app install change take to reach users? Learn gives up to 24 hours for availability changes but no time for installs.
- Does removing a user or group from an app's **Installs**, or setting it to no one, uninstall the app from existing clients?
- Are per-app installs made in the Teams admin center recorded as `AppInstalled` events for each user, or as a separate admin activity? Check the Teams audit activities page.

<!-- rationale
risk: Medium. Installing an app from its page also makes it available to the users and groups chosen, and setup-policy installs become read only and are not automatically migrated, so existing install plans need rebuilding.
cost: Low. Teams Apps is listed in Teams Business and Enterprise plans; the only cost the sources show is admin time to rebuild and check installs per app.
impact: Low. Teams administrators notice the new screens; users notice only when an administrator installs, or stops installing, an app for them.
-->
