---
title: "Outlook for iOS: reply, reply all and forward when opening a .eml attachment"
slug: "outlook-reply-options-for-eml-attachments"
roadmapId: 555233
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS users who open a .eml attachment (an email attached as a file) now see reply, reply all and forward options. The item is Launched, and Microsoft documents no admin setting for the options, so this is awareness only."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Included in the licence for Outlook for iOS: per Microsoft's FAQ, commercial users need a Microsoft 365 or Office 365 plan with the Office desktop apps, or a listed plan such as Business Basic for devices with screens of 10.1 inches or less."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","ios","mobile"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Reply Options for EML Attachments (iOS)"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555233"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap: Outlook: Reply Options for EML Attachments (Android)"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555232"
    kind: "roadmap"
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
related: ["outlook-purview-label-inheritance-from-email-attachment-for-ios-and-android","outlook-improved-sharepoint-file-experience-in-file-picker-in-outlook-mobile-apps"]
controls:
  - governs: "Whether Outlook for iOS shows reply, reply all and forward on an opened .eml attachment"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting, app configuration key or API for these options at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-10"
    note: "New briefing for reply, reply all and forward options on opened .eml attachments in Outlook for iOS."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 37 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 35
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "187086fbdf1225da859035bc712d3c5c"
---

## What's changing

Outlook for iOS now shows **reply**, **reply all** and **forward** options when a user opens a .eml attachment, that is, an email message attached to another email as a file. The roadmap item states: "Now, when opening a .eml attachment, users will see reply, reply all and forward options."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The wording ("users will see") describes the options appearing for users without an administrator enabling them. The roadmap does not say whom a reply to an attached message is addressed to, or whether a forward sends the attached message inline or as an attachment.

The roadmap item lists the change as Launched, in General Availability, with a target of March CY2026, for iOS in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for Android under a separate roadmap item, 555232 (Launched, target February CY2026, Worldwide).

## Why it matters

This is a small change to how Outlook for iOS handles an attached message, and it needs no configuration. Messages arrive as .eml attachments when someone forwards an email as an attachment, which is common when users pass a suspicious message to a colleague or a security mailbox. Users on iOS can now act on such a message directly from the app. On the roadmap's description, the options are there for iOS users without anyone switching them on.

The one thing worth a moment's thought is the attached suspicious message: a reply option on it is a new route to answering a phishing email from a phone. Confirm on a test device whom the reply addresses before giving advice to people who review reported messages on iPhone or iPad.

## Risk assessment

**Data exposure**
- Forward lets a user send an attached message on to new recipients from the phone. Microsoft has not described how the forwarded content is packaged, so confirm it on a test device if mail flow rules or data loss prevention policies in your tenant inspect attachments differently from message bodies. No control specific to this feature is documented (see the controls table).

**Security & identity**
- Reply and reply all on an attached message give iOS users a direct way to answer a message forwarded to them as evidence, such as a suspected phishing email. Microsoft has not said whom the reply is addressed to; confirm before advising security reviewers.

**Autonomy & actions**
- No change: the roadmap describes options the user chooses to tap, not anything sent automatically.

**Change & support**
- Users who open .eml attachments on iOS see three new options. Expect occasional questions, including why other Outlook clients behave differently: these roadmap items cover iOS (555233) and Android (555232) only.

## Cost and licensing

The options are part of Outlook for iOS, and the licence is the app's own. Microsoft's Outlook for iOS and Android FAQ says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online licence without Office may use the app on devices with integrated screens 10.1 inches diagonally or less. An Exchange Server licence alone does not license the app.

No licence, price or meter specific to this feature is published at the time of writing (December 2026). The indirect cost is a short note to the service desk.

## Scope

- **Users:** people using Outlook for iOS who open a .eml attachment, licensed for the app as set out in Cost and licensing.
- **Platforms:** iOS, as the roadmap record lists. Android is covered by roadmap item 555232.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Release:** General Availability; status Launched; target March CY2026.
- **Roles and prerequisites:** none are described for this feature, and Microsoft documents no admin setting for it at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Note that the roadmap item already lists this change as Launched, so it is likely in your users' Outlook for iOS app now.
- Tell the service desk that opening a .eml attachment in Outlook for iOS shows reply, reply all and forward options.

### At rollout
- Open a .eml attachment in Outlook for iOS on a test iPhone or iPad and record whom reply and reply all address and how forward includes the attached message.
- Brief anyone who reviews reported suspicious messages on iOS with what that test shows about replying to an attached message.

### After rollout
- Watch service desk tickets about .eml attachments on iOS, and compare with Android, which roadmap item 555232 covers.
- Check the Outlook for iOS and Android app configuration keys page and Message center for a key that governs these options.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for iOS shows reply, reply all and forward on an opened .eml attachment</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting, app configuration key or API for these options at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting, app configuration key or Intune policy for these options at the time of writing (December 2026). The [Outlook for iOS and Android app configuration keys](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune) cover general app settings such as **Suggested replies**, and none concerns .eml attachments.

What Microsoft does document is mailbox-level control of the whole app: [Securing Outlook for iOS and Android in Exchange Online](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android) gives `Set-CASMailbox jane@contoso.com -OutlookMobileEnabled $false` to disable a user's mailbox access with Outlook for iOS and Android. That removes the app's access to the mailbox, not just these options, so it is not a proportionate response to this change.

## Open questions

- When a user taps reply or reply all on an opened .eml attachment in Outlook for iOS, which addresses are filled in: those of the attached message or those of the email that carried it? Watch the Outlook for iOS support articles.
- Does forward send the attached message inline or as a .eml attachment, and does a sensitivity label on the attached message carry over? Watch the Learn pages for Outlook for iOS and Android.
- Will Microsoft publish an app configuration key or Intune setting to turn these options off? Watch the app configuration keys page and Message center.
- Do the options also appear for .msg attachments, which the roadmap item does not mention?

<!-- rationale
risk: Low. The change adds three options that a user chooses to tap when viewing an attached message; the roadmap describes nothing sent automatically and no new data access.
cost: None. The options are part of Outlook for iOS, which Microsoft's FAQ says commercial users are licensed for through named Microsoft 365 and Office 365 plans; no licence or meter specific to this feature is published.
impact: Low. Only users of Outlook for iOS who open .eml attachments notice, and the roadmap describes options being added, not anything removed.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Users commonly forward suspicious messages as .eml attachments to colleagues or security mailboxes. | Found: Searched: phishing attached email eml forward attachment report suspicious messages. Read Phishing trends and techniques and Microsoft reporting-documentation excerpts; they describe attached emails and reporting routes, not the prevalence of this practice. | Fix: Remove ', which is common when users pass a suspicious message to a colleague or a security mailbox' from the sentence in Why it matters.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters / behaviour: A .eml attachment is an email message attached to another email as a file. | Found: An attacker sends a fraudulent email that asks you to open or download an attachment, such as a PDF, Microsoft Word document, calendar invitation (`.ics`), or attached email (`.eml`). | Fix: Add https://learn.microsoft.com/defender-endpoint/malware/phishing-trends to sources with the title 'Phishing trends and techniques' to support the explanation of .eml. | Source: https://learn.microsoft.com/defender-endpoint/malware/phishing-trends
-->
