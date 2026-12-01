---
title: "Microsoft Defender for Office 365: full Submissions experience in GCC, being removed from the roadmap"
slug: "microsoft-defender-for-office-365-full-submissions-experience-in-gcc"
roadmapId: 488097
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "Microsoft says this GCC Submissions item is no longer accurate and is removing it from the roadmap. GCC submissions keep their documented limits. No admin action is needed beyond telling the security team."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "unknown"
  notes: "Microsoft published no licensing for this withdrawn item. Defender for Office 365 in GCC requires Microsoft 365 GCC G5, Microsoft Defender Suite licences or standalone Defender for Office 365 licences."
audiences: ["security","m365-admin"]
tags: ["defender-for-office-365","admin-submissions","user-reported-messages","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 488097"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488097"
    kind: "roadmap"
  - title: "Use the Submissions page to submit suspected spam, phish, URLs, legitimate email getting blocked, and email attachments to Microsoft"
    url: "https://learn.microsoft.com/defender-office-365/submissions-admin"
    kind: "learn"
  - title: "User reported settings"
    url: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 for US government customers"
    url: "https://learn.microsoft.com/defender-office-365/mdo-gov"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 permissions in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    kind: "learn"
  - title: "Where user reported messages are sent (in GCC, the reporting mailbox only) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    kind: "learn"
  - title: "Who can use the Submissions page through Email & collaboration role group membership (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response","microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge"]
controls:
  - governs: "Where user reported messages are sent (in GCC, the reporting mailbox only)"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Reported item destinations > Send reported items to"
      docs: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    api:
      kind: "powershell"
      call: "Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    note: "In GCC, GCC High and DoD the only available value is My reporting mailbox only. The reporting mailbox address is set with further parameters on the same cmdlet."
  - governs: "Who can use the Submissions page through Email & collaboration role group membership"
    scope: "group"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members > Edit > Add"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity <role group> -Member <security principal>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Security Administrator or Security Reader role groups grant Submissions page access. Legacy model; not available for new Plan 2 organisations, which use Unified RBAC."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-08-26T22:50:58"
changes:
  - date: "2026-12-01"
    note: "New briefing: Microsoft is removing this GCC Submissions item from the roadmap; the page records the documented GCC submission limits and existing controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 45
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "521f16d8eb8070190d6c368182b64d0c"
---

## What's changing

Nothing is changing under this item: its roadmap description now says it "is no longer accurate" and that Microsoft is removing it from the roadmap. The item was titled "Full Submissions experience in GCC" and named Microsoft Defender for Office 365, but Microsoft never published a description of what the full experience would include.

What Microsoft Learn documents today for US Government organisations (GCC, GCC High and DoD) is a reduced form of submissions. Admins can submit email messages to Microsoft from the **Submissions** page (**Actions & submissions** > **Submissions** in the Microsoft Defender portal), but the messages are analysed for email authentication and policy hits only; payload reputation, detonation and grader analysis are not done, for compliance reasons, because data is not allowed to leave the organisation boundary. In the user reported settings, the only available destination for reported items in these clouds is **My reporting mailbox only**.

The roadmap record still shows the status as In development, with a General Availability target of July CY2026, for GCC on the web. The description, last modified in August 2026, says the item is being removed, and the record names no replacement item or date.

## Why it matters

Security teams in GCC tenants who were planning around fuller submission analysis (for example, Microsoft re-examining links and attachments, or human graders confirming a verdict) should not expect it from this item. In the wiki's view, the documented GCC behaviour is the one to plan on: a submission tells you whether authentication passed and which policy or override let the message in or blocked it, and the verdict on the payload remains your team's job.

Microsoft has not stated what, if anything, reaches tenants under this item, and no source says existing Submissions behaviour in GCC changes. Leaving it alone carries no new exposure.

## Risk assessment

**Data exposure**
- No change. Learn documents that in US Government organisations payload reputation, detonation and grader analysis are not done because data is not allowed to leave the organisation boundary, and nothing in this item alters that.

**Security & identity**
- No change to who can use the Submissions page: membership of the **Security Administrator** or **Security Reader** role groups, or the equivalent Microsoft Entra roles, still grants it (controls table, row 2).

**Autonomy & actions**
- No change: the item adds no automated action.

**Change & support**
- Analysts who read the roadmap title may still expect fuller analysis of GCC submissions. Tell them the item is being removed, so that reported phishing keeps being triaged from the reporting mailbox and the **User reported** tab rather than left for a Microsoft verdict.

## Cost and licensing

Microsoft published no licence, price or meter for this item, and is removing it from the roadmap.

