---
title: "Microsoft Teams on Android and iOS: Word, PowerPoint and Excel files open in a standardised preview"
slug: "microsoft-teams-standardized-preview-experience-for-word-powerpoint-and-excel-files"
roadmapId: 558679
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Android and iOS now opens Word, PowerPoint and Excel files in a standardised preview. It has launched for Teams mobile users. Microsoft documents no admin switch for it, so the work is telling users and the help desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Teams service description says all supported subscription plans are eligible for the Teams mobile apps. Microsoft publishes no licence requirement specific to this preview."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","mobile","android","ios","word","excel","powerpoint","intune-app-protection"]
sources:
  - title: "Microsoft 365 Roadmap item 558679"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558679"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage Collaboration Experiences in Teams for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile"
    kind: "learn"
  - title: "Set-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    kind: "learn"
  - title: "Create iosManagedAppProtection"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-teams-view-files-and-conversations-side-by-side","microsoft-intune-ios-app-multiple-managed-accounts"]
controls:
  - governs: "Tenant or policy switch for the standardised Office file preview in Teams mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no setting on either surface at the time of writing (December 2026). The roadmap item says files now open in the preview."
  - governs: "Data-protection restrictions on organisational data in the Teams for iOS and Android apps"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create Policy > platform > Apps > Select public apps > Microsoft Teams > Data Protection"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/iosManagedAppProtections"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    note: "Covers the Teams app as a whole, not this preview specifically. The Graph call creates an iOS policy and needs an active Intune licence for the tenant."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing on the standardised Word, PowerPoint and Excel preview in Teams for Android and iOS, launched with a June CY2026 target."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 33 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the cost rationale: time spent telling users and preparing the help desk is now described as a known indirect cost, not the only cost."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 46 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "2b42e21354070ec9bda3f33c9df9b06f"
---

## What's changing

Microsoft Teams on Android and iOS now opens Microsoft Word, Microsoft PowerPoint and Microsoft Excel files in what the roadmap item calls a standardized preview. Microsoft says the aim is faster performance, better reliability and a more consistent viewing experience.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so everything here about how it behaves comes from the roadmap description. That description says files "now open" in the new preview and mentions no setting or opt-in step. It does not say what the preview replaces, whether users can edit in it or hand the file to the Word, PowerPoint or Excel app, or how it handles protected files.

The roadmap record lists the item as Launched and in General Availability, with a target of June CY2026. It names Android and iOS as the platforms and Worldwide (Standard Multi-Tenant) as the only cloud. Microsoft has not supplied a Message Center post for this item.

## Why it matters

The change reaches Teams mobile users who open an Office file in Teams, with no admin action, because the roadmap describes it as how files now open. For most tenants the effect is a different viewer screen, not a change to who can reach which file. Expect help-desk questions from users who notice that Office files look or behave differently when opened in Teams on their phone or tablet.

Tenants that control mobile data with Intune app protection policies should check that their settings still behave as expected when a file is viewed inside Teams. Microsoft has not described how the preview works with those settings.

## Risk assessment

**Data exposure**
- The roadmap describes a change to how files are displayed. It describes no change to who can open them.
- Intune app protection policies can include Teams for iOS and Android (see the controls table). Microsoft has not documented how the preview treats individual settings such as saving a copy.

**Security & identity**
- No change described. The roadmap item says nothing about sign-in, identity or permissions.

**Autonomy & actions**
- No change described. The roadmap describes a viewer for files and no actions taken on them.

**Change & support**
- The change has launched and Microsoft documents no switch to turn it off or return to the previous behaviour. The only response available is to tell users and brief the help desk.
- Users' guides and training material that show how Office files open on Teams mobile may now be out of date.

## Cost and licensing

