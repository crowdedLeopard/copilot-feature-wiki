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
  model: "unknown"
  notes: "Not yet published for checking files in Cowork prompts. The Purview service description includes DLP to safeguard prompts across Microsoft 365 plans, and DLP to restrict Copilot from processing files and emails in E5-level plans; Learn requires E5 for the web-search action."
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
    note: "The rule's Content contains > Sensitive information types condition chooses the SITs. The reference example sets $loc to the Microsoft 365 Copilot location and does not name Cowork."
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
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 59
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "7346b0133103dd9d5be3cf49b6ddf45a"
---

## What's changing

Microsoft plans to extend Microsoft Purview Data Loss Prevention (DLP) policies for Microsoft Cowork to the files users bring into a prompt. The roadmap item states that DLP will evaluate files that users upload, reference or attach in Cowork prompts for sensitive information types (SITs, the patterns Purview uses to recognise data such as card or passport numbers). When a file matches a policy, Cowork blocks processing before the file content reaches the model, and files containing sensitive information are excluded from external web search.

According to the roadmap, this covers local uploads, OneDrive and SharePoint files, file links and cloud attachments, supports Microsoft's built-in and custom SITs, reuses the existing Copilot DLP policy setup in Microsoft Purview, and records matches in audit and Activity explorer. Microsoft Learn does not describe this file checking yet, so what follows about its behaviour is the roadmap's description.

It changes what Learn documents today. The Copilot DLP page says that "DLP can't scan the contents of files that you upload directly into prompts" and that DLP checks only the text typed into the prompt; its SIT conditions for prompts and web search detect text entered directly into a Copilot or Cowork prompt. Policies already use the location **Microsoft Copilot, Copilot Chat, and Copilot Cowork**.

The roadmap status is In development, with preview targeted for January CY2027 and general availability for February CY2027, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Today a user can drop a spreadsheet of customer card numbers into a Cowork prompt and no DLP policy reads it, even where the same numbers typed into the prompt would be blocked. This change closes that gap with the SITs already chosen for Copilot policies, so the quality of those policies decides what gets blocked: a broad SIT that is tolerable on short prompts may block many everyday files.

Microsoft has not stated whether existing Copilot DLP policies start evaluating files automatically when this arrives, or whether an administrator must opt in. The roadmap's wording that existing setup is reused suggests existing rules will matter, so expect user-facing blocks and help desk questions if broad rules are in place, and expect no file protection at all in tenants with no Copilot DLP policy.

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

Which licence covers checking files in Cowork prompts is not yet published. The Microsoft Purview service description lists **Purview Data Loss Prevention (DLP) to safeguard prompts** as included across Microsoft 365 Business, E3, Office 365 and E5 plans, noting that DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat; **DLP to restrict Copilot from processing files and emails** is included only in the E5-level plans it names. Which of these rows file checking falls under is not stated.

The Copilot DLP Learn page says the tenant must have an E5 licence to configure the **Sensitive information types** condition with the **Performing Web Searches** action, which the web-search part of this change relies on today.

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
- Narrow or raise the confidence of broad SITs that would block ordinary files, and test changes with policy simulation mode, which Learn lists as available for Cowork.
- Decide whether users who need Cowork on sensitive files should be excluded or scoped through a separate policy, using the location's include and exclude settings.
- Brief the help desk that Cowork may refuse an uploaded or attached file once this arrives, and that the custom policy-tip link does not yet work in Cowork.

### At rollout
- Upload a test file containing a SIT from a policy into Cowork in a pilot account and confirm it is blocked and kept out of web search.
- Check the Purview Data Loss Prevention page and Message center for whether existing policies apply to files automatically.

### After rollout
- Review matches in Activity explorer (AI activities tab) and the audit log for files blocked in Cowork prompts.
- Adjust SITs that cause frequent false positives, allowing up to four hours for changes to reach Cowork.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users' Copilot and Cowork prompts, and so files, a DLP policy covers</strong><br><small>Tenant</small><br><small class="controls__note">The rule's Content contains &gt; Sensitive information types condition chooses the SITs. The reference example sets $loc to the Microsoft 365 Copilot location and does not name Cowork.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPCompliancePolicy -Name &quot;&lt;policy name&gt;&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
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

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Cost and licensing: which the web-search part of this change relies on today / applicability: The planned web-search protection for sensitive files relies on today's E5-gated Performing Web Searches action. | Found: Searched: Cowork DLP files sensitive information types Performing Web Searches action; opened Copilot DLP licensing and conditions/actions and read the roadmap. None maps the planned file checks to that specific action. | Fix: Delete ', which the web-search part of this change relies on today'. End the sentence after 'Performing Web Searches action'. The existing action's documented E5 requirement can remain as background, without asserting that this is the action or licence required by the planned file protection.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: definition of SITs / behaviour: Sensitive information types are patterns used to recognise sensitive data such as card or passport numbers. | Found: Sensitive information types (SITs) are pattern-based classifiers. They detect sensitive information like social security, credit card, or bank account numbers | Fix: Add https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about to sources for the pattern-based classifier definition; the cited Copilot DLP page already supplies passport-number examples. | Source: https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about
- [supported, minor] Why it matters: same numbers typed into the prompt would be blocked / behaviour: SIT rules can already block Cowork from responding to sensitive typed prompt text. | Found: This feature is in preview and is rolling out to all tenants with access to Microsoft 365 Copilot and Copilot Chat. Check whether rollout has reached your tenant. Cowork supports this feature | Fix: Qualify the comparison in Why it matters as 'even where the same numbers typed into the prompt would be blocked by the prompt-text protection, which Learn marks as preview and rolling out; check availability in the tenant.' | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Open questions; rationale: cost / licensing: The licensing model is unknown because the plan entitlement for SIT checks on files in Cowork prompts has not yet been published. | Found: Searched: "Cowork" "files" "DLP" "license"; opened Copilot DLP licensing, Purview service description, Purview billing models and Cowork Get started. None assigns a plan specifically to the planned file-SIT checks. | Fix: Set licensing.model to "per-user" and add to licensing.notes: "Purview's general billing model for Microsoft 365 assets is per-user; the exact plan entitlement for SIT checks on files in Cowork prompts is not yet published." Cite https://learn.microsoft.com/purview/purview-billing-models, which states that the per-user model enables Purview protections for Microsoft 365 assets. Retain the narrower feature-specific licensing question.
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: The Purview path Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork reaches the policy location used to scope its users. | Found: Go to **Data Loss Prevention** > **Policies** and select **+ Create policy**. ... Select the **Custom** template, then **Custom policy**. ... select the ... location and choose the users and groups to include or exclude | Fix: The path reaches the correct location but stops before choosing the users. Retain the path and append to controls[0].note: "At this location, choose the users and groups to include or exclude." The full route is Microsoft Purview portal > Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > users and groups to include or exclude. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance: Before rollout and After rollout; Governance controls / consistency: The governance checklist's simulation-mode and Activity explorer controls are represented in the controls table. | Found: Checklist: 'test changes with policy simulation mode' and 'Review matches in Activity explorer (AI activities tab)'. Table: policy user scope, a separate file-checking switch, and Audit search; no simulation-mode or Activity explorer row. | Fix: The simulation-mode and Activity explorer checklist steps have no corresponding control row. Without adding rows, remove ', and test changes with policy simulation mode, which Learn lists as available for Cowork' from Before rollout, and replace the After rollout monitoring bullet with 'Review matches in the audit log for files blocked in Cowork prompts.'
-->
