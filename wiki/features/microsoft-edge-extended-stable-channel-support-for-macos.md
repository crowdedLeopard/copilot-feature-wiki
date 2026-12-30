---
title: "Microsoft Edge: Extended Stable channel for macOS devices"
slug: "microsoft-edge-extended-stable-channel-support-for-macos"
roadmapId: 577861
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Organisations that manage Macs can move Microsoft Edge to Extended Stable, with feature updates about every eight weeks instead of two, from Edge 160. Nothing changes until an administrator sets the EdgeUpdater TargetChannel policy."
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
  - title: "MC1596377: Microsoft Edge for macOS: Introducing Extended Stable channel support"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1596377"
    kind: "message-center"
  - title: "Overview of the Microsoft Edge channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-channels"
    kind: "learn"
  - title: "Microsoft Edge - EdgeUpdater policies for macOS"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac"
    kind: "learn"
  - title: "Microsoft Edge for macOS switches from Microsoft AutoUpdate to EdgeUpdater"
    url: "https://learn.microsoft.com/deployedge/edge-learnmore-edgeupdater-for-macos"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Add a property list file to macOS devices using Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    kind: "learn"
  - title: "Update macOSCustomAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-edge-validate-edge-builds-early-with-enterprise-preview","microsoft-edge-smarter-and-faster-update-application","microsoft-edge-cross-platform-policies-in-the-edge-management-service","microsoft-edge-security-update-alerts-in-the-edge-management-service"]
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
updated: "2026-12-17"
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
  - date: "2026-12-17"
    note: "Added Microsoft's notice MC1596377: macOS support starts with Edge 160, rollout from early to mid-January 2027, and the no-downgrade behaviour for Macs ahead of the current Extended Stable version."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 58 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 61 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 62 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 59
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "8e69590f43b4a0810c0a83fea42f2a04"
---

## What's changing

Organisations that manage macOS devices will be able to put Microsoft Edge on the Extended Stable channel. The roadmap item describes it as a slower 8-week major release cycle, compared with the two-week major release cycle for Stable. Microsoft's notice MC1596377 says support starts with Microsoft Edge version 160, and the Edge Beta 160 release notes say the same.

Microsoft Learn describes Extended Stable as an enterprise release option for the Edge Stable application, not a separate browser. Feature updates arrive with every fourth Stable release, and between them devices stay on the same major version and receive security and critical fixes as needed. On macOS, the opt-in is the EdgeUpdater policy **TargetChannel** (Target Channel overrides): the channel overview says to enable it and set it to 'Extended Stable'. The EdgeUpdater policy reference lists Extended Stable as a choice from EdgeUpdater 155.0.4271.0 and later, and says that if the policy is not configured, Edge updates to the latest version for the stable channel.

MC1596377 states that the switch takes effect when an update with a higher version number (major or minor) than the installed version becomes available on Extended Stable. By default Edge will not downgrade: a Mac running a Stable version newer than the latest Extended Stable release receives no feature updates until the next Extended Stable release, while security and quality updates continue as applicable.

The roadmap item is **In development**, with a target of **January CY2027**, for General Availability in the Worldwide (Standard Multi-Tenant) cloud. MC1596377 gives the rollout as beginning in early January 2027 and expected to complete by mid-January 2027, and says no administrator action is required before rollout.

## Why it matters

This gives Mac fleets the choice Windows fleets already have: test each Edge feature release over eight weeks instead of two before it reaches users. Teams that validate line-of-business web apps, extensions or browser policies on Macs can align their test cycle with Windows devices on Extended Stable.

If nobody acts, Macs stay on Stable: MC1596377 says administrators who want the channel opt in by configuring TargetChannel, and the policy reference says that without it Edge follows the stable channel. The trade-off for opting in is timing. A Mac that opts in while ahead of the current Extended Stable version waits for the next Extended Stable release before it gets new features.

## Risk assessment

**Data exposure**
- No change: TargetChannel chooses which Edge release a Mac installs and reaches no data.

**Security & identity**
- Microsoft states that Extended Stable receives security updates and critical fixes as needed, independent of the feature cadence, and follows the Chromium Extended Stable security patching model. Whether EdgeUpdater applies updates at all is a separate policy, UpdateDefault, where the value 3 means updates are never applied; individual channels can override that default through the Update policy override policy.

**Autonomy & actions**
- No change: TargetChannel selects the update channel and takes no action of its own; update behaviour is configured separately.

**Change & support**
- Intune does not validate the settings in a property list file, so a mistyped key or value in the EdgeUpdater plist is not caught by Intune. Test the file on a pilot group and check the Edge version those Macs report.
- Helpdesk staff need to know which Macs are on Extended Stable when a user asks about a feature that Stable devices already have.

## Cost and licensing

- **Licence**: the channel overview on Microsoft Learn describes Extended Stable as an enterprise release option for the Edge Stable application and names no licence or plan. Licensing for Extended Stable is not yet published.
- **Meter**: no meter or charge is documented for the channel.
- **Automation**: the Microsoft Graph API for Intune, used for the API side of the controls table, requires an active Intune licence for the tenant, according to its reference page.
- **Indirect costs**: admin time to build and deploy the EdgeUpdater property list through Intune or another device management tool, and to test each Extended Stable release against line-of-business web apps.

