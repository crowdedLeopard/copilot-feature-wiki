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
defaultState: "on"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The Learn page for the report names no licence and carries no Teams Premium notice, and the Teams Premium admin overview does not list it. Access depends on a Teams admin center reporting role."
audiences: ["m365-admin","security"]
tags: ["teams","threat-detection","tenant-allow-block-list","monitoring","defender-for-office-365","external-access"]
sources:
  - title: "Microsoft 365 Roadmap 536572"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536572"
    kind: "roadmap"
  - title: "Microsoft Teams external domain anomalies report"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report"
    kind: "learn"
  - title: "Microsoft Teams monitoring and alerting"
    url: "https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts"
    kind: "learn"
  - title: "Microsoft Teams analytics and reporting"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "Microsoft Teams external domain activity report"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-activity-report"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Block domains and addresses in Microsoft Teams using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    kind: "learn"
  - title: "New-TenantAllowBlockListItems"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-tenantallowblocklistitems"
    kind: "docs"
  - title: "Which external domains users are blocked from communicating with in Teams (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "learn"
videos: []
related: ["microsoft-teams-security-detection-report-in-teams-admin-center","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-teams-report-external-users-for-security-concerns-in-teams","microsoft-teams-user-reported-security-signals-in-teams-admin-center"]
controls:
  - governs: "Whether administrators receive channel alerts for external domain anomalies"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Notifications & alerts > Rules > External domains anomalies"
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
    note: "Existing control used to act on the report's findings. Subdomains are not blocked by default; -BlockAllSubdomains $True extends the block."
  - governs: "Which external domains and senders the security team blocks for Teams"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    api: null
    note: "Microsoft suggests checking this report before adding a block. Needs Teams Administrator, Security Administrator or Security Operator, and the External access delegation setting on."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-11-30"
    note: "New briefing: the External Domain Anomalies report, its off-by-default alert rule, and the external access and Tenant Allow/Block List controls used to act on it."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 63 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 57
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "2e5b0af3455f2455bc1124f8143d0e36"
---

## What's changing

Microsoft Teams adds an **External Domain Anomalies** report to the Teams admin center that lists external domains whose first-time contact with your users has jumped above its usual level. It sits under **Analytics & reports > Protection reports**, as the **Communication anomalies** report with the type **External domains anomalies**, and runs over a predefined range such as the last 24 hours, 3, 7 or 10 days ([Learn](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report)).

The detection looks only at **first-time external-to-internal contact**; Microsoft's page says established relationships are not evaluated in the same way. For each domain the report shows the newly created 1:1 chat threads and group chat or channel threads with your users, a daily baseline calculated from that domain's history, and an anomaly event for each day and activity type where the observed count exceeds the baseline. Selecting a domain redraws the chart for it. Two exports are offered: the table as displayed, and the chart data for every row in the table.

Administrators can also enable an **External domains anomalies** alert rule that posts a notification to a Teams channel they choose when an anomaly is detected. Microsoft states that alerts are not enabled by default. The Learn page gives no step to switch the report itself on: an administrator with a reporting role opens it and runs it.

The roadmap item is **Launched** for general availability on the web, with a target of May CY2026, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft's Teams admin release notes list the report under June 03, 2026.

## Why it matters

This gives Teams administrators an early signal for a pattern that external access otherwise hides: an outside organisation suddenly opening many new chats with your people, which Microsoft's page ties to higher-risk scenarios. The report does not block anything. Its value depends on someone reading it, or on the alert rule being turned on and routed to a channel that the security or Teams operations team watches.

If nobody acts, the report is there for administrators to open and the alert rule stays off. Nothing changes for users. The decision for a service owner is who reviews it, whether alerts go to a channel, and what the response is when a domain looks hostile, which in practice means the Teams external access block list or the Tenant Allow/Block List in Microsoft Defender.

## Risk assessment

**Data exposure**
- The report shows domain-level counts of new 1:1 and group threads and their baselines; the columns Microsoft lists contain no user names or message content. Exports leave the admin centre as files, so handle them like any other security export.
- Alert notifications post the affected domain and a summary of activity to a Teams channel. Everyone in that channel sees which outside organisations are contacting your users. Choose a channel restricted to the security or Teams operations team.

**Security & identity**
- The report detects; it does not stop. An anomalous domain keeps full external access until an administrator blocks it in Teams external access or in the Tenant Allow/Block List (rows 2 and 3 of the controls table).
- The detection centres on first-time contact and evaluates established relationships differently, so do not treat the report as cover for a partner organisation you already talk to regularly.

**Autonomy & actions**
- No change: the report and alerts take no action on their own.

**Change & support**
- A noisy alert channel is the main support cost. Each day on which both 1:1 and group threads exceed their baselines counts as two anomaly events, so totals can look larger than the number of incidents.

## Cost and licensing

