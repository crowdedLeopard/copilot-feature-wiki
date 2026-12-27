---
title: "Copilot Search: find people by department, and list everyone in a department"
slug: "m365-copilot-copilot-search-matches-on-people-s-department"
roadmapId: 508527
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Search now matches people queries on a person's department and can list everyone in a department from the people source. Users with a Microsoft Copilot licence get it with no admin setup; check that department values are accurate."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included in the Microsoft Copilot licence: Microsoft's Copilot Search FAQ says Copilot Search has no additional cost and is not included with Microsoft Copilot Chat. Nothing specific to department matching is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-search","m365-copilot","user-profiles","entra-id","microsoft-graph","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 508527"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=508527"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-overview"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Microsoft Copilot Search admin experience"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    kind: "learn"
  - title: "People data sources in Microsoft 365"
    url: "https://learn.microsoft.com/graph/people-data-sources"
    kind: "learn"
  - title: "Use people data connectors with Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/graph/peopleconnectors"
    kind: "learn"
  - title: "peopleAdminSettings resource type"
    url: "https://learn.microsoft.com/graph/api/resources/peopleadminsettings"
    kind: "learn"
  - title: "Which users get Copilot Search, through Microsoft Copilot licence assignment (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users get Copilot Search, through Microsoft Copilot licence assignment (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "The department value on a user's profile in Microsoft Entra ID (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    kind: "learn"
  - title: "The department value on a user's profile in Microsoft Entra ID (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/user-update"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-search-helps-you-discover-people","user-profiles","m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search","m365-admin-center-data-quality-report-for-profile-data","m365-copilot-copilot-people-connectors-introduces-people-data-ingestions-with-differentiat"]
controls:
  - governs: "Whether Copilot Search matches people on department, as a tenant switch"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such switch at the time of writing (December 2026)."
  - governs: "Which users get Copilot Search, through Microsoft Copilot licence assignment"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. Users without an eligible Microsoft Copilot licence see Microsoft Search instead."
  - governs: "The department value on a user's profile in Microsoft Entra ID"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Users > user > Edit properties > Job information"
      docs: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    api:
      kind: "graph"
      call: "PATCH /v1.0/users/{id}"
      docs: "https://learn.microsoft.com/graph/api/user-update"
    note: "At least User Administrator. The request body sets department. Users synced from Windows Server Active Directory are updated there."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-15T22:00:42"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot Search matches people on department and lists everyone in a department; covers licensing, where department values are edited and the absence of a switch."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 34 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 37 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 35
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "cfe8dbc1708ad38713939c3d6551fe63"
---

## What's changing

Copilot Search, the search module in the Microsoft Copilot app, now uses a person's department when it matches people queries. A user can also search the people source directly for a department name and get a list of the people in that department.

Microsoft's [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) list the change under July 01, 2026: "Copilot Search includes department information in its matching criteria for people queries. Users can directly search the people source to list all contacts within a specific department." The suggested steps are to open Copilot Search, select the people source and enter a department name. Microsoft documents no admin setup for Copilot Search: the [overview](https://learn.microsoft.com/copilot/manage/copilot-search-overview) says admins and users don't need to take any action to set it up, so department matching reaches licensed users as part of Copilot Search.

The roadmap item is **Launched**, released to General Availability, with a target of February CY2026, on the Web platform, for the Worldwide (Standard Multi-Tenant) cloud. The release notes entry is dated July 01, 2026, later than the roadmap target.

## Why it matters

The department field moves from something people read on a profile to something they search and list. A query for a department name returns everyone whose profile carries it, so the quality of department values now shapes search results: blank, misspelt or outdated departments leave people out of the list or put them in the wrong one. Departments named after sensitive projects or teams become easier to enumerate.

If nobody acts, licensed users start getting department matches with no admin step. Microsoft builds the Microsoft 365 user profile from several sources, so the work for a service owner is to know where department values come from in the tenant and to fix them there before users rely on department lists for routing questions or approvals.

## Risk assessment

**Data exposure**
- Department lookups search an existing profile attribute; the [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq) says Copilot only returns information the user already has access to. The new exposure is that a department can now be listed in one query, which matters where department names reveal confidential teams or restructures.

**Security & identity**
- No change to sign-in or permissions. The department value is edited in Microsoft Entra ID by at least a User Administrator, or in Windows Server Active Directory for synced users (see the controls table).

**Autonomy & actions**
- No change: the feature returns search results and takes no action.

**Change & support**
- Expect helpdesk questions when someone is missing from their department's list. The usual cause will be the department value on the profile, which is fixed at its source, not in Copilot Search.

## Cost and licensing

- **Licence:** Copilot Search is for users with an eligible Microsoft Copilot licence. The [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq) says there is no additional cost for Copilot Search itself, that it is included as part of the Microsoft Copilot licence, and that it is not included with Microsoft Copilot Chat. Users without an eligible licence continue to see Microsoft Search.
- **Meter:** Microsoft publishes no meter or charge specific to department matching.
- **Indirect costs:** admin time to review and correct department values, and to brief users.

