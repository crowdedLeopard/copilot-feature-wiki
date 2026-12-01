---
title: "Microsoft 365 Copilot app on Windows: press and hold Win + C or the Copilot key to start a voice chat"
slug: "m365-copilot-press-and-hold-win-c-or-copilot-key-to-activate-voice-on-the-m365-copilot-app"
roadmapId: 497849
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Holding Win + C or the Copilot key on Windows opens a Copilot voice chat. Microsoft documents no admin toggle for voice chat, so admins decide where the key points and brief users and compliance teams."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "November CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Microsoft's Windows client management page says web-scoped Copilot Chat is at no additional cost for users signed in with a Microsoft Entra account, and users with the paid add-on Microsoft 365 Copilot licence can switch between web and work. A licence rule specific to voice is not on that page."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["m365-copilot","copilot-chat","speech","group-policy","windows-11","retention"]
sources:
  - title: "Microsoft 365 Roadmap 497849"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497849"
    kind: "roadmap"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Policy CSP - WindowsAI"
    url: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-windowsai"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Overview of optional connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences"
    kind: "learn"
videos: []
related: ["m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on","m365-copilot-multiple-voice-styles-in-m365-copilot-voice-chats","m365-copilot-realtime-voice-interactions-in-word-and-powerpoint","group-policy","app-management"]
controls:
  - governs: "Feature-specific admin switch for Copilot voice chat, including press and hold of Win + C or the Copilot key"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no feature-specific toggle for admins to disable voice chat today (November 2026)."
  - governs: "Which app opens when the user presses the Copilot key"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Administrative Templates > Windows Components > Windows Copilot > Set Copilot Hardware Key"
      docs: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    api:
      kind: "other"
      call: "./User/Vendor/MSFT/Policy/Config/WindowsAI/SetCopilotHardwareKey"
      docs: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-windowsai"
    note: "Policy CSP for MDM. The value is the target app's AUMID. Users can change the key assignment in Settings. Windows 11, version 22H2 with KB5044380 and later."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2025-11-07T00:30:39"
changes:
  - date: "2026-11-29"
    note: "New briefing: press and hold Win + C or the Copilot key to start a Copilot voice chat on Windows; no admin toggle for voice chat is documented, and the key mapping policy is listed."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 51
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "aa0dd239c8deec56c9822d57fb43ca4b"
---

## What's changing

On Windows, pressing and holding Win + C, or the Copilot key on devices that have one, opens a Copilot voice chat in the Microsoft 365 Copilot app, so users can talk to Copilot without switching windows.

Microsoft's [Windows client management page](https://learn.microsoft.com/windows/client-management/manage-windows-copilot) describes three ways to start a voice chat: a short press of the Copilot key (or Win+C) followed by the **Start a new voice chat** icon on the lightweight prompt box; a long press, which opens "the voice controller, a small window that stays on screen for multitasking with voice in Copilot"; and the opt-in "Hey Copilot" wake word, covered in [its own briefing](/features/m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on/). Voice chats give real-time spoken responses grounded in the user's work data through Microsoft Graph and the web. The page presents the key presses as available to users from November 2025 and, unlike the wake word, does not describe them as opt-in. It calls the app the Microsoft Copilot app, "previously known as the Microsoft 365 app"; the roadmap calls it the Microsoft 365 Copilot app.

The roadmap record shows the item as Rolling out, with a target of November CY2025, release phase General Availability, the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The Copilot key and Win + C now have a long-press gesture that opens a spoken conversation with Copilot, and Microsoft gives administrators no switch for voice chat: the Windows page states there is no feature-specific toggle for admins to disable voice chat today. Users who hold the key get the voice window without any admin action, so the work for the service owner is deciding where the Copilot key points and telling people what voice chat does.

Two consequences are worth planning for. Copilot answers aloud with content drawn from mail, chats and files, so work content can be overheard in open-plan offices. And compliance teams should know that voice chats leave text transcripts that are stored like regular Copilot conversations, while Microsoft states that no user or Copilot audio is stored.

## Risk assessment

**Data exposure**
- Voice chats are grounded in work data through Microsoft Graph and the web, and the answer is spoken, so people near the user can hear content from mail and documents. Microsoft documents no feature-specific admin toggle for voice chat.
- Text transcripts from voice chats are stored and managed like regular Copilot conversations, so existing retention, eDiscovery and audit policies apply to them; Microsoft states no user or Copilot audio is stored.

**Security & identity**
- No change: the Windows page says voice follows the same enterprise data protection commitments as text interactions with Copilot.

**Autonomy & actions**
- No change: the gesture starts a voice chat; Microsoft's page describes no new action Copilot takes on its own.

**Change & support**
- Long-pressing the key opens a window users may not expect. Expect service desk questions about the voice controller and about remapping the key, which users can do in Windows Settings even where the Set Copilot Hardware Key policy is enabled.

## Cost and licensing

