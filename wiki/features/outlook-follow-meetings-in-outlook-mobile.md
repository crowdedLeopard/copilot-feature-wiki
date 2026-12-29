---
title: "Outlook mobile: Follow as a meeting response for invitees who cannot attend"
slug: "outlook-follow-meetings-in-outlook-mobile"
roadmapId: 557347
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android adds Follow as a response to meeting invitations, for invitees who cannot attend but want to stay informed. No admin setting is documented; organisers and the service desk need to know what a Follow response means."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Outlook for iOS and Android. The Exchange Online FAQ says commercial use requires a Microsoft 365 or Office 365 subscription that includes the Office desktop apps, with E1, F1, A1, Business Basic and Exchange Online-only users limited to screens of 10.1 inches or less. Nothing specific to Follow is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","mobile","ios","android"]
sources:
  - title: "Outlook: Follow meetings in Outlook mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557347"
    kind: "roadmap"
  - title: "Release notes for Outlook Mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile#august-07,-2026"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Set-MailboxCalendarConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "responseStatus resource type"
    url: "https://learn.microsoft.com/graph/api/resources/responsestatus?view=graph-rest-1.0"
    kind: "learn"
  - title: "Follow a meeting in Outlook"
    url: "https://support.microsoft.com/en-us/outlook/calendar/follow-a-meeting-in-outlook"
    kind: "docs"
videos: []
related: ["outlook-keep-invitations-after-responding-in-outlook-mobile","outlook-duplicate-events-in-outlook-mobile-apps","outlook-book-a-workspace-when-creating-an-event"]
controls:
  - governs: "Whether users can choose Follow as a meeting response in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no admin setting, app configuration key or cmdlet parameter for the Follow response at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-29"
roadmapModified: "2026-09-30T23:31:03"
changes:
  - date: "2026-12-07"
    note: "New briefing: Follow meeting response in Outlook for iOS and Android, launched; no admin setting documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected What's changing: Microsoft Learn's Outlook mobile release notes list Follow for iOS in build 5.2630.0 (7 August 2026); cited the release notes."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 34 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-29"
    note: "Corrected organiser tracking, recording prompt and recap access from Microsoft's Follow support page (Tentative on classic, Mac and mobile clients; Teams recording prompt; recap access); noted the page lists only new Outlook and Outlook on the web."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-29"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 37
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f6dc4bdedcc98324e59342521470c691"
---

## What's changing

Outlook for iOS and Android gains a new meeting response, **Follow**, for invitees who cannot attend. The roadmap item states that an invitee who is unable to attend can select Follow as their response to stay informed of the meeting, and that following a meeting reminds the organiser to record it and to alert the follower to any follow-up items.

