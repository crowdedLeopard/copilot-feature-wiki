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
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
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
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 37
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "7a04eb4b3dad4d42d088fc673a398b22"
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
- Review permissions on the shared libraries Mac users are likely to draw content from, so Copilot cannot carry overshared material into new documents.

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
<tr><td data-label="Control"><strong>Whether Copilot features are available in Word and other Office apps on Mac (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">Turns off all Copilot features in Word, Excel, OneNote, Outlook and PowerPoint, not this feature alone. Office Apps Administrator is the recommended Cloud Policy role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE (defaults command, Configuration Profile or MDM)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence for Microsoft 365 Copilot (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Decides the full (Premium) Copilot experience in Word; whether this feature needs the add-on is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for updating document sections from other files</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to this feature is documented at the time of writing (December 2026). The two rows that exist govern Copilot in Word on Mac as a whole, not this feature alone.

The connected-experiences control is broad: when it is turned off, Microsoft Copilot features are not available in Word, Excel, OneNote, Outlook and PowerPoint. If the preference is not set, connected experiences that analyse content are available, and when it is enforced through a Configuration Profile or MDM, users cannot change it. Cloud Policy needs the Office Apps Administrator role (recommended), Security Administrator or Global Administrator, and applies only after the Office app restarts.

## Open questions

- Does updating sections from other files need the Microsoft 365 Copilot add-on licence, or is it part of Microsoft 365 Copilot (Basic)? Watch the Microsoft 365 Copilot release notes.
- Which sources can Copilot use: files in OneDrive and SharePoint only, or also emails, meetings and local files?
- Does the user review and accept each updated section, or does Copilot apply the change directly?
- Is the feature on for licensed Mac users when it arrives, and will Microsoft announce it in Message center?
- What is the new target date, given that September CY2025 has passed with the item still In development?

<!-- rationale
risk: Low. Copilot only surfaces organisational data a user can already view and honours encryption usage rights, so the feature works inside existing permission boundaries.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) and, in full, with the Microsoft 365 Copilot add-on; which of the two includes this feature is not yet published, so the only known cost is admin and training time.
impact: Medium. Only people using Copilot in Word on Mac would notice, and they choose when to use it.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls: first row / admin-path: The printed Cloud Policy route through an existing policy configuration and Choose the scope reaches the named privacy setting on its cited page. | Found: On the Policy configurations page, select Create. ... On the Choose the scope page ... On the Configure Settings page, select the policies that you want to include in the policy configuration. | Fix: Use the documented creation route: 'Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content'. Set this side's docs to https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences, which names the setting and links to the already-cited Cloud Policy overview for the wizard route. The existing docs page does not contain the named setting; the current route omits Create while mixing editing with creation-wizard steps. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, blocker] Governance controls: final sentence / behaviour: Cloud Policy applies only after the Office app restarts. | Found: Policies from Cloud Policy are applied only when the Office app is restarted. ... Some policies related to privacy controls will apply without restarting any Office apps. | Fix: Replace 'and applies only after the Office app restarts' with '. Microsoft generally documents Cloud Policy application after an Office app restart, but notes that some privacy-control policies apply without restarting Office apps.' | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Users choose when to use this feature. | Found: Searched: "Copilot" "update document sections" default sources review rollout; Copilot Word Mac "update document sections" "new sources" licensing sources review. Read roadmap and current/2025 release notes; no passage specifies how users invoke this feature. | Fix: Remove 'and they choose when to use it' from the impact rationale; retain 'Medium. Only people using Copilot in Word on Mac would notice.'
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The governance checklist's source-library permissions check is represented in the controls table. | Found: Review permissions on the shared libraries Mac users are likely to draw content from ... [The table contains only connected experiences, direct licence assignment and an undocumented feature-specific switch.] | Fix: The Before rollout step 'Review permissions on the shared libraries Mac users are likely to draw content from' has no corresponding permissions-control row. Remove this checklist bullet to align the checklist with the existing table without adding an unverified control.
-->
