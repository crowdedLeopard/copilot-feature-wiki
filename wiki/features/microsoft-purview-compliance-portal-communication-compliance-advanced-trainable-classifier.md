---
title: "Microsoft Purview Communication Compliance: LLM-based classifiers that score hate, violence and other unsafe text by severity"
slug: "microsoft-purview-compliance-portal-communication-compliance-advanced-trainable-classifier"
roadmapId: 169212
topic: "governance"
products: ["Microsoft Purview"]
summary: "Communication Compliance policies can use Hate, Violence, Sexual and Self-harm classifiers built on large language models, with a severity score on each alert. Admins choose them in custom policies; reported Teams messages are scored automatically."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Communication Compliance in Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, Microsoft Purview Suite and the Insider Risk Management add-ons (Purview service description). Analysing Copilot prompts and responses needs the plans paired with Microsoft Copilot."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","communication-compliance","classifiers","content-moderation","teams","viva-engage","m365-copilot","privacy","role-groups","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 169212"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=169212"
    kind: "roadmap"
  - title: "Create and manage Communication Compliance policies"
    url: "https://learn.microsoft.com/purview/communication-compliance-policies"
    kind: "learn"
  - title: "Get started with Communication Compliance"
    url: "https://learn.microsoft.com/purview/communication-compliance-configure"
    kind: "learn"
  - title: "Assign permissions in Communication Compliance"
    url: "https://learn.microsoft.com/purview/communication-compliance-permissions"
    kind: "learn"
  - title: "Plan for Communication Compliance"
    url: "https://learn.microsoft.com/purview/communication-compliance-plan"
    kind: "learn"
  - title: "Communication Compliance"
    url: "https://learn.microsoft.com/purview/communication-compliance-solution-overview"
    kind: "learn"
  - title: "Learn about Communication Compliance"
    url: "https://learn.microsoft.com/purview/communication-compliance"
    kind: "learn"
  - title: "Microsoft Teams and Microsoft Purview Communication Compliance"
    url: "https://learn.microsoft.com/purview/communication-compliance-teams"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Supported Microsoft Security and Compliance resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-securityandcompliance-resources"
    kind: "learn"
  - title: "Turn auditing on or off"
    url: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    kind: "learn"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "New-SupervisoryReviewRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-supervisoryreviewrule?view=exchange-ps"
    kind: "learn"
videos: []
related: ["classifiers","role-groups","auditing","microsoft-purview-compliance-portal-communication-compliance-adaptive-policy-scope","microsoft-purview-compliance-portal-communication-compliance-alert-improvements"]
controls:
  - governs: "Which communications and users the Hate, Violence, Sexual and Self-harm classifiers evaluate"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Communication Compliance > Policies > Create policy > Custom policy > Name and describe your policy > Choose users and reviewers > Choose locations to detect communications > Choose conditions and review percentage > Conditions"
      docs: "https://learn.microsoft.com/purview/communication-compliance-configure"
    api: null
    note: "Or use the Detect inappropriate content template. Needs the Communication Compliance or Communication Compliance Admins role group. With admin units, an Admin units (preview) page comes before Choose users and reviewers."
  - governs: "Who can configure Communication Compliance policies and settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Role groups > role group > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/communication-compliance-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The same role groups decide who works alerts: Communication Compliance, Analysts and Investigators access alerts; Admins do not."
  - governs: "Whether analysts see pseudonyms instead of user names on alerts"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Communication Compliance > Settings > Communication Compliance > Privacy > Show anonymized versions of usernames"
      docs: "https://learn.microsoft.com/purview/communication-compliance-configure"
    api: null
    note: "Applies to all policies. Members of Communication Compliance Investigators always see user names."
  - governs: "Whether the unified audit log records activity for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Start recording user and admin activity"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    api:
      kind: "powershell"
      call: "Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    note: "Communication Compliance requires audit logs to show alerts and log remediation. Needs the Audit Logs role in Exchange Online."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-24T23:15:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: LLM-based Hate, Violence, Sexual and Self-harm classifiers in Communication Compliance, their licensing, limits and the portal controls that decide who is scanned and who sees results."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: default state now On, as reported Teams messages are scored automatically; action now Prepare; custom-policy path expanded; Learn's conflicting licensing, Global Administrator and policy-start statements added; Test your conditions step removed."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 88
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "0c189b543ec9840d39445086677b875b"
---

