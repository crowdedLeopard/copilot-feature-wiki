---
kind: "concept"
title: "User reported messages: where do users' reports of suspicious email and Teams items go, and who answers them?"
slug: "user-reported-messages"
summary: "User reported messages are the email and Teams items people flag as suspicious or wrongly blocked. The user reported settings in the Microsoft Defender portal decide whether users can report, where reports go and what the reporter is told."
created: "2026-12-02"
updated: "2026-12-02"
version: 1
tags: ["user-reported-messages","defender-for-office-365","admin-submissions","outlook","teams","exchange","alert-policies","quarantine"]
covers: []
sources:
  - title: "User reported settings"
    url: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    kind: "learn"
  - title: "Set-ReportSubmissionPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    kind: "learn"
  - title: "User reported settings in Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    kind: "learn"
  - title: "Report phishing and suspicious emails in Outlook for admins"
    url: "https://learn.microsoft.com/defender-office-365/submissions-outlook-report-messages"
    kind: "learn"
  - title: "Admin review for user reported messages"
    url: "https://learn.microsoft.com/defender-office-365/submissions-admin-review-user-reported-messages"
    kind: "learn"
  - title: "How do I report a suspicious email, Teams message, or file to Microsoft?"
    url: "https://learn.microsoft.com/defender-office-365/submissions-report-messages-files-to-microsoft"
    kind: "learn"
  - title: "Automatic user notifications for user reported phishing results in AIR"
    url: "https://learn.microsoft.com/defender-office-365/air-user-automatic-feedback-response"
    kind: "learn"
  - title: "Alert policies in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-xdr/alert-policies"
    kind: "learn"
  - title: "Configure the advanced delivery policy for non-Microsoft phishing simulations and email delivery to SecOps mailboxes"
    url: "https://learn.microsoft.com/defender-office-365/advanced-delivery-policy-configure"
    kind: "learn"
  - title: "End user reporting for Security"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
related: ["microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template","microsoft-defender-for-office-365-user-report-capabilities-to-defender-for-office-plan-1","microsoft-defender-for-office-365-full-submissions-experience-in-gcc","microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response","microsoft-teams-user-reported-security-signals-in-teams-admin-center"]
controls:
  - governs: "Whether users can report email in Outlook through the Microsoft-integrated experience"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Outlook > Monitor reported messages in Outlook"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false -EnableThirdPartyAddress $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "To turn reporting off, also set ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress and ReportPhishToCustomizedAddress to $false."
  - governs: "Where user reported email goes: Microsoft, the reporting mailbox or both"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Reported item destinations > Send reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft <$true | $false> -ReportPhishToCustomizedAddress <$true | $false>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "ReportJunkToCustomizedAddress and ReportNotJunkToCustomizedAddress take the same value as ReportPhishToCustomizedAddress. GCC, GCC High and DoD: reporting mailbox only."
  - governs: "Which Exchange Online mailbox receives user reported email"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Reported item destinations > Add an Exchange Online mailbox to Send reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionRule -Identity DefaultReportSubmissionRule -SentTo <email address>"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    note: "PowerShell does not copy the address into the policy; update ReportJunkAddresses, ReportNotJunkAddresses and ReportPhishAddresses too."
  - governs: "Whether the reporting mailbox is delivered to unfiltered as a SecOps mailbox"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Advanced delivery > SecOps mailbox > Add"
      docs: "https://learn.microsoft.com/defender-office-365/advanced-delivery-policy-configure"
    api:
      kind: "powershell"
      call: "Set-SecOpsOverridePolicy -Identity SecOpsOverridePolicy -AddSentTo <EmailAddress1>"
      docs: "https://learn.microsoft.com/defender-office-365/advanced-delivery-policy-configure"
    note: "Microsoft lists this as a configuration requirement for the reporting mailbox."
  - governs: "Text of the result email sent after an admin selects Mark as and notify"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Email notifications > Results email > Customize results email"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -PhishingReviewResultMessage <text>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "JunkReviewResultMessage, NotJunkReviewResultMessage and NotificationFooterMessage set the other texts; meaningful only when EnableUserEmailNotification is $true."
  - governs: "Automatic result emails to reporters based on AIR verdicts"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Email notifications > Automatically email users the results of the investigation"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api: null
    note: "Defender for Office 365 Plan 2 with AIR only. The related cmdlet parameters are reserved for internal Microsoft use."
  - governs: "Whether users can report messages from quarantine"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Report from quarantine > Allow reporting for quarantined items"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -DisableQuarantineReportingOption $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
  - governs: "Whether users can report Teams messages and users as a security concern"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Report a security concern"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowSecurityEndUserReporting $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "On by default in the Teams admin center. The cmdlet reference lists the parameter without a description."
  - governs: "Whether user reported Teams items show on the Submissions page"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Microsoft Teams > Monitor reported items in Microsoft Teams"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api: null
    note: "On by default for new tenants; existing tenants must turn it on."
  - governs: "Where user reported Teams items go: Microsoft, the reporting mailbox or both"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Teams user reported settings > Reported item destinations > Send the reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageEnabled <$true | $false> -ReportChatMessageToCustomizedAddressEnabled <$true | $false>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "ReportChatMessageAddresses sets the Teams reporting mailbox."
