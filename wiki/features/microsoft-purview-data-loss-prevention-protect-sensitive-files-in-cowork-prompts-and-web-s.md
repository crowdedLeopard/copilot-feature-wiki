---
title: "Microsoft Purview DLP: check files in Cowork prompts for sensitive information and labels"
slug: "microsoft-purview-data-loss-prevention-protect-sensitive-files-in-cowork-prompts-and-web-s"
roadmapId: 580459
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans for Copilot DLP rules to check files users upload, reference or attach in Cowork prompts and block them or keep them out of web search. Preview from mid-January 2027; label-based policies need review at rollout."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "admin-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's notice MC1606436 says the sensitivity label, unlabelled and file conditions require Microsoft 365 E5. The Copilot DLP Learn page says the tenant must have an E5 licence for the label condition and the web-search action. No separate price or meter is published."
audiences: ["compliance","security","service-owner","change-adoption"]
tags: ["dlp","cowork","purview","sensitive-information-types","sensitivity-labels","file-upload","web-search","activity-explorer","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 580459"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580459"
    kind: "roadmap"
  - title: "MC1606436: Microsoft Purview | Data Loss Prevention- Protect sensitive files in Cowork prompts and web search"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1606436"
    kind: "message-center"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot Cowork"
    url: "https://learn.microsoft.com/purview/ai-copilot-cowork"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-for-microsoft-cowork","purview-dlp-block-sensitive-data-in-copilot-web-search","microsoft-purview-data-loss-prevention-restrict-cowork-grounding-on-content-with-pre-class","file-upload","sensitivity-labels"]
controls:
  - governs: "Which users' Copilot and Cowork prompts a DLP policy covers"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPCompliancePolicy -Name \"<policy name>\" -Locations $loc -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Run in Security & Compliance PowerShell. The reference sets $loc to the Microsoft 365 Copilot location with inclusions and exclusions. In the UI, choose users and groups to include or exclude."
  - governs: "Whether Copilot and Cowork process files and emails carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"<rule name>\" -Policy \"<policy name>\" -AdvancedRule $advRule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Today's Content contains > Sensitivity labels rule; requires E5. MC1606436 asks for the same labels in a separate Processing prompts rule for files in prompts."
  - governs: "Searching audit records of Cowork activity, including file uploads"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog"
      docs: "https://learn.microsoft.com/purview/audit-search"
    note: "Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-25"
roadmapModified: "2026-12-16T00:09:13"
changes:
  - date: "2026-12-12"
    note: "New briefing: planned DLP checks on files uploaded, referenced or attached in Cowork prompts, with today's prompt-text-only coverage and licensing."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: no longer says the planned web-search protection for files relies on today's E5 Performing Web Searches action; licensing model set to per-user; checklist steps without a control row removed."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: Why it matters no longer says tenants without a Copilot DLP policy have no file protection at all; it now says not to assume the planned file checks cover users outside a policy's scope."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Corrected: Why it matters now says Copilot-location DLP does not scan files uploaded into Cowork prompts, rather than that no DLP policy reads them; general availability target updated to March CY2027 to match the roadmap."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-25"
    note: "Added Microsoft's notice MC1606436: preview from mid-January 2027, admin opt-in, new unlabelled and label conditions for files, Block web search only, Microsoft 365 E5 requirement, and the label-rule change to act on at rollout."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 90
  confirmed: 88
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "9b3de4e6f2e08db0d81e35ce47a00d25"
---

## What's changing

Microsoft plans to extend Microsoft Purview Data Loss Prevention (DLP) for Microsoft Cowork from the text users type to the files they bring into a prompt. The roadmap item states that DLP will evaluate files users upload, reference or attach in prompts for sensitive information types (SITs, the patterns Purview uses to recognise data such as card or passport numbers). A matching file is blocked before its content reaches the model, and files containing sensitive information are excluded from external web search. This covers local uploads, OneDrive and SharePoint files, file links and cloud attachments, supports built-in and custom SITs, reuses the existing Copilot DLP policy setup, and records matches in audit and Activity explorer.

Microsoft's notice MC1606436 adds detail. Rules for the **Processing prompts** activity gain a **Files in prompt** option with two conditions: content contains sensitive information types, and **Content is not labeled**, which keeps unlabelled files out of Cowork until they are labelled. Admins can also block files with specific sensitivity labels. SIT and label conditions cannot share a rule. Each rule chooses **Block**, so Cowork does not use the file's content at all, or **Block web search only**, so Cowork answers from internal sources without sending the file to web search. Blocking a file does not change the user's access to it. The notice also says the update "changes how existing sensitivity label policies apply to files in prompts".

Today's Learn page says DLP can't scan the contents of files uploaded directly into prompts and checks only the text typed into the prompt. At the time of writing (December 2026) it does not yet describe the file conditions, so their behaviour here is as the roadmap and the notice describe it.

The roadmap status is In development, with preview targeted for January CY2027 and general availability for March CY2027, on the web, in the Worldwide (Standard Multi-Tenant) cloud. MC1606436 gives public preview rolling out from mid-January 2027 to early February 2027, and general availability (Worldwide) in early March 2027. It sets no act-by date.

## Why it matters

The notice says the feature arrives automatically with no admin action required, and that admins opt in by setting up a new policy, so the new SIT and unlabelled file checks block nothing until a rule exists. Label-based policies are the exception to plan for: Microsoft asks admins who want labelled files kept out of Cowork prompts to add a sensitivity label condition with the same labels to a **Processing prompts** rule when the update reaches the tenant, and to turn that rule on directly "so there's no gap in protection". The notice does not say what changes for existing label rules, so treat the day the update lands as a deadline for checking them.

The new conditions are broad. A **Content is not labeled** rule matches every unlabelled file, and a SIT that is tolerable on short typed prompts may match many ordinary spreadsheets. Microsoft advises testing both in simulation mode with a pilot group before turning them on, and telling the help desk that Copilot may decline to use some files.

## Risk assessment

**Data exposure**
- Until the update reaches a tenant, Learn says DLP does not evaluate files uploaded into prompts, so a file full of card numbers passes where the same numbers typed into the prompt would be caught by a SIT prompt rule (marked preview on Learn). Building file rules closes that gap once the option appears.
- The notice says the update changes how existing label policies apply to files in prompts. A tenant that relies on today's **Content contains > Sensitivity labels** rule may have a gap for labelled files in prompts until it adds the label condition to a **Processing prompts** rule.
- **Block web search only** keeps a file out of external web search but still lets Cowork answer from internal sources; choose **Block** where the file's content must not be used at all.

**Security & identity**
- Learn says Copilot and Cowork DLP scoping is based on the user who submits the prompt, not the owner of the file. A Finance file uploaded by a Sales user is judged by the policies that cover the Sales user.

**Autonomy & actions**
- The roadmap says a match stops processing before the model reads the file. Microsoft has not described how a blocked file affects the rest of a longer Cowork task.

**Change & support**
- Learn says DLP policy updates can take up to four hours to reach Cowork, so a rule change is not immediate.
- Learn says customising the link in Copilot policy tips isn't yet supported for Cowork, so a blocked user cannot be sent to an internal help page from the message.

## Cost and licensing

Microsoft's notice MC1606436 says the sensitivity label, unlabelled and file conditions require Microsoft 365 E5. The Copilot DLP Learn page says the tenant must have an E5 licence to configure the **Content contains > Sensitivity labels** condition and the **Sensitive information types** condition with the **Performing Web Searches** action for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location; its licensing section does not yet list the file conditions.

No meter is documented for this feature at the time of writing (December 2026). The indirect cost is compliance admin time to rebuild label rules, tune SITs, run simulations and handle questions about refused files.

## Scope

- **Tenants and users:** the notice names tenants with access to Microsoft Cowork; enforcement applies to users in the scope of a DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location.
- **Files:** local uploads, OneDrive and SharePoint files, file links and cloud attachments (roadmap).
- **Roles:** Learn lists Microsoft Entra AI Admin, Purview Data Security AI Admin, the Purview Data Security AI Admins group, Purview Compliance Administrator, Purview Compliance Data Administrator, Purview Information Protection, Purview Information Protection Admin, Purview Security Administrator and Microsoft Entra Global Admin as able to create or edit policies for this location.
- **Policy setup:** Learn says the location is only in the **Custom** template, and selecting it disables all other locations for that policy.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant); web.
- **Rollout:** preview from mid-January 2027, general availability in early March 2027 (MC1606436).

