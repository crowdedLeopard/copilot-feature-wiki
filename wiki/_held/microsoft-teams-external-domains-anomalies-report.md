---
title: "Microsoft Teams: external domain anomalies report and alerts in the Teams admin center"
slug: "microsoft-teams-external-domains-anomalies-report"
roadmapId: 536572
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A Teams admin center report flags external domains with unusual spikes in first-time chat contact with your users. It is for administrators only; its channel alerts stay off until a Teams administrator enables the rule."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Teams users need a Teams licence (Manage Teams licenses page). Microsoft has not published a licence requirement specific to this report: its Learn page names no licence and carries no Teams Premium notice. Access depends on a Teams admin center reporting role."
audiences: ["m365-admin","security"]
tags: ["teams","threat-detection","tenant-allow-block-list","monitoring","defender-for-office-365","external-access"]
sources:
  - title: "Microsoft 365 Roadmap 536572"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536572"
    kind: "roadmap"
  - title: "Set-CsTeamsExternalAccessConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration"
    kind: "docs"
  - title: "Whether administrators receive channel alerts for external domain anomalies (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report"
    kind: "learn"
  - title: "Which external domains users are blocked from communicating with in Teams (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Which external domains users are blocked from communicating with in Teams (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "learn"
  - title: "Which external domains and senders the security team blocks for Teams (Microsoft Defender portal)"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    kind: "learn"
videos: []
related: ["microsoft-teams-security-detection-report-in-teams-admin-center","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-teams-report-external-users-for-security-concerns-in-teams","microsoft-teams-user-reported-security-signals-in-teams-admin-center"]
controls:
  - governs: "Whether administrators receive channel alerts for external domain anomalies"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Notifications & alerts > Rules > External domains anomalies > Enabled"
      docs: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report"
    api: null
    note: "Off by default. In the rule, choose the notification channel and set the status to Enabled. Configuring alert rules requires a Teams service admin."
  - governs: "Which external domains users are blocked from communicating with in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations > Block only specific external domains > Block external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Existing control used to act on the report's findings. The PowerShell blocked list takes effect only when AllowedDomains is set to AllowAllKnownDomains; otherwise it is ignored. -BlockAllSubdomains $True also blocks subdomains."
  - governs: "Which external domains and senders the security team blocks for Teams"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    api:
      kind: "powershell"
      call: "Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration"
    note: "Microsoft says to check this report first. Needs Teams Administrator, Security Administrator or Security Operator. The call sets blocked sender addresses; domains use row 2. BlockExternalAccessUserAccess must be true."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-11-30"
    note: "New briefing: the External Domain Anomalies report, its off-by-default alert rule, and the external access and Tenant Allow/Block List controls used to act on it."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 63 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: default state now Not stated for the report itself; added the AllowedDomains condition for the PowerShell block list and the missing Tenant Allow/Block List prerequisite; narrowed statements on what the report does and on external access; licensing set to the Teams licence."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: the Tenant Allow/Block List row now gives Set-CsTeamsExternalAccessConfiguration -BlockedUsers for blocked senders; reworded the external access sentence in Why it matters; removed two checklist items with no control row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 78 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 72 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 73 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 78 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 78 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 74
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "384c6496b933e8fbd8d925ad684afa00"
---

## What's changing

Microsoft Teams adds an **External Domain Anomalies** report to the Teams admin center that lists external domains whose first-time contact with your users has jumped above its usual level. Under **Analytics & reports > Protection reports**, open the **View reports** tab, select **Communication anomalies** from **Report**, leave **Type** as **External domains anomalies**, choose **Date range** (a predefined range such as the last 24 hours, 3, 7 or 10 days), and select **Run report** ([Learn](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report)).

The detection looks only at **first-time external-to-internal contact**; Microsoft's page says established relationships are not evaluated in the same way. For each domain the report shows the newly created 1:1 chat threads and group chat or channel threads with your users, a daily baseline calculated from that domain's history, and an anomaly event for each day and activity type where the observed count exceeds the baseline. Selecting a domain redraws the chart for it. Two exports are offered: the table as displayed, and the chart data for every row in the table.

