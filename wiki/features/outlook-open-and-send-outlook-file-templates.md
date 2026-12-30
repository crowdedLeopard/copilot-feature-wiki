---
title: "Outlook for iOS and Android: open .oft email templates as drafts and send them"
slug: "outlook-open-and-send-outlook-file-templates"
roadmapId: 548642
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android users can open Outlook template (.oft) files as draft messages and send them. Launched for general availability; Microsoft documents no admin switch for it, so the main task is telling users and the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Part of Outlook for iOS and Android. Microsoft's FAQ says commercial users need a subscription that includes the Office desktop apps, and that some plans, such as Business Basic and E1, allow use of the app on devices with integrated screens of 10.1 inches diagonally or less. No feature-specific licence is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","mobile","ios","android","email-attachments","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 548642"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548642"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Securing Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Managing email apps for user mailboxes"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/managing-email-apps-for-user-mailboxes"
    kind: "learn"
videos: []
related: ["outlook-improved-sharepoint-file-experience-in-file-picker-in-outlook-mobile-apps","outlook-copilot-in-file-previewer-for-ios","outlook-save-an-event-as-a-draft-on-ios"]
controls:
  - governs: "Setting to turn off opening .oft templates in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this feature at the time of writing (December 2026)."
  - governs: "Whether a mailbox can be used in Outlook for iOS and Android at all (existing control)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CASMailbox <mailbox> -OutlookMobileEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android"
    note: "Blocks the whole app for the mailbox, not only templates. Access is allowed by default. Exchange Online PowerShell."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-04T00:15:19"
changes:
  - date: "2026-12-12"
    note: "New briefing: .oft templates open as drafts in Outlook for iOS and Android; licensing from the Outlook mobile FAQ and the app-wide Outlook mobile access control."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 45
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5f48660c114553a00ecd803ef9d9b18f"
---

## What's changing

Outlook for iOS and Android can open an Outlook File Template (.oft file) as a draft message, which the user can then edit and send. The roadmap item describes this as a way for users to reuse their Outlook email templates on mobile.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say where the .oft file has to be (an email attachment, the device's files, OneDrive) or whether the template's attachments and formatting carry over into the draft.

The roadmap record lists the item as **Launched**, release phase General Availability, with a target of February CY2026, for Android and iOS in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft has not stated whether the capability is switched on for every user automatically.

## Why it matters

Organisations that send standard messages from .oft templates (service desk replies, onboarding mails, regulated notices) can now let staff send them from a phone instead of forwarding the file to a desktop. Expect a few helpdesk questions from users who find that a template now opens in Outlook mobile, and from users who expect templates stored elsewhere to appear.

For administrators the change is small. The roadmap describes a draft that the user sends from Outlook for iOS and Android, so the app-wide controls in the table below still decide who can use the app. Microsoft has not stated what happens on arrival; no source says that any existing mail or setting changes.

## Risk assessment

**Data exposure**
- Where an .oft file arrives as an email attachment, the FAQ's attachment handling applies: it says Outlook for iOS caches downloaded attachments in its own database for up to seven days, while Outlook for Android stores them as temporary files; Intune app protection policies are the documented control over what the app does with organisational data.
- A template can carry text written for another audience; the user still reviews the draft before sending, which is the same exposure as composing a message by hand.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or connection. Treat templates sent from outside the organisation like any other external attachment.

**Autonomy & actions**
- No change: the roadmap describes opening the template as a draft, so nothing is sent until the user sends it.

**Change & support**
- Microsoft Learn documents no setting specific to this feature; prepare the helpdesk for questions about which templates open and how they look on a small screen.

## Cost and licensing

**Licence.** The feature is part of Outlook for iOS and Android. The [Outlook for iOS and Android FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, such as Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5. Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online licence only, may use the app on devices with integrated screens of 10.1 inches diagonally or less.

**Meter.** Microsoft publishes no meter or separate charge for this feature.

**Indirect costs.** Communication to users who rely on templates, and helpdesk time. Intune app protection, if used to govern attachment handling, needs every user licensed for Intune, as the [securing guide](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android) states.

## Scope

- **Users:** users of Outlook for iOS and Android with a work or school account, licensed as described above.
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Release phase:** General Availability; status Launched; target February CY2026.
- **Not in scope:** Outlook on Windows, Mac and the web, which the record does not list.

## Governance guidance

### Before rollout
- Confirm with teams that send standard messages whether their .oft templates are used on mobile, and tell them the feature exists.
- Confirm which mailboxes have Outlook for iOS and Android access turned off (OutlookMobileEnabled set to $false), since the feature reaches only users who can use the app.

### At rollout
- Brief the service desk that .oft files can now open as drafts in Outlook for iOS and Android.
- Test a representative template on one iOS and one Android device to see how its formatting and any attachments appear in the draft.

### After rollout
- Watch helpdesk tickets for templates that do not open or display poorly on mobile, and report defects through the app's in-app support ticket, which Microsoft's FAQ names as the route for product defects.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Setting to turn off opening .oft templates in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a mailbox can be used in Outlook for iOS and Android at all (existing control)</strong><br><small>User</small><br><small class="controls__note">Blocks the whole app for the mailbox, not only templates. Access is allowed by default. Exchange Online PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CASMailbox &lt;mailbox&gt; -OutlookMobileEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, user or app-configuration setting specific to opening .oft files in Outlook for iOS and Android at the time of writing (December 2026); the Outlook app configuration page lists settings such as Focused Inbox, Save Contacts and Block external images, but none for templates. The controls that do apply are the app-wide ones: Set-CASMailbox -OutlookMobileEnabled turns off a mailbox's access through Outlook for iOS and Android entirely, and the Exchange admin center's Manage settings for email apps pane, as Learn documents it, does not list Outlook for iOS and Android. Intune app protection policies, described in the [securing guide](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android), govern what the app may do with organisational data and require Intune licences for every user.

## Open questions

- From which locations can an .oft file be opened in Outlook for iOS and Android: email attachments only, or also the device's files and OneDrive? Watch the Outlook mobile support articles.
- Are attachments, sensitivity labels and formatting saved in the template carried into the draft message?
- Is the capability on for every user of the app, or rolled out in stages? Watch Message center for a post on this item.
- Will Microsoft add an app configuration key to turn the capability off? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. As the roadmap describes it, opening a template creates a draft that the user still has to send, and the roadmap describes no new data access; the app-wide Outlook mobile controls still apply.
cost: Low. The feature sits inside Outlook for iOS and Android, which Microsoft licenses through the Microsoft 365 and Office 365 subscriptions in its FAQ; the only cost the sources show is communication and helpdesk time.
impact: Low. Only mobile users who keep .oft templates and want to reuse them on a phone or tablet will notice; administrators see no new setting.
-->
