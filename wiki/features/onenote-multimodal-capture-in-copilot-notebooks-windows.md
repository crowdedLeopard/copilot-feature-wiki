---
title: "OneNote: multimodal capture in Copilot Notebooks on Windows"
slug: "onenote-multimodal-capture-in-copilot-notebooks-windows"
roadmapId: 566322
topic: "m365-copilot"
products: ["OneNote","Microsoft Copilot (Microsoft 365)"]
summary: "OneNote on Windows is rolling out Capture, which transcribes meetings, including Zoom, Webex and Google Meet calls, into Copilot Notebooks. Microsoft says it is on by default; set a consent rule now, as no Windows-specific switch is documented yet."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "December CY2026"
previewDate: null
risk: "high"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "per-user"
  notes: "MC1405506 says Capture requires a Microsoft 365 Copilot license. Microsoft's pages word the Copilot Notebooks requirement differently (Microsoft Copilot or Copilot Chat license on the requirements page). No price or meter specific to capture is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["onenote","copilot-notebooks","m365-copilot","cloud-policy","transcripts","privacy","recording-consent"]
sources:
  - title: "Microsoft 365 Roadmap 566322"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566322"
    kind: "roadmap"
  - title: "MC1405506: (Updated) Microsoft OneNote: Multimodal recording in Copilot Notebooks on Windows"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1405506"
    kind: "message-center"
  - title: "Capture conversations and ideas on the go in Microsoft Copilot Notebooks"
    url: "https://support.microsoft.com/Microsoft-365-Copilot/capture-conversations-copilot-notebooks"
    kind: "docs"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Overview of the Microsoft 365 Apps admin center"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","onenote-multimodal-capture-in-copilot-notebooks-iphone","onenote-multimodal-capture-in-copilot-notebooks-android","cloud-policy"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Not documented to govern Capture. Preview API: request-body mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value \"0\" disables. Tenant-level policies only."
  - governs: "Policy setting to disable Capture in OneNote on Windows"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1405506 says admins can disable the feature using a policy setting; the support article says Windows policy controls will be available as the feature reaches broader availability."
confidence: "high"
created: "2026-11-18"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-18"
    note: "New briefing: Windows multimodal capture for Copilot Notebooks, with the rollout moved to end of November 2026 and the unnamed disable policy recorded as an open question."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after the check: added the group-level policy prerequisite for the preview Graph applyOnce route, and reworded the Information Barriers and storage statements to match the Learn compliance and storage pages."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Corrected the Graph row's note to name the request-body mode, resourceType and properties.value that disable the setting, and updated the roadmap target to December CY2026 to match the record."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-09"
    note: "Status moved to Rolling out; added Microsoft's support article on Capture for Windows (Insiders Beta note, Windows policy controls still to come, audio deleted after transcription), and raised risk to high."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
version: 4
verification:
  status: "verified"
  date: "2026-12-29"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 73
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "0772bc7a8cc062692a0ac591fd024216"
---

## What's changing

OneNote on Windows gains Capture for Copilot Notebooks: a user transcribes a conversation, adds images and notes, and Copilot turns the result into a structured Copilot Page with insights, decisions and action items, saved to a Copilot Notebook the user chooses. The roadmap item lists it as Rolling out, General Availability, for the Desktop platform in the Worldwide (Standard Multi-Tenant) cloud, with a target of December CY2026.

Microsoft's notice MC1405506 (updated 6 November 2026) says capture can be suggested or initiated when supported browser-based meetings are detected (Zoom, Webex, Google Meet), and that users can also start it manually from the OneNote system tray icon. It says the feature is available by default for eligible users, that no action is required, and that admins can disable the feature using a policy setting, which it does not name. Microsoft's support article describes the Windows flow: when Capture detects a meeting, a prompt offers **Take notes**; from the tray icon the user selects **New Capture**; either way the user selects **Generate** for Copilot to create the page.

MC1405506 gives a rollout beginning at the end of November 2026 (previously the end of October) and expected to complete at the end of November 2026, with no act-by date. The two Microsoft sources disagree on availability: the support article, last updated November 2026, says Capture on Windows for offline and third-party meetings is currently only available to Office Insiders Beta customers. Microsoft's release notes record the same capability on iPhone and iPad and, in the 27 October 2026 entry, on Android; this item covers Windows.

## Why it matters

This is a transcription tool that MC1405506 says is on by default for eligible users, and on Windows it is aimed at meetings held outside Microsoft Teams. Expect users to transcribe Zoom, Webex and Google Meet calls with customers and partners. The support article makes the person who starts a session responsible for obtaining consent from all participants, so the urgent work is a consent rule and user communication before more users see the prompt.

The control picture is thin. The support article says Windows policy controls will be available as the feature reaches broader availability, while MC1405506 says a policy setting exists without naming it. The one documented switch, the Cloud Policy setting for Copilot Pages and Copilot Notebooks, turns off Copilot Notebooks creation and integration as a whole, and Microsoft does not document that it stops Capture. If nobody acts, eligible users get the feature as it reaches them.

## Risk assessment

**Data exposure**

- Transcripts, images and notes become new content in the user's Copilot Notebook. MC1405506 says captured audio, images and notes are stored in the selected Copilot Notebook (SharePoint or OneDrive); the support article says audio processed during a Capture session is deleted immediately after transcription. Plan on the transcript and generated page being kept, and confirm what happens to audio.
- Meetings run by other organisations on Zoom, Webex or Google Meet can be transcribed into your tenant, including what external participants say. No Capture-specific control for Windows is documented; the Cloud Policy row switches off Copilot Notebooks as a whole.

**Security & identity**

- The support article says Capture is available only to commercial Microsoft 365 users with work or school (Entra ID) accounts, and that it uses Microsoft 365 enterprise data, privacy and permission controls. Neither source describes a new identity or permission model.

