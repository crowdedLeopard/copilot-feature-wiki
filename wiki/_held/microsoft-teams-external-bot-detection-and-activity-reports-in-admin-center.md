---
title: "Microsoft Teams: external bot activity reports in the Teams admin center and bot details in meeting audit records"
slug: "microsoft-teams-external-bot-detection-and-activity-reports-in-admin-center"
roadmapId: 582050
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams adds a report of external bots detected in your organisation's meetings and a bot flag in meeting audit records, rolling out from late January 2027. No admin action is required; it does not change how bots are admitted."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. Nothing specific to the bot report or audit property is published, and the notice names no extra licence."
audiences: ["m365-admin","security","compliance"]
tags: ["teams","external-meeting-bots","meeting-policy","monitoring","admin-center","auditing","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 582050"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582050"
    kind: "roadmap"
  - title: "MC1583198: External bot detection and activity reports in Admin Center"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1583198"
    kind: "message-center"
  - title: "Manage external bots and their access to meetings hosted in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-external-bots"
    kind: "learn"
  - title: "Microsoft Teams analytics and reporting"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "How detected external bots are handled in meetings: not detected, require approval, or block (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Search of Teams meeting participant audit records, which are to carry the bot property (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-identify-bots-joining-your-teams-meetings","microsoft-teams-block-all-identified-external-bots-automatically-from-joining-your-meeting","microsoft-teams-configure-a-list-of-allowed-external-meeting-notetaker-bots-for-your-teams","auditing","meeting-policy"]
controls:
  - governs: "How detected external bots are handled in meetings: not detected, require approval, or block"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting join & lobby > Manage external bots and their access to meetings"
      docs: "https://learn.microsoft.com/microsoftteams/manage-external-bots"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ExternalBotAccessMode RequireApprovalWhenDetected"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Existing control; the notice says it still decides how detected bots are handled. Applies to meetings hosted by users assigned the policy. Other values on the Learn page: AllowBots, BlockDetectedBots."
  - governs: "External bot activity report in the Teams admin center"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned. MC1583198 places it under Analytics & reports; no Learn page, access setting or API is documented at the time of writing (December 2026)."
  - governs: "Search of Teams meeting participant audit records, which are to carry the bot property"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search > Activities - operations names"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations MeetingParticipantDetail"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Needs Audit Logs or View-Only Audit Logs. Monitoring only; the bot property is planned per MC1583198. Cmdlet runs in Exchange Online PowerShell."
confidence: "medium"
created: "2026-11-25"
updated: "2026-12-08"
roadmapModified: "2026-11-26T00:16:54"
changes:
  - date: "2026-11-25"
    note: "New briefing: planned Teams admin center reporting on external bots, with the existing bot meeting policy as today's control and the report's gaps listed."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 72 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after the independent check: removed the claim that the bot policy is unchanged, narrowed the Security detections wording, replaced the report-role gap with the documented Teams Administrator access, and removed the audit-log checklist bullet."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Dates follow the updated roadmap record (preview January CY2027, target February CY2027); the bot policy note now records the AllowBots/AllowAllBots disagreement, and the deployment overview's differing report-role wording is noted."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-08"
    note: "Added Microsoft's notice MC1583198: rollout dates, what the report will show, the new bot property in meeting audit records, and an audit search row; default now on and action prepare."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-08"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "83a6a7ee14262ac5417a97b4a4930e50"
---

## What's changing

Microsoft is adding two ways to see what external meeting bots (third-party transcription and note-taking services) do in meetings your organisation hosts: a new external bot activity report in the Teams admin center under **Analytics & reports**, and a new property in the **MeetingParticipantDetail** audit record in the Microsoft Purview portal that says whether a participant was identified as a bot in that meeting.

Microsoft's notice MC1583198 says the report will show the number of meetings where at least one external bot was detected trying to join; how many detected bots were placed in the lobby, admitted, rejected from the lobby or automatically blocked; trends over time; filters such as meeting type, organiser and bot identity where available; and export. The audit records are to distinguish registered external bots from other detected bots, and give the registered bot name where applicable. The notice says no immediate action is required and that the capabilities become available as part of the rollout. It also says some external bots may remain undetected, and that the reporting and audit capabilities don't change how external bots are admitted or blocked: existing meeting policies still decide that. Microsoft Learn has no page for the report or the new audit property at the time of writing (December 2026), so their behaviour here is the notice's description.

