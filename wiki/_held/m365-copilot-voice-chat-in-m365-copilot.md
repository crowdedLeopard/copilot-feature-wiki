---
title: "Microsoft 365 Copilot: voice chat with spoken answers on desktop, web and mobile"
slug: "m365-copilot-voice-chat-in-m365-copilot"
roadmapId: 481138
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users can talk to Copilot and hear spoken answers grounded in work and web data. It has launched, Microsoft documents no admin toggle for voice, and only a text transcript is kept. Admins should brief users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Web"]
targetDate: "September CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Voice is part of Copilot Chat. Microsoft says the web scope of Copilot Chat is available at no additional cost to Microsoft Entra users and work-scoped chat comes with the paid Microsoft 365 Copilot licence. Which tier voice needs is not yet published."
audiences: ["m365-admin","change-adoption","compliance","end-user"]
tags: ["m365-copilot","copilot-chat","microsoft-copilot-app","speech","enterprise-data-protection","retention","mobile","web-search"]
sources:
  - title: "Microsoft 365 Roadmap 481138"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481138"
    kind: "roadmap"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
videos: []
related: ["m365-copilot-press-and-hold-win-c-or-copilot-key-to-activate-voice-on-the-m365-copilot-app","m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on","m365-copilot-vision-in-m365-copilot-can-analyze-content-shared-on-desktop-screen-and-throu","enterprise-data-protection","m365-copilot-multiple-voice-styles-in-m365-copilot-voice-chats"]
controls:
  - governs: "Admin switch to turn voice chat in Microsoft 365 Copilot on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no feature-specific toggle for admins to disable voice chat today (December 2026)."
  - governs: "Which app the Windows Copilot key opens, one of the documented ways into voice chat"
    scope: "user"
    ui:
      surface: "Group Policy"
      path: "User Configuration > Administrative Templates > Windows Components > Windows Copilot > Set Copilot Hardware Key"
      docs: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    api:
      kind: "other"
      call: "CSP ./User/Vendor/MSFT/Policy/Config/WindowsAI/SetCopilotHardwareKey"
      docs: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    note: "Configures the key's target app. It does not turn voice off inside the Copilot app."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-02T23:15:15"
changes:
  - date: "2026-12-04"
    note: "New briefing: voice chat in Microsoft 365 Copilot, launched; Microsoft documents no admin toggle for voice and keeps only a text transcript."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "c8ea78fed123bc0b7f4f2fada0a7f09a"
---

## What's changing

Users can talk to Microsoft 365 Copilot and hear it answer, instead of typing. The roadmap item describes a hands-free conversational experience on desktop and mobile for searching for information, catching up between meetings and brainstorming out loud, in multiple languages. Microsoft's 2025 release notes describe voice input "in the Microsoft 365 Copilot app on mobile, desktop and the web and across Microsoft 365 apps, starting with Outlook, Word and PowerPoint". Microsoft's Windows client management page says users receive real-time spoken responses, grounded in their work data through Microsoft Graph and the web.

On Windows, that page documents three ways in: a short press of the Copilot key (or **Win+C**) and the **Start a new voice chat** icon on the lightweight prompt box; a long press, which opens a small voice controller window that stays on screen; and the "Hey Copilot" wake word, which the page calls an opt-in feature available through the Frontier program at the end of 2025 (see [its briefing](/features/m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on/)). Text transcripts of voice chats are stored and managed like regular Copilot conversations, and Microsoft states that no user or Copilot audio is stored.

The roadmap record lists the item as Launched, General Availability, with a target of September CY2025, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS and Web. Microsoft's release notes list it among updates released between November 12, 2025, and November 25, 2025, and the Windows page says users can start a voice chat starting November 2025.

## Why it matters

Voice chat reaches users without an administrator turning it on, and Microsoft states that there is no feature-specific toggle for admins to disable voice chat today. For most tenants the data position is familiar: Microsoft says voice follows the same data security and privacy commitments as typed Copilot, keeps a text transcript rather than audio, and that existing retention, eDiscovery and audit policies apply to that transcript. What changes is where the conversation happens. A spoken answer drawn from mail, chats and documents can be heard by anyone nearby, and a spoken prompt can be overheard, so part of the exposure moves from the screen to the room.

The work is therefore communication and confirmation rather than configuration. The controls Microsoft documents that reach voice today are broader ones: blocking the Copilot app, or turning off optional connected experiences, which removes web grounding from typed Copilot as well. Expect requests to "turn voice off" that cannot be met without removing more than voice.