**Autonomy & actions**

- The support article says Capture on Windows can start automatically when it detects an active third-party meeting; its steps show a prompt in which the user selects **Take notes**, and Copilot creates the page when the user selects **Generate**. Neither source describes actions in other systems.

**Change & support**

- The sources disagree on whether Windows Capture has left Office Insiders Beta, so expect uneven arrival and help desk questions about why some users have it.
- The date has already moved once, from the end of October to the end of November 2026. Brief the help desk on the **Take notes** prompt, **New Capture** in the tray menu and where pages are saved.

## Cost and licensing

MC1405506 says the feature requires a Microsoft 365 Copilot license. Microsoft's other pages word the Copilot Notebooks requirement differently: the requirements page for Copilot Pages and Copilot Notebooks says users need the Microsoft Copilot or Copilot Chat license; the support article says a Microsoft Copilot license is required to use Copilot Notebooks and an active SharePoint or OneDrive license to create notebooks; and the Microsoft Graph Tenant Configuration Management reference says Copilot Notebooks also require a Microsoft 365 Copilot license. Budget on the notice's requirement for Capture until Microsoft aligns them.

Microsoft publishes no price, meter or credit rate specific to Capture at the time of writing (December 2026). The indirect cost is storage: the requirements page says Copilot Notebook storage counts against your organisation's SharePoint quota, so transcripts, images and generated pages add to it. Admin time goes on the consent rule and user communication.

## Scope

- **Users:** per MC1405506, users with access to Copilot Notebooks in OneNote, a Microsoft 365 Copilot license and a work or school (Entra ID) account, with the Microsoft 365 desktop apps, including OneNote, installed on Windows.
- **Cloud, platform and phase:** the roadmap lists Worldwide (Standard Multi-Tenant), Desktop and General Availability.
- **Rollout:** MC1405506 gives the end of November 2026; the support article says Windows Capture is currently only available to Office Insiders Beta customers.
- **Meetings:** the notice names Zoom, Webex and Google Meet browser-based meetings for detection; the support article suggests manual start for audio that detection misses, such as phone calls and in-person discussions at a desk.
- **Configuring:** Cloud Policy is managed in the Microsoft 365 Apps admin center, for which Office Apps Administrator is the recommended role.

## Governance guidance

### Before rollout

- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in the Microsoft 365 Apps admin center and record its value in each policy configuration.
- Agree with legal and compliance whether users may transcribe Zoom, Webex and Google Meet meetings with external participants, and write the consent rule the support article makes each user responsible for.
- Ask Microsoft through your support channel which policy setting MC1405506 means and whether it is available for Windows now.

### At rollout

- Send users the consent rule, how Capture starts (the **Take notes** prompt and **New Capture** in the OneNote tray menu) and where the page is saved.
- Allow up to 90 minutes for a Cloud Policy change to take effect where policy configurations already exist and up to 24 hours where none did, and tell affected users to restart Office.
- Pilot with a few Copilot-licensed users and check what the saved page contains and whether audio is kept.

### After rollout

- Watch MC1405506 and the support article for the Windows policy setting, and add it to your Cloud Policy configuration once Microsoft names it.
- Track Copilot Notebook storage against the organisation's SharePoint quota.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Tenant</small><br><small class="controls__note">Not documented to govern Capture. Preview API: request-body mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value &quot;0&quot; disables. Tenant-level policies only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Policy setting to disable Capture in OneNote on Windows</strong><br><small>Tenant</small><br><small class="controls__note">MC1405506 says admins can disable the feature using a policy setting; the support article says Windows policy controls will be available as the feature reaches broader availability.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting turns Copilot Pages and Copilot Notebooks creation and integration on or off. With **Disabled**, the Notebooks module is hidden in the Microsoft Copilot app, and existing pages and notebooks are not deleted. Microsoft documents it for Copilot Pages and Copilot Notebooks in general and does not say that it switches off Capture in OneNote on Windows. For mobile devices the support article names a separate Cloud Policy, **Capture in Copilot Notebooks for mobile devices**, and says Windows policy controls will follow, so that policy is not documented to govern Windows.

Office Apps Administrator is the recommended role for the Microsoft 365 Apps admin center. Policies from Cloud Policy are applied only when the Office app is restarted. The Graph route is a preview Tenant Configuration Management (TCM) API: Microsoft supports it only for tenant-level policies in the Microsoft 365 Apps admin center, it fails for a setting also configured in a group-level policy, and the signed-in user's least-privileged role for applyOnce is AI Administrator.

## Open questions

- Which policy setting does MC1405506 mean, and is it available for Windows now or, as the support article says, only as the feature reaches broader availability? Watch MC1405506 in Message center and the support article.
- Does disabling **Create and view Copilot Pages and Copilot Notebooks** stop Capture in OneNote on Windows?
- Is captured audio stored in the notebook, as MC1405506's compliance answer says, or deleted after transcription, as the support article says?
- Has Windows Capture reached all eligible users, or is it still limited to Office Insiders Beta?
- Does Capture need a Microsoft 365 Copilot license, as the notice says, or is the Microsoft Copilot or Copilot Chat license the requirements page gives for Copilot Notebooks enough?

<!-- rationale
risk: High. Microsoft's notice says Capture is on by default and it transcribes meetings held outside Teams, including external participants, while Microsoft's support article says Windows policy controls are still to come.
cost: Low. Microsoft's notice says a Microsoft 365 Copilot license is required and no price or meter for capture is published; the known costs are admin time, user communication and notebook storage against the SharePoint quota.
impact: Medium. Only users with access to Copilot Notebooks in OneNote on Windows get it, but for them it arrives by default and is offered when a supported meeting is detected, which also touches the people they meet.
-->
