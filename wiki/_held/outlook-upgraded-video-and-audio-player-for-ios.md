---
title: "Outlook for iOS: upgraded player for previewing video and audio files"
slug: "outlook-upgraded-video-and-audio-player-for-ios"
roadmapId: 560056
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans a new video and audio player with updated controls in Outlook for iOS. No admin switch is documented; tell iOS users and the service desk, and test protected and linked media when it arrives."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with the subscription Outlook for iOS already needs for commercial use, as the Exchange Online FAQ for Outlook for iOS and Android sets out. Microsoft has published nothing about licensing that is specific to this player."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","ios","mobile","cloud-policy","user-experience"]
sources:
  - title: "Outlook: Upgraded Video and Audio Player for iOS"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560056"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Embed and play back videos in Outlook and Loop"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/message-body/embed-playback-videos-in-outlook-and-loop"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
videos: []
related: ["outlook-improved-pdf-preview-on-ios","cloud-policy","outlook-enhanced-user-interface-updates-for-iphone-and-ipad"]
controls:
  - governs: "Tenant-wide switch for the upgraded video and audio player in Outlook for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this player at the time of writing (December 2026)."
  - governs: "Whether users can embed and play back OneDrive and SharePoint videos in Microsoft 365 apps (existing control)"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Policies > Preview and playback a video from within supported Microsoft 365 applications"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api: null
    note: "Disabling it also stops video embedding and playback in Loop, Word, PowerPoint and Viva Engage. Not documented as governing this player, audio or attachments. Office Apps Administrator recommended."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-08T23:00:03"
changes:
  - date: "2026-12-01"
    note: "New briefing: roadmap-only item; no admin switch documented, with the Cloud Policy video playback setting noted as the nearest existing control."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 46
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "4abf62cc81b1367275533d50e2667b3b"
---

## What's changing

Microsoft plans to give Outlook for iOS an upgraded player for previewing video and audio files in the app. The roadmap item states that the enhanced player provides updated controls and a smoother playback experience. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

For comparison, the Exchange Online FAQ for Outlook for iOS and Android says Outlook for iOS uses iOS's native preview technology to show attachments, and that this technology does not support rights management, so users open rights-protected attachments in the Word, Excel or PowerPoint app. The roadmap item does not say whether the new player replaces that native preview for video and audio, whether it plays rights-protected files, whether it also covers videos linked from OneDrive or SharePoint, or which file formats it supports.

The roadmap record shows the item as **In development**, with a General Availability target of **May CY2026**, for the Worldwide (Standard Multi-Tenant) cloud on iOS. That target has passed and the record has not been updated since 8 April 2026. At the time of writing (December 2026), the Outlook mobile release notes have no entry for an upgraded video or audio player. Microsoft has not stated whether the player will reach users without admin action.

## Why it matters

This is a change to how users play media, not a change to what data Outlook can reach, so the work for administrators is communication and a short test. Microsoft has not stated what happens on arrival. The Outlook mobile release notes say the apps are updated weekly and that features are often rolled out over a period of time, so plan for some iPhone users to see the new player before others and for questions to reach the service desk unannounced.

The one point that could matter for data handling is protected media. Today, iOS's native preview does not open rights-protected attachments, which sends users to the Office apps. If the new player handles these files differently, the place where protected media is opened changes. Check this on a test device before treating the change as cosmetic.

## Risk assessment

**Data exposure**
- No new data source is described: the roadmap describes a player for files users preview in Outlook for iOS. Whether it opens rights-protected video or audio, which iOS's native preview does not, is not stated; see Open questions.

**Security & identity**
- No change described: the roadmap item names no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the roadmap describes playback of files a user chooses to preview, and nothing that acts on its own.

**Change & support**
- New controls change how users play media on iPhone and iPad. Microsoft Learn documents no switch for this player at the time of writing (December 2026), so the response is communication.
- The nearest existing control, the Cloud Policy setting **Preview and playback a video from within supported Microsoft 365 applications**, covers embedded videos stored in OneDrive or SharePoint and also stops embedding and playback in Loop, Word, PowerPoint and Viva Engage. It is a blunt tool and is not documented as governing this player.

## Cost and licensing

**Licence.** The Exchange Online FAQ for Outlook for iOS and Android says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or only an Exchange Online licence may use the app on devices with integrated screens 10.1" diagonally or less. The player is part of the app, so these terms cover it.

**Meter.** Microsoft has published no separate licence, price or meter for the player at the time of writing.