## Scope

- **Users:** those with an eligible Microsoft Copilot licence, in the Microsoft Copilot app's Search module.
- **Platforms:** Web, as the roadmap record lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Roles:** at least User Administrator to edit department in the Microsoft Entra admin center; at least License or User Administrator to assign licences.
- **Prerequisites:** none documented beyond the licence. Results depend on department values being populated on user profiles.

## Governance guidance

### Before rollout
- Export department values for licensed users from Microsoft Entra ID and look for blanks, duplicates with different spellings and retired department names.
- Confirm which system is authoritative for department in your tenant (Microsoft Entra ID, Windows Server Active Directory sync or an HR connector) and route corrections there.
- Check whether any department names describe confidential work, and rename them in the source system if a searchable list would be a problem.

### At rollout
- Tell Copilot-licensed users that they can search the people source by department name, and that results follow the department on each profile.
- Give the helpdesk the path to correct a department value in the Microsoft Entra admin center and the rule that synced users are corrected in Windows Server Active Directory.

### After rollout
- Spot-check department searches for a few large departments and compare the results with HR headcount.
- Correct department values found wrong at their source system, then recheck the search once the change has synchronised.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Search matches people on department, as a tenant switch</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such switch at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users get Copilot Search, through Microsoft Copilot licence assignment</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Users without an eligible Microsoft Copilot licence see Microsoft Search instead.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>The department value on a user's profile in Microsoft Entra ID</strong><br><small>User</small><br><small class="controls__note">At least User Administrator. The request body sets department. Users synced from Windows Server Active Directory are updated there.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Users › user › Edit properties › Job information <a href="https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/users/{id}</code> <a href="https://learn.microsoft.com/graph/api/user-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that turns department matching on or off in Copilot Search at the time of writing (December 2026). The [Copilot Search admin experience](https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience) covers bookmarks, acronyms, results and filters, usage metrics and connectors. Who gets the feature is decided by who holds an eligible Microsoft Copilot licence, and what it finds is decided by the department values on user profiles.

The Microsoft 365 user profile is built from several sources, including organisational sources, inferred data and user edits ([People data sources](https://learn.microsoft.com/graph/people-data-sources)). Where more than one source provides the same profile property, admins can [configure source precedence](https://learn.microsoft.com/graph/peopleconnectors) to control which source wins. For users synced from Windows Server Active Directory, job information is changed there, not in the Microsoft Entra admin center.

## Open questions

- Which profile source does Copilot Search read department from when Microsoft Entra ID, an HR connector and SharePoint profile data disagree? Watch the [People data sources](https://learn.microsoft.com/graph/people-data-sources) page.
- Do guest and other external accounts appear in department lists? Watch the Copilot Search FAQ.
- Will Microsoft add an admin setting to exclude a department or attribute from people search? Watch Message center and the Copilot Search admin experience page.
- Does department matching reach the desktop and mobile Copilot app, given the roadmap lists Web only? Watch the roadmap item and the release notes.

<!-- rationale
risk: Low. Department is an existing profile attribute, and Microsoft says Copilot Search returns only information the user already has access to; the change makes that attribute easier to search and list.
cost: None. Microsoft's Copilot Search FAQ says there is no additional cost for Copilot Search itself and that it is included in the Microsoft Copilot licence; the only other cost is admin time to tidy department data.
impact: Medium. Users with an eligible Microsoft Copilot licence who look people up in Copilot Search see department-based matches; users without one keep Microsoft Search.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: Department matching makes no change to sign-in. | Found: Searched: "Copilot Search" "department" "sign-in" authentication actions prerequisites; site:learn.microsoft.com/copilot "Copilot Search" sign-in authentication. Read Search overview, FAQ, department release note and app sign-in search excerpts; none states sign-in is unchanged. | Fix: Replace 'No change to sign-in or permissions.' with 'Copilot Search respects existing permissions and security boundaries.' The Copilot Search FAQ at https://learn.microsoft.com/copilot/manage/copilot-search-faq supports this replacement.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Department matching makes no change to actions and takes no action. | Found: Searched: "Copilot Search" "department" "actions". Read the department release note, Search overview and FAQ. They document people matching and lists, and distinguish Search from task execution in Chat, but do not explicitly state that the feature takes no action. | Fix: Replace 'No change: the feature returns search results and takes no action.' with 'The documented change adds department-based people matching and listing.' This is stated in https://learn.microsoft.com/microsoft-365/copilot/release-notes.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Department is edited through Microsoft Entra admin center > Entra ID > Users > user > Edit properties > Job information. | Found: Browse to Entra ID > Users. Select a user. ... select Edit properties ... Job information: Add any job-related information, such as the user's job title, department, or manager. | Fix: Set controls[2].ui.path and the corresponding rendered path to 'Entra ID > Users > user > Edit properties > Job information > Department'. The current path reaches the correct category but stops before the field. | Source: https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info
-->
