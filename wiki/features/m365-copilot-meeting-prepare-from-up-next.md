---
title: "Outlook mobile: Prepare option on the Up Next card for Copilot meeting preparation"
slug: "m365-copilot-meeting-prepare-from-up-next"
roadmapId: 529850
topic: "m365-copilot"
products: ["Outlook","Microsoft Copilot (Microsoft 365)"]
summary: "Outlook for iOS and Android adds a Prepare option to the Up Next card so users can prepare for a meeting with Copilot in one tap. No switch for the option alone is documented; tell licensed mobile users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot release notes say meeting preparation with Copilot in Outlook, listed as available on Mobile, is only available for users with a Microsoft 365 Copilot licence. Nothing specific to the Up Next Prepare option is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","mobile","ios","m365-copilot","licensing","cloud-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 529850"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529850"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office on iOS devices"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    kind: "learn"
  - title: "Manage Copilot Pages and Copilot Notebooks in your organization"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot features are available in Outlook on iOS and Android (connected experiences that analyze content) (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/android-privacy-controls"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","outlook-copilot-chat-sheet-ux-update-for-mobile","licensing","cloud-policy","oversharing"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs Copilot meeting preparation as a whole, not the Prepare option alone. Needs at least License Administrator or User Administrator."
  - governs: "Whether Copilot features are available in Outlook on iOS and Android (connected experiences that analyze content)"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/android-privacy-controls"
    api: null
    note: "Also turns off Copilot in Excel, OneNote, PowerPoint and Word and other connected experiences that analyze content. Office Apps Administrator recommended."
  - governs: "Tenant or user switch for the Prepare option on the Up Next card alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the Copilot settings page nor the Outlook for iOS and Android app configuration keys document such a switch at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-05"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-11-30"
    note: "New briefing: Prepare option on the Outlook mobile Up Next card, with the licence and the connected-experiences policy that govern Copilot meeting preparation."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 40 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: Outlook on iOS and Android privacy settings are configured only through Cloud Policy; narrowed statements on data access and meeting-preparation content; removed two sharing-review checklist items."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 43
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ce9f8feea189085c284a904c0a23267e"
---

## What's changing

Outlook for iOS and Android gains a **Prepare** option on its Up Next card. The roadmap item says users get timely reminders in Outlook mobile to prepare for their meetings with Copilot, and can get ready with one tap.

Microsoft Learn does not describe the Up Next Prepare option itself at the time of writing (November 2026), so what follows about the option is the roadmap's description. Learn does describe Copilot meeting preparation in Outlook: Microsoft's Copilot release notes say Copilot "prepares you for meetings within minutes by bringing real-time insights and summarizing relevant context, tasks, documents, and other resources", that users can chat with Copilot to prepare more deeply, and that the feature is already available in Outlook on Mobile, among other platforms. Whether the Prepare option opens that same experience is not stated.

Microsoft has not stated whether the option appears for users without any admin action. The roadmap item lists the change as Launched, in General Availability, with a target of February CY2026, on Android and iOS, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

The roadmap describes a new reminder and entry point for Copilot meeting preparation, but does not describe changes to data access. Copilot meeting preparation summarises context, tasks and documents, and Microsoft states that Copilot presents only data each individual can access, using the same controls as other Microsoft 365 services. The exposure is therefore whatever is already overshared: a document linked to a meeting on a broadly shared site can appear in a prep summary on a phone. Expect more licensed users to meet Copilot meeting preparation on mobile, prompted by a reminder, rather than seeking it out.

Microsoft has not stated what happens on arrival, and no source says behaviour changes for users without a Microsoft 365 Copilot licence. No admin setting for the Prepare option alone is documented, so the decision for most tenants is about communication, not configuration.

## Risk assessment

**Data exposure**
- Meeting preparation draws on organisational data; Microsoft says Copilot can ground responses in documents, emails, calendar, chats, meetings and contacts, and presents only data each individual can access. Overshared meeting files can surface in summaries; the cover is existing permissions and oversharing work (see /concepts/oversharing/), not a setting on this option.

**Security & identity**
- No change documented: Microsoft describes no new sign-in, permission or connection for the Prepare option.

**Autonomy & actions**
- The release notes describe meeting preparation as summarising and answering chat questions; they describe no sending, booking or editing on the user's behalf. The roadmap describes the user tapping Prepare to start it.

**Change & support**
- A new option on the Up Next card will raise questions, including from users without a Microsoft 365 Copilot licence. The documented controls (licence assignment and the connected-experiences policy) remove far more than this option, so expect to answer questions rather than switch it off.

## Cost and licensing

**Licence.** Microsoft's Copilot release notes say meeting preparation with Copilot in Outlook, which they list as available on Mobile, "is only available for users with a Microsoft 365 Copilot license". Licensing specific to the Up Next Prepare option is not yet published.

**Meter.** The release notes publish no meter or per-use charge for Copilot meeting preparation at the time of writing (November 2026).

**Indirect costs.** Communication to licensed mobile users and helpdesk time.

## Scope

- **Users:** Copilot meeting preparation is limited to users with a Microsoft 365 Copilot licence, according to the release notes.
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Roles:** at least License Administrator or User Administrator to assign licences; Office Apps Administrator is the recommended role for Cloud Policy.
- **Rollout:** Microsoft's Copilot release notes say Copilot features roll out gradually to a subset of users within a tenant before expanding across the organisation.
- **Prerequisite:** Microsoft says Copilot features are not available in Outlook on iOS or Android where connected experiences that analyze content are turned off.

## Governance guidance

### Before rollout
- Confirm which Outlook mobile users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, since Microsoft limits meeting preparation to them.
- Check whether a Cloud Policy configuration turns off **Allow the use of connected experiences in Office that analyze content** for mobile users; for those users Copilot features are unavailable in Outlook.

### At rollout
- Tell licensed mobile users what the Prepare option on the Up Next card does and that summaries reflect only content they can already open.
- Brief the helpdesk that meeting preparation needs a Microsoft 365 Copilot licence, so unlicensed users asking about it are not treated as a fault.

### After rollout
- Watch Message center and the Outlook mobile release notes for an admin setting specific to the Prepare option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that meeting preparation requires</strong><br><small>User</small><br><small class="controls__note">Governs Copilot meeting preparation as a whole, not the Prepare option alone. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Outlook on iOS and Android (connected experiences that analyze content)</strong><br><small>User</small><br><small class="controls__note">Also turns off Copilot in Excel, OneNote, PowerPoint and Word and other connected experiences that analyze content. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/android-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or user switch for the Prepare option on the Up Next card alone</strong><br><small>Tenant</small><br><small class="controls__note">Neither the Copilot settings page nor the Outlook for iOS and Android app configuration keys document such a switch at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no setting for the Up Next Prepare option alone at the time of writing (November 2026). Licence assignment decides who holds the Microsoft 365 Copilot licence that the release notes require for meeting preparation; it is not specific to this option. The **Allow the use of connected experiences in Office that analyze content** policy makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android, when running the most current version of these apps, for the users in its scope, along with other connected experiences that analyze content. For Outlook on Android and iOS, Microsoft requires Cloud Policy to configure these privacy settings. Assigning licences needs at least License Administrator or User Administrator; Office Apps Administrator is the recommended Cloud Policy role.

## Open questions

- Does the Prepare option open the same Copilot meeting preparation that the release notes describe for Outlook, with the same Microsoft 365 Copilot licence requirement? Watch the Outlook mobile release notes.
- Do users without a Microsoft 365 Copilot licence see the Prepare option on the Up Next card, and what happens if they tap it?
- Will Microsoft add an admin setting or an Outlook for iOS and Android app configuration key for the Prepare option or its reminders? Watch Message center.
- Can users turn the Prepare reminders off in Outlook mobile settings?

<!-- rationale
risk: Low. The roadmap describes a reminder and one-tap Prepare option, and Microsoft states Copilot presents only data each user can already access.
cost: Low. Microsoft's release notes say Copilot meeting preparation in Outlook needs a Microsoft 365 Copilot licence; no separate charge for the Prepare option is published, so the known cost is communication time.
impact: Medium. Outlook mobile users who hold a Microsoft 365 Copilot licence notice a new option on a card they see for upcoming meetings.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: Meeting-preparation summaries respect the user's access, so accessible, overshared meeting content can surface in them. | Found: Copilot will only summarize related meeting content that you have access to. The summary provided to you is unique and other participants may see a different summary based on their access and permissions. | Fix: Add https://support.microsoft.com/topic/prepare-for-your-meeting-with-copilot-f23326fc-7721-45f1-875e-23e77aaf3d89 to sources for the meeting-preparation-specific access and summary statement. | Source: https://support.microsoft.com/topic/prepare-for-your-meeting-with-copilot-f23326fc-7721-45f1-875e-23e77aaf3d89
- [supported, minor] controls[2].ui; controls[2].api; controls[2].note; summary; Governance controls / absence: No tenant or user switch, including an Outlook app configuration key, is documented for the Up Next Prepare option alone. | Found: Searched: Outlook "Up Next" "Prepare" admin configuration default; Outlook "Prepare" "Up Next" turn off reminders. Read Copilot settings and Outlook iOS/Android Intune app configuration; the latter has no Up Next, Prepare, 529850 or Copilot match. | Fix: Add https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune to sources for the app-configuration reference explicitly mentioned in controls[2].note.
-->
