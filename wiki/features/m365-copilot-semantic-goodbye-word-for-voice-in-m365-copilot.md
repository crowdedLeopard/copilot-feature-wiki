---
title: "Microsoft 365 Copilot app on Windows: say \"bye\" or \"goodbye\" to end a voice chat"
slug: "m365-copilot-semantic-goodbye-word-for-voice-in-m365-copilot"
roadmapId: 529864
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "Users of voice in the Copilot app on Windows can end a voice session by saying \"bye\" or \"goodbye\". Microsoft documents no admin switch for voice chat, so the only admin work is telling users."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "The goodbye option is within the licensed Copilot voice experience. Microsoft's voice FAQ says voice features are not currently available without a Microsoft Copilot licence; the licensing page lists Microsoft Copilot with Microsoft 365 E7 or as an add-on. No licence specific to the goodbye word is published."
audiences: ["m365-admin","change-adoption"]
tags: ["m365-copilot","copilot-chat","speech","retention"]
sources:
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Frequently asked questions about voice features in Microsoft Copilot"
    url: "https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64"
    kind: "docs"
  - title: "Get started with Copilot Voice"
    url: "https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea"
    kind: "docs"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 529864"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529864"
    kind: "roadmap"
videos: []
related: ["m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on","m365-copilot-press-and-hold-win-c-or-copilot-key-to-activate-voice-on-the-m365-copilot-app","m365-copilot-multiple-voice-styles-in-m365-copilot-voice-chats","m365-copilot-live-subtitles-on-voice-chat-in-copilot-when-using-the-quick-composer"]
controls:
  - governs: "Admin switch for voice chat in Microsoft Copilot on Windows, which the goodbye word closes"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no feature-specific toggle for admins to disable voice chat today (November 2026)."
confidence: "low"
created: "2026-11-30"
updated: "2026-12-27"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-11-30"
    note: "New briefing: saying \"bye\" or \"goodbye\" ends a voice chat in the Copilot app on Windows; launched, with no admin toggle for voice chat documented."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 35 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-27"
    note: "Corrected licensing: voice needs a Microsoft Copilot licence per Microsoft's voice FAQ, not general Copilot Chat; also noted the documented end-session buttons, activation options and temporary feedback audio storage."
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a1dc1dfc022b230be1259e59ee353555"
---

## What's changing

Users of voice in Microsoft 365 Copilot on Windows can end a voice session by saying "bye" or "goodbye". The roadmap item describes this as a "semantic goodbye word" that, paired with the "Hey Copilot" wake word, gives a fully hands-free voice experience on Windows devices. Microsoft Learn does not describe the goodbye word itself at the time of writing (November 2026), so what follows about its behaviour is the roadmap's description. The roadmap describes ending a session by saying bye or goodbye; Microsoft's [voice FAQ](https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64) instead instructs users to select Mute or Dismiss, and [Get started with Copilot Voice](https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea) instructs users to select X.

Microsoft's Windows client management page describes the voice chat it ends. Users can start a voice chat by briefly pressing the Copilot key (or Win+C) and selecting Start a new voice chat, by long-pressing the key or shortcut to open the voice controller directly, or by using the Hey Copilot wake word. The page calls the wake word an opt-in feature that starts a conversation whenever it is enabled and the PC is unlocked. Voice chats give real-time spoken responses grounded in the user's work data through Microsoft Graph and the web. See [the Hey Copilot briefing](/features/m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on/) for the wake word.

The roadmap record shows the item as Launched, with a preview date of November CY2025 and a target of December CY2025, release phases General Availability and Preview, the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the goodbye word is on for every voice user or needs a setting.

## Why it matters

For a service owner this is a small usability change, not a governance one. Ending a session by voice means a user who started a chat hands-free can also close it hands-free. The open point is the reverse: whether "bye" said mid-conversation, or by someone nearby, closes a session the user wanted to keep. Microsoft has not described how the phrase is recognised.

Microsoft has not stated what happens on arrival, and the Windows page says there is no feature-specific toggle for admins to disable voice chat today. The practical work is a line in user guidance on voice, not configuration.

## Risk assessment

