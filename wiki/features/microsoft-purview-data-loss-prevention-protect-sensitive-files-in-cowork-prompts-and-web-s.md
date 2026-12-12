---
title: "Microsoft Purview DLP: check files in Cowork prompts for sensitive information types"
slug: "microsoft-purview-data-loss-prevention-protect-sensitive-files-in-cowork-prompts-and-web-s"
roadmapId: 580459
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans for Copilot DLP policies to check files users upload, reference or attach in Cowork prompts, block matching files before the model reads them and keep them out of web search. Preview targeted January CY2027; review existing policies."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Purview's general billing model for Microsoft 365 assets is per-user; the exact plan entitlement for SIT checks on files in Cowork prompts is not yet published. The service description includes DLP to safeguard prompts across Microsoft 365 plans, and DLP to restrict Copilot from processing files and emails in E5-level plans."
audiences: ["compliance","security","service-owner","change-adoption"]
tags: ["dlp","cowork","sensitive-information-types","web-search","file-upload","activity-explorer","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 580459"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580459"
    kind: "roadmap"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot Cowork"
    url: "https://learn.microsoft.com/purview/ai-copilot-cowork"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Which users' Copilot and Cowork prompts, and so files, a DLP policy covers (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Learn about sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-for-microsoft-cowork","purview-dlp-block-sensitive-data-in-copilot-web-search","microsoft-purview-data-loss-prevention-restrict-cowork-grounding-on-content-with-pre-class","sensitive-information-types","web-search"]
controls:
  - governs: "Which users' Copilot and Cowork prompts, and so files, a DLP policy covers"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPCompliancePolicy -Name \"<policy name>\" -Locations $loc -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "The rule's Content contains > Sensitive information types condition chooses the SITs. The reference example sets $loc to the Microsoft 365 Copilot location and does not name Cowork. In the UI, pick users and groups to include or exclude."
  - governs: "Separate switch for DLP checks on files in Cowork prompts"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap says existing Copilot DLP policy setup is reused."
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
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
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
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-12"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 75
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6a747723187255f82c8d0d840f7aca53"
---

## What's changing

Microsoft plans to extend Microsoft Purview Data Loss Prevention (DLP) policies for Microsoft Cowork to the files users bring into a prompt. The roadmap item states that DLP will evaluate files that users upload, reference or attach in Cowork prompts for sensitive information types (SITs, the patterns Purview uses to recognise data such as card or passport numbers). When a file matches a policy, Cowork blocks processing before the file content reaches the model, and files containing sensitive information are excluded from external web search.

According to the roadmap, this covers local uploads, OneDrive and SharePoint files, file links and cloud attachments, supports Microsoft's built-in and custom SITs, reuses the existing Copilot DLP policy setup in Microsoft Purview, and records matches in audit and Activity explorer. Microsoft Learn does not describe this file checking yet, so what follows about its behaviour is the roadmap's description.

It changes what Learn documents today. The Copilot DLP page says that "DLP can't scan the contents of files that you upload directly into prompts" and that DLP checks only the text typed into the prompt; its SIT conditions for prompts and web search detect text entered directly into a Copilot or Cowork prompt. Policies already use the location **Microsoft Copilot, Copilot Chat, and Copilot Cowork**.

The roadmap status is In development, with preview targeted for January CY2027 and general availability for February CY2027, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Today a user can drop a spreadsheet of customer card numbers into a Cowork prompt and no DLP policy reads it, even where the same numbers typed into the prompt would be blocked by the prompt-text protection, which Learn marks as preview and rolling out; check availability in the tenant. This change closes that gap with the SITs already chosen for Copilot policies, so the quality of those policies decides what gets blocked: a broad SIT that is tolerable on short prompts may block many everyday files.

Microsoft has not stated whether existing Copilot DLP policies start evaluating files automatically when this arrives, or whether an administrator must opt in. The roadmap's wording that existing setup is reused suggests existing rules will matter, so expect user-facing blocks and help desk questions if broad rules are in place, and do not assume the planned Copilot DLP file checks protect users outside the scope of a Copilot DLP policy.

## Risk assessment

**Data exposure**
- Until this ships, file content uploaded into Cowork prompts is not checked by DLP, according to Learn; only typed prompt text is. Tenants relying on SIT prompt rules have a gap for files.
- The roadmap says matching files are kept out of external web search; Learn today documents the web-search block for SITs in typed prompt text only.

**Security & identity**
- Learn states that Copilot prompts run in the security context of the user who submits them, and policy scope follows that user, not the file owner. A file from another department is judged by the policy that covers the person prompting.

**Autonomy & actions**
- Cowork runs multi-step work across apps; the roadmap says a match stops processing before the model reads the file. How a blocked file affects a longer Cowork task is not described.

**Change & support**
- Policy updates can take up to four hours to reach Cowork, per Learn, so test changes in simulation mode first.
- Learn notes that customising the link in Copilot policy tips is not yet supported for Cowork, so users cannot be pointed to an internal policy page from a Cowork block.

## Cost and licensing

Which licence covers checking files in Cowork prompts is not yet published. Purview's general billing model for Microsoft 365 assets is per-user: the Microsoft Purview billing models page says the per-user licensing model enables Purview controls and protections for Microsoft 365 assets. The Microsoft Purview service description lists **Purview Data Loss Prevention (DLP) to safeguard prompts** as included across Microsoft 365 Business, E3, Office 365 and E5 plans, noting that DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat; **DLP to restrict Copilot from processing files and emails** is included only in the E5-level plans it names. Which of these rows file checking falls under is not stated.

The Copilot DLP Learn page says the tenant must have an E5 licence to configure the **Sensitive information types** condition with the **Performing Web Searches** action.

No meter is documented for this feature at the time of writing (December 2026). The indirect cost is compliance admin time to tune SITs and to handle user queries about blocked files.

## Scope

- **Users:** people using Microsoft Cowork in the scope of a DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location. Learn says policy scope follows the user who submits the prompt.
- **Files:** local uploads, OneDrive and SharePoint files, file links and cloud attachments (roadmap).
- **Classifiers:** built-in and custom SITs (roadmap). Sensitivity labels are a separate condition.
- **Roles:** Learn lists Microsoft Entra AI Admin, Purview Data Security AI Admin, the Purview Data Security AI Admins group, Purview Compliance Administrator, Compliance Data Administrator, Information Protection, Information Protection Admin, Security Administrator and Microsoft Entra Global Admin as able to create or edit policies for this location.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant); web.
- **Rollout:** preview targeted January CY2027, general availability February CY2027.