## Governance guidance

### Before rollout
- List every DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location and mark the rules that use **Content contains > Sensitivity labels**, since the notice says their effect on files in prompts changes.
- Confirm the tenant holds Microsoft 365 E5 before planning file rules.
- Decide, per SIT group, whether a match should **Block** the file or **Block web search only**, and which users each policy should include or exclude.
- Brief the help desk that Cowork may decline to use an uploaded or attached file, and that the custom policy-tip link does not yet work in Cowork.

### At rollout
- Add a sensitivity label condition with the same labels to a **Processing prompts** rule and turn it on directly, as MC1606436 asks, if labelled files must stay out of Cowork prompts.
- Upload a test file containing a chosen SIT into Cowork from a pilot account and confirm the block appears in the audit log.

### After rollout
- Search the audit log for Cowork file uploads and blocked matches, and review them in Activity explorer.
- Narrow SITs that refuse ordinary files, allowing up to four hours for each change to reach Cowork.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users' Copilot and Cowork prompts a DLP policy covers</strong><br><small>Tenant</small><br><small class="controls__note">Run in Security &amp; Compliance PowerShell. The reference sets $loc to the Microsoft 365 Copilot location with inclusions and exclusions. In the UI, choose users and groups to include or exclude.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPCompliancePolicy -Name &quot;&lt;policy name&gt;&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot and Cowork process files and emails carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Today's Content contains &gt; Sensitivity labels rule; requires E5. MC1606436 asks for the same labels in a separate Processing prompts rule for files in prompts.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;&lt;rule name&gt;&quot; -Policy &quot;&lt;policy name&gt;&quot; -AdvancedRule $advRule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Cowork activity, including file uploads</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The planned **Files in prompt** option, the **Content is not labeled** condition and the **Block web search only** action are described in MC1606436 but not yet on Learn (December 2026), so the rows above are today's documented controls that the update builds on. The notice gives the route as Data loss prevention > Policies > Create policy, choosing Microsoft Copilot, Copilot Chat, and Copilot Cowork, then a rule with the **Processing prompts** activity and **Files in prompt**.

