---
title: "Outlook mobile: triage the inbox by voice with Copilot"
slug: "outlook-triage-your-inbox-on-the-go-with-copilot-voice-for-outlook-mobile"
roadmapId: 516575
topic: "m365-copilot"
products: ["Outlook","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot voice in Outlook for iOS and Android summarises recent unread email and flags, pins, archives or marks messages as read on spoken request. It has launched; Microsoft documents no admin switch for voice, so brief licensed users."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "April CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Microsoft's voice FAQ says voice features aren't currently available for users without a Microsoft Copilot licence and will reach them soon. Microsoft describes Microsoft 365 Copilot as a paid add-on licence. No price specific to voice is published."
audiences: ["m365-admin","end-user","change-adoption","compliance"]
tags: ["outlook","mobile","m365-copilot","speech","write-actions","licensing","ios"]
sources:
  - title: "Microsoft 365 Roadmap 516575"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516575"
    kind: "roadmap"
  - title: "Frequently asked questions about voice features in Microsoft Copilot"
    url: "https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64"
    kind: "docs"
  - title: "Get started with Copilot Voice"
    url: "https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea"
    kind: "docs"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["outlook-copilot-chat-sheet-ux-update-for-mobile","m365-copilot-multiple-voice-styles-in-m365-copilot-voice-chats","m365-copilot-vision-in-m365-copilot-can-analyze-content-shared-on-desktop-screen-and-throu","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","licensing"]
controls:
  - governs: "Tenant or group switch to turn off Copilot voice, including in Outlook mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's voice FAQ states there is no feature-specific toggle for admins to turn off voice features in Copilot."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which voice requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License Administrator or User Administrator. Governs all of the user's Copilot features, not voice alone."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing: Copilot voice inbox triage in Outlook for iOS and Android, launched; no admin toggle for voice, licence-gated per Microsoft's FAQ."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the cost rating to medium to match the paid add-on Copilot licence voice requires, and removed an unsupported comparison with earlier Copilot behaviour in Outlook mobile."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-21"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 55
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "32c849ea25f35cb62518b101832545c3"
---

## What's changing

Users of the Outlook mobile app can hold a spoken conversation with Copilot to work through their inbox. The roadmap item states that users can ask Copilot to summarise recent unread emails and then flag, pin, archive or mark them as read, and can interrupt or redirect Copilot at any point.

Microsoft Learn has no page for this Outlook feature. Microsoft's support FAQ on voice in Microsoft Copilot lists, among its intended uses, the ability to "triage your inbox and draft replies with 'voice catch up' in Outlook mobile". The same FAQ says a user starts a voice chat by selecting **Start a new voice chat** in the compose box, and stops Copilot listening by selecting **Mute** or **Dismiss**. What follows about the inbox actions themselves is the roadmap's description.

The roadmap record shows the item as **Launched**, with a preview date of November CY2025 and a general availability target of April CY2026, on Android and iOS, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Copilot in Outlook mobile can change mail on a spoken instruction. A misheard or over-broad request can archive or mark as read messages the user has not seen, and the summaries are spoken aloud, so email content can be overheard in a car, on a train or in an open office. Microsoft states there is no feature-specific toggle for admins to turn off voice in Copilot, so voice is available to licensed users who choose to start it.

The practical levers are the Copilot licence and user guidance. Expect service desk calls from users who cannot find mail that a voice session archived or marked as read, and plan the briefing for licensed mobile users before they find the button themselves.

## Risk assessment

**Data exposure**
- Copilot reads recent unread email and speaks summaries aloud; anyone nearby can hear them. No admin setting for this is documented; guidance to users is the control.
- Microsoft's FAQ says text transcripts of voice conversations are stored and managed like text Copilot conversations and that no user or Copilot audio is stored, but that with feedback turned on, conversation audio is kept temporarily and deleted after 48 hours. The Get started page says user and Copilot audio are temporarily stored to support feedback and deleted after 48 hours. Background sound may be included.
- Microsoft's Windows Copilot management page says existing retention, eDiscovery and audit policies apply to voice chat transcript content.

**Security & identity**
- No change documented: the FAQ says voice chat doesn't use user data to train the model. Microsoft Learn does not describe the identity the inbox actions run under.

**Autonomy & actions**
- On request, Copilot flags, pins, archives or marks messages as read, according to the roadmap item. Microsoft Learn does not describe whether Copilot confirms each action before applying it. There is no admin switch for voice, per Microsoft's FAQ.

**Change & support**
- Voice sessions may have limits and can disconnect, and users are told in-product when they approach limits. Copilot agents are not yet supported in voice chats, per the FAQ.

## Cost and licensing

- **Licence.** Microsoft's voice FAQ says voice features aren't currently available for users without a Microsoft Copilot licence, and that they will be available to those users soon. Microsoft's Windows Copilot management page describes Microsoft 365 Copilot as a paid add-on licence. The Get started with Copilot Voice page says voice availability depends on the subscription and region.
- **Meter.** Microsoft publishes no meter or price specific to voice in Outlook mobile at the time of writing (December 2026).
- **Indirect costs.** User briefings on the inbox actions and spoken summaries, and service desk time for mail that was archived or marked as read by voice.

## Scope

- **Users:** Outlook for iOS and Android users with a Microsoft Copilot licence, per Microsoft's voice FAQ.
- **Roles:** assigning licences needs at least the License Administrator or User Administrator role.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Microsoft's FAQ says voice will come to GCC and GCC High customers in the future, with no date.
- **Platforms:** Android and iOS.
- **Rollout:** launched, per the roadmap record; preview from November CY2025, general availability targeted for April CY2026.

## Governance guidance

### Before rollout
- List which Outlook mobile users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), since Microsoft's FAQ ties voice to that licence.
- Tell compliance owners that Microsoft says voice transcripts are kept like text Copilot conversations, with feedback audio held for up to 48 hours.
- Decide what guidance to give on using voice summaries in public places where email content can be overheard.

