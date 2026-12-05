---
title: "Microsoft Edge: Extended Stable channel for macOS devices"
slug: "microsoft-edge-extended-stable-channel-support-for-macos"
roadmapId: 577861
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Organisations that manage Macs can move Microsoft Edge to Extended Stable, with feature updates about every eight weeks instead of two. Nothing changes until an administrator sets the EdgeUpdater TargetChannel policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft Learn's channel overview describes Extended Stable as an enterprise release option for the Microsoft Edge Stable application and names no licence, plan or charge for it. Licensing for Extended Stable is not yet published."
audiences: ["m365-admin","service-owner","security"]
tags: ["microsoft-edge","macos","intune","release-channels"]
sources:
  - title: "Microsoft 365 Roadmap 577861"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577861"
    kind: "roadmap"
  - title: "Overview of the Microsoft Edge channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-channels"
    kind: "learn"
  - title: "Microsoft Edge - EdgeUpdater policies for macOS"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac"
    kind: "learn"
  - title: "Microsoft Edge for macOS switches from Microsoft AutoUpdate to EdgeUpdater"
    url: "https://learn.microsoft.com/deployedge/edge-learnmore-edgeupdater-for-macos"
    kind: "learn"
  - title: "Configure Microsoft Edge policy settings for macOS using a property list"
    url: "https://learn.microsoft.com/deployedge/configure-microsoft-edge-on-mac"
    kind: "learn"
  - title: "Add a property list file to macOS devices using Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    kind: "learn"
  - title: "Update macOSCustomAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Apply features and settings on your devices using device profiles in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/overview"
    kind: "learn"
videos: []
related: ["microsoft-edge-smarter-and-faster-update-application","microsoft-edge-security-update-alerts-in-the-edge-management-service","microsoft-edge-cross-platform-policies-in-the-edge-management-service"]
controls:
  - governs: "Which Edge update channel Macs follow, including Extended Stable"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Create > Basics > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta"
    note: "TargetChannel, set to Extended Stable (listed from EdgeUpdater 155.0.4271.0; not configured means stable), goes in the request body's configurationXml; bundleId com.microsoft.EdgeUpdater. Beta Intune API."
  - governs: "Default update behaviour for EdgeUpdater on Macs"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Create > Basics > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta"
    note: "UpdateDefault: 0 Always allow updates, 1 Automatic silent updates only, 2 Manual updates only, 3 Updates disabled; channels can override it. Set in configurationXml; bundleId com.microsoft.EdgeUpdater. Beta API."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-23T21:59:27"
changes:
  - date: "2026-12-05"
    note: "New briefing: Extended Stable for macOS, opted into through the EdgeUpdater TargetChannel policy already documented on Microsoft Learn."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 8 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed Windows-only no-downgrade and version-wait statements from the macOS text, noted that the per-channel Update policy override can override UpdateDefault, and narrowed the risk bullets to what Learn states."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: the API side of both controls is now the Microsoft Graph beta PATCH that updates the macOS preference file profile, and the Intune path now includes the Create and Basics steps."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-05"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "13efc8d2dedb0cd8ab43d817019aa3d6"
---

## What's changing

Organisations that manage macOS devices will be able to put Microsoft Edge on the Extended Stable channel. The roadmap item describes it as a slower 8-week major release cycle, compared with the two-week major release cycle for Stable.

Microsoft Learn describes Extended Stable as an enterprise release option for the Edge Stable application, not a separate browser. Feature updates arrive with every fourth Stable release, and between them devices stay on the same major version and receive security and critical fixes as needed. Opting in takes effect with the next Extended Stable release.

On macOS, the opt-in is the EdgeUpdater policy **TargetChannel** (Target Channel overrides): the channel overview says to enable it and set it to 'Extended Stable'. The EdgeUpdater policy reference lists Extended Stable as a choice for this policy from EdgeUpdater 155.0.4271.0 and later, and says that if the policy is not configured, Edge updates to the latest version for the stable channel.

The roadmap item is **In development**, with a target of **January CY2027**, for General Availability in the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn already documents the macOS opt-in, so the documentation is ahead of the roadmap status; whether Extended Stable builds reach Macs before the January target is not stated.

## Why it matters

This gives Mac fleets the same choice Windows fleets already have: test each Edge feature release for eight weeks instead of two before it reaches users. Teams that validate line-of-business web apps, extensions or browser policies on Macs can align their test cycle with Windows devices on Extended Stable.

If nobody acts, Macs stay on Stable: the TargetChannel policy, when not configured, keeps Edge on the stable channel. The trade-off for opting in is the longer feature-update cadence: Microsoft documents feature updates every fourth Stable release.

## Risk assessment

**Data exposure**
- The TargetChannel reference describes this as a choice of update channel.