Administrators can also enable an **External domains anomalies** alert rule that posts a notification to a Teams channel they choose when an anomaly is detected. Microsoft states that alerts are not enabled by default. Microsoft documents how administrators open and run the report, but does not state its arrival default.

The roadmap item is **Launched** for general availability on the web, with a target of May CY2026, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft's Teams admin release notes list the report under June 03, 2026.

## Why it matters

This gives Teams administrators an early signal when an outside organisation suddenly opens many new chats with your people, which Microsoft ties to higher-risk scenarios. Microsoft documents anomaly detection and channel notifications. Its Tenant Allow/Block List guidance tells administrators to review this report before manually adding a block entry. Its value depends on someone reading it, or on the alert rule being turned on and routed to a channel that the security or Teams operations team watches.

Microsoft documents how administrators open and run the report, but does not state its arrival default. The alert rule is off by default. The decision for a service owner is who reviews it, whether alerts go to a channel, and what the response is when a domain looks hostile, which in practice means the Teams external access block list or the Tenant Allow/Block List in Microsoft Defender.

## Risk assessment

**Data exposure**
- The report shows domain-level counts of new 1:1 and group threads and their baselines; the columns Microsoft lists contain no user names or message content. Exports leave the admin centre as files, so handle them like any other security export.
- Alert notifications post the affected domain and a summary of activity to a Teams channel. Everyone in that channel sees which outside organisations are contacting your users. Choose a channel restricted to the security or Teams operations team.

**Security & identity**
- External access still depends on the organization settings and user policies, and users can accept or block incoming external chats. Administrators can investigate flagged domains and use the existing blocking controls in Teams external access or the Tenant Allow/Block List (rows 2 and 3 of the controls table).
- The detection centres on first-time contact and evaluates established relationships differently, so do not treat the report as cover for a partner organisation you already talk to regularly.

**Autonomy & actions**
- Microsoft documents anomaly detection and channel notifications. Its Tenant Allow/Block List guidance tells administrators to review this report before manually adding a block entry.

**Change & support**
- A noisy alert channel is the main support cost. Each day on which both 1:1 and group threads exceed their baselines counts as two anomaly events, so totals can look larger than the number of incidents.

## Cost and licensing

