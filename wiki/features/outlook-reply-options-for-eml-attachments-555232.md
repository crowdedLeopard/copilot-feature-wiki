---
title: "Outlook for Android: reply, reply all and forward from an opened .eml attachment"
slug: "outlook-reply-options-for-eml-attachments-555232"
roadmapId: 555232
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android users who open an email attached as a .eml file see reply, reply all and forward options. The item is Launched; Microsoft Learn documents no admin setting for it, so the only work is telling users and the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Outlook for iOS and Android FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop apps, or one of several other plans on devices with screens of 10.1 inches or less. Microsoft has not published licensing specific to this feature."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","mobile","android","email-attachments"]
sources:
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Securing Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 555232"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555232"
    kind: "roadmap"
videos: []
related: ["outlook-improved-sharepoint-file-experience-in-file-picker-in-outlook-mobile-apps","outlook-purview-label-inheritance-from-email-attachment-for-ios-and-android"]
controls:
  - governs: "Admin setting to hide reply, reply all and forward on opened .eml attachments"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026), in app configuration or in Exchange mobile device mailbox policies."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-10"
    note: "New briefing for the Android roadmap item: reply, reply all and forward on opened .eml attachments in Outlook for Android."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 34 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 29 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 33 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 33
  confirmed: 30
  unconfirmed: 3
  contradicted: 0
  attempts: 0
  hash: "1407aaa7b6c0abcfa18cff9fa6e9602b"
---

## What's changing

In Outlook for Android, when a user opens an email that arrived as a .eml attachment (an email message saved as a file and attached to another email), Outlook shows reply, reply all and forward options for that attached message. That is the whole of the roadmap description: "Now, when opening a .eml attachment, users will see reply, reply all and forward options."

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap item does not say who a reply is addressed to, which account sends it, or how the original attached message is quoted in the reply.

The roadmap item is **Launched**, with a target of February CY2026, for General Availability in Worldwide (Standard Multi-Tenant) on Android. Microsoft lists the same feature for iOS under a separate roadmap item, 555233, which is also Launched, with a target of March CY2026. This page covers the Android item only.

## Why it matters

Users who receive a message attached to another message, for example a complaint or phishing report forwarded as an attachment, can act on it directly from their phone instead of copying addresses by hand or waiting until they are at a desktop. The roadmap wording ("users will see") describes options that appear for Android users without an administrator doing anything, and Microsoft Learn documents no admin setting that hides them.

For most tenants this is a change to tell the helpdesk about, not one to configure. The one group worth a word is anyone who handles reported messages on a phone: replying to an attached message makes it easier to answer the original sender, which may not be what a security or complaints process intends.

## Risk assessment

**Data exposure**
- The options act on a message the user has already received and opened. The roadmap item describes no new data the app reads or stores.
- Forward makes it quicker to send the attached message's content on to others. Microsoft Learn documents no control specific to this feature at the time of writing; confirm in testing that your existing mail-flow and data loss prevention checks see these forwards as they see other mail from Outlook for Android.

**Security & identity**
- A user who opens a reported phishing message sent as a .eml attachment now has a reply option to that message's sender. Confirm in testing who a reply is addressed to before telling security staff to triage reported mail on Android.

**Autonomy & actions**
- No change: every reply or forward is started by the user.

**Change & support**
- Expect occasional helpdesk questions from Android users who see options they did not have before, and from iOS users if their rollout under item 555233 has not reached them.

## Cost and licensing

**Licence.** The Outlook for iOS and Android FAQ on Microsoft Learn says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the Government or Education versions of those plans). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens of 10.1 inches diagonally or less. This feature is part of that app.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Time to brief the helpdesk and, where relevant, staff who handle reported messages.

**Not yet published.** Microsoft has not published licensing specific to this feature.

## Scope

- **Users:** Outlook for Android users who open a .eml attachment, under the licences listed in Cost and licensing.
- **Platform:** Android. iOS is covered by roadmap item 555233.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability; status Launched; target February CY2026.
- **Prerequisites and rollout mechanics:** Not yet published.

