---
title: "Microsoft Intune: ACME enrolment certificates and managed device attestation for new iOS/iPadOS and macOS enrolments"
slug: "microsoft-intune-managed-device-attestation-for-ios-ipados-and-macos-device-enrollment-and"
roadmapId: 389857
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune plans GA of ACME certificates and managed device attestation for new Apple enrolments (ADE, device enrollment, Apple Configurator). Existing devices change only if re-enrolled; check OS versions and Apple Configurator exports."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS","Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The iOS/iPadOS ADE overview names Microsoft Intune Plan 1 as the minimum requirement for iOS/iPadOS device management and describes ACME as part of that enrolment type. No licence specific to managed device attestation is published."
audiences: ["m365-admin","security"]
tags: ["intune","ios","macos","automated-device-enrollment","device-onboarding","acme-certificates","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 389857"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=389857"
    kind: "roadmap"
  - title: "Overview of Apple Automated Device Enrollment for Apple mobile"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/overview-automated-enrollment-apple"
    kind: "learn"
  - title: "Overview of Apple Automated Device Enrollment for macOS"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/overview-automated-enrollment-macos"
    kind: "learn"
  - title: "Set up iOS/iPadOS device enrollment with Apple Configurator"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-configurator-ios"
    kind: "learn"
  - title: "Set up Intune enrollment for Apple corporate-owned userless devices"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-corporate-userless"
    kind: "learn"
  - title: "Overview of Apple device enrollment in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-enrollment/apple/personal-device-options-ios"
    kind: "learn"
  - title: "exportMobileConfig function"
    url: "https://learn.microsoft.com/graph/api/intune-enrollment-enrollmentprofile-exportmobileconfig?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-intune-windows-enrollment-attestation","microsoft-intune-new-enrollment-policies-experience-for-ios-ipados-ade","microsoft-intune-enrollment-time-grouping-for-ios-ipados-automated-device-enrollment","intune-rbac"]
controls:
  - governs: "Whether an Apple Configurator enrolment profile is exported as the SCEP or the ACME profile"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Device onboarding > Enrollment > Apple > Bulk Enrollment Methods > Apple Configurator > Profiles > profile > Export Profile"
      docs: "https://learn.microsoft.com/intune/device-enrollment/apple/setup-corporate-userless"
    api: null
    note: "When choosing the profile, the page says to choose either the SCEP or the ACME profile; it currently warns that downloading the ACME profile results in an error."
  - governs: "Tenant-wide switch for ACME or managed device attestation on Apple enrolments"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn describes ACME as applying when new devices enroll and names no admin setting for ADE or device enrollment."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-12-02"
    note: "New briefing: ACME certificates documented for new Apple enrolments, Apple Configurator ACME profile issues, and managed device attestation still known only from the roadmap."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 59
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "89e8beb434152fd8b3557796a70ed826"
---

## What's changing

Microsoft Intune plans to bring ACME (Automated Certificate Management Environment) and managed device attestation for eligible Apple devices to general availability. The roadmap item states that this covers new enrolments through device enrollment (bring your own device, BYOD), automated device enrollment (ADE) and Apple Configurator (AC2), on iOS/iPadOS and macOS.

Microsoft Learn already documents the ACME part. The overview pages for ADE (iOS/iPadOS and macOS), Apple Configurator and Apple device enrollment each say that when new devices enroll, the management profile from Intune receives an ACME certificate, which Microsoft describes as giving better protection than SCEP against unauthorised certificate issuance. Devices that are already enrolled do not get an ACME certificate unless they re-enroll. Learn does not yet describe managed device attestation for Apple devices, so what follows about attestation is the roadmap's description.

The roadmap item is **In development**, with a target of **March CY2026** for general availability, a date that has passed without the status changing. Learn, by contrast, documents ACME as supported on these enrolment types today. Neither source says when attestation itself will ship.

## Why it matters

Microsoft says ACME gives better protection than SCEP against unauthorised certificate issuance, and the roadmap adds managed device attestation on top. For a service owner the practical effects are at enrolment time: Learn gives ACME support as iOS 16.0, iPadOS 16.1 or macOS 13.1 or later, and Microsoft's Apple Configurator pages currently carry known problems with the ACME profile.

Microsoft has not stated whether managed device attestation will be on by default or need an administrator to enable it. Learn describes ACME as applying to new enrolments and documents no setting for it, except for Apple Configurator exports, where the administrator picks a SCEP or ACME profile. Expect the fleet to move to ACME only as devices are newly enrolled or re-enrolled.

## Risk assessment

**Data exposure**
- No new data access is described: Learn presents ACME as a change to how the management profile certificate is issued at enrolment.

**Security & identity**
- ACME is used for the management profile certificate on new enrolments, which Microsoft says gives better protection against unauthorised certificate issuance than SCEP. Devices enrolled earlier get an ACME certificate only if they re-enroll, so the protection reaches the fleet gradually.
- How Intune will act on a failed attestation is not described on Learn. See Open questions.

**Autonomy & actions**
- No new autonomous behaviour: as Learn describes it, ACME changes the certificate issued at enrolment.

