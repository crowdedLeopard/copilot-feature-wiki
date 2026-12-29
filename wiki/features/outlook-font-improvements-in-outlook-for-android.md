---
title: "Outlook for Android: font colour, highlight colour and recently used fonts when composing email"
slug: "outlook-font-improvements-in-outlook-for-android"
roadmapId: 558936
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let Outlook for Android users colour and highlight text and pick from recently used fonts while writing email. No admin setting is documented and no action is needed beyond telling the service desk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Outlook for iOS and Android FAQ says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with some plans limited to devices with screens of 10.1\" or less. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","mobile","android","ios"]
sources:
  - title: "Microsoft 365 Roadmap item 558936"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558936"
    kind: "roadmap"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether users can apply font colour, highlight colour and the recently used fonts list in Outlook for Android"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin switch is documented at the time of writing (December 2026). The Default Font app configuration setting sets only the default font name and size."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-03-19T23:30:43"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned font colour, highlight colour and recently used fonts in Outlook for Android compose, with no documented admin control."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 32 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 31
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "a55cb46850e568d10467f579e632bc15"
---

## What's changing

Microsoft plans to add three text formatting options to the email compose window in Outlook for Android: changing the font colour, adding a highlight colour to text, and a list of recently used fonts at the top of the font list.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap item presents the options as something users can choose while composing; it says nothing about an admin switch, and the [Outlook for iOS and Android app configuration settings](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune) document no key for font colour, highlight colour or recently used fonts at the time of writing (December 2026).

The roadmap item is **In development**, with a General Availability target of **May CY2026** for the Worldwide (Standard Multi-Tenant) cloud. That target month has passed and the status has not moved. The [Release notes for Outlook mobile](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile), up to the December 04, 2026 build, do not list the change. The record's title names Outlook for Android, while its platform list gives both Android and iOS.

## Why it matters

For a service owner this is a user-facing convenience, not a governance change. It brings Outlook for Android's compose formatting closer to the desktop clients, which tends to reduce "how do I make this red?" questions rather than create new ones. Nothing about data, identity or spend moves.

If nobody acts, users who update the app will be able to use the options when the build that carries them arrives; nothing documented lets an administrator hold them back. Organisations with house rules on email styling should note that Microsoft documents a default font setting for the app but nothing that restricts colour or highlight.

## Risk assessment

**Data exposure**
- No change: the roadmap describes formatting of text the user is already writing.

**Security & identity**
- No change: the item mentions no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the options act only when a user applies them in a draft.

**Change & support**
- Users on different builds will see different toolbars for a while. The Outlook mobile release notes say Microsoft often rolls out features over a period of time, and the app is updated through the app stores, so the service desk should expect the options to appear unevenly.
- Organisations that enforce a house font through the Default Font app configuration setting keep that control; the setting's page describes no key for colour or highlight, so coloured and highlighted text cannot be governed the same way at the time of writing (December 2026).

## Cost and licensing

- **Licence:** the [Outlook for iOS and Android FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5, or the Government or Education versions). Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only users may use the app on devices with integrated screens of 10.1" diagonally or less. The new options are part of the app's compose window.
- **Meter:** none is documented for this feature at the time of writing (December 2026); the FAQ publishes no licence or charge for individual compose features.
- **Indirect cost:** a short service desk note and an update to any mobile email how-to guidance.

## Scope

- **Users:** people who compose email in Outlook for Android. The record's platform list also includes iOS, although its title names only Android.
- **Licences:** as for the app itself (see Cost and licensing).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, target May CY2026, status In development.
- **Rollout:** through Outlook app updates; the Outlook mobile release notes say updates are available weekly and features may roll out over a period of time.
- **Admin roles:** none are named, because Microsoft documents no setting for this feature.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for Android is planned to gain font colour, highlight colour and a recently used fonts list in the compose window.
- Note in any internal email style guidance whether coloured or highlighted text is acceptable, since Microsoft documents no setting to restrict it.

### At rollout
- Watch the Release notes for Outlook mobile for the build that lists the change, because the May CY2026 target has passed with the item still In development.
- Check the change on a test device with the current Outlook for Android build before updating user guidance.

### After rollout
- Update mobile email how-to guidance to show where the new colour, highlight and recent font options sit in the compose toolbar.
- Check whether the item also reaches Outlook for iOS, as the record's platform list suggests, and extend the guidance if it does.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can apply font colour, highlight colour and the recently used fonts list in Outlook for Android</strong><br><small>Tenant</small><br><small class="controls__note">No admin switch is documented at the time of writing (December 2026). The Default Font app configuration setting sets only the default font name and size.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting, app configuration key or PowerShell parameter that turns these options on or off at the time of writing (December 2026).

The nearest existing control is the **Default Font** setting in the [Outlook for iOS and Android app configuration settings](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune), set with the keys com.microsoft.outlook.Settings.defaultFontName and com.microsoft.outlook.Settings.defaultFontSize, which the page lists for both managed devices and managed apps. It sets the default font and size for the reading pane and for composing, and the page says users can still change the font from the default while composing. It sets defaults only and describes nothing about font colour, highlight colour or the recently used fonts list.

## Open questions

- When will the change reach Outlook for Android, now that the May CY2026 target has passed with the roadmap item still In development? Watch the roadmap item and the Release notes for Outlook mobile.
- Is Outlook for iOS in scope, as the record's platform list suggests, or only Outlook for Android, as its title says?
- Will a font set through the Default Font app configuration keys appear in, or be pinned to, the recently used fonts list?
- Will Microsoft add an app configuration key that restricts font colour or highlight colour for organisations with email styling rules?

<!-- rationale
risk: Low. The roadmap describes text formatting choices in the compose window only; nothing in it changes what data the app reaches, whose identity it uses or how mail is shared.
cost: Low. The options come inside Outlook for iOS and Android, which Microsoft ties to existing Microsoft 365 or Office 365 subscriptions; no separate licence or meter is published, so the cost is a note to the service desk.
impact: Medium. People who write email in Outlook for Android (and iOS, which the record also lists) will see new formatting options; administrators see nothing to configure.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: first paragraph / behaviour: Recently used fonts will be at the top of the font list. | Found: Searched: Outlook Android "font color" "highlight" "recently used"; "Outlook" "recently used fonts" "top". Read the roadmap and searched the fetched Outlook mobile release notes and app configuration reference; no passage specifies a position at the top. | Fix: Replace 'a list of recently used fonts at the top of the font list' with 'easy access to recently used fonts in the font list'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: desktop-client comparison / behaviour: Desktop Outlook supports font and colour formatting. | Found: Click Font next to each section to choose your preferred font style, size, and color. | Fix: Cite https://learn.microsoft.com/answers/a/12225630 for the desktop-formatting comparison, or remove the sentence beginning 'It brings Outlook for Android's compose formatting closer to the desktop clients'. | Source: https://learn.microsoft.com/answers/a/12225630
-->
