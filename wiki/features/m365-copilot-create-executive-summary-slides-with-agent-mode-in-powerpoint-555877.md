---
title: "PowerPoint on the web: Copilot Agent Mode creates executive summary slides"
slug: "m365-copilot-create-executive-summary-slides-with-agent-mode-in-powerpoint-555877"
roadmapId: 555877
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Web PowerPoint users can ask Copilot Agent Mode, now Edit with Copilot, for an Executive Summary slide (roadmap item 555877, Launched). It needs a Microsoft 365 Copilot licence; the default and any setting for it are not yet published."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Copilot service description lists Edit with Copilot in PowerPoint, formerly Agent Mode, as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot license. It does not separately list executive summary slides."
audiences: ["m365-admin","change-adoption"]
tags: ["powerpoint","m365-copilot","copilot","licensing"]
sources:
  - title: "Microsoft Copilot - Service Descriptions"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "user: assignLicense"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 555877"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555877"
    kind: "roadmap"
videos: []
related: ["m365-copilot-powerpoint-agent","m365-copilot-reference-webpages-when-creating-a-presentation-with-agent-mode-in-powerpoint","m365-copilot-reference-a-teams-meeting-or-chat-when-creating-a-presentation-with-ag-555883","m365-copilot-attach-and-reference-an-image-when-creating-a-presentation-with-copilo-555882"]
controls:
  - governs: "Which users hold a Microsoft 365 Copilot licence (the licence experience that covers Copilot in PowerPoint)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Existing route for licences, not a switch for this feature. The service description lists Edit with Copilot in PowerPoint as needing a Microsoft 365 Copilot license. Role: License Administrator or User Administrator."
confidence: "medium"
created: "2026-11-25"
updated: "2026-12-01"
roadmapModified: "2026-04-21T23:00:01"
changes:
  - date: "2026-11-25"
    note: "First briefing for roadmap item 555877 (PowerPoint on the web): covers the roadmap description, the Copilot licence experiences and the licence-assignment control."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 37 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after the independent check: Graph licence permission scopes, rollout wording (safe deployment model) and the third-party cookie prerequisite for PowerPoint on the web."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected licensing: Agent Mode is now Edit with Copilot, which the Microsoft Copilot service description lists as a Microsoft 365 Copilot (Premium) feature needing a Microsoft 365 Copilot licence; fixed the checklist admin path."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 52
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c12641e9645cec1da9c12b291446fcd5"
---

## What's changing

Copilot can draft an Executive Summary slide for a presentation when a user works with Agent Mode in PowerPoint. The roadmap item says Copilot "delivers a polished draft that highlights your key points and provides a clear, executive ready summary". Its status is Launched, the release phase is General Availability, the target date is March CY2026, and it covers Worldwide (Standard Multi-Tenant) on the Web platform.

Microsoft lists the feature under three roadmap ids with the same status, target date, release phase and cloud, one per platform: 555875 (Mac), 555876 (Desktop) and 555877 (Web). This briefing covers the Web item only.

Microsoft Learn does not describe this feature at the time of writing (November 2026), so what this page says about its behaviour is the roadmap's description. Microsoft has not stated whether it is on or off by default, and no source says existing behaviour changes.

## Why it matters

An executive summary is the slide senior readers are most likely to read, so an AI-drafted version carries more weight than most generated content. If Copilot misstates or omits a point, the error reaches people who may not read the rest of the deck. The roadmap calls the output a draft, which puts the review on the user.

If nobody acts, Microsoft has not stated what happens on arrival, and no source says anything else changes. Plan on licensed users of PowerPoint on the web being able to try it, and use a small pilot to confirm that rather than assuming either way.

## Risk assessment

**Data exposure**

- The roadmap describes a summary of the user's presentation and names no other data source. Microsoft's Copilot overview says Microsoft 365 Copilot (Premium) uses both web and organisational data via Microsoft Graph, but Learn does not say whether this feature reads anything beyond the open deck, so confirm that in a pilot.
- Microsoft says Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) are protected by Enterprise Data Protection when users sign in with Microsoft Entra accounts.

**Security & identity**

- Learn describes no permission or identity model specific to this feature. No change is documented to who can see a deck or its slides.

**Autonomy & actions**

- The roadmap describes one outcome: a draft summary slide. It names no action outside the presentation.

**Change & support**

- Expect questions about why some users see Agent Mode or the summary and others do not: the Microsoft Copilot service description lists Edit with Copilot in PowerPoint as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot license, while Copilot Chat in PowerPoint is listed for Microsoft 365 Copilot (Basic) and Premium users.
- Tell users to read the generated slide against the deck before sharing it; a summary can read as authoritative whatever its accuracy.

## Cost and licensing

**Licence.** Agent Mode is now called Edit with Copilot; Microsoft's release notes title the Excel entry "Edit with Copilot in Excel to enhance your productivity (formerly Agent Mode)". The Microsoft Copilot service description lists Edit with Copilot in PowerPoint as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot license; Microsoft does not separately name executive summary slides in that table. The same table lists Copilot Chat in Word, Excel, PowerPoint and OneNote for Microsoft 365 Copilot (Basic) and Premium users, which is a separate entry from editing.