**Licence.** The [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says that all supported subscription plans are eligible for access to the Teams mobile apps. The preview is part of those apps. Microsoft publishes no licence requirement specific to this feature.

**Meter.** Microsoft publishes no meter or charge for this preview.

**Indirect costs.** Time to update user guidance and brief the help desk. Tenants that script Intune app protection policies through Microsoft Graph need an active Intune licence for the tenant, which the Graph reference names as a requirement for the Intune API.

## Scope

- **Users:** Teams users on Android and iOS who open Word, PowerPoint or Excel files from Teams.
- **Platforms:** Android and iOS, according to the roadmap record. Desktop and web are not listed.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only. It does not list GCC, GCC High or DoD.
- **Rollout:** the roadmap record lists the item as Launched (General Availability), with a target of June CY2026.
- **Prerequisites and roles:** Microsoft publishes no prerequisites or admin role for this preview.

## Governance guidance

### Before rollout
- Confirm with a test user on the current Teams for Android and Teams for iOS apps how Word, PowerPoint and Excel files now open from chats and channels.
- Check which Intune app protection policies target Microsoft Teams (Microsoft Intune admin center > Apps > Protection), so you know which data-protection settings apply to files viewed in Teams on mobile.

### At rollout
- Tell Teams mobile users that Office files now open in a new preview, and, once you have tested it, show them how to open a file in the Word, PowerPoint or Excel app from Teams if they need to.
- Brief the help desk so that tickets about Office files opening differently on Teams mobile are recognised as this change.
- Update internal guides and screenshots that show Office files opening in Teams on Android or iOS.

### After rollout
- Test that a file covered by your app protection policy, for example with saving copies of organisational data blocked, behaves as the policy intends when previewed in Teams.
- Check Message center and the Teams admin documentation for a setting or documentation for this preview, and update this guidance if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or policy switch for the standardised Office file preview in Teams mobile</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no setting on either surface at the time of writing (December 2026). The roadmap item says files now open in the preview.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Data-protection restrictions on organisational data in the Teams for iOS and Android apps</strong><br><small>App</small><br><small class="controls__note">Covers the Teams app as a whole, not this preview specifically. The Graph call creates an iOS policy and needs an active Intune licence for the tenant.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create Policy › platform › Apps › Select public apps › Microsoft Teams › Data Protection <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/iosManagedAppProtections</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no tenant, policy or user setting that turns the standardised preview on or off at the time of writing (December 2026). The Teams files policy (`Set-CsTeamsFilesPolicy`) covers storage entry points and file sharing with external users, not how Office files are previewed. The Intune app configuration page for Teams for iOS and Android lists no key for it.

Intune app protection policies are a general control. Their page says they define which apps are allowed and what actions those apps can take with the organisation's data, and Microsoft recommends including Teams in them. Microsoft has not documented how the preview handles each data-protection setting. Creating these policies needs access to the Microsoft Intune admin center. Using the Graph API needs an active Intune licence for the tenant and the DeviceManagementApps.ReadWrite.All permission.

## Open questions

- What did the standardised preview replace on Android and iOS? Is it the same viewer that Teams uses on desktop or web? Watch the Teams mobile documentation and Message center.
- Can users edit in the preview, or hand the file to the Word, PowerPoint or Excel app from it?
- How does the preview handle Intune app protection settings, such as blocking saved copies or restricting Open-in, and files protected with sensitivity labels or encryption?
- Does the preview work offline, and are there file size or format limits?
- Will Microsoft bring the preview to GCC, GCC High or DoD, which the roadmap record does not list?

<!-- rationale
risk: Low. The roadmap item describes a new way of showing Word, PowerPoint and Excel files that users already open in Teams mobile. It does not describe new access to data, and Intune app protection policies still cover Teams as an app.
cost: Low. Teams subscription plans include the mobile apps, and Microsoft publishes no separate licence or meter for this preview. Known indirect costs are the time spent telling users and preparing the help desk.
impact: Medium. Teams users on Android and iOS who open Word, PowerPoint or Excel files from Teams see a different viewer. Desktop and web users are outside the roadmap item.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: For most tenants the preview changes the viewer screen, not who can reach which file. | Found: Searched: Teams mobile Word PowerPoint Excel standardized preview permissions file access edit protected files. Read roadmap, Teams service description and returned file-access excerpts; none establishes unchanged file access for this preview. | Fix: Replace 'For most tenants the effect is a different viewer screen, not a change to who can reach which file.' with 'The roadmap describes a different file viewer; it does not describe a change to file access.'
- [unsupported, major] Risk assessment: Change & support / behaviour: Telling users and briefing the help desk is the only response available. | Found: Searched: "Teams" "standardized preview" "disable" "policy". Read configure-teams-mobile, Set-CsTeamsFilesPolicy and returned policy excerpts; none establishes communication as the only possible response. | Fix: Replace 'The only response available is to tell users and brief the help desk.' with 'Tell users and brief the help desk.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls table / command: POST /v1.0/deviceAppManagement/iosManagedAppProtections creates an iOS app protection policy with data-protection restrictions. | Found: POST https://graph.microsoft.com/v1.0/deviceAppManagement/iosManagedAppProtections ... saveAsBlocked ... Indicates whether users may use the "Save As" menu item to save a copy of protected files. | Fix: Append to controls[1].note and its rendered table note: 'The request body sets saveAsBlocked to control whether users can save a copy of protected files.' | Source: https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0
-->