For the product it belonged to, the [Defender for Office 365 for US Government page](https://learn.microsoft.com/defender-office-365/mdo-gov) states that Defender for Office 365 for GCC customers requires one of: Microsoft 365 GCC G5, Microsoft Defender Suite licences, or standalone Defender for Office 365 licences. The [Submissions page article](https://learn.microsoft.com/defender-office-365/submissions-admin) describes the page as available in Microsoft 365 organisations with Exchange Online mailboxes.

The only cost of this change is the time to brief the security operations team.

## Scope

- **Clouds:** GCC, as the roadmap record lists it. Learn's description of limited submission analysis applies to GCC, GCC High and DoD.
- **Portal:** GCC tenants use the Microsoft Defender portal at `security.microsoft.com`.
- **Roles:** Submissions page access comes from the **Security Administrator** or **Security Reader** role groups in Email & collaboration permissions, the same-named Microsoft Entra roles, or, where Defender XDR Unified role based access control (RBAC) is active for Defender for Office 365, **Security operations/Security data/Response (manage)** or **Security operations/Security data/Security data basics (read)**.
- **Platforms:** Web, as the record lists it.
- **Rollout:** none; the item is being removed from the roadmap.

## Governance guidance

### Before rollout
- Tell the GCC security operations team that roadmap item 488097 is being removed, so nobody waits on it for payload or grader analysis of submissions.
- Check **Settings > Email & collaboration > User reported settings** in the Defender portal: in GCC **Send reported items to** offers only **My reporting mailbox only**, so confirm the reporting mailbox is one the team monitors (row 1).

### At rollout
- Watch the Microsoft 365 roadmap and Message center for any replacement item covering Submissions in GCC before planning around one.

### After rollout
- Review who holds the **Security Administrator** and **Security Reader** role groups, since membership grants use of the Submissions page (row 2).
- Keep triaging user reported messages on the **User reported** tab of the Submissions page, where messages from the built-in Outlook **Report** button appear whatever **Send reported items to** is set to.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Where user reported messages are sent (in GCC, the reporting mailbox only)</strong><br><small>Tenant</small><br><small class="controls__note">In GCC, GCC High and DoD the only available value is My reporting mailbox only. The reporting mailbox address is set with further parameters on the same cmdlet.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Reported item destinations › Send reported items to <a href="https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can use the Submissions page through Email &amp; collaboration role group membership</strong><br><small>Group</small><br><small class="controls__note">Security Administrator or Security Reader role groups grant Submissions page access. Legacy model; not available for new Plan 2 organisations, which use Unified RBAC.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members › Edit › Add <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are existing controls over Submissions in GCC today, not controls for the withdrawn item. In US Government organisations the **Send reported items to** setting has one available value, **My reporting mailbox only**; the **Microsoft only** and **Microsoft and my reporting mailbox** options are unavailable there for compliance reasons. The Email & collaboration role groups are the legacy permission model: where Unified RBAC is active for Defender for Office 365, Submissions page access comes from the Unified RBAC permissions listed under Scope, and that setting affects the Defender portal only, not PowerShell.

## Open questions

- Will Microsoft publish a replacement roadmap item for submissions in GCC, and with what scope? Watch the Microsoft 365 roadmap and Message center.
- Will payload reputation, detonation or grader analysis become available in any form for GCC submissions, which Learn currently says are not done for compliance reasons? Watch the [Submissions page article](https://learn.microsoft.com/defender-office-365/submissions-admin).
- Which part of the item did Microsoft find "no longer accurate": the GCC scope, the feature set or the date? The roadmap description does not say.

<!-- rationale
risk: Low. Microsoft is removing the item from the roadmap, and no source says that today's Submissions behaviour in GCC changes.
cost: Low. Microsoft published no licence or meter for this item; the only cost is the time to tell the security team it is not coming.
impact: Low. Only security administrators in GCC tenants who were waiting for this item notice.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; rendered controls table / command: Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false configures the destination as My reporting mailbox only. | Found: **Microsoft reporting tools are available in Outlook, but reported messages are sent only to the reporting mailbox**: The ReportJunkToCustomizedAddress, ReportNotJunkToCustomizedAddress, and ReportPhishToCustomizedAddress parameter values are $true. | Fix: Replace the call with 'Set-ReportSubmissionPolicy -Identity DefaultReportSubmissionPolicy -EnableReportToMicrosoft $false -EnableThirdPartyAddress $false -ReportJunkToCustomizedAddress $true -ReportNotJunkToCustomizedAddress $true -ReportPhishToCustomizedAddress $true'. Add to its note: 'For a reporting mailbox already configured with its report submission rule; setting EnableReportToMicrosoft alone does not ensure mailbox-only reporting remains enabled.' These destination-switch requirements and the existing-rule prerequisite are documented at https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox#use-powershell-to-modify-the-report-submission-policy-and-the-report-submission-rule and https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: Licensing is marked unknown because Microsoft has published no entitlement specific to the withdrawn item. | Found: Defender for Office 365 for US Government customers requires one of the following Microsoft volume licensing offers: | Fix: Set licensing.model to included to reflect the published parent-product entitlement. Retain the listed GCC product licence options and the narrower sentence 'Microsoft has published no licensing specific to this withdrawn item.' The product requirements are at https://learn.microsoft.com/defender-office-365/mdo-gov. | Source: https://learn.microsoft.com/defender-office-365/mdo-gov
-->
