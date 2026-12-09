---
title: "Excel: Copilot groups text columns into categories or tags, such as themes in survey responses"
slug: "excel-summarize-text-columns-with-copilot"
roadmapId: 560531
topic: "modern-work"
products: ["Excel"]
summary: "Microsoft plans Copilot in Excel to analyse columns of free text and generate categories or tags, such as themes in open-ended survey answers. Microsoft has not stated the default; review who has Copilot in Excel and how labelled survey data is handled."
status: "in-development"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft describes Copilot in Excel at two tiers: Microsoft 365 Copilot (Basic) for users without the add-on licence, and the full experience with the Microsoft 365 Copilot add-on licence. Which tier includes text-column categorisation is not yet published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["excel","m365-copilot","connected-experiences","cloud-policy","group-policy","sensitivity-labels","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 560531"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560531"
    kind: "roadmap"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/release-notes-archive"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Whether Copilot features in Excel are available to all users or chosen groups (connected experiences) (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Whether Copilot features in Excel are available to all users or chosen groups (connected experiences) (API)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Whether workbooks with a given sensitivity label are sent to Copilot and other content-analysis services (PowerShell)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Searching audit records of Copilot interactions, Excel included (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Searching audit records of Copilot interactions, Excel included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["connected-experiences","sensitivity-labels","cloud-policy","auditing"]
controls:
  - governs: "Whether Copilot features in Excel are available to all users or chosen groups (connected experiences)"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Preference key OfficeExperiencesAnalyzingContentPreference set to FALSE in preference domain com.microsoft.office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Cloud Policy applies on Windows and Mac. The API side is the Office for Mac preference, set by the defaults command, a configuration profile or MDM. Removes all Copilot features in Excel, not this capability alone."
  - governs: "Whether Copilot features in Excel on Windows are available (connected experiences that analyse content)"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Not configured means available. Removes all Copilot features in Excel, not this capability alone."
  - governs: "Whether workbooks with a given sensitivity label are sent to Copilot and other content-analysis services"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell only. Labelled content remains available to Copilot in other scenarios, such as Teams and Copilot Chat."
  - governs: "Searching audit records of Copilot interactions, Excel included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Audit > Search > Workloads > Copilot"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Requires a role that can search audit logs, such as Audit Reader. The AppHost value Excel identifies interactions in Excel."
  - governs: "Switch for text-column categorisation separately from the rest of Copilot in Excel"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned Copilot in Excel capability to categorise text columns, with the connected-experiences, label and audit controls that govern Copilot in Excel."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 56 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 53
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "45b0995895fcbd4c09f621418e5912e2"
---

## What's changing

Microsoft plans to let Copilot in Excel analyse a column of text and generate related categories or tags for it. The roadmap item's example is finding the main themes in survey responses to open-ended questions. Microsoft Learn does not describe this capability yet, so what follows about its behaviour is the roadmap's description.

The roadmap item does not say whether the categories are written back into the workbook as a new column or shown only in the Copilot pane, and Microsoft has not stated the default state or whether the capability is on for every user who already has Copilot in Excel.

Microsoft's archived Microsoft 365 Copilot release notes for August 2024 already list an Excel item called **Summarize text columns with Copilot**, described there as analysing columns of text "to provide summaries, such as identifying main themes in survey responses". The new roadmap item has the same name but describes generating categories or tags. Microsoft has not said how the two relate.

The roadmap item is **In development**, targeted for **July CY2026**, for Excel on Desktop, Mac and Web, in the Current Channel and General Availability release phases, in the Worldwide (Standard Multi-Tenant) cloud. The July CY2026 target has passed while the status still reads In development.

## Why it matters

Free-text columns are where an organisation's least structured and often most sensitive data sits: staff survey comments, customer complaints, incident notes. A tool that turns them into themes in seconds will be used on exactly that data, and its categories will be quoted in reports. The service owner's concern is less new data access than new conclusions: categories generated by Copilot are a summary that may miss or misgroup comments, and survey owners should check them against the source before acting on them.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, so expect the capability to appear as another thing users can ask Copilot in Excel to do, governed by the same controls as the rest of Copilot in Excel.

## Risk assessment

**Data exposure**
- Copilot stores the user's prompt and Copilot's response for interactions in Excel, in alignment with the organisation's other Microsoft 365 content; generated themes from personal survey comments become part of that stored history. Microsoft Purview retention policies and Content search cover it.
- Content protected by a sensitivity label configured with the BlockContentAnalysisServices advanced setting is excluded from Microsoft 365 Copilot in the named Office apps, Excel included.

**Security & identity**
- Where content is encrypted with Microsoft Purview Information Protection, Microsoft states Copilot honours the usage rights granted to the user. No change to identity or permissions is described for this capability.

**Autonomy & actions**
- The roadmap describes analysis that a user asks for. Microsoft has not said whether generated categories are written into the workbook; if they are, they would be stored with the file like any other edit. Confirm this when the capability is documented.

**Change & support**
- Expect questions about why two runs on the same column produce different categories, and about whether generated themes can be relied on in survey reporting. Turning off connected experiences that analyse content removes all Copilot features in Excel, not this capability alone.

## Cost and licensing

**Licence.** Microsoft's Copilot overview describes Copilot in Excel at two tiers. Users with Microsoft 365 Copilot (Basic) "don't have the Microsoft 365 Copilot add-on license but can use Copilot in Word, Excel, PowerPoint, and OneNote", with in-app features in Excel to "analyze data, generate insights, create formulas and visuals". Users with the Microsoft 365 Copilot add-on licence (Premium) have "the full experience of Copilot in Word, Excel, PowerPoint, and OneNote". Users with only Copilot Chat (Basic) do not have access to Copilot in Excel. Which tier includes text-column categorisation is not yet published.

**Meter and limits.** No meter is documented for this capability at the time of writing (December 2026). Microsoft states that some Copilot features at every tier are subject to fair use limits; whether this one is among them is not yet published.

**Indirect costs.** Admin time to decide on label and policy settings, and guidance for survey owners on checking generated themes.

## Scope

- **Users:** people with access to Copilot in Excel; the licence tier that includes this capability is not yet published.
- **Platforms:** Desktop, Mac and Web, as the roadmap item lists them.
- **Release:** Current Channel and General Availability, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) only is listed on the roadmap item.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; a role that can search audit logs, such as Audit Reader, is needed to review Copilot interactions.
- **Prerequisites:** none specific to this capability are published.

