---
title: "Defender for Office 365: agentic AI grading and AI explanations for reported phishing"
slug: "microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response"
roadmapId: 503112
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "Microsoft now grades some reported phishing with an AI agent (Plan 2) and adds AI-written explanations to email submission results. No admin switch is documented; check where user reports are sent."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Learn states agentic AI grading is available in Defender for Office 365 Plan 2. The AI explanations note names no plan, and no separate price or meter is published for either part."
audiences: ["security","m365-admin"]
tags: ["defender-for-office-365","user-reported-messages","ai","threat-detection","outlook"]
sources:
  - title: "Submission result definitions in cloud organizations"
    url: "https://learn.microsoft.com/defender-office-365/submissions-result-definitions"
    kind: "learn"
  - title: "Use the Submissions page to submit suspected spam, phish, URLs, legitimate email getting blocked, and email attachments to Microsoft"
    url: "https://learn.microsoft.com/defender-office-365/submissions-admin"
    kind: "learn"
  - title: "How do I report a suspicious email, Teams message, or file to Microsoft?"
    url: "https://learn.microsoft.com/defender-office-365/submissions-report-messages-files-to-microsoft"
    kind: "learn"
  - title: "User reported settings"
    url: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    kind: "learn"
  - title: "Set-ReportSubmissionPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    kind: "docs"
  - title: "Microsoft 365 Roadmap item 503112"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503112"
    kind: "roadmap"
videos: []
related: ["microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge"]
controls:
  - governs: "Whether user reported messages are sent to Microsoft for analysis, and so to its grading"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Reported item destinations > Send reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "Covers user reports only. Reporting mailbox only also needs the Report*ToCustomizedAddress parameters set to $true. Security Administrator or Hygiene Management role group."
  - governs: "Whether reported messages go through agentic AI grading or get AI-generated explanations"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for either at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-24T16:30:56"
changes:
  - date: "2026-11-29"
    note: "New briefing: agentic AI grading for reported phishing (Plan 2) and AI-written explanations on email submission results, with the setting that decides what reaches Microsoft."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 55
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "b63af6cd4c1a2b02573bd0c233368e0b"
---

## What's changing

Microsoft has added an agentic AI grading layer to the analysis it runs on phishing messages that administrators and users report to it through Defender for Office 365, and generative AI explanations to the results admins read on the **Submissions** page in the Microsoft Defender portal.