A rule cannot combine SIT and sensitivity label conditions; use separate rules in the same policy. Learn says policy simulation mode is available for Microsoft 365 Copilot and Cowork, which is how the notice advises testing new SIT and unlabelled rules. Searching the audit log needs the Audit Logs or View-Only Audit Logs role.

## Open questions

- What exactly changes for existing sensitivity label rules when the update arrives, and does it happen at preview or only at general availability? Watch MC1606436 and the Copilot DLP Learn page.
- Will the **Files in prompt** option and **Block web search only** action be settable through New-DLPComplianceRule, and with which parameter?
- Which file types and sizes are scanned, and what happens to a file DLP cannot read?
- Do the file conditions also apply to Microsoft 365 Copilot and Copilot Chat, or only to Cowork?
- Which audit operation records a file blocked in a Cowork prompt, so alerts can target it?

<!-- rationale
risk: Medium. Today DLP does not scan files uploaded into Cowork prompts, and Microsoft's notice says the update changes how existing sensitivity label policies apply to files in prompts, asking admins to add a rule so there is no gap in protection.
cost: Medium. Microsoft's notice MC1606436 says the sensitivity label, unlabelled and file conditions require Microsoft 365 E5; tenants that already hold it face admin time to build and test rules. No meter is documented.
impact: Medium. Compliance administrators build the new rules, and Cowork users covered by them notice when Cowork declines to use a file they upload or attach.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; rendered governance table / admin-path: The printed policy-creation path is the route to sensitivity-label processing restrictions. | Found: To set this up, create DLP policies that use the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location with the Content contains > Sensitivity labels condition to exclude items from being processed. | Fix: The path reaches the right policy location but stops before the condition. Replace controls[1].ui.path and its rendered counterpart with 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels', as documented at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] What's changing: explanation of SITs / behaviour: Sensitive information types are patterns Purview uses to recognise sensitive data. | Found: Sensitive information types (SITs) are pattern-based classifiers. They detect sensitive information like social security, credit card, or bank account numbers to identify sensitive items | Fix: Add https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about to sources for the existing pattern-based definition. | Source: https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: The checklist asks readers to decide and tune SIT file-blocking controls without a corresponding controls-table row. | Found: Checklist: 'Decide, per SIT group, whether a match should Block the file or Block web search only' and 'Narrow SITs'. Controls table: user scoping, sensitivity-label processing and audit search. | Fix: Replace the Before rollout bullet beginning 'Decide, per SIT group' with 'Decide which users each policy should include or exclude.' Remove the After rollout bullet beginning 'Narrow SITs'; the table has no row for changing SIT file rules.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist asks readers to review Activity explorer without a corresponding controls-table row. | Found: Checklist: 'Search the audit log for Cowork file uploads and blocked matches, and review them in Activity explorer.' Controls table: audit search, but no Activity explorer row. | Fix: Replace that checklist bullet with 'Search the audit log for Cowork file uploads and blocked matches.' Keep the independently supported Activity explorer statements elsewhere.
-->