## Governance guidance

### Before rollout
- Tell the helpdesk that Outlook for Android shows reply, reply all and forward on opened .eml attachments, and that iOS has its own roadmap item (555233).
- Test on an Android device: open a message attached as a .eml file, reply to it, and check who the reply is addressed to and how the attached message appears in the reply.

### At rollout
- Brief staff who triage reported or forwarded messages on phones on what the reply option does, using the result of your test.

### After rollout
- Watch Message center and the Outlook for iOS and Android documentation for an admin setting or further detail on this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting to hide reply, reply all and forward on opened .eml attachments</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026), in app configuration or in Exchange mobile device mailbox policies.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026). The general settings that administrators can push to Outlook for iOS and Android through app configuration policies, and the Exchange Online mobile device mailbox policy settings that Outlook for iOS and Android supports, include nothing about .eml attachments or reply and forward options.

## Open questions

- When a user replies to an opened .eml attachment in Outlook for Android, who is the reply addressed to, and which account sends it? Watch the Outlook for iOS and Android documentation on Microsoft Learn.
- Will Microsoft add an app configuration key to hide these options for users who handle reported phishing on phones? Watch Message center.
- Does the attached message appear in full in a forward, and are any of its own attachments included? Watch the Learn page for Outlook for iOS and Android.

<!-- rationale
risk: Low. The change adds reply, reply all and forward options to an attached message the user can already open; the roadmap item describes no new data access.
cost: Low. Outlook for Android comes with the Microsoft 365 or Office 365 subscriptions the app already needs; the only known cost is the time to brief users and the helpdesk.
impact: Low. Only Outlook for Android users who open a .eml attachment see the new options, and nothing is taken away.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: original sender; Risk assessment: Security & identity / behaviour: Replying to the attached message addresses its original sender, including when it is a reported phishing message. | Found: Searched: Outlook Android EML attachment reply original sender user initiated automatic removed. Opened Outlook mobile FAQ, security documentation and mobile release notes; no passage specifies reply recipients for this Android attachment workflow. | Fix: Replace the final sentence of Why it matters with 'Staff who triage reported messages should test the new reply option before using it in their process.' Replace the Security & identity bullet with 'Confirm in testing who a reply is addressed to before telling security staff to triage reported mail on Android.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no autonomy change and every reply or forward is started by the user. | Found: Searched: Outlook Android EML attachment reply original sender user initiated automatic removed. Opened FAQ, app configuration and mobile release notes; no passage establishes how sending is initiated for this workflow. | Fix: Replace 'No change: every reply or forward is started by the user.' with 'The roadmap describes reply, reply all and forward options shown when a user opens a .eml attachment; it does not describe autonomous sending.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: definition of .eml / behaviour: A .eml attachment is an email message saved as a file and attached to another email. | Found: Many email applications create messages in MIME format and save them in files with the .EML extension. | Fix: Add https://learn.microsoft.com/graph/outlook-get-mime-message to sources; its example also shows an email containing a file named 'Attachment email.eml'. | Source: https://learn.microsoft.com/graph/outlook-get-mime-message
- [supported, minor] What's changing: separate iOS item; Scope; Governance guidance / record: Roadmap item 555233 describes the same attachment-reply options for iOS. | Found: "id": 555233; "platforms": ["iOS"]; "description": "Now, when opening a .eml attachment, users will see reply, reply all and forward options." | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=555233 to sources for the iOS feature, status and target-date statements.
- [unsupported, minor] rationale: impact / behaviour: Nothing is taken away by this change. | Found: Searched: Outlook Android EML attachment reply original sender user initiated automatic removed. Opened Outlook mobile FAQ and release notes; neither they nor the roadmap guarantee preservation of all existing functionality. | Fix: Remove ', and nothing is taken away' from the impact rationale.
-->