The Learn page on [submission result definitions](https://learn.microsoft.com/defender-office-365/submissions-result-definitions) states that in Defender for Office 365 Plan 2, agentic AI grading is available for admin and user reported phishing messages. The grading has three layers: a machine learning grader model, agentic grading and human graders. If the machine learning model returns a verdict with high confidence, that verdict is shown as the submission result; if not, the message goes to agentic grading, and then to a human grader for final review if required.

The same page describes **AI-powered Submissions Response**: generative AI explanations of why admin and user reported email submissions were classified. It is scoped to email submissions only; files, URLs and Microsoft Teams messages do not get AI-generated explanations. Explanations are available for the **Spam**, **Bulk**, **Threats found**, **No threats found** and **Unknown** verdicts, and where one is unavailable the system falls back to the existing explanation.

The roadmap item is **Launched** (General Availability), with a target of November CY2025, for Worldwide (Standard Multi-Tenant) on the Web. The roadmap describes the grading for reported phishing; Learn's explanation note covers email submissions with any of the five verdicts above.

## Why it matters

The verdict an analyst sees for a reported message may now come from an AI agent rather than a model score or a human grader, and arrives with a written reason. Analysts act on these results: they create Tenant Allow/Block List entries, tell users the outcome and decide whether to dispute. A fluent explanation can make a wrong verdict more persuasive, so the review habit matters more than before.

Learn describes agentic grading as available in Plan 2 and documents no setting to turn it on or off, so phishing reports that reach Microsoft from a Plan 2 tenant go through it without any admin action. Whether user reports reach Microsoft at all is still decided by **Send reported items to**, whose default is **Microsoft and my reporting mailbox**.

## Risk assessment

**Data exposure**
- Submitting a message to Microsoft copies its content, headers, attachments and routing data; Learn says the submission is held in data centres in the USA, Microsoft personnel might read it, and Microsoft might use AI to evaluate it. **Send reported items to** > **My reporting mailbox only** keeps user reports in the tenant unless an admin submits them.

**Security & identity**
- Learn describes no new role or permission for this feature. Reading results on the Submissions page needs the Security Administrator or Security Reader role groups, the matching Microsoft Entra roles, or Defender XDR unified RBAC permissions.

**Autonomy & actions**
- Learn describes the agentic layer as producing the verdict and explanation shown as the submission result, not as changing anything in the tenant. The risk is a wrong verdict that an analyst trusts, for example a **No threats found** result leading to an allow entry. Admin email and URL submissions with **Threats found**, **No threats found**, **Spam** or **Bulk** results can be disputed once with **Dispute submission result**.

**Change & support**
- Analysts will see AI-written explanations on email results but not on file, URL or Teams results, and the older explanation where the AI one is unavailable. Learn says grader feedback could take up to a day.

## Cost and licensing

- **Licence:** the [submission result definitions](https://learn.microsoft.com/defender-office-365/submissions-result-definitions) and [Submissions page](https://learn.microsoft.com/defender-office-365/submissions-admin) articles state that agentic AI grading is available in Defender for Office 365 Plan 2.
- **AI explanations:** the same note names no plan for AI-powered Submissions Response. Whether Plan 1 tenants receive explanations is not yet published.
- **Meter:** no separate price or meter for agentic grading or the explanations is published at the time of writing (November 2026).
- **Indirect cost:** analyst time to read the explanations, check verdicts and dispute wrong ones.

## Scope

- **Who:** organisations with Defender for Office 365 Plan 2 for agentic grading of admin and user reported phishing messages; AI explanations cover admin and user reported email submissions.
- **Out of scope:** files, URLs and Microsoft Teams messages do not get AI-generated explanations.
- **What reaches Microsoft:** user reports are sent for analysis when **Send reported items to** is **Microsoft and my reporting mailbox** (the default) or **Microsoft only**. With **My reporting mailbox only**, the result is **Not Submitted to Microsoft** unless an admin submits the message.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). Learn says grader analysis isn't done for U.S. Government organisations (GCC, GCC High and DoD), where **My reporting mailbox only** is the only destination for user reports.
- **Platform:** Web (Microsoft Defender portal).

## Governance guidance

### Before rollout
- Check **Send reported items to** on the **User reported settings** page so you know whether user reports already reach Microsoft's grading.
- Confirm with your privacy or legal lead that Microsoft's submission terms (copies held in the USA, possible human review, AI evaluation) are acceptable for the mailboxes users report from.
- Confirm whether the tenant holds Defender for Office 365 Plan 2, which Learn names for agentic grading.

### At rollout
- Brief security analysts that email results can now come from agentic grading with an AI-written explanation, and that file, URL and Teams results do not.
- Agree that analysts read the explanation against the message itself before creating an allow entry from a **No threats found** result.

### After rollout
- Sample completed email submissions on the **Submissions** page and compare the AI explanation with your own analysis.
- Use **Dispute submission result** on admin submissions whose verdict you disagree with, converting user submissions to admin submissions first.
- Watch Message center and the Submission result definitions page for a setting that governs agentic grading.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether user reported messages are sent to Microsoft for analysis, and so to its grading</strong><br><small>Tenant</small><br><small class="controls__note">Covers user reports only. Reporting mailbox only also needs the Report*ToCustomizedAddress parameters set to $true. Security Administrator or Hygiene Management role group.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Reported item destinations › Send reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether reported messages go through agentic AI grading or get AI-generated explanations</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for either at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Send reported items to** setting governs user reports from the built-in Report button only; each admin submission is a separate choice made on the Submissions page. In PowerShell, reporting mailbox only means `-EnableReportToMicrosoft $false` with the ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress and ReportPhishToCustomizedAddress parameters set to `$true`; with all four `$false`, reporting in Outlook is turned off. Changing the setting needs membership in the Security Administrator or Hygiene Management role groups, the Global Administrator or Security Administrator Microsoft Entra role, or the Defender XDR unified RBAC permission **Security operations/Security data/Response (manage)**. Microsoft Learn documents no setting for agentic grading or AI explanations themselves at the time of writing (November 2026), so the only lever is what is submitted.

## Open questions

- Can a tenant keep sending reports to Microsoft but opt out of agentic grading or AI explanations? Watch the Submission result definitions page.
- Does the AI-written explanation ever appear in the result emails sent to users, or only to admins in the portal?
- Does the Submissions page, or its export, show which layer (machine learning, agentic or human) produced a verdict?
- Do Plan 1 tenants receive AI-generated explanations, given that the note names Plan 2 only for agentic grading?
- Where is agentic grading processed, given that Learn says submissions are held in data centres in the USA?

<!-- rationale
risk: Low. It changes how Microsoft grades messages already submitted to it, not what is submitted; the existing Send reported items to setting still decides whether user reports reach Microsoft.
cost: Low. Learn ties agentic grading to Defender for Office 365 Plan 2 and publishes no separate price or meter; the cost is analyst time reading and checking the new verdicts.
impact: Low. Security analysts who read results on the Submissions page notice the change; Learn describes the explanations as written for admins.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls / command: Setting EnableReportToMicrosoft and the three Report*ToCustomizedAddress parameters to false turns off reporting in Outlook. | Found: Reporting in Outlook is disabled. ... The EnableThirdPartyAddress, ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress, and ReportPhishToCustomizedAddress parameter values are $false. | Fix: Replace 'with all four $false, reporting in Outlook is turned off' with 'Reporting in Outlook is disabled when EnableReportToMicrosoft, EnableThirdPartyAddress, ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress and ReportPhishToCustomizedAddress are all $false', citing https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy
- [contradicted, blocker] Governance controls / applicability: Send reported items to governs user reports from the built-in Report button only. | Found: User reported settings and the reporting mailbox work with the following message reporting tools: - The built-in Report button in Outlook - Supported non-Microsoft reporting tools | Fix: Replace 'The Send reported items to setting governs user reports from the built-in Report button only' with 'The Send reported items to setting governs reports from the built-in Report button in Outlook and supported non-Microsoft reporting tools', citing https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox. | Source: https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; Why it matters / default: The grading capability is on without separate admin enablement for submitted phishing reports in Plan 2. | Found: By default, Microsoft Defender for Office 365 features are enabled at the tenant level for all users within the tenant. | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description to sources. Attribute default enablement to its product-wide statement rather than inferring it from the absence of an AI switch; retain the documented conditional grading sequence. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description
- [supported, minor] Governance controls / role: Security operations/Security data/Response (manage) is a unified RBAC permission for changing user reported settings. | Found: If Email & collaboration > Exchange Online permissions is Active. Affects the Defender portal only, not PowerShell): Security operations/Security data/Response (manage) | Fix: Qualify the unified RBAC alternative with: 'in the Defender portal only, when Email & collaboration > Exchange Online permissions is Active; unified RBAC does not grant PowerShell access.' | Source: https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs analysts to use Dispute submission result, but the controls table contains no dispute row. | Found: Use Dispute submission result on admin submissions whose verdict you disagree with, converting user submissions to admin submissions first. The table contains only report destinations and the absent AI setting. | Fix: The After rollout step 'Use Dispute submission result' has no corresponding controls row. Do not add a row as part of this correction.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs analysts to monitor completed submissions and explanations, but the controls table contains no results-monitoring row. | Found: Sample completed email submissions on the Submissions page and compare the AI explanation with your own analysis. The table contains only report destinations and the absent AI setting. | Fix: The After rollout step 'Sample completed email submissions on the Submissions page' has no corresponding monitoring control row. Do not add a row as part of this correction.
-->
