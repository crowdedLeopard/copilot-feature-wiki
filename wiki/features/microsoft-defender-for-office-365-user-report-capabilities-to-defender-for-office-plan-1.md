---
title: "Microsoft Defender for Office 365: user reporting of Teams messages for Plan 1 tenants"
slug: "microsoft-defender-for-office-365-user-report-capabilities-to-defender-for-office-plan-1"
roadmapId: 531760
topic: "governance"
products: ["Microsoft Defender for Office 365","Microsoft Teams"]
summary: "Tenants with Defender for Office 365 Plan 1 can now take user reports of suspicious Teams messages into the Defender portal. Existing tenants must turn on the Defender portal setting and should check where reports are sent."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft documents user reporting in Teams for organisations with Microsoft Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR. Its What's new page records the expansion to Plan 1 in February 2026."
audiences: ["security","m365-admin","end-user"]
tags: ["defender-for-office-365","user-reported-messages","teams","admin-submissions","alert-policies","data-residency"]
sources:
  - title: "Microsoft 365 Roadmap 531760"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=531760"
    kind: "roadmap"
  - title: "User reported settings in Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    kind: "learn"
  - title: "End user reporting for Security"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 support for Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 overview"
    url: "https://learn.microsoft.com/defender-office-365/mdo-about"
    kind: "learn"
  - title: "What's new in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/defender-for-office-365-whats-new"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "docs"
  - title: "Set-ReportSubmissionPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    kind: "docs"
videos: []
related: ["microsoft-teams-user-reported-security-signals-in-teams-admin-center","microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template","microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response","microsoft-teams-report-a-security-concern-in-meetings","data-residency"]
controls:
  - governs: "Whether users can report Teams messages as a security concern"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide) default settings > Messaging > Messaging > Report a security concern"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowSecurityEndUserReporting $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "On by default. Global Administrator or Teams Administrator. Use Custom policies for users & groups to scope it to specific users."
  - governs: "Whether user reported Teams items show on the Submissions page"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Microsoft Teams > Monitor reported items in Microsoft Teams"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api: null
    note: "On by default for new tenants; existing tenants need to enable it. Organization Management or Security Administrator role groups."
  - governs: "Whether user reported Teams items are sent to Microsoft for analysis"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Reported item destinations > Send the reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "Default is Microsoft and my reporting mailbox. Exchange Online PowerShell."
  - governs: "Whether user reported Teams items go to a reporting mailbox, and which one"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Reported item destinations > Send the reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageToCustomizedAddressEnabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "Set the mailbox with -ReportChatMessageAddresses; it must be one Exchange Online mailbox. The default is the global admin's mailbox. Older Microsoft 365 organisations retain their existing mailbox value."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-03-06T23:00:47"
changes:
  - date: "2026-12-01"
    note: "New briefing: Teams message reporting for Defender for Office 365 Plan 1, with the Teams and Defender portal settings and the destination cmdlets."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the default reporting mailbox: Microsoft says older Microsoft 365 organisations keep their existing mailbox value, so check the configured destination and mailbox rather than assume the global admin's."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 70 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "6eb91685e90e000d961d011a0261f2c6"
---

## What's changing

Organisations that hold Microsoft Defender for Office 365 Plan 1 can now use end-user reporting of Microsoft Teams messages. Microsoft's What's new page for February 2026 records it as "Expanding User reporting in Teams to Defender for Office 365 Plan 1": users can report external and internal Teams messages from chats, standard, shared and private channels, and meeting conversations, as malicious or as not a security risk.

Reporting is governed by two settings that work together. In the Teams admin center, the **Report a security concern** messaging policy setting decides whether users see the option at all; Microsoft's Teams documentation says it is on by default. In the Microsoft Defender portal, **Monitor reported items in Microsoft Teams** decides whether those reports appear on the **User reported** tab of the **Submissions** page. Microsoft says this second setting is on by default for new tenants and that existing tenants need to enable it.

When a user reports a message, the item goes to the destination set in the Defender portal: Microsoft, a reporting mailbox, or both. Microsoft uses **Microsoft and my reporting mailbox** as the default, and the default reporting mailbox is the global admin's Exchange Online mailbox. Older Microsoft 365 organisations retain their existing mailbox value. Senders are not notified that their message was reported.

The roadmap item is marked Launched, with a target date of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud as a General Availability release.