**Meter and limits.** The overview says some features are subject to fair use limits. A fair use limit or meter specific to this feature is not yet published, and the roadmap item names none.

**Indirect cost.** Admin time to pilot the feature, and user time to review generated slides.

## Scope

- **Platform and cloud:** the roadmap record lists Web and Worldwide (Standard Multi-Tenant). Mac (555875) and Desktop (555876) are separate roadmap items.
- **Users:** people with a Microsoft 365 Copilot licence. The Microsoft Copilot service description lists Edit with Copilot in PowerPoint as a Microsoft 365 Copilot (Premium) feature; it does not separately name executive summary slides.
- **Rollout:** the record gives status Launched, release phase General Availability and target March CY2026. Microsoft describes a safe deployment model for Copilot features, gradually rolling out to a subset of users within a tenant before expanding across the organisation. A rollout window and default specific to executive summary slides are not stated.
- **Prerequisites:** prerequisites additional to existing Copilot requirements are not stated for executive summary slides. Copilot in PowerPoint for the web requires third-party cookies to be enabled.

## Governance guidance

### Before rollout

- Check which Copilot experience each PowerPoint web user holds, in the Microsoft 365 admin center under Users > Active users > user > Licenses and Apps > Licenses (the control in the table). A License Administrator or User Administrator is needed to assign licences.
- Pick a pilot group of PowerPoint web users, and record whether Agent Mode and the Executive Summary slide appear for each licence experience.

### At rollout

- Tell pilot users that the generated slide is a draft and must be checked against the deck before it is shared.
- Assign or change licences for pilot users only through the control in the table, so results can be tied to a licence.

### After rollout

- Watch the Microsoft 365 Copilot release notes and Message center for an entry that names executive summary slides, and for any statement of default or setting.
- Sample decks that use the generated slide for accuracy, and feed what you find into your Copilot usage guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (the licence experience that covers Copilot in PowerPoint)</strong><br><small>User</small><br><small class="controls__note">Existing route for licences, not a switch for this feature. The service description lists Edit with Copilot in PowerPoint as needing a Microsoft 365 Copilot license. Role: License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Licence assignment decides which Copilot experience a user has. It is not a switch for this feature; the Microsoft Copilot service description lists Edit with Copilot in PowerPoint as requiring a Microsoft 365 Copilot license.

Microsoft's Copilot settings page lists settings for user access, data access, Copilot actions and other areas, and none names PowerPoint, Agent Mode or executive summary slides at the time of writing (November 2026). Assigning licences needs at least the License Administrator or User Administrator role. The Graph PowerShell route accepts User.ReadWrite.All or another permission listed in the Assign license reference; LicenseAssignment.ReadWrite.All is the least-privileged permission.

## Open questions

- Does a fair use limit or any other limit apply specifically to executive summary slides? Watch the Copilot overview and the release notes on Microsoft Learn.
- Is the feature on by default for licensed users of PowerPoint on the web, and does Microsoft document a setting that turns it off separately? Watch Message center and the Copilot settings page.
- Does Copilot read anything beyond the open presentation when it drafts the summary? Watch the Learn pages for Copilot in PowerPoint.

<!-- rationale
risk: Low. The roadmap describes a draft summary slide for the user's own presentation, and Microsoft Learn describes no new data access, connection or autonomous action for it.
cost: Low. The Microsoft Copilot service description lists Edit with Copilot in PowerPoint as a Microsoft 365 Copilot (Premium) feature that needs a Microsoft 365 Copilot licence; Microsoft publishes no meter specific to this feature, so the known extra cost is admin time.
impact: Low. People who build decks with Copilot in PowerPoint on the web notice it; the roadmap item names no change for other users and no administrator step.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; front matter: licensing.notes; Cost and licensing / behaviour: Agent Mode in PowerPoint is now editing with Copilot. | Found: Editing with Copilot in Excel, PowerPoint, and Word is a way to create content within the Microsoft Copilot experience ... In previous releases, this was marketed as "Agent Mode" but is now integrated into the regular Copilot experience. | Fix: Add https://support.microsoft.com/office/copilot-frontier/get-started-editing-with-copilot-in-office to sources and cite it for the former Agent Mode name in PowerPoint. Keep the service description as the organisational licensing source; the Excel release-note title alone does not establish PowerPoint's naming history. | Source: https://support.microsoft.com/office/copilot-frontier/get-started-editing-with-copilot-in-office
- [supported, minor] Risk assessment / Data exposure / behaviour: Microsoft's overview says Premium uses web and organisational data through Microsoft Graph. | Found: Microsoft 365 Copilot (Premium) uses both web and organizational data via Microsoft Graph and Work IQ, and pulls information automatically. ... When Work IQ is off, Copilot responses aren't grounded in Microsoft Graph and Work IQ. | Fix: Replace the general-grounding clause with: "Microsoft's Copilot overview says Microsoft 365 Copilot (Premium) can use web and organisational data via Microsoft Graph and Work IQ; when Work IQ is off, responses are not grounded in Microsoft Graph or Work IQ." Keep the separate caveat about this summary-slide feature. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