Microsoft Learn's Outlook mobile release notes list Follow for iOS in build 5.2630.0 on 7 August 2026; the reminder behaviour described here comes from the roadmap. Microsoft's [Follow support page](https://support.microsoft.com/en-us/outlook/calendar/follow-a-meeting-in-outlook) still says responses are available only in new Outlook for Windows and Outlook on the web, whereas this roadmap item lists Android and iOS and the mobile release notes document iOS. Microsoft's Follow support page says organisers using new Outlook or Outlook on the web see Follow responses, while classic Outlook, Outlook for Mac and Outlook Mobile show tentative acceptance; it does not separately describe responses originating from mobile. Microsoft's Follow support page documents access to available recordings and transcripts through Meeting recap in new Outlook, Outlook on the web and Teams; mobile-specific delivery behaviour is not separately stated. Each invitee chooses whether to use it when responding to an invitation.

The roadmap item lists the feature as Launched, in General Availability, with a target of June CY2026, for Android and iOS in the Worldwide (Standard Multi-Tenant) cloud. No Message center post was supplied for this item.

## Why it matters

This is a calendar etiquette change more than a governance one, but it lands on organisers who did not ask for it. The roadmap says a Follow response reminds the organiser to record the meeting, so expect organisers to be asked to record meetings they would not otherwise have recorded, and expect questions about whether followers are owed the recording or notes.

If nobody acts, the option is there for each user to choose when responding in Outlook mobile, and Microsoft documents no admin setting to hide it at the time of writing (December 2026). Organisations with rules about which meetings may be recorded should tell organisers that a Follow response is a request, not an obligation.

## Risk assessment

**Data exposure**
- The roadmap item says following prompts the organiser to record the meeting and alert the follower to follow-up items; it does not say the follower is given the recording, transcript or recap. Microsoft's [Follow support page](https://support.microsoft.com/en-us/outlook/calendar/follow-a-meeting-in-outlook) documents access to available recordings and transcripts through Meeting recap in new Outlook, Outlook on the web and Teams; mobile-specific delivery behaviour is not separately stated.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- The roadmap describes a reminder to the organiser, not an automatic recording. Microsoft's Follow support page documents a prompt to record in Teams at the beginning of the meeting, provided the admin has set the recording policy in Teams; it does not separately describe the reminder for responses originating from mobile.

**Change & support**
- Microsoft Graph's responseStatus reference lists the possible response values as none, organizer, tentativelyAccepted, accepted, declined and notResponded, with no Follow value at the time of writing (December 2026). Scripts, room systems or reports that read attendee responses may show a Follow response as one of those values or not at all; test before relying on them.
- Microsoft's Follow support page says organisers using new Outlook or Outlook on the web see Follow responses, while classic Outlook, Outlook for Mac and Outlook Mobile show tentative acceptance; it does not separately describe responses originating from mobile.

## Cost and licensing

**Licence.** Follow is part of Outlook for iOS and Android. The [Outlook for iOS and Android in Exchange Online: FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the Government or Education versions). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or only an Exchange Online licence may use the app on devices with integrated screens of 10.1 inches diagonally or less.

**Meter.** Microsoft publishes no separate meter or price for Follow.

**Indirect costs.** Communication to organisers and the service desk.

**Not yet published.** Any licensing statement specific to the Follow response.

## Scope

- **Users:** anyone responding to a meeting invitation in Outlook for iOS or Android, licensed for the app as set out under Cost and licensing.
- **Organisers:** receive Follow responses and, per the roadmap, a reminder to record the meeting. Microsoft's Follow support page documents a prompt to record in Teams at the beginning of the meeting, provided the admin has set the recording policy in Teams; it does not separately describe the reminder for responses originating from mobile.
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release:** Launched, General Availability, target June CY2026.
- **Admin roles:** none documented, as Microsoft documents no admin setting for the option.

## Governance guidance

### Before rollout
- Tell meeting organisers that a Follow response comes from an invitee who will not attend but wants to be kept informed, and that the roadmap says it prompts them to record the meeting.
- Restate, in the same message, the organisation's rules on which meetings may be recorded, so a Follow response is not taken as permission to record.

### At rollout
- Send a test Follow response from Outlook for iOS and from Outlook for Android to organisers on each Outlook client your organisation uses, and record how it appears in the organiser's tracking.
- Test any script, room display or report that reads attendee responses through Microsoft Graph against a Follow response, as the responseStatus reference lists no Follow value at the time of writing.

### After rollout
- Give the service desk a short answer for organisers who receive a Follow response they do not recognise.
- Watch Message center and the Outlook for iOS and Android app configuration page for a setting or app configuration key that governs Follow.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can choose Follow as a meeting response in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no admin setting, app configuration key or cmdlet parameter for the Follow response at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no tenant, policy or app configuration setting for the Follow response at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference lists calendar keys for native calendar sync and calendar notification content, and none for meeting responses. Set-MailboxCalendarConfiguration, which modifies mailbox calendar settings for Outlook on the web, has no parameter for Follow.

## Open questions

- How does a Follow response sent from Outlook for iOS or Android appear in the organiser's tracking, and how does Teams track it? Watch the Follow support page and the Outlook for iOS and Android documentation.
- How are recordings and transcripts surfaced to users following from Outlook mobile? Watch Message center and the Follow support page.
- How will Microsoft Graph and Exchange report a Follow response, given that responseStatus lists no Follow value? Watch the Graph responseStatus reference.
- Will Microsoft add an app configuration key or mailbox setting to hide the Follow option in Outlook mobile? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. Follow is a meeting response each invitee chooses; the roadmap item describes no new data access, only a reminder to the organiser to record and share follow-up items.
cost: Low. No separate licence or charge is published for Follow; it sits inside Outlook for iOS and Android, which needs a qualifying Microsoft 365 or Office 365 subscription for commercial use. The only other cost is user communication.
impact: Medium. Outlook mobile users see a new response option, and meeting organisers start receiving Follow responses and the prompt to record.
-->
