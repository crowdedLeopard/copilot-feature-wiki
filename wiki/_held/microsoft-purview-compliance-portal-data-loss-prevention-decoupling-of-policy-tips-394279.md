---
title: "Microsoft Purview DLP: set policy tips and email notifications separately for SharePoint and OneDrive rules (Worldwide)"
slug: "microsoft-purview-compliance-portal-data-loss-prevention-decoupling-of-policy-tips-394279"
roadmapId: 394279
topic: "governance"
products: ["Microsoft Purview"]
summary: "Admins can configure policy tips and email notifications independently in DLP rules for SharePoint and OneDrive. Worldwide item, launched. Microsoft has not stated what happens to existing rules; review notification choices before changing them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Purview service description lists the licences that give users rights to DLP for Exchange Online, SharePoint Online and OneDrive for Business, for example Microsoft 365 E5/E3 and Office 365 E5/E3. A licence or price specific to this option is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","dlp","sharepoint","onedrive","powershell"]
sources:
  - title: "Microsoft 365 Roadmap item 394279"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=394279"
    kind: "roadmap"
  - title: "Send email notifications and show policy tips for DLP policies"
    url: "https://learn.microsoft.com/purview/dlp-use-notifications-and-policy-tips"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Help prevent sharing sensitive items via SharePoint and OneDrive with external users"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external"
    kind: "learn"
  - title: "Create and deploy data loss prevention policies"
    url: "https://learn.microsoft.com/purview/dlp-create-deploy-policy"
    kind: "learn"
  - title: "Set-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
videos: []
related: ["microsoft-purview-compliance-portal-data-loss-prevention-decoupling-of-policy-tips-and-ema"]
controls:
  - governs: "Whether a SharePoint and OneDrive DLP rule shows a policy tip, sends an email notification, both or neither"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom > SharePoint sites > OneDrive accounts > Customize advanced DLP rules > Create rule > User Notifications"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <rule> -NotifyUserType Email,PolicyTip"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    note: "Set User Notifications to On, then select Notify users in Office 365 services with a policy tip; the page documents this option, not the decoupled ones. NotifyUserType sets the notification type for a DLP rule."
  - governs: "Whether users can override a rule's block from Microsoft 365 services"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom > SharePoint sites > OneDrive accounts > Customize advanced DLP rules > Create rule > User overrides"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <rule> -NotifyAllowOverride WithJustification"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    note: "The setting is Allow override from M365 services. Learn states overrides are enabled only when the policy tip option is enabled. Reference values: FalsePositive, WithAcknowledgement (Exchange only), WithoutJustification, WithJustification."
confidence: "medium"
created: "2026-11-23"
updated: "2026-11-30"
roadmapModified: "2026-08-17T22:52:47"
changes:
  - date: "2026-11-23"
    note: "First briefing for the Worldwide roadmap item 394279: separate policy tip and email notification settings in DLP rules for SharePoint and OneDrive."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Correction: removed the unsupported claim about existing rules and users, expanded both portal paths to the full route on the Learn page, and dropped the checklist step on custom text."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Correction: both portal paths now give the full template route (Custom under Categories and under Regulations, then SharePoint sites and OneDrive accounts); noted the DLP policy reference's differing email trigger for external-sharing blocks; dropped the NotifyUserType caveat."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-11-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "7ca51c412f053ddfad2fa4c2cbb64b8a"
---

## What's changing

Microsoft Purview Data Loss Prevention (DLP) rules for SharePoint and OneDrive can now treat policy tips and email notifications as separate choices. The roadmap item states that, as of its writing, enabling email notifications also required policy tips to be enabled, and the reverse. With the change, an admin can configure none of them, only policy tips, only email notifications, or both.

A policy tip, for a document in a OneDrive account or SharePoint site, is the warning icon that appears on the item. An email notification is the message sent to the people the rule names. Microsoft Learn describes both as options set for each rule in a DLP policy.

The roadmap record gives status Launched, a target of July CY2026 and a preview date of February CY2026. Release phases are General Availability and Preview, the platform is Web and the cloud is Worldwide (Standard Multi-Tenant). Microsoft lists the same feature under roadmap id 396575 for GCC, GCC High and DoD (Launched, target August CY2026); that item has its own page at /features/microsoft-purview-compliance-portal-data-loss-prevention-decoupling-of-policy-tips-and-ema/.

