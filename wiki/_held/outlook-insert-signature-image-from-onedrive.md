---
title: "Outlook for iOS and Android: insert a signature image from OneDrive"
slug: "outlook-insert-signature-image-from-onedrive"
roadmapId: 568079
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on iOS and Android is planned to let users pick an email signature image from OneDrive as well as the device photo library. No admin switch for it is documented; check how Intune app protection treats it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Outlook for iOS and Android FAQ says commercial users require an Office 365 or Microsoft 365 subscription to use the app, with some plans limited to devices with screens of 10.1 inches or less. Nothing specific to this feature is published."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","email-signatures","onedrive","ios","android","intune-app-protection","mobile"]
sources:
  - title: "Microsoft 365 Roadmap 568079"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568079"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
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
  - title: "Which storage services Outlook for iOS may open data from (existing control) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Which storage services Outlook for Android may open data from (existing control) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["outlook-insert-signature-into-calendar-events","outlook-data-loss-prevention-dlp-policy-tips-and-override-for-outlook-mobile","outlook-custom-mailtips"]
controls:
  - governs: "Tenant-wide switch for inserting signature images from OneDrive in Outlook mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this feature at the time of writing (December 2026)."
  - governs: "Which storage services Outlook for iOS may open data from (existing control)"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Data protection > Allow users to open data from selected services"
      docs: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-beta"
    note: "Services: OneDrive, SharePoint, Camera, Photo Library. Request body sets allowedDataIngestionLocations. Not documented as covering the signature picker."
  - governs: "Which storage services Outlook for Android may open data from (existing control)"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > Android > Data protection > Allow users to open data from selected services"
      docs: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-android"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-beta"
    note: "Services: OneDrive, SharePoint Online, Camera, Photo Library. Request body sets allowedDataIngestionLocations. Not documented as covering the signature picker."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-08-04T22:45:42"
changes:
  - date: "2026-12-09"
    note: "New briefing: roadmap plan for OneDrive signature images in Outlook for iOS and Android, with the Intune app protection settings to test against it."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 44 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "b6ecaf62bc560f757091fba876bcfe2b"
---

## What's changing

Outlook for iOS and Android is planned to let users insert an image into their email signature straight from OneDrive, as well as from the device's photo library. The roadmap item states: "Users can now insert images into their email signature directly from OneDrive, in addition to the device photo library."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said which OneDrive (work or personal) the picker opens, whether the image is copied into the signature or linked, or how the image is sent with each message.

The roadmap item lists the status as In development, with a target of August CY2026 for General Availability on Android and iOS in Worldwide (Standard Multi-Tenant). That target has passed at the time of writing (December 2026) while the status still reads In development, so expect the date to move.

## Why it matters

For most tenants this is a small convenience: a logo or banner kept in OneDrive can go into a mobile signature without first saving it to the phone. The roadmap describes an option users choose, and Microsoft Learn documents no admin setting for it at the time of writing (December 2026).

The service-owner angle is mobile data controls. Organisations that use Intune app protection policies to restrict which storage services Outlook may open data from should test whether those restrictions also apply to this new picker, because Microsoft has not documented how the picker interacts with them. Where brand rules require a central signature, expect users to build their own mobile signatures with images more often.

## Risk assessment

**Data exposure**
- The user picks an image from OneDrive and it becomes part of a signature that goes out with their mail, including to external recipients. An image chosen by mistake (a screenshot rather than a logo) can leave the organisation with every message that carries the signature. Intune app protection's **Allow users to open data from selected services** setting lists OneDrive and Photo Library as services it governs, but Microsoft has not said whether it applies to the signature image picker.

**Security & identity**
- Microsoft has not said which account the OneDrive picker signs in with; confirm in testing that it opens only the work account's OneDrive on managed devices.

**Autonomy & actions**
- No change: the feature acts only when a user picks an image.

**Change & support**
- Expect questions about images that look different on other devices or in recipients' mail clients, and about why a mobile signature differs from the desktop one.

## Cost and licensing

**Licence.** Microsoft's Outlook for iOS and Android FAQ says the app is free for consumer use, but commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (such as Microsoft 365 Apps for enterprise or Office 365 Enterprise E3), and that users with plans such as Office 365 Enterprise E1, Microsoft 365 Business Basic or an Exchange Online licence only may use the app on devices with integrated screens of 10.1 inches diagonally or less. This feature is part of that app, and no licence or charge specific to it is published.

**Meter.** None is documented for this feature.

**Indirect costs.** Time to test the feature against existing Intune app protection policies and to update signature guidance. If you script app protection changes, the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** commercial users of Outlook for iOS and Android with a licence that allows them to use the app (see Cost and licensing).
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud listed on the roadmap item.
- **Release phase:** General Availability, targeted for August CY2026; status In development.
- **Prerequisites and roles:** not stated. No admin role is involved in using the feature.

## Governance guidance

### Before rollout
- Check your Intune app protection policies for Outlook on iOS and Android for the **Allow users to open data from selected services** setting, and note whether OneDrive and Photo Library are selected.
- Decide whether your signature or branding guidance needs a line on which images users may put in a signature, and where the approved logo is kept in OneDrive.
- Prepare a test device enrolled in the same app protection policy as most users, so the picker can be tried as soon as it appears.

