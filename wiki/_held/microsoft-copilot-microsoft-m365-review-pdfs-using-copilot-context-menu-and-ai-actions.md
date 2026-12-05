---
title: "OneDrive and SharePoint: Copilot context menu and AI actions for reviewing PDFs on the web"
slug: "microsoft-copilot-microsoft-m365-review-pdfs-using-copilot-context-menu-and-ai-actions"
roadmapId: 536574
topic: "m365-copilot"
products: ["OneDrive","SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft has launched Copilot actions that explain selected PDF text in OneDrive and SharePoint on the web. Microsoft has not published the default, the licence or a switch for it, so test who sees it and brief users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft Learn says users need a Microsoft Copilot licence for Microsoft Copilot and that Copilot Chat needs none. Which of the two covers the PDF context menu in OneDrive and SharePoint is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["onedrive","sharepoint","m365-copilot","pdf-viewer","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 536574"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536574"
    kind: "roadmap"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["onedrive-m365-copilot-in-onedrive","licensing"]
controls:
  - governs: "Tenant-wide or site-level switch for Copilot actions on PDFs in OneDrive and SharePoint on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such switch in the Microsoft 365 admin center Copilot settings or in Set-SPOTenant at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft Copilot licence (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. Microsoft has not said whether this feature requires the Microsoft Copilot licence."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-25T00:15:23"
changes:
  - date: "2026-12-05"
    note: "First briefing for this roadmap item: launched, with no Microsoft Learn page for the feature and no published licence, default or switch."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 40 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected Why it matters: replaced the claim that Copilot is one selection away from any PDF with the roadmap's own description; added the Copilot auditing page as a source."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 39
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "f3e952660ed9f1f0742d06d182c60e48"
---

## What's changing

Microsoft has added Copilot to PDF review in OneDrive and SharePoint on the web. The roadmap item, titled "Review PDFs using Copilot context menu and AI actions", says Copilot "explains selected text in plain language and lets you customize the prompt for tailored results".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether it is on by default, which users see it, or which licence it needs. It joins an existing Copilot entry point: the Microsoft 365 Copilot release notes for July 29, 2026 describe a floating Copilot button in the OneDrive and SharePoint file previewer that "offers prompts tailored to the file type and quick access to Copilot chat". It is also a separate roadmap item from the Summarize and Explain actions in the Microsoft Edge PDF reader (roadmap 498641), which the release notes say "follow the same enterprise controls and policies already applied to Copilot in Edge"; that statement is about Edge and does not describe this feature.

The roadmap record shows the status as Launched, with release phase General Availability and a target of January CY2026. It lists OneDrive, SharePoint and Microsoft Copilot (Microsoft 365) as products, Web as the platform, and Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD as clouds. No Message center post was supplied for this item.

## Why it matters

The roadmap describes a new way to ask Copilot to explain selected PDF text in OneDrive and SharePoint on the web. Expect contracts, policies and technical documents to be put to Copilot more often, and expect users to act on the plain-language explanation rather than the original wording. For a service owner the open points are who gets it, whether it rides on the Microsoft Copilot licence or on Copilot Chat, and whether it can be switched off on its own.

Microsoft has not stated what happens on arrival, and no source says existing behaviour changes. Because the record already shows Launched, check in your own tenant whether users with and without the Microsoft Copilot licence see the menu, and decide what to tell them.

## Risk assessment

**Data exposure**
- The roadmap describes Copilot explaining text a user selects in a PDF, so expect PDF content the user can already open to be sent to Copilot in a prompt. Confirm with Microsoft whether the sensitivity label and Purview protections you rely on for Copilot apply to this entry point before treating labelled PDFs as covered.

**Security & identity**
- No change documented: Microsoft has not described a new identity, permission or consent model for this feature.

**Autonomy & actions**
- The roadmap describes explanations and custom prompts on selected text. It does not describe Copilot editing, saving or sharing the PDF.

**Change & support**
- Users may meet two Copilot entry points on a PDF: the floating Copilot button in the file previewer and the new context menu. Expect service desk questions about why some colleagues see the menu and others do not, since Microsoft has not published who gets it. No switch for this feature alone is documented (see the controls table).

## Cost and licensing

**Licence.** Microsoft Learn's requirements page says that for Microsoft Copilot "Users need a Microsoft Copilot license", and that "A Microsoft Copilot license isn't required for Copilot Chat". The licensing page says Microsoft Copilot "is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans". Microsoft has not published which of these experiences the PDF context menu belongs to, so whether users without the Microsoft Copilot licence get it is not yet published.

**Indirect costs.** Admin time to test the feature with licensed and unlicensed accounts, and change and adoption time to brief users and the service desk.

**Not yet published.** The licence that unlocks this feature, and any charge or limit specific to it.

## Scope

**Users.** Not yet published: Microsoft has not said whether the feature reaches users with the Microsoft Copilot licence only or Copilot Chat users as well.

**Clouds.** The roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

**Platforms.** Web, in OneDrive and SharePoint, per the roadmap record.

**Roles.** Microsoft Learn says the AI Administrator role "provides access to Copilot and AI administration capabilities without requiring Global Administrator permissions". Assigning licences needs at least the License Administrator or User Administrator role.

**Rollout.** The record shows Launched and General Availability, with a January CY2026 target. No Message center post was supplied, and Microsoft has not described rollout mechanics for this item.

## Governance guidance

### Before rollout
- Open a PDF in OneDrive and in a SharePoint library on the web with one test account that holds the Microsoft Copilot licence and one that does not, and record which accounts see the Copilot context menu.
- Take stock of which users hold the Microsoft Copilot licence (Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses), so the test result tells you who is in scope.
- Ask your Microsoft account team or check Message center for whether a tenant or site setting turns these PDF actions off.

### At rollout
- Brief the service desk that this menu is separate from the floating Copilot button in the file previewer and from the Summarize and Explain actions in the Microsoft Edge PDF reader.
- Tell users that Copilot explanations of contracts, policies and other controlled PDFs are aids to reading, and that the PDF's own wording governs.

### After rollout
- Watch the Microsoft 365 Copilot release notes and Message center for a post on roadmap item 536574 that states the licence, the default or an admin switch, and update your guidance when one appears.
- Review service desk tickets about Copilot on PDFs after the first month to see whether users are confused by the different entry points.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or site-level switch for Copilot actions on PDFs in OneDrive and SharePoint on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such switch in the Microsoft 365 admin center Copilot settings or in Set-SPOTenant at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence (direct assignment)</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Microsoft has not said whether this feature requires the Microsoft Copilot licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for Copilot actions on PDFs in OneDrive and SharePoint on the web at the time of writing (December 2026). The Copilot settings page in the Microsoft 365 admin center lists no OneDrive or SharePoint PDF setting, and the Set-SPOTenant reference has no parameter for Copilot in the file viewer; its Copilot-related parameters, such as KnowledgeAgentScope, control which SharePoint sites the Knowledge Agent feature is available on, which is a different feature.

Licence assignment is shown because it decides who holds the Microsoft Copilot licence, but Microsoft has not said whether this feature requires that licence, so removing it may not remove the menu. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Does the PDF context menu in OneDrive and SharePoint need the Microsoft Copilot licence, or do Copilot Chat users see it too? Watch the Microsoft Copilot requirements page and Message center.
- Is there a tenant-wide or site-level setting that turns these PDF actions off without removing Copilot elsewhere? Watch the Copilot settings page in the Microsoft 365 admin center and the Set-SPOTenant reference.
- Do sensitivity labels and Microsoft Purview protections for Copilot stop these actions on labelled PDFs? Watch the Microsoft Purview documentation for Copilot.
- Are prompts and responses from this menu recorded as Copilot interactions in Purview Audit, like other Copilot use? Watch the Purview Audit documentation.

<!-- rationale
risk: Medium. Users can put selected PDF text to Copilot from OneDrive and SharePoint on the web, and Microsoft Learn documents no switch for this feature at the time of writing.
cost: Low. Licensing for this feature is not yet published; the known cost is admin time to test which users see it and to brief them.
impact: Medium. People who review PDFs in OneDrive and SharePoint on the web notice a new Copilot menu; Microsoft has not published which users get it.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; summary; What's changing; Why it matters / default: The default is unknown because Microsoft has not stated what happens on arrival. | Found: Copilot in OneDrive is bundled as a part of Microsoft Copilot and is always on for licensed users. | Fix: Set defaultState to "on". Replace statements that the default is unpublished with: "Microsoft's Copilot in OneDrive FAQ says it is always on for licensed users; not all features are available to all users in all markets." Cite https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947. The getting-started page explicitly includes PDF context-menu actions in Copilot in OneDrive. | Source: https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947
- [contradicted, blocker] front matter: licensing; summary; What's changing; Cost and licensing; Scope; rationale: cost / licensing: The licensing model and whether Copilot Chat users can use these PDF actions are not yet published. | Found: You need a Microsoft 365 Copilot license to use Copilot in OneDrive and SharePoint. ... Review PDFs from the context menu: Use Copilot actions on a PDF directly from the OneDrive context menu. | Fix: Set licensing.model to "included" and licensing.notes to "PDF context-menu actions are part of Copilot in OneDrive. Microsoft says users need a Microsoft 365 Copilot licence to use Copilot in OneDrive and SharePoint." Cite https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d. Replace repeated claims that the licence or licensed audience is unpublished with that sentence, including the cost rationale and the licence-assignment row's note. Remove the open question about Copilot Chat eligibility. | Source: https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; front matter: changes / absence: Microsoft Learn does not yet describe this specific PDF context-menu feature. | Found: Searched: "536574"; "PDF" "context menu" "Copilot" OneDrive SharePoint. Read Learn release notes and requirements; no matching Learn description. Microsoft's OneDrive support page does list PDF context-menu actions. | Fix: Replace the roadmap-only framing with: "Microsoft's Copilot in OneDrive getting-started page lists PDF context-menu actions and states the licence requirement; the roadmap supplies the description of selected-text explanations and custom prompts." Add https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d to sources.
- [supported, minor] Governance controls / behaviour: Knowledge Agent is a different feature from these PDF context-menu actions. | Found: Copilot in SharePoint brings agentic capabilities into SharePoint so teams can ask questions, run workflows, and create sites, pages, interactive reports, and Office files ... parameter names ... keep the preview naming for compatibility. | Fix: Add https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started to sources for the distinction between the broader SharePoint agentic experience and PDF context-menu actions. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
-->
