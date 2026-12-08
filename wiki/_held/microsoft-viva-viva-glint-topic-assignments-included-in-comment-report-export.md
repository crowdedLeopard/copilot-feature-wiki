---
title: "Viva Glint: comment spreadsheet exports include each comment's assigned topics"
slug: "microsoft-viva-viva-glint-topic-assignments-included-in-comment-report-export"
roadmapId: 561857
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Comments exported to a spreadsheet from the Viva Glint Comments report now carry the topic(s) assigned to each comment. Launched; no admin action is needed, but check which roles may export comments."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Viva Glint: Microsoft's Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint. No licence or price specific to this export change is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-glint","data-export","survey-results-access","privacy","viva-feature-access-management","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 561857"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561857"
    kind: "roadmap"
  - title: "Use Viva Glint's Comments report"
    url: "https://learn.microsoft.com/viva/glint/reports/comments-report"
    kind: "learn"
  - title: "Viva Glint Reporting setup"
    url: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    kind: "learn"
  - title: "Set up a Microsoft Viva Glint Recurring survey"
    url: "https://learn.microsoft.com/viva/glint/setup/program-summary-overview"
    kind: "learn"
  - title: "Access Viva Glint raw survey responses"
    url: "https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export"
    kind: "learn"
  - title: "Manage General Settings in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    kind: "learn"
  - title: "Manage Viva Glint Copilot access in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Whether Copilot in Viva Glint, and so Copilot-enhanced topic assignment, is on for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-enhanced-multi-attribute-report-exports","microsoft-viva-enhanced-ai-governance-for-glint-copilot","viva-feature-access-management","microsoft-viva-viva-glint-export-heat-map-report-in-viva-glint-to-editable-powerpoint-slid"]
controls:
  - governs: "Whether a role can export verbatim comments (and so the topic column) from reports"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Surveys > Survey Programs > program > Reporting > Program roles > role > Export comments"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Set per role in each survey program. On by default; Off hides the Export and Share button in reports for that role."
  - governs: "Which reports, including the Comments report, a role can view"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Surveys > Survey Programs > program > Reporting > Program roles > role > Report Template Access"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Set per role in each survey program."
  - governs: "Which comment languages are analysed and assigned topics"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > General Settings > Localization > Comment Analytics Languages"
      docs: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    api: null
    note: "An empty value means English only. Applies to comments submitted after a language is added; earlier comments are not reprocessed."
  - governs: "Whether Copilot in Viva Glint, and so Copilot-enhanced topic assignment, is on for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <ModuleId> -FeatureId <FeatureId> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Choose On or Off; custom policies can scope people or groups. Microsoft describes Copilot enhanced topic assignment as tenant-level, not role-level. Global, Viva Glint Tenant or AI Administrator."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-09T22:36:54"
changes:
  - date: "2026-12-08"
    note: "New briefing: topic column in Viva Glint comment spreadsheet exports, with the per-role Export comments setting, comment analytics languages and the Copilot in Viva Glint switch."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 58
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "2738d81b01c9fde11a916c70969054cb"
---

## What's changing

When a user exports comments to a spreadsheet from the Viva Glint Comments report, the export now includes the topic or topics assigned to each comment. The roadmap item describes it in one sentence: "the topic(s) assigned to each comment will be included in the export."

The Comments report's export menu offers **Export Comments to XLSX Spreadsheet** alongside the PowerPoint, PDF and image exports. Microsoft's Comments report page describes the topic column: comments that don't align to a standard topic show **N/A**, and for non-English comments the export reflects the topic assignment made after translation and analysis. The comment text itself is not translated in the spreadsheet, even if the user selected **Translate** in Viva Glint first. Large exports are not downloaded directly: the user is sent an email link when the file is ready.

Topics come from one of two processes. Viva Glint's standard natural language processing pipeline assigns comments to its standard topic set; where **Copilot in Viva Glint** is turned on, Copilot-enhanced topic assignment (a large language model classifying comments against the same approved topics) is used for supported survey programs, with no separate toggle. The Comments report page describes the export's topic column under standard topic assignment and does not say whether the spreadsheet carries the Copilot-enhanced assignments.

The roadmap item lists the change as **Launched**, General Availability, with a target of June CY2026, on the web, for Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

Until a user exports, topics stay inside the Viva Glint report, where confidentiality thresholds and suppression rules apply. Once exported, each verbatim comment leaves the platform with a label attached, which makes the file easier to sort, filter and circulate. Microsoft warns that topic assignments may occasionally be inaccurate and should not be used as the basis for evaluation, promotion, compensation, disciplinary action or other employment decisions. A spreadsheet that groups comments by topic invites exactly that kind of use, so the people who export need to hear the warning.