**Indirect costs.** Admin time to brief users and the service desk, and to test playback on iPhone and iPad.

## Scope

- **Users:** Outlook for iOS users, under the app's licensing terms above.
- **Platforms:** the roadmap record lists iOS only.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant) only.
- **Release phase and status:** General Availability, In development, target May CY2026.
- **Roles:** none documented for the player. Changing the Cloud Policy video setting in the table needs a role that can manage Cloud Policy; the Cloud Policy overview recommends Office Apps Administrator.
- **Prerequisites:** not stated beyond the app itself.

## Governance guidance

### Before rollout
- Tell Outlook for iOS users and the service desk that the video and audio player will change, using the roadmap's description (updated controls, smoother playback) until Microsoft publishes more.
- Check whether a Cloud Policy configuration already sets **Preview and playback a video from within supported Microsoft 365 applications**, filtering the policy table on platform to see whether it lists iOS, so you know what applies to embedded OneDrive and SharePoint videos today.
- Prepare a test set on a managed iPhone: a video attachment, an audio attachment, a rights-protected attachment and a OneDrive or SharePoint video link.

### At rollout
- Watch the Outlook mobile release notes and Message center for the build that adds the player.
- Run the test set on the new build and compare with the old behaviour, noting where rights-protected media now opens.

### After rollout
- Track service desk tickets about video and audio playback on iOS for the first weeks after the build arrives.
- Report playback faults through the app's in-app help, which Microsoft's embedded video page names as the feedback route for mobile versions of Outlook.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the upgraded video and audio player in Outlook for iOS</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this player at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can embed and play back OneDrive and SharePoint videos in Microsoft 365 apps (existing control)</strong><br><small>Group</small><br><small class="controls__note">Disabling it also stops video embedding and playback in Loop, Word, PowerPoint and Viva Engage. Not documented as governing this player, audio or attachments. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Policies › Preview and playback a video from within supported Microsoft 365 applications <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch, app configuration key or Cloud Policy setting for this player at the time of writing (December 2026). The Outlook for iOS and Android app configuration keys include one for video capture (com.microsoft.outlook.Mail.VideoMessages.VideoCaptureAndUploadEnabled), which governs recording and uploading video, not playback.

The Cloud Policy setting is listed as the nearest existing control. Its page applies it to embedded video players for videos saved in OneDrive for work or school and SharePoint; it does not mention audio or attachments. The Cloud Policy overview notes that not all policy settings are available for all operating systems, so check the setting's platform before relying on it for iPhone users. Policy configurations can target all users or specific groups.

## Open questions

- Does the upgraded player replace iOS's native preview for video and audio attachments, and does it open rights-protected (sensitivity-labelled) media? Watch the Outlook mobile release notes.
- Does the Cloud Policy setting **Preview and playback a video from within supported Microsoft 365 applications** govern the new player, including audio files and attachments? Watch the Embed and play back videos in Outlook and Loop page.
- Will Microsoft add an app configuration key or another admin control for the player? Watch the Outlook for iOS and Android app configuration page.
- What is the new target, now that May CY2026 has passed with the item still In development? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. The roadmap describes a new player for files users already preview in Outlook for iOS, with no new data source, permission or automated action.
cost: Low. No separate licence or charge is published for the player; the known cost is telling users and the service desk, and testing it on iPhones.
impact: Medium. Outlook for iOS users notice new playback controls when they open video or audio files; the record lists no other platform.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The player upgrade does not change what data Outlook can reach. | Found: Searched: 'Outlook iOS upgraded video audio player prerequisites administrator role permissions data access'; read roadmap, Outlook mobile FAQ and embedded-video documentation; none states that this upgrade leaves data access unchanged. | Fix: Replace the first sentence with: 'The roadmap describes a change to how users play media and does not describe any new data access, so plan for communication and a short test.'
- [contradicted, blocker] controls[1].ui.docs; Governance controls table: Learn link / admin-path: The linked Cloud Policy overview documents the named video's setting, the control-specific final step of this path. | Found: On the Configure Settings page, select the policies that you want to include in the policy configuration. You can search for the policy by name, or you can create a custom filter. | Fix: Change controls[1].ui.docs and the corresponding rendered table link to https://learn.microsoft.com/microsoft-365-apps/outlook/message-body/embed-playback-videos-in-outlook-and-loop, whose 'Limiting who can use the feature' section names 'Preview and playback a video from within supported Microsoft 365 applications'. Keep the Cloud Policy overview in sources for the route into the policy configuration. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
