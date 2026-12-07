---
title: "Microsoft Teams: unoptimised VDI monitoring in the Best practice configurations dashboard"
slug: "microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard"
roadmapId: 526781
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams admin center dashboard now shows which cities, public IPs and users join meetings from virtual desktops without Teams media optimisation. Admin-only view; nothing changes for users, and acting on it is optional."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "The Best practice configurations dashboard page names roles for the user export but no licence for the dashboard or this view. A licence specific to this feature is not yet published."
audiences: ["m365-admin","service-owner"]
tags: ["teams","vdi","monitoring","admin-center","azure-virtual-desktop","gcc"]
sources:
  - title: "Best practice configurations dashboard for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/best-practice-dashboard"
    kind: "learn"
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "Troubleshooting the new optimization"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2-troubleshooting"
    kind: "learn"
  - title: "Set-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Release notes for Government Channel releases"
    url: "https://learn.microsoft.com/officeupdates/governmentchannel"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 526781"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526781"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-teams-admin-center-single-pane-for-monitoring-and-troubleshooting-for-meet","microsoft-teams-admin-center-intelligent-insights-for-meeting-quality","microsoft-teams-new-vdi-solution-for-omnissa-on-mac","administrative-units"]
controls:
  - governs: "Viewing and exporting locations and users on unoptimised VDI connections"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Best practice configurations > Optimize for virtual desktop environment"
      docs: "https://learn.microsoft.com/microsoftteams/best-practice-dashboard"
    api: null
    note: "User-list export supported for seven named Teams and global admin and reader roles; not for administrators scoped to an administrative unit."
  - governs: "Whether a user can be optimised with the SlimCore-based VDI 2.0 mode"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Default value Enabled. Assign the policy with Grant-CsTeamsVdiPolicy. Disabled stops VDI 2.0 optimisation for users with the policy."
  - governs: "Whether users on unoptimised VDI can make calls, join meetings and share screen from chat"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -DisableCallsAndMeetings $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Default policy value is False. Applies only when the user's VDI session is not optimised."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-07"
    note: "New briefing: the unoptimised VDI view in the Teams admin center Best practice configurations dashboard, its export roles and the Teams VDI policy controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 59
  unconfirmed: 5
  contradicted: 2
  attempts: 1
  hash: "26f9c6e5edbb04cc448679727cfc928d"
---

## What's changing