## Risk assessment

**Data exposure**
- Spoken answers draw on work data through Microsoft Graph and on the web, as typed Copilot does. Read aloud in an open office, on a call or in public, they can disclose content to people who could not open the source. No setting governs where users speak to Copilot; user guidance is the control.
- Microsoft states that no user or Copilot audio is stored. The text transcript is stored like a regular Copilot conversation, so existing retention, eDiscovery and audit policies apply to it.

**Security & identity**
- No change described: Microsoft says voice adheres to the same enterprise grade commitments to data security and privacy that Copilot takes with text interactions. See [enterprise data protection](/concepts/enterprise-data-protection/).

**Autonomy & actions**
- No new capability is described: Microsoft's pages present voice as a way to hold a conversation with Copilot and hear its responses, grounded in the same work and web data.

**Change & support**
- Microsoft states there is no feature-specific admin toggle for voice chat today. The controls that reach it also remove typed Copilot (blocking the Copilot app) or web grounding for all Copilot experiences (optional connected experiences).
- The **Screen and camera sharing** setting manages Vision, not voice: Microsoft's page says turning it off doesn't turn off voice.
- On Windows the Copilot key and **Win+C** open voice directly with a long press, so expect questions to the service desk and the endpoint team.

## Cost and licensing

Microsoft has not published a licence or price specific to voice chat. Voice is part of Copilot Chat in the Microsoft Copilot app, and Microsoft's [Windows client management page](https://learn.microsoft.com/windows/client-management/manage-windows-copilot) describes how that experience is licensed: the web scope of Microsoft Copilot Chat is available at no additional cost to customers signed in with a Microsoft Entra account, and the work toggle gives access to the work-scoped chat capabilities of the paid Microsoft 365 Copilot licence.

Which of those tiers voice chat needs, and whether users without a Microsoft 365 Copilot licence get voice answers grounded in work data, is not yet published. [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options) lists the eligible prerequisite plans for the paid licence and does not mention voice.

No meter for voice chat is documented at the time of writing (December 2026). Indirect costs are admin time to confirm how Copilot conversations are retained and audited, and communications to users.

## Scope

- **Users:** people who use Copilot Chat in the Microsoft Copilot app (formerly the Microsoft 365 Copilot app) on mobile, desktop and the web, and in Microsoft 365 apps, which the release notes say start with Outlook, Word and PowerPoint.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** the record lists Android, Desktop, iOS and Web; the release notes list Android, Windows, iOS, Mac and Web.
- **Roles:** Copilot settings in the Microsoft 365 admin center need an appropriate admin role such as AI Administrator; the Integrated Apps controls are available to Global Admins.
- **Rollout:** launched; the Windows page dates it from November 2025. No Message center post was supplied with this item.

## Governance guidance

### Before rollout
- Tell records and compliance owners that voice chats leave a text transcript managed like other Copilot conversations and keep no audio, so they can confirm their current retention and eDiscovery practice for Copilot covers it (see [Microsoft Purview eDiscovery](/concepts/ediscovery/)).
- Write short user guidance on where voice chat is appropriate, since spoken answers can read out mail, chat and document content.
- Brief the service desk that Microsoft documents no admin toggle for voice chat, and which broader controls exist if a business unit asks for it to be removed.

### At rollout
- Agree with the Windows endpoint team whether the Copilot key should keep opening the Microsoft Copilot app, using the **Set Copilot Hardware Key** policy, knowing a long press opens voice directly.
- Publish the user guidance through your Copilot adoption channel, with the Windows entry points (Copilot key, **Win+C**) named.

