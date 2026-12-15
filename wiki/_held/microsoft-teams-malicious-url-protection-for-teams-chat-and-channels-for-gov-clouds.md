---
title: "Microsoft Teams: malicious URL warnings in chats and channels for GCC, GCC High and DoD"
slug: "microsoft-teams-malicious-url-protection-for-teams-chat-and-channels-for-gov-clouds"
roadmapId: 569421
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams warns senders and recipients when a message in a chat or channel carries a link flagged as malicious. It is on by default in US Government clouds; admins only need to check the toggle and brief users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Teams. The Learn page says malicious URL protection is available for all Teams users as part of baseline protection and doesn't require an additional license. Safe Links, which blocks on click, needs Defender for Office 365 Plan 1 or Plan 2."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["teams","malicious-url-protection","threat-detection","safe-links","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 569421"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569421"
    kind: "roadmap"
  - title: "Malicious URL protection in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Security detections report in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report"
    kind: "learn"
  - title: "Safe Links in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/safe-links-about"
    kind: "learn"
  - title: "Zero-hour auto purge (ZAP) in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/zero-hour-auto-purge"
    kind: "learn"
videos: []
related: ["microsoft-teams-near-real-time-detection-of-malicious-qr-codes-in-messages","microsoft-defender-for-office-365-introducing-a-new-url-click-alert-in-teams-via-microsoft","microsoft-teams-report-a-message-or-an-external-user-for-security-concern-in-gov-clouds","microsoft-defender-for-office-365-zero-hour-auto-purge-zap-teams-protection-capabilities-t","user-reported-messages"]
controls:
  - governs: "Whether Teams scans URLs in messages and shows malicious URL warnings for the tenant"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging > Messaging settings > Messaging safety > Malicious URL protection"
      docs: "https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -UrlReputationCheck Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Tenant-level setting, enabled by default for GCC, GCC High and DoD. UrlReputationCheck accepts Enabled or Disabled; default Enabled."
  - governs: "Review of malicious URL detections in Teams conversations"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Analytics & reports > Protection reports > View reports > Report > Security detections"
      docs: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report"
    api: null
    note: "Lists Impersonation, Malicious URL and Weaponizable File detections; table export to CSV adds Sender MRI, Recipient email, Recipient ID and Thread ID."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-08"
roadmapModified: "2026-10-01T23:00:07"
changes:
  - date: "2026-12-07"
    note: "New briefing: malicious URL warnings in Teams for GCC, GCC High and DoD, with the tenant toggle, its PowerShell parameter and the Security detections report."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 44 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: the Security detections report has a Detection type column rather than a filter; Safe Links click-through depends on policy; ZAP for Teams is not available in GCC, GCC High or DoD; risk rationale narrowed."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-15"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 55
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "0e243b2386c3690e7d7a4ea5a2fb877f"
---

## What's changing

Microsoft is rolling out to Teams in GCC, GCC High and DoD a check of links in chat and channel messages and shows a warning when a link is flagged as potentially malicious. Microsoft's Learn page says the protection covers URLs shared in Teams chats, channels and meeting messages, including URLs embedded in QR codes, and that Teams scans each URL against threat intelligence databases.

When a URL is flagged, Teams displays warnings to both the sender and all recipients in the conversation. The sender can edit or delete the message, or remove or replace the URL. A recipient sees a warning before any interaction with the link and can choose to proceed with caution or avoid it. The protection warns; the Learn page says it doesn't block URLs on click.

For GCC, GCC High and DoD tenants the Learn page says admins can turn the protection off or on in the Teams admin center, and that it's enabled by default. In external conversations, if any organisation in the conversation has it enabled, the protection applies to all participants.

The roadmap item is **Rolling out**, with a target of October CY2026, for General Availability on Android, Desktop, iOS, Mac and Web.

## Why it matters

Because the protection is enabled by default, users in a US Government tenant will see warnings on flagged links without an administrator doing anything. That is a gain for phishing defence, but it also means users will meet a new warning on messages, and some will ask the help desk whether a flagged link from a colleague is safe. Brief support staff before users start asking.

The warning is advice, not a block: a recipient can still proceed. Tenants that need links blocked at the time of click still need Safe Links for Teams, a separate Defender for Office 365 feature. Admins also gain a record of detections in the Teams admin center's Security detections report, which helps trace who shared a flagged link and in which conversation.

## Risk assessment

**Data exposure**
- Nothing new to report: Microsoft describes the feature as scanning URLs in messages and adding warnings to them.

**Security & identity**
- Recipients can choose to proceed past the warning, so a user can still open a malicious link. Safe Links for Teams, licensed separately, checks URLs at click time; whether a user can continue past a malicious-link warning depends on the policy's **Let users click through to the original URL** setting.
- Turning the toggle off does not remove warnings from every conversation: in external chats, the protection applies to all participants if any organisation in the conversation has it enabled.

**Autonomy & actions**
- The Learn page gives the feature's action as displaying a warning. Removing content is what zero-hour auto purge (ZAP) for Teams does, under Defender for Office 365. [ZAP for Teams is not currently available in GCC, GCC High or DoD](https://learn.microsoft.com/defender-office-365/zero-hour-auto-purge#zero-hour-auto-purge-zap-in-microsoft-teams).

