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
videos: []
related: ["microsoft-edge-smarter-and-faster-update-application","microsoft-edge-security-update-alerts-in-the-edge-management-service","microsoft-edge-cross-platform-policies-in-the-edge-management-service"]
controls:
  - governs: "Which Edge update channel Macs follow, including Extended Stable"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "other"
      call: "EdgeUpdater policy TargetChannel (Target Channel overrides), enabled and set to Extended Stable"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac"
    note: "Preference domain com.microsoft.EdgeUpdater. Not configured means the stable channel. Extended Stable is listed from EdgeUpdater 155.0.4271.0 and later."
  - governs: "Whether and how EdgeUpdater applies Edge updates on Macs"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "other"
      call: "EdgeUpdater policy UpdateDefault (Update policy override default) set to 0, 1, 2 or 3"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac"
    note: "0 Always allow updates, 1 Automatic silent updates only, 2 Manual updates only, 3 Updates disabled. Preference domain com.microsoft.EdgeUpdater."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-23T21:59:27"
changes:
  - date: "2026-12-05"
    note: "New briefing: Extended Stable for macOS, opted into through the EdgeUpdater TargetChannel policy already documented on Microsoft Learn."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 8 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 33
  unconfirmed: 8
  contradicted: 1
  attempts: 1
  hash: "2c781fe56bbb8bdd60248a5af4f5ffdf"
---

## What's changing

Organisations that manage macOS devices will be able to put Microsoft Edge on the Extended Stable channel. The roadmap item describes it as a slower 8-week major release cycle, compared with the two-week major release cycle for Stable.

Microsoft Learn describes Extended Stable as an enterprise release option for the Edge Stable application, not a separate browser. Feature updates arrive with every fourth Stable release, and between them devices stay on the same major version and receive security and critical fixes as needed. Opting in takes effect with the next Extended Stable release. If a device already runs a Stable version newer than the latest Extended Stable release, Edge does not downgrade by default, and the device gets no feature updates until the next Extended Stable release; security and quality updates continue.

On macOS, the opt-in is the EdgeUpdater policy **TargetChannel** (Target Channel overrides): the channel overview says to enable it and set it to 'Extended Stable'. The EdgeUpdater policy reference lists Extended Stable as a choice for this policy from EdgeUpdater 155.0.4271.0 and later, and says that if the policy is not configured, Edge updates to the latest version for the stable channel.

The roadmap item is **In development**, with a target of **January CY2027**, for General Availability in the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn already documents the macOS opt-in, so the documentation is ahead of the roadmap status; whether Extended Stable builds reach Macs before the January target is not stated.

## Why it matters

This gives Mac fleets the same choice Windows fleets already have: test each Edge feature release for eight weeks instead of two before it reaches users. Teams that validate line-of-business web apps, extensions or browser policies on Macs can align their test cycle with Windows devices on Extended Stable.

If nobody acts, Macs stay on Stable: the TargetChannel policy, when not configured, keeps Edge on the stable channel. The trade-off for opting in is that new Edge features, including new admin policies and fixes that are not security or critical fixes, arrive later on those Macs.

## Risk assessment

**Data exposure**
- No change: the channel setting decides which Edge version a Mac installs and reads no new data.

**Security & identity**
- Microsoft states that Extended Stable receives security updates and critical fixes as needed, independent of the feature cadence, and follows the Chromium Extended Stable security patching model. Whether EdgeUpdater applies updates at all is a separate policy, UpdateDefault, where the value 3 means updates are never applied.
- New security policies and features ship with feature releases, so Macs on Extended Stable get them up to eight weeks later.

**Autonomy & actions**
- No change: the feature adds no automated action.

**Change & support**
- A Mac already on a Stable version newer than the latest Extended Stable release gets no feature updates until the next Extended Stable release, so a mixed fleet can sit on different versions for weeks after the policy lands.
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
- Assign the profile to a pilot group first and record which Macs are on Stable versions newer than the current Extended Stable release, as they wait for the next one.

### After rollout
- Track each Extended Stable feature release and schedule app testing against it.
- Tell helpdesk staff which device groups are on Extended Stable so they can explain features that reach Stable devices first.
- Remove the TargetChannel setting from groups that need features sooner; Edge does not downgrade by default, so plan for the version gap.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Edge update channel Macs follow, including Extended Stable</strong><br><small class="controls__note">Preference domain com.microsoft.EdgeUpdater. Not configured means the stable channel. Extended Stable is listed from EdgeUpdater 155.0.4271.0 and later.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>EdgeUpdater policy TargetChannel (Target Channel overrides), enabled and set to Extended Stable</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether and how EdgeUpdater applies Edge updates on Macs</strong><br><small class="controls__note">0 Always allow updates, 1 Automatic silent updates only, 2 Manual updates only, 3 Updates disabled. Preference domain com.microsoft.EdgeUpdater.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>EdgeUpdater policy UpdateDefault (Update policy override default) set to 0, 1, 2 or 3</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows are delivered the same way: a property list in the **com.microsoft.EdgeUpdater** preference domain. Edge browser policies are deployed in a different preference domain, **com.microsoft.Edge**, so check that the update policies go into the EdgeUpdater profile.

