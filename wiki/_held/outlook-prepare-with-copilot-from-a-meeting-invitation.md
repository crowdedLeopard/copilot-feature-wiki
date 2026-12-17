---
title: "Outlook mobile and Mac: Copilot meeting brief from a meeting invitation email"
slug: "outlook-prepare-with-copilot-from-a-meeting-invitation"
roadmapId: 582703
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS, Android and Mac plans a Copilot card on meeting invitation emails that gives a 3–4 point meeting brief. Target January CY2027. No switch for the card alone is documented; check Copilot licences and brief users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","iOS","Mac"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot release notes say Copilot meeting preparation in Outlook, listed as available on Mac and Mobile, is only available for users with a Microsoft 365 Copilot licence. Nothing specific to the invitation card is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","m365-copilot","mobile","ios","android","macos","licensing","cloud-policy","oversharing","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 582703"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582703"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office on iOS devices"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office on Android devices"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/android-privacy-controls"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Copilot meeting preparation in Outlook requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Copilot meeting preparation in Outlook requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-meeting-prepare-from-up-next","oversharing","cloud-policy","licensing","outlook-copilot-chat-sheet-ux-update-for-mobile"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence that Copilot meeting preparation in Outlook requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs Copilot meeting preparation in Outlook as a whole, per the Copilot release notes; not a switch for the invitation card alone."
  - governs: "Whether Copilot features are available in Outlook on iOS, Android and Mac (connected experiences that analyze content)"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    api: null
    note: "Also turns off Copilot in Excel, OneNote, PowerPoint and Word. Office Apps Administrator recommended. No API for Cloud Policy configurations documented (December 2026)."
  - governs: "Tenant or user switch for the Copilot card on meeting invitation emails alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the Copilot settings page nor the Outlook for iOS and Android app configuration keys document such a switch at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-17"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot meeting brief card on meeting invitation emails in Outlook for iOS, Android and Mac, with the licence and Cloud Policy setting that govern Copilot meeting preparation."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the Cloud Policy admin path and its reference page, narrowed the pre-reads checklist item to the roadmap's wording, fixed a data protection source link and added the other supported Cloud Policy roles."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Removed the Before rollout step asking SharePoint site owners to review access, which had no matching control row; the oversharing guidance in Risk assessment is unchanged."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-17"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 51
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "f56cf71222e99be20e26c8bf71dfb805"
---

## What's changing

Outlook plans to show a Copilot card at the top of any email that carries a meeting invitation. The roadmap item says that tapping the card gives a short meeting brief of 3–4 key points based on related emails, documents and chats the user can access, and that the user can continue the conversation in Copilot chat for more detail.

Microsoft Learn does not describe the invitation card itself at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Learn does describe Copilot meeting preparation in Outlook: Microsoft's Copilot release notes say Copilot prepares users for meetings "by bringing real-time insights and summarizing relevant context, tasks, documents, and other resources", that users can chat with Copilot to prepare more deeply, and that the feature is already available in the new Outlook for Windows, Web, Mac and Mobile. Microsoft has not stated whether the invitation card opens that same experience.

Microsoft has not stated whether the card appears for users without any admin action. The roadmap item lists the change as In development, for General Availability, with a target of January CY2027, on Android, iOS and Mac, for Worldwide (Standard Multi-Tenant), GCC and GCC High.

## Why it matters

This puts Copilot meeting preparation in front of users at the moment they open an invitation, rather than waiting for them to look for it. Microsoft states that Copilot only surfaces organisational data to which individual users have at least view permissions, so the card adds no new access. What it adds is visibility: a document on a broadly shared site that relates to the meeting can now appear in a brief on a phone without anyone searching for it. Expect questions from users who see the card for the first time, and from users who do not see it.

Microsoft has not stated what happens on arrival, and no source says behaviour changes for users without a Microsoft 365 Copilot licence. No admin setting for the card alone is documented, so for most tenants the decision is about licences and communication. The documented Cloud Policy setting that turns off Copilot features in Outlook also turns them off in Word, Excel, PowerPoint and OneNote.

## Risk assessment