Microsoft's [Windows client management page](https://learn.microsoft.com/windows/client-management/manage-windows-copilot) says the web scope of Microsoft Copilot Chat is available at no additional cost to customers signed in with a Microsoft Entra account, and that users with the paid add-on Microsoft 365 Copilot licence can toggle between web and work within the Microsoft Copilot app. Voice chats are described on the same page as grounded in work data and the web, so work-grounded voice answers sit with the Microsoft 365 Copilot licence.

That page documents no meter or per-use charge for voice chat at the time of writing (November 2026), and no licence rule specific to voice. Indirect costs are user communication, service desk time and, if you choose to remap the key, Group Policy or MDM configuration.

## Scope

- **Users:** people using the Copilot app on Windows who hold Win + C or the Copilot key. Work-grounded answers need the Microsoft 365 Copilot licence; web-grounded Copilot Chat is available to Microsoft Entra users at no additional cost.
- **Platform:** Desktop, per the roadmap record. The Set Copilot Hardware Key policy applies to Windows 11, version 22H2 with KB5044380 and later, on Pro, Enterprise, Education and IoT Enterprise editions.
- **Key mapping:** the Copilot key opens whichever app it is mapped to. Users signed in with a Microsoft Entra account whose key is not mapped to the Microsoft Copilot app can map it under Settings > Personalization > Text input > Customize Copilot key on keyboard.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. Other clouds are not listed on the item.
- **Rollout:** Rolling out, target November CY2025, General Availability.

## Governance guidance

### Before rollout
- Decide which app the Copilot key should open for managed users, and set the Set Copilot Hardware Key policy (Group Policy or the WindowsAI CSP) if it should not be left to users.
- Tell compliance and records teams that voice chat transcripts are stored like regular Copilot conversations, so existing retention, eDiscovery and audit policies apply, and that Microsoft states no audio is stored.
- Agree with facilities and security whether spoken Copilot chats are acceptable in open-plan areas, since Microsoft documents no admin toggle for voice chat.

### At rollout
- Tell users that holding Win + C or the Copilot key opens a voice chat, and that a short press offers a **Start a new voice chat** icon instead.
- Ask users to wear headsets when voice chats draw on sensitive mail or files.
- Give the service desk the Settings path users take to remap the Copilot key.

