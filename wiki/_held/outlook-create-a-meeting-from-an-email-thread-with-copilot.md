---
title: "Outlook for iOS and Android: Schedule with Copilot turns an email thread into a meeting invitation"
slug: "outlook-create-a-meeting-from-an-email-thread-with-copilot"
roadmapId: 494154
topic: "modern-work"
products: ["Outlook"]
summary: "Copilot users in Outlook for iOS and Android can turn an email thread into a draft invitation with a Copilot title and agenda, the thread attached and its people invited. No admin switch is documented; brief users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Android","iOS"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Microsoft's support article states 'This feature is only available if you have a Microsoft Copilot (Work) license' in its new Outlook tab; its Outlook for Mobile tab does not repeat the note. No separate price or meter is published for the option."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","m365-copilot","outlook-calendar","mobile","ios","android","email-attachments","licensing","auditing","gcc"]
sources:
  - title: "Outlook: Create a meeting from an email thread with Copilot"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=494154"
    kind: "roadmap"
  - title: "Create a meeting agenda with Copilot in Outlook"
    url: "https://support.microsoft.com/office/create-a-meeting-and-agenda-with-copilot-in-outlook-31a44dfa-62bb-4751-82c4-14327a26759f"
    kind: "docs"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Audit search for Copilot interactions in Outlook (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-prepare-for-your-meeting-with-copilot-chat-in-outlook-mobile","outlook-summarize-email-with-copilot-chat-in-outlook","outlook-share-availability","licensing","auditing"]
controls:
  - governs: "Which users hold a Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License or User Administrator. The support article's licence note for this option is in its new Outlook tab; the mobile tab does not repeat it."
  - governs: "Per-feature switch for Schedule with Copilot in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents none at the time of writing (December 2026)."
  - governs: "Audit search for Copilot interactions in Outlook"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "The AppHost Outlook covers Copilot in Outlook desktop, web or mobile; the audit page does not name Schedule with Copilot."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-07-29T23:15:56"
changes:
  - date: "2026-12-12"
    note: "New briefing: Schedule with Copilot in Outlook for iOS and Android, its licence note, the missing per-feature switch and Copilot audit search."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "ec6e5976bc41d407e622c23ef0542e9d"
---

## What's changing

Outlook for iOS and Android gains a **Schedule with Copilot** option that turns an email thread into a draft meeting invitation. According to the roadmap item and Microsoft's support article, Copilot analyses the email, fills in a meeting title and agenda, adds the email thread as an attachment and includes the people on the thread as attendees. The user reviews the invitation, can add or change information, and then sends it.

In the mobile app the option sits under **More options** in the toolbar of an open email conversation. The user selects **Keep it** to accept Copilot's suggestion, reviews the invitation and selects **Send**. Microsoft's support article says that when a discussion says little about future actions, Copilot leaves the agenda out, and that it also leaves out content from discussions classified as confidential or containing potentially harmful or offensive content; in those cases the draft keeps the email's original title and no generated content. The same article documents the option in new Outlook for Windows and Outlook on the web.

The roadmap item is **Rolling out** for General Availability, with a target of July CY2025, on Android and iOS, in Worldwide (Standard Multi-Tenant) and GCC. Microsoft's Copilot release notes listed "Schedule a meeting from an email with Copilot" for Android, Windows, iOS, Mac and Web in the notes dated June 10, 2025, and an iOS entry, "Schedule meetings effortlessly from email threads", in the notes dated September 16, 2025.

## Why it matters

This is a new route for Copilot-drafted content to leave a user's mailbox: the invitation carries a Copilot-written title and agenda, and the whole email thread as an attachment. Nothing goes out until the user selects **Send**, so the exposure rests on the user's review of that screen rather than on any automatic action.

Microsoft documents no admin step to enable the option: the support article's steps begin with the user opening an email conversation, and Microsoft's release notes say Copilot features roll out gradually to users within a tenant before expanding across the organisation. If nobody acts, expect Copilot users on Outlook mobile to find the option in the toolbar, and expect help desk questions when an agenda comes back empty. The work for administrators is a short note to users and to the help desk.

## Risk assessment

**Data exposure**
- The invitation attaches the email thread. Anyone the user adds as an attendee before sending receives the thread along with the agenda, so content written for the thread's original recipients can reach new people. The documented check is the user's review before **Send**.
- Copilot leaves generated content out for discussions "classified as confidential". Microsoft's article does not define that classification, for example whether it means a sensitivity label.

**Security & identity**
- Nothing new to report: Microsoft's article describes the option as a user action in Outlook and names no new permission or consent.

**Autonomy & actions**
- Copilot drafts and the user sends. The documented mobile steps end with the user reviewing the invitation and selecting **Send**.

**Change & support**
- Expect questions about empty agendas: Microsoft documents that Copilot omits the agenda when the discussion says little about future actions.

## Cost and licensing

**Licence.** Microsoft's support article *Create a meeting agenda with Copilot in Outlook* notes, in its new Outlook tab, "This feature is only available if you have a Microsoft Copilot (Work) license". Its Outlook for Mobile tab, which covers the iOS and Android apps this roadmap item names, does not repeat the note. Microsoft's *Microsoft Copilot requirements* page says users need a Microsoft Copilot licence, which can be bought without a qualifying Microsoft 365 subscription, and that an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data. Microsoft's *Microsoft Copilot overview* describes Microsoft 365 Copilot (Premium) as the full add-on licensed experience.

**Meter and caps.** Microsoft publishes no separate price or meter for Schedule with Copilot at the time of writing (December 2026).

**Indirect costs.** Time to brief users and the help desk.

## Scope

- **Users:** people with a Microsoft Copilot licence, per the support article's licence note (new Outlook tab). An Exchange Online mailbox is required for Copilot experiences that use mailbox data.
- **Roles:** assigning licences needs at least the License or User Administrator role.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap item lists them.
- **Platforms:** Android and iOS on the roadmap item. Microsoft's support article also documents the option in new Outlook for Windows and Outlook on the web.
- **Rollout:** Rolling out, General Availability, target July CY2025.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence on the Microsoft 365 admin center **Billing > Licenses** page; the support article ties Schedule with Copilot to that licence.
- Tell Copilot users that the invitation attaches the whole email thread, and that anyone they add as an attendee receives it too.
- Brief the help desk that an empty agenda is documented behaviour when a thread says little about future actions or is classified as confidential.

### At rollout
- Confirm with a licensed test account on Outlook for iOS and Android that **Schedule with Copilot** appears under **More options** in an email conversation.
- Tell business units that ask for an opt-out that Microsoft Learn documents no per-feature switch for this option at the time of writing.

### After rollout
- Search Microsoft Purview Audit for **CopilotInteraction** records with the AppHost **Outlook** to see Copilot use in Outlook, mobile included; the audit page does not list this option by name.
- Watch the roadmap item and the support article for a change to the licence note or a new admin setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">Needs at least License or User Administrator. The support article's licence note for this option is in its new Outlook tab; the mobile tab does not repeat it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Per-feature switch for Schedule with Copilot in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents none at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">The AppHost Outlook covers Copilot in Outlook desktop, web or mobile; the audit page does not name Schedule with Copilot.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Licence assignment governs the Microsoft Copilot licence as a whole, not this option alone, and needs at least the License or User Administrator role. Microsoft Learn documents no per-feature switch for Schedule with Copilot in Outlook for iOS and Android at the time of writing (December 2026): the Outlook for iOS and Android app configuration reference lists settings for calendar sync, notifications and other features, and none for Copilot. Copilot audit records are logged as part of Audit (Standard), with no extra configuration once auditing is enabled.

## Open questions

- Does Schedule with Copilot in Outlook for iOS and Android require the Microsoft Copilot (Work) licence, as the support article's new Outlook tab states, given that its mobile tab does not repeat the note? Watch the support article.
- What makes a thread "classified as confidential" for this option: a sensitivity label, or something else? Watch the support article and the Copilot in Outlook FAQ.
- Will Microsoft add an admin or Intune app configuration setting to turn this option off for some users? Watch the Outlook for iOS and Android app configuration page and Message center.
- Do audit records for this option carry the AppHost Outlook, and can they be told apart from other Copilot use in Outlook? Watch the Purview audit page for Copilot.

<!-- rationale
risk: Low. Copilot only drafts: the user reviews the invitation and selects Send, and the attendees it adds are the people already on the thread. The remaining exposure is the attached thread reaching anyone the user adds before sending.
cost: Low. Microsoft's support article ties the option to the Microsoft Copilot (Work) licence and publishes no separate price or meter for it, so the cost of this change is time spent briefing users and the help desk.
impact: Medium. Copilot users on Outlook for iOS and Android see a new option, and the people they invite receive Copilot-drafted invitations with the email thread attached.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters / default: Schedule with Copilot in Outlook mobile is on by default and reaches users without an administrator enabling it. | Found: Searched: '"Schedule with Copilot" "default"'. Read roadmap, support article, Copilot release notes and Outlook mobile configuration reference. They describe user-invoked steps and general Copilot deployment, not this feature being on by default. | Fix: Set defaultState to "user-opt-in": the support article documents each user choosing More options > Schedule with Copilot, accepting with Keep it and selecting Send, and the targeted admin-switch search found none. In Why it matters replace the entire sentence beginning 'If nobody acts' with 'Users invoke the option from More options in an open email conversation; expect help desk questions when an agenda comes back empty.' Keep the separate general statement about gradual Copilot deployment; it does not establish a feature-specific default.
-->