### At rollout
- Brief licensed mobile users that voice can flag, pin, archive and mark messages as read, and show them **Mute** and **Dismiss** to stop Copilot listening.
- Tell the service desk that Microsoft documents no admin switch for voice, and that removing the Copilot licence removes voice along with the user's other Copilot features.

### After rollout
- Check, when users report missing or unexpectedly read mail, whether a voice session archived or marked it as read.
- Watch Message center and Microsoft's voice FAQ for an admin toggle and for voice reaching users without a Copilot licence.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or group switch to turn off Copilot voice, including in Outlook mobile</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's voice FAQ states there is no feature-specific toggle for admins to turn off voice features in Copilot.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which voice requires</strong><br><small>User</small><br><small class="controls__note">Needs at least License Administrator or User Administrator. Governs all of the user's Copilot features, not voice alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's voice FAQ states that there is no feature-specific toggle for admins to turn off voice features in Copilot, so the first row records that gap. The licence row governs all of a user's Microsoft 365 Copilot features, not voice alone; it decides who can use voice only because the FAQ says voice is not available without a Copilot licence. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Does Copilot confirm each flag, pin, archive or mark-as-read action before applying it, and can the user undo it from the voice session? Watch the Outlook mobile support pages.
- When voice reaches users without a Microsoft Copilot licence, as the FAQ says it will, will inbox triage in Outlook mobile be included? Watch Message center.
- Will Microsoft add an admin toggle for voice in Copilot, at tenant or group level? Watch Microsoft's voice FAQ.
- Does voice triage work on shared or delegate mailboxes opened in Outlook mobile, or only the user's own inbox?

<!-- rationale
risk: Medium. Voice can change message state in the user's mailbox (flag, pin, archive, mark as read) and reads email aloud, and Microsoft states there is no feature-specific admin toggle to turn voice off.
cost: Medium. Voice currently requires a Microsoft Copilot licence, and Microsoft describes Microsoft 365 Copilot as a paid add-on. No Outlook mobile voice-specific price is published; communication and service desk time are additional indirect costs.
impact: Medium. Users of Outlook for iOS and Android who hold a Copilot licence notice it; others do not see voice, according to Microsoft's FAQ.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn has no page for this Outlook feature, so the inbox-action description rests only on the roadmap. | Found: Copilot in the Outlook mobile app now supports a voice-based inbox catch-up experience. | Fix: Replace 'Microsoft Learn has no page for this Outlook feature.' with 'Microsoft Learn's December 15, 2026 release notes describe voice-based inbox catch-up in Outlook mobile.' Replace 'What follows about the inbox actions themselves is the roadmap's description.' with 'The roadmap and those release notes describe the inbox actions.' Add https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026 to sources. | Source: https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: Microsoft 365 Copilot has a paid add-on licensing route. | Found: For users with the paid add-on Microsoft 365 Copilot license, they can toggle between web and work within the Microsoft Copilot app. | Fix: Keep the documented add-on route, but add to licensing.notes and the Licence paragraph: 'Microsoft's licensing page also says Microsoft Copilot is available with Microsoft 365 E7, so E7 users do not need a separate Copilot add-on.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options, read in this run: 'Microsoft Copilot is available with Microsoft 365 E7 or as an add-on'. Change the cost rationale's opening to 'Medium for users needing the paid Copilot add-on; Microsoft 365 E7 includes Copilot.' | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
-->
