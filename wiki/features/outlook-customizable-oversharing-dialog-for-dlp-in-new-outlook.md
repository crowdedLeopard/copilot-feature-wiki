---
title: "Outlook: custom DLP oversharing dialog in new Outlook for Windows"
slug: "outlook-customizable-oversharing-dialog-for-dlp-in-new-outlook"
roadmapId: 498921
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook for Windows can show a Purview DLP oversharing dialog with an admin-written title, body, justification options and tokens. Nothing appears until a compliance admin enables it in a DLP rule; E5 users only."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The new Outlook policy tip reference says the oversharing dialog is available for E5 users, and the oversharing pop-ups guide says the pop-ups require a Microsoft 365 E5 subscription. No separate price or meter is published for the custom dialog."
audiences: ["compliance","security","m365-admin","change-adoption"]
tags: ["outlook","new-outlook","dlp","purview","sensitivity-labels","exchange","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 498921"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498921"
    kind: "roadmap"
  - title: "Data loss prevention policy tip reference for new Outlook for Windows"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook"
    kind: "learn"
  - title: "Get started with oversharing pop-ups in Outlook"
    url: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    kind: "learn"
  - title: "Data loss prevention policy tips reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-tips-reference"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Data loss prevention policy tip reference for Outlook for Microsoft 365"
    url: "https://learn.microsoft.com/purview/dlp-ol365-win32-policy-tips"
    kind: "learn"
  - title: "Set-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    kind: "learn"
  - title: "Whether new Outlook holds mail for DLP evaluation before send, and for how long (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig"
    kind: "learn"
videos: []
related: ["outlook-data-loss-prevention-dlp-policy-tips-and-override-in-outlook-for-mac","outlook-data-loss-prevention-dlp-policy-tips-and-override-for-outlook-mobile","outlook-purview-dlp-wait-on-send-support-for-mac","sensitivity-labels","role-groups"]
controls:
  - governs: "Whether a DLP rule shows its policy tip as an oversharing dialog, and the dialog's custom title, body and options"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > + Create policy > Custom > Custom > Exchange email > Create or customize advanced DLP rules > Create rule > User notifications > Policy tips > Show the policy tip as a dialog for the end user before send"
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity \"<Rule_name>\" -NotifyPolicyTipCustomDialog $content -NotifyPolicyTipDisplayOption Dialog"
      docs: "https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook"
    note: "Set per DLP rule; Custom is picked from the Categories, then Regulations list, and the admin unit scope is chosen first. $content is the UTF-8 JSON file. Learn shows the JSON upload option only as a screenshot."
  - governs: "Whether users may override the rule with a justification"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > + Create policy > Custom > Custom > Exchange email > Create or customize advanced DLP rules > Create rule > User notifications > Allow override from M365 services"
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -Name <DLP Rule Name> -Policy <DLP Policy Name> -NotifyAllowOverride \"WithJustification\""
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    note: "WithJustification enables the justification radio buttons; WithoutJustification disables them. Block conditions still block whatever the policy tip setting."
  - governs: "Whether new Outlook holds mail for DLP evaluation before send, and for how long"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -DLPWaitOnSendEnabled $true -DLPWaitOnSendTimeout <seconds>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig"
    note: "Exchange Online organisation setting. Microsoft says the new Outlook wait-to-send experience is controlled solely through these two parameters."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-12-02"
    note: "New briefing: custom DLP oversharing dialog in new Outlook for Windows, with the rule, override and wait-on-send controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 96
  confirmed: 95
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "18a44958bdcd603c060041c34fd4e35a"
---

## What's changing

New Outlook for Windows now shows a customised oversharing dialog when a Microsoft Purview Data Loss Prevention (DLP) rule is set to use one. The oversharing dialog is a pop-up that warns, asks for a justification or blocks before the user sends an email that a DLP rule matches, for example one carrying a sensitivity label going to an untrusted domain.

Microsoft Learn's [policy tip reference for new Outlook for Windows](https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook) describes two forms. The **default** dialog uses the same text as the rule's policy tip and a fixed set of justification options. The **customised** dialog takes a JSON file, uploaded to the DLP rule, that sets the title (up to 75 characters), the body (up to 800 characters, with bold, italic, underline and line breaks), up to three justification options plus an optional free-text box, and up to 10 languages with one default. The body can include tokens that list the matched recipients (`%%MatchedRecipientsList%%`), sensitivity labels (`%%MatchedLabelName%%`) and attachments (`%%MatchedAttachmentName%%`). The text for the **Acknowledgement** and **False positive overrides** options is not customisable.

The roadmap item lists the feature as Launched and generally available, with a January CY2026 target, for the Desktop platform in Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

Organisations that already use custom oversharing dialogs in Outlook for Microsoft 365 (classic Outlook) can now give new Outlook users the same wording, naming the exact recipients, labels and attachments that triggered the rule and offering justification choices that match internal policy. That makes the prompt easier to act on and gives auditors justification text that maps to real business reasons.

Nothing changes for users until a compliance administrator enables the dialog in a DLP rule. The work is in writing and testing the JSON: a badly worded body or a loose justification list can teach users to click through. Because the JSON sits on the DLP rule and the classic Outlook reference documents the same parameter, test whether rules you already customised for classic Outlook now show that text to new Outlook users.

## Risk assessment

**Data exposure**
- The custom body can list the matched recipients, labels and attachment names back to the sender, so it shows the sender details of their own message rather than new data.

**Security & identity**
- Nothing new to report: the feature changes how a DLP rule's policy tip is shown to the sender.

**Autonomy & actions**
- Justification options let a user override a rule that allows overrides. When a user overrides a block on an email, Microsoft records the option chosen and any free text in the audit log and in the email's X-header. Whether override is allowed is set per rule (see the controls table).
- Microsoft states that if a rule's block conditions are met, the message is blocked regardless of how **Policy tips** is configured, so a custom dialog does not weaken a block.

**Change & support**
- Users may raise tickets about unfamiliar wording or about a dialog that appears in new Outlook but not elsewhere: the policy tips reference marks the default and customised dialog as not supported in Outlook on the web.
- Microsoft notes that offline evaluation for DLP isn't available for new Outlook.

## Cost and licensing

- **Licence:** the [new Outlook policy tip reference](https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook) says the oversharing dialog is available in DLP for new Outlook for E5 users, and the [oversharing pop-ups guide](https://learn.microsoft.com/purview/dlp-osp-get-started) says oversharing pop-ups require a Microsoft 365 E5 subscription. The same reference lists the sensitivity label and recipient conditions that typical oversharing rules use under "E5 and equivalent licenses"; E3 and equivalent licences cover only sensitive information type and "Content is shared from Microsoft 365" conditions.
- **Meter:** no meter or separate price is published for the custom dialog.
- **Indirect cost:** compliance team time to write, translate and test the JSON file in each language, and help desk time for users who meet the new dialog.

## Scope

- **Users:** E5 users of new Outlook for Windows whose mail matches a DLP rule scoped to the Exchange location with the dialog enabled. Microsoft states that features depend on licences and connected experience settings, and that connected experience must be turned on for the listed conditions to work.
- **Roles:** creating and deploying the policy needs membership of one of these role groups: Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as listed on the roadmap item.
- **Platforms:** Desktop (new Outlook for Windows). Outlook for Microsoft 365, Outlook for Android and iOS each have their own reference; Outlook on the web does not support the dialog.
- **Limits:** attachment conditions do not scan .msg, .eml or encrypted attachments.

## Governance guidance

### Before rollout
- Inventory DLP rules scoped to Exchange email that already show the policy tip as a dialog or carry a custom dialog, and decide which should apply to new Outlook users.
- Draft the JSON file per the new Outlook reference: UTF-8, plain text, no comments, case-sensitive keys, a Title under 75 characters, a Body under 800 characters, and a DefaultLanguage.
- Agree the up to three justification options with the compliance and legal teams, and decide whether to add the free-text option (HasFreeTextOption).
- Confirm that target users hold E5 and that connected experience is on for them.

### At rollout
- Upload the JSON to the rule with Set-DlpComplianceRule and -NotifyPolicyTipDisplayOption Dialog, and fix any validation errors the cmdlet reports.
- Run the policy in test mode with **Show policy tips while in simulation mode** for a pilot group before turning enforcement on.
- Set whether overrides need a justification on each rule with -NotifyAllowOverride.
- Decide whether to turn on wait-on-send for the organisation with Set-OrganizationConfig, and set the timeout.

### After rollout
- Search the audit log for the ExceptionInfo value to review the justifications users chose when overriding.
- Rewrite justification options that users pick far more than the rest, or that do not match how mail is actually shared.
- Brief the help desk that Outlook on the web users will not see the dialog.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a DLP rule shows its policy tip as an oversharing dialog, and the dialog's custom title, body and options</strong><br><small class="controls__note">Set per DLP rule; Custom is picked from the Categories, then Regulations list, and the admin unit scope is chosen first. $content is the UTF-8 JSON file. Learn shows the JSON upload option only as a screenshot.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Custom › Custom › Exchange email › Create or customize advanced DLP rules › Create rule › User notifications › Policy tips › Show the policy tip as a dialog for the end user before send <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &quot;&lt;Rule_name&gt;&quot; -NotifyPolicyTipCustomDialog $content -NotifyPolicyTipDisplayOption Dialog</code> <a href="https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users may override the rule with a justification</strong><br><small class="controls__note">WithJustification enables the justification radio buttons; WithoutJustification disables them. Block conditions still block whatever the policy tip setting.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Custom › Custom › Exchange email › Create or customize advanced DLP rules › Create rule › User notifications › Allow override from M365 services <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -Name &lt;DLP Rule Name&gt; -Policy &lt;DLP Policy Name&gt; -NotifyAllowOverride &quot;WithJustification&quot;</code> <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook holds mail for DLP evaluation before send, and for how long</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online organisation setting. Microsoft says the new Outlook wait-to-send experience is controlled solely through these two parameters.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -DLPWaitOnSendEnabled $true -DLPWaitOnSendTimeout &lt;seconds&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The dialog, its custom text and the override settings live on each DLP rule, so there is no single tenant switch for the new Outlook dialog; it follows the rules a compliance administrator configures. The new Outlook reference shows the portal option for uploading the custom JSON file only as a screenshot; the PowerShell route is documented in text.
- Wait-on-send is an Exchange Online organisation setting. Microsoft says the new Outlook wait-to-send experience is controlled solely through the DLPWaitOnSendEnabled and DLPWaitOnSendTimeout parameters; DLPWaitOnSendTimeout ranges from 0 to 10,000 seconds, and at 9999 or above users cannot send before evaluation completes.
- Override justifications are stored in the audit log and in the email X-header (see the [DLP policy reference](https://learn.microsoft.com/purview/dlp-policy-reference)).
- Policy management needs one of the role groups listed under Scope; administrative unit restricted administrators should read the administrative units guidance first.

## Open questions

- Which minimum new Outlook for Windows build shows the customised dialog? The classic Outlook reference lists versions, the new Outlook reference does not. Watch the new Outlook reference page.
- Do rules already customised for classic Outlook show the same custom text in new Outlook without changes, and do all three tokens resolve the same way? Test in a pilot and watch the reference page.
- Will Outlook on the web gain the dialog? The policy tips support matrix shows it as unsupported today; watch the Microsoft 365 Roadmap.

<!-- rationale
risk: Low. The dialog appears only when a compliance admin enables it in a DLP rule, and it changes what senders are told, not what the rule blocks or allows.
cost: Low. Microsoft Learn ties the oversharing dialog to E5 users, so tenants that already hold E5 spend admin time writing and testing the JSON file; tenants without E5 would need that licence first.
impact: Low. Only users of new Outlook for Windows who send mail that matches a rule configured with the dialog see it; everyone else notices nothing.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Scope; Governance guidance: Before rollout; rationale: cost / licensing: The feature is for E5 users only, so tenants without E5 need that licence first. | Found: Oversharing pop-ups require a Microsoft 365 E5 subscription, along with a version of Outlook that supports oversharing pop-ups. | Fix: Replace 'E5 users only' with 'The feature guide specifies E5' and the rationale's 'tenants without E5 would need that licence first' with 'Confirm entitlement before deployment'. In Scope, say 'Users of new Outlook for Windows with the required entitlement whose mail matches an Exchange-scoped DLP rule with the dialog enabled'. Replace the checklist entitlement wording with 'Confirm target users' entitlement against the feature guide and broader Purview licensing guidance'. Add to licensing.notes and Cost and licensing: 'Broader Purview guidance lists Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance for advanced Outlook policy tips, including the oversharing dialog; this is broader than the feature guide's E5 wording.' Cite https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description. | Source: https://learn.microsoft.com/purview/dlp-osp-get-started
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Purview portal path reaches the option to show the policy tip as a dialog before send. | Found: Select Full directory under Admin units. ... On the Define policy settings page, select Create or customize advanced DLP rules. ... Select Policy tips > Show the policy tip as a dialog for the end user before send (available for Exchange workload only). | Fix: Replace the path in controls[0].ui and the table with 'Data loss prevention > Policies > + Create policy > Custom > Custom > Admin units > Full directory > Exchange email > Define policy settings > Create or customize advanced DLP rules > Create rule > User notifications > Policy tips > Show the policy tip as a dialog for the end user before send (available for Exchange workload only)'. The missing steps are scope selection and a wizard-page heading, not a different navigation branch. | Source: https://learn.microsoft.com/purview/dlp-osp-get-started
- [supported, minor] controls[0].note; Governance controls table / command: The note describes $content as the UTF-8 JSON file. | Found: $content = Get-Content "path to the JSON file" -Encoding utf8| Out-String | Fix: Keep the call unchanged. Replace '$content is the UTF-8 JSON file' in the note and table with '$content contains the JSON file's plain-text contents, read with UTF-8 encoding, not the file path'. | Source: https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview portal path reaches Allow override from M365 services. | Found: Select Full directory under Admin units. ... On the Define policy settings page, select Create or customize advanced DLP rules. ... Set the User notifications toggle to On. ... uncheck the Allow override from M365 services option. | Fix: Replace the path in controls[1].ui and the table with 'Data loss prevention > Policies > + Create policy > Custom > Custom > Admin units > Full directory > Exchange email > Define policy settings > Create or customize advanced DLP rules > Create rule > User notifications > Allow override from M365 services'. The missing steps are scope selection and a wizard-page heading. | Source: https://learn.microsoft.com/purview/dlp-osp-get-started
- [supported, minor] Governance controls: first bullet / absence: There is no single tenant switch for the new Outlook dialog separate from the per-rule settings. | Found: Searched: 'new Outlook oversharing custom dialog NotifyPolicyTipCustomDialog tenant wide switch'. Read new Outlook and classic policy-tip references and Set-DlpComplianceRule; found per-rule settings, no separate tenant-wide dialog switch. | Fix: Replace 'so there is no single tenant switch for the new Outlook dialog; it follows the rules a compliance administrator configures' with 'Microsoft documents these settings per DLP rule; no separate tenant-wide switch for this dialog was found as of December 2026'.
- [supported, minor] Governance controls: wait-on-send bullet / behaviour: DLPWaitOnSendTimeout ranges from 0 to 10,000 seconds. | Found: DLPWaitOnSendTimeout Integer: range 0–10,000 seconds. | Fix: Replace the range clause with 'The new Outlook reference gives a timeout range of 0 to 10,000 seconds, but the Set-OrganizationConfig reference gives a valid range of 0 to 9999 seconds'. Cite both https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook and https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig. The latter states 'A valid value is an integer from 0 to 9999'. | Source: https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook
- [contradicted, minor] Governance guidance versus Governance controls / consistency: Every control named by the governance checklist appears in the controls table. | Found: Checklist: 'connected experience is on'; 'Show policy tips while in simulation mode'; 'Search the audit log for the ExceptionInfo value'. Table: dialog customization, override justification and wait-on-send only. | Fix: Remove the connected-experience check from the Before rollout bullet, retaining the entitlement check. Remove the policy-test-mode bullet from At rollout and the audit-search bullet from After rollout. Retain the verified prerequisite and audit facts elsewhere; do not add control rows.
-->
