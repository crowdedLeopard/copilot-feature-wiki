---
title: "Microsoft Teams: Queues app historical reporting covers up to 45 days"
slug: "microsoft-teams-queues-app-historical-reporting-supports-45-days-of-data"
roadmapId: 547825
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Queues app historical reports now cover up to 45 days, defaulting to a 7-day range. Supervisors with historical reporting permission see it; admins should check who holds that permission, especially for agent metrics."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Queues app, which requires Teams Phone and Teams Premium licences. Historical metrics in the Queues app need Teams Premium for authorised users; nothing specific to the 45-day range is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["queues-app","call-queues","teams-premium","teams-phone","analytics","teams"]
sources:
  - title: "Microsoft 365 Roadmap 547825"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547825"
    kind: "roadmap"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Manage - Voice applications policies"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    kind: "learn"
  - title: "Set-CsTeamsVoiceApplicationsPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy"
    kind: "learn"
  - title: "Grant-CsTeamsVoiceApplicationsPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsvoiceapplicationspolicy"
    kind: "learn"
  - title: "Planning - Reporting Considerations"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-plan-reporting"
    kind: "learn"
  - title: "Queues app on Teams phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/queues-app"
    kind: "learn"
  - title: "Get real-time and historical analytics in the Queues app for Microsoft Teams"
    url: "https://support.microsoft.com/teams/calling/get-real-time-and-historical-analytics-in-the-queues-app-for-microsoft-teams"
    kind: "docs"
videos: []
related: ["microsoft-teams-real-time-queue-metrics-in-the-queues-app-on-mobile","teams-premium","microsoft-teams-shared-call-history-in-the-queues-app-on-mobile","microsoft-teams-intelligent-call-recaps-in-queues-app","usage-reports"]
controls:
  - governs: "Which agents' historical metrics an authorised user sees in the Queues app"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Historical agent metrics"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -HistoricalAgentMetricsPermission AuthorizedOnly"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy"
    note: "Values Disabled (default), AuthorizedOnly, All. Queues App access needs Teams Premium."
  - governs: "Which call queues' historical metrics an authorised user sees in the Queues app"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Historical call queue metrics"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -HistoricalCallQueueMetricsPermission AuthorizedOnly"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy"
    note: "Values Disabled (default), AuthorizedOnly, All. The Learn policies page lists the parameter as HistoricalQueueMetricsPermission."
  - governs: "Which auto attendants' historical metrics an authorised user sees in the Queues app"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Historical auto attendant metrics"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -HistoricalAutoAttendantMetricsPermission AuthorizedOnly"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy"
    note: "Values Disabled (default), AuthorizedOnly, All."
  - governs: "Length of the Queues app historical reporting window"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the date range at the time of writing (December 2026); the voice applications policy decides access, not range."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-07"
    note: "New briefing: Queues app historical reporting extends to 45 days, with the voice applications policy settings that decide who sees it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 52
  unconfirmed: 0
  contradicted: 6
  attempts: 1
  hash: "f95503363725e43f2cc75ed38a6a2950"
---

## What's changing

Historical reporting in the Teams Queues app (the app supervisors and queue members use to work Teams Phone call queues and auto attendants) now covers up to 45 days of data. The roadmap item states that the report opens on a 7-day range and that users can customise the range to cover up to 45 days of history.

Microsoft Learn describes the same window as part of the app: "Historical metrics report up to the past 45 days and are reported in the UTC time zone." The historical view covers call queue, auto attendant and queue member (agent) metrics such as call volume, wait times, call results and each agent's answered calls and call duration. Supervisors open it from **Analytics** > **Historical** in the Queues app and choose a date range.

The roadmap item lists the change as Launched, with a target of February CY2026, for General Availability and Targeted Release, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Queue leads can review about six weeks of trends and staffing in the app itself. Microsoft's reporting guidance notes that the Teams admin center call queue usage report does not cover more than 28 days, and points to the Power BI historical reports and the Queues app for up to 45 days.

The governance point is the agent data. A voice applications policy with **Historical agent metrics** set to `All` shows that user historical metrics for every agent in every call queue in the organisation, and the longer range means six weeks of per-agent answered calls and call durations. The change arrives with no admin step; who sees it is still decided by the policies you have already assigned, so check them now.