The Learn pages read for this briefing describe policy tips and email notifications as options for each rule but do not describe the decoupled combinations or say what the option looks like in the portal. What follows about the four combinations is the roadmap's description.

## Why it matters

Rule authors can now match the notification to the audience: a visible warning on the file without an email, or an email without a tip on the item. That matters for teams that wanted one but had to accept both, and for any rule where tips or emails were left on only to satisfy the pairing.

Microsoft has not stated whether existing rules change when the option arrives, and no source says they do. Treat it as a choice to review rather than a deadline, and check the rules that notify users before relying on a particular combination, because the Learn pages describe behaviours that depend on policy tips (see Risk assessment).

## Risk assessment

**Data exposure**
- No new data access is described. A rule set to notify by policy tip only sends no email; a rule set to email only sends a message to the recipients the rule names. Learn states that notification emails are sent unprotected, so keep sensitive detail out of custom email text and tokens.

**Security & identity**
- Learn states that user overrides are enabled only when **Notify users in Office 365 services with a policy tip** is enabled. If a rule moves to email notifications only, confirm whether users can still override it; the pages read do not say how overrides behave in the decoupled design.

**Autonomy & actions**
- Learn lists actions, user notifications and user overrides as separate parts of a rule, and the roadmap item describes only a change to notifications. Confirm in a pilot that a rule set to neither tip nor email still applies its configured actions.

**Change & support**
- Learn states that only new content triggers an email notification and that editing existing content triggers policy tips but not email notifications. A rule changed to email only could therefore give users no notice when an existing file is edited; confirm this against the decoupled behaviour in a pilot. For the external-sharing rule configured to block only people outside your organization, Learn's [DLP policy reference](https://learn.microsoft.com/purview/dlp-policy-reference#blocking-and-notifications-in-sharepoint-in-microsoft-365-and-onedrive) instead says user notification emails are sent when a file is uploaded or sensitive information is added to the file. These pages disagree; test your rule.
- Email notifications go only to individual recipients, not to groups or distribution lists, so plan which people or roles receive them.

## Cost and licensing

Licence: Microsoft's Purview service description lists the licences that give a user rights to Data Loss Prevention for Exchange Online, SharePoint Online and OneDrive for Business: Microsoft 365 E5/A5/G5/E3/A3/G3, Microsoft 365 Business Premium, SharePoint Online Plan 2, OneDrive for Business (Plan 2), Exchange Online Plan 2, Office 365 E5/A5/G5/E3/A3/G3, and the Microsoft Purview Suite and related suites. This option is a setting inside those DLP rules.

Meter: the pages read describe no meter for policy tips or email notifications. A licence or price specific to the decoupled option is not yet published.

Indirect cost is admin time to review rules and to retest what users see, plus any user communication if a rule stops showing tips.

## Scope

The roadmap item covers DLP rules for SharePoint and OneDrive in the Microsoft Purview compliance portal, on the web, in the Worldwide (Standard Multi-Tenant) cloud. GCC, GCC High and DoD are listed on the separate roadmap item 396575.

The account that creates and deploys DLP policies must be a member of one of the role groups listed on Learn's page for creating and deploying DLP policies. Users need one of the licences listed under Cost and licensing for DLP on these workloads.

## Governance guidance

### Before rollout
- List the DLP rules scoped to SharePoint sites and OneDrive accounts that notify users, and note whether each sends a policy tip, an email or both.
- Check which rules rely on user overrides, because Learn ties **Allow override from M365 services** to the policy tip option.
- Decide per rule which of the four combinations fits and who should receive email notifications, using individual recipients.

### At rollout
- Change the notification type on one pilot rule and confirm in the Microsoft Purview portal what users see on a matching file and whether the email arrives.
- Test an edit to an existing file as well as a new file, since Learn says only new content triggers an email notification.

