---
title: "Microsoft Intune: automated device enrollment without user affinity for Apple Vision Pro (visionOS) and Apple TV (tvOS)"
slug: "microsoft-intune-intune-suite-automated-device-enrollment-without-user-affinity-for-vision"
roadmapId: 468887
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune can enrol Apple Vision Pro and Apple TV through Apple Business or Apple School Manager as userless, corporate devices. It needs Intune Plan 2 and an enrollment policy per token; nothing enrols until an admin sets one up."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Microsoft Learn states that Microsoft Intune Plan 2 is required for tvOS and visionOS device management. Plan 2 is additive to Plan 1, and the Intune Suite includes Plan 2. For Apple Vision Pro, the specialty devices page says a required licence must be assigned to the users of these devices."
audiences: ["m365-admin","security","finops"]
tags: ["intune","intune-suite","automated-device-enrollment","ios","device-onboarding","licensing","intune-rbac","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 468887"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=468887"
    kind: "roadmap"
  - title: "Overview of Apple Automated Device Enrollment for Apple mobile"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/overview-automated-enrollment-apple"
    kind: "learn"
  - title: "Set up automated device enrollment for tvOS"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-tv-os"
    kind: "learn"
  - title: "Set up automated device enrollment for visionOS"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-vision-os"
    kind: "learn"
  - title: "Create device platform restrictions"
    url: "https://learn.microsoft.com/intune/device-enrollment/create-platform-restrictions"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Specialty device management"
    url: "https://learn.microsoft.com/intune/device-management/specialty-devices"
    kind: "learn"
  - title: "In development for Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/in-development"
    kind: "learn"
  - title: "What's new in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/"
    kind: "learn"
  - title: "depTvOSEnrollmentProfile resource type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-enrollment-deptvosenrollmentprofile?view=graph-rest-beta"
    kind: "docs"
  - title: "deviceEnrollmentPlatformRestrictionConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-onboarding-deviceenrollmentplatformrestrictionconfiguration?view=graph-rest-beta"
    kind: "docs"
  - title: "Which enrollment policy a token applies by default to devices synced from Apple (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-enrollment-enrollmentprofile-setdefaultprofile?view=graph-rest-beta"
    kind: "learn"
  - title: "Which enrolment permissions a custom Intune role grants, such as Enrollment programs create, update and assign profile (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which enrolment permissions a custom Intune role grants, such as Enrollment programs create, update and assign profile (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-new-enrollment-policies-experience-for-ios-ipados-ade","microsoft-intune-enrollment-time-grouping-for-ios-ipados-automated-device-enrollment","intune-rbac","licensing"]
controls:
  - governs: "Whether tvOS or visionOS devices may enrol in Intune at all"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Enrollment > Enrollment options > Device platform restriction > tvOS restrictions > Create restriction > Basics > Platform settings > MDM"
      docs: "https://learn.microsoft.com/intune/device-enrollment/create-platform-restrictions"
    api: null
    note: "Use the visionOS restrictions tab for Apple Vision Pro. Intune Administrator role required. The default policy applies to all user and userless enrollments until a higher-priority policy is assigned."
  - governs: "Whether device users can remove the management profile (Locked enrollment) in a tvOS or visionOS enrollment policy"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Enrollment > Apple mobile > Enrollment program tokens > token > Enrollment policies > Create policy > tvOS > Basics > Device group > Configuration settings > Locked enrollment"
      docs: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-tv-os"
    api: null
    note: "Scope is the enrollment program token. For Apple Vision Pro the visionOS article gives Create policies > visionOS. Changes apply only after a device is reset and reactivated."
  - governs: "Which enrollment policy a token applies by default to devices synced from Apple"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Enrollment > Apple mobile > Enrollment program tokens > token > Set Default Policy"
      docs: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-vision-os"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/depOnboardingSettings/{depOnboardingSettingId}/enrollmentProfiles/{enrollmentProfileId}/setDefaultProfile"
      docs: "https://learn.microsoft.com/graph/api/intune-enrollment-enrollmentprofile-setdefaultprofile?view=graph-rest-beta"
    note: "Scope is the enrollment program token. The Graph action is documented on the enrollmentProfile base type; the depTvOSEnrollmentProfile reference says that type supports no operations."
  - governs: "Which enrolment permissions a custom Intune role grants, such as Enrollment programs create, update and assign profile"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "The request body sets rolePermissions. The tvOS and visionOS articles require the Enrollment time device membership assignment permission to choose a device group."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-12-02"
    note: "New briefing: userless ADE for Apple Vision Pro and Apple TV, with the Plan 2 requirement, platform restriction, enrollment policy and default policy controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: the settings catalog configuration limit is now stated for tvOS only; the Autonomy & actions bullet and the configuration-profile checklist step were narrowed or removed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: the first Data exposure bullet now states only that Intune compliance policies aren't supported, without saying how access rules evaluate these devices."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 72
  unconfirmed: 1
  contradicted: 1
  attempts: 3
  hash: "438bae6dfc0cd58864ba64dd4e0d3f46"