**Licence.** Not yet published. Microsoft's [report page](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report) names no licence and has no Teams Premium notice, and the [Teams Premium admin overview](https://learn.microsoft.com/microsoftteams/enhanced-teams-experience) does not list it among Premium features. That overview does list the separate external domain activity report, whose per-user detail needs Teams Premium.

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
- Assign the Teams administrator or Global reader role to the people who will review the report, rather than widening Global Administrator.
- Create or choose a Teams channel limited to the security or Teams operations team for anomaly alerts.
- Agree with the security team who decides to block a domain, and whether blocks go through Teams external access or the Tenant Allow/Block List in Microsoft Defender.

### At rollout
- Enable the **External domains anomalies** rule under **Notifications & alerts > Rules** in the Teams admin center and point it at the restricted channel.
- Run the report for the last 10 days to see which domains appear before alerts start arriving.
- Check the Teams external access prerequisites for Tenant Allow/Block List blocking (**Allow my security team to manage blocked domains** set to **On**) if the security team will block from Microsoft Defender.

### After rollout
- Review flagged domains and block confirmed hostile ones in Teams external access or the Tenant Allow/Block List **Teams senders** tab.
- Remember that a blocked domain does not block its subdomains in Teams external access unless subdomain blocking is set.
- Revisit the alert channel after a few weeks and turn the rule off if it produces noise nobody acts on.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether administrators receive channel alerts for external domain anomalies</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. In the rule, choose the notification channel and set the status to Enabled. Configuring alert rules requires a Teams service admin.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Notifications &amp; alerts › Rules › External domains anomalies <a href="https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which external domains users are blocked from communicating with in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Existing control used to act on the report's findings. Subdomains are not blocked by default; -BlockAllSubdomains $True extends the block.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Block only specific external domains › Block external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains and senders the security team blocks for Teams</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft suggests checking this report before adding a block. Needs Teams Administrator, Security Administrator or Security Operator, and the External access delegation setting on.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Teams senders › Block <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The report has no on/off switch of its own documented on Microsoft Learn; access follows the Teams admin center reporting roles (Teams or Skype for Business administrator, or Global reader for tenant-level aggregates only). Microsoft Learn documents no PowerShell or Graph operation for the report or its alert rule at the time of writing (November 2026).

The report only detects. Blocking happens through Teams external access (row 2) or the Tenant Allow/Block List (row 3); Microsoft's Defender page says Tenant Allow/Block List entries for Teams also appear on the **External access** page in the Teams admin center. Tenant Allow/Block List blocking for Teams requires **Teams and Skype for Business users in external organizations** set to **Allow all external domains** or **Block only specific external domains**, and the security team delegation switched on. Microsoft's Defender page says domain block entries for Teams never expire, are limited to 4,000, and should be active within 24 hours, and that a block stops all new Teams communication from that organisation.

## Open questions

- Which licence, if any, does Microsoft require for the External Domain Anomalies report? Watch the [report page](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report) and the Teams Premium overview.
- Will the report or its alert rule be exposed through Microsoft Graph or Teams PowerShell, so detections can feed a SIEM rather than a Teams channel?
- Will the report reach GCC, GCC High and DoD, given that the roadmap item lists only Worldwide and Teams admin center alerts are documented for commercial and GCC?
- How far back does the domain baseline look, and how long does a new tenant or domain need before baselines are meaningful? The page does not say.