### After rollout
- Re-check that overrides still work where you expect them on rules that no longer show policy tips.
- Watch the Learn page and Message center for documentation of the decoupled options and update your rule standards when it appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a SharePoint and OneDrive DLP rule shows a policy tip, sends an email notification, both or neither</strong><br><small class="controls__note">Set User Notifications to On, then select Notify users in Office 365 services with a policy tip; the page documents this option, not the decoupled ones. NotifyUserType sets the notification type for a DLP rule.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Enterprise applications &amp; devices › Categories › Custom › Regulations › Custom › SharePoint sites › OneDrive accounts › Customize advanced DLP rules › Create rule › User Notifications <a href="https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;rule&gt; -NotifyUserType Email,PolicyTip</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can override a rule's block from Microsoft 365 services</strong><br><small class="controls__note">The setting is Allow override from M365 services. Learn states overrides are enabled only when the policy tip option is enabled. Reference values: FalsePositive, WithAcknowledgement (Exchange only), WithoutJustification, WithJustification.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Enterprise applications &amp; devices › Categories › Custom › Regulations › Custom › SharePoint sites › OneDrive accounts › Customize advanced DLP rules › Create rule › User overrides <a href="https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;rule&gt; -NotifyAllowOverride WithJustification</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The notification controls are set per rule, so changing a policy's rules one at a time is the unit of work. The PowerShell reference describes the NotifyUserType parameter as the type of notification used for a rule and lists NotSet, Email, PolicyTip and Email,PolicyTip as values.

User overrides are a separate section of the rule. Learn states they are enabled only when the policy tip option is enabled. Email notification recipients are individuals only. The role needed is a member of a role group listed on the create-and-deploy page.

## Open questions

- What happens to existing SharePoint and OneDrive rules when the option arrives: do rules that have both enabled keep both? Microsoft has not stated a default; watch the Learn page on email notifications and policy tips and Message center.
- How does the portal present the four combinations, and does the page for creating a rule document them? The pages read do not yet.
- Can users still override a rule that sends only email notifications, given that Learn ties overrides to the policy tip option?

<!-- rationale
risk: Low. The roadmap describes a change to how a rule notifies users, and no source says existing rules change; the default is not stated, so this is rated on today's behaviour continuing.
cost: Low. The only cost the sources show is admin time to review rules; the roadmap item and Learn publish no separate licence or meter for this option.
impact: Low. DLP rule authors have new notification choices; the effect on existing rules and their users is not stated.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: final paragraph / absence: The Learn pages read for the briefing do not describe the decoupled notification combinations. | Found: The NotifyUserType parameter specifies the type of notification that's used for the rule. Valid values are: NotSet; Email; PolicyTip; Email,PolicyTip | Fix: Replace the final paragraph's first sentence with: 'At the time of writing (November 2026), the portal walkthrough documents the policy-tip option but does not show the four decoupled choices; the PowerShell reference lists NotSet, Email, PolicyTip and Email,PolicyTip.' Keep both existing Learn citations. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / record: Separate roadmap item 396575 lists this decoupling feature for GCC, GCC High and DoD. | Found: 396575: "clouds": [ "GCC", "GCC High", "DoD" ]; "description": "...2) Only policy tips 3) Only Email Notifications 4) Both Email Notifications and Policy tips" | Fix: Add a roadmap source titled 'Microsoft 365 Roadmap item 396575' at https://www.microsoft.com/microsoft-365/roadmap?id=396575 for the government-cloud comparison.
- [supported, minor] controls[0].ui / admin-path: The printed Microsoft Purview portal route reaches the rule's User Notifications control. | Found: Select Custom from both the Categories list and the Regulations list. On the Define policy settings page, the Create or customize advanced DLP rules option should already be selected. Set the User Notifications toggle to On. | Fix: Expand the path to 'Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom > Assign admin units > Full directory > SharePoint sites > OneDrive accounts > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > Create rule > User Notifications'. These omitted pages/default selections are passed without a new choice in the cited walkthrough. Retain the note's policy-tip selection and its caveat about the walkthrough, at https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external. | Source: https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external
- [supported, minor] controls[1].ui / admin-path: The printed Microsoft Purview portal route reaches the rule's User overrides section. | Found: On the Define policy settings page, the Create or customize advanced DLP rules option should already be selected. Under User overrides, make sure that Allow override from M365 services is NOT selected. | Fix: Expand the path to 'Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom > Assign admin units > Full directory > SharePoint sites > OneDrive accounts > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > Create rule > User overrides > Allow override from M365 services'. The route passes omitted default pages and currently stops at the section holding the control; the full labels are on https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external. | Source: https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external
-->