## Governance guidance

### Before rollout
- List every DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location and the SITs in its rules, since the roadmap says this setup is reused for files.
- Narrow or raise the confidence of broad SITs that would block ordinary files.
- Decide whether users who need Cowork on sensitive files should be excluded or scoped through a separate policy, using the location's include and exclude settings.
- Brief the help desk that Cowork may refuse an uploaded or attached file once this arrives, and that the custom policy-tip link does not yet work in Cowork.

### At rollout
- Upload a test file containing a SIT from a policy into Cowork in a pilot account and confirm it is blocked and kept out of web search.
- Check the Purview Data Loss Prevention page and Message center for whether existing policies apply to files automatically.

### After rollout
- Review matches in the audit log for files blocked in Cowork prompts.
- Adjust SITs that cause frequent false positives, allowing up to four hours for changes to reach Cowork.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users' Copilot and Cowork prompts, and so files, a DLP policy covers</strong><br><small>Tenant</small><br><small class="controls__note">The rule's Content contains &gt; Sensitive information types condition chooses the SITs. The reference example sets $loc to the Microsoft 365 Copilot location and does not name Cowork. In the UI, pick users and groups to include or exclude.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPCompliancePolicy -Name &quot;&lt;policy name&gt;&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for DLP checks on files in Cowork prompts</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap says existing Copilot DLP policy setup is reused.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Cowork activity, including file uploads</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roadmap says file checking reuses existing Copilot DLP policies, and Learn documents no separate setting for files in Cowork prompts at the time of writing (December 2026), so the policy location and its SIT rules are the control. A rule cannot combine the **Sensitive information types** and **Sensitivity labels** conditions; Learn says to use separate rules in the same policy. The location is only in the **Custom** template, and selecting it disables all other locations for that policy. Administrative unit scoping for this location is in preview. Searching the audit log needs the Audit Logs or View-Only Audit Logs role.

## Open questions

- Will existing Copilot DLP policies with SIT rules start checking files in Cowork prompts automatically, or must administrators turn file checking on? Watch Message center and the Copilot DLP Learn page.
- Which licence covers SIT checks on files in Cowork prompts: the prompt protection included in most plans, or the E5 file protection?
- Which file types and sizes are scanned, and what happens to a file DLP cannot read?
- Will the same file checking reach Microsoft 365 Copilot and Copilot Chat, or is it Cowork only?
- Which audit operation records a blocked file, so alerts and searches can target it?

<!-- rationale
risk: Medium. Today Learn says DLP does not scan files uploaded into Cowork prompts; the roadmap says existing Copilot DLP policies will start checking files, so users may meet new blocks, and Microsoft has not stated whether that happens without admin action.
cost: Low. The known cost is admin time to review Copilot DLP policies and their sensitive information types; which licence covers checking files in Cowork prompts is not yet published, and Learn already requires E5 for the web-search action.
impact: Medium. Cowork users in tenants with Copilot DLP policies notice when a file they upload or attach is blocked; compliance teams see new matches in audit and Activity explorer.
-->

<!-- verifier-findings (2026-12-12, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters: first sentence; Risk assessment: Data exposure; rationale: risk / behaviour: Today's Copilot DLP documentation says uploaded prompt file contents are not scanned; Why it matters describes this as no DLP policy reading the spreadsheet. | Found: DLP can't scan the contents of files that you upload directly into prompts, so evaluation of the uploaded file for sensitive data doesn't occur. | Fix: Replace the first sentence of Why it matters with: "Today, Copilot-location DLP does not scan a spreadsheet of customer card numbers uploaded into a Cowork prompt, even where the same numbers typed into the prompt would be blocked by the prompt-text protection, which Learn marks as preview and rolling out; check availability in the tenant." This limits the claim to the documented prompt-processing gap rather than suggesting that no other DLP protection can inspect an upload. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
