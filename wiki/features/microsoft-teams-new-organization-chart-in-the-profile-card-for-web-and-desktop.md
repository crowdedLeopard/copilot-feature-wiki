---
title: "Microsoft Teams: new organisation chart in the profile card on desktop, Mac and web"
slug: "microsoft-teams-new-organization-chart-in-the-profile-card-for-web-and-desktop"
roadmapId: 500696
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams profile cards get a redesigned org chart with browsing history and report counts, built from Microsoft Entra ID manager data. No licence change is published; check manager data and the tenant org chart setting."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. Nothing specific to the new org chart is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","user-profiles","entra-id","microsoft-graph","powershell","privacy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 500696"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500696"
    kind: "roadmap"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsClientConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    kind: "learn"
  - title: "Introducing Org Explorer"
    url: "https://learn.microsoft.com/viva/people-in-viva/introducing-org-explorer"
    kind: "learn"
  - title: "People relationships in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/people-relationships-m365"
    kind: "learn"
  - title: "Add or update a user's profile information and settings in the Microsoft Entra admin center"
    url: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    kind: "learn"
  - title: "Assign manager"
    url: "https://learn.microsoft.com/graph/api/user-post-manager"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Multitenant org FAQ"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/multitenant-org-faq"
    kind: "learn"
videos: []
related: ["user-profiles","microsoft-teams-assistant-field-visibility-in-organization-view","microsoft-teams-badges-in-profile-card-in-teams","organizational-data-service"]
controls:
  - governs: "Whether users see the organisation view and org chart in Teams, for the whole tenant"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams settings > Organization > Show organization tab for users"
      docs: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    api:
      kind: "powershell"
      call: "Set-CsTeamsClientConfiguration -Identity Global -AllowOrganizationTab $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    note: "Default On. The admin centre page describes the Organization tab in personal chat; the cmdlet page describes the org chart icon on contact cards. Neither names the new profile card chart."
  - governs: "Who is recorded as a user's manager, which the org chart displays"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Users > user > Edit properties > Job information > Manager"
      docs: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    api:
      kind: "graph"
      call: "PUT /v1.0/users/{id}/manager/$ref"
      docs: "https://learn.microsoft.com/graph/api/user-post-manager"
    note: "At least User Administrator in the admin centre; User.ReadWrite.All for Graph. The request body sets @odata.id. Users synchronised from Windows Server Active Directory are updated there."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-11"
    note: "New briefing: the redesigned org chart in Teams profile cards, the tenant-wide organisation view setting and the Microsoft Entra manager data behind it."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "40db7e887d99d944958a613f87c21b82"
---

## What's changing

Teams on desktop, Mac and web gets a new organisation chart inside the profile card. The roadmap item states that users will be able to place a person in context, scroll through the profiles they have visited, see a manager's report counts, "and more". Microsoft Learn has no page for this specific profile card change yet, so what follows about its behaviour is the roadmap's description.

