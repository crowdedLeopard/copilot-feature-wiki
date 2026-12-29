---
title: "PowerPoint on the web: create a presentation with Copilot from the home screen"
slug: "m365-copilot-create-a-presentation-with-copilot-in-powerpoint-directly-from-the-pow-560537"
roadmapId: 560537
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "PowerPoint for the web shows a Copilot option on its home screen to start a new presentation from a prompt, for Microsoft 365 Copilot Basic and Premium users. Launched; no admin setting for the option is documented. Tell users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "The release notes say the option is for users with Microsoft 365 Copilot Basic and Premium. Microsoft's overview defines Basic as users without the Copilot add-on licence who have Copilot inside the apps, and Premium as add-on holders. No price for this option is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","m365-copilot","licensing","usage-reports","sensitivity-labels","enterprise-data-protection"]
sources:
  - title: "Microsoft 365 Roadmap item 560537"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560537"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Minimum versions for sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-versions"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (the Premium tier) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (the Premium tier) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Per-user record of Copilot in PowerPoint activity (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage"
    kind: "learn"
  - title: "Per-user record of Copilot in PowerPoint activity (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/reports/copilotreportroot-getmicrosoft365copilotusageuserdetail"
    kind: "learn"
videos: []
related: ["m365-copilot-create-a-presentation-with-copilot-in-powerpoint-directly-from-the-pow-560536","m365-copilot-create-a-presentation-with-copilot-in-powerpoint-directly-from-the-powerpoint","m365-copilot-copilot-can-edit-your-document-in-powerpoint-548646","usage-reports","sensitivity-labels"]
controls:
  - governs: "Whether the Copilot option on the PowerPoint for the web home screen can be hidden on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this option at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft 365 Copilot licence (the Premium tier)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "License or User Administrator at least. Decides Premium; the release notes say Basic users also get the option."
  - governs: "Per-user record of Copilot in PowerPoint activity"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Reports > Usage > Reports > Microsoft Copilot > Copilot > Usage"
      docs: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage"
    api:
      kind: "graph"
      call: "GET /v1.0/copilot/reports/getMicrosoft365CopilotUsageUserDetail(period={period}, version={version})"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/reports/copilotreportroot-getmicrosoft365copilotusageuserdetail"
    note: "Covers all Copilot in PowerPoint features, not this entry point alone; the report includes PowerPoint Copilot Last Activity Date. Read-only monitoring."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-01T23:15:29"
changes:
  - date: "2026-12-04"
    note: "New briefing for the PowerPoint for the web home-screen entry point to Copilot presentation creation, with licensing tiers from the release notes and the usage report."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "1f90c04b5b6aad56d25a68947cd570ca"
---

## What's changing

PowerPoint for the web gains a Copilot option on its home screen, so a user can start a new presentation with Copilot as soon as they open the app, without first opening a file.

The [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) say the change lets users start creating presentations directly from the PowerPoint web app home screen "for those with Microsoft 365 Copilot Basic and Premium", and that previously users had to open an existing file or create a blank presentation before reaching Copilot features. The user selects the Copilot option on the home screen and follows prompts to generate slides. Neither the roadmap item nor the release notes describe an admin step to turn the option on.

The roadmap item is **Launched**, General Availability, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on the Web platform. The release notes list it among updates released between July 28, 2026, and August 11, 2026. Microsoft lists the same capability for PowerPoint Home on Mac (item 560536) and on desktop (item 560694), both Rolling out; this page covers the web app only.

## Why it matters

Copilot's presentation creation is not new to PowerPoint: Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) already lists "Create presentations from prompts or existing content" among PowerPoint features for Microsoft 365 Copilot (Basic) users. What changes is prominence. Putting Copilot on the first screen of PowerPoint for the web will bring first-time use from people who never opened the Copilot pane, including users without the add-on licence.

The option is already live for the users the release notes name. Organisations that want Copilot out of PowerPoint for the web should note that the connected-experiences privacy control Microsoft documents for Copilot is described for Windows, Mac, iOS and Android, and that Microsoft Learn documents no setting for this home-screen option.

## Risk assessment

**Data exposure**
- No new data source is described: the release notes present a new starting point for creating a presentation with Copilot. Microsoft's overview says Microsoft 365 Copilot (Basic) and (Premium) are protected by Enterprise Data Protection when users sign in with Microsoft Entra accounts.
- The sensitivity label setting that keeps labelled content away from connected experiences that analyse content is listed as **Not available** for the web in the [minimum versions table](https://learn.microsoft.com/purview/sensitivity-labels-versions). Organisations relying on it for Copilot in Office should not expect it to apply in PowerPoint for the web.

**Security & identity**
- No change described: the release notes name no new permission, consent or sign-in requirement.

**Autonomy & actions**
- The option creates a presentation for the user who selects it and follows the prompts; Microsoft describes nothing that runs without the user.

**Change & support**
- Users without the Copilot add-on (Basic) also get the option, so expect questions from people who did not know they had Copilot in PowerPoint, and about differences between what Basic and Premium users can do.

## Cost and licensing

**Licence.** The [release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) name users with Microsoft 365 Copilot Basic and Premium. The [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) defines Microsoft 365 Copilot (Basic) as users without the Copilot add-on licence who have access to Copilot capabilities inside apps, and Microsoft 365 Copilot (Premium) as holders of the add-on licence with the full experience of Copilot in Word, Excel, PowerPoint and OneNote.

**Meter.** Microsoft publishes no meter or credit charge for this option at the time of writing (December 2026). The overview says some features are subject to fair use limits, and lists usage-based billing for Copilot Cowork, Copilot Code and Autopilot.

**Indirect costs.** A note to PowerPoint for the web users and service desk briefing.

## Scope

- **Users:** PowerPoint for the web users with Microsoft 365 Copilot Basic or Premium, as the release notes state.
- **Platform:** Web (this item). Mac and desktop are items 560536 and 560694.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists them.
- **Status:** Launched, General Availability; roadmap target May CY2026.
- **Roles:** License Administrator or User Administrator at least, to assign licences. The overview names the AI Administrator role for managing Copilot and AI features across Basic and Premium.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence under Users > Active users in the Microsoft 365 admin center, so the service desk knows who has Premium and who has Basic.
- Brief the service desk that PowerPoint for the web shows a Copilot option on its home screen for both Basic and Premium users.
- Check whether you rely on the sensitivity label setting that prevents connected experiences that analyse content; it is listed as not available for the web.

### At rollout
- Send PowerPoint for the web users a short note on the home-screen Copilot option and what your organisation expects of Copilot-generated slides.
- Ask one Basic and one Premium pilot user to open PowerPoint for the web and record what each sees.

### After rollout
- Review the Microsoft Copilot usage report in the Microsoft 365 admin center for PowerPoint Copilot activity after the note goes out.
- Watch the Microsoft 365 Copilot release notes and Message center for a setting that governs this option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot option on the PowerPoint for the web home screen can be hidden on its own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this option at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (the Premium tier)</strong><br><small>User</small><br><small class="controls__note">License or User Administrator at least. Decides Premium; the release notes say Basic users also get the option.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Per-user record of Copilot in PowerPoint activity</strong><br><small>Tenant</small><br><small class="controls__note">Covers all Copilot in PowerPoint features, not this entry point alone; the report includes PowerPoint Copilot Last Activity Date. Read-only monitoring.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Reports › Usage › Reports › Microsoft Copilot › Copilot › Usage <a href="https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /v1.0/copilot/reports/getMicrosoft365CopilotUsageUserDetail(period={period}, version={version})</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/reports/copilotreportroot-getmicrosoft365copilotusageuserdetail" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the home-screen Copilot option at the time of writing (December 2026). The connected-experiences privacy control that makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word is described for the most current versions of the apps on Windows, Mac, iOS or Android devices; the Office for the web privacy page documents the *Allow the use of additional optional connected experiences in Office* policy setting.

The licence row decides who holds the Copilot add-on (Premium); the release notes say Basic users get the option too, so removing the add-on is not documented as removing it. Assigning licences needs at least License Administrator or User Administrator. The usage report counts all Copilot in PowerPoint features, not this entry point separately, and hides user names by default. Reading the report through Graph with delegated permissions needs one of the listed roles, such as Reports Reader or AI Administrator.

## Open questions

- Will Microsoft add a setting to hide the Copilot option on the PowerPoint for the web home screen? Watch Message center and the release notes.
- Which admin control turns off Copilot in PowerPoint for the web for Microsoft 365 Copilot (Basic) users, given that the connected-experiences control is described for Windows, Mac, iOS and Android? Watch the Microsoft 365 Apps privacy documentation.
- Will the sensitivity label setting that prevents connected experiences that analyse content become available for the web? Watch the minimum versions table for sensitivity labels.

<!-- rationale
risk: Low. The release notes describe a new starting point for Copilot's existing presentation creation in PowerPoint for the web, with no new data source or permission.
cost: Low. The release notes tie the option to Microsoft 365 Copilot Basic and Premium, and no meter is published for it; the known cost is the time to tell PowerPoint for the web users.
impact: Medium. PowerPoint for the web users with Microsoft 365 Copilot Basic or Premium see a new Copilot option on the home screen when they open the app.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Governance controls: prose; Open questions / applicability: The cited privacy page describes the Analyze Content control's effect for Windows, Mac, iOS and Android rather than web apps. | Found: This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: After the platform qualification in Governance controls, add: 'Microsoft's guidance for sensitive and regulated customers in Australia and New Zealand also says Copilot requires Analyze Content to be enabled and that web experiences are controlled exclusively by Cloud Policy; the pages differ in their stated scope.' Cite https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig#connected-experiences. Replace the second Open questions bullet with: 'How do these differing statements about Cloud Policy apply to Microsoft 365 Copilot (Basic) in PowerPoint for the web?' | Source: https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy
- [supported, minor] controls[2].note; Governance controls table and prose / behaviour: The report covers all Copilot in PowerPoint features rather than measuring this entry point separately. | Found: All Copilot in PowerPoint features are automatically included in the Microsoft Copilot usage report. Usage of any Copilot in PowerPoint feature counts towards the Active users metric and is indicated in the per-user Last activity date (UTC). | Fix: Append to controls[2].note and its rendered note: 'The per-user report covers users licensed for Microsoft Copilot; the Graph API does not return unlicensed Copilot Chat usage.' In Governance controls prose, replace 'The usage report counts all Copilot in PowerPoint features' with 'For licensed users, the usage report counts all Copilot in PowerPoint features'. The cited report FAQ scopes its user-level table to licensed users, and the cited API explicitly requires a Microsoft 365 Copilot license; do not describe every Basic user as an unlicensed Copilot Chat user. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks administrators to take stock of a sensitivity-label control that has no controls-table row. | Found: Checklist: 'Check whether you rely on the sensitivity label setting that prevents connected experiences that analyse content'. The table lists only the home-screen option, license assignment and usage reporting. | Fix: Remove the Before rollout bullet 'Check whether you rely on the sensitivity label setting that prevents connected experiences that analyse content; it is listed as not available for the web.' Retain the supported web limitation in Risk assessment.
-->
