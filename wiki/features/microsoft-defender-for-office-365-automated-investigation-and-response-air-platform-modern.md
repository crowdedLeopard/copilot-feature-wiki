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
  - governs: "Membership of legacy Email & collaboration role groups holding Search and Purge, one requirement to approve AIR actions"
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
  - date: "2026-12-02"
    note: "Corrected: the role-group control now says it governs membership of legacy role groups that hold Search and Purge, not which groups hold it; noted that no result email is sent when an already-deleted message closes as Remediated."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 83
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4b7e789bc7f50bac9f6ff4c78e89ddfd"
---

## What's changing

Microsoft has modernised the platform behind automated investigation and response (AIR) in Microsoft Defender for Office 365 so that the user submission playbook, the automated investigation that runs when a user reports a message, delivers quicker verdicts and faster resolutions. The roadmap item gives the aim as "increased scalability and speed of AIR investigations". Microsoft Learn does not describe the modernisation itself at the time of writing (December 2026), so what is said here about the change is the roadmap's description; what Learn documents is the playbook it speeds up.

That playbook needs no admin action to run. When a user reports a message with the built-in **Report** button in Outlook, the **Email reported by user as malware or phish** alert policy raises an alert that automatically launches the investigation playbook; the alert policy is on by default. The playbook assesses the threat type, the sender, the sending infrastructure, similar messages in the tenant and links to known campaigns. It automatically resolves submissions where no action is needed and, for the rest, gives the security operations (SecOps) team recommended actions. By default those remediation actions require SecOps approval.

The roadmap item lists the change as Launched and in General Availability, with a target of October CY2025, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft has published no figures for how much faster verdicts now arrive.

## Why it matters

For a SecOps team this is about queue time. Expect user-reported messages that AIR finds harmless to be closed sooner, and malicious findings to reach the Action center sooner for approval. Where an admin has opted message cluster types into automated remediation, the soft deletes AIR makes without approval will also follow a report sooner, so the choice of cluster types matters a little more than it did.

Users notice only through the result email. Where **Automatically email users the results of the investigation** is selected, the reporter is emailed based on the AIR verdict (for high confidence phishing or malware, only once the message has been remediated), so expect those emails to arrive sooner. If the message was already deleted and the investigation immediately closes as Remediated, no result email is sent. Learn documents automatic execution of the existing playbook when its alert policy is enabled; it does not describe adoption of the modernised platform. The roadmap item describes no setting to adopt or refuse the new platform.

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
<tr><td data-label="Control"><strong>Membership of legacy Email &amp; collaboration role groups holding Search and Purge, one requirement to approve AIR actions</strong><br><small>Group</small><br><small class="controls__note">Legacy model; not for new Plan 2 organisations on Unified RBAC. Approving also requires membership in Organization Management, Security Administrator, Security Operator, Security Reader or Global Reader.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Email &amp; collaboration roles › Roles › role group › Edit role group › Choose members › Edit › Add <a href="https://learn.microsoft.com/defender-office-365/mdo-portal-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;security principal&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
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

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].governs; Why it matters; Risk assessment; Governance guidance / applicability: Selecting message cluster types opts the organisation into AIR remediation of those malicious clusters without SecOps approval. | Found: After you select the cluster types to automatically remediate, the selected remediation action occurs without the need for SecOps approval. | Fix: Add this qualification to the governance notes and cite https://learn.microsoft.com/defender-xdr/m365d-configure-auto-investigation-response: 'The Defender XDR configuration page instead says no remediation actions are taken automatically for email and content; the AIR automated remediation page explicitly documents opting selected malicious cluster types into remediation without SecOps approval.' | Source: https://learn.microsoft.com/defender-office-365/air-auto-remediation
- [supported, minor] controls[0].ui; Governance controls: row 1; Governance guidance: Before rollout / admin-path: Microsoft Defender portal > Email & collaboration > Policies & rules > Alert policy > policy reaches the default alert policy governing the playbook. | Found: under Email & collaboration select Policies & rules > Alert policy. ... You can turn off these policies (or back on again) | Fix: Keep the documented navigation but clarify its endpoint in controls[0].note: 'Open the Email reported by user as malware or phish policy and turn it off or back on there.' The path currently ends at the policy, before changing its enabled state; the cited page confirms this is where default policies can be toggled. | Source: https://learn.microsoft.com/defender-xdr/alert-policies
-->
