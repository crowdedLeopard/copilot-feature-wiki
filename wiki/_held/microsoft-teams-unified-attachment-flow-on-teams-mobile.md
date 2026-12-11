---
title: "Microsoft Teams: one paperclip picker for attaching files and media on Android"
slug: "microsoft-teams-unified-attachment-flow-on-teams-mobile"
roadmapId: 488091
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams for Android users attach files and media from a single picker behind the paperclip icon in the compose overflow menu. Launched; no admin switch is documented, so update user guidance and check Intune app protection settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Teams chat. The Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU and lists Chat in every plan column; nothing specific to this picker is published."
audiences: ["m365-admin","security","change-adoption","end-user"]
tags: ["mobile","android","file-upload","onedrive","intune-app-protection","teams-files-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 488091"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488091"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Turn off Teams Native File Upload policy"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Android App Protection Policy Settings in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-android"
    kind: "learn"
  - title: "Update androidManagedAppProtection"
    url: "https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-1.0"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Tenant or per-user switch for the unified attach picker in Teams for Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the picker itself at the time of writing (December 2026)."
  - governs: "Whether Teams shows the option to upload content from OneDrive or SharePoint to chats and channels"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -NativeFileEntryPoints Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy"
    note: "Enabled by default. Can't be changed in the Teams admin center. Changes take up to 12 hours to reach clients. The page does not mention mobile clients."
  - governs: "Which apps managed Teams for Android accounts can receive data from"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > Android > Data protection > Receive data from other apps"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-1.0"
    note: "The request body sets allowedInboundDataTransferSources (allApps, managedApps, none). The Graph API for Intune requires an active Intune licence for the tenant."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-11"
    note: "New briefing on the unified attach picker in Teams for Android, with the Teams Files policy and Intune app protection controls that govern attachment sources."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 43
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "6b548352b0155ad0e6344430e9695a99"
---

## What's changing

Teams for Android gets one content picker for attaching anything to a message. According to the roadmap item, users attach files or media from the paperclip icon in the compose overflow menu, and the picker lets them attach content "from any source location".

Microsoft's Teams admin release notes list the change under July 03, 2025 as "One flow to attach them all: Simplifying content attach on Teams mobile", in the same words as the roadmap. Beyond that note, Microsoft Learn does not describe the picker, so what follows about its behaviour is the roadmap's description: which source locations it offers, and whether the earlier attach options remain, are not documented. Microsoft has not stated whether the picker can be switched off or what happens on arrival beyond users seeing the new flow.

The roadmap record shows the item as **Launched**, General Availability, with a target of June CY2025, for Worldwide, GCC, GCC High and DoD. The record lists Android as the only platform; the release note says "Teams mobile" without naming a platform.

## Why it matters

This is a user-interface change to something people do many times a day, so the main effect is on support: screenshots in mobile how-to guides and service desk scripts that show the old attach steps are now out of date for Android users. Microsoft has not stated whether the old menu remains alongside the picker, so plan for users asking where an option went.

The data question is which sources the picker reaches. "Any source location" is the roadmap's phrase, not a documented list. For managed accounts, the Intune app protection settings that Teams for Android supports, and the Teams Files policy where an organisation has turned off OneDrive and SharePoint upload in favour of a third-party store, are the existing controls to check against what users now see.

## Risk assessment

**Data exposure**
- The picker brings device files, photos and cloud files into Teams messages. Which sources it offers is not documented; for managed accounts, Intune's **Receive data from other apps** and **Open data into Org documents** settings, which Teams for Android supports, govern what data can come in (see the controls table).

**Security & identity**
- No change documented: the roadmap describes no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the user chooses each attachment and sends it.

**Change & support**
- Android users meet a changed compose menu and existing guides go out of date. Microsoft Learn documents no setting to turn the picker off or keep the previous menu at the time of writing (December 2026).
- Organisations that disabled **NativeFileEntryPoints** for a third-party storage provider should check what the picker shows on Android; the Files policy page does not mention mobile clients.

## Cost and licensing

**Licence.** The picker is part of Teams chat. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams "can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU" and lists Chat as available in Teams Business, Teams Enterprise, GCC, GCC High, DoD and Education plans. Nothing licence-specific to this picker is published.

**Meter.** Microsoft documents no meter for the picker.

**Indirect costs.** Admin and adoption time to update Android how-to material and to test attach behaviour against Intune app protection policies. Using the Microsoft Graph API for Intune to script those policies requires an active Intune licence for the tenant ([Update androidManagedAppProtection](https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-1.0)).

## Scope

- **Users:** Teams users on Android, per the roadmap record's platform list.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Status:** Launched, General Availability, target June CY2025; listed in the Teams admin release notes under July 03, 2025.
- **Roles:** the Teams Files policy is changed by the tenant administrator with Teams PowerShell; Intune app protection policies are created in the Microsoft Intune admin center.
- **Not documented:** iOS availability, the list of source locations, and any admin setting specific to the picker.

## Governance guidance

### Before rollout
- Update Android how-to guides and service desk scripts so attaching files and photos starts from the paperclip icon in the compose overflow menu.
- Check the **Receive data from other apps** setting in the Intune app protection policies that target Teams for Android, so you know which apps managed Teams accounts can take data from.
- Run Get-CsTeamsFilesPolicy -Identity Global to see whether NativeFileEntryPoints is disabled in your tenant before testing what the picker offers.

### At rollout
- Test attaching a cloud file, a camera photo and a file from device storage in Teams for Android on a device covered by your app protection policy, and record which sources the picker shows.
- Tell the service desk which sources users should see, so tickets about a missing option can be matched to the Intune or Files policy that hides it.

### After rollout
- Allow up to 12 hours after any Teams Files policy change before re-testing the picker, as the Files policy page advises.
- Re-test the picker when Microsoft updates the Teams admin release notes for mobile attach, and revise the user guides.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or per-user switch for the unified attach picker in Teams for Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the picker itself at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Teams shows the option to upload content from OneDrive or SharePoint to chats and channels</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Can't be changed in the Teams admin center. Changes take up to 12 hours to reach clients. The page does not mention mobile clients.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -NativeFileEntryPoints Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/turn-off-teams-native-file-upload-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps managed Teams for Android accounts can receive data from</strong><br><small>User</small><br><small class="controls__note">The request body sets allowedInboundDataTransferSources (allApps, managedApps, none). The Graph API for Intune requires an active Intune licence for the tenant.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › Android › Data protection › Receive data from other apps <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No setting for the picker itself is documented; the rows below are existing controls over the sources it draws on.

- The Teams Files policy cannot be changed in the Teams admin center; the tenant administrator sets it with Teams PowerShell, globally or through a named policy granted to users with Grant-CsTeamsFilesPolicy. Turning it off hides OneDrive and SharePoint access points in Teams, but does not affect the OneDrive app in the left navigation pane.
- On the same Intune **Data protection** page, **Open data into Org documents** can be set to **Block**, and **Allow users to open data from selected services** then limits sources to the services chosen (OneDrive, SharePoint Online, Camera, Photo Library). The Android settings reference lists Teams for Android 1416/1.0.0.2021173701 or later as supporting it, and it is configurable only when **Receive data from other apps** is set to **Policy managed apps**.
- App protection settings apply only in the work context, and a policy must be assigned to user groups to take effect.

## Open questions

- Does the Android picker honour the Teams Files policy's **NativeFileEntryPoints** setting, hiding OneDrive and SharePoint as sources when it is Disabled? Watch the Turn off Teams Native File Upload policy page.
- Which source locations does "any source location" cover: device storage, camera, OneDrive, SharePoint, third-party storage apps? Watch the Teams admin release notes and Teams end-user help.
- Is the same picker coming to Teams for iOS? The roadmap record lists Android only, while the release note says "Teams mobile".
- Will Microsoft offer a policy to keep the previous attach menu? Watch Message center and the Set-CsTeamsMessagingPolicy reference.

<!-- rationale
risk: Low. The roadmap describes a new way to attach content users could already send, not new data access, and Intune app protection settings that Teams for Android supports still decide which sources managed data can come from.
cost: Low. Chat is part of the Teams licence the user already holds and no separate licence or meter is published for the picker; the cost is updating mobile how-to guides and briefing the service desk.
impact: Medium. Every Teams user on Android who attaches files or photos meets a changed compose menu; desktop, web and, per the roadmap record, iOS users are not listed.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[2].ui / admin-path: The linked create-policy reference documents Apps > Protection > Create policy > Android > Data protection > Receive data from other apps in the Microsoft Intune admin center. | Found: Searched: read create-policy and ref-settings-android for the path and 'Receive data from other apps'. The creation page gives the route to Data protection but not the named setting; the Android settings reference documents that final control. | Fix: Keep the path, but replace controls[2].ui.docs with https://learn.microsoft.com/intune/app-management/protection/ref-settings-android#data-protection and update the rendered UI Learn link to the same URL. Keep create-policy in sources for the route into the wizard.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The unified picker brings device files, photos and cloud files into Teams messages. | Found: Searched: 'Teams Android attaching device files photos cloud files chat unified picker previous' and 'Teams mobile unified attach flow source locations old menu retained'; read the roadmap and Teams admin release note. Neither enumerates these picker sources. | Fix: Replace 'The picker brings device files, photos and cloud files into Teams messages.' with 'The roadmap describes attaching files or media from "any source location".' Keep the following statement that the offered sources are not documented.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The picker only changes how users attach content they could already send and does not introduce new data access. | Found: Searched: 'Teams Android attaching device files photos cloud files chat unified picker previous'; read the roadmap and Teams admin release note. They describe a new picker but make no before-and-after statement about reachable content or data access. | Fix: Replace the risk rationale with 'Low. The roadmap describes a user-driven attachment picker; Intune app protection settings support Teams for Android. The specific source locations the picker exposes are not documented.'
-->