The data comes from the directory. Microsoft's [Teams settings and policies reference](https://learn.microsoft.com/microsoftteams/settings-policies-reference) says the Teams **Organization** tab shows the organisational hierarchy as defined in Microsoft Entra ID, and Microsoft's [People relationships](https://learn.microsoft.com/microsoft-365/admin/people-relationships-m365) page says that when manager data is available, Microsoft 365 people experiences can surface that relationship. Microsoft's [Org Explorer](https://learn.microsoft.com/viva/people-in-viva/introducing-org-explorer) page describes similar elements (report counts beside each person, navigation buttons that move through the session's browsing history) and says Org Explorer can be viewed within a profile card. Microsoft has not said whether the new profile card chart is the Org Explorer view.

The roadmap item is **Launched**, with a target of March CY2026, for General Availability and Targeted Release, on Desktop, Mac and Web, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft has not stated whether the new chart replaces the old view for every user on arrival.

## Why it matters

An org chart is only as good as the manager attribute behind it. A redesign that invites users to browse up and down the hierarchy and shows how many people report to each manager can be expected to expose missing managers, departed staff still listed as reports, and service accounts placed in the tree, and those questions reach the helpdesk and HR rather than the Teams team.

Microsoft has not stated what happens on arrival, but the item is launched for general availability, so plan on users already seeing it. The decision for administrators is whether the organisation view should be shown in Teams at all, and if it should, who owns the accuracy of manager data in Microsoft Entra ID.

## Risk assessment

**Data exposure**
- The chart surfaces the reporting hierarchy held in Microsoft Entra ID. Report counts make team sizes visible to anyone who opens a manager's card. The tenant-wide Teams setting **Show organization tab for users** (controls table, first row) is the documented switch for the Teams organisation view.

**Security & identity**
- No change to access: the roadmap item describes a view of profiles and report counts, not new access to anything.

**Autonomy & actions**
- No change: the chart only displays data and acts on nothing.

**Change & support**
- Gaps in manager data become visible. Microsoft's Org Explorer page says that without manager relationship data in Microsoft Entra ID, users won't be able to see the org chart in Org Explorer; expect the same question about profile cards.
- For users synchronised from Windows Server Active Directory, manager is job information that must be changed in Windows Server Active Directory and then wait for the next synchronisation cycle, so fixes are not instant.

## Cost and licensing

- **Licence:** the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The roadmap item names no licence for the new org chart, and no licence specific to it is published.
- **Meter:** no meter or charge is published for this view.
- **Indirect costs:** admin and HR time to review and correct manager data in Microsoft Entra ID or the on-premises directory that feeds it, and to brief the helpdesk.

## Scope

- **Users:** Teams users who open a profile card on Desktop, Mac or Web, per the roadmap item. Mobile is not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap item.
- **Release:** General Availability and Targeted Release; status Launched.
- **Data source:** the hierarchy defined in Microsoft Entra ID. Editing a user's manager in the Microsoft Entra admin center needs at least the User Administrator role.
- **Multitenant organisations:** Microsoft's multitenant organisation FAQ says the org chart is available for users of other tenants in the organisation and can be viewed in Teams, and recommends cross-tenant sync to sync all user properties including the manager attribute.

## Governance guidance

### Before rollout
- Decide whether the organisation view should be shown in Teams, and check **Show organization tab for users** under Teams settings in the Teams admin center.
- Export users with no manager, or with a disabled manager, from Microsoft Entra ID and agree with HR who corrects them.
- Agree where manager data is mastered (Microsoft Entra ID or Windows Server Active Directory) so the helpdesk knows where to send corrections.

### At rollout
- Tell users that the chart reflects the manager field in the directory and how to report a wrong manager.
- Brief the helpdesk that changes to synchronised users appear only after the next synchronisation cycle.
- Check that service and shared accounts with a manager set do not clutter senior managers' report counts.

### After rollout
- Spot-check the profile card org chart for senior leaders and recent joiners and leavers.
- Re-run the missing-manager export after each HR reorganisation.
- If the organisation view is turned off, confirm with a test user whether the new profile card chart is also hidden.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the organisation view and org chart in Teams, for the whole tenant</strong><br><small>Tenant</small><br><small class="controls__note">Default On. The admin centre page describes the Organization tab in personal chat; the cmdlet page describes the org chart icon on contact cards. Neither names the new profile card chart.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams settings › Organization › Show organization tab for users <a href="https://learn.microsoft.com/microsoftteams/settings-policies-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsClientConfiguration -Identity Global -AllowOrganizationTab $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is recorded as a user's manager, which the org chart displays</strong><br><small>User</small><br><small class="controls__note">At least User Administrator in the admin centre; User.ReadWrite.All for Graph. The request body sets @odata.id. Users synchronised from Windows Server Active Directory are updated there.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Users › user › Edit properties › Job information › Manager <a href="https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PUT /v1.0/users/{id}/manager/$ref</code> <a href="https://learn.microsoft.com/graph/api/user-post-manager" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The Teams admin center reference describes **Show organization tab for users** as controlling the **Organization** tab in users' personal chat, with the hierarchy taken from Microsoft Entra ID. The Teams PowerShell reference describes AllowOrganizationTab as controlling the organisational chart icon on other users' contact cards and the detailed chart it opens. Neither page names the new profile card org chart, so test the effect with one account before relying on it to hide the new view.
- The Teams PowerShell reference says an organisation has one effective Teams client configuration and that -Identity accepts only Global, so the setting applies to everyone; Microsoft documents no per-user or per-group policy for it.
- The manager rows change what the chart shows, not whether it is shown. Users whose source of authority is Windows Server Active Directory must be updated there; the Graph call needs the User.ReadWrite.All permission at least.

## Open questions

- Does turning off **Show organization tab for users** (AllowOrganizationTab) also hide the new org chart in the Teams profile card? Watch the Teams settings and policies reference.
- Is the new profile card org chart the Org Explorer view, and does hiding Org Explorer affect it? Watch the Org Explorer page on Microsoft Learn.
- Does the new chart replace the previous profile card org view for every user, or can users switch back? Watch Message center for a post on this item.
- Which other people experiences named in "and more" on the roadmap item (for example the Works with list) appear in the new chart, and do they follow the people insights privacy settings?

<!-- rationale
risk: Low. The org chart shows the reporting hierarchy already held in Microsoft Entra ID, and Teams has a tenant-wide setting that turns the organisation view off.
cost: Low. Teams is licensed through qualifying Microsoft 365 offerings or a standalone SKU, and no separate licence or meter is published for this view; the cost is admin time to correct manager data.
impact: Medium. Users who open a colleague's profile card and its org chart in Teams on desktop, Mac or web see the new design; managers' report counts become visible to anyone browsing.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The redesign makes no change to access permissions. | Found: Searched: Teams new profile card organization chart access permissions read only actions. Read the roadmap, Teams settings, Introducing Org Explorer and profile-card customization excerpts; none states that this redesign leaves access permissions unchanged. | Fix: Replace the bullet with: 'The roadmap item describes profile browsing and report counts; it does not describe changes to access permissions.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The chart only displays data and acts on nothing. | Found: Searched: Teams new profile card organization chart access permissions read only actions. Read the roadmap, Introducing Org Explorer and profile-card customization excerpts; none guarantees display-only behaviour or the absence of actions in this redesign. | Fix: Replace the bullet with: 'The roadmap describes viewing profiles and report counts, and does not describe autonomous actions.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls: first bullet; Open questions / applicability: The briefing qualifies the otherwise correctly documented control as unconfirmed for the new profile-card chart. | Found: When set to $true, users will be able to see the organizational chart icon other users' contact cards, and when clicked, this icon will display the detailed organizational chart. | Fix: Replace 'Neither names the new profile card chart.' in controls[0].note and the rendered row with 'AllowOrganizationTab controls the organisational chart icon on other users' contact cards and the detailed chart it opens.' Replace the sentence beginning 'Neither page names' in Governance controls with 'AllowOrganizationTab controls the contact-card chart; test the effect with one account before relying on it to hide the new view.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration
-->
