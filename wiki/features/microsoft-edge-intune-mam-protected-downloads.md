---
title: "Microsoft Edge: Intune MAM protected downloads save to a OneDrive folder"
slug: "microsoft-edge-intune-mam-protected-downloads"
roadmapId: 561551
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Where an Intune app protection policy for Edge on Windows sends org data only to OneDrive for Business, downloads in the Edge work profile go to Documents > Microsoft Edge > Downloads in the user's OneDrive. The redirect requires an app protection policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Edge MAM page lists Microsoft Intune and Microsoft Entra ID P1 or P2 (for Conditional Access) as the licensing prerequisites. No separate licence or charge for protected downloads is published."
audiences: ["m365-admin","security","end-user"]
tags: ["microsoft-edge","edge-for-business","intune-app-protection","onedrive","conditional-access","dlp","cross-tenant"]
sources:
  - title: "Microsoft 365 Roadmap 561551"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561551"
    kind: "roadmap"
  - title: "Configuring DLP Features in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    kind: "learn"
  - title: "Protect corporate data in Microsoft Edge using Intune App Protection (MAM)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam"
    kind: "learn"
  - title: "App Protection Policy Settings for Windows"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "windowsManagedAppDataTransferLevel enum type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-mam-windowsmanagedappdatatransferlevel?view=graph-rest-beta"
    kind: "docs"
  - title: "Whether Edge work-profile users can send org data, including downloads, outside the org context (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users must enrol their Edge work profile in Intune MAM before reaching corporate resources (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-edge-cross-tenant-support-using-intune-mam","microsoft-edge-protected-clipboard","conditional-access","endpoint-dlp","microsoft-edge-expanded-enforcement-controls-for-data-loss-prevention-connectors"]
controls:
  - governs: "Whether Edge work-profile downloads are redirected to the user's OneDrive for Business"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App protection policies > Create policy > Windows > Apps > Select apps > Microsoft Edge > Data protection > Allowed data destinations"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    api: null
    note: "Set Send org data to to Selected apps and Allowed data destinations to OneDrive for Business. The settings reference says this value requires Edge 158 or later."
  - governs: "Whether Edge work-profile users can send org data, including downloads, outside the org context"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App protection policies > Create policy > Windows > Apps > Select apps > Microsoft Edge > Data protection > Send org data to"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceAppManagement/windowsManagedAppProtections/{windowsManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta"
    note: "Default All destinations. No destinations blocks downloads in Edge. The request body sets allowedOutboundDataTransferDestinations (allApps or none)."
  - governs: "Which users must enrol their Edge work profile in Intune MAM before reaching corporate resources"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Conditional Access > Create new policy > Grant > Require App Protection policy"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam"
    api:
      kind: "graph"
      call: "POST /v1.0/identity/conditionalAccess/policies"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    note: "Needs Microsoft Entra ID P1 or P2. Require compliant device is not supported. The request body is a conditionalAccessPolicy object, with grantControls."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-07T23:01:01"
changes:
  - date: "2026-12-10"
    note: "New briefing: protected downloads save to a OneDrive folder, with the Intune and Conditional Access controls and the disputed Edge version requirement."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the claim that nothing changes if nobody acts (action now Prepare, as tenants already using the OneDrive destination see the new folder); noted the settings reference's No sources label; removed two checklist steps with no control row."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 57 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 63
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "584c6ea68587f3da0f1d611bff3a577c"
---

## What's changing

Protected downloads, the Intune app protection (MAM, mobile application management) control for the Microsoft Edge work profile on Windows, now saves downloaded files to the **Documents > Microsoft Edge > Downloads** folder in the user's OneDrive. Microsoft's Edge configuration page describes the effect: when users download files in Edge with the policy configured, the files are redirected to a OneDrive for Business folder at **My files > Documents > Microsoft Edge > Downloads**, a folder Microsoft says is managed by your tenant.

The redirect applies only where an admin has created a Windows app protection policy for Microsoft Edge that sets **Send org data to** to **Selected apps** and **Allowed data destinations** to **OneDrive for Business**. The Intune settings reference gives **All destinations** as the default for **Send org data to**. Microsoft's Edge DLP page says these MAM controls apply profile-wide, to every tab signed into the Edge work profile on the targeted device. Edge MAM on Windows needs a Conditional Access policy that requires an app protection policy, which triggers MAM enrolment of the Edge work profile without enrolling the device, including on devices managed by a different tenant.

