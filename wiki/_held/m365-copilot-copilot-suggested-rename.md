---
title: "OneDrive on the web: Copilot suggests file names in the rename dialog and after upload"
slug: "m365-copilot-copilot-suggested-rename"
roadmapId: 564909
topic: "m365-copilot"
products: ["OneDrive","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans for Copilot to suggest three file names from a file's content when users rename or upload a file in OneDrive on the web. Default, licence and a feature switch are not yet documented; tell users before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "add-on"
  notes: "The roadmap lists the item under Microsoft Copilot (Microsoft 365). Microsoft Learn says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. Nothing specific to suggested rename is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","m365-copilot","copilot","sensitivity-labels","dlp","user-experience","licensing"]
sources:
  - title: "Microsoft 365 Roadmap item 564909"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564909"
    kind: "roadmap"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web","onedrive-prompt-gallery-for-copilot","onedrive-convert-copilot-response-into-a-word-file"]
controls:
  - governs: "Tenant-wide switch for Copilot suggested rename in OneDrive"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this feature at the time of writing (December 2026)."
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
    note: "Context only: Microsoft has not published whether suggested rename requires a Microsoft Copilot licence."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-13"
roadmapModified: "2026-05-29T22:30:02"
changes:
  - date: "2026-12-01"
    note: "New briefing on Copilot suggested rename in OneDrive on the web, based on the roadmap item."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 30 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 32 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected the DLP note to say what Copilot DLP's label rule covers (stored files, tenant E5 licence) and narrowed that open question; removed claims that nothing is renamed without a user and that every web user sees the dialogs."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 39
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "ed05ca94a33a4c9f4defd06e5ebd75d6"
---

## What's changing

Microsoft plans a Copilot feature in OneDrive on the web that reads a file's content and suggests clearer names for it. Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap item's description.

The roadmap item states that Copilot Suggested Rename analyses a file's content, presents three recommended names in the rename dialog, and lets the user pick one with a single click. Suggestions are planned in two places: the rename dialog for supported files, and the notification that appears after a single supported file is uploaded. Supported types listed are Word (DOCX), PowerPoint (PPTX), Excel (XLSX), PDF, Markdown (MD) and images.

Microsoft has not stated whether the suggestions appear for every user on arrival or need an administrator or user to turn them on. The item is **In development**, targeted for **June CY2026**, for General Availability on the Web platform in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status remains In development, so treat the date as slipped and watch Message center for a rollout notice.

## Why it matters

This puts an AI-generated suggestion in front of users at two routine moments, renaming and uploading. The suggestion is built from the file's content, so a proposed name can surface wording from inside a document, such as a client or project name, into a file name that anyone who can see the file will read. The roadmap describes users picking a suggested name with a click; it does not describe autonomous renaming.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes for unlicensed users, but the item describes suggestions in the rename dialog and after a single supported-file upload, so expect questions to the service desk and plan a short note to users before rollout.

## Risk assessment

**Data exposure**
- Suggested names are drawn from file content. A name a user accepts can carry sensitive wording out of the document into the file name, which anyone who can see the file will read. No control specific to the suggestions is documented.
- Copilot DLP can exclude supported files with selected sensitivity labels from Microsoft 365 Copilot processing, including stored files. A tenant E5 licence is required to configure this label-based control.

**Security & identity**
- No change documented: the roadmap describes suggestions for files the user is already renaming or has just uploaded, and no new sharing or permission is described.

**Autonomy & actions**
- The roadmap says the user picks a suggestion with a click. Copilot is not described as renaming files on its own.

**Change & support**
- Expect users to accept suggestions that do not follow the organisation's file naming rules. Processes that look a file up by its name, such as scripts or flows, should be checked by their owners.

## Cost and licensing

The roadmap item lists the products as OneDrive and Microsoft Copilot (Microsoft 365). [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans. Microsoft has not published whether suggested rename requires that licence or is also offered to users without it.

No meter or usage charge is documented for this feature at the time of writing. The known cost is the time to brief users and handle support questions.

## Scope

- **Users:** OneDrive users on the web who rename a supported file or upload a single supported file, as the roadmap describes. Which licences are in scope is not yet published.
- **File types:** DOCX, PPTX, XLSX, PDF, MD and images, per the roadmap.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Platforms:** Web.
- **Release phase:** General Availability.
- **Roles:** no admin role is documented for this feature. Microsoft Copilot settings in the Microsoft 365 admin center are managed with a role such as AI Administrator.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence in the Microsoft 365 admin center, so you can scope communication quickly if Microsoft confirms the feature needs that licence.
- Draft a short user note explaining that suggested names come from the file's content and should be checked before accepting.
- Identify libraries or processes where file names are fixed by convention or referenced by scripts, and tell their owners.

### At rollout
- Watch Message center for a post on Copilot suggested rename that states the default and any admin setting.
- Test the rename dialog and the post-upload notification in OneDrive on the web with a licensed and an unlicensed account.
- Test a file carrying a sensitivity label to see whether suggestions appear for it.

### After rollout
- Collect service desk tickets about unexpected file names or broken links in the first weeks.
- Recheck the Copilot settings page in the Microsoft 365 admin center for a OneDrive or suggested rename setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot suggested rename in OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Context only: Microsoft has not published whether suggested rename requires a Microsoft Copilot licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no switch for suggested rename at the time of writing (December 2026): the Copilot settings page in the Microsoft 365 admin center lists no OneDrive setting, and Set-SPOTenant has no parameter for it. Licence assignment decides who holds Microsoft Copilot, but Microsoft has not published that suggested rename needs it, so treat that row as context, not as a control over this feature. [Copilot DLP](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about) can exclude supported files with selected sensitivity labels from Microsoft 365 Copilot processing, including stored files. A tenant E5 licence is required to configure this label-based control.

## Open questions

- Is suggested rename on by default for all OneDrive web users, and is there a tenant or user setting to turn it off? Watch Message center.
- Does it require a Microsoft Copilot licence, or is it offered to users with Copilot Chat only?
- How does the new rename dialog reflect a Copilot DLP restriction on a supported labelled file?
- Is the rename that follows a suggestion logged in the audit log as an ordinary file rename, or with a Copilot event?
- What is the revised target date, given that June CY2026 has passed with the item still In development? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. The roadmap describes name recommendations and user selection with a click, not autonomous renaming.
cost: Low. The only cost the sources show is communication and support time. Microsoft has not published whether suggested rename needs a Microsoft Copilot licence.
impact: Medium. OneDrive web users who rename files or upload a single supported file will see suggestions; how many depends on licensing Microsoft has not published.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] rationale: impact; front matter: defaultState; What's changing / consistency: The impact rationale promises that users who rename or upload supported files will see suggestions, despite the page saying the arrival default is not stated. | Found: defaultState: "unknown"; "Microsoft has not stated what happens on arrival."; "OneDrive web users who rename files or upload a single supported file will see suggestions; how many depends on licensing Microsoft has not published." | Fix: Replace the impact rationale with: "Medium. The roadmap plans suggestions in OneDrive web rename dialogs and after a single supported-file upload. Microsoft has not stated the arrival default or which users are entitled to this feature."
-->
