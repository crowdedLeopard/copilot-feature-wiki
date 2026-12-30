---
title: "Outlook mobile: prepare for a meeting with Copilot chat in a single tap"
slug: "outlook-prepare-for-your-meeting-with-copilot-chat-in-outlook-mobile"
roadmapId: 516568
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android lets users with a Microsoft 365 Copilot licence prepare for a meeting with Copilot chat in one tap. No admin switch for this feature alone is documented; check licensing and tell mobile users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Comes with the Microsoft 365 Copilot licence: the roadmap item says the feature requires it, and Microsoft's Copilot release notes say Copilot meeting preparation in Outlook is only available for users with a Microsoft 365 Copilot licence."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","mobile","ios","android","m365-copilot","copilot-chat","licensing","cloud-policy"]
sources:
  - title: "Microsoft 365 Roadmap 516568"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516568"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office on iOS devices"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office on Android devices"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/android-privacy-controls"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot features are available in Outlook on iOS and Android (connected experiences that analyze content) (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["m365-copilot-meeting-prepare-from-up-next","outlook-prepare-with-copilot-from-a-meeting-invitation","cloud-policy","licensing","oversharing"]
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
    note: "Governs Copilot meeting preparation as a whole, not the Outlook mobile entry point alone. Needs at least License Administrator or User Administrator."
  - governs: "Whether Copilot features are available in Outlook on iOS and Android (connected experiences that analyze content)"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api: null
    note: "Also turns off Copilot in Excel, OneNote, PowerPoint and Word. Office Apps Administrator recommended."
  - governs: "Tenant or user switch for meeting preparation in Outlook mobile alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the Copilot settings page nor the Outlook for iOS and Android app configuration keys document such a switch at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-03T22:15:57"
changes:
  - date: "2026-12-07"
    note: "New briefing: single-tap Copilot meeting preparation in Outlook for iOS and Android, with the licence and Cloud Policy controls that govern it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 37
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "e2cc10b1396c91c43da12021e56a7cf0"
---

## What's changing

Outlook for iOS and Android lets users prepare for their meetings with Copilot chat in a single tap. The roadmap item says the feature requires a Microsoft 365 Copilot licence.

Microsoft Learn does not describe the single-tap entry point in Outlook mobile at the time of writing (December 2026), so what is known about it is the roadmap's description. Learn does describe Copilot meeting preparation in Outlook: the [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) say Copilot "prepares you for meetings within minutes by bringing real-time insights and summarizing relevant context, tasks, documents, and other resources", that users can chat with Copilot to prepare more deeply, and that meeting preparation is already available in Outlook on Mobile, among other platforms. Whether the single tap opens that same experience is not stated.

Microsoft has not stated whether the feature appears for licensed users without any admin action. The roadmap item lists it as Launched, in General Availability, with a target of January CY2026, on Android and iOS, for Worldwide (Standard Multi-Tenant).

## Why it matters

This is a quicker route into a Copilot capability that licensed users already have elsewhere in Outlook, now on the phone. Expect more Microsoft 365 Copilot users to ask Copilot about a meeting from their phone, shortly before it starts, where a summary is read on a small screen and in public places. The exposure is not new data access: Microsoft states that Copilot only surfaces organisational data to which each user has at least view permissions, so anything overshared on a site linked to a meeting can already reach that user through Copilot.

Microsoft has not stated what happens on arrival, and no source says behaviour changes for users without a Microsoft 365 Copilot licence. No admin setting for this feature alone is documented, so for most tenants the decision is about licensing and communication rather than configuration.

## Risk assessment

**Data exposure**
- Meeting preparation summarises context, tasks, documents and other resources for a meeting, according to Microsoft's release notes. Copilot surfaces only organisational data the user can at least view, so overshared meeting files can appear in a summary on a phone; the cover is existing permissions and oversharing work (see /concepts/oversharing/), not a setting on this feature.

**Security & identity**
- No change described: the roadmap item and the release notes describe no new sign-in, permission or connection for this feature.

**Autonomy & actions**
- The release notes describe meeting preparation as summarising and answering chat questions, and the roadmap item describes the user starting it with a tap. Neither describes Copilot acting on the user's behalf.

**Change & support**
- A new entry point in Outlook mobile will prompt questions, including from users without a Microsoft 365 Copilot licence. The documented controls (licence assignment and the connected-experiences policy) remove far more than this feature, so expect to answer questions rather than switch it off.

## Cost and licensing

**Licence.** The roadmap item states the feature requires a Microsoft 365 Copilot licence. The [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) say Copilot meeting preparation in Outlook, listed as available on Mobile, "is only available for users with a Microsoft 365 Copilot license". Licence assignment is the first row of the controls table.

**Meter.** The roadmap item and the release notes name the licence and no separate charge or meter for meeting preparation in Outlook mobile.

**Indirect costs.** Communication to licensed mobile users and service desk time for questions from unlicensed users.

## Scope

- **Users:** the roadmap item says the feature requires a Microsoft 365 Copilot licence.
- **Platforms:** Outlook on Android and iOS, as the roadmap item lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. GCC, GCC High and DoD are not listed on this item.
- **Roles:** assigning licences needs at least License Administrator or User Administrator. Office Apps Administrator is the recommended role for Cloud Policy, where the connected-experiences policy is set.
- **Status:** Launched, General Availability, target January CY2026.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center (Users > Active users), since the roadmap item says the feature requires it.
- Decide whether any group must not use Copilot in Outlook on iOS and Android at all; if so, plan a Cloud Policy configuration that turns off connected experiences that analyze content for that group, accepting that it also removes Copilot from Excel, OneNote, PowerPoint and Word.

### At rollout
- Tell licensed Outlook mobile users that Copilot chat can prepare them for a meeting, and that it draws only on content they can already open.
- Brief the service desk that the roadmap item ties the feature to a Microsoft 365 Copilot licence, so unlicensed users asking about it need a licence decision, not a fix.

### After rollout
- Check Cloud Policy priority in the Microsoft 365 Apps admin center (Policy Management > Reorder priority) if users sit in several groups with conflicting connected-experiences settings.
- Watch the Microsoft 365 Copilot release notes and Message center for a setting specific to meeting preparation in Outlook mobile.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that meeting preparation requires</strong><br><small>User</small><br><small class="controls__note">Governs Copilot meeting preparation as a whole, not the Outlook mobile entry point alone. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Outlook on iOS and Android (connected experiences that analyze content)</strong><br><small>User</small><br><small class="controls__note">Also turns off Copilot in Excel, OneNote, PowerPoint and Word. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or user switch for meeting preparation in Outlook mobile alone</strong><br><small>Tenant</small><br><small class="controls__note">Neither the Copilot settings page nor the Outlook for iOS and Android app configuration keys document such a switch at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting governs meeting preparation in Outlook mobile on its own. The Copilot settings page in the Microsoft 365 admin center lists none, and the Outlook for iOS and Android app configuration keys include none for Copilot, at the time of writing (December 2026).

The connected-experiences policy is broad: Microsoft says that turning off connected experiences that analyze content makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android. Privacy settings for Outlook for iOS can only be configured through Cloud Policy, and Office on Android devices needs Cloud Policy for these settings too. Cloud Policy applies to user objects that have a supported licence assigned; where a user is in several groups with conflicting settings, the policy configuration with the highest priority wins.

Roles: License Administrator or User Administrator for licence assignment; Office Apps Administrator (recommended) for Cloud Policy.

## Open questions

- Does the single-tap entry point appear for users without a Microsoft 365 Copilot licence, and if so what do they see? Watch the Outlook mobile release notes.
- Will Microsoft add a setting to turn off meeting preparation in Outlook mobile without turning off Copilot across the Office apps? Watch Message center and the Copilot settings page.
- Which items does meeting preparation draw on for a given meeting (invitation body, attachments, related email, files)? Watch the Microsoft 365 Copilot release notes.
- Does the single tap open the same meeting preparation experience Microsoft describes for other Outlook platforms?

<!-- rationale
risk: Low. Meeting preparation stays inside what each user can already open: Microsoft says Copilot only surfaces organisational data to which users have at least view permissions.
cost: Low. The roadmap item says the feature requires a Microsoft 365 Copilot licence, so it reaches users already licensed for Copilot; the cost the sources show is communication and service desk time.
impact: Medium. Noticed by users with a Microsoft 365 Copilot licence who use Outlook on iOS or Android, a specific group rather than most users.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / absence: Microsoft has not documented automation for the connected-experiences content-analysis control. | Found: Makes connected Office experiences that analyze content available or unavailable to users. `0` disables the setting; `1` enables the setting. ... For remediation and `applyOnce`, grant it the `CopilotPolicySettings.ReadWrite` delegated permission. | Fix: Replace the unqualified 'Not yet documented' API claim with 'Preview automation is documented for tenant-level policies only; automation for group-targeted policies is not documented.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. If retaining an API call in the existing row, use kind graph, call 'POST /beta/admin/configurationManagement/configurationMonitors', docs https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta. Its note must say: 'Preview, global service only. Set mode to applyOnce and status to active; baseline.resources contains resourceType microsoft.copilot.allowofficeexperiencesanalyzingcontent, resourceVersion 1 and properties.value "0" to disable or "1" to enable. Applies only to tenant-level policies and fails if this setting is configured in any group-level policy. Requires AI Administrator for the signed-in user, delegated ConfigurationMonitoring.ReadWrite.All for the caller, and delegated CopilotPolicySettings.ReadWrite for the TCM service principal.' Do not imply this API configures the row's group-targeted policy. | Source: https://learn.microsoft.com/graph/utcm-copilot-resources#allowofficeexperiencesanalyzingcontent-resource-type
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Cloud Policy creation reaches the content-analysis policy through Customization > Policy Management > Create > Choose the scope > Configure Settings. | Found: Under Customization, select Policy Management. ... On the Policy configurations page, select Create. ... On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: Use 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content' in controls[1].ui.path and the table. The omitted page headings and name-entry step are minor omissions; the setting label is confirmed by the already-cited https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] Governance controls: connected-experiences paragraph / applicability: The policy's Copilot availability effect applies on Windows, Mac, iOS and Android. | Found: This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add 'when running the most current version of these apps' to the sentence describing the policy's effect on Windows, Mac, iOS and Android. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] Governance guidance: After rollout / admin-path: Cloud Policy priority can be checked in the Apps admin center through Policy Management > Reorder priority. | Found: Under Customization, select Policy Management. ... To change the priority order for the policy configurations, select Reorder priority on the Policy configurations page. | Fix: If retained, use 'Customization > Policy Management > Policy configurations > Reorder priority'. Removing the priority-check bullet to resolve the missing-table-row finding also resolves this finding. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: Every control the governance checklist asks the administrator to check appears in the controls table. | Found: Checklist: 'Check Cloud Policy priority ... (Policy Management > Reorder priority)'. Table rows cover licence assignment, connected-experiences availability and the absent mobile-specific switch, not policy priority. | Fix: Remove the 'Check Cloud Policy priority' bullet from Governance guidance: After rollout. Keep the supported explanation of conflict resolution; do not add a control row.
-->
