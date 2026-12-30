---
title: "PowerPoint for desktop: Copilot Explain gives a contextual explanation of selected slide content"
slug: "m365-copilot-use-copilot-to-get-a-detailed-and-contextual-explanation"
roadmapId: 516567
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot users of PowerPoint on desktop can right-click an acronym, text box, table, image or whole slide and choose Explain. Launched; no admin action is required, and the existing Copilot controls apply."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's announcement says the feature is available to PowerPoint users with a Microsoft 365 Copilot licence. No price or meter specific to Explain is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["powerpoint","m365-copilot","microsoft-365-apps","privacy","sensitivity-labels","group-policy","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 516567"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516567"
    kind: "roadmap"
  - title: "Get clarity on complex presentations with Explainer in PowerPoint"
    url: "https://techcommunity.microsoft.com/blog/microsoft365insiderblog/get-clarity-on-complex-presentations-with-explainer-in-powerpoint/4479559"
    kind: "blog"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Explain requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Explain requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-explain-slide-selection-during-powerpoint-live","m365-copilot-copilot-can-edit-your-document-in-powerpoint-499655","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Whether Copilot features, Explain included, are available in PowerPoint on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Also turns off other connected experiences that analyse content. The page says the policy can also be set with Cloud Policy."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which Explain requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
  - governs: "Whether presentations with a chosen sensitivity label are excluded from Copilot in PowerPoint"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Per label. Not available in the Microsoft Purview portal. Labelled content stays available to Copilot in Teams and Copilot Chat."
  - governs: "Admin switch for the Explain option alone"
    scope: "tenant"
    ui: null
    api: null
    note: "The documented controls act on Copilot in PowerPoint as a whole."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-04"
    note: "New briefing on Explain in Copilot in PowerPoint for desktop, with the licence and the connected-experiences and label controls that govern it."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 40
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "96aa4bb7c7dabf7edbc3ee5a08b4b7af"
---

## What's changing

Copilot in PowerPoint gains an **Explain** option that gives a detailed, contextual explanation of whatever the user selects in a presentation. The roadmap item lists an acronym, a text box, an image or a complete slide as things that can be explained.

Microsoft's announcement on the Microsoft 365 Insider blog (December 2025), which calls the feature Explainer, describes the steps: open a presentation in PowerPoint on Windows or Mac, right-click an object such as a text box, a chunk of text, a slide or a table, and select **Explain**. The explanation appears in the Copilot side pane. The Microsoft 365 Copilot release notes for 24 February 2026 describe the same option on the right-click menu, covering acronyms, text boxes, tables, images and entire slides; the notes for 16 June 2026 say Explain was then extended to shapes and images.

This item covers the Desktop platform. Microsoft lists the same feature under roadmap items 516565 (Mac) and 516566 (Web), each with its own record. This record's status is Launched, with a General Availability target of November CY2025, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Explain is another entry point into Copilot in PowerPoint rather than a separate service. The announcement says it is available to users with a Microsoft 365 Copilot licence on a supported build, so licensed users on current builds already have it without any admin step.

For a service owner the practical effects are on support and expectations. Users will reuse Copilot's explanation of an unfamiliar acronym or chart in speaker notes or emails. Microsoft's own Copilot privacy page warns that generative AI responses aren't guaranteed to be 100% factual, which matters most when a slide uses internal jargon that Copilot may interpret wrongly.

## Risk assessment

**Data exposure**
- Explain is a Copilot feature in PowerPoint. Turning off connected experiences that analyse content removes Copilot features from PowerPoint, and a sensitivity label with BlockContentAnalysisServices excludes labelled presentations from Microsoft 365 Copilot in the Office apps (rows 1 and 3).

**Security & identity**
- No change documented: Explain is used on a presentation the user has open in PowerPoint.

**Autonomy & actions**
- No change: the announcement describes the explanation appearing in the Copilot side pane and does not describe Explain changing the slide.

