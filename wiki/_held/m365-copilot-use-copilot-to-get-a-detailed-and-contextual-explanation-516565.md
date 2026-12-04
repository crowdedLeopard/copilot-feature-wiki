---
title: "PowerPoint for Mac: Copilot explains a selected acronym, text box, image or slide"
slug: "m365-copilot-use-copilot-to-get-a-detailed-and-contextual-explanation-516565"
roadmapId: 516565
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot users in PowerPoint for Mac can right-click content and choose Explain to get an explanation in the Copilot pane. Launched; no admin action is needed beyond deciding who holds the licence and telling users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with the Microsoft 365 Copilot licence, which Microsoft's Copilot overview describes as an add-on. Microsoft publishes no separate price or meter for Explain."
audiences: ["m365-admin","change-adoption"]
tags: ["powerpoint","m365-copilot","macos","cloud-policy","licensing","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 516565"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516565"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Get clarity on complex presentations with Explainer in PowerPoint"
    url: "https://techcommunity.microsoft.com/blog/microsoft365insiderblog/get-clarity-on-complex-presentations-with-explainer-in-powerpoint/4479559"
    kind: "blog"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-explain-slide-selection-during-powerpoint-live","cloud-policy","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","licensing","enterprise-data-protection"]
controls:
  - governs: "Whether Copilot features in PowerPoint for Mac, Explain included, are available"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference, value FALSE (Configuration Profile or MDM)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turns off Copilot features in PowerPoint, Word, Excel, Outlook and OneNote, not Explain alone. Office Apps Administrator recommended for Cloud Policy."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which Microsoft ties Explain to"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Removing the licence removes all Microsoft 365 Copilot features for that user."
  - governs: "Setting that turns off Explain alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Explain-specific setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-04"
    note: "New briefing for the Mac release of Explain in PowerPoint (roadmap item 516565)."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "a9e063e797b63cdc103e14e3e9eae3bd"
---

## What's changing

PowerPoint for Mac gains an **Explain** option: a user right-clicks an acronym, a text box, a table, an image or a whole slide and Copilot returns an explanation of the selected object. Microsoft's announcement says the explanation appears in the Copilot side pane and is meant to give insights specific to the slide rather than a generic summary. The Microsoft 365 Copilot release notes describe it as choosing "Explain" from the contextual menu that appears when right-clicking objects or content.

Microsoft's announcement says the feature is available to PowerPoint users with a Microsoft 365 Copilot licence running PowerPoint for Mac Version 16.103 (Build 25110343) or later. It names no setting an administrator has to turn on. That announcement was posted on the Microsoft 365 Insider blog in December 2025. A later release-notes entry says Explain was extended to shapes and images.

This briefing covers roadmap item 516565, the Mac release. The roadmap status is Launched, release phase General Availability, with a target of November CY2025, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for the web under item 516566 and for desktop under item 516567.

## Why it matters

For most tenants this is a change for users, not for administrators. Licensed users on supported Mac builds get Explain without any admin step, so expect questions from people who find a new item on the right-click menu, and expect some to rely on the answers when they read decks they did not write. Microsoft's own privacy guidance says AI-generated responses are not guaranteed to be fully factual, which matters when the thing being explained is an internal acronym or a figure on a slide.

The controls are the ones that already govern Copilot in PowerPoint: who holds the Microsoft 365 Copilot licence, and the privacy policy for connected experiences that analyse content. Microsoft Learn documents no setting that turns off Explain alone at the time of writing (December 2026), so a tenant that wants Copilot in PowerPoint but not Explain has no documented way to separate the two.

## Risk assessment

**Data exposure**
- Explain sends the object the user selects to Copilot. That content is already open in the user's presentation. Microsoft has not said whether Copilot also draws on web results or other organisational content when it explains an acronym.
- Microsoft's Copilot overview says Microsoft 365 Copilot is protected by Enterprise Data Protection (EDP) when users sign in with Microsoft Entra accounts. See [/concepts/enterprise-data-protection/](/concepts/enterprise-data-protection/).

**Security & identity**
- No change: the feature runs as the signed-in user inside PowerPoint and introduces no new identity or permission.

**Autonomy & actions**
- No change: Explain answers in the Copilot pane when a user asks. Microsoft's description does not say it edits the slide.

**Change & support**
- A new right-click option appears for licensed Mac users. Answers can be wrong, and users reading unfamiliar decks may take them as authoritative.
- The documented controls that remove it, licence removal and the connected-experiences policy, also remove the other Copilot features in PowerPoint and, for the policy, in Word, Excel, Outlook and OneNote.

## Cost and licensing

**Licence.** Microsoft's Insider blog announcement says the feature is available to PowerPoint users with a Microsoft 365 Copilot licence. Microsoft's Copilot overview describes that as the Microsoft 365 Copilot add-on licence. The overview also describes a Microsoft 365 Copilot (Basic) experience in which users without the add-on can use Copilot in PowerPoint; Microsoft has not said whether Explain is part of that experience.

**Meter.** Microsoft publishes no separate price, meter or credit rate for Explain.

**Indirect costs.** Communication to licensed Mac users, and help-desk time for questions about the new menu item.

## Scope

- **Users:** PowerPoint users with a Microsoft 365 Copilot licence, according to Microsoft's announcement.
- **Platform:** Mac, as the roadmap record lists it. The announcement gives Version 16.103 (Build 25110343) or later. The web and desktop releases are separate roadmap items (516566 and 516567).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** status Launched, General Availability, target November CY2025.
- **Roles:** assigning licences needs at least the License Administrator or User Administrator role; Cloud Policy configurations are managed by the Office Apps Administrator role (recommended), Security Administrator or Global Administrator.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, since Microsoft ties Explain to that licence.
- Decide whether any group should be kept from Copilot features in PowerPoint for Mac, and if so set the Cloud Policy setting Allow the use of connected experiences in Office that analyze content, or the OfficeExperiencesAnalyzingContentPreference preference through your Mac management tool, for that group.

### At rollout
- Tell licensed Mac users where Explain is (right-click an object, then Explain) and that answers appear in the Copilot pane.
- Remind users that Copilot answers can be wrong and should be checked before they are repeated, especially for internal acronyms.

### After rollout
- Confirm that managed Macs are on PowerPoint for Mac Version 16.103 or later if users report that Explain is missing.
- Recheck the Cloud Policy configuration priority if a group that should not have Copilot features still sees Explain.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features in PowerPoint for Mac, Explain included, are available</strong><br><small>User</small><br><small class="controls__note">Turns off Copilot features in PowerPoint, Word, Excel, Outlook and OneNote, not Explain alone. Office Apps Administrator recommended for Cloud Policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference, value FALSE (Configuration Profile or MDM)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which Microsoft ties Explain to</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Removing the licence removes all Microsoft 365 Copilot features for that user.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that turns off Explain alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Explain-specific setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The connected-experiences control is broad: Microsoft's privacy guidance says that turning off connected experiences that analyse content makes Microsoft Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only Explain. On a Mac, if the preference is not set, those experiences are available; users signed in with a work or school account cannot turn them off themselves. Cloud Policy settings take precedence over preference settings. Cloud Policy is managed with the Office Apps Administrator role (recommended); licence assignment needs at least License Administrator or User Administrator. Removing the Microsoft 365 Copilot licence removes every feature that licence provides.

## Open questions

- Does Explain draw only on the presentation, or also on web results or other organisational content when it explains an acronym? Watch the Copilot in PowerPoint support pages.
- Is Explain available to Microsoft 365 Copilot (Basic) users without the add-on licence, given that the Basic experience includes Copilot in PowerPoint? Watch the Microsoft Copilot overview on Learn.
- Will Microsoft add a Cloud Policy setting or Mac preference that turns off Explain without turning off the rest of Copilot in PowerPoint?
- Is Version 16.103 (Build 25110343), given in the Insider announcement, also the minimum for the general-availability release on Mac? Watch the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. Explain works on content the user already has open in PowerPoint, inside Copilot in PowerPoint, which the existing connected-experiences policy and licence assignment already govern.
cost: None. Microsoft's announcement says Explain is available to PowerPoint users with a Microsoft 365 Copilot licence; Microsoft publishes no separate charge or meter for it.
impact: Medium. Users with a Microsoft 365 Copilot licence on PowerPoint for Mac see a new Explain option when they right-click content.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: Explain introduces no new identity or permission. | Found: Searched: "PowerPoint" "Explainer" permissions identity. Opened the Explainer announcement and Copilot privacy guidance; the latter documents user access boundaries, but neither establishes that this feature introduces no identity or permission. | Fix: Replace the Security & identity bullet with: "Microsoft's Copilot privacy guidance says Copilot presents only data each individual can access using the same underlying data-access controls as other Microsoft 365 services." Cite https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy.
- [unsupported, blocker] controls[0].ui; Governance controls table / admin-path: The cited Cloud Policy overview documents the route through policy configuration to Allow the use of connected experiences in Office that analyze content. | Found: Searched: opened overview-cloud-policy and mac-privacy-preferences. The overview documents Policy Management and Configure Settings, but not the named control; the Mac privacy page names that control and links to the overview. | Fix: Set controls[0].ui.docs to https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences, which documents the control itself. Use the creation route documented by the already-cited Cloud Policy overview: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content". Apply the same changes to the rendered table.
- [contradicted, blocker] controls[1].note; Risk assessment: Change & support; Governance controls / applicability: Removing the Microsoft 365 Copilot add-on licence removes all Microsoft 365 Copilot features for the user, including the other Copilot features in PowerPoint. | Found: Microsoft 365 Copilot (Basic) refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). ... Microsoft 365 apps (Word, Excel, PowerPoint, and OneNote) | Fix: Replace the licence-removal sentence in controls[1].note and the corresponding rendered note with: "Licence assignment controls entitlement to the Microsoft 365 Copilot add-on; Microsoft also documents an in-app Basic experience without that add-on." In Change & support, replace the final bullet with: "The connected-experiences policy removes Copilot features in PowerPoint, Word, Excel, Outlook and OneNote, not only Explain." Keep the narrower Governance controls statement about features that the licence itself provides; do not describe licence removal as disabling all Copilot capabilities. Cite https://learn.microsoft.com/copilot/plan/copilot-overview. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
