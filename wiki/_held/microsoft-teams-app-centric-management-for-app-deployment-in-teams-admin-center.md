---
title: "Microsoft Teams: install apps for users per app with app centric management in the Teams admin center"
slug: "microsoft-teams-app-centric-management-for-app-deployment-in-teams-admin-center"
roadmapId: 394274
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Admins now preinstall each Teams app for everyone, chosen users and groups, or no one from the app itself, replacing the Installed apps section of app setup policies. Check which policy installs carry over before relying on them."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2024"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Teams Apps as available in Teams Business plans and Teams Enterprise plans. Microsoft publishes no separate licence or charge for installing apps through app centric management."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","app-management","admin-controls","third-party-apps","migration","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 394274"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=394274"
    kind: "roadmap"
  - title: "Preinstall apps for your users"
    url: "https://learn.microsoft.com/microsoftteams/install-teams-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "docs"
  - title: "Set-CsTeamsAppSetupPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    kind: "docs"
  - title: "Use setup policies to manage, install and pin agents and apps for users"
    url: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Grant and manage consent to Teams app permissions"
    url: "https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-unified-agent-and-app-installation-management-across-m365-and-teams-admin","microsoft-teams-unified-agent-and-app-availability-management-across-m365-and-teams-admin","microsoft-teams-app-centric-management-in-teams-admin-center-to-manage-the-apps-access-gcc","microsoft-teams-m365-admin-centers-manage-teams-apps-that-work-on-outlook-and-m365-app"]