### At rollout
- Test inserting a signature image from OneDrive in Outlook for iOS and Outlook for Android under your app protection policy, and record whether the policy's service list is honoured.
- Confirm which OneDrive account the picker opens on a device with both a work and a personal account added.
- Tell help desk staff the feature exists and where users find it, so signature questions are not escalated as faults.

### After rollout
- Watch help desk tickets for signature images that display differently across devices or to external recipients.
- Re-check this page and the Outlook for iOS and Android documentation for an admin setting for signatures from OneDrive.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for inserting signature images from OneDrive in Outlook mobile</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which storage services Outlook for iOS may open data from (existing control)</strong><br><small>User</small><br><small class="controls__note">Services: OneDrive, SharePoint, Camera, Photo Library. Request body sets allowedDataIngestionLocations. Not documented as covering the signature picker.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Data protection › Allow users to open data from selected services <a href="https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which storage services Outlook for Android may open data from (existing control)</strong><br><small>User</small><br><small class="controls__note">Services: OneDrive, SharePoint Online, Camera, Photo Library. Request body sets allowedDataIngestionLocations. Not documented as covering the signature picker.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › Android › Data protection › Allow users to open data from selected services <a href="https://learn.microsoft.com/intune/app-management/protection/ref-settings-android" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting that turns this feature on or off at the time of writing (December 2026). The Outlook for iOS and Android app configuration settings include **Default app signature**, and its page describes it as deciding whether the app uses its default "Get Outlook for [OS]" signature when no custom signature is defined, adding that users can add their own signatures even when it is disabled.

The Intune app protection rows are existing controls, not controls over this feature. The iOS/iPadOS page says **Allow users to open data from selected services** is set when **Open data into Org documents** is **Block**, and is only configurable when **Receive data from other apps** is set to **Policy managed apps**; it also says the control is designed to work on data that is outside of the corporate container. Whether it governs the signature image picker is the thing to test. The Graph property that sets it, allowedDataIngestionLocations, is documented under the beta version.

## Open questions

- Does the Intune app protection setting **Allow users to open data from selected services** apply to the OneDrive signature image picker, and to the existing photo library option? Watch the Intune iOS and Android app protection settings pages.
- Which OneDrive does the picker open: the signed-in work account only, or any account added to Outlook?
- Is the image embedded in each message or linked to the file in OneDrive, and what do external recipients see if the file is moved or its sharing changes?
- Will Microsoft add an admin setting, such as an app configuration key, to disable signature images from OneDrive? Watch Message center and the Outlook for iOS and Android configuration page.
- What is the new target date, given that August CY2026 has passed with the item still In development?

<!-- rationale
risk: Low. The roadmap item describes a new place to pick a signature image from, the user's OneDrive, beside the device photo library that users can already use; it reaches no new data on its own.
cost: Low. The feature sits inside Outlook for iOS and Android, which commercial users already need a qualifying Office 365 or Microsoft 365 subscription to use; the only cost the sources show is time to test and communicate it.
impact: Low. Only users who edit their signature in Outlook on a phone or tablet and choose to add an image will notice it.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Scope: Prerequisites and roles / role: No admin role is involved in using the feature. | Found: Searched: 'Outlook OneDrive signature image account embedded prerequisites admin role'. Read roadmap, Outlook mobile FAQ and app configuration documentation. None explicitly establishes that this feature requires no administrator role. | Fix: Remove 'No admin role is involved in using the feature.' Retain the narrower absence: 'Feature-specific prerequisites and roles are not yet published.'
- [unsupported, blocker] Governance controls: paragraph beginning 'The Intune app protection rows' / applicability: The existing Intune app protection rows are not controls over this feature. | Found: Searched: 'Intune Outlook signature image picker Allow users to open data selected services'. Read both platform settings pages. Neither excludes signature images; their general controls do not establish this categorical non-applicability. | Fix: Replace 'The Intune app protection rows are existing controls, not controls over this feature.' with 'The Intune app protection rows are existing controls; their effect on the new signature image picker is not yet documented.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The iOS storage-services setting is reached through Apps > Protection > Create policy > iOS/iPadOS > Data protection. | Found: Select Apps > Protection. ... Select Create policy and select either iOS/iPadOS or Android. ... Select Next to display the Apps page. ... Select Next to display the Data protection page. | Fix: Expand controls[1].ui.path and its rendered counterpart to 'Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Data protection > Allow users to open data from selected services'. The cited settings page documents the final control; the already-cited create-policy page supplies the wizard route. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Android storage-services setting is reached through Apps > Protection > Create policy > Android > Data protection. | Found: Select Apps > Protection. ... Select Create policy and select either iOS/iPadOS or Android. ... Select Next to display the Apps page. ... Select Next to display the Data protection page. | Fix: Expand controls[2].ui.path and its rendered counterpart to 'Apps > Protection > Create policy > Android > Basics > Apps > Data protection > Allow users to open data from selected services'. The cited settings page documents the final control; the already-cited create-policy page supplies the wizard route. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
-->
