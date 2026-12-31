---
title: "Microsoft Teams: user reported security submissions report in the Teams admin center"
slug: "microsoft-teams-user-reported-security-signals-in-teams-admin-center"
roadmapId: 536571
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A Protection report in the Teams admin center lists the Teams messages, calls and external users that people reported as a security concern, with a CSV export. Admins only; check who can export it and that reporting is on."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: []
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Teams is licensed through qualifying Microsoft 365 offerings or a standalone SKU (Teams service description). Defender pages tie user reporting to Defender for Office 365; a licence for the report itself is not yet published."
audiences: ["m365-admin","security"]
tags: ["teams","user-reported-messages","defender-for-office-365","admin-center","threat-detection"]
sources:
  - title: "Microsoft 365 Roadmap 536571"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536571"
    kind: "roadmap"
  - title: "User reported security submissions report in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal"
    kind: "learn"
  - title: "End user reporting for Security"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    kind: "learn"
  - title: "User reported settings in Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    kind: "learn"
  - title: "Use the Submissions page to submit suspected spam, phish, URLs, legitimate email getting blocked, and email attachments to Microsoft"
    url: "https://learn.microsoft.com/defender-office-365/submissions-admin"
    kind: "learn"
  - title: "Microsoft Teams analytics and reporting"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference"
    kind: "learn"
  - title: "End user reporting for Teams Calling (Preview)"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Whether users can report messages and external users as a security concern (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Whether users can report messages flagged as a security risk as not a security concern (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
videos: []
related: ["microsoft-teams-security-detection-report-in-teams-admin-center","microsoft-teams-report-a-security-concern-in-meetings","microsoft-teams-report-a-message-or-an-external-user-for-security-concern-in-gov-clouds","microsoft-teams-external-bot-detection-and-activity-reports-in-admin-center"]
controls:
  - governs: "Running and exporting the User reported security submissions report"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Analytics & reports > Protection reports > View reports > Report > User reported security submissions > Report category > category > Date range > range > Run report"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal"
    api: null
    note: "Teams or Skype for Business administrator, or Global reader (tenant-level aggregate only), per the Teams reporting reference."
  - governs: "Whether users can report messages and external users as a security concern"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Report a security concern"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowSecurityEndUserReporting $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "On by default per the Teams page. Required for the Chats and channels and User categories. In the new experience the policy is under Settings & policies."
  - governs: "Whether users can report messages flagged as a security risk as not a security concern"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging settings > Messaging safety > Report incorrect security detections"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -ReportIncorrectSecurityDetections Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Default value Enabled per the cmdlet reference, which says it is not available in GCC, GCCH and DOD. The report page does not list this setting as a prerequisite."
  - governs: "Whether user-reported Teams items are monitored in the Microsoft Defender portal"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Microsoft Teams > Monitor reported items in Microsoft Teams"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api: null
    note: "Organization Management or Security Administrator. Needed for reports to show on the Defender Submissions page; the page does not mention the Teams admin center report."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-30"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-11-29"
    note: "First briefing for the User reported security submissions report in the Teams admin center."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 85 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected after the independent check: removed the unsupported PowerShell call for the Defender monitoring switch, added the Android version, and removed unsupported statements about notification and automatic actions."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 94 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 94
  confirmed: 92
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "ca0d3752c671ffec2de9c029d4b1a78e"
---

## What's changing

The Teams admin center has a **User reported security submissions** report under **Analytics & reports** > **Protection reports**. Microsoft Learn describes it as a place to review security-related reports submitted by users in your organisation, and to export them to a CSV file for further analysis.

The report has three categories: **Calling** (calls users reported for a security concern), **Chats and channels** (chat and channel messages users reported for a security concern) and **User** (external users reported for a security concern). You pick a category and a predefined date range, such as **Last 24 hours**, **Last 7 days** or **Last 30 days**, and run the report. The on-screen table shows when the report was submitted, who reported it and who sent the item. The CSV adds fields that are available only in the export: submission, message and conversation IDs, the participant list, the sender's Microsoft Resource Identifier (MRI), tenant ID and domain, whether the sender is external, and the reporter's comments.

The roadmap item describes the report as covering messages reported as a security concern or as not a security concern. The Learn page for the report lists only reports made for a security concern and does not mention "Not a security concern" reports.

The roadmap item has the status Launched, a target date of April CY2026, release phases General Availability and Targeted Release, and cloud Worldwide (Standard Multi-Tenant). Microsoft has not stated whether the report needs to be enabled. The report page says entries appear only after users submit reports.

## Why it matters

This report puts what users reported in front of Teams administrators in the Teams admin center, and the export carries what is needed to act: the sender's MRI, which the report page says can be used to block the sender on the **External Access** page of the Teams admin center. The report is only as complete as user reporting. Chat, channel and external-user entries depend on **Report a security concern** in each user's messaging policy, so a policy with that setting off leaves those users out of the report.

The new exposure sits in the export. A CSV with up to 20 participants per conversation, email addresses and free-text reporter comments is personal data, so decide who runs it and where the file is kept. Microsoft has not stated what happens when the report arrives, so check whether it already appears in your tenant.

## Risk assessment

**Data exposure**
- The CSV includes, for chats and channels, a participant list with display name, email address and MRI (maximum 20 entries: up to 10 from the reporter's tenant and up to 10 from other tenants), plus reporter comments. Store exports as personal data and limit who can run the report (see the roles in Scope).
- Separately from this report, a Teams item that a user reports to Microsoft is copied for analysis. The Defender page says up to fifteen messages before and after the reported message might also be shared, and that submitted content is stored in data centres in the USA. Submission destinations are configured separately in the **Reported item destinations** section of [Teams user reported settings](https://learn.microsoft.com/defender-office-365/submissions-teams).

**Security & identity**
- The report provides a view of user submissions. For each sender it gives the MRI, which the report page says admins can use to block the sender on the External Access page.
- Message senders aren't notified that their messages were reported, according to the Defender page.

**Autonomy & actions**
- Blocking a sender or caller is a separate admin step.

**Change & support**
- Users whose messaging policy has **Report a security concern** turned off cannot report messages or users, so they do not appear in the Chats and channels or User categories. Check custom policies before relying on the report.
- The Learn page for calling reports is marked Preview, so the Calling category depends on a preview capability.

## Cost and licensing

Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, according to the Teams service description. The report page lists only reporting settings as prerequisites and names no licence. A licence or meter specific to this report is not yet published.

The Defender pages tie user reporting in Teams to Microsoft Defender for Office 365, and they give two different versions. The User reported settings page says organisations with Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR, can decide whether users can report messages. The Teams page on end user reporting for security says Plan 2 or Microsoft Defender XDR. Neither page says whether the Teams admin center report itself needs Defender for Office 365.

The cost the sources show is admin time: running the report, handling exports and following up on reported senders. Microsoft documents no meter or price for the report at the time of writing (November 2026).

## Scope

- **Who sees it:** to open Teams admin center reports, the Teams reporting reference says you need the Teams or Skype for Business administrator role, or Global reader (tenant-level aggregate only, with no per-user or team data).
- **Who feeds it:** users whose messaging policy has **Report a security concern** on (chats, channels and external users), and users whose calling policy has **Report a call** on (calls).
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Teams reporting reference lists the report as available in Public and not in GCC, GCC High or DoD, and the Defender page says user reporting of calls, meetings and messages in Teams is not supported in US Government organisations.
- **Clients for reporting:** the Defender page lists the Teams desktop client and web app, and the iOS/iPadOS (version 7.15 or later) and Android app (version 1416/1.0.0.2025153104 or later) for messages only.
- **Rollout:** the record lists General Availability and Targeted Release, with status Launched.

## Governance guidance

### Before rollout
- Decide which administrators may run and export the report, and keep Global reader for staff who need only aggregate data.
- Set a storage location and retention period for exported CSVs, because they hold participant email addresses and reporter comments.
- Check **Report a security concern** in the global and custom messaging policies, so users who should be able to report can do so.

### At rollout
- Open **Analytics & reports** > **Protection reports** in the Teams admin center, run **User reported security submissions** for **Chats and channels** over **Last 30 days**, and compare it with the **User reported** tab on the Defender portal's **Submissions** page ([Actions & submissions > Submissions > User reported](https://learn.microsoft.com/defender-office-365/submissions-admin#admin-options-for-user-reported-messages)).
- Check **Report incorrect security detections** under **Messaging settings** > **Messaging safety** if you want users to flag wrongly blocked messages.
- Confirm in the Defender portal that **Monitor reported items in Microsoft Teams** is on if you are an existing tenant, since the Defender page says existing tenants need to enable it.

### After rollout
- Review the export on a set schedule.
- Watch the report page for a "Not a security concern" category, which the roadmap item mentions and the page does not yet describe.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Running and exporting the User reported security submissions report</strong><br><small>Tenant</small><br><small class="controls__note">Teams or Skype for Business administrator, or Global reader (tenant-level aggregate only), per the Teams reporting reference.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Analytics &amp; reports › Protection reports › View reports › Report › User reported security submissions › Report category › category › Date range › range › Run report <a href="https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can report messages and external users as a security concern</strong><br><small>User</small><br><small class="controls__note">On by default per the Teams page. Required for the Chats and channels and User categories. In the new experience the policy is under Settings &amp; policies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Report a security concern <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowSecurityEndUserReporting $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can report messages flagged as a security risk as not a security concern</strong><br><small>Tenant</small><br><small class="controls__note">Default value Enabled per the cmdlet reference, which says it is not available in GCC, GCCH and DOD. The report page does not list this setting as a prerequisite.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging settings › Messaging safety › Report incorrect security detections <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -ReportIncorrectSecurityDetections Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether user-reported Teams items are monitored in the Microsoft Defender portal</strong><br><small>Tenant</small><br><small class="controls__note">Organization Management or Security Administrator. Needed for reports to show on the Defender Submissions page; the page does not mention the Teams admin center report.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Microsoft Teams › Monitor reported items in Microsoft Teams <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

What the report shows depends on whether users can report. **Report a security concern** is per policy, so it can differ between users. **Report incorrect security detections** is a tenant-wide setting. Calls reach the Calling category only when **Report a call** is on in the user's calling policy, a setting documented on the [calling reporting page](https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling), which is marked Preview.

The Teams admin center settings come first: the Teams pages say that when the Teams setting is off, users can't report, and the Defender setting does not matter. Configuring reporting in the Teams admin center needs the Global Administrator or Teams Administrator role. The Defender setting needs the Organization Management or Security Administrator role group. Microsoft Learn documents no API or PowerShell cmdlet for running or exporting this report at the time of writing (November 2026).

## Open questions

- Does the **Chats and channels** category include messages reported as "Not a security concern", as the roadmap item says? Watch the report's Learn page.
- How far back can the report go? The page gives **Last 30 days** only as an example of a predefined range.
- Does the report need a Defender for Office 365 licence, and which plan, given that the two Defender-linked pages name different plans?
- Will the report become available in GCC, GCC High or DoD? The reporting reference marks it as not available there today.
- Is running or exporting the report recorded in the audit log?

<!-- rationale
risk: Low. The report is an admin view of reports users have already submitted; the exposure is the CSV export, which adds participant lists, reporter comments and identifiers.
cost: Low. Teams comes with qualifying Microsoft 365 offerings or a standalone SKU; no licence or meter specific to this report is published, so the known cost is admin time.
impact: Low. Only administrators with a Teams admin center reporting role open the report; it lists what users have already reported.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: At rollout, second bullet / behaviour: The checklist describes this reporting capability as letting users flag wrongly blocked messages. | Found: Searched: 'Teams "Report incorrect security detections" "blocked"' and 'Teams malicious URL link protection "blocked" "message" "Not a security concern"'; read End user reporting for Security and Malicious URL protection in Microsoft Teams. No blocked-message reporting passage was found. | Fix: Replace 'if you want users to flag wrongly blocked messages' with 'if you want users to report messages incorrectly flagged by Link Protection as containing malicious URLs', as documented at https://learn.microsoft.com/microsoftteams/end-user-reporting-security.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist asks administrators to compare the Defender Submissions view, but the controls table has no corresponding row. | Found: compare it with the **User reported** tab on the Defender portal's **Submissions** page; the four controls rows cover the TAC report, two Teams reporting settings and the Defender monitoring switch, not the Submissions view. | Fix: Remove the clause beginning 'and compare it with' from the first At rollout bullet, including its Defender link. Retain the instruction to run User reported security submissions for Chats and channels over Last 30 days.
-->