controls:
  - governs: "Who has an individual app preinstalled (everyone, specific users or groups)"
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
    note: "Availability, not installation. Learn says availability changes take up to 24 hours, rarely up to six days."
  - governs: "Legacy installs listed in an app setup policy (read only after migration; deletions only)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > policy > Installed apps"
      docs: "https://learn.microsoft.com/microsoftteams/install-teams-apps"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <policy name> -AppPresetList <AppPreset[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "The cmdlet reference says not to use this cmdlet to create or modify app setup policies; use the Teams admin center."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-31T23:15:47"
changes:
  - date: "2026-12-02"
    note: "New briefing: per-app installation under app centric management, the read-only Installed apps section of app setup policies, and the roadmap and Learn disagreement on migrating installs."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 44
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "43671602e103d2afe2249d782c361f55"
---

## What's changing

Teams administrators now choose who has a Teams app preinstalled from the app's own page in the Teams admin center, instead of listing apps under **Installed apps** in app setup policies. The roadmap item describes three options per app: 'Deployed to all users', 'Deployed to specific users and groups' or 'Deployed to no users'. Microsoft Learn describes the step as selecting an app on **Teams apps > Manage apps** and choosing whom to install it for, either with **Edit installs** on the list or from **Users and groups > Installs > Install app** on the app's details page. Installing an app this way also makes it available to the selected users and groups, with no separate availability step.

This is part of app centric management, which also replaces app permission policies for deciding who may use each app (see [app centric management](https://learn.microsoft.com/microsoftteams/app-centric-management)). Learn states that tenants are automatically migrated to app centric management starting from April 2025, and that once it is generally available, installs using app setup policy are read only: existing installed apps remain intact, no new additions are permitted and only deletions are allowed. Pinned apps and the other settings in app setup policies stay where they are.

The sources disagree on what happens to existing installs. The roadmap item states that the Installed apps section of app setup policies will be migrated to maintain existing admin settings. The Learn page says that if you previously used app setup policies to install apps and then migrate, your policy settings will not be automatically migrated to the new experience. Some apps cannot be preinstalled at all because they do not support the scopes admin installation needs; these show as -- on the Manage apps page.

The roadmap record lists the item as Launched, in General Availability, targeted for July CY2024, for the Worldwide (Standard Multi-Tenant) cloud on Desktop.

## Why it matters

Preinstalling is how an organisation puts an app, such as an IT helpdesk app, in front of new employees without them installing it. After migration, the list that did this is frozen inside app setup policies, and new installs are set app by app. If nobody acts, the existing installs stay as they were, but in the Teams admin center any new install is made on the app's page, and an install now widens who can use the app at the same time.

The disagreement between the roadmap and Learn about migrating install settings is the practical risk: an organisation that assumes its setup-policy installs were carried into the new experience may find that later changes, such as adding a group, have nowhere to go except the per-app install list. Plan to rebuild the install list per app rather than assuming it moved.

## Risk assessment

**Data exposure**
- Installing an app makes it available to the selected users and groups, so an install scoped wider than the app's intended audience also widens who can use it. Review **Available to** on the same tab after each install.
- Apps that request Microsoft Graph permissions need consent; the consent page says only Global Administrators can grant it, which limits who can open an app's data access.

**Security & identity**
- No change to sign-in or identity: the install and availability lists use the tenant's users and groups.

**Autonomy & actions**
- No change: the feature installs apps only when an administrator selects them.

**Change & support**
- Installs listed in app setup policies become read only after migration, and Learn says they are not automatically migrated, while the roadmap says they are. Expect helpdesk questions if an app that new joiners used to receive stops appearing.
- Pinning stays in app setup policies while installation moves to the app's page, so two screens now decide which apps a user gets and where they are pinned.

## Cost and licensing

- **Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Teams Apps as available in Teams Business plans and Teams Enterprise plans. App centric installation is an admin setting inside that feature, and Microsoft publishes no separate licence or charge for it.
- **Meter.** No meter is documented for this feature at the time of writing (December 2026).
- **Indirect costs.** Admin time to inventory the Installed apps lists in each app setup policy, recreate them per app, and review availability afterwards.

## Scope

- **Who configures it.** The Teams admin center overview says you must have a Teams Administrator role to use the Teams admin center. Granting consent to an app's Microsoft Graph permissions needs a Global Administrator.
- **Who receives installs.** Users and groups an administrator selects, or everyone. Apps that do not support admin installation scopes cannot be selected.
- **Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and Desktop.
- **Rollout.** Arrives with app centric management, to which Learn says tenants are automatically migrated starting from April 2025. A tenant whose app setup policy page shows the app centric management message is using the new experience.
- **Out of scope.** Pinning, custom app upload and the other settings in app setup policies are unchanged.

## Governance guidance

### Before rollout
- Record the list under **Installed apps** in each app setup policy, with the users and groups each policy is assigned to, because Learn says these settings are not automatically migrated.
- Decide for each preinstalled app whether it should install for everyone or for named groups, and prefer existing security groups over individual users.
- Ask a Global Administrator to grant consent for any app that requests Microsoft Graph permissions before it is installed for users.
### At rollout
- Install each app from **Teams apps > Manage apps > app > Users and groups > Installs > Install app**, or script it with `Update-M365TeamsApp -AppInstallType` for many apps.
- Check **Available to** on the same tab after each install, since installing also makes the app available to the selected users and groups.
- Keep pinning in app setup policies and confirm the pinned apps there still match the apps you now install.
### After rollout
- Compare the per-app install lists against the recorded setup-policy lists and close any gaps for new joiners.
- Confirm what deleting an entry under **Installed apps** does to existing users before removing it, since deletion is the only change Learn allows there.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who has an individual app preinstalled (everyone, specific users or groups)</strong><br><small>App</small><br><small class="controls__note">Installing also makes the app available to the selected users and groups. Apps that do not support admin installation scopes show as --.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Installs › Install app <a href="https://learn.microsoft.com/microsoftteams/install-teams-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppInstallType UsersAndGroups -InstallForOperationType Add -InstallForGroups &lt;group ids&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use each app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Availability, not installation. Learn says availability changes take up to 24 hours, rarely up to six days.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Legacy installs listed in an app setup policy (read only after migration; deletions only)</strong><br><small>User</small><br><small class="controls__note">The cmdlet reference says not to use this cmdlet to create or modify app setup policies; use the Teams admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › policy › Installed apps <a href="https://learn.microsoft.com/microsoftteams/install-teams-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;policy name&gt; -AppPresetList &lt;AppPreset[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Installation and availability are set on the same **Users and groups** tab, and an install also grants availability to the users and groups chosen; set availability first if an app should be usable by more people than it is installed for. The `Set-CsTeamsAppSetupPolicy` reference says the cmdlet is documented for completeness and should not be used to create or modify app setup policies, which Microsoft wants changed in the Teams admin center. Microsoft Graph also documents installing an app in a single user's personal scope (`POST /v1.0/users/{user-id}/teamwork/installedApps`, see [Preinstall apps for your users](https://learn.microsoft.com/microsoftteams/install-teams-apps)), which is a per-user route alongside the per-app setting. Learn gives the Teams Administrator role for the Teams admin center and Global Administrator for consent to Graph permissions.

## Open questions

- Were the Installed apps lists in your app setup policies carried into app centric management, as the roadmap item states, or not, as the Learn page states? Check the app's **Installs** tab and watch Message center.
- Do users newly assigned to an app setup policy still receive the apps in its read-only Installed apps list after migration?
- Does deleting an app from Installed apps, or removing a user from an app's installs, uninstall it from users' Teams clients?
- How long does an install change take to reach users? Learn gives up to 24 hours for availability changes but states no time for installs.

<!-- rationale
risk: Medium. Installing an app also makes it available to the users chosen, and installs set in app setup policies become read only, so existing install plans need re-checking.
cost: Low. Teams apps are part of the Teams Business and Enterprise plans; the only cost the sources show is admin time to move and review installs.
impact: Low. Teams administrators notice the new screens; users see a change only when an administrator installs or removes an app for them.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Scope; Governance guidance: Before rollout; Governance controls / role: Granting consent to an app's Graph permissions requires a Global Administrator, without distinguishing org-wide admin consent from permitted user consent. | Found: You can configure user consent settings to let users consent to selected permissions (recommended approach) and use apps that require only these specific permissions without needing admin consent. | Fix: Qualify each Global Administrator consent statement as org-wide admin consent for custom and third-party apps in the Teams admin center. Replace the blanket rule with: 'For custom and third-party apps, only Global Administrators can grant org-wide admin consent to Graph permissions in the Teams admin center. Where user consent settings allow it, users can consent to selected low-risk delegated Graph permissions without admin consent.' In Before rollout, replace the consent bullet with: 'Ask a Global Administrator to grant org-wide admin consent where a custom or third-party app requires it before installation.' Source: https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions. | Source: https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions
- [unsupported, major] Risk assessment: Security & identity / behaviour: This feature makes no change to sign-in or identity. | Found: Searched: 'Teams app centric management installation no changes sign-in identity authentication'. Read install-teams-apps, app-centric-management and sign-in-teams search excerpts; none states that this deployment change leaves sign-in or identity unchanged. | Fix: Remove 'No change to sign-in or identity:' and retain the narrower supported statement: 'The install and availability lists use the tenant's users and groups.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The governance checklist's consent control has no corresponding controls-table row. | Found: Checklist: 'Ask a Global Administrator to grant consent'. Table rows cover installation, availability and legacy Installed apps only. | Fix: The Before rollout consent step has no corresponding controls-table row. Do not add a row in this correction; remove that checklist bullet or retain the corrected consent guidance as context outside the checklist.
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The governance checklist's pinning control has no corresponding controls-table row. | Found: Checklist: 'Keep pinning in app setup policies and confirm the pinned apps there still match the apps you now install.' Table rows cover installation, availability and legacy Installed apps only. | Fix: The At rollout pinned-apps check has no corresponding controls-table row. Do not add a row in this correction; remove that checklist bullet or retain it as contextual advice outside the checklist.
-->
