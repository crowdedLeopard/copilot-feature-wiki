---
title: "Microsoft Teams: users can report suspicious external users while blocking them"
slug: "microsoft-teams-report-external-users-for-security-concerns-in-teams"
roadmapId: 560547
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users can tick Report this person when they block an external user; reports appear in the Teams admin center. The messaging policy setting is on by default, so name who triages the reports and brief users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Learn describes Teams security reporting in organisations with Defender for Office 365 Plan 2 or Defender XDR (the Defender page says Plan 1 or Plan 2, or XDR). Plan 2 is included in subscriptions such as Microsoft 365 E5 or bought as an add-on. No licence is named for external-user reports on their own."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","threat-detection","admin-controls","defender-for-office-365","impersonation","privacy","policy","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 560547"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560547"
    kind: "roadmap"
  - title: "End user reporting for Security"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    kind: "learn"
  - title: "User reported security submissions report in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal"
    kind: "learn"
  - title: "Privacy and data handling for security reports in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/security-report-privacy"
    kind: "learn"
  - title: "User reported settings in Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 overview"
    url: "https://learn.microsoft.com/defender-office-365/mdo-about"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "learn"
  - title: "Whether users can report external users (and messages) as a security concern (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Which external users are blocked from chatting with anyone in the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-report-a-message-or-an-external-user-for-security-concern-in-gov-clouds","microsoft-teams-report-a-security-concern-in-meetings","microsoft-teams-report-suspicious-guest-invitations","microsoft-teams-security-detection-report-in-teams-admin-center","microsoft-teams-voice-phishing-detection-for-external-calls"]