## Scope

- **Devices**: macOS devices running Microsoft Edge that are updated by EdgeUpdater. MC1596377 says support starts with Edge version 160; the policy reference lists Extended Stable for TargetChannel from EdgeUpdater 155.0.4271.0 and later.
- **Who configures it**: the administrator who deploys property lists to Macs. Microsoft documents deployment through an Intune **Preference file** profile with **com.microsoft.EdgeUpdater** as the preference domain name, or as a Jamf **Custom Settings** payload. Creating the Intune profile needs the **Policy and Profile Manager** built-in role, and the Mac must be enrolled and managed by Intune.
- **Cloud**: the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Status**: In development, target January CY2027, General Availability; MC1596377 gives a rollout from early January 2027 to mid-January 2027.
- **Windows**: Extended Stable on Windows is set through the separate **Target Channel override** policy for Microsoft Edge Update and is outside this item.

## Governance guidance

### Before rollout
- Decide which Mac groups need the eight-week cadence, for example devices that run browser-dependent line-of-business apps.
- Check that those Macs run EdgeUpdater 155.0.4271.0 or later, the version the policy reference gives for Extended Stable in TargetChannel.
- Confirm that UpdateDefault, and any per-channel Update policy override, is not set to 3 (Updates disabled) on those Macs, since Extended Stable still depends on updates being applied.

### At rollout
- Deploy a com.microsoft.EdgeUpdater property list that enables TargetChannel with Extended Stable, through an Intune Preference file profile or a Jamf Custom Settings payload, once Edge 160 support reaches your tenant.
- Assign the profile to a pilot group first and record the Edge versions installed on those Macs, noting any that are ahead of the current Extended Stable version and will wait for the next one.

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

Both rows are delivered the same way: a property list in the **com.microsoft.EdgeUpdater** preference domain, which Jamf customers upload as a Custom Settings payload. Intune treats property list files as device-wide and does not validate their contents.

TargetChannel picks the channel; UpdateDefault sets the default for whether and how EdgeUpdater applies the updates it finds, and individual channels can override it through the Update policy override policy.

The API side of both rows updates an existing macOS preference file profile, which Microsoft Graph holds as the macOSCustomAppConfiguration entity: the request body's configurationXml carries the policy XML and bundleId targets com.microsoft.EdgeUpdater. It is a beta Intune API, which Microsoft supports but says is subject to more frequent change, and it needs the DeviceManagementConfiguration.ReadWrite.All permission.

## Open questions

- Will Macs and Windows devices receive the same Extended Stable major version on the same dates once macOS support starts with Edge 160? Watch the Edge release notes for Stable and Extended Stable.
- For Macs already on a Stable version newer than the current Extended Stable release, will Microsoft document a way to start on a specific Extended Stable version, as the MSI rollback route does on Windows? Watch the channel overview page.
- Will the Edge management service in the Microsoft 365 admin center, or the Intune settings catalog, offer the EdgeUpdater TargetChannel setting for macOS, so that Macs can be moved without a custom property list? Watch Message center and the Edge management service documentation.
- Will edge://settings/help on a Mac show Extended Stable as the channel name, as it does on Windows when EdgeUpdate applies the update? Watch the channel overview page.

<!-- rationale
risk: Low. Extended Stable is opt-in through the TargetChannel policy, and Microsoft states it still receives security updates and critical fixes as needed between its eight-week feature releases.
cost: Low. The cost Microsoft's pages show is admin time to deploy the policy and test each release; licensing for Extended Stable is not yet published and no charge is documented for it.
impact: Low. Only Macs whose administrators set the policy change channel; users on those Macs get new Edge features less often.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: TargetChannel reaches no data. | Found: Searched: TargetChannel macOS data access actions policy; "TargetChannel" "data" "actions" macOS. Read the channel overview and macOS EdgeUpdater policy reference; neither states that TargetChannel accesses no data. | Fix: Replace the Data exposure bullet with 'TargetChannel chooses which Edge update channel a Mac follows.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: TargetChannel takes no action of its own. | Found: Searched: TargetChannel macOS data access actions policy; "TargetChannel" "data" "actions" macOS. Read the channel overview and macOS EdgeUpdater policy reference; neither states this blanket assurance. | Fix: Replace the Autonomy & actions bullet with 'TargetChannel selects the update channel; UpdateDefault configures how EdgeUpdater handles available updates.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist tells administrators to check the per-channel Update policy override, but the controls table has no row for it. | Found: Confirm that UpdateDefault, and any per-channel Update policy override, is not set to 3 (Updates disabled) ... Which Edge update channel Macs follow, including Extended Stable ... Default update behaviour for EdgeUpdater on Macs | Fix: In Before rollout, replace 'Confirm that UpdateDefault, and any per-channel Update policy override, is not set to 3 (Updates disabled) on those Macs' with 'Confirm that UpdateDefault is not set to 3 (Updates disabled) on those Macs'. Keep the explanatory prose about per-channel overrides.
-->
