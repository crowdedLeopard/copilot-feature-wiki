---
title: "Microsoft Teams: app centric management of app availability in GCC"
slug: "microsoft-teams-app-centric-management-in-teams-admin-center-to-manage-the-apps-access-gcc"
roadmapId: 527830
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In GCC, Teams admin center replaces app permission policies with per-app availability (everyone, specific users or groups, or no one) and a default for new apps. Migration is automatic and one-way, so admins should check app access now."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Learn says deploying Teams in GCC requires a suitable Microsoft 365 Government plan; the app centric management pages name the Teams Administrator role and no separate licence or meter. Nothing specific to this feature is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","app-management","admin-controls","governance","third-party-apps","powershell","migration","gcc"]
sources:
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Plan for government clouds"
    url: "https://learn.microsoft.com/microsoftteams/platform/concepts/cloud-overview"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Update-M365UnifiedTenantSettings"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365unifiedtenantsettings"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 527830"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=527830"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-app-centric-management-in-teams-admin-center-to-manage-the-apps-a-gcc-high","microsoft-teams-app-centric-management-in-teams-admin-center-to-manage-the-apps-access-for","app-management","microsoft-teams-improved-request-flows-for-apps-and-agents-blocked-by-admins"]
controls:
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
    note: "Teams Administrator role. -AppAssignmentType also accepts UsersandGroups (with -OperationType, -Users, -Groups) and Noone. Changes take up to 24 hours."
  - governs: "Default availability of new and unmanaged third-party apps (Org-wide app settings)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Actions > Org-wide app settings > Third-party apps > Let users install and use available apps by default"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api: null
    note: "Microsoft apps and Custom apps settings sit on the same pane. Does not override apps set individually or blocked apps. Learn says third-party apps are blocked by default in GCC."
  - governs: "Whether an app is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Existing control, separate from availability. The reference's examples describe both -IsBlocked $true and $false as unblocking; use the UI when the state must be unambiguous."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-03T23:00:57"
changes:
  - date: "2026-11-30"
    note: "First briefing for the GCC roadmap item: per-app availability replaces app permission policies, with GCC's third-party default and the auto-migration conflict case."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 75
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "5da5268ca80753bbf0825a7e57029dea"
---

## What's changing

App centric management replaces Teams app permission policies with a per-app access setting in the Teams admin center. Instead of building policies and assigning them to users, an admin sets each app's availability to **Everyone**, **Specific users or groups** or **No one**, and sets a default for new apps published to the Teams app store. This roadmap item covers GCC; the record gives the status as Launched, with a January CY2026 target, as General Availability on the Web platform.

The roadmap description says existing app permission policies are migrated to maintain existing app availability. Learn says that, starting from April 2025, tenants are automatically migrated, and that during auto-migration one security group is created for each custom app permission policy, its users are added to the group, and the group is assigned to each app the policy allowed. Learn gives one exception: where the global policy allows an app and a custom policy blocks it, the app becomes available to all users of the tenant (to none for EDU customers).

The Learn page also says not all organisations have the feature and points to Message Center post MC688930 and roadmap item 151829 for timelines; it gives no GCC-specific schedule. If the **Permission policies** page still shows policies, Learn says you can keep using them or migrate yourself with the **Get started** wizard.

Microsoft lists the feature under separate roadmap items for other clouds: GCC High (569433) and DoD (569434), both Rolling out with a November CY2026 target. This page covers item 527830 for GCC only.

## Why it matters

This changes how a GCC Teams administrator decides who can use which app. Learn says that after the switch you can't access, edit or use permission policies, and the migration can't be reverted, so runbooks, scripts and change tickets built around policies need rewriting around per-app availability and the security groups the migration creates.

The arrival is automatic, per Learn's description of auto-migration. The exposure is not new data access but an unnoticed change in who can install an app: the conflict case can widen an app to the whole tenant, and **Everyone** includes guests. In GCC this matters most for third-party apps, which Learn says are blocked by default in Microsoft 365 Government deployments of Teams.

## Risk assessment

**Data exposure**
- Learn says **Everyone** makes an app available to all org users, new users and guests, while **Specific users or groups** excludes guests even if they are assigned. Apps set to Everyone after migration reach guests too; check them on the per-app availability row.
- The auto-migration conflict case (allowed in the global policy, blocked in a custom policy) makes the app available to all users of the tenant. A third-party app meant for a subset can widen; review it after migration.

**Security & identity**
- Per-app access rests on group membership. Whoever can change the security groups the migration creates, or the Microsoft 365 groups and distribution lists you assign, controls app access.
- Learn says previously blocked apps stay unavailable: their status shows as unblocked but availability is **No one**. Users can still see them in the store and request access.

**Autonomy & actions**
- No change: the feature decides who can install and use an app, and Learn describes no new automatic behaviour beyond the migration.

**Change & support**
- Availability changes take up to 24 hours, and in rare cases up to six days, to reach the client, per Learn. Expect calls about apps not yet visible.
- Learn says availability can't be updated in bulk in the Teams admin center, but can through PowerShell.

## Cost and licensing

Learn's government-cloud page says that to deploy Teams in GCC you must purchase a suitable Microsoft 365 Government plan; app centric management is part of the Teams admin center that comes with that deployment. The app centric management and Manage apps pages name the Teams Administrator role as the requirement and publish no separate licence, price or meter for this feature.

The cost known today is admin time: inventorying the old policies, reviewing each app's availability, managing the security groups created by migration, and scripting bulk changes.

## Scope