---

## What's changing

Microsoft Intune adds automated device enrollment (ADE, Apple's zero-touch enrolment for corporate devices bought through Apple Business or Apple School Manager) for Apple Vision Pro headsets running visionOS and Apple TV devices running tvOS. Both platforms enrol **without user affinity**: no user is tied to the device, setup is completed through Apple Setup Assistant, and device-targeted policies are applied after enrollment.

An administrator creates a tvOS or visionOS enrollment policy under an enrollment program token. The policy sets **Locked enrollment** (which stops the management profile being removed), **Await final configuration** (which holds the device at the end of Setup Assistant while device configuration policies install; **Yes** is the default for new policies), the department name and phone shown during activation, and an optional static Microsoft Entra security group for enrollment time grouping. Learn lists the limits: compliance policies aren't supported, for tvOS only custom configuration profiles uploaded through the settings catalog are supported, and hardware inventory currently shows storage capacity as 0. Microsoft's in-development note says support will require tvOS 26 and later or visionOS 26 and later, and that enrolled devices will appear under **Apple mobile** alongside iOS and iPadOS devices.

The roadmap item is **In development**, with a target of February CY2026, for General Availability in Worldwide, GCC, GCC High and DoD. The sources disagree on status: Microsoft Learn already has setup articles for tvOS and visionOS ADE, and the What's new entry for service release 2607 (week of July 27, 2026) describes showing or hiding Setup Assistant screens for these enrollments, while the "In development for Microsoft Intune" page still says Intune "will be adding" the capability.

## Why it matters

This gives organisations with Apple Vision Pro or Apple TV fleets a supported, zero-touch way to bring them under Intune as corporate devices, instead of leaving them unmanaged. The trade-off is that these devices sit outside the usual compliance model: Learn states that compliance policies aren't supported and that, for tvOS, only custom configuration profiles uploaded through the settings catalog are supported.

Nothing enrols on its own. Learn states that a device synced from Apple that has no enrollment policy fails to enrol when someone turns it on, so the work for administrators is a licensing decision (Plan 2) and a deliberate policy per token. Learn advises wiping devices before enrollment, and changes to an enrollment policy take effect only after a device is reset and reactivated, so expect devices already set up to need a wipe.

## Risk assessment

**Data exposure**
- Intune compliance policies aren't supported on these devices. Confirm how your Conditional Access policies treat these devices before they reach corporate apps.
- The visionOS Setup Assistant reference lists an **Apple ID** screen that lets users sign in and use iCloud; the 2607 What's new entry says such screens are shown by default. A shared headset signed in to a personal Apple ID mixes personal and corporate use.

**Security & identity**
- Enrollment has no user affinity, so the device is not tied to a person in Intune. Learn states that enrolment fails if the default device platform restriction blocks tvOS or visionOS; the restriction is also the control that keeps the platform out (row 1).
- Leaving **Locked enrollment** at **No** lets a device user remove the management profile (row 2).

**Autonomy & actions**
- The feature adds an enrollment route.

**Change & support**
- Edits to an enrollment policy apply only after a factory reset and reactivation, and the admin centre currently reports storage capacity as 0 for these devices. Brief the service desk on both.

## Cost and licensing

**Licence.** The Apple ADE overview on Microsoft Learn states that Microsoft Intune Plan 2 is required for tvOS and visionOS device management, while Plan 1 is the minimum for iOS/iPadOS. The Intune licensing page describes Plan 2 as additive to Plan 1 and the Intune Suite as including Plan 2.

**Who needs it.** The specialty device management page says that for headsets and AR/VR devices, for example Apple Vision Pro, organisations must assign a required licence to the users of these devices. That page does not name Apple TV.

**Indirect costs.** Apple Business or Apple School Manager administration, an Apple MDM push certificate and an active ADE token, and admin time to build settings catalog profiles from custom configuration files.

## Scope

- **Devices:** new or wiped Apple Vision Pro and Apple TV devices added to Apple Business or Apple School Manager. Microsoft's in-development note says support will require tvOS 26 and later or visionOS 26 and later.
- **Tenant prerequisites:** access to Apple Business or Apple School Manager, an active Apple token (.p7m file), and an Apple MDM push certificate in Intune.
- **Licence:** Microsoft Intune Plan 2, or the Intune Suite, which includes it.
- **Roles:** creating device platform restrictions needs the Intune Administrator role; other built-in Intune roles have read-only access to them. Enrollment profile and token tasks map to the **Enrollment programs** permissions of an Intune role.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Out of scope:** user affinity and Intune compliance policies; for tvOS, configuration other than custom configuration profiles uploaded through the settings catalog.

## Governance guidance

### Before rollout
- Confirm that the users of Apple Vision Pro devices hold Microsoft Intune Plan 2 or the Intune Suite, as the specialty device management page requires.
- Check the default device platform restriction for the **tvOS restrictions** and **visionOS restrictions** tabs, and set **MDM** to **Allow** only where these devices should enrol (row 1).
- Grant enrolment work through a custom Intune role with only the **Enrollment programs** permissions needed (row 4).

### At rollout
- Create a tvOS or visionOS enrollment policy under the enrollment program token and set **Locked enrollment** to **Yes** for shared devices (row 2).
- Set that policy as the token's default so devices that sync from Apple enrol instead of failing (row 3).
- Wipe devices that were set up before the policy existed, so they enrol from an out-of-box state.

### After rollout
- Review the devices under **Apple mobile** in the Intune admin center and confirm each received its policies.
- Recheck the device platform restriction after any change to the default policy, since a block on tvOS or visionOS makes enrolment fail with Invalid Profile.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether tvOS or visionOS devices may enrol in Intune at all</strong><br><small>Tenant</small><br><small class="controls__note">Use the visionOS restrictions tab for Apple Vision Pro. Intune Administrator role required. The default policy applies to all user and userless enrollments until a higher-priority policy is assigned.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Enrollment › Enrollment options › Device platform restriction › tvOS restrictions › Create restriction › Basics › Platform settings › MDM <a href="https://learn.microsoft.com/intune/device-enrollment/create-platform-restrictions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether device users can remove the management profile (Locked enrollment) in a tvOS or visionOS enrollment policy</strong><br><small class="controls__note">Scope is the enrollment program token. For Apple Vision Pro the visionOS article gives Create policies &gt; visionOS. Changes apply only after a device is reset and reactivated.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Enrollment › Apple mobile › Enrollment program tokens › token › Enrollment policies › Create policy › tvOS › Basics › Device group › Configuration settings › Locked enrollment <a href="https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-tv-os" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which enrollment policy a token applies by default to devices synced from Apple</strong><br><small class="controls__note">Scope is the enrollment program token. The Graph action is documented on the enrollmentProfile base type; the depTvOSEnrollmentProfile reference says that type supports no operations.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Enrollment › Apple mobile › Enrollment program tokens › token › Set Default Policy <a href="https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-vision-os" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/depOnboardingSettings/{depOnboardingSettingId}/enrollmentProfiles/{enrollmentProfileId}/setDefaultProfile</code> <a href="https://learn.microsoft.com/graph/api/intune-enrollment-enrollmentprofile-setdefaultprofile?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which enrolment permissions a custom Intune role grants, such as Enrollment programs create, update and assign profile</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets rolePermissions. The tvOS and visionOS articles require the Enrollment time device membership assignment permission to choose a device group.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The device platform restriction decides whether these devices can enrol at all; the enrollment policy decides how they enrol. Learn warns that if the default **All Users** restriction blocks tvOS or visionOS, automated enrolment fails and the device shows as Invalid Profile; to keep personal devices out, block only personally owned devices. Only the Intune Administrator role can create, edit or reprioritise platform restrictions.

On the Graph side, the beta reference for platform restrictions lists no tvOS or visionOS platform type at the time of writing (December 2026). The depTvOSEnrollmentProfile reference says that type supports no operations and that the new entity is handled through device configuration (DCV2) Graph calls, without naming them; the setDefaultProfile action is documented on the enrollmentProfile base type, so test it against tvOS policies before scripting. In the visionOS wizard the menu reads **Create policies** rather than **Create policy**.

## Open questions

- Can Setup Assistant screens such as **Apple ID** be hidden for tvOS and visionOS? The setup articles list "Setup Assistant screens can't be configured in enrollment policies" as a limitation, while the 2607 What's new entry and the same articles' screen reference describe showing or hiding them. Watch the setup articles.
- Does Apple TV, like Apple Vision Pro, need a Plan 2 licence assigned to its users, given that the devices enrol without a user? Watch the specialty device management page.
- When will the roadmap status move from In development, given that the February CY2026 target has passed and Learn already documents the setup? Watch the roadmap item and Message center.
- Which Microsoft Graph calls create and assign tvOS and visionOS enrollment policies in the new **Enrollment policies** experience, and which setting carries **Locked enrollment**? Watch the Intune Graph beta reference.
- Will device platform restrictions for tvOS and visionOS gain OS version ranges, so that devices below tvOS 26 or visionOS 26 can be kept out? Watch the device platform restrictions article.

<!-- rationale
risk: Low. Devices enrol only after an administrator creates and assigns a tvOS or visionOS enrollment policy, and Intune compliance policies are not supported on these devices, so plan how they are kept away from corporate data.
cost: Medium. Microsoft Learn states that Microsoft Intune Plan 2 (an add-on to Plan 1, also included in the Intune Suite) is required for tvOS and visionOS device management.
impact: Low. Endpoint administrators and the people using a small fleet of shared headsets or Apple TVs notice; other users see no change.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls table / absence: An API for allowing or blocking tvOS and visionOS enrollment through platform restrictions is not yet documented. | Found: PATCH /deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfigurationId} ... visionOSRestriction ... Indicates restrictions for VisionOS platform. ... tvosRestriction ... Indicates restrictions for TvOS platform. | Fix: Replace controls[0].api null with kind graph, call 'PATCH /beta/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfigurationId}', and docs https://learn.microsoft.com/graph/api/intune-onboarding-deviceenrollmentplatformrestrictionsconfiguration-update?view=graph-rest-beta. Add to the note: 'For the default platform restrictions configuration, the request body sets platformBlocked within tvosRestriction or visionOSRestriction; true blocks enrollment and false allows it.' Cite that URL and https://learn.microsoft.com/graph/api/resources/intune-onboarding-deviceenrollmentplatformrestriction?view=graph-rest-1.0, which defines platformBlocked. | Source: https://learn.microsoft.com/graph/api/intune-onboarding-deviceenrollmentplatformrestrictionsconfiguration-update?view=graph-rest-beta
- [unsupported, blocker] controls[2].api; Governance controls table / command: POST /beta/deviceManagement/depOnboardingSettings/{depOnboardingSettingId}/enrollmentProfiles/{enrollmentProfileId}/setDefaultProfile is the automation counterpart for the new tvOS or visionOS default enrollment policy. | Found: Searched: site:learn.microsoft.com/graph setDefaultProfile tvOS; deviceManagementConfigurationPolicy enrollment tvOS. Read setDefaultProfile, enrollmentProfile and depTvOSEnrollmentProfile references; the action exists, but no passage ties it to the new tvOS/visionOS policies. | Fix: Set controls[2].api to null. Replace its note with 'Scope is the enrollment program token. The API for setting a tvOS or visionOS policy as the token default in the new Enrollment policies experience is not yet documented.' Remove the instruction to test the enrollmentProfile setDefaultProfile action against tvOS policies; its reference does not establish that applicability.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Open questions: OS version ranges / absence: The device platform restrictions article does not list tvOS or visionOS among platforms with an Allow min/max range setting. | Found: Allow min/max range (Android, Windows, iOS/iPadOS): Enter the minimum and maximum OS versions allowed to enroll. | Fix: Narrow the question to 'Will the admin center expose OS version ranges for tvOS and visionOS? The device platform restrictions article lists Allow min/max range only for Android, Windows and iOS/iPadOS, while the Graph beta default-restrictions resource includes osMinimumVersion and osMaximumVersion within tvosRestriction and visionOSRestriction.' Cite https://learn.microsoft.com/graph/api/resources/intune-onboarding-deviceenrollmentplatformrestrictionsconfiguration?view=graph-rest-beta; the broader question currently overlooks those documented API fields. | Source: https://learn.microsoft.com/intune/device-enrollment/create-platform-restrictions
-->