If nobody acts, the topic column appears in exports for every role that already has **Export comments** turned on, which Microsoft documents as on by default. The change does not widen who can export; it makes what they export more structured. Expect questions about **N/A** rows, which come from comments outside the standard topic set or in languages that were not enabled for comment analytics when they were submitted.

## Risk assessment

**Data exposure**
- Verbatim comments already leave Viva Glint through the comment export; the topic column adds a classification to each one. The per-role **Export comments** setting in a program's Reporting step governs this, and switching it off hides the **Export and Share** button in reports for that role.
- Microsoft states that disabling comment export decreases the chance that a user can match a specific comment to a survey respondent. A topic-sorted spreadsheet held outside Viva Glint is no longer under the report's suppression rules.

**Security & identity**
- No change: the export runs under the exporting user's Viva Glint role, and no new identity or connection is described.

**Autonomy & actions**
- Where Copilot in Viva Glint is on, a large language model assigns comments to topics. Microsoft says the model is restricted to classification against the approved topic taxonomy and that assignments may occasionally be inaccurate. Topic labels in an export are machine output, not a reviewed coding of the feedback.

**Change & support**
- Comments in languages not selected under **Comment Analytics Languages** when they were submitted can show **N/A**; enabling a language later does not reprocess earlier comments.
- Microsoft cautions that results before and after Copilot-enhanced topic assignment was enabled may be mapped differently, so trend comparisons of topic counts across exports can reflect the mapping change rather than a change in feedback.

## Cost and licensing

- **Licence:** Microsoft's [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page says the purchase of a Viva Suite or Viva Glint subscription plan is required for using Viva Glint, and that individual user licence assignment isn't required. The export is part of the Comments report in that product.
- **Copilot in Viva Glint**, which decides whether topics are Copilot-enhanced, needs a Viva Glint, Microsoft Viva Suite or Microsoft Viva Workplace Analytics and Employee Feedback licence; Microsoft states a Microsoft Copilot licence is not required ([Manage Viva Glint Copilot access](https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access)).
- **Meter:** none is documented for this export at the time of writing (December 2026).
- **Indirect cost:** admin time to review the Export comments setting per program and role, and HR time to brief report users on reading topic labels.
- **Not yet published:** any licence or price specific to this change.

## Scope

- **Who sees it:** users in Viva Glint roles that can open the Comments report (set per role under **Report Template Access**) and that have **Export comments** on.
- **Who configures it:** Viva Glint admins, in each survey program's Reporting step; the Copilot in Viva Glint setting is managed in the Microsoft 365 admin center by Global Administrators, Viva Glint Tenant Administrators and AI Administrators.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap item lists them.
- **Platform:** Web.
- **Copilot-enhanced topics:** available for ad hoc and recurring survey types; Microsoft says always-on survey support will follow, and the enhancement does not affect historical reporting.
- **Prerequisite for non-English topics:** the comment's language must be selected in General Settings before comments are submitted.

## Governance guidance

### Before rollout
- Review, for each survey program, which roles have **Export comments** on in the Reporting step, and turn it off for roles that should read comments only inside Viva Glint.
- Check **Comment Analytics Languages** in General Settings and add your workforce's languages before the next survey launches, so non-English comments get topics rather than N/A.
- Confirm whether Copilot in Viva Glint is on in the Microsoft 365 admin center, since that decides which topic assignment process feeds the Comments report.

### At rollout
- Tell HR business partners and leaders who export comments that topic labels are machine-assigned, may be inaccurate, and must not be used for decisions about individual employees, as Microsoft's page states.
- Explain that N/A means a comment did not align to a standard topic or was in a language not enabled for analysis at submission.

