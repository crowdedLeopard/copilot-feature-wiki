---
title: "Microsoft Copilot mobile app on iOS and Android: chat-first redesign with simpler navigation"
slug: "m365-copilot-updated-chat-first-design-in-the-m365-copilot-mobile-app"
roadmapId: 559310
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "The Microsoft 365 Copilot mobile app (now called Microsoft Copilot) gets a chat-first layout and simpler navigation on iOS and Android. No licence or data change is documented; prepare help desk and user guidance."
status: "rolling-out"
releasePhase: ["Current Channel","General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot Chat is available to users with an eligible Microsoft 365 subscription, and work account features in the Microsoft Copilot app depend on the licences assigned to the user. Microsoft publishes nothing licence-specific to this redesign."
audiences: ["m365-admin","change-adoption","service-owner"]
tags: ["microsoft-copilot-app","copilot-chat","mobile","ios","android","user-experience","m365-copilot","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 559310"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559310"
    kind: "roadmap"
  - title: "Manage Collaboration Experiences in Microsoft 365 (Office) for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-microsoft-365-mobile"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/release-notes#august-25,-2026"
    kind: "learn"
videos: []
related: ["m365-copilot-simplified-design-for-the-m365-copilot-app","m365-copilot-app-navigation-pane-update","outlook-copilot-chat-sheet-ux-update-for-mobile","m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-android","app-management"]
controls:
  - governs: "Option to keep the previous mobile design or delay the chat-first design"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no such setting; app-wide blocks remove Copilot entirely and are covered in the notes."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-31"
roadmapModified: "2026-06-03T23:00:57"
changes:
  - date: "2026-12-04"
    note: "New briefing on the chat-first redesign of the Copilot mobile app for iOS and Android, rolling out against a May CY2026 target."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 36 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-31"
    note: "Corrected the impact rationale so it no longer says every mobile user sees the new layout, and cited the release notes that list the separate web and desktop roadmap item."
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-31"
    note: "Corrected Why it matters: it no longer says Microsoft has not stated how Copilot features are staged within a tenant, only that it has not said whether the design reaches every user automatically."
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 1
  contradicted: 0
  attempts: 3
  hash: "3e525edf90fe90d6a921e5fdd27ecdd3"
---

## What's changing

Microsoft is giving the Microsoft 365 Copilot mobile app on iOS and Android a refreshed, chat-first design. The roadmap item describes a modernised design language, streamlined navigation and other improvements meant to make it quicker to start, continue and manage chats in the app.

Microsoft Learn does not describe this redesign yet, so what follows about its behaviour is the roadmap's description. Learn now calls the app Microsoft Copilot ("The Microsoft 365 Copilot app is now called Microsoft Copilot"). The app was already moving towards chat: Microsoft's release notes for September 16, 2025 record that the mobile app "is removing bottom tabs and will open directly on Chat for eligible users".

The roadmap item lists the change as Rolling out, with a target of May CY2026, for Targeted Release, Current Channel and General Availability. It names the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds and the Android and iOS platforms. The target month has passed and the record still says Rolling out, so some users may already have the new design while others do not.

## Why it matters

This is a layout change to an app many people already use, so the cost lands on support rather than on security or budget. Users who learned where chat history and other entry points sit may find them moved, and screenshots in internal guides will go out of date. Microsoft has not stated whether the design reaches every user automatically.

Microsoft Learn documents no setting to keep the previous design. Copilot is the core workflow of the mobile app, and Microsoft says it cannot be disabled independently there, so the levers an administrator has act on the app or on Copilot as a whole, not on the design.

## Risk assessment

**Data exposure**
- No change documented: the roadmap describes the interface only, and names no new data source or sharing path.

**Security & identity**
- The app shows a "Work" label and a green data protection shield to tell work and personal accounts apart. Microsoft tells administrators to have users sign in with their work account to receive enterprise protections. If the redesign makes these cues less visible, users may chat in the personal experience without noticing. Check the cues after the update.

**Autonomy & actions**
- No change: nothing in the roadmap item gives Copilot new actions.

**Change & support**
- Expect streamlined navigation to change the routes to existing chats and features, which drives "where did it go" tickets and outdates training material. Microsoft documents no switch to delay the design, so preparation is communication.

## Cost and licensing

Copilot Chat "is available to users with an eligible Microsoft 365 subscription", and users who also hold a Microsoft Copilot licence get the full app experience ([Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements); [Get started with the Microsoft Copilot app](https://learn.microsoft.com/copilot/plan/copilot-app-overview)). The redesign is part of that app; Microsoft publishes no separate licence, price or meter for it.

Indirect costs are help desk time and updating user guides and screenshots for the mobile app.

## Scope

- **Users:** people who use the Microsoft Copilot mobile app (formerly the Microsoft 365 Copilot app) with a work or school account. Which features each user sees depends on the licences assigned to them.
- **Platforms:** iOS and Android, per the roadmap item. The web and desktop redesign is a separate roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap item.
- **Release phase:** Targeted Release, Current Channel and General Availability, per the roadmap item.
- **Rollout:** status Rolling out, target May CY2026. Whether it arrives for every user without admin action is not stated.

## Governance guidance

### Before rollout
- Tell the help desk that the Copilot mobile app's layout and navigation are changing, and that no admin setting keeps the old design.
- Flag mobile screenshots and step-by-step guides for Copilot Chat that will need replacing.
- Ask a Targeted Release user on iOS and one on Android to report when the new design appears.

### At rollout
- Confirm on a test device that the "Work" label and data protection shield still show clearly when signed in with a work account.
- Refresh the user guides with screenshots of the new chat home and navigation.
- Publish a short note to mobile users on where chat history and new chats now sit.

### After rollout
- Watch help desk tickets about the mobile app for two to four weeks and add answers to the internal FAQ.
- Watch Message center for any post about this roadmap item that changes the rollout or adds a setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Option to keep the previous mobile design or delay the chat-first design</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no such setting; app-wide blocks remove Copilot entirely and are covered in the notes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting, app configuration key or API that keeps the previous mobile design or delays the new one at the time of writing (December 2026). The Intune app configuration keys documented for the app cover Sticky Notes, add-ins, Teams apps, offline caching and the Feed, not the layout.

The levers Microsoft documents act on Copilot as a whole. Microsoft's [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) page says blocking the Copilot app in Integrated Apps "blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users", and the [Intune guidance for the mobile app](https://learn.microsoft.com/intune/app-management/configuration/configure-microsoft-365-mobile) suggests blocking the Microsoft Copilot mobile app to restrict Copilot on mobile only. Either removes Copilot for the users affected, which is out of proportion to a design change. The Integrated Apps controls are available to Global Administrators.

## Open questions

- Does the new design reach every user automatically, and is it staged by Targeted Release first? Watch Message center.
- Do users with Copilot Chat only (no Microsoft Copilot licence) see the same chat-first layout as licensed users?
- Does the rollout reach GCC, GCC High and DoD at the same time as the worldwide cloud?
- Why is the item still Rolling out months after its May CY2026 target, and when will it complete? Watch the roadmap item.
- Will Microsoft add the redesign to the Microsoft 365 Copilot release notes with any change to where the work account cues appear?

<!-- rationale
risk: Low. Microsoft describes an interface change only (design language and navigation for starting and managing chats); no new data access or action is documented.
cost: Low. Copilot Chat in the app comes with an eligible Microsoft 365 subscription; the only cost the sources show is help desk and communications time for a changed layout.
impact: Medium. The roadmap describes a layout change for the mobile app on iOS and Android; desktop and web users are not covered by this roadmap item.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance guidance: Before rollout, first bullet / absence: No admin setting keeps the old design. | Found: Searched: Copilot mobile 559310 chat first design keep previous delay opt out Intune Graph app configuration; site:learn.microsoft.com/copilot "mobile" "previous design". Read Intune configuration and Copilot settings; neither states that no such setting exists. | Fix: Replace the first Before rollout bullet with: 'Tell the help desk that the Copilot mobile app's layout and navigation are changing, and that Microsoft has not documented an admin setting to keep the old design.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: The included licensing model rests on Copilot Chat being included with eligible Microsoft 365 subscriptions. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Add https://learn.microsoft.com/copilot/plan/copilot-overview to sources and cite it for the eligible-subscription inclusion statement. The cited requirements page now says that a Microsoft Copilot license is not required for Copilot Chat but does not state the quoted eligible-subscription wording. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] Governance controls; controls[0].note / applicability: Manage Copilot Chat says an Integrated Apps block removes Copilot across the Copilot app, Teams, Outlook and the web for all users. | Found: This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: After the quoted blocking statement, add: 'Microsoft's Integrated Apps article gives different guidance for Teams: it says Teams continues to honor the settings made in the Teams admin center.' Cite https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#how-to-block-an-app for that qualification. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
-->