## Risk assessment

**Data exposure**
- Per-agent historical metrics (calls answered, total and average call duration) are visible to authorised users whose policy grants **Historical agent metrics**; with `All` that covers every agent in the organisation. Set `AuthorizedOnly` or `Disabled` in the voice applications policy to narrow it.

**Security & identity**
- No change: access still depends on being an authorised user of at least one voice application with a voice applications policy assigned.

**Autonomy & actions**
- No change: the roadmap item and Microsoft's analytics help page describe a reporting view, with no new actions on calls or queues.

**Change & support**
- Historical figures are in UTC while real-time figures use the device's local time, so supervisors in other time zones may see daily totals that do not line up with their working day.

## Cost and licensing

**Licence.** The Manage Queues app page states that users must have a Teams Phone and a Teams Premium licence to use Queues app, and that it can take up to 48 hours after a Teams Premium licence is assigned for the app to appear. The voice applications policies page marks historical call queue, agent and auto attendant metrics in the Queues app as requiring Teams Premium for authorised users (in Power BI they are listed as generally available without it).

**Meter.** None documented for this report. Microsoft publishes no separate price or meter for the 45-day range at the time of writing (December 2026).

**Indirect costs.** Admin time to review voice applications policies and to brief supervisors on the UTC reporting time zone.

## Scope

- **Who sees it:** Teams Premium and Teams Phone licensed, voice-enabled users who are authorised users of at least one call queue or auto attendant and whose voice applications policy grants historical metrics.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Platforms:** the roadmap item lists Desktop and Mac. Microsoft Learn states that the Queues app on Teams phones does not support real-time analytics or historical reporting, and that the Queues app is not supported on web clients.
- **Configuration:** voice applications policies in the Teams admin center or the MicrosoftTeams PowerShell module.

## Governance guidance

### Before rollout
- List every voice applications policy and note its **Historical call queue metrics**, **Historical agent metrics** and **Historical auto attendant metrics** values.
- Reduce **Historical agent metrics** from `All` to `AuthorizedOnly` wherever supervisors do not need data for agents outside their own queues.
- Confirm with HR or employee representatives that six weeks of per-agent call data in the app fits your monitoring agreements.

### At rollout
- Tell supervisors the report opens on 7 days, can be widened to 45, and is shown in UTC.
- Check with one supervisor account that **Analytics** > **Historical** offers the longer range for the queues that user is authorised for.

### After rollout
- Reassign or tighten voice applications policies with Grant-CsTeamsVoiceApplicationsPolicy when supervisors change roles.
- Point authorised users without Teams Premium to the Power BI historical reports, where the policies page lists historical metrics as generally available without it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which agents' historical metrics an authorised user sees in the Queues app</strong><br><small>User</small><br><small class="controls__note">Values Disabled (default), AuthorizedOnly, All. Queues App access needs Teams Premium.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Historical agent metrics <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -HistoricalAgentMetricsPermission AuthorizedOnly</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which call queues' historical metrics an authorised user sees in the Queues app</strong><br><small>User</small><br><small class="controls__note">Values Disabled (default), AuthorizedOnly, All. The Learn policies page lists the parameter as HistoricalQueueMetricsPermission.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Historical call queue metrics <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -HistoricalCallQueueMetricsPermission AuthorizedOnly</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which auto attendants' historical metrics an authorised user sees in the Queues app</strong><br><small>User</small><br><small class="controls__note">Values Disabled (default), AuthorizedOnly, All.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Historical auto attendant metrics <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -HistoricalAutoAttendantMetricsPermission AuthorizedOnly</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Length of the Queues app historical reporting window</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the date range at the time of writing (December 2026); the voice applications policy decides access, not range.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Historical metrics settings take `Disabled`, `AuthorizedOnly` or `All` in the cmdlet reference, which gives `Disabled` as the default. The Learn policies page names the call queue parameter `HistoricalQueueMetricsPermission` and the lowest value **None**, while the cmdlet reference uses `HistoricalCallQueueMetricsPermission` and `Disabled`; use the cmdlet reference's names in scripts.