## Governance guidance

### Before rollout
- Decide whether any groups should not use Copilot in Excel at all, and if so scope the **Allow the use of connected experiences in Office that analyze content** policy to them in Cloud Policy or Group Policy, knowing it removes every Copilot feature in Excel.
- Identify sensitivity labels used for HR, survey or customer-feedback workbooks and decide whether to set the BlockContentAnalysisServices advanced setting on them with Set-Label.
- Brief survey and HR analytics owners that generated themes are a starting point to check against the responses, not a finding.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for the release of this capability and its licence tier.
- Test it on a non-sensitive text column to see whether categories are written into the workbook or shown only in the Copilot pane.

### After rollout
- Search the audit log for CopilotInteraction events with the Excel AppHost to see where the capability is used.
- Review with survey owners whether generated categories are being reported without a manual check.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features in Excel are available to all users or chosen groups (connected experiences)</strong><br><small>Group</small><br><small class="controls__note">Cloud Policy applies on Windows and Mac. The API side is the Office for Mac preference, set by the defaults command, a configuration profile or MDM. Removes all Copilot features in Excel, not this capability alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference key OfficeExperiencesAnalyzingContentPreference set to FALSE in preference domain com.microsoft.office</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features in Excel on Windows are available (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">Not configured means available. Removes all Copilot features in Excel, not this capability alone.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether workbooks with a given sensitivity label are sent to Copilot and other content-analysis services</strong><br><small class="controls__note">Security &amp; Compliance PowerShell only. Labelled content remains available to Copilot in other scenarios, such as Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Copilot interactions, Excel included</strong><br><small>Tenant</small><br><small class="controls__note">Requires a role that can search audit logs, such as Audit Reader. The AppHost value Excel identifies interactions in Excel.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Audit › Search › Workloads › Copilot <a href="https://learn.microsoft.com/copilot/manage/copilot-admin-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for text-column categorisation separately from the rest of Copilot in Excel</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

There is no switch for this capability alone in what Microsoft documents at the time of writing (December 2026); the connected-experiences policy and its Mac preference turn off Copilot features in Excel as a whole. Microsoft's Copilot privacy page states that turning off connected experiences that analyse content removes Copilot features in Excel and the other Office apps on Windows, Mac, iOS or Android devices; it does not list Office for the web. If the policy is not configured, these connected experiences are available to users. Cloud Policy settings take precedence over Group Policy and apply when the Office app is restarted. The BlockContentAnalysisServices label setting is available only through Security & Compliance PowerShell, and Microsoft notes that labelled content remains available to Copilot in other scenarios such as Teams and Copilot Chat.

## Open questions

- Which licence tier, Microsoft 365 Copilot (Basic) or the Copilot add-on, includes text-column categorisation? Watch the Microsoft 365 Copilot release notes.
- Is the capability on by default for users who already have Copilot in Excel, and can it be turned off separately? Watch Message center.
- Are generated categories written into the workbook as a new column, or shown only in the Copilot pane?
- How does this roadmap item relate to the August 2024 release note entry with the same name?
- Is there a limit on how many rows or how much text Copilot analyses in one request?

<!-- rationale
risk: Low. The capability works inside Copilot in Excel, which the existing connected-experiences policy, sensitivity label settings and Copilot audit logging already govern; the main exposure is free-text answers that may hold personal comments.
cost: Low. No charge or meter specific to this capability is published; it arrives within Copilot in Excel, whose access Microsoft ties to Copilot licence tiers, so the known cost is admin time and user guidance.
impact: Medium. Analysts and teams who work with survey exports, feedback logs or other free-text columns in Excel notice it; other users are unaffected unless they choose to use it.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: The tool turns text columns into themes in seconds. | Found: Searched: Copilot Excel summarize text survey themes "seconds". Opened archive; read roadmap and search results. The Excel entry promises summaries but gives no completion time; timing language for other products does not establish Excel performance. | Fix: Delete 'in seconds' from 'A tool that turns them into themes in seconds will be used on exactly that data'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The roadmap describes this analysis as something a user asks for. | Found: Searched: "Copilot" "text columns" "prompt"; Copilot Excel categorize text columns categories tags workbook new column summary pane. Read roadmap and archive; neither specifies this new capability's trigger or user interaction. | Fix: Replace 'The roadmap describes analysis that a user asks for.' with 'The roadmap describes text-column analysis.'
- [unsupported, blocker] Governance guidance: After rollout, first bullet / applicability: Searching CopilotInteraction events with AppHost Excel shows where this specific text-column categorisation capability is used. | Found: Searched: Copilot Excel text categorization audit CopilotInteraction AppHost identify feature usage. Read audit-copilot and copilot-schema search excerpts: Excel identifies the host spreadsheet application, not this categorisation capability. | Fix: Replace the bullet with: 'Search the audit log for CopilotInteraction events with the Excel AppHost to review Copilot interactions in Excel.' The source is https://learn.microsoft.com/purview/audit-copilot; do not describe these filters as identifying this specific capability's use.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls / behaviour: Cloud Policy settings apply when the Office app is restarted. | Found: Policies from Cloud Policy are applied only when the Office app is restarted. Some policies related to [privacy controls](/en-us/microsoft-365-apps/privacy/overview-privacy-controls) will apply without restarting any Office apps. | Fix: Replace the sentence about precedence and restart timing with: 'Cloud Policy settings take precedence over Group Policy. Microsoft generally says policies apply when Office apps restart, but notes that some privacy controls apply without restarting Office apps.' | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