**Change & support**
- Users see a new warning on flagged messages, and senders are told their own link is potentially harmful. Expect questions to the help desk when a trusted colleague's link is flagged.

## Cost and licensing

Microsoft's page [Malicious URL protection in Microsoft Teams](https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams) says the protection is available for all Teams users as part of baseline protection and doesn't require an additional license. No meter is described on that page.

The same page says Safe Links and zero-hour auto purge (ZAP) for Teams each require a Microsoft Defender for Office 365 Plan 1 or Plan 2 license. Those are separate features; a tenant that wants link blocking on click rather than warnings budgets for them.

The indirect cost is admin and support time: checking the setting, briefing the help desk and reviewing the Security detections report.

## Scope

- **Users:** the Learn page says this is a tenant-level setting and that, when it is enabled, all users in the organisation have malicious URL protection applied to their Teams messages.
- **Where:** chats, channels and meeting conversations, including URLs in QR codes.
- **Clouds:** GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Rollout:** the roadmap item is Rolling out, with a target of October CY2026.
- **External conversations:** the protection applies to all participants when any organisation in the conversation has it enabled.

## Governance guidance

### Before rollout
- Check that **Malicious URL protection** is on in the Teams admin center under Messaging > Messaging settings > Messaging safety, or set it with Set-CsTeamsMessagingConfiguration -UrlReputationCheck Enabled.
- Brief the help desk on the two warnings: senders can edit or delete the message or replace the URL, and recipients can proceed with caution or avoid the link.
- Decide whether warnings are enough, or whether Safe Links for Teams (Defender for Office 365 Plan 1 or Plan 2) is also needed to block links on click.

### At rollout
- Tell users what the warning looks like and that proceeding past it is their decision, with a route for asking the security team.
- Run the Security detections report in the Teams admin center for the last 7 days to confirm that Malicious URL detections appear.

### After rollout
- Review the Security detections report on a schedule, looking for entries whose Detection type is Malicious URL.
- Export the table to CSV when investigating, and use the Thread ID to locate the conversation, for example in Microsoft Purview eDiscovery.
- Record who may turn the toggle off, and note that warnings still appear in external conversations where another organisation has the protection on.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams scans URLs in messages and shows malicious URL warnings for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-level setting, enabled by default for GCC, GCC High and DoD. UrlReputationCheck accepts Enabled or Disabled; default Enabled.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging › Messaging settings › Messaging safety › Malicious URL protection <a href="https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -UrlReputationCheck Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Review of malicious URL detections in Teams conversations</strong><br><small>Tenant</small><br><small class="controls__note">Lists Impersonation, Malicious URL and Weaponizable File detections; table export to CSV adds Sender MRI, Recipient email, Recipient ID and Thread ID.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Analytics &amp; reports › Protection reports › View reports › Report › Security detections <a href="https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Learn page describes malicious URL protection as a tenant-level setting: when it is enabled, all users in the organisation have it applied to their Teams messages. The page documents no per-user or per-group policy for it at the time of writing (December 2026).

The toggle does not decide what happens in external conversations on its own: if any organisation in the conversation has the protection enabled, it applies to all participants.

Safe Links for Teams and zero-hour auto purge are separate Defender for Office 365 controls, configured in the Microsoft Defender portal; see [Safe Links in Microsoft Defender for Office 365](https://learn.microsoft.com/defender-office-365/safe-links-about#safe-links-settings-for-microsoft-teams).

## Open questions

- Is the Security detections report available in the Teams admin center for GCC, GCC High and DoD tenants? The report page does not name the clouds; watch the Learn page.
- How can users in US Government clouds flag a warning they believe is wrong, given that the Set-CsTeamsMessagingConfiguration reference marks ReportIncorrectSecurityDetections as not available in GCC, GCCH and DOD?
- Can an admin exempt specific URLs or domains from the warning without turning off the protection for the whole tenant? Watch the malicious URL protection page.
- Will Microsoft offer per-user or per-group scoping of this protection, or will it stay a tenant-wide setting? Watch Message center and the Learn page.

<!-- rationale
risk: Low. The feature adds warnings and is enabled by default for GCC, GCC High and DoD tenants; it does not block links.
cost: None. Microsoft's Teams page says malicious URL protection is available for all Teams users as baseline protection and doesn't require an additional licence.
impact: High. It is a tenant-wide change to default behaviour: any user who sends or receives a flagged link in a chat, channel or meeting conversation sees a warning.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; controls[1]; Cost and licensing; Governance guidance; Open questions / availability: Government-cloud administrators gain the Security detections report and should run, review and export it, with its government availability treated as an open question. | Found: | Report | Public | GCC | GCCH | DoD | What's measured? | | Security detections report | Yes | No | No | No | | Fix: Add to controls[1].note and its rendered note: 'The Security detections report is available in Public cloud, not GCC, GCC High or DoD.' Remove the report-benefit sentence from Why it matters, the report-review activity from Cost and licensing, and the run, review and export report bullets from Governance guidance. Replace the first Open questions bullet with: 'Microsoft lists the Security detections report as unavailable in GCC, GCC High and DoD.' Cite https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference for this qualification. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference
-->