The roadmap item is **Launched**, General Availability, with a target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud. Microsoft's Edge Stable channel release notes list the change under version 149.0.4022.80 (June 18, 2026) and again under version 150.0.4078.48 (July 2, 2026). The sources disagree on the version: the Intune settings reference for Windows says the **OneDrive for Business** destination requires Microsoft Edge version 158 or later.

## Why it matters

For organisations that let contractors, partners or staff on personal Windows devices reach Microsoft 365 through Edge, this gives a middle setting between allowing downloads to the local disk and blocking them: files arrive, but in the user's work OneDrive rather than on an unmanaged device. The settings reference says **No destinations** blocks file downloads in Edge, so the OneDrive option is the one to consider where blocking has been too disruptive.

Without a configured redirection policy, downloads are not redirected: protected downloads only take effect where an admin has configured the policy, and the setting's default is **All destinations**. Tenants that already use the OneDrive destination should expect users to look for downloads in that OneDrive folder and to raise support calls about where files went, and should check which Edge version their users run, given the version disagreement above.

## Risk assessment

**Data exposure**
- Downloaded org files go to the OneDrive folder **My files > Documents > Microsoft Edge > Downloads**, which Microsoft says is managed by your tenant, instead of to local storage. Confirm which OneDrive sharing and retention settings apply to that folder.
- Where **Receive data from** is set to **Selected apps** or **No destination or source**, Microsoft's Edge page says uploads are currently blocked; only **All sources** allows uploads. An Edge experience for uploads from OneDrive for Business under this policy is planned for early 2027; until then, restricting **Receive data from** blocks uploads outright. The Windows settings reference instead labels the blocking **Receive data from** option **No sources** ([App Protection Policy Settings for Windows](https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows)).

**Security & identity**
- The policy reaches the Edge work profile only after the user meets a Conditional Access policy that grants access with **Require App Protection policy** and enrols the profile in MAM. Microsoft's page lists "Require compliant device" as not supported, because users are blocked from MAM enrolment.
- If device-level Endpoint DLP is enabled, MAM policies cannot be applied to Edge work profiles on that device unless the managing tenant sets the MAMWithDeviceDLPEnabled policy.

**Autonomy & actions**
- No change: the feature acts only on downloads a user starts.

**Change & support**
- From Edge version 149, where a Microsoft Defender for Cloud Apps DLP policy and an Intune MAM policy both apply, the Defender for Cloud Apps policy takes precedence, so the OneDrive redirect may not be what users see.
- The release notes (versions 149 and 150) and the Intune settings reference (version 158 or later) give different Edge versions for the OneDrive destination; pilot on your users' current Edge build before relying on it.

## Cost and licensing

**Licence.** The Edge MAM page ([Protect corporate data in Microsoft Edge using Intune App Protection (MAM)](https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam)) lists Microsoft Intune, and Microsoft Entra ID P1 or P2 for Conditional Access, under licensing. Microsoft's Edge DLP configuration page frames this guidance for Microsoft 365 E3 customers and points Microsoft 365 E5 customers who want per-site rules to Microsoft Purview DLP.

**Meter.** No meter or separate charge for protected downloads is published.

**Indirect costs.** Admin time to build and test the Conditional Access and app protection policies, user communication about where downloads now land, and OneDrive storage used by redirected files.

## Scope

- **Users:** those in the groups assigned a Windows app protection policy for Microsoft Edge and targeted by the matching Conditional Access policy.
- **Platforms:** the roadmap record lists Web; Microsoft's Edge MAM page lists Windows 10/11 and Microsoft Edge for Business version 147 or later. The OneDrive destination's own version is disputed (149 or 150 in the release notes, 158 or later in the Intune settings reference).
- **Devices:** the Intune settings reference says Intune MAM on Windows supports unmanaged devices, and that the device must not be Microsoft Entra ID joined or MDM enrolled to any tenant, including the MAM user's tenant. The Edge MAM page says devices managed by a different tenant are supported and devices managed by the same tenant are not. The two pages disagree on cross-tenant managed devices.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record.