## What's changing

Microsoft Purview Communication Compliance (the Purview solution that checks employee messages against conduct and regulatory policies) adds content safety classifiers that run on large language models. The roadmap item describes them as detecting potential hate and violence and assigning severity scores to unsafe text across languages. Microsoft Learn lists four of them: **Hate**, **Sexual**, **Violence** and **Self-harm**, for Microsoft 365 Copilot, Teams and Viva Engage communications.

An administrator uses them as conditions in a Communication Compliance policy, either in a custom policy or through the **Detect inappropriate content** template, whose conditions are the Hate, Violence, Sexual and Self-harm classifiers for Teams and Viva Engage. When a classifier rates a message at severity 4 or higher, the message is shown as an alert and a **Severity** column is added to the **Alerts** dashboard, which investigators can sort and filter. The column stays empty for matches from other classifiers. The same classifiers also evaluate messages that users report from Teams chats through the built-in *User-reported messages* policy, which shows the classifier name and a severity value for each reported message they flag.

The policies page lists these limits: the classifiers do not evaluate attachments, OCR images or Teams meeting transcripts; they handle up to 10,000 characters per message; and the feedback loop for submitting misclassified items to Microsoft is not yet supported. The same page gives two different minimum lengths: messages of "three or more words" in its description and "five or more words" in its list of considerations.

The roadmap record shows the item as Launched, in General Availability, with a target of December CY2025, for the GCC, GCC High and DoD clouds on the web. Learn is not consistent on status: the Get started page still calls them "content safety classifiers (preview) for Microsoft Teams", while the policies page describes them for Microsoft 365 Copilot, Teams and Viva Engage without a preview label.

## Why it matters

For organisations that already run Communication Compliance for harassment or threats, this gives investigators a severity score to triage on, and the classifiers cover Microsoft 365 Copilot interactions as well as Teams and Viva Engage. The classifiers evaluate message text in Microsoft 365 Copilot, Teams and Viva Engage, subject to the documented message-length limits, so adding them to a policy is a decision about employee monitoring that HR, legal and, where they exist, works councils will want a say in.