**Licence.** Teams users need a Teams licence: Microsoft's [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access) page says that, except for joining Teams meetings anonymously, each user in your organisation must have a Teams licence before they can use Teams. Microsoft has not published a licence requirement specific to this report. Microsoft's [report page](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report) names no licence and has no Teams Premium notice, and the [Teams Premium admin overview](https://learn.microsoft.com/microsoftteams/enhanced-teams-experience) does not list it among Premium features. That overview does list the separate external domain activity report, whose per-user detail needs Teams Premium.

**Meter.** No meter is documented for this report.

**Indirect costs.** Administrator time to review the report or alert channel, and to investigate and block domains it surfaces.

## Scope

- **Who sees it:** administrators in the Teams admin center. Microsoft's Teams reporting page says report access needs the Teams or Skype for Business administrator role, or Global reader (tenant-level aggregate only, with no per-user or team data).
- **Who configures alerts:** Microsoft's monitoring page says you must be a Teams service admin to configure alerting rules.
- **What it covers:** first-time 1:1, group chat and channel threads between your users and external domains.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only. Microsoft's monitoring page says the Teams admin center alert functionality is available only in commercial and GCC cloud environments.
- **Platform:** web (the Teams admin center); alerts arrive in a Teams channel.

## Governance guidance

### Before rollout
- Create or choose a Teams channel limited to the security or Teams operations team for anomaly alerts.
- Agree with the security team who decides to block a domain, and whether blocks go through Teams external access or the Tenant Allow/Block List in Microsoft Defender.

### At rollout
- Enable the **External domains anomalies** rule under **Notifications & alerts > Rules** in the Teams admin center and point it at the restricted channel.
- Run the report for the last 10 days to see which domains appear before alerts start arriving.

### After rollout
- Review flagged domains and block confirmed hostile ones in Teams external access or the Tenant Allow/Block List **Teams senders** tab.
- Remember that a blocked domain does not block its subdomains in Teams external access unless subdomain blocking is set.
- Revisit the alert channel after a few weeks and turn the rule off if it produces noise nobody acts on.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether administrators receive channel alerts for external domain anomalies</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. In the rule, choose the notification channel and set the status to Enabled. Configuring alert rules requires a Teams service admin.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Notifications &amp; alerts › Rules › External domains anomalies › Enabled <a href="https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which external domains users are blocked from communicating with in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Existing control used to act on the report's findings. The PowerShell blocked list takes effect only when AllowedDomains is set to AllowAllKnownDomains; otherwise it is ignored. -BlockAllSubdomains $True also blocks subdomains.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Block only specific external domains › Block external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains and senders the security team blocks for Teams</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft says to check this report first. Needs Teams Administrator, Security Administrator or Security Operator. The call sets blocked sender addresses; domains use row 2. BlockExternalAccessUserAccess must be true.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Teams senders › Block <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The report has no on/off switch of its own documented on Microsoft Learn; access follows the Teams admin center reporting roles (Teams or Skype for Business administrator, or Global reader for tenant-level aggregates only). Microsoft Learn documents no PowerShell or Graph operation for the report or its alert rule at the time of writing (November 2026).

Microsoft documents anomaly detection and channel notifications; blocking happens through Teams external access (row 2) or the Tenant Allow/Block List (row 3). Microsoft's Defender page says Tenant Allow/Block List entries for Teams also appear on the **External access** page in the Teams admin center. Tenant Allow/Block List blocking for Teams requires **Teams and Skype for Business users in external organizations** set to **Allow all external domains** or **Block only specific external domains**, and the security team delegation switched on. **Block specific users from communicating with people in my organization** must also be On. Microsoft's Defender page says domain block entries for Teams never expire, are limited to 4,000, and should be active within 24 hours, and that a block stops all new Teams communication from that organisation.

## Open questions

- Does Microsoft require any licence specific to the External Domain Anomalies report beyond a Teams licence? Watch the [report page](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report) and the Teams Premium overview.
- Will the report or its alert rule be exposed through Microsoft Graph or Teams PowerShell, so detections can feed a SIEM rather than a Teams channel?
- Will the report reach GCC, GCC High and DoD, given that the roadmap item lists only Worldwide and Teams admin center alerts are documented for commercial and GCC?
- How far back does the domain baseline look, and how long does a new tenant or domain need before baselines are meaningful? The page does not say.

<!-- rationale
risk: Low. Microsoft documents the report as an admin view of domain-level counts of new chat threads, with anomaly detection and channel notifications, and its alerts are off by default; blocking a flagged domain is a separate, manual step in existing controls.
cost: Low. The only cost the sources show is administrator time to review the report and act on it; Teams users need a Teams licence, and Microsoft has not published a licence requirement specific to this report.
impact: Low. Only administrators with a Teams admin center reporting role see the report, and only the members of the channel an administrator picks see its alerts.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] licensing.notes; Cost and licensing: Licence; Open questions; rationale: cost / absence: Microsoft has not published a licence requirement specific to this report. | Found: All licenses of Microsoft Teams in Microsoft 365 include the following built-in protections: ... Microsoft Teams external domain anomalies report | Fix: Replace the unpublished-licensing statements in the notes, licensing paragraph and cost rationale with 'Microsoft includes the External Domain Anomalies report in all Microsoft Teams licenses in Microsoft 365', citing https://learn.microsoft.com/defender-office-365/mdo-support-teams-about. Remove the first Open questions bullet about report-specific licensing. | Source: https://learn.microsoft.com/defender-office-365/mdo-support-teams-about
- [contradicted, blocker] controls[2].note; Governance controls table / command: BlockExternalAccessUserAccess must be true for blocked senders to take effect. | Found: -BlockExternalUserAccess ... Designates whether BlockedUsers list is taking effect or not. $true means BlockedUsers are blocked and can't communicate with internal users. | Fix: Replace 'BlockExternalAccessUserAccess must be true' with 'BlockExternalUserAccess must be true' in controls[2].note and the rendered table note, matching https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration
- [unsupported, major] What's changing: detection looks only at first-time contact / behaviour: Detection looks only at first-time external-to-internal contact. | Found: Searched: "external domain anomalies" report default enabled disable baseline history days. Read report Overview and search excerpts: 'focuses specifically' and 'not evaluated in the same way' do not establish that all other contact is excluded. | Fix: Replace 'The detection looks only at first-time external-to-internal contact' with 'The detection focuses specifically on first-time external-to-internal contact', matching https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Scope: Who sees it; rationale: impact / role: The report is an administrator view requiring a Teams admin center reporting role. | Found: To access the reports, you must be assigned one of the following roles: | Fix: Cite https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference for the reporting-role requirement. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference
- [supported, minor] front matter: licensing.model / licensing: The report is included in the Teams licence. | Found: All licenses of Microsoft Teams in Microsoft 365 include the following built-in protections: ... Microsoft Teams external domain anomalies report | Fix: Keep licensing.model as included and cite https://learn.microsoft.com/defender-office-365/mdo-support-teams-about for its explicit inclusion in all Microsoft Teams licenses in Microsoft 365. | Source: https://learn.microsoft.com/defender-office-365/mdo-support-teams-about
- [supported, minor] Cost and licensing: Licence / licensing: The separate external domain activity report's per-user detail requires Teams Premium. | Found: Interpret the domain-specific report ... Premium: Username | The User Principal Name (UPN) of the user in your organization who communicates with the external domain. | Fix: Cite https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-activity-report for the per-user detail requirement. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-activity-report
- [supported, minor] controls[0].note; Scope: Who configures alerts; summary / role: Configuring alert rules requires a Teams service admin. | Found: You must be a Teams service admin to configure alerting rules. | Fix: Cite https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts for the alert-configuration role. | Source: https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: After rollout / admin-path: Block Teams domains and senders at Microsoft Defender portal > Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block. | Found: go to Email & collaboration > Policies & rules > Threat policies > Rules section > Tenant Allow/Block Lists. ... select the Teams senders tab. ... select ... Block. | Fix: Keep the path. Add to controls[2].note: 'The external access article calls the Defender tab Teams domains; the Tenant Allow/Block List article calls it Teams senders.' Both articles are already cited. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [supported, minor] What's changing: Teams admin release notes / date: The Teams admin release notes list the report under June 03, 2026. | Found: June 03, 2026 ... External Domains Anomalies Report: This feature helps admins proactively identify unusual or risky interactions with external organizations in Microsoft Teams. | Fix: Cite https://learn.microsoft.com/officeupdates/teams-admin for the June 03, 2026 release-note entry. | Source: https://learn.microsoft.com/officeupdates/teams-admin
- [supported, minor] Risk assessment: Data exposure; rationale: impact / availability: People with access to the selected channel can see its posted notifications. | Found: Standard | All members and invited guests of a team ... Private | Only team members and guests specifically added to the channel ... Shared | Channel members, B2B direct connect users | Fix: Cite https://learn.microsoft.com/microsoftteams/standard-channels for channel visibility. | Source: https://learn.microsoft.com/microsoftteams/standard-channels
- [supported, minor] Scope: Clouds; Open questions / availability: Teams admin center alert functionality is documented only for commercial and GCC clouds. | Found: The alert functionality in the Teams admin center is only available in commercial and GCC cloud environments. | Fix: Cite https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts for commercial and GCC alert availability. | Source: https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts
- [supported, minor] Governance controls prose: security-team delegation / applicability: Security-team delegation must be on for Tenant Allow/Block List management. | Found: Allow my security team to manage blocked domains must be On. | Fix: Append: 'The external access article marks this delegation Public Preview and lists Defender for Office 365 Plan 1 or Plan 2 as a prerequisite; the Tenant Allow/Block List article describes availability in all organizations with Teams and cloud mailboxes.' The two articles are already cited. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks the reader to configure restricted channel access without a corresponding control row. | Found: Create or choose a Teams channel limited to the security or Teams operations team for anomaly alerts. ... Controls cover alert enablement, external-domain blocking and Teams sender blocking, not channel access. | Fix: Remove the Before rollout bullet 'Create or choose a Teams channel limited to the security or Teams operations team for anomaly alerts': channel access has no corresponding control row.
-->
