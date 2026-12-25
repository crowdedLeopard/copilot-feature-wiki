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
defaultState: "on"
action: "prepare"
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
updated: "2026-12-03"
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
version: 1
verification:
  status: "held"
  date: "2026-12-25"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 62
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "cba26cfe1d9a4cfeaa3b31a14329c9e2"
---

## What's changing

The roadmap item states that a new admin setting replaces the **Installed apps** section of Teams app setup policies, so that administrators decide per app whether it is preinstalled for all users, specific users and groups, or no users. Microsoft Learn's [Preinstall apps for your users](https://learn.microsoft.com/microsoftteams/install-teams-apps) page names this roadmap item (500637) and describes the new route: on **Teams apps > Manage apps**, select an app and choose **Edit installs**, or open the app's details page and select **Users and groups > Installs > Install app**, then choose whom to install it for.

Learn says that once app centric management is generally available, installs made through app setup policy are read only: existing installed apps remain intact, no new additions are permitted and only deletions are allowed. Other settings in app setup policies, including **Pinned apps**, remain unchanged. The same page also says that if you previously used app setup policies to install apps and then migrate, your policy settings will not be automatically migrated to the new experience. Installing an app per app also makes it available to the selected users and groups, with no separate availability step. Some apps cannot be preinstalled because they do not support the scopes admin installation needs; these show as -- on the **Manage apps** page.

This builds on app centric management, which replaces app permission policies for deciding who can use each app; Learn states that tenants are automatically migrated to it starting from April 2025. The earlier per-app install item is covered in [the app centric management install briefing](/features/microsoft-teams-app-centric-management-for-app-deployment-in-teams-admin-center/).

The roadmap record lists this item as Rolling out, in General Availability, with a target of October CY2025, for the Worldwide (Standard Multi-Tenant) cloud. Learn points to Message Center post MC795355 for the timeline.

## Why it matters

Preinstalling is how an organisation puts an app such as an IT helpdesk tool in front of new joiners without them looking for it. After this change the list that did that inside app setup policies is frozen, and every new install is set on the app's own page. Because Learn says setup-policy install settings are not carried into the new experience, an organisation that assumes its old lists moved across may find that a new team or group never receives an app it expected.

The other change is that an install now grants availability at the same time. An administrator who installs an app for a broad group to help a pilot also lets that whole group use the app. Plan installs and availability together, per app, and keep pinning in mind: it stays in app setup policies, so two screens now decide which apps a user gets and where they appear.

## Risk assessment

**Data exposure**
- Installing an app makes it available to the selected users and groups, so an install wider than the intended audience also widens who can use the app and whatever organisational data it was granted consent to read. Check **Available to** on the same **Users and groups** tab after each install.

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
- **Indirect costs.** Admin time to record each setup policy's **Installed apps** list, recreate the installs per app and check availability afterwards. An individual app may carry its own licence from its publisher; that is outside this setting.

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
- Leave **Pinned apps** in app setup policies, and check that each pinned app is also installed for the same users.
### After rollout
- Compare the per-app install lists with the recorded setup-policy lists and close gaps for new joiners.
- Search Microsoft Purview Audit for **Installed app** (`AppInstalled`) and **Uninstalled app** (`AppUninstalled`) activity to see what reached clients.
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

Installation and availability sit on the same **Users and groups** tab, and an install also grants availability to the users and groups chosen; set availability first where an app should be usable by more people than it is installed for. The `Update-M365TeamsApp` reference gives `-AppInstallType` values of Everyone, UsersandGroups and Noone, matching the three roadmap options; its syntax also lists `-InstallVersion`. The `Set-CsTeamsAppSetupPolicy` reference says the cmdlet is documented for completeness, should not be used, and that creation and modification of app setup policies should happen in the admin centre. Microsoft Graph documents installing an app in a single user's personal scope (`POST /v1.0/users/{user-id}/teamwork/installedApps`, see [Preinstall apps for your users](https://learn.microsoft.com/microsoftteams/install-teams-apps)), a per-user route beside the per-app setting. Purview Audit (Standard) keeps records for 90 days.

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

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState / default: The new per-app installation control has a documented on default. | Found: Searched: Teams app centric installation default AppInstallType preinstall admin setting. Read install-teams-apps, app-centric-management and Update-M365TeamsApp; automatic migration and app availability defaults do not establish the installation control's default. | Fix: Set defaultState to unknown. Add: 'Microsoft does not state the initial setting of the new per-app installation control.' Keep automatic app centric management migration as a separate documented fact; it does not establish this control's default.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / applicability: An allowed app with granted consent can access the specified organisational resources for the users for whom it is allowed. | Found: The app now has access to the specified resources for all users in your organization for whom the app is allowed. | Fix: Cite https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions for the data-exposure sentence's premise about access to consented organisational resources. | Source: https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions
- [supported, minor] Cost and licensing: Indirect costs / licensing: An individual Teams app may require a publisher subscription or licence separate from the installation setting. | Found: Some Teams apps require purchasing a service subscription to use app functionality. These service subscriptions are called Software as a Service (SaaS) offers. | Fix: Cite https://learn.microsoft.com/microsoftteams/purchase-third-party-apps for the sentence about an individual app carrying its own publisher licence. | Source: https://learn.microsoft.com/microsoftteams/purchase-third-party-apps
- [supported, minor] Governance controls: final sentence / behaviour: Purview Audit (Standard) keeps records for 90 days. | Found: In Audit (Standard), records are retained for 90 days, which means you can search for activities that occurred within the past three months. | Fix: Replace the sentence with: 'The Teams app-audit page still states 90 days, but the Purview auditing overview states that Audit (Standard) logs generated on or after October 17, 2023 have a default retention of 180 days.' Cite https://learn.microsoft.com/purview/audit-solutions-overview#audit-standard alongside the Teams audit page. | Source: https://learn.microsoft.com/microsoftteams/audit-app-management-activities
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist asks readers to check pinned apps, but the controls table has no pinning row. | Found: Checklist: 'Leave Pinned apps in app setup policies, and check that each pinned app is also installed for the same users.' Table: per-app installation, app availability, and legacy Installed apps only. | Fix: Remove the checklist bullet beginning 'Leave Pinned apps in app setup policies' to reconcile the checklist with the existing table without adding a row. Retain the supported explanatory prose about pinning.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks readers to search Purview Audit, but the controls table has no audit-search row. | Found: Checklist: 'Search Microsoft Purview Audit for Installed app (AppInstalled) and Uninstalled app (AppUninstalled) activity'. Table: per-app installation, app availability, and legacy Installed apps only. | Fix: Remove the checklist bullet beginning 'Search Microsoft Purview Audit' to reconcile the checklist with the existing table without adding a row. Retain the supported explanatory prose about audit events.
- [contradicted, minor] front matter: action; What's changing / consistency: The prepare action rating understates a rolling-out replacement with medium risk and an installation decision to take. | Found: action: prepare; risk: medium; status: rolling-out. What's changing: 'no new additions are permitted' and 'your policy settings will not be automatically migrated to the new experience'. | Fix: Set action to act-now: the roadmap still says Rolling out, the replacement changes existing administration without an opt-in, and the page rates the risk medium and asks administrators to rebuild installation assignments.
-->