The Best practice configurations dashboard in the Teams admin center has a view, **Optimize for virtual desktop environment (VDI)**, that shows where Teams meeting media runs through virtual desktop sessions without media optimisation (offloading of audio and video from the virtual machine to the user's own device). The Learn page says it "monitors locations and identifies those with a high percentage of streams routed through unoptimized Virtual Desktop Infrastructure (VDI)".

For each location the view lists the cities and regions affected, the public (reflexive) IP addresses with a high share of unoptimised streams, the number and percentage of those streams, and the number and list of users on an unoptimised VDI connection. As with the rest of the dashboard, monitored areas are evaluated over seven days, and the table can be exported to a CSV file. Microsoft's recommendation on the page is to enable media optimisation for all VDI connections.

The roadmap item is **Launched** (General Availability) with a target of January CY2026, for Worldwide and GCC, on Desktop. The Teams admin release notes list the feature under January 28, 2026, and the Government Channel release notes list it for GCC customers under Teams Admin: January 28. Microsoft does not state whether anything has to be turned on; the Learn page's access steps name no setting to enable.

## Why it matters

When Teams in a virtual desktop is not optimised, meeting media is not offloaded to the user's own device, and the release notes tie this to meeting quality issues. This view groups the problem by city, public IP address and user, so VDI and network teams can see which host pools, sites or client builds to fix first.

The view changes nothing on its own: it reports, and remediation happens in the VDI platform and in the Teams VDI policy. Microsoft has not stated whether the view needs enabling. The one governance point is the user export, which puts names and locations in a CSV file that reader-level admins can download and share.

## Risk assessment

**Data exposure**
- The view lists users on unoptimised VDI connections with their cities and public IP addresses, and the table exports to CSV. Holders of Teams Reader and Global Reader can export the user list, so the file can leave the admin centre with personal data in it.

**Security & identity**
- The user-list export is supported for seven named roles, including read-only ones. Administrators scoped to an administrative unit cannot currently download the user list, so delegated regional admins will see counts but must ask a tenant-wide admin for names.

**Autonomy & actions**
- No change: the dashboard reads telemetry and takes no action. Changes to optimisation are made separately, through the VDI platform or the Teams VDI policy.

**Change & support**
- Expect the view to surface sites where Teams falls back to unoptimised mode, which can raise remediation work for VDI teams. Teams shows users who are not optimised a warning icon, an **Optimize virtual desktop and restart** option and an error code, which support teams can match to the users the dashboard lists.

## Cost and licensing

- **Licence:** the [Best practice configurations dashboard](https://learn.microsoft.com/microsoftteams/best-practice-dashboard) page names no licence for the dashboard or this view; it lists admin roles for the user export. A licence specific to this feature is not yet published.
- **Indirect costs:** admin time to investigate locations and users, and VDI engineering time to restore optimisation (client and plugin versions, package allow-listing, partner policies).

## Scope

- **Who sees it:** Teams admin center administrators. The user-list export is supported for Teams Administrator, Teams Communications Administrator, Teams Communications Support Engineer, Teams Telephony Administrator, Teams Reader, Global Administrator and Global Reader; it is not currently supported for administrators scoped to an administrative unit.
- **Users covered:** users joining Teams meetings from virtual desktop sessions.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, per the roadmap record.
- **Platforms:** Desktop, per the roadmap record.
- **Data window:** monitored areas are evaluated over seven days.

## Governance guidance

### Before rollout
- Confirm which admins hold the seven roles that can export the user list, and remove reader roles that do not need names and locations of VDI users.
- Tell administrators scoped to administrative units that they cannot download the user list and who to ask for it.
- Run Get-CsTeamsVdiPolicy to record which VDI policies exist and what VDI2Optimization and DisableCallsAndMeetings are set to, so dashboard findings can be read against them.

### At rollout
- Open Teams admin center > Meetings > Best practice configurations > Optimize for virtual desktop environment and record the cities, IP addresses and user count as a baseline.
- Match the public IP addresses to VDI host pools or office egress points with the network team.
- Check the VDI policy assigned to listed users with Get-CsTeamsVdiPolicy before changing VDI2Optimization or DisableCallsAndMeetings.

### After rollout
- Review the view weekly, in line with its seven-day evaluation window, to confirm remediation lowers the share of unoptimised streams.
- Store any exported CSV under the same handling rules as other user lists, and delete it once remediation is done.
- Use the VDI optimization failure errors on the Teams client health page to find the cause for users the dashboard lists.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Viewing and exporting locations and users on unoptimised VDI connections</strong><br><small>Tenant</small><br><small class="controls__note">User-list export supported for seven named Teams and global admin and reader roles; not for administrators scoped to an administrative unit.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Best practice configurations › Optimize for virtual desktop environment <a href="https://learn.microsoft.com/microsoftteams/best-practice-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user can be optimised with the SlimCore-based VDI 2.0 mode</strong><br><small>User</small><br><small class="controls__note">Default value Enabled. Assign the policy with Grant-CsTeamsVdiPolicy. Disabled stops VDI 2.0 optimisation for users with the policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users on unoptimised VDI can make calls, join meetings and share screen from chat</strong><br><small>User</small><br><small class="controls__note">Default policy value is False. Applies only when the user's VDI session is not optimised.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -DisableCallsAndMeetings $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The dashboard itself has no switches: access follows the admin role. The user-list export is supported for the seven roles named in Scope and not for administrators scoped to an administrative unit.

The Teams VDI policy is per user: create or change it with New-CsTeamsVdiPolicy or Set-CsTeamsVdiPolicy, then assign it with Grant-CsTeamsVdiPolicy (for example `Grant-CsTeamsVdiPolicy -identity "Ken Myer" -PolicyName RestrictedUserPolicy`). The default policy has VDI2Optimization Enabled and DisableCallsAndMeetings False. Microsoft describes VDI2Optimization as the only configuration point for the SlimCore-based optimisation; WebRTC-based optimisation is switched by the VDI partner's own policy (Citrix Studio, the VMware HTML5 ADMX template, or a registry key for Azure Virtual Desktop and Windows 365). For per-call detail, CQD's 'Second Client VDI Is Optimized' dimension shows whether a user was optimised.

## Open questions

- Does viewing the unoptimised VDI view need any licence, or any setting turned on, beyond an admin role? Watch the [Best practice configurations dashboard](https://learn.microsoft.com/microsoftteams/best-practice-dashboard) page.
- What share of unoptimised streams marks a location as needing action in this view? The page says "high percentage" without a threshold.
- Will administrators scoped to an administrative unit get the user-list download? The page says it "isn't currently supported".
- Will the view's data be exposed through Microsoft Graph or PowerShell for automated reporting? Watch the Teams admin release notes.

<!-- rationale
risk: Low. It is a read-only admin view; the only new exposure is that admins holding reader roles can export a list of users on unoptimised virtual desktops as a CSV file.
cost: Low. The only cost the sources show is admin time to investigate and fix unoptimised VDI; the Learn page for the dashboard names no licence for it.
impact: Low. Only Teams and virtual desktop administrators see the dashboard; users notice nothing unless admins act on what it shows.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Security & identity / role: Delegated regional administrators scoped to administrative units will see the dashboard's counts. | Found: Searched: 'Teams Best practice configurations dashboard administrative unit scoped administrators view counts user list'; read best-practice-dashboard and teams-administrative-units excerpts. They do not state that scoped administrators can view this dashboard's counts. | Fix: Remove 'so delegated regional admins will see counts but must ask a tenant-wide admin for names'. Keep: 'Administrators scoped to an administrative unit cannot currently download the user list.'
- [unsupported, blocker] Governance controls prose / absence: The dashboard itself has no switches. | Found: Searched: 'Teams best practice configurations dashboard automatic remediation read only no switches enable setting user impact' and the dashboard default-setting query; read best-practice-dashboard. No enabling switch is documented, but no passage states that no switches exist. | Fix: Replace 'The dashboard itself has no switches: access follows the admin role' with 'Microsoft documents no enabling setting for this view as of December 2026. The user-list export supports the roles listed in Scope.'
- [unsupported, blocker] summary; Why it matters; Risk assessment: Autonomy & actions; rationale: impact / default: Nothing changes for users unless administrators act on the dashboard. | Found: Searched: 'Teams best practice configurations dashboard automatic remediation read only no switches enable setting user impact'; read best-practice-dashboard and both release-note excerpts. They describe monitoring, not an explicit guarantee of unchanged user behaviour on arrival. | Fix: Replace the categorical 'nothing changes', 'No change' and 'users notice nothing unless admins act' statements with 'Microsoft has not stated what happens on arrival; no source says existing user behaviour changes.' Keep defaultState 'unknown' and the advice to review this monitoring capability.
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions; rationale: risk / behaviour: The dashboard is read-only and takes no action of its own. | Found: Searched: 'Teams best practice configurations dashboard automatic remediation read only no switches enable setting user impact'; read best-practice-dashboard and prepare-network excerpts. They describe monitoring and recommended actions, without stating a read-only/no-action guarantee. | Fix: Replace the read-only/no-action assertions with 'The dashboard monitors unoptimised VDI streams and recommends remediation.' Retain the separately documented VDI platform and policy controls without claiming an exhaustive absence of dashboard actions.
- [contradicted, blocker] Governance guidance: At rollout / command: Get-CsTeamsVdiPolicy checks which VDI policy is assigned to a listed user. | Found: -Identity Unique identifier of the policy to be returned. To refer to the global policy, use this syntax: -Identity global. To refer to a per-user policy, use syntax similar to this: -Identity SalesDepartmentPolicy. | Fix: Replace the checklist bullet with 'Use Get-CsTeamsVdiPolicy to inspect configured VDI policies before changing VDI2Optimization or DisableCallsAndMeetings.' The command returns policy definitions, not user assignments; this fix does not introduce a new assignment-lookup procedure. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsvdipolicy
- [unsupported, major] Why it matters; Risk assessment: Data exposure; Governance guidance; rationale: risk / behaviour: The user export puts names and locations together in a CSV file. | Found: Searched: '"unoptimized VDI" "export" "CSV" users names city'; read best-practice-dashboard. It documents location/IP dashboard data, a CSV table export and a user-list export, but does not specify the user export's columns or per-user location/IP association. | Fix: Describe the documented exports separately: 'The dashboard table can be exported to CSV, and supported administrators can export the list of users on unoptimised VDI connections.' Remove assertions that the user export specifically contains names and locations together, or associates each user with a city and public IP. Retain user-list handling advice without specifying undocumented columns.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Open questions / licensing: The licensing model is unknown because no licence specific to this dashboard view is published. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Set licensing.model to 'included' under the standard's product-level licensing rule. State: 'Teams users need a Teams license, except for anonymous meeting joins. Microsoft has not published a licence specific to this dashboard view.' Cite https://learn.microsoft.com/microsoftteams/user-access. Do not turn this into a claim that the dashboard requires Teams Premium. | Source: https://learn.microsoft.com/microsoftteams/user-access
- [supported, minor] Risk assessment: Change & support / behaviour: Teams shows unoptimised users an error code for support diagnosis. | Found: This selection triggers a Teams restart, which can solve some known issues. If the user is still unoptimized, an error code displays for quick diagnosis by IT Admins based on the connection error table. | Fix: Replace the sentence with 'Teams shows users who are not optimised a warning icon and an Optimize virtual desktop and restart option. If the user remains unoptimised after that restart, an error code displays for IT diagnosis.' | Source: https://learn.microsoft.com/microsoftteams/vdi-2
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist tells administrators to remove reader-role assignments, but the controls table has no control for changing role assignments. | Found: Checklist: 'remove reader roles that do not need names and locations of VDI users'. Table controls: 'Viewing and exporting locations and users', 'Whether a user can be optimised', and 'Whether users on unoptimised VDI can make calls'. | Fix: Remove the role-removal clause from the first Before rollout bullet, leaving 'Confirm which admins hold the seven roles that can export the user list.' This checklist action has no role-assignment control row; do not add a new row during correction.
-->
