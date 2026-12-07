---
title: "Outlook mobile: send availability returns on iOS and Android, with keyboard and VoiceOver access on iOS"
slug: "outlook-send-availability-in-outlook-mobile-apps"
roadmapId: 570665
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft is bringing send availability back to Outlook for iOS and Android, and making more of it reachable by keyboard and VoiceOver on iOS. No admin setting is documented; brief the service desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Outlook for iOS and Android. Commercial use needs a plan that includes the Office desktop apps; E1, F1, A1, Business Basic and Exchange Online-only users may use the app on devices with integrated screens 10.1\" or less. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","mobile","ios","android","accessibility"]
sources:
  - title: "Outlook: Send availability in Outlook mobile apps"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570665"
    kind: "roadmap"
  - title: "Release notes for Outlook Mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Securing Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android"
    kind: "learn"
videos: []
related: ["outlook-share-availability","outlook-duplicate-events-in-outlook-mobile-apps"]
controls:
  - governs: "Whether send availability is offered to users in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, Intune app configuration key or Exchange Online PowerShell parameter for this option at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-19T23:15:15"
changes:
  - date: "2026-12-07"
    note: "New briefing: send availability returning to Outlook for iOS and Android, with licensing from the app's Exchange Online FAQ and no documented admin setting."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 39
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "dfbaedfdd766e9e7e83e0f89b78393e6"
---

## What's changing

Microsoft is bringing send availability back to Outlook for iOS and Outlook for Android. The roadmap item also says iOS users will be able to reach more of the feature with a keyboard and with VoiceOver, Apple's screen reader.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say what the feature places in a message or where it sits in the apps. Microsoft's Outlook mobile release notes show that it existed before: in September 2024 they record Send Availability as one of the calendar actions in the Android compose toolbar, grouped under a single **Calendar** action alongside Convert to Meeting. The roadmap's word "back" indicates it was later removed; when and why is not stated.

The roadmap item is **Rolling out**, released as General Availability, with a target of October CY2026, for Worldwide (Standard Multi-Tenant) on iOS and Android. The Outlook mobile release notes for the builds from October to 4 December 2026 do not mention send availability, so the build that restores it is not yet published.

## Why it matters

For most tenants this is a support and communication item rather than a governance one. Users who scheduled meetings from their phone before will see the option come back, and some will ask the service desk whether it is new or why it disappeared. The accessibility change matters more to some people: staff who use VoiceOver or a keyboard on an iPhone or iPad may be able to use a scheduling feature that was partly out of their reach.

Microsoft has not stated whether the option appears for every user as the apps update or reaches them gradually, and documents no admin setting that turns it on or off. Since Microsoft documents no setting to hold it back, prepare the service desk before users meet it, and check on a test device what it puts into a message before telling staff how to use it with external recipients.

## Risk assessment

**Data exposure**
- The roadmap does not describe what send availability places in an email. If it includes times taken from the sender's calendar, those times go to whoever receives the message, external recipients included. Confirm on a test device what is inserted before advising staff who email customers.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or connection.

**Autonomy & actions**
- No change described: the roadmap names no action the feature takes without a user.

**Change & support**
- An option users had in the past reappears, and the September 2024 release notes show its place in the Android toolbar has moved before. Expect questions about where it is and why it returned.
- VoiceOver and keyboard users on iOS gain access to more of the feature. Tell the people who support staff with accessibility needs, so they can show them.

## Cost and licensing

**Licence.** Send availability is part of Outlook for iOS and Android. Microsoft's FAQ for the app in Exchange Online says commercial users need a Microsoft 365 or Office 365 subscription that includes the Office desktop applications: Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the matching Government or Education plans. Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online licence without Office, may use the app on devices with integrated screens 10.1" diagonally or less ([Outlook for iOS and Android in Exchange Online: FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq)).

**Meter.** The roadmap item names none.

**Indirect costs.** Service desk time for questions about the returning option, and a short note to users who rely on VoiceOver or a keyboard on iOS.

**Not yet published.** A licence statement specific to this feature.

## Scope