**Data exposure**
- The brief draws on related emails, documents and chats (roadmap). Microsoft states Copilot respects existing SharePoint and OneDrive permissions and that overshared content can be surfaced to anyone who has access; fix oversharing at the site, see [/concepts/oversharing/](/concepts/oversharing/).
- Microsoft documents that a DLP policy for Copilot can keep Copilot from summarising labelled files and emails.

**Security & identity**
- No change described: the roadmap describes a brief built from content the user can access, and no new sign-in or permission.

**Autonomy & actions**
- The card is described as a summary the user taps to open; the roadmap describes no action Copilot takes on the user's behalf. Microsoft notes that generative AI responses aren't guaranteed to be 100% factual, so users should check key points before relying on them.

**Change & support**
- A new element at the top of invitation emails on three platforms will prompt helpdesk questions. No setting to hide the card alone is documented; the Cloud Policy setting for connected experiences that analyze content turns off Copilot features in Outlook, Excel, OneNote, PowerPoint and Word together.

## Cost and licensing

**Licence.** Microsoft's Copilot release notes (August 11, 2026 entry) say Copilot meeting preparation in Outlook "is only available for users with a Microsoft 365 Copilot license", and list it as already available on Mac and Mobile. Licensing specific to the invitation card is not yet published, including whether users with only Microsoft 365 Copilot Chat see it.

**Meter.** No meter is documented for Copilot meeting preparation in Outlook at the time of writing.

**Indirect costs.** User communication and helpdesk time for a visible change on mobile and Mac.

## Scope

- **Users:** people who open meeting invitation emails in Outlook on the platforms the roadmap lists. Copilot meeting preparation in Outlook requires a Microsoft 365 Copilot licence, according to Microsoft's release notes.
- **Platforms:** Android, iOS and Mac (roadmap). The roadmap item does not list Windows or the web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap lists them. GCC High administrators reach the Microsoft 365 Apps admin center at https://config.office365.us.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; licences are assigned in the Microsoft 365 admin center.
- **Rollout:** In development, target January CY2027, General Availability.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), since Microsoft ties Copilot meeting preparation in Outlook to that licence.
- Decide whether any group must not have Copilot in Outlook on phones or Mac; if so, scope a Cloud Policy configuration that sets **Allow the use of connected experiences in Office that analyze content** to that group, knowing it also turns off Copilot in Word, Excel, PowerPoint and OneNote. See [/concepts/cloud-policy/](/concepts/cloud-policy/).

### At rollout
- Tell licensed users on Outlook for iOS, Android and Mac what the card is, that it summarises emails, documents and chats they can access, and that they should check its points.
- Watch Message center for a post on this item giving the rollout window and default state.

### After rollout
- Record whether users without a Microsoft 365 Copilot licence see the card, and correct internal guidance if they do.
- Re-check Copilot > Settings in the Microsoft 365 admin center for an Outlook meeting-preparation setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that Copilot meeting preparation in Outlook requires</strong><br><small>User</small><br><small class="controls__note">Governs Copilot meeting preparation in Outlook as a whole, per the Copilot release notes; not a switch for the invitation card alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Outlook on iOS, Android and Mac (connected experiences that analyze content)</strong><br><small>User</small><br><small class="controls__note">Also turns off Copilot in Excel, OneNote, PowerPoint and Word. Office Apps Administrator recommended. No API for Cloud Policy configurations documented (December 2026).</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Start with the basics › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or user switch for the Copilot card on meeting invitation emails alone</strong><br><small>Tenant</small><br><small class="controls__note">Neither the Copilot settings page nor the Outlook for iOS and Android app configuration keys document such a switch at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- No control documented for the invitation card alone. The licence row and the Cloud Policy row govern Copilot meeting preparation and Copilot features in Outlook as a whole.
- The Cloud Policy setting applies to Outlook on iOS, Android and Mac. Microsoft states that privacy settings for Outlook for iOS can only be configured by using Cloud Policy. On Mac, the same choice can also be enforced as the preference OfficeExperiencesAnalyzingContentPreference (domain com.microsoft.office) set to FALSE, through a Configuration Profile or an MDM server.
- Cloud Policy policies apply only to user objects, so scope them to groups of users.
- Office Apps Administrator is the recommended role for Cloud Policy; the Cloud Policy overview also lists Security Administrator and Global Administrator as supported roles.

