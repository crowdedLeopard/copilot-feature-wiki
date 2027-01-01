---
title: "Microsoft Teams: AI phishing detection in chat messages"
slug: "microsoft-teams-phishing-detection-in-teams-messaging"
roadmapId: 575288
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams is adding AI detection of phishing and social engineering in chats, mainly first contact from external people; users may see warnings. Microsoft has paused the rollout and says no admin action is required to enable it."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Each user in the organization must have a Teams license to use Teams, except for joining meetings anonymously. No licence specific to this detection is published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["teams","threat-detection","ai","impersonation","privacy","mobile"]
sources:
  - title: "Microsoft 365 Roadmap 575288"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=575288"
    kind: "roadmap"
  - title: "MC1519866: Microsoft Teams: Phishing detection for messaging"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1519866"
    kind: "message-center"
  - title: "Release notes for Microsoft Teams - Office release notes"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Get-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "End user reporting for Security"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    kind: "learn"
  - title: "Security detections report in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report"
    kind: "learn"
videos: []
related: ["microsoft-teams-security-detection-report-in-teams-admin-center","external-access","microsoft-teams-voice-phishing-detection-for-external-calls","microsoft-teams-qr-code-protection-in-teams-messaging"]
controls:
  - governs: "Tenant switch for content-based phishing detection in Teams messages"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -ContentBasedPhishingCheck Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Reference says the feature has not been released; Microsoft has not confirmed it governs this AI detection. MC1519866 says no new admin configuration is required."
  - governs: "Whether users can report incorrect security detections in Teams messages"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging settings > Messaging safety > Report incorrect security detections"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -ReportIncorrectSecurityDetections Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "The setting controls whether users can report incorrect detections on messages flagged as security risks in Teams. The documented user experience describes messages flagged by Link Protection."
  - governs: "Review of security detections generated for Teams communications"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Analytics & reports > Protection reports > View reports > Report > Security detections > Date range > time range > Run report"
      docs: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report"
    api: null
    note: "The report covers security detections generated for Teams communications; its examples are impersonation, malicious URL and weaponizable file detections."
confidence: "medium"
created: "2026-11-17"
updated: "2026-12-07"
roadmapModified: "2026-11-11T00:51:09"
changes:
  - date: "2026-11-17"
    note: "New briefing: AI phishing detection in Teams messaging, rolling out from November 2026, with the unconfirmed tenant parameter and related reporting controls."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: Learn's December 2026 Teams admin release notes now describe the feature; licensing set to included with the Teams licence; impact raised to high; report path and control notes corrected; rollout paused per the December 7 update to MC1519866."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6404371c21243f389a051fa86b5fb8ec"
---

## What's changing

Teams is adding AI-powered phishing detection that uses the context of a conversation to spot phishing, social engineering, impersonation attempts and deceptive intent. The roadmap item describes it as aimed at higher-risk messaging scenarios, primarily external first-contact chats, and says users may see warnings when suspicious activity is detected.

Microsoft's notice MC1519866 adds detail. Detection looks at suspicious behaviour that may not include a malicious link or file. For most users it focuses on external first-contact chats, and Teams mobile users in China may also get additional protection for in-tenant conversations. During initial quality validation, detection may run in the background without showing warnings; after validation, users may see a warning. The notice says the capability is used only for security protection, that customer message content is not retained by the detection system for model training or other secondary uses, and that no new admin configuration is required. Microsoft Learn's December 2, 2026 Teams admin release notes also describe AI and conversation-context detection, primarily in first-time chats with external users, with possible warnings.

The roadmap item is Rolling out, targeted for November CY2026, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web, in Targeted Release and General Availability phases. MC1519866 gives Targeted Release as beginning in early November 2026 and expected to complete by mid-November 2026. Microsoft updated the notice on December 7, 2026 to say it has paused rollout of this feature and will announce via Message center when it is ready to proceed; General Availability (Worldwide) is to be announced the same way. The notice gives no act-by date.

## Why it matters

This protection reaches users without an administrator choosing it, so the work for a service owner is communication and readiness rather than configuration. Users who receive a first message from an outside person may start to see warnings, and some of those warnings will be about messages that are legitimate. Microsoft's notice recommends reviewing organisational guidance for interacting with unfamiliar external contacts and reminding users to report suspicious activity or incorrect detections through the Teams reporting experiences.

It also changes what Teams does with message content: the notice answers "Yes" to whether the change alters how existing customer data is processed and whether it introduces AI that interacts with customer data. Privacy and compliance teams should expect questions and should read the notice's retention statement for themselves.

## Risk assessment

**Data exposure**

- Teams analyses conversation context to detect suspicious behaviour. MC1519866 states that customer message content is not retained by the detection system for model training or other secondary uses, and that the capability is used only for security protection. Confirm this against your own data-protection assessment, because the notice flags both a data-processing change and an AI/ML change.

**Security & identity**

- The detection targets phishing, social engineering and impersonation in chat, including cases without a malicious link or file. It is a warning to the user: the roadmap item and notice describe warnings, and neither describes blocking or removing messages.
- A detection is only as useful as the user's reaction to it. External first contact remains the main route, so keep your external access settings under review alongside this change.

**Autonomy & actions**

- The sources describe warnings shown to users. They do not describe automated actions on messages, accounts or senders.

**Change & support**