controls:
  - governs: "Whether users can report external users (and messages) as a security concern"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Report a security concern"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-security"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowSecurityEndUserReporting $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps"
    note: "On by default. Global Administrator or Teams Administrator. In the new experience, go to Settings & policies."
  - governs: "Which external users are blocked from chatting with anyone in the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Block specific users from communicating with people in my organization > Block a user"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers @(\"<email or MRI>\")"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration?view=teams-ps"
    note: "Off by default; maximum 200 users. The list takes effect only with -BlockExternalAccessUserAccess $true."
  - governs: "Where admins review and export reports of external users"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Analytics & reports > Protection reports > View reports > Report > User reported security submissions"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal"
    api: null
    note: "Choose the User report category. Several fields, including the reported user ID (MRI), appear only in the CSV export."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-07-14T22:41:38"
changes:
  - date: "2026-11-29"
    note: "New briefing: users can report external users while blocking them; covers the on-by-default messaging policy setting, the admin report and the admin blocked users list."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "cd6b536cdc78138e7667922a911ca5d8"
---

## What's changing

Teams users can report a suspicious external user as a security concern at the moment they block that person. Microsoft Learn's page [End user reporting for Security](https://learn.microsoft.com/microsoftteams/end-user-reporting-security) gives two routes: from an external chat request (select **Block**, **Delete** or **Leave**, follow the prompt to block, then tick **Report this person**), or from the user's profile card (**Block contact**, then **Report this person**). Learn says to use this when you want to report the sender rather than a specific message.

The setting that allows it, **Report a security concern** in the Teams messaging policy, is 'On' by default according to the same page, so users get the option without an admin doing anything. The same setting also governs reporting of chat and channel messages.

Reports arrive in the Teams admin center in the **User reported security submissions** report, under the **User** category, and can be exported to CSV ([Learn](https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal)). Learn states that user reporting of external users is not yet supported in Microsoft Defender, so these reports do not reach the Defender **Submissions** page.

The roadmap item's status is Launched, with a target of June CY2026, in the General Availability and Targeted Release phases, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS and Mac.

## Why it matters

Users are often the first to see an impersonation attempt or a phishing chat request from another tenant. This feature turns a private block into a signal the security team can see, with the reported user's Microsoft Resource Identifier (MRI), tenant ID and domain in the export, which Learn says admins can use to block that user on the **External access** page. A personal block protects one user; an admin block protects the organisation.

Because the policy setting is on by default, reports start arriving whether or not anyone is watching. If nobody owns the report, users who report a suspicious contact get no follow-up and the same sender can keep contacting colleagues. Decide who reviews the **User** reports and how often before relying on the feature.

## Risk assessment

**Data exposure**
- The exported CSV for the **User** category includes the reported user's name and email address if available, MRI, tenant ID and domain, the conversation ID and name, the reporter's identity and any reporter comments ([Learn](https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal)). Limit who can open the Teams admin center report.
- Learn's privacy page says report data is shared with Microsoft for threat analysis and service protection, and that authorised administrators might see the reporter's identity ([Privacy and data handling](https://learn.microsoft.com/microsoftteams/security-report-privacy)).

**Security & identity**
- The person reported is not informed, according to the privacy page, so a report does not tip off a suspected attacker.
- A report does not block the user for the organisation. Admin blocking is a separate list (**Block specific users from communicating with people in my organization**), which Learn says is turned off by default and holds a maximum of 200 users.

**Autonomy & actions**
- Reporting is started by a user. Learn describes admins reviewing the reports and using the reported user's MRI to block that user on the **External access** page, so blocking for the organisation is an admin decision.

**Change & support**
- External-user reports are visible only in the Teams admin center report today, because Learn says Defender does not yet support them. Security teams that work from the Defender **Submissions** page will not see them there.
- Expect questions from users about what happens after they tick **Report this person**; Learn documents no feedback to the reporter.

## Cost and licensing

Learn's feature page opens by describing reporting "in organizations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR" ([End user reporting for Security](https://learn.microsoft.com/microsoftteams/end-user-reporting-security)). The Defender page [User reported settings in Microsoft Teams](https://learn.microsoft.com/defender-office-365/submissions-teams) lists Defender for Office 365 Plan 1 or Plan 2, or Defender XDR, for reporting messages, calls and meetings. The prerequisites on the admin center report page name no licence, only that **Report a security concern** is on in the user's messaging policy.

According to the [Defender for Office 365 overview](https://learn.microsoft.com/defender-office-365/mdo-about), Plan 2 is included in some enterprise subscriptions (for example, Microsoft 365 A5/E5/G5) and Defender for Office 365 is also available as an add-on subscription.

No meter is documented for this feature at the time of writing (November 2026). A licence requirement specific to reporting external users is not yet published. The indirect cost is admin time to triage the **User** report and to brief users.

## Scope

- **Users:** anyone assigned a messaging policy with **Report a security concern** turned on, which is the default.
- **Who configures:** the Defender page says Global Administrator or Teams Administrator is needed to view or configure user reporting in the Teams admin center.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists. US Government clouds have a [separate roadmap item](/features/microsoft-teams-report-a-message-or-an-external-user-for-security-concern-in-gov-clouds/).
- **Platforms:** the roadmap lists Android, Desktop, iOS and Mac. The Defender page lists the iOS and Android apps as supporting reporting of messages only; it does not mention external-user reporting.
- **Entry points:** external chat requests and profile cards, as part of blocking.

## Governance guidance

### Before rollout
- Check the **Report a security concern** setting in each messaging policy in the Teams admin center and decide whether any group should not have it.
- Name an owner in the security or Teams team for the **User** category of the User reported security submissions report, and set a review frequency.
- Agree when a reported user is added to the organisation's blocked users list under **Users > External access**, and who approves it.

### At rollout
- Tell users that ticking **Report this person** while blocking sends the report to IT and to Microsoft, and that the person reported is not told.
- Brief the help desk that external-user reports appear in the Teams admin center, not on the Defender **Submissions** page.

### After rollout
- Run the User reported security submissions report for the **User** category and export the CSV to get each reported user's MRI.
- Add confirmed malicious users to the blocked users list with **Block a user** or `Set-CsTeamsExternalAccessConfiguration -BlockedUsers`, and turn the list on if it is off.
- Watch the blocked users list against its 200-user maximum, and block the domain instead where many reports come from one tenant.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can report external users (and messages) as a security concern</strong><br><small>User</small><br><small class="controls__note">On by default. Global Administrator or Teams Administrator. In the new experience, go to Settings &amp; policies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Report a security concern <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowSecurityEndUserReporting $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external users are blocked from chatting with anyone in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Off by default; maximum 200 users. The list takes effect only with -BlockExternalAccessUserAccess $true.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Block specific users from communicating with people in my organization › Block a user <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers @(&quot;&lt;email or MRI&gt;&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Where admins review and export reports of external users</strong><br><small>Tenant</small><br><small class="controls__note">Choose the User report category. Several fields, including the reported user ID (MRI), appear only in the CSV export.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Analytics &amp; reports › Protection reports › View reports › Report › User reported security submissions <a href="https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Report a security concern** is one messaging policy setting for both messages and external users; Learn documents no separate switch for external-user reports at the time of writing (November 2026). In the new Teams admin center experience, messaging policies sit under **Settings & policies**. Learn's Defender-side toggle for Teams reporting does not apply here, because Defender does not yet support external-user reports. The blocked users list only takes effect when `-BlockExternalAccessUserAccess` is `$true`; the list accepts an email address or an MRI, which matches the **Reported user ID** field in the report export.

## Open questions

- Does reporting external users need a Defender for Office 365 or Defender XDR licence, given that the report's prerequisites name only the messaging policy setting? Watch the End user reporting for Security page.
- When will external-user reports reach the Defender **Submissions** page and its alert policies? Watch Message center and the Defender page for Teams reporting.
- Is **Report this person** available in the iOS and Android apps, which the roadmap lists but the Defender page describes as messages only?
- How long are external-user reports kept, by Microsoft and in the Teams admin center report? The privacy page says only "as long as necessary".
- Will Microsoft publish an API to export these reports to a SIEM rather than by CSV?

<!-- rationale
risk: Low. Users report external contacts they are already blocking, and the reports go to a Teams admin center report and to Microsoft for threat analysis; nothing is blocked tenant-wide until an admin acts.
cost: Low. Learn frames Teams security reporting for organisations with Defender for Office 365 Plan 2 or Defender XDR; no separate charge for reporting external users is published. The visible cost is admin time to triage reports.
impact: Medium. Users who block an external contact see a new Report this person option, and Teams or security admins get a new queue of reports to review.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: licensing.model / licensing: The licensing model for external-user reporting is mixed. | Found: Searched: Teams report external users security concern license licensing price meter Defender; Microsoft Teams each user must Teams license use Teams. Read end-user-reporting-security, end-user-reported-security-signal, submissions-teams, mdo-about and user-access; none establishes mixed entitlement | Fix: Set licensing.model to included for the underlying Microsoft Teams licence. Begin the notes and Cost and licensing with: 'Each user in the organisation needs a Teams licence to use Teams, except for joining meetings anonymously (https://learn.microsoft.com/microsoftteams/user-access). A licence requirement specific to external-user reporting is not yet published.' Keep the Defender passages explicitly as background about message, call and meeting reporting, not an established mixed entitlement for this feature; cite the Teams licensing page.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; controls[0].note; Governance controls; Governance guidance / admin-path: Messaging policies > policy > Report a security concern reaches the control, with Settings & policies used in the new experience. | Found: In the left navigation, select Messaging policies. Select a policy. Turn on the setting: Report a security concern. To access this policy in the new experience, go to Settings & policies. | Fix: Keep the cited legacy path, but replace the new-experience note with 'New experience: Settings & policies > Custom policies for users & groups > Messaging > policy > Report a security concern.' The other cited page, https://learn.microsoft.com/defender-office-365/submissions-teams, documents that route and alternatively the Global (Org-wide) default settings tab. | Source: https://learn.microsoft.com/microsoftteams/end-user-reporting-security
- [supported, minor] controls[2].ui / admin-path: Analytics & reports > Protection reports > View reports > Report > User reported security submissions reaches the report. | Found: In the left navigation of the Teams admin center, go to Analytics & reports > Protection reports. On the View reports tab, under Report, select User reported security submissions. | Fix: Extend controls[2].ui.path to 'Analytics & reports > Protection reports > View reports > Report > User reported security submissions > Report category > User > Date range > Run report', as documented at https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal. The existing route stops on the correct page before running the external-user report. | Source: https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist tells readers to block a domain, but the controls table contains no domain-blocking row. | Found: Watch the blocked users list against its 200-user maximum, and block the domain instead where many reports come from one tenant. The table has reporting policy, blocked users and report review rows only. | Fix: Remove ', and block the domain instead where many reports come from one tenant' from the After rollout bullet; that checklist control has no table row.
- [contradicted, minor] Governance controls; controls / consistency: The prose asserts absence of a separate external-user reporting switch, but no both-null row represents that absence. | Found: Learn documents no separate switch for external-user reports at the time of writing (November 2026). The controls table contains no both-null row for an external-user-only switch. | Fix: Remove '; Learn documents no separate switch for external-user reports at the time of writing (November 2026)' from Governance controls. Keep the supported statement that Report a security concern is one messaging-policy setting for messages and external users.
-->