### After rollout
- Check with report users where exported comment spreadsheets are stored and shared, since they sit outside Viva Glint's suppression rules.
- Treat changes in topic counts across survey cycles with caution where Copilot-enhanced topic assignment was enabled between them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a role can export verbatim comments (and so the topic column) from reports</strong><br><small>Group</small><br><small class="controls__note">Set per role in each survey program. On by default; Off hides the Export and Share button in reports for that role.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Surveys › Survey Programs › program › Reporting › Program roles › role › Export comments <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which reports, including the Comments report, a role can view</strong><br><small>Group</small><br><small class="controls__note">Set per role in each survey program.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Surveys › Survey Programs › program › Reporting › Program roles › role › Report Template Access <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which comment languages are analysed and assigned topics</strong><br><small>Tenant</small><br><small class="controls__note">An empty value means English only. Applies to comments submitted after a language is added; earlier comments are not reprocessed.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › General Settings › Localization › Comment Analytics Languages <a href="https://learn.microsoft.com/viva/glint/setup/manage-general-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in Viva Glint, and so Copilot-enhanced topic assignment, is on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Choose On or Off; custom policies can scope people or groups. Microsoft describes Copilot enhanced topic assignment as tenant-level, not role-level. Global, Viva Glint Tenant or AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Org-wide setting › Manage <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId&gt; -FeatureId &lt;FeatureId&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Export comments, Report Template Access and Comment Analytics Languages are set inside the Viva Glint admin dashboard by Viva Glint admins; Export comments and Report Template Access are set per role within each survey program, so a tenant-wide view means checking every program. Microsoft Learn documents no PowerShell or Graph automation for these Viva Glint program and General Settings at the time of writing (December 2026). There is no switch documented that removes only the topic column while leaving comment export on; turning off Export comments removes the export for that role. Copilot in Viva Glint is a Viva Feature Access Management policy: the Viva Glint page says it can be managed by Global Administrators, Viva Glint Tenant Administrators and AI Administrators, while the feature access table lists Global admin; custom Off policies take precedence over custom On policies and the org-wide setting. Changes can take up to 24 hours to take effect.

## Open questions

- When Copilot in Viva Glint is on, does the spreadsheet's topic column carry the Copilot-enhanced assignments or the standard ones? Watch the Comments report page on Microsoft Learn.
- How are several topics for one comment laid out in the spreadsheet: one cell or one row per topic?
- Are quarantined or redacted comments, and their topics, excluded or masked in the spreadsheet export?
- Does the Viva Glint Activity Audit Log record who exported comments, so exports of topic-labelled feedback can be reviewed?

<!-- rationale
risk: Low. The topic column is added to an export that roles can already run, and the existing per-role Export comments setting still decides who can download verbatim comments.
cost: Low. The change is part of Viva Glint, which needs a Viva Suite or Viva Glint subscription plan; the only added cost shown is admin and HR time to review export settings and brief report users.
impact: Medium. Noticed by the HR business partners, senior leaders and admins who export Comments reports to spreadsheets, not by survey takers.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing / behaviour: Large exports are not downloaded directly and instead generate an email link. | Found: Searched: Viva Glint export large email. Opened comments-report and employee-raw-data-export. The Comments report specifies generation time, not file size; the separate raw-response export page mentions larger files. | Fix: Replace the sentence with: 'Comments reports generated in less than ten seconds download automatically in the browser; reports requiring longer generation send the user an email link when the file is ready.' Source: https://learn.microsoft.com/viva/glint/reports/comments-report.
- [unsupported, blocker] Risk assessment: Data exposure; Governance guidance: After rollout / applicability: An exported topic-sorted spreadsheet is no longer under the report's suppression rules. | Found: Searched: Viva Glint exported comments spreadsheet confidentiality suppression outside export user permissions; Viva Glint export outside suppression. Opened comments-report and comments-suppression. Neither states how suppression applies to exported spreadsheets. | Fix: Remove 'A topic-sorted spreadsheet held outside Viva Glint is no longer under the report's suppression rules.' In After rollout, replace the first bullet with 'Check with report users where exported comment spreadsheets are stored and shared.' Keep the documented statement that topic results in the report are subject to confidentiality and suppression rules; do not imply that export removes those protections.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui / admin-path: The org-wide Copilot setting is reached through Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage. | Found: Select Settings > Viva. ... Select Viva Glint and choose Manage settings for Microsoft Copilot in Viva Glint. ... select Manage in the Org-wide setting section. ... Choose Off. | Fix: The path reaches the correct pane but stops before its setting. Use 'Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage > On or Off' in controls[3].ui.path and the rendered table. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [supported, minor] Scope: Who configures it; Governance controls / role: Viva Glint admins administer programs, reporting and application settings inside the Viva Glint dashboard. | Found: Viva Glint Service Administrator ... responsibility for admin tasks in the Viva Glint platform ... Sets up programs and surveys, distribution lists, and reporting features | Fix: Add https://learn.microsoft.com/viva/glint/start/role-definitions to sources to support the application administrator's responsibilities. | Source: https://learn.microsoft.com/viva/glint/start/role-definitions
-->