confidence: "high"
dependents: 6
changes:
  - date: "2026-12-02"
    note: "New concept page: how user reporting of suspicious email and Teams items works, where reports go, and the Defender, Teams and PowerShell controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 95 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 95
  confirmed: 91
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "680d53e90bbb603007f7cdc284a32ec7"
---

## What it is

User reported messages are the email messages, and in Teams the messages, calls and meetings, that people flag as suspicious or as wrongly blocked, using Microsoft's built-in reporting tools or a supported non-Microsoft add-in. The **user reported settings** in the Microsoft Defender portal decide whether reporting is on, where each report goes and what the person who reported it is told afterwards.

### How it works

- **Reporting in Outlook.** When **Monitor reported messages in Outlook** is selected with the built-in **Report** button, users report a message as phishing, junk or not junk. The mailbox acts on it too: a message reported as phishing is deleted, and one reported as junk is moved to Junk Email with its sender added to the user's Blocked Senders list.
- **Destination.** **Send reported items to** offers **Microsoft and my reporting mailbox**, **My reporting mailbox only** or **Microsoft only**. The reporting mailbox is an Exchange Online mailbox; distribution groups and external or on-premises mailboxes are not allowed. With a non-Microsoft add-in, **Microsoft only** is not available.
- **Triage.** Reports from the built-in button appear on the **User reported** tab of the **Submissions** page whatever the destination. An admin selects **Mark as and notify**, picks a verdict, and the reporter is emailed the result. In Defender for Office 365 Plan 2, reports sent to Microsoft and the reporting mailbox trigger automated investigation and response (AIR).
- **Teams.** Teams reporting has two switches: a Teams admin center setting decides whether users can report, and **Monitor reported items in Microsoft Teams** in the Defender portal decides whether those reports show correctly on the **Submissions** page. Teams has its own **Reported item destinations**.

In Exchange Online PowerShell the settings are one report submission policy (`DefaultReportSubmissionPolicy`) and one report submission rule (`DefaultReportSubmissionRule`), which holds the reporting mailbox address. The policy is created the first time someone opens the **User reported settings** page; the rule only once a reporting mailbox is specified and saved.

## Why it matters

The destination decides whether reported content leaves the tenant. A submission to Microsoft copies the message content, headers, attachments and routing data into Microsoft's algorithm reviews; Microsoft personnel might read it, and it is held in data centres in the USA. For Teams, up to fifteen messages before and after the reported one might also be shared. **My reporting mailbox only** keeps reports inside the organisation, but then nothing reaches Microsoft unless an admin submits it.

The settings also shape whether people keep reporting. The result email is the only part of the security team's work most reporters see. Microsoft documents the default destination as **Microsoft and my reporting mailbox** with no mailbox entered, which means the global admin's Exchange Online mailbox, so in an untouched tenant reports can collect in an administrator's own inbox rather than with the security team.

## Cost and licensing

