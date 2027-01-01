---
title: "Microsoft Teams: unoptimised VDI monitoring in the Best practice configurations dashboard"
slug: "microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard"
roadmapId: 526781
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams admin center dashboard now shows which cities, public IPs and users join meetings from virtual desktops without Teams media optimisation. Admin view; Microsoft has not stated what happens on arrival, and no source says user behaviour changes."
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
  model: "included"
  notes: "Teams users need a Teams licence, except for anonymous meeting joins (Manage Teams licenses). Microsoft has not published a licence specific to this dashboard view."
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
  - title: "Get-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsvdipolicy"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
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
  - date: "2026-12-07"
    note: "Corrected: removed claims that nothing changes for users and that the dashboard has no switches or is read-only; described the two exports separately; fixed the Get-CsTeamsVdiPolicy step; added the Teams licence requirement."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 66
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "5cfe88d0255065c5115194acbc3528a1"
---

## What's changing

The Best practice configurations dashboard in the Teams admin center has a view, **Optimize for virtual desktop environment (VDI)**, that shows where Teams meeting media runs through virtual desktop sessions without media optimisation (offloading of audio and video from the virtual machine to the user's own device). The Learn page says it "monitors locations and identifies those with a high percentage of streams routed through unoptimized Virtual Desktop Infrastructure (VDI)".

For each location the view lists the cities and regions affected, the public (reflexive) IP addresses with a high share of unoptimised streams, the number and percentage of those streams, and the number and list of users on an unoptimised VDI connection. As with the rest of the dashboard, monitored areas are evaluated over seven days, and the table can be exported to a CSV file. Microsoft's recommendation on the page is to enable media optimisation for all VDI connections.

The roadmap item is **Launched** (General Availability) with a target of January CY2026, for Worldwide and GCC, on Desktop. The Teams admin release notes list the feature under January 28, 2026, and the Government Channel release notes list it for GCC customers under Teams Admin: January 28. Microsoft does not state whether anything has to be turned on; the Learn page's access steps name no setting to enable.

## Why it matters

When Teams in a virtual desktop is not optimised, meeting media is not offloaded to the user's own device, and the release notes tie this to meeting quality issues. This view groups the problem by city, public IP address and user, so VDI and network teams can see which host pools, sites or client builds to fix first.

The dashboard monitors unoptimised VDI streams and recommends remediation; the documented remediation controls sit in the VDI platform and in the Teams VDI policy. Microsoft has not stated what happens on arrival; no source says existing user behaviour changes, and Microsoft has not stated whether the view needs enabling. The one governance point is the exports: the dashboard table can be exported to CSV, and supported administrators, including reader-level roles, can export the list of users on unoptimised VDI connections.

## Risk assessment

**Data exposure**
- The view lists cities, public IP addresses and the users on unoptimised VDI connections. The dashboard table can be exported to CSV, and supported administrators can export the list of users on unoptimised VDI connections. Holders of Teams Reader and Global Reader can export the user list, so a list of users can leave the admin centre in a file.

**Security & identity**
- The user-list export is supported for seven named roles, including read-only ones. Administrators scoped to an administrative unit cannot currently download the user list.

**Autonomy & actions**
- The dashboard monitors unoptimised VDI streams and recommends remediation. Microsoft has not stated what happens on arrival; no source says existing user behaviour changes. Optimisation itself is configured through the VDI platform or the Teams VDI policy, documented separately.

**Change & support**
- Expect the view to surface sites where Teams falls back to unoptimised mode, which can raise remediation work for VDI teams. Teams shows users who are not optimised a warning icon and an **Optimize virtual desktop and restart** option. If the user remains unoptimised after that restart, an error code displays for IT diagnosis.

## Cost and licensing

- **Licence:** except for joining Teams meetings anonymously, each user must have a Teams licence before they can use Teams ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). The [Best practice configurations dashboard](https://learn.microsoft.com/microsoftteams/best-practice-dashboard) page names no licence for the dashboard or this view; it lists admin roles for the user export. Microsoft has not published a licence specific to this dashboard view.
- **Indirect costs:** admin time to investigate locations and users, and VDI engineering time to restore optimisation (client and plugin versions, package allow-listing, partner policies).

## Scope

- **Who sees it:** Teams admin center administrators. The user-list export is supported for Teams Administrator, Teams Communications Administrator, Teams Communications Support Engineer, Teams Telephony Administrator, Teams Reader, Global Administrator and Global Reader; it is not currently supported for administrators scoped to an administrative unit.
- **Users covered:** users joining Teams meetings from virtual desktop sessions.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, per the roadmap record.
- **Platforms:** Desktop, per the roadmap record.
- **Data window:** monitored areas are evaluated over seven days.

## Governance guidance

### Before rollout
- Confirm which admins hold the seven roles that can export the user list.
- Tell administrators scoped to administrative units that they cannot download the user list and who to ask for it.
- Run Get-CsTeamsVdiPolicy to record which VDI policies exist and what VDI2Optimization and DisableCallsAndMeetings are set to, so dashboard findings can be read against them.

### At rollout
- Open Teams admin center > Meetings > Best practice configurations > Optimize for virtual desktop environment and record the cities, IP addresses and user count as a baseline.
- Match the public IP addresses to VDI host pools or office egress points with the network team.
- Use Get-CsTeamsVdiPolicy to inspect configured VDI policies before changing VDI2Optimization or DisableCallsAndMeetings.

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

Microsoft documents no enabling setting for this view as of December 2026. The user-list export supports the roles listed in Scope, and is not supported for administrators scoped to an administrative unit.

The Teams VDI policy is per user: create or change it with New-CsTeamsVdiPolicy or Set-CsTeamsVdiPolicy, then assign it with Grant-CsTeamsVdiPolicy (for example `Grant-CsTeamsVdiPolicy -identity "Ken Myer" -PolicyName RestrictedUserPolicy`). The default policy has VDI2Optimization Enabled and DisableCallsAndMeetings False. Microsoft describes VDI2Optimization as the only configuration point for the SlimCore-based optimisation; WebRTC-based optimisation is switched by the VDI partner's own policy (Citrix Studio, the VMware HTML5 ADMX template, or a registry key for Azure Virtual Desktop and Windows 365). For per-call detail, CQD's 'Second Client VDI Is Optimized' dimension shows whether a user was optimised.

## Open questions

- Does viewing the unoptimised VDI view need any licence, or any setting turned on, beyond an admin role? Watch the [Best practice configurations dashboard](https://learn.microsoft.com/microsoftteams/best-practice-dashboard) page.
- What share of unoptimised streams marks a location as needing action in this view? The page says "high percentage" without a threshold.
- Will administrators scoped to an administrative unit get the user-list download? The page says it "isn't currently supported".
- Will the view's data be exposed through Microsoft Graph or PowerShell for automated reporting? Watch the Teams admin release notes.

<!-- rationale
risk: Low. The dashboard monitors unoptimised VDI streams and recommends remediation; the new exposure is that admins holding reader roles can export the list of users on unoptimised VDI connections.
cost: Low. The only cost the sources show is admin time to investigate and fix unoptimised VDI; the Learn page for the dashboard names no licence for it.
impact: Low. Only Teams and virtual desktop administrators see the dashboard; Microsoft has not stated what happens on arrival, and no source says existing user behaviour changes.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity; Why it matters; rationale: risk / role: Teams Reader is a read-only role. | Found: Teams Reader ... Read settings and administrative information in the Teams admin center, but not perform any management actions | Fix: Add https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference to sources, titled 'Microsoft Entra built-in roles', to support the read-only descriptions of Teams Reader and Global Reader. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference
- [supported, minor] Risk assessment: Security & identity; Why it matters; rationale: risk / role: Global Reader is a read-only role. | Found: Global Reader is the read-only counterpart to Global Administrator. | Fix: Add https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference to sources, titled 'Microsoft Entra built-in roles', to support the read-only descriptions of Teams Reader and Global Reader. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference
- [supported, minor] Governance controls: final sentence / behaviour: CQD's Second Client VDI Is Optimized dimension shows whether a user was optimised, introduced as a source of per-call detail. | Found: CQD isn't focused on solving individual call issues, but on identifying problems and solutions that apply to many users. ... The dimension 'Second Client VDI Is Optimized' is the accurate way to display if the user was optimized or not | Fix: Replace the final sentence with: "For aggregate optimisation reporting, CQD's 'Second Client VDI Is Optimized' dimension shows whether a user was optimised." | Source: https://learn.microsoft.com/microsoftteams/vdi-2
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's Teams client health monitoring step has a corresponding controls-table row as the standard requires. | Found: "Use the VDI optimization failure errors on the Teams client health page" appears in After rollout; the table contains only the Best practice configurations view, VDI2Optimization and DisableCallsAndMeetings. | Fix: Remove the After rollout bullet "Use the VDI optimization failure errors on the Teams client health page to find the cause for users the dashboard lists." It has no matching controls-table row; do not add a row as part of this correction.
-->
