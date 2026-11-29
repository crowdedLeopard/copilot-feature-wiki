---
title: "Microsoft Copilot (Microsoft 365): live subtitles in voice chats started from the quick composer"
slug: "m365-copilot-live-subtitles-on-voice-chat-in-copilot-when-using-the-quick-composer"
roadmapId: 502858
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users who hold a voice chat with Copilot from the quick composer on desktop can follow it with live subtitles. The roadmap lists it as launched; Microsoft Learn documents no admin switch for voice chat, so the work is user communication."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Copilot requirements page says Microsoft Copilot users need a Microsoft Copilot licence and a qualifying prerequisite licence, and Copilot Chat is available with an eligible Microsoft 365 subscription. Which applies to subtitles is not yet published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["m365-copilot","copilot-chat","speech","accessibility","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 502858"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502858"
    kind: "roadmap"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
videos: []
related: ["m365-copilot-press-and-hold-win-c-or-copilot-key-to-activate-voice-on-the-m365-copilot-app","m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on","m365-copilot-multiple-voice-styles-in-m365-copilot-voice-chats","m365-copilot-realtime-voice-interactions-in-word-and-powerpoint"]
controls:
  - governs: "Admin switch for voice chat or its live subtitles"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn states there is no feature-specific toggle for admins to disable voice chat. Turning off Screen and camera sharing doesn't turn off voice."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-29T23:05:21"
changes:
  - date: "2026-11-29"
    note: "First briefing for this roadmap item: live subtitles in Copilot voice chats from the quick composer, launched with a January CY2026 target."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 42
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "4d68c7fa9fafcc1522b98d76a138e114"
---

## What's changing

Voice chats with Copilot gain live subtitles. The roadmap item says live subtitles for voice chats in Copilot will be available for users to help them follow the conversation when using the quick composer. Microsoft Learn does not describe the subtitles yet, so what follows about their behaviour is the roadmap's description.

Voice chat itself is documented. Microsoft's Windows and Copilot Chat page says that, starting November 2025, users can start a new voice chat with Microsoft Copilot and receive real-time spoken responses, grounded in their work data through Microsoft Graph and the web. On a Windows PC, a short press of the Copilot key (or Win+C) opens a lightweight prompt box with a **Start a new voice chat** icon. Learn does not use the roadmap's term "quick composer", so whether it is that prompt box is not stated.

The roadmap record shows status Launched, a target of January CY2026, release phase General Availability, the Worldwide (Standard Multi-Tenant) cloud and the Desktop platform. No Message Center post or Learn page is linked from the record. Microsoft's requirements page notes that Microsoft 365 Copilot is now named Microsoft Copilot.

## Why it matters

This is an accessibility and comprehension aid inside an experience users already have, so the service owner's work is telling users and the help desk that subtitles exist. Users who are hard of hearing, in noisy offices or unable to play audio aloud are the likeliest to benefit.

Microsoft has not stated whether subtitles show automatically or each user turns them on. No source says existing voice chat data handling changes. Because Microsoft documents no admin switch for voice chat, there is nothing to configure; expect questions about where subtitles appear and why they do not show in voice chats started some other way.

## Risk assessment

**Data exposure**

- Subtitles put spoken conversation on screen, so anyone who can see the user's display can read it. This is the wiki's view of a display change, not a new data path; the roadmap describes no new data access.
- Microsoft's Windows page says text transcripts from voice chats are stored and managed like regular Copilot conversations, so existing retention, eDiscovery and audit policies apply to the transcript content, and that no user or Copilot audio is stored.

**Security & identity**

- No change is described: the roadmap item says nothing about sign-in, identity or permissions.

**Autonomy & actions**

- No change is described: subtitles are a way of following the conversation in the roadmap's wording, and nothing in the record adds actions Copilot can take.

**Change & support**

- Microsoft Learn states there is no feature-specific toggle for admins to disable voice chat today. A separate control for subtitles is not yet documented.
- Whether subtitles cover the user's speech, Copilot's replies or both, and which languages they support, is not stated.

## Cost and licensing

A price, meter or licence rule specific to live subtitles is not yet published, and the roadmap item names no licence.

The product's licence rules apply to the surrounding experience. Microsoft's Copilot requirements page says users of Microsoft Copilot need a Microsoft Copilot licence and a qualifying prerequisite licence, and that Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription. Which of the two experiences includes voice chat subtitles is not yet published.

The indirect cost is the time to tell users and brief the help desk.

## Scope

The roadmap lists the Worldwide (Standard Multi-Tenant) cloud and the Desktop platform, and no US Government cloud. That is a record fact and does not itself mean the feature is unavailable elsewhere.

The audience is end users who start voice chats from the quick composer. Microsoft's Windows page describes starting a voice chat from the lightweight prompt box opened by the Copilot key or Win+C. Prerequisites and rollout details specific to subtitles are not yet published.

## Governance guidance

### Before rollout

- Tell users who rely on captions elsewhere that voice chats with Copilot from the quick composer can show live subtitles.
- Brief the help desk that Microsoft documents no admin switch for voice chat or its subtitles, so requests go to user guidance rather than a tenant setting.