**Security & identity**
- Microsoft states that Extended Stable receives security updates and critical fixes as needed, independent of the feature cadence, and follows the Chromium Extended Stable security patching model. The default for whether EdgeUpdater applies updates is a separate policy, UpdateDefault, where the value 3 means updates are never applied. Individual channels can override this default through the Update policy override policy.

**Autonomy & actions**
- TargetChannel selects the update channel; update behaviour is configured separately.

**Change & support**
- Helpdesk staff need to know which Macs are on Extended Stable when a user asks about a feature that Stable devices already have.

## Cost and licensing

- **Licence**: the channel overview on Microsoft Learn describes Extended Stable as an enterprise release option for the Edge Stable application and names no licence or plan. Licensing for Extended Stable is not yet published.
- **Meter**: no meter or charge is documented for the channel.
- **Indirect costs**: admin time to build and deploy the EdgeUpdater property list through Intune or another device management tool, and to test each Extended Stable release against line-of-business web apps.

## Scope

- **Devices**: macOS devices running Microsoft Edge that are updated by EdgeUpdater. The EdgeUpdater policy reference lists Extended Stable for TargetChannel from EdgeUpdater 155.0.4271.0 and later.
- **Who configures it**: the administrator who deploys property lists to Macs. Microsoft documents deployment through an Intune **Preference file** profile with **com.microsoft.EdgeUpdater** as the preference domain name, or as a Jamf **Custom Settings** payload.
- **Cloud**: the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Status**: In development, target January CY2027, General Availability.
- **Windows**: Extended Stable on Windows is set through the separate **Target Channel override** policy for Microsoft Edge Update and is outside this item.

## Governance guidance

### Before rollout
- Decide which Mac groups need the eight-week cadence, for example devices that run browser-dependent line-of-business apps.
- Check that those Macs run EdgeUpdater 155.0.4271.0 or later, the version the policy reference gives for Extended Stable in TargetChannel.
- Confirm that UpdateDefault on those Macs is not set to 3 (Updates disabled), since Extended Stable still depends on updates being applied.

### At rollout
- Deploy a com.microsoft.EdgeUpdater property list that enables TargetChannel with Extended Stable, through an Intune Preference file profile or a Jamf Custom Settings payload.
- Assign the profile to a pilot group first and record the Edge versions installed on those Macs.

### After rollout
- Track each Extended Stable feature release and schedule app testing against it.
- Tell helpdesk staff which device groups are on Extended Stable so they can explain features that reach Stable devices first.
- Remove the TargetChannel setting from groups that need features sooner.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Edge update channel Macs follow, including Extended Stable</strong><br><small class="controls__note">TargetChannel, set to Extended Stable (listed from EdgeUpdater 155.0.4271.0; not configured means stable), goes in the request body's configurationXml; bundleId com.microsoft.EdgeUpdater. Beta Intune API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Create › Basics › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default update behaviour for EdgeUpdater on Macs</strong><br><small class="controls__note">UpdateDefault: 0 Always allow updates, 1 Automatic silent updates only, 2 Manual updates only, 3 Updates disabled; channels can override it. Set in configurationXml; bundleId com.microsoft.EdgeUpdater. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Create › Basics › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows are delivered the same way: a property list in the **com.microsoft.EdgeUpdater** preference domain. Edge browser policies are deployed in a different preference domain, **com.microsoft.Edge**, so check that the update policies go into the EdgeUpdater profile.

TargetChannel picks the channel; UpdateDefault sets the default for whether and how EdgeUpdater applies the updates it finds. Individual channels can override this default through the Update policy override policy. Jamf customers upload the same plist as a Custom Settings payload.

The API side of both rows updates an existing macOS preference file profile, which Microsoft Graph holds as the macOSCustomAppConfiguration entity: the request body's configurationXml contains the policy XML and bundleId targets com.microsoft.EdgeUpdater. This is a beta Intune API, which Microsoft supports but says is subject to more frequent change, and the Microsoft Graph API for Intune requires an active Intune license for the tenant.

## Open questions

- Does the January CY2027 target mark when Extended Stable builds start reaching Macs, given that Learn already documents the macOS TargetChannel option? Watch the roadmap item and the Edge release notes for Stable and Extended Stable.
- Will Macs and Windows devices receive the same Extended Stable major version on the same dates? Watch the Edge release notes.
- Will the Edge management service in the Microsoft 365 admin center offer channel selection for macOS, so that Macs can be moved without a property list? Watch Message center and the Edge management service documentation.
- Will edge://settings/help on a Mac show Extended Stable as the channel name, as it does on Windows when EdgeUpdate applies the update? Watch the channel overview page.

<!-- rationale
risk: Low. Extended Stable is opt-in, and Microsoft states it still receives security updates and critical fixes as needed between its eight-week feature releases.
cost: Low. The cost shown by Microsoft's pages is admin time to deploy the policy and test each release; Microsoft Learn names no licence or charge for Extended Stable.
impact: Low. Only Macs whose administrators set the policy change channel; users on those Macs get new Edge features less often.
-->
