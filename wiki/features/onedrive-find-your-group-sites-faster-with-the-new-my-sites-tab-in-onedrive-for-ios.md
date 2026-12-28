---
title: "OneDrive for iOS: My Sites tab lists the group-connected SharePoint sites you own or belong to"
slug: "onedrive-find-your-group-sites-faster-with-the-new-my-sites-tab-in-onedrive-for-ios"
roadmapId: 566531
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft plans a My Sites tab in the OneDrive iOS app that lists every group-connected SharePoint site a user owns or belongs to. It follows existing group membership; Microsoft has not stated how it is enabled, but stale memberships become easier to see."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans and as a standalone plan, and the OneDrive service description lists mobile features in every plan. Nothing specific to the My Sites tab is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","sharepoint","ios","mobile","microsoft-365-groups","user-experience"]
sources:
  - title: "OneDrive: Find your group sites faster with the new My Sites tab in OneDrive for iOS"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566531"
    kind: "roadmap"
  - title: "Sharing and permissions in the SharePoint modern experience"
    url: "https://learn.microsoft.com/sharepoint/modern-experience-sharing-permissions"
    kind: "learn"
  - title: "Add or remove members from Microsoft 365 groups using the admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Connect to a Microsoft 365 group"
    url: "https://learn.microsoft.com/sharepoint/dev/transform/modernize-connect-to-office365-group"
    kind: "learn"
  - title: "Which users are owners or members of a Microsoft 365 group, and so which group-connected sites they own or belong to (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/create-groups/manage-groups"
    kind: "learn"
  - title: "Which users are owners or members of a Microsoft 365 group, and so which group-connected sites they own or belong to (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/group-post-members"
    kind: "learn"
  - title: "Which apps an Intune app protection policy protects on iOS, including OneDrive (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Which apps an Intune app protection policy protects on iOS, including OneDrive (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-managedappprotection-targetapps"
    kind: "learn"
videos: []
related: ["onedrive-refreshed-libraries-view-in-onedrive-web","onedrive-presentation-mode-for-pdfs-in-the-ios-app-on-ipad","onedrive-pdf-annotation-for-sensitivity-label-protected-pdfs-in-the-onedrive-apps-ios-and"]
controls:
  - governs: "Whether the My Sites tab appears in OneDrive for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, PowerShell or Graph property, or app configuration key for this tab at the time of writing (November 2026)."
  - governs: "Which users are owners or members of a Microsoft 365 group, and so which group-connected sites they own or belong to"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Teams & groups > Active teams & groups > group > Membership > Members > Add"
      docs: "https://learn.microsoft.com/microsoft-365/admin/create-groups/manage-groups"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{group-id}/members/$ref"
      docs: "https://learn.microsoft.com/graph/api/group-post-members"
    note: "Group members become site members. Admin centre changes need Exchange, Groups or User administrator. X beside a member removes them. The request body sets @odata.id to the member to add."
  - governs: "Which apps an Intune app protection policy protects on iOS, including OneDrive"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedappprotection-targetapps"
    note: "Existing control that targets apps; Core Microsoft Apps includes OneDrive. The request body sets apps. The Graph API for Intune requires an active Intune licence."
confidence: "low"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-23T23:15:39"
changes:
  - date: "2026-11-30"
    note: "New briefing: My Sites tab planned for OneDrive on iPhone and iPad, with group membership and app protection as the controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the summary, which said no admin action is required: Microsoft has not stated how the tab is enabled. Completed the group membership and Intune app protection admin paths."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c4b98be5fd53bdc55d45c0da7e954a9a"
---

## What's changing

