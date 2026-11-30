---
title: "Microsoft 365 Copilot: vision analyses a shared desktop screen or mobile camera during voice chats"
slug: "m365-copilot-vision-in-m365-copilot-can-analyze-content-shared-on-desktop-screen-and-throu"
roadmapId: 561037
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users with a Microsoft Copilot licence can share their screen or phone camera with Copilot in a voice chat and get spoken answers. It is launched; admins should decide on the Screen and camera sharing setting."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mobile","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Get started page says vision is available with a Microsoft Copilot license and a work account. Microsoft Copilot needs that licence and a qualifying prerequisite licence. Microsoft's vision pages publish no separate charge for vision."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["m365-copilot","copilot-vision","admin-controls","speech","mobile","privacy","licensing","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap 561037"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561037"
    kind: "roadmap"
  - title: "How vision in Microsoft Copilot works"
    url: "https://support.microsoft.com/microsoft-365-copilot/how-vision-microsoft-365-works"
    kind: "docs"
  - title: "Get started with vision in Microsoft Copilot"
    url: "https://support.microsoft.com/microsoft-365-copilot/get-started-vision-microsoft-365-copilot"
    kind: "docs"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Set up authentication for Tenant Configuration Management APIs"
    url: "https://learn.microsoft.com/graph/utcm-authentication-setup"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Whether users can share their screen and camera with Copilot (vision) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["enterprise-data-protection","licensing","cloud-policy","m365-copilot-capture-voice-notes-in-the-m365-copilot-mobile-app"]
controls:
  - governs: "Whether users can share their screen and camera with Copilot (vision)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot actions > Screen and camera sharing"
      docs: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview. The request body sets mode (applyOnce) and a baseline with microsoft.copilot.blockaccesstoscreensharing and blockaccesstocamerasharing. AI Administrator. Turning this off doesn't turn off voice."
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
    note: "Decides who has Microsoft Copilot at all, and so who can use vision; not a vision-specific switch."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-30"
    note: "New briefing: vision is launched for Microsoft Copilot licence holders; covers the Screen and camera sharing setting and its preview Graph automation."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 59
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "0f3b3ea9ec1d34ade544d58c8b4cc324"
---

## What's changing

Vision lets a user share their desktop screen, or their phone's camera, during a voice conversation with Copilot and ask about what it sees. Copilot answers aloud, combining what it sees with the user's Microsoft 365 work data, such as documents, emails and earlier discussions.

Microsoft's support pages describe the experience. In a voice chat, the user selects the screen share arrow on desktop (Windows or the web) or the camera icon in the Microsoft Copilot mobile app; **Stop sharing** ends the sharing without ending the voice chat. Copilot can read text, images, charts, tables, dashboards and app interfaces, and physical objects through the camera. Vision is only available through voice chats, can't read videos or animated GIFs, won't click, type or scroll, and doesn't reuse screens or camera input from previous sessions. The first time it is used, Copilot might ask the user to acknowledge a privacy notice.

The roadmap item is **Launched** at General Availability, with a target of June CY2026, for the Worldwide (Standard Multi-Tenant) cloud on desktop, mobile and web. Microsoft's Microsoft 365 Copilot release notes for September 23, 2026 list the feature under roadmap ID 561037.

## Why it matters

Vision opens a new route into Copilot: alongside files and messages, Copilot receives images of whatever the user chooses to show, including app interfaces on desktop and anything in front of a phone camera. Microsoft describes visual input as user-initiated and session-bound, so the decision about what is shared rests with each user at the moment of sharing.

Microsoft's Get started page lists a Microsoft Copilot licence, microphone access and, on mobile, camera permission as what a work user needs, with no administrator step. In a tenant where nobody acts, licensed users can therefore use vision now. The one tenant switch is **Screen and camera sharing** in the Microsoft 365 admin center; decide whether to leave it on, and tell users what they should not show Copilot.

## Risk assessment

**Data exposure**
- Shared screen or camera content is processed as a series of images. Microsoft says audio and video data are temporarily stored so the user can give feedback, and deleted after 48 hours. The control is the **Screen and camera sharing** setting.
- Text transcripts of voice conversations are stored and managed the same way as text conversations in the Microsoft Copilot app.
- A phone camera can capture people, whiteboards and printed documents. Microsoft says vision doesn't infer sensitive personal attributes such as race or emotion.

**Security & identity**
- Answers are grounded in the user's Microsoft 365 work data as well as the shared images. Microsoft's page describes no new identity or permission for vision; it states that vision adheres to Microsoft's enterprise-grade commitments to data security and privacy.

**Autonomy & actions**
- No change: Microsoft says vision can't take action or directly manipulate items on the screen. Copilot might highlight parts of the screen, but it won't click, type or scroll.

**Change & support**
- Daily use is based on available capacity and counts toward the user's daily voice usage, with in-app notices as the limit nears; expect questions when users run out.
- Switching windows too quickly while asking may make Copilot answer about the wrong screen content.
- Turning off **Screen and camera sharing** doesn't turn off voice, so users keep voice chats without vision.

## Cost and licensing

**Licence.** Microsoft's *Get started with vision in Microsoft Copilot* page says vision is available with a Microsoft Copilot license and a work account (or with a Microsoft 365 Personal, Family or Premium subscription on a personal account). The *Microsoft Copilot requirements* page says users need a Microsoft Copilot license and a qualifying prerequisite license.

**Meter.** Microsoft's vision pages describe a daily allowance, not a charge: daily use is based on available capacity and counts toward daily voice usage. They name no meter or per-use charge for vision.

**Indirect costs.** Admin time to decide the tenant setting and to brief licensed users on what not to share; help-desk time on usage-limit and wrong-screen questions.

**Not yet published.** The size of the daily voice allowance that vision draws on.

## Scope

- **Users:** work or school accounts with a Microsoft Copilot licence, per Microsoft's Get started page. Personal-account access through Microsoft 365 Personal, Family or Premium is outside the tenant.
- **Roles:** AI Administrator is the role Microsoft names for managing Copilot settings; Global Reader can view but not change them.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** screen sharing from a desktop (Windows or web); camera sharing from the Microsoft Copilot mobile app. The record lists Desktop, Mobile and Web.
- **Prerequisites:** microphone access, and on mobile, camera permission for the Microsoft Copilot app.
- **Languages:** all languages supported by Microsoft Copilot.

## Governance guidance

### Before rollout
- Decide whether vision fits your data-handling rules, and set **Screen and camera sharing** under Copilot > Settings > Copilot actions in the Microsoft 365 admin center (AI Administrator).
- Check which users hold a Microsoft Copilot licence under Users > Active users, because those are the users who can use vision.
- Write guidance on what users must not show Copilot by screen or camera, such as regulated records in third-party apps or people who have not agreed to be filmed.

### At rollout
- Tell licensed users that vision works only in voice chats, starts from the screen share arrow or camera icon, and that **Stop sharing** ends sharing but not the voice chat.
- Warn users that switching windows quickly can make Copilot answer about the wrong screen.
- Brief the help desk on the daily voice allowance and the in-app notices users see as they approach it.

### After rollout
- Add a Tenant Configuration Management monitor in monitorOnly mode for the screen and camera sharing resources if you track Copilot settings for drift, after confirming neither is set in a group-level policy in the Microsoft 365 Apps admin center.
- Revisit the decision when Microsoft publishes the daily allowance or changes what vision can do.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can share their screen and camera with Copilot (vision)</strong><br><small>Tenant</small><br><small class="controls__note">Preview. The request body sets mode (applyOnce) and a baseline with microsoft.copilot.blockaccesstoscreensharing and blockaccesstocamerasharing. AI Administrator. Turning this off doesn't turn off voice.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Screen and camera sharing <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Decides who has Microsoft Copilot at all, and so who can use vision; not a vision-specific switch.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The admin-centre setting covers screen and camera sharing together. The Graph Tenant Configuration Management (TCM) resources split them: `microsoft.copilot.blockaccesstoscreensharing` and `microsoft.copilot.blockaccesstocamerasharing`. Each takes the string "0" or "1"; the page says 0 disables and 1 enables the setting, without saying whether enabling a "block" resource blocks sharing. Test before automating.
- TCM remediation and applyOnce are preview features on Microsoft Graph beta. The calling app needs `ConfigurationMonitoring.ReadWrite.All` (delegated), the TCM service principal needs `CopilotPolicySettings.ReadWrite` (delegated), and the signed-in user needs AI Administrator.
- Microsoft describes these as Office Cloud Policy Service settings: TCM supports them only in tenant-level policies in the Microsoft 365 Apps admin center, and fails for a setting configured in any group-level policy there.
- The Copilot admin `policySettings` Graph resource accepts only the setting IDs it lists at launch, and screen and camera sharing is not among them, so use TCM for automation.
- Licence assignment decides who has Microsoft Copilot at all; it is not a vision-specific control.

## Open questions

- Can **Screen and camera sharing** be set for some groups of users rather than the whole tenant, for example through a group-level Cloud Policy? Watch the *Configure Microsoft Copilot settings* page.
- For `microsoft.copilot.blockaccesstoscreensharing` and `blockaccesstocamerasharing`, does the value "1" block sharing or allow it? Watch the TCM Copilot resources page.
- Are the images Copilot receives through vision captured by Microsoft Purview audit, retention or eDiscovery, or only the text transcripts? Watch the Copilot data, privacy and security page.
- How large is the daily voice allowance that vision draws on, and does it differ by licence?
- Can Copilot Chat users without a Microsoft Copilot licence use vision? The Get started page says it applies to free Copilot Chat, yet lists a Microsoft Copilot licence for work accounts.

<!-- rationale
risk: Medium. Whatever a licensed user shows on screen or to the camera can reach Copilot without an admin step, but one tenant setting turns screen and camera sharing off and audio and video are deleted after 48 hours.
cost: Low. Vision comes with the Microsoft Copilot licence; Microsoft's vision pages describe a daily allowance shared with voice and name no meter, so the cost is admin and communication time.
impact: Medium. Only users with a Microsoft Copilot licence who start a voice chat with Copilot see it; help desks may get questions about usage limits and wrong-screen answers.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters; rationale: risk / default: Vision is on by default and licensed users can use it without an administrator taking any action. | Found: Searched: '"Screen and camera sharing" "default"' and '"vision" "screen" "default" "Copilot"'; read Configure Copilot settings, both cited vision support pages and Use vision. These describe availability and user initiation, not the tenant setting's default. | Fix: Set defaultState to unknown. Replace 'In a tenant where nobody acts, licensed users can therefore use vision now' with 'Microsoft has not stated the default of the Screen and camera sharing setting.' Replace 'decide whether to leave it on' with 'decide how to configure it'. In the risk rationale replace 'without an admin step' with 'during a user-initiated sharing session'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; controls[0].note / command: POST /beta/admin/configurationManagement/configurationMonitors with mode applyOnce and a baseline for the sharing resources can change the sharing settings. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in monitorOnly mode, or applies a desired-state baseline once in applyOnce mode. | Fix: Add to controls[0].note: 'Each baseline resource sets properties.value as the string "0" or "1".' The property is documented at https://learn.microsoft.com/graph/utcm-copilot-resources; retain the existing warning about the documented value semantics. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist recommends a monitorOnly drift monitor, but the controls table describes only the applyOnce operation that changes sharing settings. | Found: Add a Tenant Configuration Management monitor in monitorOnly mode ...; table note: The request body sets mode (applyOnce) | Fix: Remove the After rollout bullet beginning 'Add a Tenant Configuration Management monitor in monitorOnly mode'; this avoids recommending a monitoring control that has no corresponding row.
-->
