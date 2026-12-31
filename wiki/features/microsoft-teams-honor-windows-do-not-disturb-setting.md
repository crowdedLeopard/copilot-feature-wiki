---
title: "Microsoft Teams on Windows: notifications pause while Windows Do not disturb is on"
slug: "microsoft-teams-honor-windows-do-not-disturb-setting"
roadmapId: 557974
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop on Windows pauses its notifications while Windows Do not disturb is turned on and resumes them afterwards. The item is Launched and no admin setting is documented: brief the service desk so missed alerts are traced to Windows."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with the Teams desktop client: the Microsoft Teams service description says all supported subscription plans are eligible for access to the Teams desktop clients. No licence or charge specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","notifications","presence","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Honor Windows Do not disturb setting"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557974"
    kind: "roadmap"
  - title: "User presence in Teams"
    url: "https://learn.microsoft.com/microsoftteams/presence-admins"
    kind: "learn"
  - title: "Notifications and Do Not Disturb in Windows"
    url: "https://support.microsoft.com/windows/notifications-and-do-not-disturb-in-windows-feeca47f-0baf-5680-16f0-8801db1a8466"
    kind: "docs"
  - title: "Manage notifications in Microsoft Teams"
    url: "https://support.microsoft.com/office/manage-notifications-in-microsoft-teams-1cc31834-5fe5-412b-8edb-43fecc78413d"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Set-CsTeamsNotificationAndFeedsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsnotificationandfeedspolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-prevent-presence-transition-to-do-not-disturb-setting-when-screen-sharing"]
controls:
  - governs: "Whether Teams pauses notifications while Windows Do not disturb is on (admin switch)"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Teams admin center or Teams PowerShell setting for this behaviour (December 2026). Windows Do not disturb itself is set by each user in Windows Settings."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-12-10"
    note: "New briefing: Teams on Windows pauses notifications while Windows Do not disturb is on; no admin setting documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 52
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "50159a73b23ce2829ce150d03d518075"
---

## What's changing

Microsoft Teams on Windows desktops follows the Windows **Do not disturb** setting. The roadmap item states that Teams integrates with Do not disturb in Windows to help reduce interruptions: Teams notifications are paused when Do not disturb is turned on, and resume after it is turned off. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Windows Do not disturb is a Windows setting, separate from the Teams presence status of the same name. Microsoft's Windows support page says a user turns it on from the notification centre (the bell icon with zZ), or sets it to turn on automatically under conditions that include certain times of day, duplicating the display, playing a game, using an app in full-screen mode and the first hour after a Windows feature update. With it on, Windows shows banners only for alarms, reminders and apps the user has chosen, and sends other notifications straight to the notification centre.

Microsoft has not stated whether this behaviour is on for every user on arrival, whether a user or an administrator can turn it off, or which kinds of Teams notification (chat, incoming calls, meeting start) are paused.

The roadmap item lists the status as Launched with a target of May CY2026, for General Availability and Targeted Release, on Desktop, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For most users this reduces interruptions and asks nothing of the tenant. The support risk is the user whose Windows Do not disturb turns on without them noticing, for example while duplicating a display to present or with an app in full screen: Teams alerts can then pause without the user having chosen to silence Teams. Expect tickets of the form "Teams notifications stopped", and add Windows Do not disturb to the first checks for them.

Microsoft has not stated what happens on arrival beyond the roadmap's description, or whether calls still ring through. Until that is confirmed, brief first the people who must respond quickly to Teams messages, and test the behaviour on a Windows device before telling them what to expect.

## Risk assessment

**Data exposure**
- No change described: the roadmap item concerns when Teams notifications are shown on the user's own device, not what Teams reads, stores or shares.

**Security & identity**
- No change described: the roadmap item mentions no change to sign-in or permissions. Whether turning on Windows Do not disturb also changes the Teams presence that colleagues see is not stated (see Open questions).

**Autonomy & actions**
- No change described: the feature pauses and resumes notifications and takes no other action for the user.

**Change & support**
- Windows can turn Do not disturb on automatically (set times, duplicating the display, games, full-screen apps, the first hour after a feature update), so Teams alerts may pause during presentations or full-screen work. The setting that decides this is each user's own, in Windows Settings > System > Notifications.
- Users may confuse this with Teams' own **Do not disturb** presence, which Microsoft Learn documents separately: in that state users still receive chat messages but banner notifications aren't displayed, and incoming calls go to voicemail.
- Microsoft Learn documents no Teams admin setting to turn this behaviour off at the time of writing (December 2026), so the service desk, not a policy, is the main control.

## Cost and licensing

- **Licence:** the feature is part of the Teams desktop client. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and that all supported subscription plans are eligible for access to the Teams web client, desktop clients and mobile apps.
- **Meter:** no meter or charge is published for this feature, and no licence specific to it.
- **Indirect cost:** help desk time for missed-notification tickets and a short note to Windows desktop users.

## Scope

- **Users:** Teams desktop users on Windows. The record lists the platform as Desktop.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. GCC, GCC High and DoD are not listed on the roadmap item.
- **Release phase:** General Availability and Targeted Release, per the record.
- **Prerequisite:** Windows Do not disturb, which each user turns on or schedules in Windows; the Windows support page describes it for Windows 11.
- **Roles:** no admin configuration is documented for this feature.

## Governance guidance

### Before rollout
- Brief the service desk that Teams on Windows pauses notifications while Windows Do not disturb is on, and add "check Do not disturb in the Windows notification centre" to the first checks for Teams notification tickets.
- Identify the groups who must respond quickly to Teams messages (duty rotas, support teams) and plan to brief them first.