Microsoft plans a **My Sites** tab in the OneDrive app for iPhone and iPad that lists every group-connected SharePoint site the user owns or belongs to. According to the roadmap item, users can browse the full list and go straight to each site's default document library, instead of relying on recent files or search. The roadmap names three cases it is meant for: a user who does not remember a site's name, has not opened it recently, or was just added as a member of a new site.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. By default each SharePoint team site is part of a Microsoft 365 group, and communication sites cannot be connected to one: [Microsoft's sharing and permissions page](https://learn.microsoft.com/sharepoint/modern-experience-sharing-permissions) states that group owners become site owners and group members become site members. Microsoft has not stated whether the tab appears automatically after an app update or how it is switched on.

The roadmap item is **In development**, in the General Availability release phase, for iOS in the Worldwide (Standard Multi-Tenant) cloud. Its target is **July CY2026**, which has passed while the status still reads In development, so expect the date to move. No Message center post for this item was supplied.

## Why it matters

The tab changes what users find easily, not what they can open. Every site on the list is one the user already owns or belongs to, so the practical effect is that Microsoft 365 group membership becomes visible on the phone in one place. Groups that people were added to years ago and never left will now sit alongside current projects, and users may ask the service desk why a site appears or how to remove it.

Microsoft has not stated what happens on arrival or whether administrators can hide the tab. No source says existing access or permissions change. The useful preparation is membership hygiene on Microsoft 365 groups, plus a short note to iOS users once Microsoft confirms a rollout date.

## Risk assessment

**Data exposure**
- The list is drawn, per the roadmap, from sites the user owns or belongs to. Because group members become site members, a user who is still a member of an old group will see that site listed and can open its library. The control is group membership (Microsoft 365 admin center, row 2 of the table).
- Whether users added directly to a group-connected site's SharePoint groups, but not to the Microsoft 365 group, appear on the list is not described; see Open questions.

**Security & identity**
- No change described: the roadmap describes navigation, not a new sign-in or permission. Intune app protection policies target apps, and Core Microsoft Apps includes OneDrive (row 3).

**Autonomy & actions**
- No change: the tab lists and opens sites; nothing acts on the user's behalf.

**Change & support**
- A new tab in a familiar app generates questions, mainly "why do I see this site?". Per the roadmap, the list follows what the user owns or belongs to, so the answer lies in the user's site and group membership, not in the app.

## Cost and licensing

- **Licence:** the [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan, and its feature table lists **Mobile features** as available in every plan column. The My Sites tab is a feature of the OneDrive mobile app, so it falls under that licence. Microsoft has published nothing specific to the tab.
- **Meter:** no meter or charge is published for this feature.
- **Indirect costs:** a user communication for iOS users and some service desk time while people ask why particular sites appear. Reviewing stale group memberships takes administrator or group owner time.
- **Intune:** the existing app protection control (row 3) needs Intune; the Microsoft Graph reference states that the Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** people using the OneDrive app on iPhone or iPad; the roadmap lists iOS as the only platform.
- **Sites:** group-connected SharePoint sites the user owns or belongs to, per the roadmap. Communication sites are not group-connected, and the roadmap does not mention them.
- **Cloud:** Worldwide (Standard Multi-Tenant) only on the roadmap item. The US Government clouds are not listed.
- **Roles:** changing membership in the Microsoft 365 admin center needs an Exchange administrator, Groups administrator or User administrator; the Microsoft Graph add-member operation also supports group owners.
- **Rollout:** In development, General Availability phase, target July CY2026. Rollout mechanics (app version, staged release) are not yet published.

## Governance guidance

### Before rollout
- Review Microsoft 365 groups with stale owners or members in the Microsoft 365 admin center (Teams & groups > Active teams & groups), since every membership will show as a site in the tab.
- Ask group owners of sensitive team sites to confirm their member lists before iOS users start browsing them from the tab.
- Check that an Intune app protection policy targets the OneDrive app for iOS if your organisation restricts saving or sharing organisation data on phones.
- Watch Message center for a post on this item to learn the rollout date and whether the tab can be hidden.
### At rollout
- Tell iOS users where the My Sites tab is and that it lists sites from their existing group memberships.
- Brief the service desk that, per the roadmap, the tab lists sites the user owns or belongs to, so an unwanted site is a membership question for the group owner or an administrator.
### After rollout
- Remove departed project members from groups through the Membership tab in the Microsoft 365 admin center when users report sites they should no longer see.
- Revisit this page when Microsoft Learn documents the tab, to check for a setting that hides it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the My Sites tab appears in OneDrive for iOS</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, PowerShell or Graph property, or app configuration key for this tab at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users are owners or members of a Microsoft 365 group, and so which group-connected sites they own or belong to</strong><br><small>Group</small><br><small class="controls__note">Group members become site members. Admin centre changes need Exchange, Groups or User administrator. X beside a member removes them. The request body sets @odata.id to the member to add.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Teams &amp; groups › Active teams &amp; groups › group › Membership › Members › Add <a href="https://learn.microsoft.com/microsoft-365/admin/create-groups/manage-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{group-id}/members/$ref</code> <a href="https://learn.microsoft.com/graph/api/group-post-members" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps an Intune app protection policy protects on iOS, including OneDrive</strong><br><small>App</small><br><small class="controls__note">Existing control that targets apps; Core Microsoft Apps includes OneDrive. The request body sets apps. The Graph API for Intune requires an active Intune licence.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedappprotection-targetapps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant setting, SharePoint or Microsoft Graph setting, or Intune app configuration key that shows or hides the My Sites tab at the time of writing (November 2026).
- The decisive control is Microsoft 365 group membership. Microsoft's sharing and permissions page states that group owners become site owners and group members become site members, so membership decides which sites the roadmap's "own or belong to" covers. In the Microsoft 365 admin center, only an Exchange administrator, Groups administrator or User administrator can change membership; the Graph operation also accepts group owners and further roles listed on its reference page.
- The Intune app protection policy targets apps, OneDrive among them; it is listed as the existing control over organisation data in the app.

## Open questions

- Will Microsoft provide a tenant setting or Intune app configuration key to hide the My Sites tab? Watch Message center and the OneDrive admin documentation on Microsoft Learn.
- Does the list include sites where the user was added directly to the site's SharePoint groups but not to the Microsoft 365 group, or sites behind Teams private and shared channels?
- Does the tab arrive automatically with an app update, and from which OneDrive for iOS version?
- What is the new target date, given that July CY2026 has passed while the roadmap status is still In development?

<!-- rationale
risk: Low. The roadmap describes a list of sites the user already owns or belongs to, opening their default document libraries, so it surfaces existing access rather than granting new access.
cost: None. The OneDrive service description lists mobile features as available in every OneDrive plan, and no separate licence or charge for this tab is published.
impact: Medium. People who use OneDrive on iPhone or iPad see a new tab; users on other platforms and administrators see no change.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on the user's behalf. | Found: Searched: 'OneDrive iOS "My Sites" "autonomous" permissions'; 'OneDrive iOS "My Sites" tab default enable admin configuration licensing rollout permissions autonomous'. Read roadmap and returned excerpts; user-directed browsing is described, but no passage establishes this absolute absence. | Fix: Replace 'No change: the tab lists and opens sites; nothing acts on the user's behalf.' with 'The roadmap describes users browsing sites and opening their default document libraries; it describes no autonomous action.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance / admin-path: Members can be added through Microsoft 365 admin center > Teams & groups > Active teams & groups > group > Membership > Members > Add. | Found: expand Teams & groups, and then click Active teams & groups. Click the name of the group you want to manage to open the settings pane. On the Membership tab, choose if you want to manage Owners or Members. Choose Add to add someone | Fix: Keep the path. Add to controls[1].note: 'Microsoft's Add or remove members from Microsoft 365 groups using the admin center page labels this step Add members, whereas Manage a group labels it Add.' The other already-cited page is https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups. | Source: https://learn.microsoft.com/microsoft-365/admin/create-groups/manage-groups
-->