## Why it matters

For a Plan 1 tenant this opens a new path for organisational Teams content to leave the tenant. A report to Microsoft copies the message content, attachments and metadata, and can include up to fifteen messages before and after the reported one; Microsoft says submitted content is stored in data centres in the USA and that Microsoft personnel might read it. Organisations with data residency commitments or works council agreements on chat monitoring need to decide on the destination before users start reporting.

The Teams reporting setting is on by default. Check the configured reporting destination and mailbox: Microsoft documents Microsoft and my reporting mailbox as the default destination and the global admin's Exchange Online mailbox as the default mailbox, but says the mailbox value for older Microsoft 365 organisations is unchanged. In an existing tenant the reports will not show correctly on the Submissions page until the Defender portal setting is turned on, so the security team may not see what users are flagging.

## Risk assessment

**Data exposure**
- A report to Microsoft copies message content, headers, attachments and routing metadata, and up to fifteen surrounding messages may be shared. Choose **My reporting mailbox only** if content must not go to Microsoft automatically; admins can still submit items manually from the **User reported** tab.
- The default reporting mailbox is the global admin's Exchange Online mailbox, so reported chat content can land in a privileged personal mailbox. Older Microsoft 365 organisations retain their existing mailbox value. Set a dedicated mailbox with `-ReportChatMessageAddresses`.

**Security & identity**
- Reporting works only for users with an online Teams mailbox, and the reporting mailbox must be in Exchange Online; on-premises mailboxes are not supported in either case.
- For shared channels the report goes to the organisation that owns the channel, so reports from your users in another tenant's channel go to that tenant.

**Autonomy & actions**
- No change: reporting does not remove or block the message. Reported items stay visible to users, and the four Teams alert policies raise alerts for each report by default.

**Change & support**
- Existing tenants that leave **Monitor reported items in Microsoft Teams** off get reports that do not show correctly on the Submissions page, which leaves user reports unseen.
- Users can report the same item several times, so expect duplicates in the queue.

## Cost and licensing

**Licence.** The Defender for Office 365 page *User reported settings in Microsoft Teams* says the capability is available in organisations with Microsoft Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR. The Plan 1 vs. Plan 2 cheat sheet on the *Microsoft Defender for Office 365 overview* page lists user-reported Teams items among the Plan 1 capabilities, and Plan 2 includes everything in Plan 1.

**Indirect costs.** Analyst time to triage reports and alerts, and an Exchange Online mailbox to receive reports if the reporting mailbox is used.

## Scope

- **Licences:** Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR.
- **Clients:** the Teams desktop client and web app; the iOS/iPadOS app from version 7.15 and the Android app from version 1416/1.0.0.2025153104, for messages only. The roadmap lists Android, Desktop, iOS, Mac and Web.
- **Roles:** Global Administrator or Teams Administrator for the Teams admin center setting; Organization Management or Security Administrator role groups for the Defender portal setting.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). Microsoft says user reporting in Teams is not supported in Microsoft 365 GCC, GCC High and DoD.
- **Prerequisite:** users need an online Teams mailbox, and the reporting mailbox must be an Exchange Online mailbox.

## Governance guidance

### Before rollout
- Decide, with privacy and legal owners, whether reports go to Microsoft, a reporting mailbox or both, given that reported content is stored in the USA.
- Check the configured Exchange Online reporting mailbox and use a dedicated mailbox if reports currently go to a personal mailbox.
- Check the **Report a security concern** setting in the Teams messaging policies that apply to each group of users.

### At rollout
- Turn on **Monitor reported items in Microsoft Teams** in the Defender portal if the tenant existed before the setting became default.
- Set **Send the reported items to** on the Teams user reported settings page, or with `Set-ReportSubmissionPolicy`.
- Tell users where **Report this message** is and which kinds of message to report.

