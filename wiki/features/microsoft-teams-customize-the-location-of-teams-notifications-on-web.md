---
title: "Microsoft Teams on the web: users choose which screen corner shows notifications"
slug: "microsoft-teams-customize-the-location-of-teams-notifications-on-web"
roadmapId: 480720
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on the web lets each user place notification pop-ups in any of the four corners of the screen. It is a personal choice with no admin setting documented; no administrator action is needed beyond telling the helpdesk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "April CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Included with Teams: the Teams service description says all supported subscription plans are eligible for access to the Teams web client. Nothing licensing-specific to this option is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["teams","notifications","personal-settings","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 480720"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=480720"
    kind: "roadmap"
  - title: "Teams for Web - Overview and prerequisites"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-web"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsNotificationAndFeedsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsnotificationandfeedspolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-temporarily-pause-all-notifications","microsoft-teams-centralized-notification-settings-for-channels","microsoft-teams-honor-windows-do-not-disturb-setting"]
controls:
  - governs: "Tenant or policy setting for where Teams on the web shows notifications"
    scope: "tenant"
    ui: null
    api: null
    note: "Each user chooses the position, per the roadmap item. The notifications and feeds settings and policy cover suggested and trending feeds only."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-04-02T21:15:43"
changes:
  - date: "2026-12-12"
    note: "New briefing: a per-user option on Teams on the web to place notifications in any screen corner, with no admin control documented."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 37 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 37 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 34
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "5bd39a98f971684eb56f3372196f8491"
---

## What's changing

Teams on the web gets a setting that lets each user choose where Teams notifications appear on their screen. The roadmap item lists four positions: bottom right, top right, bottom left and top left, so that users can pick the place they find most convenient and least intrusive.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap presents it as a choice each user makes. Microsoft has not stated which of the four positions is the default, or where in Teams settings the option sits.

The roadmap record lists the item as **Rolling out**, with a target of April CY2025, in General Availability and Targeted Release, for the Web platform. The record was last modified on 2 April 2025. No Message Center post was supplied for this item.

## Why it matters

This is a comfort and accessibility option for individual users, not a governance change. The roadmap item describes a change to where notifications appear, not to what Teams sends, what notifications contain or who receives them, so it creates no new exposure for a tenant.

The practical effect is on support. If nobody acts, users of Teams on the web can move their notifications themselves; expect the occasional helpdesk call from someone who moved them by accident or cannot find them on a large or multi-monitor screen. A short note in user guidance covers it.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes a change to where a notification appears on the user's screen, not to its content or recipients.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change: the feature takes no action on the user's behalf.

**Change & support**
- Each user picks the position, and Microsoft Learn documents no tenant setting or policy for it at the time of writing (December 2026), so plan training materials and shared-machine guidance on each user making their own choice. Expect a small number of helpdesk questions about "missing" notifications that were moved to another corner.

## Cost and licensing

Teams on the web, where this option appears, is part of every supported Teams plan: the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says all supported subscription plans are eligible for access to the Teams web client. Microsoft publishes no separate licence, add-on or meter for this option. Expect indirect cost in the form of a line in user guidance and helpdesk awareness.

## Scope

- **Users:** people who use Teams on the web. The roadmap item lists Web as the only platform.
- **Browsers:** Teams for Web is supported on the latest three versions of Microsoft Edge, Chrome and Firefox, and the latest two versions of Safari, on desktop computers. It isn't supported on mobile browsers or in VDI environments ([Teams for Web overview](https://learn.microsoft.com/microsoftteams/teams-client-web)).
- **Related limit:** the same page lists simultaneous availability and notifications across multiple accounts and tenants as not available on Teams for Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release, per the record.
- **Roles:** the roadmap item describes the option as each user's own choice; Microsoft Learn documents no admin role or setting for it.

## Governance guidance

### Before rollout
- Add one line to Teams user guidance explaining that notification position on Teams on the web can be changed by each user.
- Brief the helpdesk that a user who reports missing Teams web notifications may have moved them to another corner.

### At rollout
- Confirm in a Targeted Release browser session where the option sits in Teams settings, and record the path in the helpdesk knowledge base.

### After rollout
- Watch Message center and the Teams for Web documentation for an admin setting or a documented default position.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or policy setting for where Teams on the web shows notifications</strong><br><small>Tenant</small><br><small class="controls__note">Each user chooses the position, per the roadmap item. The notifications and feeds settings and policy cover suggested and trending feeds only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for notification position at the time of writing (December 2026). The Teams admin center's **Notifications and feeds** section under Teams settings documents only whether suggested feeds can appear in a user's activity feed, and `Set-CsTeamsNotificationAndFeedsPolicy` sets suggested and trending feeds, not where notifications appear. The roadmap item describes the position as each user's choice.

## Open questions

- Which corner do Teams on the web notifications use before a user changes the setting? Watch the Teams for Web documentation.
- Where in Teams on the web settings is the option, and does it also apply to Teams installed as a progressive web app? Watch Microsoft Support articles on Teams notifications.
- Will Microsoft add a tenant or policy setting for notification position, for example in the notifications and feeds policy? Watch Message center and the Set-CsTeamsNotificationAndFeedsPolicy reference.
- Does the chosen position carry across browsers and devices for the same user, or is it stored per browser? Microsoft has not said.

<!-- rationale
risk: Low. The option only moves where a notification appears on the user's own screen; it reads no new data and changes no sharing or security boundary.
cost: None. It is an option inside the Teams web client, which the Teams service description says every supported Teams subscription plan can access; no separate licence or meter is published for it.
impact: Low. Only Teams on the web users who choose to move their notifications notice a difference; the roadmap item lists only the web platform.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on the user's behalf. | Found: Searched: Teams web notification screen position data access permissions actions. Read the roadmap, Teams for Web and Manage notifications in Microsoft Teams; none states that the feature takes no action on the user's behalf. | Fix: Replace the bullet with 'The roadmap describes a choice of notification position.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: second paragraph; Open questions: second bullet / absence: Microsoft has not explicitly identified where the position option sits in Teams on the web settings. | Found: Searched: "Teams" "notification" "position". Read Teams for Web and Manage notifications in Microsoft Teams. The latter gives Settings > Notifications and activity > Display > Position on the screen in its Windows tab, without an explicit statement that this route applies to the web. | Fix: Replace the settings-location statement with 'Microsoft Support documents Settings > Notifications and activity > Display > Position on the screen in its Windows instructions, but does not explicitly identify that route for Teams on the web.' Cite https://support.microsoft.com/en-us/office/manage-notifications-in-microsoft-teams-1cc31834-5fe5-412b-8edb-43fecc78413d and retain the web-specific confirmation question.
- [unsupported, minor] rationale: risk / behaviour: The notification-position option reads no new data. | Found: Searched: Teams web notification screen position data access permissions actions. Read the roadmap, Teams for Web, Teams service description and Manage notifications in Microsoft Teams; none states the option's data-access behaviour. | Fix: Remove 'it reads no new data and changes no sharing or security boundary' from the rationale. Use 'Low. The roadmap describes a choice of where a notification appears on the user's screen.'
-->
