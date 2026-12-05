---
title: "Outlook mobile: save attachments to SharePoint and search SharePoint files in the file picker"
slug: "outlook-improved-sharepoint-file-experience-in-file-picker-in-outlook-mobile-apps"
roadmapId: 570442
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android gains saving email attachments to a SharePoint library and searching SharePoint files when attaching. Release notes show it rolling out now; check what your Intune app protection policies allow."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Comes with Outlook for iOS and Android, which commercial users may use under the Microsoft 365 and Office 365 subscriptions the Outlook mobile FAQ lists. The release notes limit it to 'eligible accounts' without defining them."
audiences: ["m365-admin","security","service-owner","end-user"]
tags: ["outlook","mobile","sharepoint","intune-app-protection","microsoft-365-files"]
sources:
  - title: "Microsoft 365 Roadmap 570442"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570442"
    kind: "roadmap"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "iOS App Protection Policy Settings"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    kind: "learn"
  - title: "Android App Protection Policy Settings in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-android"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Whether Outlook for iOS may save copies of work data, and to which services (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-ios-app-multiple-managed-accounts","outlook-improved-pdf-preview-on-ios","outlook-purview-dlp-wait-on-send-support-for-outlook-mobile-apps"]
controls:
  - governs: "Whether Outlook for iOS may save copies of work data, and to which services"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Data protection > Data Transfer > Save copies of org data"
      docs: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-1.0"
    note: "Request body sets saveAsBlocked and allowedDataStorageLocations (oneDriveForBusiness, sharePoint, box, localStorage). Not stated whether the new save action counts as Save As."
  - governs: "Outlook mobile setting that turns off saving to SharePoint or SharePoint search in the file picker"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Outlook for iOS and Android app configuration key for either at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-09T22:04:35"
changes:
  - date: "2026-12-05"
    note: "New briefing: SharePoint save and file picker search in Outlook mobile, already listed in Android and iOS release notes, with the Intune app protection control for iOS."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 40
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "68466faa879dea022d92a832cc160137"
---

## What's changing

Outlook for iOS and Android gets two SharePoint actions: saving an email attachment straight to a SharePoint library, and searching SharePoint libraries and files from the file picker used to attach a file. The roadmap item puts it as "saving email attachments directly to SharePoint and searching across SharePoint sites for files from the file picker".

Microsoft Learn has no feature page for this beyond the [Release notes for Outlook mobile](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile), so what follows about behaviour comes from those notes and the roadmap. For Android, build 5.2642.0 (October 30, 2026) says "Users can save attachments directly to SharePoint", rolling out gradually, and that users can search SharePoint libraries and files when attaching; build 5.2645.0 (November 20, 2026) repeats the save feature for "eligible accounts", and build 5.2647.0 (December 4, 2026) adds SharePoint files to File Picker search. For iOS, build 5.2644.0 (November 13, 2026) says "An eligible account can save email attachments directly to a SharePoint library." The notes do not define which accounts are eligible.

The release notes present these as app feature updates rolling out gradually and mention no administrator step, so users get the options as the rollout reaches their app. The roadmap record still shows the item as In development, General Availability, targeted for October CY2026, for Worldwide (Standard Multi-Tenant) on Android and iOS. The record and the release notes disagree: the record says In development while the release notes list the feature in shipped builds.

## Why it matters

Saving an attachment to a SharePoint library copies email content out of one person's mailbox into a site, where everyone with access to that library can open it and where the site's sharing and retention settings apply instead of the mailbox's. Expect attachments, including ones from outside senders, to reach team sites directly from phones. Searching SharePoint in the file picker works the other way, making it quicker to send a site's files by email.

If nobody acts, users get the options as their Outlook mobile app updates. Tenants that already use Intune app protection policies to limit where Outlook for iOS saves copies of work data should check those policies now: the iOS settings page says the OneDrive for work or school choice also allows saving to SharePoint, so a policy that allows OneDrive saves may well allow this too.

## Risk assessment

**Data exposure**
- A saved attachment becomes a file in a SharePoint library; expect it to be visible to the library's members. Which libraries a user can pick is not described; confirm it follows the user's existing SharePoint permissions before telling users the feature is safe to use.
- On iOS, Intune's **Save copies of org data** setting governs Save As in Outlook; whether Outlook treats the new save-to-SharePoint action as Save As is not stated.

**Security & identity**
- The release notes name no new permission, sign-in or consent step for saving or searching.

**Autonomy & actions**
- No change: each save or search is started by the user.

**Change & support**
- The roadmap says In development while the release notes list shipped builds, so users may see the options before internal guidance exists. Expect questions from site owners about files that arrive from email, and from Android users whose app version differs from iOS colleagues'.

## Cost and licensing

**Licence.** The [Outlook for iOS and Android FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (for example Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 and E5), and that Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only users may use the app on devices with integrated screens of 10.1" diagonally or less. The feature arrives in that app. The release notes limit it to "eligible accounts"; which licences make an account eligible is not yet published.

**Meter.** The release notes and the roadmap item publish no separate price or meter for this feature.

**Indirect costs.** Saved attachments add files to SharePoint libraries, so site storage grows with use. Admin time goes on reviewing Intune app protection policies and briefing users and site owners. Scripting app protection policies through Microsoft Graph needs an active Intune licence for the tenant, according to the Graph reference.

## Scope

- **Users:** people using Outlook for iOS and Android with a work account the release notes call eligible; eligibility is not defined.
- **Platforms:** Android and iOS, as the roadmap record lists them. The release notes give SharePoint File Picker search updates for Android and the save feature for both.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability, target October CY2026, status In development on the roadmap.
- **Rollout:** through app store updates; the release notes say parts are rolling out gradually and may not be immediately available.
- **Roles:** Intune app protection policies are set in the Microsoft Intune admin center; the Graph update call needs the DeviceManagementApps.ReadWrite.All permission.

## Governance guidance

### Before rollout
- Check each iOS app protection policy that targets Outlook (Microsoft Intune admin center > Apps > Protection) for **Save copies of org data** and the services allowed under **Allow user to save copies to selected services**.
- Decide whether users may save email attachments into SharePoint libraries from phones, and record which policy setting reflects that decision.
- Test on an iOS and an Android device with your production policies to see whether a policy that blocks Save As also blocks saving an attachment to SharePoint.

### At rollout
- Tell users that saved attachments become files in the chosen library, visible to its members, and point them to the libraries intended for them.
- Brief SharePoint site owners that files may now arrive from Outlook mobile, so they watch libraries that hold sensitive content.

### After rollout
- Check the [Release notes for Outlook mobile](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile) for changes to the feature and for the iOS File Picker search update.
- Recheck your app protection policies when Microsoft updates the Android settings page's list of apps that support **Save copies of org data**.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for iOS may save copies of work data, and to which services</strong><br><small>User</small><br><small class="controls__note">Request body sets saveAsBlocked and allowedDataStorageLocations (oneDriveForBusiness, sharePoint, box, localStorage). Not stated whether the new save action counts as Save As.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Data protection › Data Transfer › Save copies of org data <a href="https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Outlook mobile setting that turns off saving to SharePoint or SharePoint search in the file picker</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Outlook for iOS and Android app configuration key for either at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The iOS app protection settings page lists Outlook among the apps that support **Save copies of org data** and says that, with it set to **Block**, users can save only to the services selected; it adds that the OneDrive for work or school choice covers OneDrive for work or school and SharePoint, while the SharePoint choice means on-premises SharePoint. Whether the new save-to-SharePoint action counts as Save As is not stated.
- The [Android settings page](https://learn.microsoft.com/intune/app-management/protection/ref-settings-android) lists Excel, OneNote, PowerPoint, Word and Microsoft Edge as supporting **Save copies of org data** and does not name Outlook, so on Android this setting is not documented as covering Outlook.
- Microsoft says app protection settings are enforced only when apps are used in the work context.
- The Graph call needs DeviceManagementApps.ReadWrite.All; the Graph page notes that the Intune API requires an active Intune licence for the tenant.
- [Set-OwaMailboxPolicy](https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management) storage-provider setting is documented for attachments in Outlook on the web, not for Outlook mobile.

## Open questions

- Which accounts and licences does Microsoft count as "eligible" for saving attachments to SharePoint? Watch the release notes and Message center.
- Does Intune's **Save copies of org data** setting block the new save-to-SharePoint action in Outlook for iOS, and will Outlook for Android honour it?
- Will Microsoft add an Outlook for iOS and Android app configuration key to turn off saving to SharePoint or SharePoint search in the file picker?
- Which SharePoint sites and libraries does the file picker search and offer as save destinations: only those the user can access, or followed sites too?
- When will the roadmap item move from In development to match the shipped Android and iOS builds?

<!-- rationale
risk: Medium. A user can copy an email attachment from a mailbox into a SharePoint library from a phone, so its audience becomes the library's members; Intune app protection covers saving on iOS, but Microsoft documents no Outlook-specific switch.
cost: Low. The feature comes with Outlook for iOS and Android under the subscriptions that already license the app, and Microsoft publishes no separate price or meter; the cost is admin review and user guidance.
impact: Medium. Outlook mobile users who handle attachments see new save and search options; nothing they already use changes, and site owners may see more files arrive from email.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Governance guidance: At rollout; rationale: risk / availability: Everyone with access to the library can open the saved attachment, and its audience becomes the library's members. | Found: When you assign unique permissions to sites, libraries, and items, those items no longer inherit permissions from their parent site. Limited Access doesn't grant any additional permissions to the user, so they can't see or access any other content. | Fix: Replace the unconditional library-access and library-members statements with 'Access to the saved file depends on its SharePoint permissions; library files inherit library permissions by default, but individual files can have unique permissions.' Cite https://learn.microsoft.com/sharepoint/understanding-permission-levels. Apply the same qualification in the risk rationale and rollout guidance. | Source: https://learn.microsoft.com/sharepoint/understanding-permission-levels
- [contradicted, blocker] Risk assessment: Data exposure; Governance controls; Governance guidance: Before rollout / applicability: Administrators can set the iOS Save copies of org data setting to Block and select the permitted saving services for Outlook. | Found: This setting is only configurable when the setting **Send org data to other apps** is set to **Policy managed apps**, **Policy managed apps with OS sharing** or **Policy managed apps with Open-In/Share filtering**. | Fix: Add to controls[0].note and the policy-check guidance: 'Save copies of org data is configurable only when Send org data to other apps is Policy managed apps, Policy managed apps with OS sharing, or Policy managed apps with Open-In/Share filtering. With All Apps it is Allow; with None it is Block with no allowed service locations.' Keep the qualification that enforcement of this new save action has not been documented. | Source: https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no autonomy change and every save or search is started by the user. | Found: Searched: 'Outlook mobile SharePoint save attachments file picker search feature documentation permissions eligible Save As'; read release notes and the roadmap. They describe user capabilities but do not establish previous autonomy or say every operation is user-initiated. | Fix: Replace 'No change: each save or search is started by the user.' with 'The roadmap describes users saving attachments and searching for files.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / applicability: The saved SharePoint file is subject to retention settings for its SharePoint location rather than mailbox-level retention. | Found: All files stored in SharePoint (and SharePoint Embedded) or OneDrive sites can be retained by applying a retention policy or retention label. | Fix: Replace the retention clause with 'The saved SharePoint file can be retained using retention policies or retention labels configured for SharePoint.' Cite https://learn.microsoft.com/purview/retention-policies-sharepoint, which is missing from the sources. | Source: https://learn.microsoft.com/purview/retention-policies-sharepoint
- [supported, minor] Cost and licensing: Indirect costs / cost: Adding saved attachments as SharePoint files consumes site storage. | Found: The report includes details about the total number of files that users store in SharePoint sites, how many files are actively used, and the storage consumed across all these sites. | Fix: Cite https://learn.microsoft.com/microsoft-365/admin/activity-reports/sharepoint-site-usage-ww?view=o365-worldwide for the site-storage statement; the page is missing from the sources. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/sharepoint-site-usage-ww?view=o365-worldwide
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The iOS saving control is reached in Microsoft Intune admin center through Apps > Protection > Create policy > iOS/iPadOS > Data protection > Data Transfer > Save copies of org data. | Found: ## Data protection ### Data Transfer **Save copies of org data** Choose **Block** to disable the use of the Save As option in this app. | Fix: The pre-check's missing Create policy text is resolved by the already-cited create-policy page. Include the omitted wizard pages: 'Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Data protection > Data Transfer > Save copies of org data'. The Apps page selects the targets, so this omission is not a blocker. Source: https://learn.microsoft.com/intune/app-management/protection/create-policy. | Source: https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios
- [unsupported, minor] rationale: impact / behaviour: Nothing Outlook mobile users already use changes. | Found: Searched: 'Outlook mobile SharePoint save attachments file picker search feature documentation permissions eligible Save As'; read the roadmap and release notes. They describe added and improved file-picker capabilities, without stating that every existing workflow is unchanged. | Fix: Remove 'nothing they already use changes' from the impact rationale. Keep the supported statement that attachment-handling users see new save and search options.
- [supported, minor] Governance guidance: Before rollout / admin-path: Microsoft Intune admin center > Apps > Protection is the starting place to inspect existing Outlook app protection policies. | Found: Select **Apps** > **Protection**. This selection opens the **Protection** details, where you create new policies and edit existing policies. In the **Protection** pane, select the policy you want to change. Select **Properties**. | Fix: Extend the existing-policy guidance to say: 'Under Apps > Protection, select the policy, select Properties, and select Edit next to Data protection to inspect Save copies of org data and Allow user to save copies to selected services.' Source: https://learn.microsoft.com/intune/app-management/protection/create-policy. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
-->
