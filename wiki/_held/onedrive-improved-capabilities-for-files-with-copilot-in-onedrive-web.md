---
title: "OneDrive: improved Copilot file skills in OneDrive on the web"
slug: "onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web"
roadmapId: 569215
topic: "m365-copilot"
products: ["OneDrive","Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap lists richer Copilot skills for finding, analysing, creating and sharing from files in OneDrive on the web as launched. Default and a feature-specific control are not yet documented; general Microsoft Copilot licensing is published."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "August CY2026"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Microsoft Learn says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. Microsoft publishes general Copilot licensing; no separate terms for these improved skills are published."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["onedrive","m365-copilot","copilot","sharing","oversharing","restricted-content-discovery","sensitivity-labels","licensing"]
sources:
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 569215"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569215"
    kind: "roadmap"
  - title: "Required configuration for Copilot guidance for Sensitive and Regulated customers"
    url: "https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig"
    kind: "learn"
  - title: "Create and publish sensitivity labels"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Learn about the Microsoft 365 Copilot policy location in Data Loss Prevention"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["sensitivity-labels"]
controls:
  - governs: "Tenant-wide switch for Copilot file skills in OneDrive on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no OneDrive-specific switch for this feature at the time of writing (November 2026)."
  - governs: "Which users hold a Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Microsoft publishes general Copilot licensing; no separate terms for these improved skills are published."
  - governs: "Which SharePoint sites Microsoft Copilot can discover content from"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Microsoft's page says this applies to SharePoint sites only and is not supported for OneDrive sites, so it is an alternative for SharePoint content, not a control over OneDrive."
confidence: "low"
created: "2026-11-21"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-11-21"
    note: "First briefing for this roadmap item: plans only, with no Learn page for the feature yet."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after verification: removed unsupported claims about where saved outputs get permissions and labels, dropped checklist items without control rows, and narrowed the licensing and meter statements."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after verification: replaced the licence-dependency caveats with the documented Microsoft Copilot licence requirement, attributed the create-and-share risk to the plan, and removed the checklist item without a control row."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Corrected after verification: action changed from prepare to review, since no source says existing behaviour changes; status text updated to Launched to match the roadmap record."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-10"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "58c6beadb77aa55d4d8222d4388daa05"
---

## What's changing

The roadmap item describes improved Copilot file skills in OneDrive on the web. The roadmap item says users can go from files to finished work from chat: Copilot helps find the right content, analyse files and data, create outputs such as summaries, dashboards and presentations, and collaborate by saving or sharing the results from OneDrive.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say which file types, which Copilot surface or which permissions the skills use, and it does not state what happens on arrival.

The roadmap record shows the status as Launched, with release phases General Availability and Preview, a preview date of August CY2026 and a target date of December CY2026. Platform is Web and cloud is Worldwide (Standard Multi-Tenant). Confirm the actual state in your tenant's Message center.

## Why it matters

This change adds creation and sharing steps to what Copilot does with OneDrive files. Microsoft documents that Copilot respects existing SharePoint and OneDrive permissions and, if content is already overshared, can surface it to anyone who has access. A skill that turns found files into a new summary, dashboard or presentation, and then saves or shares it, moves that existing oversharing into new content.

Microsoft has not stated whether the improved skills arrive on by default, so do not assume nothing changes. No source says existing behaviour changes either. Check labels, data loss prevention and sharing settings now, because no OneDrive-specific switch for this feature is documented.

## Risk assessment

**Data exposure**
- Copilot respects existing OneDrive permissions and can surface overshared content to anyone who has access, so the planned skills could let a user with broad access ask for outputs built from those files.
- Restricted Content Discovery is the SharePoint control for limiting what Copilot discovers, but Microsoft's page says it is not supported for OneDrive sites, so it cannot narrow what Copilot finds in a user's OneDrive.

**Security & identity**
- For encrypted files, the user needs both the VIEW and EXTRACT usage rights for Copilot to summarise or return the content; with VIEW but not EXTRACT, Copilot can return a link only.
- When Copilot creates new content from labelled items, the highest-priority label is applied to the new content where label inheritance is supported. Check which of your labels support inheritance before users save results.
- A Microsoft Purview DLP policy for Copilot can keep Copilot from summarising labelled files and emails.

**Autonomy & actions**
- The roadmap says Copilot helps users save or share results from OneDrive. Microsoft has not described whether sharing needs a confirmation step or which sharing settings apply to Copilot-created files; treat this as something to confirm.

**Change & support**
- Expect questions about where saved outputs land and who can open them. Microsoft Purview Audit logs Copilot interactions, but its records do not contain the text of prompts or responses.

## Cost and licensing

Microsoft Learn's licence page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans ([License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)). Microsoft documents a Microsoft Copilot licence requirement for its OneDrive integration; separate terms for these improved file skills are not yet published ([Required configuration for Copilot guidance for Sensitive and Regulated customers](https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig)).

Microsoft lists Advanced work in OneDrive among services managed by usage-based billing in Copilot Credits, with a Copilot licence required; the page does not identify that service as these improved file skills ([Understand usage-based billing and cost management for Copilot Credits](https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits)). Whether this roadmap feature uses that service is not yet published. Indirect costs are admin time to review sharing and labels, and user communication.

## Scope

The roadmap lists OneDrive and Microsoft Copilot (Microsoft 365) as the products, Web as the platform and Worldwide (Standard Multi-Tenant) as the cloud. Government clouds are not listed on the roadmap item; that is a record fact, not a statement that the feature is unavailable there.

Who gets the feature, which roles configure it and the rollout mechanics are not stated by the roadmap or Microsoft Learn. Microsoft Copilot sees only the content the user can already access.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft Copilot licence and whether Microsoft has published separate terms for these improved file skills.

### At rollout
- Watch Message center for a post on this roadmap item; none was supplied with this briefing.

### After rollout
- Re-check Microsoft Learn for a page on this feature and a OneDrive-specific control, and update your plan when one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot file skills in OneDrive on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no OneDrive-specific switch for this feature at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Microsoft publishes general Copilot licensing; no separate terms for these improved skills are published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Microsoft Copilot can discover content from</strong><br><small>Site</small><br><small class="controls__note">Microsoft's page says this applies to SharePoint sites only and is not supported for OneDrive sites, so it is an alternative for SharePoint content, not a control over OneDrive.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No setting specific to this feature is documented, so the table lists the controls that exist around it. Licence assignment is the only documented switch over who holds a Microsoft Copilot licence; Microsoft documents a Microsoft Copilot licence requirement for its OneDrive integration, and separate terms for these improved file skills are not yet published. Assigning licences needs at least the License Administrator or User Administrator role.

Restricted Content Discovery applies to SharePoint sites only. Microsoft's page states it is not supported for OneDrive sites, so it does not govern this feature's use of OneDrive files. Sensitivity labels and Microsoft Purview DLP for Copilot are configured in Microsoft Purview and are described on Microsoft's data protection page; their exact paths were not read for this briefing, so they are named here without a row.

## Open questions

- Are there separate licensing terms or usage charges for these improved file skills? Watch the Microsoft 365 Roadmap item and Microsoft Learn.
- Is the improved experience on by default when it reaches a tenant, and can an administrator turn it off for OneDrive specifically? Watch Message center.
- Which OneDrive sharing and label settings apply when Copilot saves or shares a generated output?

<!-- rationale
risk: Medium. Copilot works within existing OneDrive permissions, so the new create-and-share skills widen what users can do with overshared files; Microsoft documents no OneDrive-specific control for this feature.
cost: Medium. Microsoft Learn lists Microsoft Copilot as available with Microsoft 365 E7 or as an add-on, and documents a Microsoft Copilot licence requirement for its OneDrive integration; separate terms for these improved skills are not yet published, and Advanced work in OneDrive is listed under usage-based billing without being tied to this feature.
impact: Medium. Users who open Copilot in OneDrive on the web would notice it; the roadmap lists Web as the only platform and does not say who gets it first.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Security & identity / applicability: A Microsoft Purview DLP policy for Copilot can keep Copilot from summarising labelled files and emails. | Found: Your tenant must have an E5 license to configure the following DLP controls ... Content contains > Sensitivity labels, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Replace the DLP bullet with: "A Microsoft Purview DLP policy for Copilot can keep Copilot from summarising labelled files and emails; configuring this sensitivity-label control requires an E5 licence in the tenant." Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. The current unqualified statement omits a prerequisite that changes which licence an administrator needs. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
