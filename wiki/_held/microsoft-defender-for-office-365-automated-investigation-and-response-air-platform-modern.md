---
title: "Defender for Office 365: faster AIR platform behind the user submission playbook"
slug: "microsoft-defender-for-office-365-automated-investigation-and-response-air-platform-modern"
roadmapId: 503108
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "Microsoft has rebuilt the automated investigation and response (AIR) platform so the playbook that investigates user-reported phishing reaches verdicts faster. Microsoft has not stated how tenants adopt the modernised platform."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "AIR requires Microsoft Defender for Office 365 Plan 2, which Microsoft describes as included in Microsoft 365 licences like E5 or available as a standalone subscription. No separate licence or price for the modernised platform is published."
audiences: ["security","m365-admin"]
tags: ["defender-for-office-365","automated-investigation-and-response","user-reported-messages","alert-policies","admin-submissions","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 503108"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503108"
    kind: "roadmap"
  - title: "Automated investigation and response (AIR) in Microsoft Defender for Office 365 Plan 2"
    url: "https://learn.microsoft.com/defender-office-365/air-about"
    kind: "learn"
  - title: "Automated investigation and response (AIR) examples in Microsoft Defender for Office 365 Plan 2"
    url: "https://learn.microsoft.com/defender-office-365/air-examples"
    kind: "learn"
  - title: "Alert policies in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-xdr/alert-policies"
    kind: "learn"
  - title: "Automated remediation in Automated investigation and response (AIR)"
    url: "https://learn.microsoft.com/defender-office-365/air-auto-remediation"
    kind: "learn"
  - title: "Automatic user notifications for user reported phishing results in AIR"
    url: "https://learn.microsoft.com/defender-office-365/air-user-automatic-feedback-response"
    kind: "learn"
  - title: "User reported settings"
    url: "https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 permissions in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    kind: "learn"
  - title: "Unified RBAC permissions for Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/defender-office-365-unified-rbac-permissions"
    kind: "learn"
  - title: "Set-ReportSubmissionPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-reportsubmissionpolicy"
    kind: "docs"
  - title: "Set-ProtectionAlert"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-protectionalert"
    kind: "docs"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "docs"
videos: []
related: ["microsoft-defender-for-office-365-auto-remediation-of-malicious-similarity-clusters-in-air","microsoft-defender-for-office-365-agentic-ai-phish-submission-analysis-and-response","microsoft-defender-for-office-365-localized-default-mark-and-notify-email-template","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge"]
controls:
  - governs: "Whether the Email reported by user as malware or phish alert, which launches the playbook, is on"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Alert policy > policy"
      docs: "https://learn.microsoft.com/defender-xdr/alert-policies"
    api: null
    note: "On by default. AIR isn't triggered when this alert is disabled or replaced by a custom alert. Set-ProtectionAlert can't edit default alert policies."
  - governs: "Which malicious message cluster types AIR soft deletes without SecOps approval"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > MDO automation settings > Message clusters > Multiple similar attributes"
      docs: "https://learn.microsoft.com/defender-office-365/air-auto-remediation"
    api: null
    note: "Message clusters also offers Similar files and Similar URLs. Soft delete is the only remediation action. Clusters larger than 10,000 messages stay as Pending action."
  - governs: "Automatic result emails to users from automated investigation (Plan 2)"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > User reported settings > Email notifications > Results email > Automatically email users the results of the investigation"
      docs: "https://learn.microsoft.com/defender-office-365/air-user-automatic-feedback-response"
    api: null
    note: "Choose Phishing or malware, Spam and No threats found. The cmdlet reference lists the AIR notification parameters as reserved for internal Microsoft use."
  - governs: "Which legacy Email & collaboration role groups hold Search and Purge, one requirement for approving AIR actions"
    scope: "group"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Email & collaboration roles > Roles > role group > Edit role group > Choose members > Edit > Add"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-portal-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity <role group> -Member <security principal>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Legacy model; not for new Plan 2 organisations on Unified RBAC. Approving also requires membership in Organization Management, Security Administrator, Security Operator, Security Reader or Global Reader."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-02-24T16:30:56"
changes:
  - date: "2026-12-02"
    note: "New briefing: the launched AIR platform modernisation for the user submission playbook, with the alert policy, automated remediation, result email and approval controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: default state is now Not stated, as Microsoft has not said how tenants adopt the modernised platform; legacy approval permissions now include the required role-group membership; noted the Unified RBAC reference's differing permissions; removed two monitoring steps."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 73
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "7d5c500b27c5a618a107876860e19990"
---

## What's changing

Microsoft has modernised the platform behind automated investigation and response (AIR) in Microsoft Defender for Office 365 so that the user submission playbook, the automated investigation that runs when a user reports a message, delivers quicker verdicts and faster resolutions. The roadmap item gives the aim as "increased scalability and speed of AIR investigations". Microsoft Learn does not describe the modernisation itself at the time of writing (December 2026), so what is said here about the change is the roadmap's description; what Learn documents is the playbook it speeds up.

That playbook needs no admin action to run. When a user reports a message with the built-in **Report** button in Outlook, the **Email reported by user as malware or phish** alert policy raises an alert that automatically launches the investigation playbook; the alert policy is on by default. The playbook assesses the threat type, the sender, the sending infrastructure, similar messages in the tenant and links to known campaigns. It automatically resolves submissions where no action is needed and, for the rest, gives the security operations (SecOps) team recommended actions. By default those remediation actions require SecOps approval.

The roadmap item lists the change as Launched and in General Availability, with a target of October CY2025, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft has published no figures for how much faster verdicts now arrive.

## Why it matters

For a SecOps team this is about queue time. Expect user-reported messages that AIR finds harmless to be closed sooner, and malicious findings to reach the Action center sooner for approval. Where an admin has opted message cluster types into automated remediation, the soft deletes AIR makes without approval will also follow a report sooner, so the choice of cluster types matters a little more than it did.

Users notice only through the result email. Where **Automatically email users the results of the investigation** is selected, the reporter is emailed based on the AIR verdict (for high confidence phishing or malware, only once the message has been remediated), so expect those emails to arrive sooner. Learn documents automatic execution of the existing playbook when its alert policy is enabled; it does not describe adoption of the modernised platform. The roadmap item describes no setting to adopt or refuse the new platform.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes speed and scale, not new data that the playbook reads or new places it sends reported messages.

**Security & identity**
- No change to who can act on findings. Starting an investigation or approving its recommended actions needs **Email & collaboration advanced actions (manage)** under Microsoft Defender XDR Unified RBAC. Under legacy Email & collaboration permissions, starting investigations or approving or rejecting actions requires membership in Organization Management, Security Administrator, Security Operator, Security Reader or Global Reader, together with **Search and Purge** (see the controls table).

**Autonomy & actions**
- The playbook closes submissions where no action is needed by itself, so faster verdicts mean those close with less time for an analyst to see them first. Investigation details stay on the **Investigations** page after it closes.
- Remediation actions wait for SecOps approval by default. Cluster types selected under **MDO automation settings** are soft deleted without approval; check that selection before assuming every deletion is reviewed.

**Change & support**
- AIR isn't triggered when the **Email reported by user as malware or phish** alert is disabled or replaced by a custom alert, so a tenant that has done either sees no difference from this change.
- Reporters with automatic result emails turned on may get their result sooner; no new user communication is needed.

## Cost and licensing

**Licence.** The AIR overview page states that to use AIR "you must have Microsoft Defender for Office 365 Plan 2 licenses", and describes Plan 2 as included in Microsoft 365 licences like E5 or as a standalone subscription. The **Email reported by user as malware or phish** alert policy is also available with E3/G3, Microsoft 365 Business Premium and the Defender for Office 365 Plan 1 add-on, but the alert policy table says it triggers AIR for Defender for Office 365 Plan 2, E5 and G5 customers.

**Meter.** The AIR overview page names a licence and no meter. Microsoft publishes no separate licence, price or meter for the modernised platform at the time of writing (December 2026).

**Indirect cost.** SecOps time to review the automation settings in the controls table.

## Scope

- **Licences:** organisations with Microsoft Defender for Office 365 Plan 2 (included in licences like E5, or standalone). Reports come from the built-in **Report** button in Outlook or the Report Message and Report Phishing add-ins.
- **Roles:** setting up AIR features needs the **Organization Management** or **Security Administrator** role groups, or the Microsoft Entra **Global Administrator** or **Security Administrator** roles.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them. In US Government organisations the only value for **Send reported items to** is **My reporting mailbox only**.
- **Platforms:** Web (Microsoft Defender portal).
- **Prerequisites:** AIR requires audit logging to be turned on (it is on by default), and the **Email reported by user as malware or phish** alert policy must be enabled.

## Governance guidance

### Before rollout
- Confirm that the **Email reported by user as malware or phish** alert policy is on under Email & collaboration > Policies & rules > Alert policy; without it the user submission playbook does not run.
- Check which message cluster types are selected under Settings > Email & collaboration > MDO automation settings, because AIR soft deletes those without SecOps approval.

### At rollout
- Decide whether to select **Automatically email users the results of the investigation** under User reported settings, and for which verdicts, now that verdicts are meant to arrive sooner.
- Review the membership of role groups that hold the **Search and Purge** role. Under legacy Email & collaboration permissions, approving or rejecting the playbook's recommended actions requires **Search and Purge** together with membership in Organization Management, Security Administrator, Security Operator, Security Reader or Global Reader.

### After rollout
No after-rollout step is specific to this change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Email reported by user as malware or phish alert, which launches the playbook, is on</strong><br><small>Tenant</small><br><small class="controls__note">On by default. AIR isn't triggered when this alert is disabled or replaced by a custom alert. Set-ProtectionAlert can't edit default alert policies.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Alert policy › policy <a href="https://learn.microsoft.com/defender-xdr/alert-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which malicious message cluster types AIR soft deletes without SecOps approval</strong><br><small>Tenant</small><br><small class="controls__note">Message clusters also offers Similar files and Similar URLs. Soft delete is the only remediation action. Clusters larger than 10,000 messages stay as Pending action.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › MDO automation settings › Message clusters › Multiple similar attributes <a href="https://learn.microsoft.com/defender-office-365/air-auto-remediation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Automatic result emails to users from automated investigation (Plan 2)</strong><br><small>Tenant</small><br><small class="controls__note">Choose Phishing or malware, Spam and No threats found. The cmdlet reference lists the AIR notification parameters as reserved for internal Microsoft use.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › User reported settings › Email notifications › Results email › Automatically email users the results of the investigation <a href="https://learn.microsoft.com/defender-office-365/air-user-automatic-feedback-response" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which legacy Email &amp; collaboration role groups hold Search and Purge, one requirement for approving AIR actions</strong><br><small>Group</small><br><small class="controls__note">Legacy model; not for new Plan 2 organisations on Unified RBAC. Approving also requires membership in Organization Management, Security Administrator, Security Operator, Security Reader or Global Reader.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members › Edit › Add <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- None of these controls is specific to the modernised platform; they govern AIR and the user submission playbook as a whole.
- Default alert policies can be turned off or on, with notification recipients and a daily notification limit, but their other settings can't be edited. The **Set-ProtectionAlert** cmdlet can't edit default alert policies.
- The **Set-ReportSubmissionPolicy** reference lists its AIR notification parameters (such as **NotificationsForSubmissionAirInvestigationsEnabled**) as reserved for internal Microsoft use, so the result email is set in the portal.
- Microsoft Defender XDR Unified RBAC is the default permission model for new Defender for Office 365 Plan 2 organisations from July 2026, and the legacy Email & collaboration roles aren't available to them, as the [Unified RBAC permissions reference](https://learn.microsoft.com/defender-office-365/defender-office-365-unified-rbac-permissions) states. There, approving AIR actions needs **Security operations/Security data/Email & collaboration advanced actions (manage)**, as the [AIR overview page](https://learn.microsoft.com/defender-office-365/air-about) lists it. Microsoft's Unified RBAC reference instead lists **Alerts (manage)** for starting investigations and **Response (manage)** for approving AIR actions; the two Learn pages disagree.
- Built-in alert tuning rules suppress alerts without affecting AIR investigations.

## Open questions

- How much faster are verdicts on the modernised platform, and will Microsoft publish typical times for the user submission playbook? Watch the AIR overview page on Microsoft Learn.
- Did the modernisation change which checks the playbook runs or which verdicts it can reach, or only its speed?
- Does the modernised platform also run the other AIR playbooks (zero-hour auto purge, user click alerts, investigations started from **Take action**), or only the user submission playbook?
- Can a tenant tell when its investigations moved to the modernised platform, for example from a Message center post?

<!-- rationale
risk: Low. The roadmap describes faster verdicts and resolutions for the existing playbook, not new data or actions; remediation actions still wait for SecOps approval by default unless an admin has opted cluster types into automated remediation.
cost: None. The user submission playbook is part of AIR, which comes with Microsoft Defender for Office 365 Plan 2; Microsoft publishes no separate licence or charge for the modernised platform.
impact: Low. Security operations teams notice quicker verdicts on reported messages; users who report phishing notice it only in the timing of result emails, where those are turned on.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].ui / admin-path: The Choose members > Edit > Add route controls which legacy role groups hold Search and Purge. | Found: To add or remove members in an Email & collaboration role group, perform the following steps: | Fix: Keep the membership-management route, but change controls[3].governs and the rendered row heading to 'Who belongs to legacy Email & collaboration role groups that hold Search and Purge, one requirement for approving AIR actions'. The cited page distinguishes adding members from assigning roles under Choose roles. | Source: https://learn.microsoft.com/defender-office-365/mdo-portal-permissions
- [contradicted, blocker] controls[3].api / command: Add-RoleGroupMember -Identity <role group> -Member <security principal> controls which role groups hold Search and Purge. | Found: Use the Add-RoleGroupMember cmdlet to add members to a management role group. | Fix: Keep the valid cmdlet and parameters, but change controls[3].governs and the rendered row heading to 'Who belongs to legacy Email & collaboration role groups that hold Search and Purge, one requirement for approving AIR actions'. This command adds a principal to an existing group; it does not assign Search and Purge to a group. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment; controls[1].governs; Governance guidance; rationale: risk / applicability: Selecting malicious cluster types for automated remediation lets AIR soft delete them without SecOps approval. | Found: After you select the cluster types to automatically remediate, the selected remediation action occurs without the need for SecOps approval. | Fix: Keep the claim and add: 'The general Defender XDR configuration page still says all email remediation actions await approval, unlike the AIR automated-remediation page.' Cite https://learn.microsoft.com/defender-xdr/m365d-configure-auto-investigation-response#review-your-security-and-alert-policies-in-office-365, which says 'no remediation actions are taken automatically for email and content'. | Source: https://learn.microsoft.com/defender-office-365/air-auto-remediation
- [supported, minor] Why it matters / behaviour: For high confidence phishing or malware, automatic result email follows remediation. | Found: For high confidence phishing or malware, the investigation might immediate close as Remediated if the message isn't found in the mailbox (the message was deleted). There's no pending investigation to close, so no email notification is sent to the user who reported the message. | Fix: Add to the result-email sentence: 'If the message was already deleted and the investigation immediately closes as Remediated, no result email is sent.' The same cited notification page documents this exception. | Source: https://learn.microsoft.com/defender-office-365/air-user-automatic-feedback-response
-->
