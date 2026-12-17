---
title: "Windows 365 Link: company logo, name and wallpaper on the sign-in screen"
slug: "windows-365-windows-365-link-customization-of-the-login-screen"
roadmapId: 546245
topic: "modern-work"
products: ["Windows 365"]
summary: "Administrators can show their organisation's logo, name and wallpaper on the Windows 365 Link sign-in screen through Intune Personalization settings. Microsoft has not stated what happens on arrival."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Comes with what Windows 365 Link already needs: the requirements page says Link works with Windows 365 Enterprise/Windows 365 Flex and Windows 365 Business and requires Intune. Microsoft publishes no separate licence or price for the branding."
audiences: ["m365-admin","change-adoption"]
tags: ["windows-365-link","windows-365","intune","settings-catalog","assignment-filters"]
sources:
  - title: "Microsoft 365 Roadmap 546245"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=546245"
    kind: "roadmap"
  - title: "What's new in Windows 365 Link"
    url: "https://learn.microsoft.com/windows-365/link/whats-new"
    kind: "learn"
  - title: "Personalization CSP"
    url: "https://learn.microsoft.com/windows/client-management/mdm/personalization-csp"
    kind: "learn"
  - title: "Configure the desktop and lock screen backgrounds"
    url: "https://learn.microsoft.com/windows/configuration/background/"
    kind: "learn"
  - title: "Requirements for Windows 365 Link deployment"
    url: "https://learn.microsoft.com/windows-365/link/requirements"
    kind: "learn"
  - title: "Create a policy using settings catalog in Microsoft Intune"
    url: "https://learn.microsoft.com/mem/intune/configuration/settings-catalog"
    kind: "learn"
  - title: "List of platforms, policies, and app types supported by assignment filters in Microsoft Intune"
    url: "https://learn.microsoft.com/mem/intune/fundamentals/filters-supported-workloads"
    kind: "learn"
  - title: "Use custom settings for Windows client devices in Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-custom-settings-windows"
    kind: "learn"
  - title: "Desktop and lock screen background images (Personalization settings) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Limiting the branding policy to Windows 365 Link devices (assignment filter) (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/windows-365/link/create-intune-filter"
    kind: "learn"
  - title: "Limiting the branding policy to Windows 365 Link devices (assignment filter) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-create?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["windows-365-windows-365-link-market-expansion","settings-catalog","intune-rbac"]
controls:
  - governs: "Desktop and lock screen background images (Personalization settings)"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > Platform > Windows 10 and later > Profile type > Settings catalog > Create > Configuration settings > Add settings > Personalization"
      docs: "https://learn.microsoft.com/windows/configuration/background/"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    note: "Needs at least the Policy and Profile Manager role. The request body sets settingInstance."
  - governs: "Limiting the branding policy to Windows 365 Link devices (assignment filter)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Filters > Create > Managed devices > Platform > Windows 10 and later > Property"
      docs: "https://learn.microsoft.com/windows-365/link/create-intune-filter"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/assignmentFilters"
      docs: "https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-create?view=graph-rest-beta"
    note: "Set Property operatingSystemSKU, Operator Equals, Value WCPC (Windows CPC (210)). Via Graph, the request body sets rule."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-17T23:15:06"
changes:
  - date: "2026-12-10"
    note: "New briefing: Windows 365 Link sign-in branding (logo and name from April 2026, wallpaper from August 2026) via the Intune Personalization CSP."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 52 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: default state now Not stated; the first control row narrowed to desktop and lock screen images with its Learn link moved to the background configuration page; policy wording no longer implies one settings catalog policy covers logo and name."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-17"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "d8384d4d73b14e3085e79e7f1aa59436"
---

## What's changing

Administrators can now brand the sign-in screen of Windows 365 Link devices, which connect users to their Windows 365 Cloud PCs, with the organisation's logo, name and background wallpaper.

The Windows 365 Link release notes describe two steps. The April 2026 build (26200.8246) added the company logo and company name, set "using Personalization CSP in Microsoft Intune" (a configuration service provider, the device-side setting store Intune writes to). The August 2026 build (26200.9168) added the organisation's background wallpaper, which "automatically scales across all screens and monitors". The Personalization CSP reference lists the nodes involved: **CompanyLogoUrl**, **CompanyName**, **DesktopImageUrl** and **LockScreenImageUrl**, and says it sets company branding on the sign-in screen in BootToCloud mode only.

