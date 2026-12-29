---
title: "Word for Mac: Copilot updates document sections from content in other files"
slug: "m365-copilot-update-document-sections-from-new-sources"
roadmapId: 497939
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let Copilot in Word for Mac refresh parts of a document from other files while keeping formatting. No Learn page or admin switch for it exists yet; review the connected-experiences privacy control and Copilot licences."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says users without the add-on can use Copilot in Word (Microsoft 365 Copilot (Basic)) and add-on holders get the full experience (Premium). Which tier includes this feature is not yet published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["word","macos","m365-copilot","cloud-policy","licensing","oversharing","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap item 497939"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497939"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Which users hold a licence for Microsoft 365 Copilot (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a licence for Microsoft 365 Copilot (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-easier-access-to-researcher-in-microsoft-word","cloud-policy","oversharing","sensitivity-labels","licensing"]
controls:
  - governs: "Whether Copilot features are available in Word and other Office apps on Mac (connected experiences that analyse content)"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE (defaults command, Configuration Profile or MDM)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turns off all Copilot features in Word, Excel, OneNote, Outlook and PowerPoint, not this feature alone. Office Apps Administrator is the recommended Cloud Policy role."
  - governs: "Which users hold a licence for Microsoft 365 Copilot (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Decides the full (Premium) Copilot experience in Word; whether this feature needs the add-on is not yet published."
  - governs: "Tenant-wide switch for updating document sections from other files"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this feature at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-08-04T23:15:38"
changes:
  - date: "2026-12-02"
    note: "New briefing: Microsoft's plan for Copilot in Word for Mac to update document sections from other files, with the existing Copilot controls for Word on Mac."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 41 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the Cloud Policy path to the documented creation route, qualified when Cloud Policy settings apply, and removed an unsupported checklist step and rationale clause."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 43
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "90e4236824a501e8ee871eb0705de7ed"
---

## What's changing

Microsoft plans to let Copilot in Word for Mac refresh parts of a document using content from other files, so a user can bring a section up to date without copying and pasting. The roadmap item states that Copilot keeps the document's formatting while pulling in the latest updates from the new sources.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated which file types or locations can serve as sources, whether the user reviews the change before it is applied, or what happens on arrival.

The roadmap item lists the feature as In development, for Mac, in the Worldwide (Standard Multi-Tenant) cloud, with a General Availability release phase and a target of September CY2025. That target has passed and the record has not been modified since 4 August 2025, so treat the date as out of date until Microsoft revises it.

## Why it matters

This makes Copilot a tool for maintaining documents, not only drafting them: content from one file can be carried into another. That raises the importance of the permissions already set on source files, because Copilot only surfaces organisational data the user can at least view, and of sensitivity labels, whose encryption usage rights Copilot honours.

Microsoft has not stated whether the feature is on for Copilot users when it arrives. No source says existing behaviour changes, so the decision for most tenants is whether the current Copilot controls for Word on Mac (licences and the connected-experiences privacy control) are where they want them, and whether Mac users need guidance on checking updated sections.

## Risk assessment

**Data exposure**
- Content moves from a source file into the open document. Microsoft states that Copilot only surfaces organisational data to which the user has at least view permissions, so the exposure is whatever overshared files a user can already open. See [oversharing](/concepts/oversharing/).
- Encrypted sources: Copilot honours the usage rights a sensitivity label or Information Rights Management grants the user. See [sensitivity labels](/concepts/sensitivity-labels/).

**Security & identity**
- No change documented: the feature works as the signed-in user inside Word.

**Autonomy & actions**
- The roadmap describes Copilot rewriting parts of a document. Whether the user approves each change before it lands is not yet documented.

**Change & support**
- Expect questions from Mac users about why a refreshed section differs from its source, and about which files Copilot used.

## Cost and licensing

Copilot in Word is licensed in two tiers, according to the [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview): users without the Microsoft 365 Copilot add-on licence can use Copilot in Word (Microsoft 365 Copilot (Basic)), and users with the add-on licence get the full experience of Copilot in Word (Microsoft 365 Copilot (Premium)). Some features in both tiers are subject to fair use limits.

Which tier includes updating sections from other files is not yet published. No meter or Copilot Credits charge is documented for this feature at the time of writing (December 2026). The indirect cost is user guidance for Mac users.

## Scope

- **Users:** people using Copilot in Word on Mac; the licence tier the feature needs is not yet published.
- **Platform:** Mac only, per the roadmap record.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. Other clouds are not listed on the record.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; licence assignment is done in the Microsoft 365 admin center.
- **Rollout:** In development, target September CY2025; Microsoft has not published rollout mechanics for this feature.

## Governance guidance

### Before rollout
- Check which Mac users hold a Copilot licence (Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses).
- Confirm the value of the connected-experiences-that-analyze-content control for Mac users, through Cloud Policy or the OfficeExperiencesAnalyzingContentPreference preference, since turning it off removes Copilot features from Word.

### At rollout
- Tell Mac users to compare each refreshed section with its source before sharing the document.
- Watch Message center and the Microsoft 365 Copilot release notes for the item's release, its licence tier and any new setting.

### After rollout
- Collect support questions from Mac users about incorrect or unexpected section updates and feed them into Copilot training.
- Re-check this briefing once Microsoft publishes a support or Learn page for the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Word and other Office apps on Mac (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">Turns off all Copilot features in Word, Excel, OneNote, Outlook and PowerPoint, not this feature alone. Office Apps Administrator is the recommended Cloud Policy role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE (defaults command, Configuration Profile or MDM)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence for Microsoft 365 Copilot (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Decides the full (Premium) Copilot experience in Word; whether this feature needs the add-on is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for updating document sections from other files</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to this feature is documented at the time of writing (December 2026). The two rows that exist govern Copilot in Word on Mac as a whole, not this feature alone.

The connected-experiences control is broad: when it is turned off, Microsoft Copilot features are not available in Word, Excel, OneNote, Outlook and PowerPoint. If the preference is not set, connected experiences that analyse content are available, and when it is enforced through a Configuration Profile or MDM, users cannot change it. Cloud Policy needs the Office Apps Administrator role (recommended), Security Administrator or Global Administrator. Microsoft generally documents Cloud Policy application after an Office app restart, but notes that some privacy-control policies apply without restarting Office apps.

## Open questions

- Does updating sections from other files need the Microsoft 365 Copilot add-on licence, or is it part of Microsoft 365 Copilot (Basic)? Watch the Microsoft 365 Copilot release notes.
- Which sources can Copilot use: files in OneDrive and SharePoint only, or also emails, meetings and local files?
- Does the user review and accept each updated section, or does Copilot apply the change directly?
- Is the feature on for licensed Mac users when it arrives, and will Microsoft announce it in Message center?
- What is the new target date, given that September CY2025 has passed with the item still In development?

<!-- rationale
risk: Low. Copilot only surfaces organisational data a user can already view and honours encryption usage rights, so the feature works inside existing permission boundaries.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) and, in full, with the Microsoft 365 Copilot add-on; which of the two includes this feature is not yet published, so the only known cost is admin and training time.
impact: Medium. Only people using Copilot in Word on Mac would notice.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / Admin UI / admin-path: The printed Microsoft 365 Apps admin center route reaches the connected-experiences-that-analyze-content policy. | Found: On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: Insert 'Start with the basics' after 'Create' in controls[0].ui.path and the rendered table: Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content. The already-cited Cloud Policy overview documents the wizard; the existing Mac privacy docs link documents the final policy label. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[2].ui; controls[2].api; controls[2].note; summary; Governance controls / absence: No feature-specific tenant UI switch or automation operation is documented for updating document sections from other files. | Found: Searched: "Copilot" "Word" "section" "admin" "Graph". Opened Configure Microsoft Copilot settings, Mac privacy preferences, Cloud Policy overview and copilotAdminSetting reference; none documents a section-refresh-specific switch or operation. | Fix: In the summary, replace 'No Learn page or admin switch for it exists yet' with 'Microsoft Learn does not yet document the feature or a feature-specific admin switch'. Keep controls[2].ui and controls[2].api null: the search confirms a documentation gap, not that no switch exists.
-->
