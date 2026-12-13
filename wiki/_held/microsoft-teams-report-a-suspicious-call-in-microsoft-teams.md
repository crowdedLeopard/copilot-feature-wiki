---
title: "Microsoft Teams: users can report suspicious calls to security teams and Microsoft"
slug: "microsoft-teams-report-a-suspicious-call-in-microsoft-teams"
roadmapId: 536573
topic: "governance"
products: ["Microsoft Teams","Microsoft Defender for Office 365"]
summary: "Teams users on desktop and web can report a call from call history as a security concern. The Teams setting is on by default; existing tenants must turn on monitoring in the Defender portal, and reported call metadata can go to Microsoft."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft Learn ties the feature to Microsoft Defender for Office 365 or Microsoft Defender XDR, but its pages disagree on the plan: the Teams calling page says Plan 2, the Defender page says Plan 1 or Plan 2. No price specific to this feature is published."
audiences: ["security","m365-admin","compliance","end-user"]
tags: ["teams","defender-for-office-365","user-reported-messages","threat-detection","data-residency","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 536573"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536573"
    kind: "roadmap"
  - title: "End user reporting for Teams Calling (Preview)"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    kind: "learn"
  - title: "User reported settings in Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    kind: "learn"
  - title: "User reported security submissions report in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "docs"
  - title: "Set-ReportSubmissionPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    kind: "docs"
videos: []
related: ["microsoft-teams-user-reported-security-signals-in-teams-admin-center","microsoft-teams-report-a-security-concern-in-meetings","microsoft-teams-report-external-users-for-security-concerns-in-teams","microsoft-defender-for-office-365-admins-can-hunt-on-calls-in-microsoft-teams","data-residency"]
controls:
  - governs: "Whether users in a calling policy can report calls from Teams"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Report call"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ReportCall Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "On by default (-ReportCall default Enabled). The cmdlet reference says the feature has not been fully released, so the parameter has no effect yet. Global Administrator or Teams Administrator."
  - governs: "Whether user reported Teams calls are monitored and shown on the Defender Submissions page"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Microsoft Teams > Monitor reported items in Microsoft Teams"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api: null
    note: "On by default for new tenants; existing tenants need to enable it. Organization Management or Security Administrator role group."
  - governs: "Whether user reported Teams calls are sent to Microsoft, the reporting mailbox, or both"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Reported item destinations > Send the reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "Exchange Online PowerShell. Covers reported Teams messages and calls together. $false stops sending to Microsoft; -ReportChatMessageAddresses sets the reporting mailbox."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-05-05T23:00:02"
changes:
  - date: "2026-12-01"
    note: "New briefing: Teams call reporting, its two on-by-default settings, where reports go and the licence discrepancy between Learn pages."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-13"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 64
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "213886847466e4ee984fa6fbb1bab20d"
---

## What's changing

Teams users can flag a call they think is a scam or malicious, and the report reaches the organisation's security team, Microsoft, or both. Microsoft Learn describes the flow: in call history or after a call, the user selects **... > Report call**, the reason **Security concern** is preselected, and they select **Report**. Users can also mark a call that Teams flagged as "Scam Suspected" as **Report as not a security concern**. The Defender documentation says completed or missed one-to-one and group calls are supported, and that the caller is not notified.

Two settings decide whether it works. The **Report call** setting in a Teams calling policy is on by default and decides whether users see the option. The **Monitor reported items in Microsoft Teams** setting in the Microsoft Defender portal is on by default for new tenants, but existing tenants need to enable it for reported calls to show up correctly on the **Submissions** page.

The roadmap item lists the feature as Launched, targeted for March CY2026, for General Availability and Targeted Release, in Worldwide (Standard Multi-Tenant), on Desktop, Mac and Web. The Teams Learn page for call reporting is still titled "(Preview)", and the Set-CsTeamsCallingPolicy reference says of the `-ReportCall` parameter that "This feature has not been fully released yet, so the setting will have no effect." The roadmap and Learn disagree on release status at the time of writing (December 2026).

## Why it matters

This is a new route for call data to leave the tenant. When a user reports a call to Microsoft, Microsoft says call metadata and related information are copied into its algorithm reviews, stored in data centres in the USA, and may be reviewed by Microsoft personnel, which the page notes is typically not permitted for Teams items. Organisations with data residency or works council commitments should decide where reports go before users start pressing the button, because the Teams side is already on.

It is also a new source of signal for the security team. Each report generates a default alert and appears on the Defender **User reported** tab and in a Teams admin center report, with the caller's identifier that admins can use to block the caller. In an existing tenant that has not turned on monitoring in the Defender portal, users can report calls but those reports may not show up correctly for admins, so a user's report could go unseen.

## Risk assessment

**Data exposure**
- Reports sent to Microsoft include call metadata and related information; Microsoft stores submissions in US data centres and its personnel might review them. Setting **Send the reported items to** to **My reporting mailbox only** (or `-ReportChatMessageEnabled $false`) stops reports going to Microsoft.
- By default, reports go to Microsoft and a reporting mailbox, which is the global admin's Exchange Online mailbox unless changed. Reports may sit in a mailbox nobody watches.

**Security & identity**
- Reporters are not anonymous to admins: the exported report includes the reporter's name, phone number and user ID, plus optional comments. Tell users this.
- The caller isn't notified of a report, so reporting does not alert an attacker.

**Autonomy & actions**
- Microsoft documents a submission and default alerts for each report. The exported report gives the caller ID that admins can use when blocking the caller on the External Access page of the Teams admin center.

**Change & support**
- Existing tenants must enable **Monitor reported items in Microsoft Teams**, or reported calls may not show up correctly. A user who reports and sees nothing happen will raise it with the helpdesk.
- Reports for calls generate the default alert policies **Teams call reported by user as a security risk** and **Teams call reported by user as a not security risk**, which adds triage work.

## Cost and licensing

**Licence.** The Teams page *End user reporting for Teams Calling (Preview)* says the feature is for organisations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR. The Defender page *User reported settings in Microsoft Teams* says Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR. The two pages disagree on whether Plan 1 is enough.

**Meter.** Neither page publishes a meter or separate price for call reporting at the time of writing (December 2026).

**Indirect costs.** Security analyst time to triage reports and default alerts; admin time to set the reporting mailbox and destination; user communication.

**Not yet published.** Which Defender for Office 365 plan is the definitive requirement for call reporting.

## Scope

- **Users:** Teams users whose calling policy has **Report call** turned on. Reporting needs an online Teams mailbox, and the reporting mailbox must be an Exchange Online mailbox; on-premises mailboxes aren't supported.
- **Calls:** completed or missed one-to-one and group calls, reported from call history.
- **Clients:** the Defender page lists the Teams desktop client and Teams Web App; the iOS/iPadOS and Android apps support reporting of messages only. The roadmap lists Desktop, Mac and Web.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The Defender page says user reporting of calls, meetings and messages is not supported in Microsoft 365 GCC, GCC High and DoD.
- **Roles:** Global Administrator or Teams Administrator in the Teams admin center; Organization Management or Security Administrator role groups for the Defender portal setting.

## Governance guidance

### Before rollout
- Decide with privacy and works council contacts whether reported calls go to Microsoft, to your reporting mailbox, or both, given that Microsoft stores submissions in the USA and its staff may review them.
- Set **Send the reported items to** on the Teams user reported settings page in the Defender portal, and replace the default global admin mailbox with a monitored Exchange Online mailbox.
- Check **Monitor reported items in Microsoft Teams** in the Defender portal; existing tenants need to turn it on.
- Decide which calling policies keep **Report call** on; it is on by default.

### At rollout
- Tell users where **Report call** is in call history, that the caller isn't notified, and that the security team sees who reported.
- Route the **Teams call reported by user as a security risk** alert to the analysts who triage Teams threats.

### After rollout
- Review reported calls on the Defender **User reported** tab of the **Submissions** page, and in Teams admin center > **Analytics & reports** > **Protection reports** > **User reported security submissions** > **Calling**.
- Block repeat malicious callers on the External Access page of the Teams admin center using the caller ID in the exported report.
- Recheck the `-ReportCall` parameter reference, which at the time of writing says the setting has no effect yet.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users in a calling policy can report calls from Teams</strong><br><small>User</small><br><small class="controls__note">On by default (-ReportCall default Enabled). The cmdlet reference says the feature has not been fully released, so the parameter has no effect yet. Global Administrator or Teams Administrator.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Report call <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ReportCall Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether user reported Teams calls are monitored and shown on the Defender Submissions page</strong><br><small>Tenant</small><br><small class="controls__note">On by default for new tenants; existing tenants need to enable it. Organization Management or Security Administrator role group.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Microsoft Teams › Monitor reported items in Microsoft Teams <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether user reported Teams calls are sent to Microsoft, the reporting mailbox, or both</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online PowerShell. Covers reported Teams messages and calls together. $false stops sending to Microsoft; -ReportChatMessageAddresses sets the reporting mailbox.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Reported item destinations › Send the reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both the Teams and Defender sides have to be on: when **Report call** is off, users can't report calls and the Defender setting is irrelevant. The Defender page also describes the Teams switch as a **Report a call** toggle in the **General** section of the **Calling settings** page (https://admin.teams.microsoft.com/one-policy/settings/calling); the Teams calling page gives it as **Report call** in a calling policy. The `Set-CsTeamsCallingPolicy -ReportCall` reference says the setting will have no effect until the feature is fully released. The destination settings in the Defender portal and `Set-ReportSubmissionPolicy` cover reported Teams messages and calls together, so a choice made for calls also applies to messages. Changing the Defender setting needs the Organization Management or Security Administrator role group.

## Open questions

- Is Microsoft Defender for Office 365 Plan 1 enough for call reporting, or is Plan 2 required? Watch the Teams calling reporting page and the Defender page, which disagree.
- When will the `-ReportCall` parameter take effect, given the reference says it has no effect yet? Watch the Set-CsTeamsCallingPolicy reference.
- When will Microsoft remove the Preview label from the Teams calling reporting page, while the roadmap says Launched?
- Will Microsoft document a PowerShell parameter for **Monitor reported items in Microsoft Teams**? Watch the Set-ReportSubmissionPolicy reference.
- Will call reporting reach the Teams mobile apps, which the Defender page lists for messages only?

<!-- rationale
risk: Medium. Reporting is on by default in Teams, and each report can send call metadata to Microsoft, where staff may review it and it is stored in US data centres; the destination setting controls this.
cost: Low. Microsoft Learn ties call reporting to Microsoft Defender for Office 365 or Microsoft Defender XDR and publishes no separate charge; the known cost is admin time to set destinations and triage reports.
impact: Medium. Teams users see a Report call option in call history, but the work lands on security operations, who receive reports and default alerts to triage.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls / command: Set-CsTeamsCallingPolicy -Identity <policy name> -ReportCall Disabled is the automation equivalent of disabling users' ability to report calls. | Found: Controls if the Report call toggle should show up in calling settings for a tenant. - **Disabled**: Report call is hidden in calling settings. This feature has not been fully released yet, so the setting will have no effect. | Fix: Set controls[0].api to null and render that side as Not yet documented. Retain the reference warning in prose, but describe it exactly: 'The -ReportCall reference describes showing or hiding the Report call toggle in calling settings, and says the setting currently has no effect.' Do not present it as a working command to disable users' reporting. Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; Governance guidance: Before rollout / default: The reporting mailbox defaults to the global admin's Exchange Online mailbox unless changed. | Found: The default user reporting mailbox is the Exchange Online mailbox of the global admin. The value for older Microsoft 365 organizations is unchanged. | Fix: After the default-mailbox sentence, add: 'For older Microsoft 365 organisations, Microsoft says the existing mailbox value is unchanged.' Replace 'replace the default global admin mailbox' in Before rollout with 'check the existing reporting mailbox and replace it if it is not monitored'. | Source: https://learn.microsoft.com/defender-office-365/submissions-teams
- [supported, minor] Risk assessment: Data exposure / behaviour: Choosing My reporting mailbox only stops reports going to Microsoft. | Found: If you select **Send the reported items to** > **My reporting mailbox only**, reported items don't go to Microsoft for analysis unless an admin manually submits the item from the **User reported** tab on the **Submissions** page | Fix: Replace the destination-setting sentence with: 'Setting Send the reported items to to My reporting mailbox only (or -ReportChatMessageEnabled $false) stops automatic sending of user reports to Microsoft; an admin can still manually submit an item from the User reported tab on the Submissions page.' | Source: https://learn.microsoft.com/defender-office-365/submissions-teams
- [supported, minor] Governance guidance: After rollout / admin-path: Analytics & reports > Protection reports > User reported security submissions > Calling reaches the reported-call report. | Found: On the **View reports** tab, under **Report**, select **User reported security submissions**. 3. Under **Report category**, choose one of the following categories: - **Calling** | Fix: Replace the path with 'Teams admin center > Analytics & reports > Protection reports > View reports > Report > User reported security submissions > Report category > Calling'; then say to select a Date range and Run report. | Source: https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal
- [contradicted, minor] Governance guidance: At rollout and After rollout; controls / consistency: The checklist directs readers to route an alert, review the Teams report and block callers, but the controls table does not represent those controls. | Found: Route the Teams call reported by user as a security risk alert; Review reported calls ... in Teams admin center; Block repeat malicious callers ... . The table contains only reporting availability, Defender monitoring and report destinations. | Fix: The alert-routing instruction, the Teams admin center report-review instruction and the caller-blocking instruction have no corresponding controls-table rows. Remove those checklist instructions rather than adding unverified control rows; their supported descriptive statements elsewhere can remain.
-->