## Governance guidance

### Before rollout
- Decide, with the security team, whether Edge work-profile downloads on unmanaged Windows devices should be allowed, redirected to OneDrive or blocked.
- Check the Edge version your MAM users run against both published requirements (versions 149 and 150 in the release notes, 158 or later in the Intune settings reference).

### At rollout
- Create the Conditional Access policy that grants access with **Require App Protection policy** for the Browser client app on Windows.
- Create the Windows app protection policy for Microsoft Edge with **Send org data to** set to **Selected apps** and **Allowed data destinations** set to **OneDrive for Business**, assigned to the same user group.

### After rollout
- Tell users that work-profile downloads appear in OneDrive under **My files > Documents > Microsoft Edge > Downloads**.
- Test a download on a pilot device after each Edge update until Microsoft settles the version requirement.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge work-profile downloads are redirected to the user's OneDrive for Business</strong><br><small>User</small><br><small class="controls__note">Set Send org data to to Selected apps and Allowed data destinations to OneDrive for Business. The settings reference says this value requires Edge 158 or later.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App protection policies › Create policy › Windows › Apps › Select apps › Microsoft Edge › Data protection › Allowed data destinations <a href="https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Edge work-profile users can send org data, including downloads, outside the org context</strong><br><small>User</small><br><small class="controls__note">Default All destinations. No destinations blocks downloads in Edge. The request body sets allowedOutboundDataTransferDestinations (allApps or none).</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App protection policies › Create policy › Windows › Apps › Select apps › Microsoft Edge › Data protection › Send org data to <a href="https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceAppManagement/windowsManagedAppProtections/{windowsManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users must enrol their Edge work profile in Intune MAM before reaching corporate resources</strong><br><small>User</small><br><small class="controls__note">Needs Microsoft Entra ID P1 or P2. Require compliant device is not supported. The request body is a conditionalAccessPolicy object, with grantControls.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Conditional Access › Create new policy › Grant › Require App Protection policy <a href="https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/identity/conditionalAccess/policies</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The OneDrive redirect is set in the Intune admin center only. The Microsoft Graph beta reference for windowsManagedAppProtection lists allApps and none as the possible values of allowedOutboundDataTransferDestinations and documents no OneDrive for Business value at the time of writing (December 2026), so the Graph call can set allApps or none but not select OneDrive. The app protection policy has no effect until the Conditional Access policy enrols the user's Edge work profile in MAM, so assign both to the same group. Where device-level Endpoint DLP is on, the device's managing tenant must set MAMWithDeviceDLPEnabled before MAM applies.

## Open questions

- Which Edge version is required for the OneDrive for Business destination: 149 or 150, as the release notes state, or 158, as the Intune settings reference states? Watch the [App protection policy settings for Windows](https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows) page.
- When will Microsoft Graph accept a OneDrive for Business value for the Windows app protection policy's data destinations, so the setting can be scripted?
- Which Edge release will add uploads from OneDrive for Business, planned for early 2027?
- Are cross-tenant managed devices supported, given that the Edge MAM page and the Intune settings reference disagree?
- What does a user see if the download cannot be saved to OneDrive, for example when OneDrive is full?