**Cloud and platform:** GCC, Web, per the roadmap record. Learn's government-cloud table lists Manage apps in Teams Admin Center and third-party apps as available in GCC, and says third-party apps are turned off by default for GCC.

**Who configures it:** Learn says you must have a Teams Administrator role to use the Teams admin center.

**Assignment:** supported group types are security groups, Microsoft 365 groups, dynamic user membership groups, nested groups and distribution lists. Up to 99 users or groups can be added to an app at a time.

**Rollout:** Launched, January CY2026 target (roadmap record). Learn describes automatic migration starting from April 2025, without a GCC-specific date.

## Governance guidance

### Before rollout
- Check whether the **Permission policies** page still shows policies; if it does, inventory which apps each policy allows or blocks before the migration wizard or auto-migration runs.
- Find apps that the global policy allows and a custom policy blocks; Learn says auto-migration makes these available to all users of the tenant.
- Agree who owns the security groups the migration creates and who may change their membership.

### At rollout
- Open each sensitive app's **Users and groups** tab and confirm its availability matches the policy it replaced (per-app availability row).
- Check the Org-wide app settings default for third-party apps, which Learn says are blocked by default in GCC (org-wide default row).
- Review apps shown as unblocked with availability **No one**; Learn says these were blocked before migration.

### After rollout
- Script bulk availability changes with `Update-M365TeamsApp`, since the Teams admin center does not update availability in bulk.
- Re-check apps set to **Everyone** for guest access.
- Use the **Apps** tab on a user's details page under **Manage users** to confirm what a user can reach when tickets arrive.
- Retire runbooks that refer to permission policies.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can use each app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Teams Administrator role. -AppAssignmentType also accepts UsersandGroups (with -OperationType, -Users, -Groups) and Noone. Changes take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default availability of new and unmanaged third-party apps (Org-wide app settings)</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft apps and Custom apps settings sit on the same pane. Does not override apps set individually or blocked apps. Learn says third-party apps are blocked by default in GCC.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Actions › Org-wide app settings › Third-party apps › Let users install and use available apps by default <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Existing control, separate from availability. The reference's examples describe both -IsBlocked $true and $false as unblocking; use the UI when the state must be unambiguous.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

App availability and app status are separate. Learn says that to allow an app you must set every control, and to block it any one is enough; after migration, previously blocked apps show as unblocked with availability **No one**.

Org-wide app settings apply to new store apps and to existing apps whose availability you have not changed. They do not apply to apps you saved as Specific users and groups, Everyone or No one, or to blocked apps.

The `Update-M365UnifiedTenantSettings` reference lists `GlobalApp`, `DefaultApp` and `PrivateApp` as setting names without saying which Org-wide app setting each changes, so no call is given for the default row. Role: Teams Administrator.

## Open questions

- When did, or will, automatic migration reach a given GCC tenant? Learn points to MC688930 and gives no GCC-specific date.
- Which `Update-M365UnifiedTenantSettings` setting name maps to each Org-wide app setting, so the defaults can be scripted? Watch the cmdlet reference.
- Does `-IsBlocked $true` block or unblock an app? The reference's examples describe both values as unblocking.
- Does per-app availability behave differently in GCC from the commercial cloud beyond the third-party default? Watch the Teams government-cloud pages.

<!-- rationale
risk: Medium. Learn says migrated tenants can no longer use or edit permission policies and cannot revert, and one policy-conflict case makes a restricted app available to all users of the tenant.
cost: Low. Learn names a Teams Administrator role and a Microsoft 365 Government plan for Teams in GCC, and no separate licence or meter for this feature; the known cost is admin time to review availability.
impact: Low. Teams administrators get new screens and rules; users notice only where an app's availability changes, such as the conflict case Learn describes.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: other clouds / record: GCC High app centric management is tracked by roadmap item 569433. | Found: "id": 569433; "title": "Microsoft Teams: App centric management in Teams Admin Center to manage the Apps access for tenants, end-users, and groups in GCC High" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=569433 to sources for the GCC High item identity, status and target.
- [supported, minor] What's changing: other clouds / record: DoD app centric management is tracked by roadmap item 569434. | Found: "id": 569434; "title": "Microsoft Teams: App centric management in Teams Admin Center to manage the Apps access for tenants, end-users, and groups in DoD" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=569434 to sources for the DoD item identity, status and target.
- [supported, minor] controls[0].note; Risk assessment: Change & support / behaviour: Availability changes take up to 24 hours. | Found: It takes up to 24 hours for the availability changes to take effect. In rare cases, it might take up to six days for the changes to reflect in the client. | Fix: Replace 'Changes take up to 24 hours.' in controls[0].note and the rendered note with 'Changes take up to 24 hours; in rare cases, up to six days to reflect in the client.' The prose already gives the qualification. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's per-user app-access inspection has a corresponding controls-table row. | Found: Use the Apps tab on a user's details page under Manage users to confirm what a user can reach when tickets arrive. The controls table covers per-app availability, org-wide defaults and app allow/block, not per-user inspection. | Fix: Remove the After rollout bullet 'Use the Apps tab on a user's details page under Manage users to confirm what a user can reach when tickets arrive.' It has no corresponding controls-table row; do not add a row.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist's inspection of legacy permission-policy settings has a corresponding controls-table row. | Found: Check whether the Permission policies page still shows policies; if it does, inventory which apps each policy allows or blocks. Find apps that the global policy allows and a custom policy blocks. The table contains no permission-policy inspection row. | Fix: Remove the first two Before rollout bullets, which instruct readers to inspect legacy permission-policy controls absent from the table. Keep the documented migration and conflict explanations in What's changing; do not add a controls row.
-->