<!-- rationale
risk: Low. The report is a read-only admin view of domain-level counts of new chat threads, and its alerts are off by default; the residual exposure is today's external access settings, which the report does not change.
cost: Low. The only cost the sources show is administrator time to review the report and act on it; Microsoft's page for the report names no licence, and licensing for it is not yet published.
impact: Low. Only administrators with a Teams admin center reporting role see the report, and only the members of the channel an administrator picks see its alerts.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; What's changing; Why it matters / default: The report's arrival default is on, independently of its off-by-default alert rule. | Found: Searched: 'external domain anomalies baseline days default available' and 'external domain anomalies licensing license pricing enable disable baseline retention'; opened the report, reporting reference, monitoring and release notes. Only the alert default is stated. | Fix: Set defaultState to 'unknown'. Replace the arrival assurance 'If nobody acts, the report is there for administrators to open and the alert rule stays off. Nothing changes for users.' with 'Microsoft documents how administrators open and run the report, but does not state its arrival default. The alert rule is off by default.'
- [contradicted, blocker] controls[1].api; controls[1].note; Governance controls table / command: Set-CsTenantFederationConfiguration -BlockedDomains <List> sets the tenant's blocked domains without any stated condition on the allowed-domain configuration. | Found: If the AllowedDomains property has not been set to AllowAllKnownDomains, then the blocked list is ignored, and users can only communicate with domains that have been expressly added to the allowed domains list. | Fix: Keep the documented call, parameter and List placeholder. Add to controls[1].note and the rendered note: 'The PowerShell blocked list takes effect only when AllowedDomains is set to AllowAllKnownDomains; otherwise it is ignored.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration
- [contradicted, blocker] controls[2].note; Governance controls; Governance guidance: At rollout / applicability: The stated Teams prerequisites for Tenant Allow/Block List blocking are allowing all or blocking specific external domains and enabling security-team delegation. | Found: the following settings are required to create and manage block entries for domains and senders in Teams using the Tenant Allow/Block List: ... Block specific users from communicating with people in my organization On. | Fix: Add the missing prerequisite to the existing prerequisite sentence and controls[2].note: 'Block specific users from communicating with people in my organization must also be On.' The cited Defender page lists this alongside the external-domain mode and security-team delegation; it warns that unmet prerequisites cause errors adding domains or senders. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions; Governance controls; rationale: risk / behaviour: The report and alerts never block or change external access and take no action on their own. | Found: Searched: 'Teams external domain anomalies report automatically block domains external access settings'; opened report, monitoring, Defender Teams sender blocking and external access. They describe detection, notifications and manual blocking, but do not state this blanket negative. | Fix: Replace the blanket no-action assurances with 'Microsoft documents anomaly detection and channel notifications. Its Tenant Allow/Block List guidance tells administrators to review this report before manually adding a block entry.' Use that narrower documented distinction in the risk rationale rather than asserting an undocumented absence of all autonomous changes.
- [contradicted, blocker] Risk assessment: Security & identity / applicability: An anomalous domain keeps full external access until an administrator blocks it through one of the two listed tenant controls. | Found: For a user to use external access, both the organization setting and a user policy must allow it. Users in your organization can accept or block incoming chats from people outside the organization. | Fix: Replace 'An anomalous domain keeps full external access until an administrator blocks it in Teams external access or in the Tenant Allow/Block List' with 'External access still depends on the organization settings and user policies, and users can accept or block incoming external chats. Administrators can investigate flagged domains and use the existing blocking controls.' | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: report navigation / admin-path: The report is under Analytics & reports > Protection reports in the Teams admin center. | Found: In the left navigation of the Microsoft Teams admin center, select Analytics & reports > Protection reports. On the View reports tab, select Communication anomalies from the Report drop-down menu. | Fix: Include the omitted tab in the navigation sentence: 'Under Analytics & reports > Protection reports, open the View reports tab, select Communication anomalies from Report, leave Type as External domains anomalies, choose Date range, and select Run report.' | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report
- [supported, minor] Risk assessment: Data exposure; rationale: impact / applicability: Members of the receiving Teams channel can see the posted domain notifications. | Found: Standard | All members and invited guests of a team; Private | Only team members and guests specifically added to the channel; Shared | Channel members, B2B direct connect users. | Fix: Cite https://learn.microsoft.com/microsoftteams/standard-channels for channel visibility; it documents the audiences for standard, private and shared channels. | Source: https://learn.microsoft.com/microsoftteams/standard-channels
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: At rollout / admin-path: The alert rule is reached through Notifications & alerts > Rules > External domains anomalies in the Teams admin center. | Found: In the left navigation of the Microsoft Teams admin center, select Notifications & alerts > Rules. On the Rules page, select External domains anomalies. Set the rule status to Enabled, and then select Save. | Fix: The path stops on the correct rule page. Extend controls[0].ui.path and its rendered table path to 'Notifications & alerts > Rules > External domains anomalies > Enabled'; retain the note about choosing the notification channel. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/external-domain-anomalies-report
- [supported, minor] front matter: licensing.model; Cost and licensing; rationale: cost; Open questions / licensing: Licensing is unknown because no licence specific to the anomalies report has been published. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Set licensing.model to 'included' under the standard's product-level licensing rule. Replace 'Licence. Not yet published.' with 'Licence. Teams users need a Teams license. Microsoft has not published a licence requirement specific to this report.' Cite https://learn.microsoft.com/microsoftteams/user-access and use the same narrower gap in licensing.notes, Open questions and the cost rationale. | Source: https://learn.microsoft.com/microsoftteams/user-access
- [supported, minor] controls[2].note; Governance controls: existing Defender control / applicability: The Tenant Allow/Block List is an existing control administrators can use to act on this report's findings. | Found: In all organizations with Microsoft Teams and cloud mailboxes, admins can create and manage block entries for domains and email addresses in Microsoft Teams using the Tenant Allow/Block List. | Fix: Add this qualification to the existing Defender-control discussion: 'The Defender page describes this for organizations with Teams and cloud mailboxes; the cited Teams external-access page still labels security-team delegation Public Preview and lists a Defender for Office 365 Plan 1 or Plan 2 prerequisite and a Teams domains tab, whereas the Defender page gives Teams senders.' Cite both existing sources rather than silently choosing one. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [contradicted, minor] Governance guidance: Before rollout and At rollout; Governance controls table / consistency: The controls table covers every control the checklist tells administrators to assign or check. | Found: Assign the Teams administrator or Global reader role ... Check ... Allow my security team to manage blocked domains ... The table contains only anomaly alerts, Teams domain blocking and Defender Teams sender blocking. | Fix: The Before rollout role-assignment step and At rollout security-team delegation check have no corresponding control rows; the table does not give their configuration routes. Do not add new rows as part of this correction.
-->
