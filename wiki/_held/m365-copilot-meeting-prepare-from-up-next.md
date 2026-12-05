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
updated: "2026-11-30"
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
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 39
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "da3268137f1c0e5b8e22a5e3eab70765"
---

## What's changing

Outlook for iOS and Android gains a **Prepare** option on its Up Next card. The roadmap item says users get timely reminders in Outlook mobile to prepare for their meetings with Copilot, and can get ready with one tap.

Microsoft Learn does not describe the Up Next Prepare option itself at the time of writing (November 2026), so what follows about the option is the roadmap's description. Learn does describe Copilot meeting preparation in Outlook: Microsoft's Copilot release notes say Copilot "prepares you for meetings within minutes by bringing real-time insights and summarizing relevant context, tasks, documents, and other resources", that users can chat with Copilot to prepare more deeply, and that the feature is already available in Outlook on Mobile, among other platforms. Whether the Prepare option opens that same experience is not stated.

Microsoft has not stated whether the option appears for users without any admin action. The roadmap item lists the change as Launched, in General Availability, with a target of February CY2026, on Android and iOS, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This is a new doorway into an existing Copilot feature rather than new data access. Copilot meeting preparation summarises context, tasks and documents, and Microsoft states that Copilot presents only data each individual can access, using the same controls as other Microsoft 365 services. The exposure is therefore whatever is already overshared: a document linked to a meeting on a broadly shared site can appear in a prep summary on a phone. Expect more licensed users to meet Copilot meeting preparation on mobile, prompted by a reminder, rather than seeking it out.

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
- Identify broadly shared sites that hold documents for sensitive meetings, using /concepts/oversharing/, because prep summaries can draw on anything the user can open.

### At rollout
- Tell licensed mobile users what the Prepare option on the Up Next card does and that summaries reflect only content they can already open.
- Brief the helpdesk that meeting preparation needs a Microsoft 365 Copilot licence, so unlicensed users asking about it are not treated as a fault.

### After rollout
- Collect user reports of prep summaries that surface documents people should not see, and correct sharing on the source site.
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

Microsoft documents no setting for the Up Next Prepare option alone at the time of writing (November 2026). Licence assignment decides who holds the Microsoft 365 Copilot licence that the release notes require for meeting preparation; it is not specific to this option. The **Allow the use of connected experiences in Office that analyze content** policy makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android for the users in its scope, along with other connected experiences that analyze content. On Android, Microsoft says this policy must be applied through Cloud Policy; on iOS, preferences or Cloud Policy. Assigning licences needs at least License Administrator or User Administrator; Office Apps Administrator is the recommended Cloud Policy role.

## Open questions

- Does the Prepare option open the same Copilot meeting preparation that the release notes describe for Outlook, with the same Microsoft 365 Copilot licence requirement? Watch the Outlook mobile release notes.
- Do users without a Microsoft 365 Copilot licence see the Prepare option on the Up Next card, and what happens if they tap it?
- Will Microsoft add an admin setting or an Outlook for iOS and Android app configuration key for the Prepare option or its reminders? Watch Message center.
- Can users turn the Prepare reminders off in Outlook mobile settings?

<!-- rationale
risk: Low. The option is a new way into Copilot meeting preparation, and Microsoft states Copilot presents only data each user can already access.
cost: Low. Microsoft's release notes say Copilot meeting preparation in Outlook needs a Microsoft 365 Copilot licence; no separate charge for the Prepare option is published, so the known cost is communication time.
impact: Medium. Outlook mobile users who hold a Microsoft 365 Copilot licence notice a new option on a card they see for upcoming meetings.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence; rationale: risk / behaviour: This is a new doorway into an existing Copilot feature rather than new data access. | Found: Searched: Outlook mobile Copilot meeting Prepare Up Next sending booking editing data access permissions; "Outlook" "Up Next" "Prepare". Read roadmap, Copilot release notes and privacy page; no statement establishes unchanged experience or data scope. | Fix: Replace the first sentence of Why it matters with 'The roadmap describes a new reminder and entry point for Copilot meeting preparation, but does not describe changes to data access.' Replace the risk rationale's opening clause with 'The roadmap describes a reminder and one-tap Prepare option'.
- [contradicted, blocker] Governance controls: final paragraph / applicability: The content-analysis privacy policy can be applied to Outlook on iOS using preferences or Cloud Policy. | Found: Privacy settings for Outlook for iOS and OneDrive for iOS can only be configured by using Cloud Policy. | Fix: Replace 'On Android, Microsoft says this policy must be applied through Cloud Policy; on iOS, preferences or Cloud Policy.' with 'For Outlook on Android and iOS, Microsoft requires Cloud Policy to configure these privacy settings.' Add https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences to sources for the Outlook-specific exception. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences
- [unsupported, major] Governance guidance: Before rollout / behaviour: Prep summaries can draw on anything the user can open. | Found: Searched: "Outlook" "meeting preparation" "all" "documents". Read Copilot release notes and privacy page; relevant context and documents, and an access ceiling, do not establish that every accessible item is eligible for meeting preparation. | Fix: Replace 'because prep summaries can draw on anything the user can open' with 'because Microsoft describes meeting preparation as summarising relevant context and documents, and Copilot presents only data the user can access'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Microsoft 365 Apps admin center > Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content reaches the policy. | Found: Select **Customization** from the left pane. Select **Policy Management**. Create a new policy configuration or edit an existing one. From the **Choose the scope** dropdown list, choose either **All users** or select the group | Fix: Add https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration to sources for the shared Cloud Policy edit route through Choose the scope and Configure Settings. The cited Android privacy page documents the final policy label; its missing navigation words do not establish a wrong path. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[1].governs; controls[1].note; Scope; Governance guidance; Governance controls / applicability: Turning off connected experiences that analyze content makes Copilot unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android. | Found: If you turn off connected experiences that analyze your content on devices in your organization, Microsoft Copilot features won't be available to your users in the following apps: | Fix: Add 'when running the most current version of these apps' to the Governance controls sentence describing the policy's effect across Windows, Mac, iOS and Android, as qualified at https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] controls[1].note; Risk assessment: Change & support; Governance controls / applicability: The policy also governs other connected experiences that analyze content, not just Copilot or the Prepare option. | Found: You can use the *Allow the use of connected experiences in Office that analyze content* policy setting to control whether these types of connected experiences are available to your users. | Fix: Add https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls to sources for the policy's effect on other connected experiences that analyze content. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: The governance checklist directs source-site sharing review and correction without a corresponding control row. | Found: Identify broadly shared sites that hold documents for sensitive meetings; correct sharing on the source site. The controls table lists licence assignment, the connected-experiences policy and a missing Prepare-specific switch, but no source-site sharing control. | Fix: Remove the Before rollout bullet beginning 'Identify broadly shared sites' and the After rollout bullet beginning 'Collect user reports of prep summaries': their sharing-review and sharing-correction instructions have no matching control row. Do not add an unverified control row.
-->