### After rollout
- Review the **User reported** tab on the Submissions page and the alerts the Teams alert policies raise.
- Submit items to Microsoft manually from the **User reported** tab if the destination is **My reporting mailbox only**.
- Check whether the reporting mailbox address is still correct after staff changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can report Teams messages as a security concern</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Global Administrator or Teams Administrator. Use Custom policies for users &amp; groups to scope it to specific users.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide) default settings › Messaging › Messaging › Report a security concern <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowSecurityEndUserReporting $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether user reported Teams items show on the Submissions page</strong><br><small>Tenant</small><br><small class="controls__note">On by default for new tenants; existing tenants need to enable it. Organization Management or Security Administrator role groups.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Microsoft Teams › Monitor reported items in Microsoft Teams <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether user reported Teams items are sent to Microsoft for analysis</strong><br><small>Tenant</small><br><small class="controls__note">Default is Microsoft and my reporting mailbox. Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Reported item destinations › Send the reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether user reported Teams items go to a reporting mailbox, and which one</strong><br><small>Tenant</small><br><small class="controls__note">Set the mailbox with -ReportChatMessageAddresses; it must be one Exchange Online mailbox. The default is the global admin's mailbox. Older Microsoft 365 organisations retain their existing mailbox value.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Reported item destinations › Send the reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageToCustomizedAddressEnabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both the Teams admin center setting and the Defender portal setting must be on for reports to show on the Submissions page; when the Teams setting is off, the Defender setting is irrelevant. The Teams policy can be set on the **Global (Org-wide) default settings** tab or on the **Custom policies for users & groups** tab for specific users. A separate **Report incorrect security detections** toggle, in the **Messaging safety** section of the Teams admin center **Messaging settings** page, decides whether users can report flagged messages as not a security concern. The alert policies **Teams message reported by user as a security risk** and **Teams message reported by user as a not security risk** generate alerts by default; see [Manage alerts](https://learn.microsoft.com/defender-xdr/alert-policies). In September 2026 Microsoft moved Teams user reporting settings to their own page, separate from email, so Teams and Outlook reports can go to different destinations (MC1478463).

## Open questions

- What happens to reports users make in an existing tenant before **Monitor reported items in Microsoft Teams** is turned on: are they kept, or lost? Watch the *User reported settings in Microsoft Teams* page.
- Does the Plan 1 expansion include reporting of calls, meetings and meeting participants? The roadmap item names messages, while the Teams support page lists all four item types for Plan 1.
- Is there a PowerShell parameter for **Monitor reported items in Microsoft Teams**, separate from the destination parameters? Watch the `Set-ReportSubmissionPolicy` reference.
- Will Microsoft offer a non-US storage location for submitted Teams content? Watch Message center.

<!-- rationale
risk: Medium. A reported Teams message, with up to fifteen messages either side of it, can be copied to Microsoft for analysis and stored in US data centres; the default destination includes Microsoft.
cost: Low. Microsoft lists user-reported Teams items as a Defender for Office 365 Plan 1 capability; the cost a tenant sees is security analyst time to triage reports and a reporting mailbox to watch.
impact: Medium. The security team gets a new queue of Teams reports and alerts; users see a Report this message option in Teams, which the Teams admin center setting controls.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The Teams reporting policies raise an alert for each report by default. | Found: Searched: "Teams" "each report" "alert" "user reported". Read submissions-teams and defender-xdr/alert-policies: default alerts are documented, but not one separate alert per report; alert-policies describes aggregation and says its behavior depends on alert type and workload. | Fix: Replace 'the four Teams alert policies raise alerts for each report by default' with 'the Teams reporting alert policies generate alerts by default', as documented at https://learn.microsoft.com/defender-office-365/submissions-teams.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; title; summary; Cost and licensing; Scope / licensing: Teams user reporting is included for organisations with Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR. | Found: In organizations with Microsoft Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR, admins can decide whether users can report messages, calls, meetings, or meeting participants in Microsoft Teams. | Fix: Add to Cost and licensing: 'The separately cited Teams end-user reporting page still names Plan 2 or Microsoft Defender XDR, whereas the Defender user reporting page explicitly includes Plan 1.' The differing page is https://learn.microsoft.com/microsoftteams/end-user-reporting-security. | Source: https://learn.microsoft.com/defender-office-365/submissions-teams
- [supported, minor] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: Reports may include up to fifteen messages before and after the reported message, shortened to fifteen surrounding messages in Risk assessment. | Found: Specifically, up to fifteen messages before and after the reported message might also be shared for analysis. | Fix: In Risk assessment: Data exposure, replace 'up to fifteen surrounding messages may be shared' with 'up to fifteen messages before and after the reported message might also be shared for analysis', matching https://learn.microsoft.com/defender-office-365/submissions-teams. | Source: https://learn.microsoft.com/defender-office-365/submissions-teams
-->