- During initial quality validation, detection may run without showing warnings, so users may see the first warnings some time after the capability reaches the tenant.
- Expect help-desk questions about warnings on legitimate external contacts. The notice points users to reporting experiences for incorrect detections; the tenant setting for that is in the controls table. The setting controls whether users can report incorrect detections on messages flagged as security risks in Teams. The documented user experience describes messages flagged by Link Protection.
- Teams mobile users in China may receive additional protection for in-tenant conversations, which differs from the external-first-contact focus elsewhere.

## Cost and licensing

Each user in the organization must have a Teams license to use Teams, except for joining meetings anonymously ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). No licence specific to this detection is published. The roadmap item names no meter or price, and MC1519866 says no new admin configuration is required; this page does not state that the feature is free.

The cost that can be named is indirect: communications to users, updated guidance on unfamiliar external contacts, and help-desk time for warnings on legitimate messages.

## Scope

- **Who:** The notice says detection focuses on external first-contact chats for most users. Teams mobile users in China may also receive protection for in-tenant conversations.
- **Clouds:** The roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the roadmap item.
- **Rollout:** Targeted Release early to mid-November 2026, per MC1519866. The notice's December 7, 2026 update says rollout is paused and that Microsoft will announce via Message center when it is ready to proceed, including General Availability (Worldwide). Roadmap dates are Microsoft's targets.
- **Prerequisites:** The notice names none and says no new admin configuration is required.

## Governance guidance

### Before rollout

- Tell help desk and security operations that Teams warnings about suspected phishing in external first-contact chats are coming, and decide who handles reports of incorrect detections.
- Update your guidance on unfamiliar external contacts, as Microsoft's notice MC1519866 recommends.
- Brief privacy and compliance owners on the notice's statements that content is used only for security protection and is not retained for model training or other secondary uses.
- Check the current value of the Teams messaging configuration setting for content-based phishing detection with `Get-CsTeamsMessagingConfiguration`, and note that Microsoft has not confirmed it governs this feature.

### At rollout

- Watch Message center for the update to MC1519866 that says rollout is proceeding again, including General Availability (Worldwide).
- Confirm the **Report incorrect security detections** setting in the Teams admin center matches your intent.
- Remind users how to report suspicious activity and incorrect detections in Teams.

### After rollout

- Review the Security detections report in the Teams admin center for the detections it lists, and check whether this feature's detections appear in it during rollout.
- Collect user feedback on false warnings and feed it into your external-contact guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant switch for content-based phishing detection in Teams messages</strong><br><small>Tenant</small><br><small class="controls__note">Reference says the feature has not been released; Microsoft has not confirmed it governs this AI detection. MC1519866 says no new admin configuration is required.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -ContentBasedPhishingCheck Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can report incorrect security detections in Teams messages</strong><br><small>Tenant</small><br><small class="controls__note">The setting controls whether users can report incorrect detections on messages flagged as security risks in Teams. The documented user experience describes messages flagged by Link Protection.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging settings › Messaging safety › Report incorrect security detections <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -ReportIncorrectSecurityDetections Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Review of security detections generated for Teams communications</strong><br><small>Tenant</small><br><small class="controls__note">The report covers security detections generated for Teams communications; its examples are impersonation, malicious URL and weaponizable file detections.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Analytics &amp; reports › Protection reports › View reports › Report › Security detections › Date range › time range › Run report <a href="https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting for this detection at the time of writing (November 2026), and MC1519866 says no new admin configuration is required. The only related switch found is the Teams PowerShell parameter `-ContentBasedPhishingCheck`, whose reference page says the feature has not been released; treat it as unconfirmed for this feature until Microsoft says otherwise.

The incorrect-detection reporting setting and the Security detections report are existing Teams controls. The reporting setting controls whether users can report incorrect detections on messages flagged as security risks in Teams; its documented user experience describes messages flagged by Link Protection. The report covers security detections generated for Teams communications; its examples are impersonation, malicious URL and weaponizable file detections.

Microsoft Learn documents no API for the Security detections report at the time of writing (November 2026).

## Open questions

- Does `-ContentBasedPhishingCheck` turn this AI detection on or off for a tenant, and when is it released? Watch the Set-CsTeamsMessagingConfiguration reference and MC1519866.
- Does the detection need any licence beyond the Teams licence? Watch the Teams security documentation and Message center for a feature-specific licensing statement.
- How are this feature's detections labelled in the Security detections report? Watch the Teams admin centre reporting pages.
- What does the warning say and can the user act on it, for example block or report the sender? The notice does not describe it.
- Will the feature be offered in the US Government clouds? The roadmap item lists Worldwide only and Microsoft has not said more.

<!-- rationale
risk: Low. The roadmap and notice describe detection in Teams messaging and possible warnings to users; the exposure to manage is AI analysis of conversation content and warnings that turn out to be wrong.
cost: Low. Each Teams user already needs a Teams licence, and no licence or meter specific to this detection is published, so the known cost is admin time for communications and support.
impact: High. Detection arrives without admin action and changes default Teams messaging behaviour for its intended scenarios; for most users its focus is external first-contact chats.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls; Governance guidance; Open questions / applicability: Microsoft has not confirmed that the documented content-based phishing setting governs this AI detection. | Found: This feature has not been released. This setting enables content-based phishing detection for Teams messages in the tenant. | Fix: Replace the unconfirmed-applicability wording wherever repeated with: 'The reference documents this parameter as enabling content-based phishing detection for Teams messages in the tenant, but says the feature has not been released. MC1519866 says no new admin configuration is required.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration. Retain the rollout pause and do not claim the parameter is operational. In Open questions, ask only when the documented parameter becomes operational. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration
-->