- **Users:** people who use Outlook for iOS or Outlook for Android with a work account, licensed as described under Cost and licensing.
- **Platforms:** iOS and Android, as the roadmap record lists them. The keyboard and VoiceOver improvements are described for iOS only.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud listed on the roadmap item. The record does not list GCC, GCC High or DoD; Microsoft has not said whether or when it reaches them.
- **Roles:** Microsoft documents no admin role or setting for this feature.
- **Rollout:** through Outlook mobile app updates; the roadmap status is Rolling out, with an October CY2026 target.

## Governance guidance

### Before rollout
- Tell the service desk that send availability is returning to Outlook for iOS and Android, so calls about a reappearing scheduling option are expected.
- Test the option on an iOS and an Android device with a work account and record what it inserts into a message, including any calendar times or links.
- Brief staff who support colleagues using VoiceOver or a keyboard on iPhone and iPad that more of the feature is meant to be reachable that way.

### At rollout
- Watch the Outlook mobile release notes for the build that restores send availability on each platform, and note which app versions carry it.
- Update internal how-to guidance on scheduling meetings from a phone once the option's position in the app is confirmed.

### After rollout
- Collect feedback from VoiceOver and keyboard users on iOS and raise gaps with Microsoft support.
- Check the Outlook settings in Intune app configuration policies, and Message center, for any admin setting Microsoft adds for send availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether send availability is offered to users in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, Intune app configuration key or Exchange Online PowerShell parameter for this option at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin switch for send availability at the time of writing (December 2026). The Outlook configuration settings that Intune app configuration policies offer for Outlook for iOS and Android cover settings such as Focused Inbox, Save Contacts, Sync Calendars, Suggested Replies and Text Predictions, and none for send availability. The nearest Exchange Online control, `Set-CASMailbox -OutlookMobileEnabled $false`, removes a user's mailbox access with Outlook for iOS and Android as a whole, not this one option ([Securing Outlook for iOS and Android in Exchange Online](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android)).

## Open questions

- Does send availability appear for every user as the apps update, or is it released gradually? Watch the Outlook mobile release notes and Message center.
- What exactly does the option put into a message, and does it include anything beyond the sender's own free times? Watch for a support article.
- Which iOS and Android builds restore it, given the release notes up to 4 December 2026 do not list it?
- Will Microsoft add an app configuration key or Exchange setting to turn the option off?
- Will it reach GCC, GCC High or DoD tenants, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap describes restoring a scheduling feature the mobile apps had before, with better keyboard and VoiceOver access on iOS; it names no new data source, licence or meter.
cost: Low. The feature is part of Outlook for iOS and Android, which Microsoft licenses through the Microsoft 365 and Office 365 plans it lists; the only cost the sources show is service desk and communication time.
impact: Low. Mobile users who schedule meetings by email will notice the option return, and iPhone and iPad users of VoiceOver or a keyboard gain access to more of it.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing: third paragraph / availability: The build that restores send availability has not yet been published. | Found: Searched: "send availability" "Outlook" "2026"; Outlook mobile "send availability" default rollout license GCC. Read roadmap and October-December release notes. The notes do not identify a restoring build, but do not say no restoring build has shipped. | Fix: Replace 'so the build that restores it is not yet published' with 'so these notes do not identify which build restores it'. Absence from the notes does not establish that the build is unpublished.
- [unsupported, major] Scope: Rollout / behaviour: This restoration is delivered through Outlook mobile app updates. | Found: Searched: Outlook mobile "send availability" default rollout license GCC; "send availability" "Outlook" "2026". Read roadmap and release notes. General weekly app updates are documented, but no source identifies app updates as the delivery mechanism for this restoration. | Fix: Remove 'through Outlook mobile app updates;' from the Rollout bullet, leaving 'The roadmap status is Rolling out, with an October CY2026 target.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / behaviour: VoiceOver is Apple's screen reader. | Found: VoiceOver is the primary screen reader used on iOS and macOS. | Fix: Add https://learn.microsoft.com/dotnet/maui/fundamentals/accessibility?view=net-maui-10.0#enabling-screen-readers to sources for the screen-reader description. | Source: https://learn.microsoft.com/dotnet/maui/fundamentals/accessibility?view=net-maui-10.0#enabling-screen-readers
-->