<!-- rationale
risk: Low. Protected downloads apply only where an admin has assigned a Windows app protection policy whose Send org data to setting is restricted; the Intune default is All destinations, and the feature keeps downloaded org files in a tenant-managed OneDrive folder.
cost: Low. Microsoft's Edge MAM page lists Microsoft Intune, and Microsoft Entra ID P1 or P2 for Conditional Access, as the licensing; the direct cost is admin time to build the Conditional Access and app protection policies.
impact: Low. Only users in the groups an admin assigns a Windows app protection policy for Microsoft Edge notice it: their work-profile downloads appear in OneDrive rather than on the device.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts only on downloads a user starts. | Found: Searched: Microsoft Edge protected downloads Intune MAM user initiated automatic downloads only. Read Edge DLP Protected Downloads, Edge MAM and Stable archive passages; they describe downloads in Edge but do not require explicit user initiation for every download. | Fix: Replace 'No change: the feature acts only on downloads a user starts.' with 'With the policy configured, Edge redirects downloaded files to OneDrive for Business.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: The printed Intune path reaches Allowed data destinations for a Windows app protection policy targeting Microsoft Edge. | Found: Go to Apps > App protection policies, select Create policy, and choose Windows. On Basics, enter a policy name ... On Apps, select Select apps, choose Microsoft Edge ... On Data protection ... set Allowed data destinations | Fix: Use 'Apps > App protection policies > Create policy > Windows > Basics > Apps > Select apps > Microsoft Edge > Data protection > Allowed data destinations' in the front matter and rendered row. Basics only collects fields; the omission does not invalidate the route. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [supported, minor] controls[0].api; Governance controls; Open questions: Graph / absence: No documented automation call selects OneDrive for Business for this Windows protected-downloads configuration. | Found: Searched: windowsManagedAppProtection OneDrive API PowerShell; WindowsManagedAppDataTransferLocations OneDrive; allowedOutboundDataTransferDestinationApps oneDriveForBusiness. Read REST update, transfer enum and PowerShell update; no OneDrive value found. | Fix: Replace 'The OneDrive redirect is set in the Intune admin center only.' with 'The cited Microsoft Graph beta REST reference documents no OneDrive for Business destination value. The PowerShell SDK reference also exposes AllowedOutboundDataTransferDestinationApps but does not state a OneDrive value.' Cite https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementwindowsmanagedappprotection?view=graph-powershell-beta. Keep controls[0].api null: the SDK parameter alone does not document a call selecting OneDrive.
- [supported, minor] controls[1].ui; Governance controls: second row / admin-path: The printed Intune path reaches Send org data to for a Windows app protection policy targeting Microsoft Edge. | Found: Go to Apps > App protection policies, select Create policy, and choose Windows. On Basics, enter a policy name ... On Apps, select Select apps, choose Microsoft Edge ... On Data protection, set Send org data to | Fix: Use 'Apps > App protection policies > Create policy > Windows > Basics > Apps > Select apps > Microsoft Edge > Data protection > Send org data to' in the front matter and rendered row. Basics only collects fields. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [supported, minor] What's changing; Risk assessment: Security & identity; Governance controls / applicability: Conditional Access requiring app protection triggers Intune MAM enrolment of the Edge work profile. | Found: Microsoft Edge uses Microsoft Entra Conditional Access to require app protection when users access corporate resources. This requirement triggers Intune App Protection (MAM) enrollment for the Edge work profile | Fix: Add: 'Microsoft's general Conditional Access guide still labels Windows app protection support for Edge as preview, while its Windows MAM guidance calls App Protection Conditional Access generally available.' Cite https://learn.microsoft.com/entra/identity/conditional-access/policy-all-users-approved-app-or-app-protection and https://learn.microsoft.com/intune/app-management/protection/enable-mam-windows. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam
- [supported, minor] What's changing; Why it matters; Scope; Governance guidance; Open questions: Edge version / availability: The earlier folder-change announcements and the Edge 158 destination requirement are presented as competing version requirements. | Found: Version 158.0.4370.33: November 19, 2026 ... Configure Protected Downloads through Intune. Administrators can configure Protected Downloads for Microsoft Edge for Business through Windows app protection policies in Microsoft Intune. | Fix: Replace the disputed-minimum comparisons with: 'The archived release notes describe the downloads-folder change in versions 149 and 150. The version 158 release notes describe configuring Protected Downloads through Intune, and the Windows settings reference requires Edge 158 or later for the OneDrive for Business destination.' Remove advice and questions premised on the archive explicitly specifying a competing minimum; it does not. Keep the archive and Windows settings citations. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel
- [supported, minor] Scope: Platforms / availability: The Edge MAM page lists Windows 10/11 as supported platforms. | Found: Supported platforms / Windows 10/11 | Fix: Add: 'The Windows MAM guide says Windows 10 remains an allowed Intune version after end of support, but functionality is not guaranteed and can vary.' Cite https://learn.microsoft.com/intune/app-management/protection/enable-mam-windows. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam
-->