If nobody acts, the documentation describes no change to existing administrator-created policies: the classifiers are conditions an administrator chooses when configuring a policy. The exception is the *User-reported messages* policy, which the [policies page](https://learn.microsoft.com/purview/communication-compliance-policies) says is implemented for an organisation when it purchases a licence that includes Communication Compliance. The [Teams integration page](https://learn.microsoft.com/purview/communication-compliance-teams#how-to-use-communication-compliance-in-microsoft-teams) instead says implementation follows creation of the first Communication Compliance policy. Messages users report from Teams are evaluated by these classifiers, so that policy's reviewers will see severity values without anyone configuring anything.

## Risk assessment

**Data exposure**
- The classifiers evaluate message text for every user in a policy's scope. Matches at severity 4 or higher become alerts that members of the *Communication Compliance*, *Communication Compliance Analysts* and *Communication Compliance Investigators* role groups can open. Policy scope, exclusions and reviewers decide who is covered and who reads the result.
- With **Show anonymized versions of usernames** turned on, analysts see a pseudonym; the planning page says members of *Communication Compliance Investigators* always see user names.

**Security & identity**
- The permissions table lets the *Communication Compliance Admins* role group configure policies and settings but not access alerts. Microsoft Entra Global Administrator and Compliance Administrator, and the Purview Organization Management and Compliance Administrator role groups, hold the same permissions as *Communication Compliance Admins*. The [Learn overview](https://learn.microsoft.com/purview/communication-compliance#workflow) instead says Global Administrators do not have access to Communication Compliance features by default, and points to the permissions page to enable them.

**Autonomy & actions**
- The classifiers score and raise alerts; they take no action on messages. Remediation, such as removing a Teams message, is an investigator's action, and Microsoft's overview says human reviewers must view a message before action is taken.

**Change & support**
- Expect false positives on a new model. The policies page says the feedback loop for submitting misclassified items to Microsoft isn't yet supported for these classifiers, so plan to tune through policy scope and conditions.
- Microsoft's overview says it receives no customer data or evaluations unless investigators consent to the **Report as Misclassified** action.
- Reviewers may confuse the classifier's **Severity** column with the alert policy's severity, which the policies page says defaults to medium for all Communication Compliance alerts.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Communication Compliance, with Teams chats, Viva Engage conversations and Exchange Online emails, as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Insider Risk Management, and Office 365 E5/A5/G5. Microsoft Copilot for Microsoft 365 prompt and response analysis is included only in the Microsoft 365 E5 + Microsoft Copilot and Microsoft 365 Purview Suite + Microsoft Copilot columns of that table. The [planning page](https://learn.microsoft.com/purview/communication-compliance-plan#scoped-users) gives a different licensing list: Microsoft Purview Suite, Office 365 Enterprise E3 with Advanced Compliance, or Office 365 Enterprise E5.

**Meter.** The Get started page requires pay-as-you-go billing for detecting risky interactions in non-Microsoft 365 AI data, and states there are no pay-as-you-go billing requirements or charges for Microsoft 365 Copilot data. The content safety classifiers support Microsoft 365 Copilot, Teams and Viva Engage only, so that meter is outside their scope.

**Not yet published.** The service description lists no separate line or price for the content safety classifiers at the time of writing (November 2026).

**Indirect cost.** Reviewer and investigator time on new alerts, and time with HR and legal agreeing scope.

## Scope

- **Users:** whoever an administrator places in a policy's scope (all users, selected users or groups, or adaptive scopes), plus anyone whose Teams message is reported through the User-reported messages policy.
- **Workloads:** Microsoft 365 Copilot, Teams and Viva Engage. Viva Engage must be in Native Mode for Communication Compliance policies to check its messages.
- **Roles:** *Communication Compliance* or *Communication Compliance Admins* to configure policies; *Communication Compliance Analysts* or *Investigators* to work alerts. An administrator whose role is scoped by admin units cannot create a policy from a template, only a custom policy.
- **Reviewers** must have mailboxes hosted on Exchange Online.
- **Clouds:** the roadmap record lists GCC, GCC High and DoD. Communication Compliance is available for tenants in regions supported by its Azure service dependencies.
- **Platform:** web (Microsoft Purview portal).

## Governance guidance

### Before rollout
- Confirm that users you plan to monitor hold one of the plans the Purview service description lists for Communication Compliance, and a Copilot-paired plan if Copilot interactions will be analysed.
- Agree with HR and legal which users a Hate or Violence policy covers, who reviews its alerts and what severity triggers escalation.
- Assign investigators to *Communication Compliance Investigators* and pseudonymised reviewers to *Communication Compliance Analysts* in the Purview role groups.
- Turn on **Show anonymized versions of usernames** if analysts should not see who is involved.
- Check that the unified audit log is recording, which Communication Compliance requires to show alerts and log remediation.

### At rollout
- Create a pilot policy from the **Detect inappropriate content** template, or a custom policy with the Hate and Violence conditions, scoped to a pilot group.
- Tell reviewers of the User-reported messages policy that reported Teams messages now carry a classifier name and severity value.

### After rollout
- Sort alerts by the **Severity** column and record how many high-severity alerts prove to be false positives before widening scope.
- Keep at least one user in *Communication Compliance* or *Communication Compliance Admins* so the solution never has no administrator.
- Re-check the policies page for the word-count minimum and the Get started page for the preview label.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which communications and users the Hate, Violence, Sexual and Self-harm classifiers evaluate</strong><br><small>Tenant</small><br><small class="controls__note">Or use the Detect inappropriate content template. Needs the Communication Compliance or Communication Compliance Admins role group. With admin units, an Admin units (preview) page comes before Choose users and reviewers.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Communication Compliance › Policies › Create policy › Custom policy › Name and describe your policy › Choose users and reviewers › Choose locations to detect communications › Choose conditions and review percentage › Conditions <a href="https://learn.microsoft.com/purview/communication-compliance-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Communication Compliance policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">The same role groups decide who works alerts: Communication Compliance, Analysts and Investigators access alerts; Admins do not.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Role groups › role group › Edit › Choose users <a href="https://learn.microsoft.com/purview/communication-compliance-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether analysts see pseudonyms instead of user names on alerts</strong><br><small>Tenant</small><br><small class="controls__note">Applies to all policies. Members of Communication Compliance Investigators always see user names.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Communication Compliance › Settings › Communication Compliance › Privacy › Show anonymized versions of usernames <a href="https://learn.microsoft.com/purview/communication-compliance-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the unified audit log records activity for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Communication Compliance requires audit logs to show alerts and log remediation. Needs the Audit Logs role in Exchange Online.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Start recording user and admin activity <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true</code> <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft states that PowerShell isn't supported for creating and managing Communication Compliance policies, so which classifiers a policy uses is set in the Microsoft Purview portal. The PowerShell reference nevertheless documents [New-SupervisoryReviewRule](https://learn.microsoft.com/powershell/module/exchangepowershell/new-supervisoryreviewrule?view=exchange-ps) for supervisory review rules; it does not document how to set these content safety classifiers. Microsoft Graph's Tenant Configuration Management reference lists *supervisoryReviewPolicy* and *supervisoryReviewRule* resource types (Supervision policies and rules, the rule with a string **Condition** parameter), but does not describe how the content safety classifiers are written in a condition.

The User-reported messages policy is separate from the policies you create: the policies page says you can only modify its assigned reviewers. Role group changes can take up to 30 minutes to apply. *Communication Compliance Admins* configure policies and privacy settings but do not access alerts; *Communication Compliance* holds both.

## Open questions

- What scale does the classifier severity use, and can the threshold of 4 that raises an alert be changed per policy? Watch the Communication Compliance policies page.
- Is the minimum message length three words or five? The policies page currently gives both.
- When will the Get started page drop the "preview" label, and do the Learn pages agree with the roadmap's General Availability for GCC, GCC High and DoD?
- Where are messages processed when these large-language-model classifiers evaluate them, relative to the tenant's data residency?
- When will the feedback loop for misclassified items be supported for these classifiers?

<!-- rationale
risk: Low. In administrator-created policies the classifiers do nothing until a Communication Compliance admin adds them; the one automatic use is scoring messages that users already report from Teams, which only that policy's reviewers see.
cost: Low. The classifiers sit inside Communication Compliance, which the Purview service description includes in Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5 and the Purview Suite; the cost to plan for is reviewer time on new alerts.
impact: Low. Communication Compliance admins, analysts and investigators see the new conditions and the Severity column.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] rationale: risk / role: Only the User-reported messages policy's reviewers see its scored messages. | Found: Communication Compliance role: Communication Compliance role can create policies for the organization and review policy matches for every policy. | Fix: Replace 'which only that policy's reviewers see' with 'which that policy's reviewers and users with the Communication Compliance role can review', as documented at https://learn.microsoft.com/purview/communication-compliance-solution-overview. | Source: https://learn.microsoft.com/purview/communication-compliance-solution-overview
-->
