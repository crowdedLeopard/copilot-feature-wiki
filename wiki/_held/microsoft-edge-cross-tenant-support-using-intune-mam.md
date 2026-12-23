---
title: "Microsoft Edge: Intune app protection (MAM) for Edge work profiles on devices managed by another tenant"
slug: "microsoft-edge-cross-tenant-support-using-intune-mam"
roadmapId: 557187
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge for Business on Windows can now take your tenant's Intune app protection policies in its work profile, even on a device another organisation manages. Nothing applies until an admin sets up Conditional Access and an app protection policy."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Edge page lists Microsoft Intune and Microsoft Entra ID P1 or P2 (for Conditional Access) as the licensing prerequisites. No separate price for this feature is published."
audiences: ["m365-admin","security","compliance"]
tags: ["microsoft-edge","edge-for-business","intune-app-protection","intune","cross-tenant","conditional-access","watermarking","dlp","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap 557187"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557187"
    kind: "roadmap"
  - title: "Protect corporate data in Microsoft Edge using Intune App Protection (MAM)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam"
    kind: "learn"
  - title: "Configuring DLP Features in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Whether browser access on Windows requires app protection, which triggers MAM enrolment of the Edge work profile (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    kind: "learn"
  - title: "How far cut, copy and paste can reach from the Edge work profile (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether MAM enrolment is allowed on a managed device that has Purview DLP configured (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/mamwithdevicedlpenabled"
    kind: "learn"
videos: []
related: ["microsoft-edge-watermarking-protection","conditional-access","endpoint-dlp"]
controls:
  - governs: "Whether browser access on Windows requires app protection, which triggers MAM enrolment of the Edge work profile"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Conditional Access > Create new policy > Grant > Require App Protection policy"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam"
    api:
      kind: "graph"
      call: "POST /v1.0/identity/conditionalAccess/policies"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    note: "The request body sets grantControls. Microsoft says same-tenant managed devices are not supported with this configuration and Require compliant device blocks MAM enrolment."
  - governs: "How far cut, copy and paste can reach from the Edge work profile"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App Protection Policies > Windows > policy > Data Protection"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceAppManagement/windowsManagedAppProtections/{windowsManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta"
    note: "The request body sets allowedOutboundClipboardSharingLevel. Any blocking value also turns on screenshot prevention and Developer Tools protection."
  - governs: "Whether Edge downloads are redirected to OneDrive for Business"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App protection policies > Create policy > Windows > Apps > Select apps > Microsoft Edge > Data protection > Send org data to"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    api: null
    note: "Set Selected apps and Allowed data destinations to OneDrive for Business. The Graph beta reference documents only allApps and none for allowedOutboundDataTransferDestinations; no documented value selects OneDrive for Business."
  - governs: "Whether MAM-managed Edge work profiles show a watermark"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Customization Settings > Security Settings > Watermarking"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    api: null
    note: "Use a Cloud policy for Windows 10+. Needs at least one Intune app protection policy as well. Requires the Microsoft Edge Administrator role."
  - governs: "Whether MAM enrolment is allowed on a managed device that has Purview DLP configured"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Manageability > Allow MAM enrollment when managed device has Purview DLP policy configured"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/mamwithdevicedlpenabled"
    api:
      kind: "other"
      call: "Registry value MAMWithDeviceDLPEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/mamwithdevicedlpenabled"
    note: "Set by the tenant that manages the device, not the tenant applying MAM. Configurable through Intune from Edge 148. Requires a browser restart."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-09"
roadmapModified: "2026-04-27T23:15:13"
changes:
  - date: "2026-12-01"
    note: "New briefing: Intune app protection for Edge work profiles on devices managed by another tenant, with its Conditional Access, Intune, watermarking and Endpoint DLP bypass controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the download-redirection control: Microsoft Graph documents no value that selects OneDrive for Business, so its API side is now Not yet documented; removed an unsupported Defender for Cloud Apps checklist step."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 73 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 73 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 72 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 75 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 80 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the Edge management service's GCC availability (public preview for GCC customers) and reworded the Autonomy & actions bullet to what the feature enforces."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-23"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 78
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "ece3a92f2b61a72222d883309635c1ba"
---

## What's changing

Edge for Business on Windows can now receive your tenant's Intune App Protection (MAM, mobile application management) policies in its work profile, including when the device is managed by a different tenant. Microsoft names contractors, partners and mergers as the cases it is meant for. The protections are applied to the Edge work profile without enrolling the device.

It works in three parts, according to Microsoft's Edge documentation. A Microsoft Entra Conditional Access policy requires app protection when users reach corporate resources from a browser on Windows. That requirement triggers MAM enrolment of the Edge work profile: the user hits a Conditional Access block, follows the prompt to switch Edge profile, signs in and answers **Yes** to a dialog prompt. After that, Edge starts receiving MAM policies automatically. An Intune App Protection policy for Windows that targets Microsoft Edge then decides what is enforced: protected clipboard, protected downloads (files are redirected to **My files > Documents > Microsoft Edge > Downloads** in OneDrive for Business), screenshot prevention and Developer Tools protection. Watermarking is set separately in the Edge management service. Microsoft says the controls apply profile-wide to every tab signed into the work profile, while personal browsing is unaffected.

The roadmap item is **Launched**, with a preview target of February CY2026 and general availability in April CY2026, Worldwide (Standard Multi-Tenant) only. The Edge Beta release notes for version 147 (March 20, 2026) described the feature as in public preview, and the Stable release notes list it in version 147.0.3912.86 (April 24, 2026). The roadmap lists the platform as Web; the Learn page lists Windows 10/11 and Microsoft Edge for Business version 147 or later.

## Why it matters

This feature lets a tenant hold its own data boundary inside the Edge work profile on a Windows device that another organisation manages, without enrolling that device. It matters most for external staff who reach SharePoint and internal sites from equipment you do not manage.

Nothing changes unless an administrator builds the Conditional Access and app protection policies. The care needed is in the Conditional Access policy: Microsoft states that devices managed by the same tenant are not supported with this configuration and that users there cannot reach the protected data, so a policy scoped too widely will lock out your own staff on your own managed PCs. Scope it to the external users it is meant for.

## Risk assessment

**Data exposure**
- Downloads made in the protected work profile are redirected to a OneDrive for Business folder that Microsoft says is managed by your tenant, so files stay in your tenant rather than on the other organisation's device. Set through **Send org data to** in the app protection policy.
- Uploads can break: Microsoft notes that setting **Receive data from** to **Selected apps** or **No destination or source** currently blocks uploads, and only **All sources** allows them. Support for uploads from OneDrive for Business is planned for early 2027.

**Security & identity**
- Enforcement depends on a Conditional Access policy whose grant is **Require App Protection policy**. Microsoft lists **Require compliant device** as not supported: users are blocked from MAM enrolment.
- On a device where device-level Endpoint DLP is enabled, MAM policies cannot be applied to the Edge work profile unless the `MAMWithDeviceDLPEnabled` policy is enabled, and Microsoft says that policy must be set by the tenant that manages the device, not by yours.
- From Edge version 149, when a Microsoft Defender for Cloud Apps DLP policy and an Intune MAM policy both apply, the Defender for Cloud Apps policy takes precedence.

**Autonomy & actions**
- The feature enforces configured data-protection restrictions in the browser.

**Change & support**
- Targeted users see a Conditional Access block on first access and must switch profile and accept the prompt, which will generate help-desk calls from external staff unless they are told beforehand.
- Screenshot and DevTools protection come on automatically when the clipboard setting is anything other than all destinations and sources, which can surprise users who were only expecting copy and paste limits.

## Cost and licensing

Microsoft's page [Protect corporate data in Microsoft Edge using Intune App Protection (MAM)](https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam) lists the licensing prerequisites as **Microsoft Intune** and **Microsoft Entra ID P1 or P2** (for Conditional Access). The companion page [Configuring DLP Features in Microsoft Edge](https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features) says its guidance applies to Microsoft 365 E3 customers using Intune MAM, and points Microsoft 365 E5 customers who want per-site or per-app boundaries to Microsoft Purview DLP instead.

The Edge page publishes no price or meter specific to this feature. The page does not say whether external users need these licences assigned in your tenant; see Open questions. Indirect costs are admin time to build and scope the policies, communication to external users, and the OneDrive for Business storage that redirected downloads will occupy.

## Scope

- **Users:** the users or groups you target with the Conditional Access policy and the app protection policy; Microsoft says to assign both to the same group.
- **Devices:** Windows 10/11 devices managed by a different tenant, or unmanaged. Devices managed by the same tenant are not supported with this Conditional Access configuration.
- **Browser:** Microsoft Edge for Business version 147 or later; the `MAMWithDeviceDLPEnabled` bypass is configurable through Intune from version 148, and through Group Policy or the registry on version 147.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. The Edge management service, where watermarking is set, is available in public preview for GCC customers.
- **Roles:** the Edge management service requires the Microsoft Edge Administrator role.

## Governance guidance

### Before rollout
- Create a dedicated Microsoft Entra group for the external users (contractors, partner or acquired staff) who will use Edge on devices managed by another tenant, and exclude your own staff on your own managed devices.
- Confirm with the other organisation whether device-level Endpoint DLP runs on its devices, because only that tenant can enable `MAMWithDeviceDLPEnabled`.
- Decide the clipboard level and whether downloads go to OneDrive for Business, knowing that restricting **Receive data from** currently blocks uploads.

### At rollout
- Create the Conditional Access policy in the Microsoft Entra admin center with **Client apps** set to Browser, **Device platforms** set to Windows and the grant **Require App Protection policy**, scoped to the group, without **Require compliant device**.
- Create the Windows app protection policy in the Intune admin center for Microsoft Edge and assign it to the same group.
- Enable **Watermarking** in an Edge management service configuration policy for the same users, if you want it.
- Tell external users to expect a sign-in block, a prompt to switch Edge profile and a dialog to accept.

### After rollout
- Ask a pilot user to confirm that downloads arrive in **My files > Documents > Microsoft Edge > Downloads** in OneDrive for Business.
- Check on an affected device at `edge://edge-dlp-internals` whether Endpoint DLP is shown as the provider when a user reports that profile switching is missing.
- Review the scope of the Conditional Access policy whenever group membership changes, so that internal staff on same-tenant managed devices are not caught by it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether browser access on Windows requires app protection, which triggers MAM enrolment of the Edge work profile</strong><br><small>Group</small><br><small class="controls__note">The request body sets grantControls. Microsoft says same-tenant managed devices are not supported with this configuration and Require compliant device blocks MAM enrolment.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Conditional Access › Create new policy › Grant › Require App Protection policy <a href="https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/identity/conditionalAccess/policies</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How far cut, copy and paste can reach from the Edge work profile</strong><br><small>Group</small><br><small class="controls__note">The request body sets allowedOutboundClipboardSharingLevel. Any blocking value also turns on screenshot prevention and Developer Tools protection.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App Protection Policies › Windows › policy › Data Protection <a href="https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceAppManagement/windowsManagedAppProtections/{windowsManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge downloads are redirected to OneDrive for Business</strong><br><small>Group</small><br><small class="controls__note">Set Selected apps and Allowed data destinations to OneDrive for Business. The Graph beta reference documents only allApps and none for allowedOutboundDataTransferDestinations; no documented value selects OneDrive for Business.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App protection policies › Create policy › Windows › Apps › Select apps › Microsoft Edge › Data protection › Send org data to <a href="https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether MAM-managed Edge work profiles show a watermark</strong><br><small>Group</small><br><small class="controls__note">Use a Cloud policy for Windows 10+. Needs at least one Intune app protection policy as well. Requires the Microsoft Edge Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Customization Settings › Security Settings › Watermarking <a href="https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether MAM enrolment is allowed on a managed device that has Purview DLP configured</strong><br><small class="controls__note">Set by the tenant that manages the device, not the tenant applying MAM. Configurable through Intune from Edge 148. Requires a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Manageability › Allow MAM enrollment when managed device has Purview DLP policy configured <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/mamwithdevicedlpenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value MAMWithDeviceDLPEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/mamwithdevicedlpenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Conditional Access policy and the app protection policy work together: the first forces MAM enrolment of the Edge work profile and the second decides what is enforced, so both must target the same users. Watermarking needs both an Intune app protection policy and the Edge management service watermarking setting before it appears. Screenshot prevention and Developer Tools protection have no setting of their own on the page: they are enforced when the cut, copy and paste setting is any blocking value. `MAMWithDeviceDLPEnabled` is a device policy controlled by the tenant that manages the device. Creating Conditional Access policies through Microsoft Graph requires the Security Administrator or Conditional Access Administrator role for delegated calls; the Edge management service requires the Microsoft Edge Administrator role. The Intune Windows app protection API is in Microsoft Graph beta, and Microsoft warns that Intune beta APIs are subject to more frequent change.

## Open questions

- Do external users from another tenant need Microsoft Intune and Microsoft Entra ID P1 or P2 licences assigned in your tenant, or do they need them at all? Watch the Edge Learn page.
- Will Microsoft support same-tenant managed devices with this Conditional Access configuration, so one policy can cover internal and external users?
- When will Edge support uploads from OneDrive for Business under a restricted **Receive data from** setting, which Microsoft plans for early 2027?
- Will the Edge management service watermarking setting gain an API or policy that can be scripted?

<!-- rationale
risk: Low. This is a new data protection control that does nothing until an administrator creates the Conditional Access and app protection policies; the main hazard is in configuring it, because same-tenant managed devices are not supported by that Conditional Access setup.
cost: Low. Microsoft lists Microsoft Intune and Microsoft Entra ID P1 or P2 as the licensing prerequisites; for tenants that already hold them the cost is admin time. No price specific to this feature is published.
impact: Low. Only the users an administrator targets notice it: their Edge work profile gets clipboard limits, downloads redirected to OneDrive for Business, screenshot and DevTools restrictions, and optionally a watermark.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: closing prose / role: Creating Conditional Access policies through Microsoft Graph requires the Security Administrator or Conditional Access Administrator role for delegated calls. | Found: they must be assigned a supported Microsoft Entra role or a custom role that grants the permissions required for this operation. | Fix: Replace the Graph role sentence with: 'For delegated Microsoft Graph calls, Security Administrator and Conditional Access Administrator are supported built-in roles; a custom role that grants the permissions required for the operation is also supported.' Keep the existing citation to https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Why it matters; Scope: Devices / availability: Edge work profiles on Windows devices managed by another tenant can receive your tenant's Intune MAM policies. | Found: Edge for Business supports Intune App Protection (MAM) policies on Windows, including for users working on devices managed by a different tenant. | Fix: Keep the feature guide's support statement, but append to Scope's Devices bullet: 'The Intune settings reference separately says devices must not be Microsoft Entra ID Joined or MDM enrolled to any tenant, whereas the Edge feature guide explicitly supports cross-tenant managed devices.' Cite https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows. That reference states: 'The device must not be Microsoft Entra ID Joined or Mobile Device Management (MDM) enrolled to any tenant, including the tenant of your MAM user.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam
- [supported, minor] What's changing; Scope: Browser / availability: The feature guide lists Microsoft Edge for Business version 147 or later. | Found: Microsoft Edge for Business version 147 or later | Fix: Keep the feature guide's minimum, but append to Scope's Browser bullet: 'The Intune settings reference separately requires Microsoft Edge version 158 or later for OneDrive for Business as an allowed data destination.' Cite https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows, which states 'This setting requires Microsoft Edge version 158 or later.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam
- [supported, minor] Risk assessment: Data exposure / behaviour: The Edge DLP guide says setting Receive data from to No destination or source currently blocks uploads. | Found: Setting Receive data from to Selected apps (including when OneDrive for Business is selected), or to No destination or source, currently blocks uploads. | Fix: Replace the upload warning's first sentence with: 'Microsoft notes that setting Receive data from to Selected apps currently blocks uploads; only All sources allows them.' The cited Edge guide supports the existing wording, but https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows calls the other restrictive Receive data from option 'No sources', not 'No destination or source'. Removing that disputed label is sufficient. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [supported, minor] controls[1].ui; Governance controls: row 2 / admin-path: Intune > Apps > App Protection Policies > Windows > policy > Data Protection reaches the clipboard configuration page. | Found: Go to Apps → App Protection Policies → Windows. 2. Modify the App Protection Policy you've configured for users receiving MAM policies. 3. Under Data Protection, configure: | Fix: Extend controls[1].ui.path and the rendered row to 'Apps > App Protection Policies > Windows > policy > Data Protection > Allow cut, copy, and paste for'. Cite https://learn.microsoft.com/intune/app-management/protection/ref-settings-windows for the final setting label. The existing path stops on the correct configuration page. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [supported, minor] controls[3].note; Governance controls: closing prose / applicability: Watermarking requires both an Intune app protection policy and the Edge watermarking setting. | Found: users need at least one Intune app protection policy and this watermarking policy for the watermark to be enabled | Fix: Keep the MAM-specific prerequisites, but append to controls[3].note and the watermarking prose: 'The separate Watermarking Protection guide is marked In Preview, requires Targeted Release, and says watermarking appears only when a policy applies a restriction action, not audit alone.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-management-watermark-protection. This reports the additional qualifications in the separate Microsoft guide without replacing the cited MAM guide. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
-->