### At rollout
- Test on a Windows device with the current Teams desktop client: turn on Windows Do not disturb, then send a chat, an incoming call and a meeting start, and record which Teams alerts are paused.
- Tell Windows desktop users, using the test results, that Windows can turn Do not disturb on automatically (for example when duplicating the display or using an app in full screen) and that the conditions are in Start > Settings > System > Notifications > Turn on do not disturb automatically.

### After rollout
- Track help desk tickets about missed Teams notifications and note how many trace back to Windows Do not disturb.
- Watch Message center and the Teams admin release notes for an admin setting or documentation of which notifications are paused.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams pauses notifications while Windows Do not disturb is on (admin switch)</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Teams admin center or Teams PowerShell setting for this behaviour (December 2026). Windows Do not disturb itself is set by each user in Windows Settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting or Teams PowerShell parameter for this behaviour at the time of writing (December 2026). The Teams notifications and feeds policy (`Set-CsTeamsNotificationAndFeedsPolicy`) lists parameters for suggested and trending feeds and none for Windows Do not disturb.

Windows Do not disturb is each user's own setting in Windows Settings > System > Notifications, where the user can also choose apps allowed to send notifications while it is on. Microsoft has not said whether adding Teams there lets Teams notifications through.

The Teams presence page says the client Do Not Disturb and Breakthrough features are always enabled for users in Teams and that a Teams admin can't currently customise these settings. That statement is about Teams presence, not the Windows setting.

## Open questions

- Are incoming calls, meeting start notifications and messages from priority contacts paused as well, or do they come through Windows Do not disturb? Watch the Teams support article on managing notifications.
- Is the behaviour on for every user on arrival, and will users or administrators get a setting to turn it off? Watch Message center and the Teams admin release notes.
- If a user adds Teams to the apps allowed during Windows Do not disturb, do Teams notifications show?
- Does turning on Windows Do not disturb change the user's Teams presence that colleagues see?

<!-- rationale
risk: Low. The change affects when Teams notifications appear on a user's own Windows desktop; the roadmap describes no new data access, sharing or automated action.
cost: Low. The feature is part of the Teams desktop client, which the Teams service description says every supported Teams plan can use; the cost the sources show is help desk time and a user note.
impact: Medium. Teams desktop users on Windows who turn on Do not disturb, or whose Windows turns it on automatically, will notice Teams alerts pausing; others see no difference.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action for the user other than pausing and resuming notifications. | Found: Searched: Honor Windows Do not disturb user disable administrator default actions; Teams Windows Do not disturb default override priority calls presence actions. Read roadmap, User presence in Teams and Manage notifications in Microsoft Teams; none states these are the feature's only actions. | Fix: Replace the Autonomy & actions bullet with 'No other action described: the roadmap says the feature pauses and resumes notifications.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / admin-path: Windows Settings > System > Notifications is where automatic Do not disturb conditions are configured. | Found: Select Start > Settings > System > Notifications. ... Expand Turn on do not disturb automatically and configure the conditions | Fix: Replace 'Windows Settings > System > Notifications' in the Change & support bullet with 'Start > Settings > System > Notifications > Turn on do not disturb automatically'. The printed route stops on the right page but omits the control. | Source: https://support.microsoft.com/windows/notifications-and-do-not-disturb-in-windows-feeca47f-0baf-5680-16f0-8801db1a8466
- [supported, minor] Risk assessment: Change & support / behaviour: Banner notifications are not displayed in Teams Do not disturb presence. | Found: If a user is in a Do not disturb state, they still receive chat messages, but banner notifications aren't displayed. ... If they do, messages from these people display banner notifications as normal for that user. | Fix: Replace 'banner notifications aren't displayed' with 'banner notifications are not displayed except for messages from people on the user's priority access list'. This qualifies the descriptive presence comparison without changing the feature's governance advice. | Source: https://learn.microsoft.com/microsoftteams/presence-admins
- [supported, minor] Risk assessment: Change & support / behaviour: Incoming calls go to voicemail in Teams Do not disturb presence. | Found: Users receive calls in all presence states except for Do not disturb, in which case incoming calls go to voicemail. ... Even if the user is in a Do not disturb state, the user still receives calls from these people. | Fix: Replace 'incoming calls go to voicemail' with 'incoming calls go to voicemail except for calls from people on the user's priority access list'. This qualifies the descriptive presence comparison without asserting how Windows Do not disturb treats calls. | Source: https://learn.microsoft.com/microsoftteams/presence-admins
- [supported, minor] Governance controls: Windows allowed apps / admin-path: Windows Settings > System > Notifications is where users choose apps allowed during Do not disturb. | Found: Select Start > Settings > System > Notifications. ... Under Apps, select which apps are allowed to send notifications while do not disturb is on by selecting the button Add apps. | Fix: Replace 'Windows Settings > System > Notifications' in the allowed-apps paragraph with 'Start > Settings > System > Notifications > Apps > Add apps'. The existing route reaches the correct page but stops before the documented control. | Source: https://support.microsoft.com/windows/notifications-and-do-not-disturb-in-windows-feeca47f-0baf-5680-16f0-8801db1a8466
- [contradicted, minor] Governance guidance; Governance controls table / consistency: The Windows Do not disturb controls that the governance checklist asks readers to check are represented in the controls table. | Found: Checklist: 'turn on Windows Do not disturb' and 'Start > Settings > System > Notifications > Turn on do not disturb automatically'. Table: 'Whether Teams pauses notifications while Windows Do not disturb is on (admin switch)'. | Fix: The checklist's Windows Do not disturb activation check and automatic-conditions check have no corresponding controls-table row; the existing row describes only an undocumented tenant switch.
-->
