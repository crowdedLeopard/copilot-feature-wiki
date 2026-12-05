---
title: "Microsoft Copilot Chat: select Teams channels in the Context IQ menu to ground prompts"
slug: "m365-copilot-teams-channels-in-context-iq"
roadmapId: 429645
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users with a Microsoft Copilot licence can pick a Teams channel, private and shared ones included, from the Context IQ menu in Copilot Chat on the web. No admin switch is documented; the task is telling users and the help desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with the Microsoft Copilot licence, available with Microsoft 365 E7 or as an add-on. Microsoft's support article says users without a Microsoft Copilot licence can reference only files. No separate charge for channel references is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-chat","m365-copilot","context-iq","teams","channels","work-iq","licensing","oversharing"]
sources:
  - title: "Microsoft 365 Roadmap 429645"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=429645"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Refer to specific files and more in Microsoft Copilot"
    url: "https://support.microsoft.com/en-us/topic/using-context-iq-to-refer-to-specific-files-people-and-more-in-microsoft-365-copilot-and-copilot-chat-272ac2c1-c5f7-49c9-8a42-2a8a87846fa0"
    kind: "docs"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Set-CsTeamsAIPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that channel references come with (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that channel references come with (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-lists-in-context-iq","oversharing","work-iq","licensing","microsoft-teams-channel-agent"]
controls:
  - governs: "Which users hold the Microsoft Copilot licence that channel references come with"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs the whole Microsoft Copilot licence, not channel references alone. Users without it can reference only files."
  - governs: "Tenant-wide switch for referencing Teams channels in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented in Copilot settings, the Microsoft Graph Copilot admin settings or the Teams AI policy at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-12-05"
    note: "New briefing: Teams channels in the Context IQ menu of Copilot Chat, with Microsoft Copilot licence gating and no documented admin switch."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 39
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "c7a0631e4772d6bbe2ba1ee3e5d488d8"
---

## What's changing

Users with a Microsoft Copilot licence can search for and select a Microsoft Teams channel in the Context IQ menu of Copilot Chat, so that Copilot answers a prompt from that channel's conversations. Microsoft's release notes for March 10, 2026 say responses are then grounded in a specific channel instead of across all Teams content, and give three steps: start a new prompt in Copilot Chat, use the Context IQ menu to search for and select a Teams channel, then ask a question.

Microsoft's support article calls this the references menu, opened by typing **/** in the compose box. Copilot displays the user's recently used Teams channels under the **Channels** tab, and all channel types are supported, including private, shared and general channels. Only files are available to reference for users without a Microsoft Copilot licence, and for licensed users who turn off the **Work IQ** button in chat.

The roadmap item lists the change as Launched, at general availability, for the Web platform in the Worldwide (Standard Multi-Tenant) cloud, with a target date of December CY2025. The release notes entry is dated March 10, 2026 and tagged Web. Microsoft has since renamed Microsoft 365 Copilot to Microsoft Copilot and Microsoft 365 Copilot Chat to Microsoft Copilot Chat; the release notes use the older names.

## Why it matters

This change narrows what Copilot reads rather than widening it. The release notes describe a choice between one channel and all Teams content, and Microsoft's privacy page says Copilot presents only data each individual can access. What does change is how easy it becomes to summarise a long channel history, private and shared channels included, in a single prompt. A channel that has gathered sensitive discussion and too broad a membership becomes easier to read in bulk, and the fix for that is the channel's membership, not a Copilot setting.

Microsoft documents no admin setting for channel references, so licensed users on the web can use the **Channels** tab now without an administrator doing anything. The work for a service owner is communication: tell licensed users the option exists, and tell the help desk why Copilot Chat users without a Microsoft Copilot licence, and users who turn off **Work IQ**, see only files.

## Risk assessment

**Data exposure**
- Selecting a channel grounds the answer in that channel's conversations, and the support article says private, shared and general channels are all supported. Microsoft's privacy page says Copilot presents only data each individual can access, so what a user can summarise follows their channel membership. Microsoft documents no Copilot setting for channel references (see the controls table).

**Security & identity**
- No new identity or permission is described: the privacy page says the grounding process only accesses content that the current user is authorised to access.

**Autonomy & actions**
- No change: the release notes and support article describe selecting a channel to ground a prompt, and describe no posting to or changes in the channel.

**Change & support**
- Copilot Chat users without a Microsoft Copilot licence, and licensed users who turn off **Work IQ**, see only files in the references menu; expect tickets from users who read about channel references and cannot find them.
- The support article gives item limits for SharePoint lists and sites but publishes none for channels, so set expectations that answers about long-running channels may not cover their whole history.

## Cost and licensing

**Licence.** Channel references come with the Microsoft Copilot licence (formerly Microsoft 365 Copilot). Microsoft's support article says only files are available to reference for users without a Microsoft Copilot licence. The Microsoft Copilot requirements page says users need a Microsoft Copilot licence, and the licence options page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans. The requirements page also says a Microsoft Copilot licence isn't required for Copilot Chat itself; those users keep file references only.

**Meter.** Microsoft publishes no separate charge or meter for referencing Teams channels at the time of writing (December 2026).

**Indirect costs.** Help desk and adoption time to explain who sees the **Channels** tab, and channel owners' time to review membership of channels that hold sensitive discussion.

## Scope

- **Users:** Microsoft Copilot licence holders using Copilot Chat with **Work IQ** turned on in chat. Copilot Chat users without the licence can reference only files.
- **Channels:** all channel types, including private, shared and general, according to the support article. The **Channels** tab shows the user's recently used channels, and the release notes say users can search for a channel.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web.
- **Rollout:** Launched, general availability, target date December CY2025 on the roadmap; release notes entry dated March 10, 2026.
- **Prerequisites:** a Microsoft Copilot licence, assigned in the Microsoft 365 admin center (see the controls table).

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence in the Microsoft 365 admin center (Users > Active users), since only they see the **Channels** tab.
- Remind team and channel owners that any member can now summarise a whole channel, private and shared channels included, in one Copilot prompt.

### At rollout
- Tell licensed users to type **/** in Copilot Chat on the web and pick a channel from the **Channels** tab to scope a question to it.
- Brief the help desk that Copilot Chat users without a Microsoft Copilot licence, and users who turn off **Work IQ**, can reference only files.

### After rollout
- Revisit Copilot > Settings in the Microsoft 365 admin center for a setting covering channel references, which Microsoft does not document at the time of writing (December 2026).
- Watch the Microsoft 365 Copilot release notes for channel references reaching platforms other than the web.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that channel references come with</strong><br><small>User</small><br><small class="controls__note">Governs the whole Microsoft Copilot licence, not channel references alone. Users without it can reference only files.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for referencing Teams channels in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Not documented in Copilot settings, the Microsoft Graph Copilot admin settings or the Teams AI policy at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The licence is the only documented lever, and it governs the whole Microsoft Copilot licence, not channel references alone. Microsoft Learn documents no setting that turns off channel references while leaving other references on, in Copilot > Settings, in the Microsoft Graph Copilot admin settings or in the Teams AI policy, at the time of writing (December 2026). What a user can reference follows their channel membership: Microsoft's privacy page says Copilot uses the same underlying controls for data access used in other Microsoft 365 services. The **Work IQ** button that limits references to files is one the support article tells users to turn on or off themselves in chat, not an admin setting.

## Open questions

- Will Microsoft add an admin setting to turn off Teams channel references in Copilot Chat separately from other references? Watch Copilot > Settings and the Copilot admin settings API reference.
- How much of a long channel's history does Copilot read for one prompt? The support article gives item limits for SharePoint lists and sites but none for channels.
- When will channel references reach Copilot Chat outside the web? The roadmap item and the release notes list Web only; watch the release notes.

<!-- rationale
risk: Low. Copilot presents only data each user can already access, and choosing a channel narrows grounding to that channel instead of all Teams content; channel membership stays the boundary.
cost: Low. Comes with the Microsoft Copilot licence; Microsoft publishes no separate charge or meter for channel references. The only new cost is help desk and adoption time.
impact: Medium. Microsoft Copilot licence holders using Copilot Chat on the web notice a Channels tab; unlicensed Copilot Chat users see no change and can still reference only files.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout, second bullet / licensing: Any channel member can now summarise a channel in one Copilot prompt. | Found: Only files are available to reference for users without a Microsoft Copilot license. Only files are available to reference when you've turned off Work IQ in chat. | Fix: Replace the second Before rollout bullet with: 'Remind team and channel owners that members with a Microsoft Copilot licence and Work IQ turned on can ask questions grounded in a selected channel, including private and shared channels.' | Source: https://support.microsoft.com/en-us/topic/using-context-iq-to-refer-to-specific-files-people-and-more-in-microsoft-365-copilot-and-copilot-chat-272ac2c1-c5f7-49c9-8a42-2a8a87846fa0
- [unsupported, major] Governance guidance: Before rollout, second bullet / behaviour: A single Copilot prompt can summarise a whole channel. | Found: Searched: Copilot Chat Context IQ Teams channels history limit entire channel summarize; Teams channel references Context IQ Copilot Chat history summarize entire channel limitations. Read the release entry and references support article; neither promises whole-history coverage. | Fix: Replace the second Before rollout bullet with: 'Remind team and channel owners that members with a Microsoft Copilot licence and Work IQ turned on can ask questions grounded in a selected channel, including private and shared channels.' Do not promise whole-channel coverage.
- [contradicted, blocker] Governance controls, opening sentence / applicability: The Microsoft Copilot licence is the only documented lever for governing access to channel references. | Found: Blocking Copilot through Integrated Apps is a tenant-wide control that you can scope to specific users or groups, including licensed users. This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: Replace 'The licence is the only documented lever, and it governs the whole Microsoft Copilot licence, not channel references alone.' with 'The licence gates access to channel references and governs the whole Microsoft Copilot licence, not channel references alone.' Keep the separately verified absence of a channel-specific switch. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure; Governance controls; rationale: risk / applicability: Channel membership supplies the existing data-access boundary for channel conversations, including private and shared channels. | Found: Channels can be open to all team members (standard channels), selected team members (private channels), or selected people both inside and outside the team (shared channels). | Fix: Add https://learn.microsoft.com/microsoftteams/teams-channels-overview to sources alongside the existing Copilot privacy citation to support the channel-membership premise. | Source: https://learn.microsoft.com/microsoftteams/teams-channels-overview
-->