**Change & support**
- Expect questions about wrong expansions of internal acronyms; Microsoft states that generative AI responses aren't guaranteed to be 100% factual.
- The option depends on build: Version 2510 (Build 19328.20072) or later on Windows, per the announcement.

## Cost and licensing

**Licence.** Microsoft's announcement (Microsoft 365 Insider blog, December 2025) says the feature is available to PowerPoint users with a Microsoft 365 Copilot licence, running Windows Version 2510 (Build 19328.20072) or later. Licences are assigned in the Microsoft 365 admin center or with Set-MgUserLicense (row 2).

**Meter.** No meter or per-use charge for Explain is published.

**Indirect cost.** Help-desk and adoption time to tell licensed users the option exists and how far to trust its explanations.

## Scope

- **Users:** PowerPoint users with a Microsoft 365 Copilot licence, according to Microsoft's announcement.
- **Platform:** the roadmap record lists Desktop; the announcement gives Windows Version 2510 (Build 19328.20072) or later. The Mac and Web versions are separate roadmap items (516565, 516566).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Rollout:** status Launched, General Availability, target November CY2025.
- **Dependency:** Microsoft states that Copilot features are not available in PowerPoint where connected experiences that analyse content are turned off.

## Governance guidance

### Before rollout
- Confirm whether the Group Policy setting Allow the use of connected experiences in Office that analyze content is disabled for any users, since that also removes Explain and other Copilot features in PowerPoint.
- Check which sensitivity labels carry BlockContentAnalysisServices, so you know which presentations are excluded from Copilot in PowerPoint.

### At rollout
- Tell Microsoft 365 Copilot licence holders that Explain is on the right-click menu in PowerPoint and that its answers appear in the Copilot side pane.
- Advise users to check Copilot's expansion of internal acronyms before reusing it in speaker notes or documents.

### After rollout
- Review Microsoft 365 Copilot licence assignments in Billing > Licenses, since the licence decides who gets Explain.
- Watch the Microsoft 365 Copilot release notes for further changes to Explain, as with the June 2026 extension to shapes and images.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, Explain included, are available in PowerPoint on Windows</strong><br><small>User</small><br><small class="controls__note">Also turns off other connected experiences that analyse content. The page says the policy can also be set with Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which Explain requires</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether presentations with a chosen sensitivity label are excluded from Copilot in PowerPoint</strong><br><small class="controls__note">Per label. Not available in the Microsoft Purview portal. Labelled content stays available to Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for the Explain option alone</strong><br><small>Tenant</small><br><small class="controls__note">The documented controls act on Copilot in PowerPoint as a whole.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that turns off Explain on its own at the time of writing (December 2026); the documented controls act on Copilot in PowerPoint as a whole. Disabling the connected-experiences policy also affects other connected experiences that analyse content, such as PowerPoint Designer and Translator. The sensitivity label setting has no Microsoft Purview portal path and is set in Security & Compliance PowerShell, and its page notes that labelled content remains available to Microsoft 365 Copilot in other scenarios, for example Teams and Microsoft 365 Copilot Chat. See /concepts/sensitivity-labels/, /concepts/group-policy/ and /concepts/licensing/.

## Open questions

- Will Microsoft add an admin setting to turn off Explain separately from the rest of Copilot in PowerPoint? Watch the Microsoft 365 Copilot release notes.
- Do users with Microsoft 365 Copilot Chat but no Microsoft 365 Copilot licence get Explain in PowerPoint for desktop? The announcement names only the Microsoft 365 Copilot licence.
- Are Explain requests recorded in the audit log differently from other Copilot in PowerPoint prompts? Microsoft has not described this for the feature.

<!-- rationale
risk: Low. Explain works on a presentation the user already has open, as part of Copilot in PowerPoint, and the connected-experiences policy and sensitivity label settings that govern Copilot in PowerPoint apply to it.
cost: None. Microsoft's announcement makes Explain available to PowerPoint users with a Microsoft 365 Copilot licence; no separate charge or meter for it is published.
impact: Medium. Microsoft 365 Copilot licence holders using PowerPoint on a supported desktop build get a new Explain option on the right-click menu.
-->