**Change & support**
- Devices below iOS 16.0, iPadOS 16.1 or macOS 13.1 are outside the documented ACME support range; confirm how they enrol before relying on ACME for them.
- The userless Apple Configurator page warns that downloading the ACME profile is not supported at this time and results in an error, and lists a known limitation that the ACME profile can fail to install on iOS/iPadOS 16 or later. Staff preparing devices with Apple Configurator should expect these failures and use the SCEP profile, as the page advises (controls table, first row).
- For Apple Configurator, device serial numbers must be preloaded and assigned to the enrollment policy before the ACME certificate is exported, or direct enrolment fails.

## Cost and licensing

**Licence.** The [iOS/iPadOS ADE overview](https://learn.microsoft.com/intune/device-enrollment/apple/overview-automated-enrollment-apple) names Microsoft Intune Plan 1 as the minimum requirement for iOS/iPadOS device management, and lists ACME support as part of that enrolment type. A licence specific to managed device attestation is not yet published.

**Meter.** No meter is documented for ACME or attestation at the time of writing (December 2026).

**Indirect costs.** Admin time to check OS versions across the Apple fleet, to re-enrol devices if the organisation wants existing devices on ACME, and to work round the Apple Configurator ACME profile issues.

## Scope

- **Enrolment types (roadmap):** new enrolments through device enrollment (BYOD), ADE and Apple Configurator. Learn says already-enrolled devices get an ACME certificate only if they re-enroll.
- **Platforms:** iOS and Mac in the record. Learn gives ACME support as iOS 16.0 or later and iPadOS 16.1 or later (ADE, Apple Configurator, device enrollment) and macOS 13.1 or later (macOS ADE). The iOS/iPadOS ADE page also lists tvOS 26.0 and visionOS 26.0, which this roadmap item does not name.
- **Clouds (record):** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The Apple device enrollment page states that ACME for that enrolment type is also supported in GCC High tenants.
- **Prerequisites:** for ADE, an Apple MDM push certificate and an ADE token from Apple Business or Apple School Manager; for macOS ADE, also the MDM authority set to Intune.

## Governance guidance

### Before rollout
- Inventory Apple devices below iOS 16.0, iPadOS 16.1 or macOS 13.1 and plan OS updates before new enrolments.
- Decide whether existing devices should be re-enrolled to receive an ACME certificate, since Learn says they do not get one otherwise.
- Brief the staff who prepare devices with Apple Configurator on the documented ACME profile errors and on preloading serial numbers before export.

### At rollout
- Export the SCEP profile for Apple Configurator direct enrolments while the userless enrolment page carries its notice that downloading the ACME profile results in an error (controls table, first row).
- Watch the roadmap item and Message center for how managed device attestation is enabled and what it reports.

### After rollout
- Test a new ADE, device enrollment and Apple Configurator enrolment on a supported OS version and confirm the device enrols without certificate errors.
- Recheck the Apple Configurator pages for removal of the ACME profile notice before switching exports back to ACME.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Apple Configurator enrolment profile is exported as the SCEP or the ACME profile</strong><br><small class="controls__note">When choosing the profile, the page says to choose either the SCEP or the ACME profile; it currently warns that downloading the ACME profile results in an error.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Device onboarding › Enrollment › Apple › Bulk Enrollment Methods › Apple Configurator › Profiles › profile › Export Profile <a href="https://learn.microsoft.com/intune/device-enrollment/apple/setup-corporate-userless" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for ACME or managed device attestation on Apple enrolments</strong><br><small>Tenant</small><br><small class="controls__note">Learn describes ACME as applying when new devices enroll and names no admin setting for ADE or device enrollment.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents ACME as something new enrolments receive rather than as a setting; the one documented choice is the SCEP or ACME profile when exporting an Apple Configurator enrolment profile. The Microsoft Graph exportMobileConfig function, which exports an enrolment profile's mobile configuration, takes no request body and documents no choice between SCEP and ACME. For who can change enrolment profiles, see [Intune role-based access control](/concepts/intune-rbac/).

## Open questions

- Will managed device attestation be on by default for new Apple enrolments, or will an administrator enable it, and where? Watch Message center and the Intune What's new page.
- What does Intune do when attestation fails: block enrolment, flag the device, or report only?
- Will attestation results be available to compliance policies or Conditional Access, and under which setting?
- When will the Apple Configurator ACME profile download error be fixed, and will Microsoft announce it on the userless enrolment page?
- Does attestation raise the minimum OS versions beyond those Learn gives for ACME?

<!-- rationale
risk: Low. The change hardens the certificate that new Apple enrolments receive and adds no documented data access; Learn says already-enrolled devices get an ACME certificate only if they re-enroll.
cost: Low. The cost shown is admin time; the iOS/iPadOS ADE page names Microsoft Intune Plan 1 as the minimum for device management, and no separate licence for managed device attestation is published.
impact: Low. Intune administrators who enrol Apple devices, and staff who prepare devices with Apple Configurator, are the people who notice it.
-->