### At rollout

- Confirm with a pilot user on a desktop that subtitles appear in a voice chat started from the quick composer.
- Note for users that subtitles put the conversation on screen, which matters in shared spaces and on screen-shared calls.

### After rollout

- Check whether the Copilot release notes or the Windows and Copilot Chat page on Microsoft Learn have since documented subtitle settings or an admin control.
- Collect accessibility feedback from users who depend on subtitles and pass gaps to your Microsoft support route.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin switch for voice chat or its live subtitles</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn states there is no feature-specific toggle for admins to disable voice chat. Turning off Screen and camera sharing doesn't turn off voice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

At the time of writing (November 2026), Microsoft Learn documents no admin setting that turns voice chat or its subtitles on or off. The Windows and Copilot Chat page says there is no feature-specific toggle for admins to disable voice chat today. The Copilot settings page in the Microsoft 365 admin center says turning off **Screen and camera sharing** doesn't turn off voice.

The same Windows page says web grounding for voice can be disabled by turning off optional connected experiences, and that doing so also disables web grounding for other Copilot experiences, text Copilot included. That affects what voice answers draw on, not the subtitles.

## Open questions

- Is the "quick composer" the lightweight prompt box opened by the Copilot key or Win+C, or a different surface? Watch the Windows and Copilot Chat page on Microsoft Learn.
- Do subtitles show automatically, or does each user turn them on? Watch the Copilot release notes.
- Do subtitles cover the user's speech, Copilot's spoken replies, or both, and in which languages?
- Are subtitles available to Copilot Chat users without a Microsoft Copilot licence? Watch the Copilot requirements page.
- Will Microsoft add an admin control for voice chat or its subtitles? Watch Message center and the Copilot settings page.

<!-- rationale
risk: Low. Subtitles display a voice conversation the user is already having; Microsoft's Windows page says voice chat transcripts are stored and managed like regular Copilot conversations, and the roadmap describes no new data access.
cost: Low. The only cost the sources show is help-desk and communication time. A price or licence rule specific to subtitles is not yet published; the Copilot requirements page sets the licence rules for Copilot and Copilot Chat.
impact: Low. Only users who start voice chats from the quick composer on desktop will see subtitles; nothing in the record changes what voice chat can reach or do.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; Why it matters; Open questions / default: The subtitle default is unknown: Microsoft has not stated whether users must turn them on. | Found: Yes, live transcripts are supported by default on desktop. They can be turned off for a less distracting experience through the Closed Caption (CC) setting on the top right of the application. | Fix: Set defaultState to 'on'. Replace the default-uncertainty sentence with 'Microsoft documents live transcripts as on by default on desktop; users can turn them off through the Closed Caption (CC) setting at the top right of the application.' Remove the corresponding Open question and cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. | Source: https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; Open questions / licensing: It is not published whether the voice subtitles experience requires Microsoft Copilot or is available with unlicensed Copilot Chat. | Found: Voice features aren't currently available for users without a Microsoft Copilot license; however, it will be available to those users soon. | Fix: Replace 'Which applies to subtitles is not yet published' and the equivalent cost sentence with 'Microsoft's voice FAQ says voice features currently require a Microsoft Copilot licence; live transcripts are documented within that voice experience.' Remove the Open question asking whether unlicensed Copilot Chat users can use subtitles and cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. The broader get-started voice page describes eligibility more generally; retain the FAQ attribution rather than presenting a universal future entitlement. | Source: https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64
- [contradicted, blocker] rationale: impact; Why it matters / availability: Only desktop users who start voice chats from the quick composer will see subtitles, not users who start chats another way. | Found: Yes, live transcripts are supported by default on desktop. ... On mobile, live transcripts are turned off by default but can be turned on through the same Closed Caption (CC) button on mobile applications during a voice chat. | Fix: Replace the first sentence of impactRationale with 'Low. This roadmap item concerns users who start voice chats from the quick composer on desktop.' Remove 'and why they do not show in voice chats started some other way' from Why it matters. Do not turn the roadmap's listed scope into exclusive subtitle availability; the voice FAQ documents desktop and mobile live transcripts. | Source: https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64
- [unsupported, major] Governance controls / behaviour: Turning off optional connected experiences affects voice grounding but not subtitles. | Found: Searched: 'Microsoft Copilot voice chat live subtitles disable admin switch Microsoft Graph beta PowerShell settings', '"Copilot" "voice" "subtitles" "quick"'. Opened Windows voice guidance, Copilot settings and Support voice FAQ; none states that subtitles are unaffected. | Fix: Remove 'That affects what voice answers draw on, not the subtitles.' The preceding sourced description of web grounding can remain.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: The Windows page says no user or Copilot audio is stored. | Found: No user or Copilot audio is stored. | Fix: Keep the Windows-page attribution but append: 'Microsoft's voice FAQ qualifies this: if feedback is turned on, conversation audio is temporarily stored for feedback and deleted after 48 hours.' Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. Its text says: 'If feedback is turned on, conversation audio is temporarily stored' and 'After 48 hours, this audio data is deleted.' | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
-->