TargetChannel picks the channel; UpdateDefault decides whether and how EdgeUpdater applies the updates it finds. Jamf customers upload the same plist as a Custom Settings payload.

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

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; Governance guidance: After rollout / default: Edge on a Mac does not downgrade by default when moving to Extended Stable. | Found: Searched: 'Microsoft Edge macOS EdgeUpdater downgrade TargetChannel newer version Extended Stable'; opened channel overview and macOS EdgeUpdater policy reference. The no-downgrade passage is under Windows automatic updates; the macOS section does not state this default. | Fix: Remove 'Edge does not downgrade by default' from the macOS description and the After rollout bullet. The cited no-downgrade guidance is in the Windows automatic-updates section, not the macOS section.
- [unsupported, major] What's changing; Risk assessment: Change & support; Governance guidance: At rollout / behaviour: A Mac on a newer Stable version receives no feature updates until the next Extended Stable release. | Found: Searched: 'Microsoft Edge macOS Extended Stable downgrade newer Stable security quality updates'; read channel overview and EdgeUpdater policies for macOS. The newer-version waiting rule occurs in the Windows automatic-updates section, not in the macOS instructions. | Fix: Remove the newer-Stable-version waiting assertion from What's changing and Change & support. Replace the At rollout pilot bullet with 'Assign the profile to a pilot group first and record the Edge versions installed on those Macs.'
- [unsupported, major] What's changing / behaviour: Security and quality updates continue on a Mac whose installed Stable version is newer than the latest Extended Stable release. | Found: Searched: 'Microsoft Edge macOS Extended Stable downgrade newer Stable security quality updates'; read channel overview and macOS EdgeUpdater reference. 'Security and quality updates continue ... as applicable' is in the Windows automatic-updates note. | Fix: Remove the security-and-quality-update assertion about a Mac waiting on a newer Stable version. Keep the separately supported statement that Extended Stable receives security and critical fixes as needed between feature releases.
- [contradicted, blocker] controls[1].governs and note; Risk assessment: Security & identity; Governance controls / applicability: UpdateDefault decides whether and how EdgeUpdater applies updates on Macs without any qualification about overrides. | Found: Lets you specify the default behavior for all channels concerning the way EdgeUpdater handles available updates for Microsoft Edge. Can be overridden for individual channels by specifying the 'Update policy override' policy for those specific channels. | Fix: Change controls[1].governs to 'Default update behaviour for EdgeUpdater on Macs'. Add 'Individual channels can override this default through the Update policy override policy.' to its note and to the Security & identity and Governance controls statements about UpdateDefault. Source: https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac#updatedefault. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac
- [unsupported, major] Why it matters / behaviour: New admin policies and all fixes other than security or critical fixes arrive later on Extended Stable Macs. | Found: Searched: 'Microsoft Edge Extended Stable new security policies features delayed eight weeks'; read channel overview and release-note excerpts. Feature cadence is stated, but no general rule delays every new admin policy or every noncritical fix. | Fix: Replace the trade-off sentence with 'The trade-off for opting in is the longer feature-update cadence: Microsoft documents feature updates every fourth Stable release.' Source: https://learn.microsoft.com/deployedge/microsoft-edge-channels.
- [unsupported, major] Risk assessment: Security & identity / behaviour: New security policies and features ship with feature releases. | Found: Searched: 'Microsoft Edge Extended Stable new security policies features delayed eight weeks'; read channel overview, lifecycle and release-note excerpts. Some releases add security features, but no passage states this as the general delivery rule for security policies and features. | Fix: Remove 'New security policies and features ship with feature releases'. Retain the independently supported statement about security updates and critical fixes being delivered as needed.
- [unsupported, blocker] Risk assessment: Security & identity / date: Macs on Extended Stable get new security policies and features up to eight weeks later. | Found: Searched: 'Microsoft Edge Extended Stable new security policies features delayed eight weeks'; read channel overview, release schedule and release-note excerpts. An approximately eight-week release cadence is documented, not a maximum eight-week security-feature delivery delay. | Fix: Remove 'so Macs on Extended Stable get them up to eight weeks later'. No source read guarantees that maximum delay.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The channel setting reads no new data. | Found: Searched: 'Microsoft Edge Extended Stable channel setting data access automated actions privacy'; read channel overview, TargetChannel reference and privacy excerpts. They describe channel selection and existing telemetry, but do not state that this feature reads no new data. | Fix: Replace the Data exposure bullet with 'The TargetChannel reference describes this as a choice of update channel.' Source: https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac#targetchannel.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Extended Stable adds no automated action. | Found: Searched: 'Microsoft Edge Extended Stable channel setting data access automated actions privacy'; read channel overview and macOS EdgeUpdater references. They document update-channel selection, not an exhaustive statement that no automated action is added. | Fix: Replace the Autonomy & actions bullet with 'TargetChannel selects the update channel; update behaviour is configured separately.' Source: https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac.
-->