**Data exposure**
- No change from voice chat itself: Microsoft's Windows page says text transcripts from voice chats are stored and managed like regular Copilot conversations, so existing retention, eDiscovery and audit policies apply. The Windows page says no user or Copilot audio is stored, but [Get started with Copilot Voice](https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea) says work or school account audio is temporarily stored for feedback, accessed only if feedback is submitted, and deleted after 48 hours.

**Security & identity**
- No change: the roadmap describes a way to close a session, not a new sign-in, identity or permission.

**Autonomy & actions**
- The roadmap item says saying "bye" or "goodbye" closes the voice session. Microsoft has not described how it tells a closing phrase from the word used in conversation, so expect occasional sessions ending earlier than the user intended.

**Change & support**
- Expect a few service desk questions from voice users whose sessions closed unexpectedly. No admin control for voice chat is documented, so the answer is user guidance.

## Cost and licensing

Microsoft's [Windows client management page](https://learn.microsoft.com/windows/client-management/manage-windows-copilot) says the web scope of Microsoft Copilot Chat is available at no additional cost to customers signed in with a Microsoft Entra account, and that users with the paid add-on Microsoft 365 Copilot licence can toggle between web and work in the Microsoft Copilot app. Voice chats are described on the same page as grounded in work data through Microsoft Graph and the web.

General Chat licensing does not establish voice eligibility: Microsoft's [voice FAQ](https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64) says voice features are not currently available without a Microsoft Copilot licence, and [Get started with Copilot Voice](https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea) says availability depends on subscription and region. Microsoft's [licensing page](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans.

A licence, meter or charge specific to the goodbye word is not yet published. The indirect cost is a line in user communications about voice.

## Scope

- **Users:** people using voice in Microsoft 365 Copilot on Windows devices, per the roadmap item. Microsoft's voice FAQ requires a Microsoft Copilot licence for voice features.
- **Platform:** Desktop, per the roadmap record; the description names Windows devices.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. Other clouds are not listed on the item.
- **Rollout:** Launched; preview November CY2025, target December CY2025; release phases General Availability and Preview.
- **Roles:** Microsoft documents no admin role or setting for voice chat or the goodbye word.

## Governance guidance

### Before rollout
- Add "say bye or goodbye to end a voice chat" to the user guidance for voice in the Copilot app on Windows, beside the Hey Copilot wake word.
- Tell service desk staff that a voice session closing after the user says "bye" is expected behaviour.

### At rollout
- Ask a few voice users to test whether "bye" used mid-sentence closes the session, and record the result in the service desk notes.

### After rollout
- Watch Message center and the Windows client management page for an admin toggle for voice chat.
- Raise repeated reports of sessions closing unexpectedly with Microsoft support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin switch for voice chat in Microsoft Copilot on Windows, which the goodbye word closes</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no feature-specific toggle for admins to disable voice chat today (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft's Windows client management page states that there is no feature-specific toggle for admins to disable voice chat today. The Copilot settings page in the Microsoft 365 admin center lists no voice setting, and notes that turning off **Screen and camera sharing** doesn't turn off voice. Because the goodbye word closes a voice chat, the absence of a voice chat toggle is the gap that matters here.

## Open questions

- Is the goodbye word on for every voice user, or does it depend on enabling Hey Copilot or another app setting? Watch the Windows client management page.
- How does Copilot distinguish "bye" as a closing phrase from the word said in conversation or by someone nearby?
- Does the goodbye word apply to voice chats in the Copilot side pane of Word, Excel and PowerPoint, or only in the Copilot app on Windows?
- Will Microsoft add an admin control for voice chat, as the word "today" on the Windows page suggests may change? Watch Message center.

<!-- rationale
risk: Low. The change adds a spoken way to close a voice session; Microsoft's pages describe no new data access, and voice transcripts are kept like regular Copilot conversations.
cost: Low. No licence or meter specific to the goodbye word is published; the known cost is user communication. Microsoft's voice FAQ requires a Microsoft Copilot licence for voice features.
impact: Low. Only people who already use voice chat in the Copilot app on Windows notice it, and only when they say "bye" or "goodbye".
-->