For Windows 365 Link, the release notes say branding images must be hosted on publicly accessible HTTP or HTTPS addresses, that local disk or script-based installation is not supported, and that .jpg, .jpeg and .png are the supported formats. The CSP reference caps the company name at 30 characters and says setting these policies also stops the user changing the image.

The roadmap item is Launched, in General Availability, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop.

## Why it matters

This is an optional finish for organisations that have deployed Windows 365 Link: a device that shows the company's name and logo at sign-in is easier for users to recognise as a corporate device. Microsoft has not explicitly stated what happens on arrival; no source reviewed says existing sign-in branding changes automatically.

The practical catch is hosting. Because Link fetches the logo and wallpaper from a public web address, anyone with the URL can retrieve the images, so they should carry nothing beyond public brand material. And because DesktopImageUrl and LockScreenImageUrl apply to Windows devices generally, a branding policy assigned to a broad group can change the desktop or lock screen of other Windows PCs too, unless it is narrowed to Link devices with an assignment filter.

## Risk assessment

**Data exposure**
- Logo and wallpaper files must be on publicly accessible HTTP or HTTPS endpoints, so anyone who has the address can download them. Host only material you would publish anyway.

**Security & identity**
- Nothing to report: the feature changes the images and name shown on the sign-in screen.

**Autonomy & actions**
- No change: the feature displays images and a name; it takes no actions.

**Change & support**
- A policy carrying DesktopImageUrl or LockScreenImageUrl that is assigned to users or groups beyond Link devices also sets those images on other Windows devices; the Windows 365 Link assignment filter (controls table) narrows it.
- If an image cannot be fetched, the CSP's status nodes (CompanyLogoStatus, DesktopImageStatus, LockScreenImageStatus) report values such as "Download/Copy failed" or "Unsupported Url scheme", which is where to look when the branding does not appear.

## Cost and licensing

**Licence.** The Windows 365 Link requirements page says Link works with Windows 365 Enterprise/Windows 365 Flex and Windows 365 Business and requires Intune. The branding is configured with Intune, which Link already needs.

**Meter.** None is documented for this feature: Microsoft publishes no separate licence, meter or price for sign-in screen branding at the time of writing (December 2026).

**Indirect costs.** Admin time to build and assign the required Intune policies, and a public web location to host the image files.

## Scope

- **Devices:** Windows 365 Link, on build 26200.8246 or later for logo and name, and 26200.9168 or later for wallpaper, per the release notes.
- **Who configures it:** an Intune administrator; the settings catalog page asks for at least the **Policy and Profile Manager** built-in role to create the policy.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop.
- **Prerequisites:** Link devices enrolled in Intune; images in .jpg, .jpeg or .png on a public HTTP or HTTPS address; a company name of at most 30 characters.

## Governance guidance

### Before rollout
- Decide with the brand or communications team which logo, name (30 characters at most) and wallpaper to show, using only public brand material.
- Host the image files on a public HTTP or HTTPS address that your web team will keep stable.
- Create an Intune assignment filter for Windows 365 Link devices (operatingSystemSKU equals WCPC) so the branding reaches only Link devices.

### At rollout
- Configure the required Personalization CSP values in Intune.
- Assign it to a pilot group of Link devices with the Link filter applied, then widen the assignment.
- Check the sign-in screen on a pilot device across every connected monitor.