## Open questions

- Does the invitation card appear for users without any admin action, or does it need a setting? Watch Message center for a post on roadmap item 582703.
- Is the card limited to users with a Microsoft 365 Copilot licence, or do users with only Microsoft 365 Copilot Chat see it too? Watch the Microsoft 365 Copilot release notes.
- Will Microsoft add a setting to hide the card without turning off connected experiences that analyze content for every Office app?
- Does the card appear on invitations from external organisers, and what does the brief draw on in that case?

<!-- rationale
risk: Low. The brief draws on emails, documents and chats the user can already access, and Microsoft states Copilot only surfaces data a user has at least view permissions for, so exposure is whatever is already overshared.
cost: Low. Microsoft's release notes say Copilot meeting preparation in Outlook is only available with a Microsoft 365 Copilot licence; no separate price for the invitation card is published. The known cost is communication time.
impact: Medium. Users of Outlook for iOS, Android and Mac who open meeting invitations are the ones who notice; Microsoft has not stated whether the card appears without admin action.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; What's changing; Why it matters; Open questions; rationale: impact / default: Microsoft has not stated whether the invitation card appears without admin action, so its default state is unknown. | Found: A Copilot card will appear at the top of an email containing an invitation to an upcoming meeting. ... Copilot will not generate the brief until the user taps the card. ... No admin action is required. | Fix: Set defaultState to "on". Replace the repeated default-state uncertainty, including the first Open question and the impact rationale's last clause, with: "Microsoft's notice MC1596388 says the card appears without admin action; Copilot generates the brief only after the user taps it."
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; Open questions / licensing: Microsoft has published nothing about licensing specific to the invitation card or its licensed audience. | Found: Who is affected - Users with a Microsoft 365 Copilot license who receive invitations to upcoming meetings in Outlook for iOS, Android, or Mac. | Fix: Replace "Nothing specific to the invitation card is published" and the invitation-card licensing uncertainty in Cost and licensing with: "Microsoft's notice MC1596388 identifies users with a Microsoft 365 Copilot license who receive invitations to upcoming meetings in Outlook for iOS, Android, or Mac as the affected audience." Remove the Open question asking whether Microsoft has identified a licensed audience; do not infer a separate price or an explicit exclusion of every other licence.
- [contradicted, blocker] Scope: Rollout; Governance guidance: At rollout; Open questions / date: The rollout window remains something to obtain from a future Message Center post, with only the roadmap's January target reported. | Found: General Availability (Worldwide, GCC, GCC High): Rollout will begin in mid-January 2027 and is expected to complete by early February 2027. | Fix: Retain the roadmap status and January CY2027 target, then add: "Microsoft's notice MC1596388 says General Availability rollout for Worldwide, GCC and GCC High will begin in mid-January 2027 and is expected to complete by early February 2027." Replace advice to await the first rollout/default notice with advice to monitor MC1596388 for updates. Cite https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1596388 as a message-center source titled MC1596388.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Why it matters; Risk assessment: Change & support; Governance guidance / applicability: The same control also turns off Copilot in Excel, OneNote, PowerPoint and Word. | Found: Microsoft Copilot features won't be available to your users in the following apps: ... Excel ... OneNote ... Outlook ... PowerPoint ... Word ... This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add the qualification to controls[1].note: "Microsoft documents this behaviour for the most current versions of these apps on Windows, Mac, iOS and Android." | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] controls[1].ui / admin-path: The printed Cloud Policy wizard route reaches Allow the use of connected experiences in Office that analyze content. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Start with the basics page ... On the Choose the scope page ... On the Configure Settings page, select the policies | Fix: The automatic pre-check's missing words are documented on the already-cited Cloud Policy overview; the iOS reference documents the final setting. Include the omitted page heading: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content". Retain the iOS docs link, which shows the control's own setting. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