### After rollout
- Watch the Windows client management page and Message center for a voice-specific admin toggle, which Microsoft's wording ("today") leaves open.
- Treat camera and screen sharing during voice chats as a separate decision; see the [Vision briefing](/features/m365-copilot-vision-in-m365-copilot-can-analyze-content-shared-on-desktop-screen-and-throu/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin switch to turn voice chat in Microsoft 365 Copilot on or off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no feature-specific toggle for admins to disable voice chat today (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which app the Windows Copilot key opens, one of the documented ways into voice chat</strong><br><small>User</small><br><small class="controls__note">Configures the key's target app. It does not turn voice off inside the Copilot app.</small></td><td data-label="Admin UI"><strong>Group Policy</strong><br>User Configuration › Administrative Templates › Windows Components › Windows Copilot › Set Copilot Hardware Key <a href="https://learn.microsoft.com/windows/client-management/manage-windows-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>CSP ./User/Vendor/MSFT/Policy/Config/WindowsAI/SetCopilotHardwareKey</code> <a href="https://learn.microsoft.com/windows/client-management/manage-windows-copilot" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft states that there is no feature-specific toggle for admins to disable voice chat today. The controls it documents that reach voice are broader:

- **Blocking the Copilot app.** In the Microsoft 365 admin center, **Settings** > **Integrated Apps** > **Available Apps** > app > **Block app** blocks an app for all users in the Microsoft Copilot application and Outlook. Microsoft's page notes that the Copilot app settings there apply to both the Microsoft Copilot and Copilot Chat apps, and that these controls are available to Global Admins. This removes Copilot, not just voice ([Apps for Microsoft 365 that work across application hosts](https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365)).
- **Optional connected experiences.** Microsoft says web grounding can be disabled by turning off optional connected experiences, and that this disables web grounding for typed Copilot as well. The Cloud Policy setting is *Allow the use of additional optional connected experiences in Office* ([privacy controls](https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls)).
- **Screen and camera sharing** (Copilot > Settings > Copilot actions) manages Vision; turning it off doesn't turn off voice.

The Copilot key policy only changes which app the key opens; it is not a voice control.

## Open questions

- Is voice chat available to Copilot Chat users without a Microsoft 365 Copilot licence, and are their spoken answers grounded in work data or only the web? Watch the Copilot licensing pages.
- Will Microsoft add a feature-specific admin toggle for voice chat, and on which surface? Watch the Windows client management page and Message center.
- Which languages does voice chat support, and where is speech processed for tenants with data residency commitments?
- Do audit records or usage reports distinguish a voice chat from a typed one?
- Does voice in Outlook, Word and PowerPoint follow the same transcript and retention behaviour Microsoft describes for the Microsoft Copilot app?

<!-- rationale
risk: Medium. Voice reaches the same data as typed Copilot and keeps only a text transcript under existing retention and audit, but Microsoft states there is no admin toggle to turn voice off, and answers are spoken aloud.
cost: Low. Microsoft publishes no licence, price or meter specific to voice chat; the known cost is admin time and user communications.
impact: Medium. Copilot users on desktop, web and mobile gain a voice option without admin action; those who use it, and colleagues around them, notice the change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; Scope: Users; Open questions; rationale: cost / absence: Microsoft has not published which licensing tier voice needs or whether users without a Copilot licence can use it. | Found: Voice features aren't currently available for users without a Microsoft Copilot license; however, it will be available to those users soon. | Fix: Replace the unpublished-tier statements with: 'Microsoft's voice FAQ says voice features currently require a Microsoft Copilot licence and are not yet available to users without one; Microsoft says that access is coming soon.' Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. Qualify Scope: Users with that requirement, remove the corresponding unanswered eligibility question, and replace the cost rationale's claim of unpublished licensing with this published requirement. Keep the narrower absence of a voice-specific price or meter. | Source: https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64
- [contradicted, blocker] front matter: licensing.model / licensing: Voice entitlement has a mixed licensing model encompassing the free and paid chat tiers. | Found: Users with Microsoft Copilot license can access voice in Copilot. | Fix: Set licensing.model to 'included' and state in licensing.notes: 'Microsoft's voice FAQ says users with a Microsoft Copilot licence can access voice; voice is not currently available to users without that licence.' Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. The mixed free-web/paid-work description is general chat background, not the published entitlement for voice. | Source: https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment; Governance guidance; rationale: risk / behaviour: Only a text transcript is kept and no user or Copilot audio is stored. | Found: No user or Copilot audio is stored. | Fix: Acknowledge the conflicting Microsoft documentation wherever the blanket assurance appears: 'The Windows management page says no audio is stored, but Microsoft's voice guidance documents temporary storage of user and Copilot audio for feedback, with deletion after 48 hours.' Cite https://support.microsoft.com/topic/9262968d-565e-470c-a04b-991eb8e0d1ea, whose work-or-school Copilot Voice section says audio is temporarily stored and accessed only if feedback is submitted. The FAQ at https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64 also states the 48-hour feedback exception. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Scope: Users / behaviour: The Microsoft Copilot app was formerly called the Microsoft 365 Copilot app. | Found: The Microsoft 365 Copilot app is now called Microsoft Copilot. | Fix: Add https://learn.microsoft.com/copilot/plan/copilot-app-overview to sources for the app-renaming statement. | Source: https://learn.microsoft.com/copilot/plan/copilot-app-overview
-->