Microsoft describes the built-in **Report** button as one of the free tools from Microsoft that users in organisations with Exchange Online mailboxes use to report email ([Report phishing and suspicious emails in Outlook for admins](https://learn.microsoft.com/defender-office-365/submissions-outlook-report-messages)). Reporting in Teams needs Microsoft Defender for Office 365 Plan 1 or Plan 2, or Microsoft Defender XDR, according to the Defender page; the Teams page on end user reporting for security names Plan 2 or Defender XDR. **Automatically email users the results of the investigation** is available only in Defender for Office 365 Plan 2 organisations with AIR. The indirect cost is the reporting mailbox and the analyst time spent on the **User reported** tab.

## Risks and limits

- **Default mailbox.** Until someone names a reporting mailbox, reports go to the global admin's Exchange Online mailbox, which is not shown on the settings page until the first user reports a message. Reports can sit unread in a personal inbox.
- **Mailbox filtering.** Microsoft says to make the reporting mailbox a SecOps mailbox in the advanced delivery policy and to exclude it from DLP. Without the SecOps entry, a reported simulation message might trigger a training assignment in the phishing simulation product.
- **US Government clouds.** In GCC, GCC High and DoD, **My reporting mailbox only** is the only email destination, and user reporting in Teams is not supported. See [/features/microsoft-defender-for-office-365-full-submissions-experience-in-gcc/](/features/microsoft-defender-for-office-365-full-submissions-experience-in-gcc/).
- **Mailbox-only routing.** With **My reporting mailbox only**, reports reach Microsoft only when an admin submits them, and Microsoft says reporting to it is part of how its filtering is trained.
- **Half-configured Teams reporting.** Existing tenants must turn on **Monitor reported items in Microsoft Teams**; if Teams lets users report but this setting is off, reports do not show correctly on the **Submissions** page.
- **Custom result text.** Customising the result email body or footer replaces the localised default text for recipients. See [/features/microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template/](/features/microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template/).
- **PowerShell drift.** Setting the mailbox with `Set-ReportSubmissionRule` does not copy the address into the policy; Microsoft advises updating both.
- **Shared mailboxes.** A delegate reporting from a shared mailbox needs Send As permission; without it the message is removed from the folder and not sent to the reporting mailbox.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can report email in Outlook through the Microsoft-integrated experience</strong><br><small>Tenant</small><br><small class="controls__note">To turn reporting off, also set ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress and ReportPhishToCustomizedAddress to $false.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Outlook › Monitor reported messages in Outlook <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false -EnableThirdPartyAddress $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Where user reported email goes: Microsoft, the reporting mailbox or both</strong><br><small>Tenant</small><br><small class="controls__note">ReportJunkToCustomizedAddress and ReportNotJunkToCustomizedAddress take the same value as ReportPhishToCustomizedAddress. GCC, GCC High and DoD: reporting mailbox only.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Reported item destinations › Send reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft &lt;$true | $false&gt; -ReportPhishToCustomizedAddress &lt;$true | $false&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Exchange Online mailbox receives user reported email</strong><br><small>Tenant</small><br><small class="controls__note">PowerShell does not copy the address into the policy; update ReportJunkAddresses, ReportNotJunkAddresses and ReportPhishAddresses too.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Reported item destinations › Add an Exchange Online mailbox to Send reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionRule -Identity DefaultReportSubmissionRule -SentTo &lt;email address&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the reporting mailbox is delivered to unfiltered as a SecOps mailbox</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft lists this as a configuration requirement for the reporting mailbox.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Advanced delivery › SecOps mailbox › Add <a href="https://learn.microsoft.com/defender-office-365/advanced-delivery-policy-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SecOpsOverridePolicy -Identity SecOpsOverridePolicy -AddSentTo &lt;EmailAddress1&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/advanced-delivery-policy-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Text of the result email sent after an admin selects Mark as and notify</strong><br><small>Tenant</small><br><small class="controls__note">JunkReviewResultMessage, NotJunkReviewResultMessage and NotificationFooterMessage set the other texts; meaningful only when EnableUserEmailNotification is $true.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Email notifications › Results email › Customize results email <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -PhishingReviewResultMessage &lt;text&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Automatic result emails to reporters based on AIR verdicts</strong><br><small>Tenant</small><br><small class="controls__note">Defender for Office 365 Plan 2 with AIR only. The related cmdlet parameters are reserved for internal Microsoft use.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Email notifications › Automatically email users the results of the investigation <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can report messages from quarantine</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Report from quarantine › Allow reporting for quarantined items <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -DisableQuarantineReportingOption $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can report Teams messages and users as a security concern</strong><br><small>User</small><br><small class="controls__note">On by default in the Teams admin center. The cmdlet reference lists the parameter without a description.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Report a security concern <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowSecurityEndUserReporting $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether user reported Teams items show on the Submissions page</strong><br><small>Tenant</small><br><small class="controls__note">On by default for new tenants; existing tenants must turn it on.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Microsoft Teams › Monitor reported items in Microsoft Teams <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Where user reported Teams items go: Microsoft, the reporting mailbox or both</strong><br><small>Tenant</small><br><small class="controls__note">ReportChatMessageAddresses sets the Teams reporting mailbox.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Teams user reported settings › Reported item destinations › Send the reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -ReportChatMessageEnabled &lt;$true | $false&gt; -ReportChatMessageToCustomizedAddressEnabled &lt;$true | $false&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Email user reported settings: the **Security Administrator** or **Hygiene Management** role groups in Exchange Online, or the Microsoft Entra **Security Administrator** role. Teams admin center reporting settings: **Teams Administrator** or Global Administrator. **Monitor reported items in Microsoft Teams**: the **Organization Management** or **Security Administrator** role groups.

**How they interact.** For Teams, the Teams admin center setting comes first: when it is off, the Defender setting is irrelevant. For email, clearing **Monitor reported messages in Outlook** makes every other email reporting setting unconfigurable, including reporting from quarantine. Email and Teams destinations are set separately, though both sit in the same report submission policy. The AIR notification parameters on `Set-ReportSubmissionPolicy` are documented as reserved for internal Microsoft use.

**Watching.** Reports appear on the **User reported** tab (Actions & Submissions > Submissions). The default alert policy **Email reported by user as malware or phish** and the Teams alert policies raise alerts when users report; AIR result emails need the email policy enabled. The Teams admin center has its own report: see [/features/microsoft-teams-user-reported-security-signals-in-teams-admin-center/](/features/microsoft-teams-user-reported-security-signals-in-teams-admin-center/).

## What to check

- Open **User reported settings** and confirm **Send reported items to** names a monitored Exchange Online mailbox, not the global admin's default.
- Check that the reporting mailbox is listed on the **SecOps mailbox** tab of **Advanced delivery** and excluded from DLP.
- Run `Get-ReportSubmissionPolicy` and `Get-ReportSubmissionRule` and confirm both carry the same mailbox address.
- Compare the Teams **Report a security concern** setting with **Monitor reported items in Microsoft Teams**, and set the Teams destination deliberately.
- Read the result email text under **Customize results email**, and decide whether Plan 2 automatic result emails should be on.
- Decide whether users may report from quarantine (**Allow reporting for quarantined items**).

## Open questions

- Does Teams user reporting need Plan 1 or Plan 2? The Defender and Teams pages differ.
- Which `Set-ReportSubmissionPolicy` parameter, if any, sets **Monitor reported items in Microsoft Teams** or the AIR result emails?
- How long does Microsoft keep a submission before deleting it as no longer required?

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls table / command: The printed Set-ReportSubmissionPolicy call with only EnableReportToMicrosoft and EnableThirdPartyAddress set false turns Outlook reporting off. | Found: The EnableThirdPartyAddress, ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress, and ReportPhishToCustomizedAddress parameter values are $false. | Fix: Replace the call, in front matter and the rendered table, with 'Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false -EnableThirdPartyAddress $false -ReportJunkToCustomizedAddress $false -ReportNotJunkToCustomizedAddress $false -ReportPhishToCustomizedAddress $false'. These are deciding settings, not unrelated optional parameters: leaving them true preserves mailbox-only reporting. The row note mentions them, but the displayed call does not set them. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy
- [contradicted, blocker] controls[1].api; Governance controls table / command: The printed email destination call can set ReportPhishToCustomizedAddress without including the other two CustomizedAddress parameters. | Found: You can't use this parameter by itself. You need to specify the same value for the ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress, and ReportPhishToCustomizedAddress parameters in the same command. | Fix: Replace the call in both copies with 'Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft <$true | $false> -ReportJunkToCustomizedAddress <$true | $false> -ReportNotJunkToCustomizedAddress <$true | $false> -ReportPhishToCustomizedAddress <$true | $false>'. Keep the note requiring the same value for all three CustomizedAddress parameters; the reference requires them in the same command, not just as separate instructions. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy
- [contradicted, blocker] controls[7].note; Governance controls table / absence: The Set-CsTeamsMessagingPolicy reference lists AllowSecurityEndUserReporting without a description. | Found: This setting determines if users can report any security concern posted in message to their admin. Possible values: True, False | Fix: Remove 'The cmdlet reference lists the parameter without a description.' from both copies of controls[7].note. The fetched reference now documents what the parameter does and its allowed values. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is, opening paragraph / behaviour: User reporting in Teams includes messages, calls and meetings. | Found: admins can decide whether users can report messages, calls, meetings, or meeting participants in Microsoft Teams. | Fix: Qualify the opening definition with 'Meeting reporting is in preview.' The linked product-specific page is titled 'Report a security concern in Microsoft Teams meetings (Preview)': https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-meeting. | Source: https://learn.microsoft.com/defender-office-365/submissions-teams
- [supported, minor] controls[3].ui; Governance controls table / admin-path: SecOps mailboxes are configured through Defender Email & collaboration > Policies & rules > Threat policies > Advanced delivery > SecOps mailbox > Add. | Found: go to Email & collaboration > Policies & rules > Threat policies > Advanced delivery in the Rules section. On the SecOps mailbox tab, select the Add button | Fix: Include the omitted heading: 'Email & collaboration > Policies & rules > Threat policies > Rules > Advanced delivery > SecOps mailbox > Add'. Qualify the route in the note: 'If SecOps entries already exist, select Edit instead of Add.' The cited page documents both cases. | Source: https://learn.microsoft.com/defender-office-365/advanced-delivery-policy-configure
- [supported, minor] controls[4].ui; Governance controls table; What to check / admin-path: Customize results email is reached through User reported settings > Email notifications > Results email. | Found: Select Customize results email. In the Customize admin review email notifications flyout that opens, configure the following settings on the Phishing, Junk, and No threats found tabs: - Email body results text | Fix: Complete the route to the text field: 'Settings > Email & collaboration > User reported settings > Email notifications > Results email > Customize results email > Customize admin review email notifications > Phishing > Email body results text'. The note can retain the other verdict and footer settings. | Source: https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox
- [supported, minor] controls[7].ui; Governance controls table / admin-path: The Teams message and user reporting control is at Teams admin center > Messaging policies > policy > Report a security concern. | Found: In the left navigation, select Messaging policies. Select a policy. Turn on the setting: Report a security concern. | Fix: Retain the cited legacy route, but note the alternative documented at https://learn.microsoft.com/defender-office-365/submissions-teams: 'In the new Teams admin center experience: Settings & policies > Custom policies for users & groups > Messaging > policy > Report a security concern.' Both Microsoft pages were read; they document different navigation experiences. | Source: https://learn.microsoft.com/microsoftteams/end-user-reporting-security
- [supported, minor] Governance controls, How they interact / behaviour: Clearing Monitor reported messages in Outlook makes all other email reporting settings, including quarantine reporting, unconfigurable. | Found: all settings related to reporting email messages aren't configurable on the User reported settings page, including the ability for users to report email messages from quarantine. | Fix: Replace the sentence with: 'Clearing Monitor reported messages in Outlook disables the Microsoft-integrated email reporting experience. Microsoft says quarantine reporting is unconfigurable in its portal instructions, but the same page's PowerShell section says Allow reporting for quarantined items is unaffected and can still be enabled or disabled.' Both passages are at https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox. | Source: https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox
- [supported, minor] Governance controls, Watching; sources / behaviour: The Teams admin center has its own user reported security submissions report. | Found: The User reported security submissions report in the Microsoft Teams admin center helps you review security-related reports submitted by users in your organization. | Fix: Add the Microsoft sources relied on but absent from sources: https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal for the Teams admin center report, and https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-meeting for the meeting-reporting preview qualification. Internal feature-page links are not evidence. | Source: https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal
- [contradicted, minor] What to check, reporting mailbox DLP exclusion / consistency: Every control the checklist asks the reader to check has a controls-table row. | Found: What to check: 'Check that the reporting mailbox is listed on the SecOps mailbox tab of Advanced delivery and excluded from DLP.' The table has a SecOps mailbox row but no DLP exclusion row. | Fix: Remove 'and excluded from DLP' from the What to check bullet. Keep the independently supported DLP advice in Risks and limits; do not add a control row as part of this correction.
-->