The roadmap record gives status In development, a preview target of January CY2027 and a target of February CY2027, platform Web, and clouds Worldwide (Standard Multi-Tenant) and GCC. MC1583198 gives Targeted Release (Worldwide) from late January 2027 to early February 2027, and General Availability for Worldwide and GCC from mid February 2027 to late February 2027. It sets no act-by date.

## Why it matters

Bot detection and the meeting policy that acts on it already exist, and the [bot management page](https://learn.microsoft.com/microsoftteams/manage-external-bots) advises administrators to monitor audit logs for unusual participant activity. The report gives Teams administrators counts of what the policy actually did (lobby, admitted, rejected, blocked), which is the evidence needed to decide whether to move a group of organisers from requiring approval to blocking detected bots. The audit property gives investigators a per-meeting record of which participant was a bot.

The change arrives without anyone switching it on, per the notice. Nothing about bot admission changes, so the work is preparation: decide who reads the report, make sure your security and compliance teams can search the audit log, and write the new bot information into investigation procedures, as the notice recommends.

## Risk assessment

**Data exposure**
- The report shows what Teams detected, not every bot present: the bot management page says some bots may not be detected and may continue to join under existing meeting access settings. Do not read a low count as proof that no transcription services attended.
- The notice lists organiser and bot identity as filters, so the report may name organisers. Learn says Teams admin center reports are open to the Teams or Skype for Business administrator role, and to Global reader with tenant-level aggregate data and no per-user or team data. Microsoft has not said whether the bot report follows that rule.

**Security & identity**
- Users on the **Do not detect bots** option are not covered: Learn says bots there aren't detected or marked in the lobby or in the meeting, so expect nothing to report for their meetings.
- Detection may wrongly identify a human as a bot, per Learn, so a report or audit record that flags a bot is a signal to check, not proof.

**Autonomy & actions**
- No change: the notice says the reporting and audit capabilities don't change how external bots are admitted or blocked. Enforcement stays with the meeting policy row below.

**Change & support**
- Audit searches are limited by retention: Learn says audit records are kept for 180 days for users with non-E5 Office 365 or Microsoft 365 licences, so investigations of older meetings will find nothing.
- Expect questions from organisers once administrators start acting on report data, for example moving a group to **Block all detected bots**.

## Cost and licensing

No licence, price or meter for the report or the audit property is published. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU; the feature is a report and an audit field inside Teams, so the wiki lists it as included in the Teams licence, with no feature-specific licensing published.

Audit retention depends on licence: per [Search the audit log](https://learn.microsoft.com/purview/audit-search), users with Office 365 E5 or Microsoft 365 E5 (or the named Purview add-ons) get one year of retention for Microsoft Entra ID, Exchange and SharePoint activity by default, with audit log retention policies for other services up to one year, and users with other licences get 180 days. Indirect cost is admin time to read the report, run audit searches and update procedures.

## Scope

The notice says it affects organisations using Teams meetings, Teams administrators responsible for meeting governance, and security and compliance administrators. It covers meetings hosted by your organisation; the roadmap description also mentions events, which the notice does not.

The roadmap record lists Worldwide (Standard Multi-Tenant) and GCC, platform Web; other clouds are not listed on the record. Viewing existing Teams admin center reports needs the Teams or Skype for Business administrator role or Global reader (aggregate data only), and Learn says the Teams Administrator can access all reports in the Teams admin center. Searching the audit log needs the **Audit Logs** or **View-Only Audit Logs** role in the Microsoft Purview portal.

## Governance guidance

### Before rollout
- Read the bot setting on each meeting policy in the Teams admin center or with `Get-CsTeamsMeetingPolicy -Identity "<policy name>" | Select-Object Identity, ExternalBotAccessMode`, so you know which groups will produce detections and which are on **Do not detect bots**.
- Decide who reads the bot report: Teams administrators see all Teams admin center reports, while Global readers see aggregate data only on existing reports.
- Check that the security and compliance staff who will investigate bot activity hold **Audit Logs** or **View-Only Audit Logs** in the Microsoft Purview portal.
- Tell security and compliance teams about the report and the audit property, as Microsoft's notice recommends.

### At rollout
- Open the Teams admin center under **Analytics & reports** from late January 2027 (Targeted Release) and confirm the report appears, with which filters and export.
- Run a Purview audit search for the **MeetingParticipantDetail** operation on a meeting where a bot was detected and confirm the new bot property is present.

### After rollout
- Compare admitted-bot counts per organiser against your policy intent, and move groups to **Block all detected bots** where admissions are unwanted, trialling with a selected group first as Learn suggests.
- Add the bot property to investigation procedures for meeting data leaks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>How detected external bots are handled in meetings: not detected, require approval, or block</strong><br><small>User</small><br><small class="controls__note">Existing control; the notice says it still decides how detected bots are handled. Applies to meetings hosted by users assigned the policy. Other values on the Learn page: AllowBots, BlockDetectedBots.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Manage external bots and their access to meetings <a href="https://learn.microsoft.com/microsoftteams/manage-external-bots" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExternalBotAccessMode RequireApprovalWhenDetected</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>External bot activity report in the Teams admin center</strong><br><small>Tenant</small><br><small class="controls__note">Planned. MC1583198 places it under Analytics &amp; reports; no Learn page, access setting or API is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Search of Teams meeting participant audit records, which are to carry the bot property</strong><br><small>Tenant</small><br><small class="controls__note">Needs Audit Logs or View-Only Audit Logs. Monitoring only; the bot property is planned per MC1583198. Cmdlet runs in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search › Activities - operations names <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations MeetingParticipantDetail</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Of the rows above, the meeting policy is the one that changes bot behaviour; the report and the audit search show what it did. It applies to meetings hosted by users assigned the policy, so a report filtered by organiser maps directly onto policy assignment. The bot management page's PowerShell examples print Set-CsTeamsEventsPolicy, while its prose and the cmdlet reference name Set-CsTeamsMeetingPolicy for **ExternalBotAccessMode**; the row follows the reference.

Microsoft Learn documents no admin page, permission rule or API for the external bot report at the time of writing (December 2026). Audit search needs the Audit Logs or View-Only Audit Logs role; the cmdlet runs in Exchange Online PowerShell.

## Open questions

- Will the report follow the existing Teams report rule that Global readers see aggregate data only, or will organiser and bot detail need a specific role? Watch the Teams reporting reference.
- Will the report and audit property cover Teams events as well as meetings, as the roadmap description suggests? Watch the bot management page and Message center.
- What is the name of the new MeetingParticipantDetail property and its values for registered versus other detected bots? Watch the Purview audit log activities page.
- Will the report expose per-meeting detail, and how far back will it go? Watch the report's Learn page when it is published.

<!-- rationale
risk: Low. Microsoft's notice says the reports and audit data don't change how external bots are admitted or blocked; the exposure that remains is the existing bot meeting policy, whose default requires approval for detected bots.
cost: Low. The only cost the sources show is admin time to read the report and audit records; Microsoft has published no licence, meter or price specific to this feature.
impact: Low. Teams, security and compliance administrators notice it; Microsoft's notice describes nothing new for meeting organisers or participants.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Governance controls; controls[1].note; Open questions: report roles / absence: Microsoft has not published a permission rule covering the external bot report or confirmed the general report access rule applies. | Found: Teams Administrator ... Everything in the Microsoft Teams admin center and associated PowerShell controls, including: ... Access all reports in the Microsoft Teams admin center | Fix: Remove 'Microsoft has not said whether the bot report follows that rule' from Risk assessment. Replace 'no admin page, permission rule or API' with 'no report-specific admin page or API' in Governance controls. In controls[1].note, replace 'no Learn page, access setting or API is documented' with 'no report-specific Learn page, access setting or API is documented'. Replace the report-role Open question with 'Will Microsoft publish any bot-report-specific permission restrictions beyond the general Teams admin center report access rules?' Keep the documented general report roles already stated; the roles page explicitly covers all Teams admin center reports: https://learn.microsoft.com/microsoftteams/using-admin-roles. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: second paragraph / record: The audit records are to distinguish registered external bots from other detected bots. | Found: Distinguish registered external bots from other detected bots, where this information is available. | Fix: Add the notice's qualification: 'The audit records are to distinguish registered external bots from other detected bots where this information is available.'
- [supported, minor] controls[0].note; Governance controls table / command: The bot management Learn page gives AllowBots as the PowerShell value for Do not detect bots. | Found: Do not detect bots | AllowBots | Bots aren't detected or marked in the lobby or in the meeting. | Fix: Replace 'Other values on the Learn page: AllowBots, BlockDetectedBots.' in the row note and rendered table with 'The bot management page lists AllowBots and BlockDetectedBots; the Set-CsTeamsMeetingPolicy reference instead names AllowAllBots for disabling detection.' The differing reference is https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps, which says 'AllowAllBots: Don't detect bots'. | Source: https://learn.microsoft.com/microsoftteams/manage-external-bots
-->