### After rollout
- Read the Personalization CSP status nodes (CompanyLogoStatus, DesktopImageStatus, LockScreenImageStatus) where the branding does not appear, before changing the policy.
- Confirm no non-Link Windows devices picked up the desktop or lock screen image.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Desktop and lock screen background images (Personalization settings)</strong><br><small>Group</small><br><small class="controls__note">Needs at least the Policy and Profile Manager role. The request body sets settingInstance.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › Platform › Windows 10 and later › Profile type › Settings catalog › Create › Configuration settings › Add settings › Personalization <a href="https://learn.microsoft.com/windows/configuration/background/" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Limiting the branding policy to Windows 365 Link devices (assignment filter)</strong><br><small>Tenant</small><br><small class="controls__note">Set Property operatingSystemSKU, Operator Equals, Value WCPC (Windows CPC (210)). Via Graph, the request body sets rule.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Filters › Create › Managed devices › Platform › Windows 10 and later › Property <a href="https://learn.microsoft.com/windows-365/link/create-intune-filter" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/assignmentFilters</code> <a href="https://learn.microsoft.com/graph/api/intune-policyset-deviceandappmanagementassignmentfilter-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Creating the settings catalog policy needs at least the Intune **Policy and Profile Manager** role. The Personalization category in the settings catalog holds Desktop Image Url and Lock Screen Image Url; Microsoft also documents configuring the Personalization CSP through a custom policy, which is where the CompanyLogoUrl and CompanyName nodes are set by OMA-URI (./Vendor/MSFT/Personalization/...). The assignment filter does nothing on its own: it narrows the branding policy's assignment so it reaches only Link devices. The release notes do not name which Personalization node supplies the Link sign-in wallpaper.

## Open questions

- Which Personalization node, DesktopImageUrl or LockScreenImageUrl, supplies the wallpaper on the Windows 365 Link sign-in screen? Watch the Windows 365 Link documentation.
- Does the Link sign-in screen fall back to the previous image, or to Microsoft's default, when the hosted file cannot be reached?
- Will Microsoft document Link-specific recommended image sizes for multi-monitor setups?

<!-- rationale
risk: Low. The change is cosmetic; the one exposure is that the images must sit on a publicly reachable web address.
cost: Low. Windows 365 Link already requires Windows 365 and Intune; the cost is admin time to host the images and build the required Intune policies. Microsoft publishes no separate licence or price for the branding.
impact: Low. Only people who sign in at Windows 365 Link devices see it.
-->

<!-- verifier-findings (2026-12-17, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: opening paragraph / behaviour: Windows 365 Link devices connect users to their Windows 365 Cloud PCs. | Found: When users sign in to their Windows 365 Link, they're connected to their Windows 365 Cloud PC virtual machine through the Windows 365 service. | Fix: Add https://learn.microsoft.com/windows-365/link/overview to sources for the explanation of Link connections. | Source: https://learn.microsoft.com/windows-365/link/overview
- [supported, minor] What's changing: explanation of CSP / behaviour: A configuration service provider exposes device-side settings that Intune configures. | Found: CSPs expose device configuration settings in Windows client. ... CSPs receive configuration policies ... pushed from an MDM-compliant management server, such as Microsoft Intune. | Fix: Add https://learn.microsoft.com/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers to sources for the CSP explanation. | Source: https://learn.microsoft.com/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Intune path reaches the Personalization category for desktop and lock screen background settings. | Found: To configure devices with Microsoft Intune, create a Settings catalog policy ... Personalization | Desktop Image Url ... Personalization | Lock Screen Image Url | Fix: Complete controls[0].ui.path and the rendered table as 'Devices > Manage devices > Configuration > Create > New policy > Platform > Windows 10 and later > Profile type > Settings catalog > Create > Basics > Configuration settings > Add settings > Personalization > Desktop Image Url or Lock Screen Image Url'. The already-cited https://learn.microsoft.com/mem/intune/configuration/settings-catalog supplies the wizard route; retain the background page as docs for the final settings. | Source: https://learn.microsoft.com/windows/configuration/background/
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls table / consistency: The governance checklist's configuration and status-check instructions are fully represented in the controls table. | Found: Configure the required Personalization CSP values in Intune. ... Read the Personalization CSP status nodes ... Table: Desktop and lock screen background images; Limiting the branding policy to Windows 365 Link devices. | Fix: Replace the first At rollout bullet with 'Configure the required Personalization CSP values in Intune; the table below covers desktop and lock screen images and assignment filtering, not the company logo and name custom-policy settings.' Append to the first After rollout bullet: 'The controls table does not cover these diagnostic status reads.' Do not add rows.
-->