A user needs both an authorised-user assignment on at least one voice application and a voice applications policy for these settings to apply. Assign a policy with `Grant-CsTeamsVoiceApplicationsPolicy -Identity <user> -PolicyName <policy name>`.

The Teams admin center switch the Manage Queues app page documents for turning the app off, under **Teams apps** > **Manage apps** > **Actions** > **Org-wide app settings** > **Microsoft apps**, also turns off other Microsoft apps such as Insights and Tasks.

## Open questions

- Can queue members who are not authorised users see any historical data for themselves in the Queues app? Watch the Queues app user help page.
- Will Microsoft add a setting to shorten the 45-day window for organisations that restrict how long per-agent data is shown? Watch Message center and the voice applications policies page.
- Which name, `HistoricalQueueMetricsPermission` or `HistoricalCallQueueMetricsPermission`, will the policies page settle on? Watch the Learn page and the cmdlet reference.
- Does the 45-day window reach GCC, GCC High and DoD tenants, which the roadmap item does not list? Watch the roadmap and Message center.

<!-- rationale
risk: Low. The longer range stays inside the existing voice applications policy permissions, whose historical metrics settings default to Disabled; it adds more days of data, not new viewers.
cost: Low. Queues app needs Teams Premium and Teams Phone, which its users already hold; Microsoft publishes no separate charge for the 45-day range, so the cost is admin time and communication.
impact: Low. Only supervisors and queue leads whose voice applications policy grants historical metrics notice the longer date range in the Queues app.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Who sees it / role: The stated access prerequisites allow a licensed, voice-enabled user authorised only for an auto attendant to use the reporting without a call queue assignment. | Found: In order to use Queues app, your users must be in at least one Call queue. | Fix: Add the qualification 'and are in at least one call queue' to Scope's Who sees it sentence, retaining its existing licensing, voice-enablement, authorisation and reporting-policy conditions. Cite https://learn.microsoft.com/microsoftteams/manage-queues-app. | Source: https://learn.microsoft.com/microsoftteams/manage-queues-app
- [contradicted, blocker] controls[0].ui; Governance controls table / admin-path: The path to Historical agent metrics is Voice > Voice applications policies > policy > Historical agent metrics. | Found: Select the option to the left of the policy name, and then select Edit. | Fix: Set controls[0].ui.path and the corresponding rendered path to 'Voice > Voice applications policies > policy > Edit > Historical agent metrics'. The cited page requires Edit after selecting the policy. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The path to Historical call queue metrics is Voice > Voice applications policies > policy > Historical call queue metrics. | Found: Select the option to the left of the policy name, and then select Edit. | Fix: Set controls[1].ui.path and the corresponding rendered path to 'Voice > Voice applications policies > policy > Edit > Historical call queue metrics'. The cited page requires Edit after selecting the policy. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: The path to Historical auto attendant metrics is Voice > Voice applications policies > policy > Historical auto attendant metrics. | Found: Select the option to the left of the policy name, and then select Edit. | Fix: Set controls[2].ui.path and the corresponding rendered path to 'Voice > Voice applications policies > policy > Edit > Historical auto attendant metrics'. The cited page requires Edit after selecting the policy. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
- [contradicted, blocker] Governance guidance: After rollout, first bullet / command: Grant-CsTeamsVoiceApplicationsPolicy can tighten the settings of voice applications policies. | Found: Set-CsTeamsVoiceApplicationsPolicy: Update Teams voice applications policy settings. Grant-CsTeamsVoiceApplicationsPolicy: Assign a Teams voice applications policy to one or more users. | Fix: Replace 'Reassign or tighten voice applications policies with Grant-CsTeamsVoiceApplicationsPolicy when supervisors change roles' with 'Reassign voice applications policies with Grant-CsTeamsVoiceApplicationsPolicy when supervisors change roles'. Grant changes the assignment, not the policy settings. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The governance checklist's policy-reassignment control is represented in the controls table. | Found: Checklist: 'Reassign or tighten voice applications policies with Grant-CsTeamsVoiceApplicationsPolicy'. The table contains three reporting-permission settings and the reporting-window gap, but no policy-assignment control. | Fix: The After rollout policy-reassignment step has no corresponding controls-table row. Remove that checklist bullet; the separately documented assignment command in Governance controls can remain.
-->