### After rollout
- Watch Message center and the Windows client management page for an admin toggle for voice chat.
- Check that devices where the key policy is set still open the intended app, since the policy page says users can change the key assignment in Settings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Feature-specific admin switch for Copilot voice chat, including press and hold of Win + C or the Copilot key</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no feature-specific toggle for admins to disable voice chat today (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which app opens when the user presses the Copilot key</strong><br><small>User</small><br><small class="controls__note">Policy CSP for MDM. The value is the target app's AUMID. Users can change the key assignment in Settings. Windows 11, version 22H2 with KB5044380 and later.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Administrative Templates › Windows Components › Windows Copilot › Set Copilot Hardware Key <a href="https://learn.microsoft.com/windows/client-management/manage-windows-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>./User/Vendor/MSFT/Policy/Config/WindowsAI/SetCopilotHardwareKey</code> <a href="https://learn.microsoft.com/windows/client-management/mdm/policy-csp-windowsai" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's Windows client management page states that there is no feature-specific toggle for admins to disable voice chat today. The Set Copilot Hardware Key policy decides which app the Copilot key opens; its policy page says users can change the key assignment in Settings, so it sets a starting point rather than a lock, and it describes the Copilot key without naming Win + C.

Other settings near this feature do not switch voice off. In the Microsoft 365 admin center, **Copilot** > **Settings** > **Copilot actions** > **Screen and camera sharing** manages Vision, and Microsoft's [settings page](https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center) says turning it off doesn't turn off voice. The Windows page says web grounding can be disabled by turning off [optional connected experiences](https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences), and warns this disables web grounding for text Copilot as well. The broadest option, blocking the Copilot app under **Settings** > **Integrated Apps** in the Microsoft 365 admin center, is a Global Administrator task and applies to both Microsoft Copilot and Copilot Chat ([integrated apps page](https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365)); it removes Copilot Chat, not only voice.

## Open questions

- Will Microsoft add an admin toggle for Copilot voice chat, and in which admin centre or policy service? Watch Message center and the Windows client management page.
- Does the Set Copilot Hardware Key policy also decide what Win + C opens, or only the hardware key?
- Is voice chat available to users who have only web-scoped Copilot Chat, without a Microsoft 365 Copilot licence? Microsoft's voice FAQ, linked from the Windows page, is the place to check.
- Can administrators turn off the long-press gesture while keeping the short-press prompt box?

<!-- rationale
risk: Medium. Spoken answers can draw on work data through Microsoft Graph, and Microsoft states there is no feature-specific toggle for admins to disable voice chat today; transcripts fall under existing retention, eDiscovery and audit policies.
cost: Low. No meter is documented for voice; web-scoped Copilot Chat is at no additional cost for Microsoft Entra users and work grounding needs the existing paid add-on Microsoft 365 Copilot licence. The cost is communication and service desk time.
impact: Medium. Windows users of the Copilot app who hold the Copilot key or Win + C get a new voice window, and colleagues near them hear Copilot's answers; nobody else notices.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.model; Scope: Users; Open questions: voice without a licence / licensing: Voice has a mixed licensing model and availability without a Microsoft 365 Copilot licence remains an open question. | Found: Voice features aren't currently available for users without a Microsoft Copilot license; however, it will be available to those users soon. | Fix: Set licensing.model to 'included' for this shortcut within the existing paid Copilot experience. Add to licensing.notes, Cost and licensing and Scope: Users: 'Microsoft's voice FAQ says voice is not currently available to users without a Microsoft Copilot licence.' Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. Replace the open question with that documented restriction; do not imply that free web-scoped Chat currently includes voice. | Source: https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; What's changing / behaviour: The briefing uses Microsoft 365 Copilot app as the current product name while noting the roadmap's wording. | Found: The Microsoft 365 Copilot app is now called Microsoft Copilot. | Fix: Use 'Microsoft Copilot app' in the title and current-product prose; retain 'Microsoft 365 Copilot app' when explicitly quoting the roadmap. Cite https://learn.microsoft.com/copilot/plan/copilot-overview for the rename. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] Why it matters; Risk assessment: Data exposure; Governance guidance / behaviour: Microsoft states that no user or Copilot audio is stored. | Found: No user or Copilot audio is stored. | Fix: Qualify each unqualified no-audio-storage statement: 'The Windows page says no audio is stored; the voice FAQ qualifies this: if feedback is turned on, conversation audio is temporarily stored and deleted after 48 hours.' Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Cost and licensing; Scope: Users; rationale: cost / licensing: Work-grounded answers need the Microsoft 365 Copilot licence. | Found: The work toggle option enables access to the work-scoped chat capabilities of the paid Microsoft 365 Copilot license. | Fix: Narrow the repeated statement to 'Work-scoped chat grounded through Microsoft Graph uses the paid Microsoft 365 Copilot licence.' Also cite https://learn.microsoft.com/copilot/plan/copilot-overview, which distinguishes this from content supplied in prompts and pay-as-you-go work-data agents. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Scope: Key mapping; Governance guidance: At rollout / admin-path: Entra users can remap the key to this app under Settings > Personalization > Text input > Customize Copilot key on keyboard. | Found: To map the key to the Microsoft Copilot app, the user should select Custom and then choose the Microsoft Copilot app from the app picker. | Fix: Complete the route to 'Settings > Personalization > Text input > Customize Copilot key on keyboard > Custom > Microsoft Copilot app'. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Governance controls; Open questions: policy and Win + C / absence: The policy reference describes the hardware key without naming Win + C, leaving the shortcut's mapping in question. | Found: This policy setting determines which app opens when the user presses the Copilot key on their keyboard. | Fix: Keep the narrow observation about the CSP reference, but replace the open question with 'Microsoft's developer documentation identifies a shared target for the Copilot hardware key and Windows key + C; AppEnforcedByPolicy indicates an app target set by IT policy.' Cite https://learn.microsoft.com/windows/apps/develop/windows-integration/microsoft-copilot-key-provider#query-for-the-current-copilot-hardware-key-provider. | Source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-windowsai#setcopilothardwarekey
- [supported, minor] Governance controls: optional connected experiences / applicability: The Windows page says turning off optional connected experiences disables voice web grounding. | Found: web grounding can be disabled if optional connected experiences are turned off. | Fix: Add once beside this paragraph: 'Microsoft's optional connected experiences page disagrees: it says privacy settings do not control whether Copilot references web content and points to a separate web-content toggle.' Cite https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences#your-privacy-settings. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Governance controls: optional connected experiences / applicability: The Windows page says disabling optional connected experiences also disables web grounding for text Copilot. | Found: turning off optional connected experiences will disable web grounding for not only voice, but other Copilot experiences (including text Copilot) as well. | Fix: Use the same single documentation-disagreement qualification beside the paragraph: the optional connected experiences page says privacy settings do not control whether Copilot references web content. Cite https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences#your-privacy-settings. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Governance controls: Integrated Apps / admin-path: The Copilot app can be blocked under Microsoft 365 admin center > Settings > Integrated Apps. | Found: Select Settings, and then select Integrated Apps. ... Select the Available Apps list. ... Select Block app. | Fix: Complete the route to 'Microsoft 365 admin center > Settings > Integrated Apps > Available Apps > CoPilot > Block app'. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365
- [supported, minor] Governance controls: Integrated Apps / applicability: Blocking the Copilot app removes access to Copilot Chat rather than just voice. | Found: If you block the Copilot app using the Integrated app control, you block the Copilot app tenant-wide across the Microsoft Copilot app, Outlook, and the web, including for users assigned a Microsoft 365 Copilot license. | Fix: Add https://learn.microsoft.com/copilot/manage/manage-copilot-chat#block-users-from-using-copilot-chat as a source beside the statement that blocking the app removes Copilot Chat, not just voice. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
-->
