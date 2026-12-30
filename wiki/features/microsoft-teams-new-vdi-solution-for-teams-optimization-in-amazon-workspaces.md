---
title: "Microsoft Teams: SlimCore-based media optimisation for Teams in Amazon WorkSpaces"
slug: "microsoft-teams-new-vdi-solution-for-teams-optimization-in-amazon-workspaces"
roadmapId: 498355
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams in Amazon WorkSpaces offloads calls, video and screen sharing to the user's Windows device through the SlimCore media engine. It is on by default once version minimums are met; admins should check endpoints and the Teams VDI policy."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "August CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Teams service description states that all supported subscription plans are eligible for the Teams desktop clients. The new VDI solution page names no separate licence for the optimisation; organisational custom backgrounds on it need Teams Premium."
audiences: ["m365-admin","service-owner","security"]
tags: ["teams","vdi","network-quality","teams-premium","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 498355"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498355"
    kind: "roadmap"
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "Install Teams for Virtualized Desktop Infrastructure (VDI)"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-vdi-requirements-deploy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Set-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    kind: "learn"
  - title: "Grant-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy"
    kind: "learn"
videos: []
related: ["vdi","microsoft-teams-new-vdi-solution-for-omnissa-on-mac","microsoft-teams-town-hall-media-optimization-for-vdi-attendees","microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard","microsoft-teams-new-slimcore-based-optimization-for-microsoft-teams-in-vdi-support-for-mac"]
controls:
  - governs: "Whether users can be optimised with the SlimCore-based new VDI solution"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Enabled by default at the Global (org-wide) level. New-CsTeamsVdiPolicy creates a custom policy with the same parameter."
  - governs: "Which users or groups receive a custom Teams VDI policy"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVdiPolicy -Group <group> -PolicyName <policy name> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy"
    note: "Use -Identity <user> in place of -Group and -Rank to assign to one user."
  - governs: "Whether non-optimised VDI users can make calls, join meetings and share screens from chat"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -DisableCallsAndMeetings $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Applies only to users who are not optimised."
  - governs: "Whether standard users' endpoints may install SlimCore packages where non-admin installs are blocked"
    scope: "other"
    ui:
      surface: "Local Group Policy Editor"
      path: "Computer Configuration > Administrative Templates > Windows Components > App Package Deployment > Allowed package family names for non-admin user install"
      docs: "https://learn.microsoft.com/microsoftteams/vdi-2"
    api:
      kind: "other"
      call: "./Device/Vendor/MSFT/Policy/Config/ApplicationManagement/AllowedNonAdminPackageFamilyNameRules"
      docs: "https://learn.microsoft.com/microsoftteams/vdi-2"
    note: "Windows endpoint setting; needs KB5052094, KB5052093, KB5055612 or later. The OMA-URI is for Intune-managed endpoints."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-20T00:00:24"
changes:
  - date: "2026-12-12"
    note: "New briefing: SlimCore-based Teams media optimisation for Amazon WorkSpaces, with the Teams VDI policy and endpoint allow-list controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 68
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "5da6ecca18ab6adba1e4b26d622b67e2"
---

## What's changing

Microsoft Teams running inside Amazon WorkSpaces (Personal and Pools) can now use the new VDI solution for Teams, which offloads audio, video and screen sharing from the virtual desktop to the user's own device, where the SlimCore media engine processes them. The roadmap item applies to users of the WorkSpaces Client for Windows; AppStream is not supported.

Microsoft's [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) page sets the Amazon minimums: Teams 25198.1109.3837.4725, WorkSpaces Client 5.31.0.5733 and WSP (Server Agent) 2.1.0.1840. The plugin, MsTeamsPluginAmazon.dll, is bundled with the WorkSpaces Client for Windows; the same page gives 5.28.0.5487 as the bundling version in one place and 5.31.0.5733 in another. The plugin then downloads SlimCore, an MSIX package hosted on Microsoft's public Content Delivery Network, which installs silently without admin privileges or reboots. Once the minimums are met, Teams attempts to load in SlimCore optimised mode by default, and the controlling Teams VDI policy is enabled by default at the Global (org-wide) level.

The page lists Windows endpoints as supported for Amazon, with Mac supported only on Azure Virtual Desktop/Windows 365 and Citrix. For Amazon WorkSpaces, Share System Audio (Include Computer Audio) and screen sharing from chat are not supported. Optimisation for town hall attendees is in public preview for Windows endpoints and needs Amazon WorkSpaces Client 5.33.0.

The roadmap item is Launched, with a target of August CY2025, for General Availability and Targeted Release.

## Why it matters

This moves real-time media out of the WorkSpace and onto the user's device. Calls, video and screen shares that reach users now depend on the endpoint being able to install an MSIX package and on the endpoint's network reaching Teams media services. Locked-down Windows devices and thin clients that block packaged-app installs, or networks that block Teams relay names, will leave users unoptimised or with calls that fail to connect.

If nobody acts, users whose clients meet the minimums are optimised automatically, because the policy is enabled by default. The decision for a service owner is whether that is wanted for everyone, and whether endpoints are ready for it. The one Microsoft-documented switch is the Teams VDI policy in Teams PowerShell, not a setting in Amazon WorkSpaces.

## Risk assessment

**Data exposure**
- Incoming screen shares and video are rendered on the user's device rather than in the WorkSpace. Microsoft notes that screenshots of that content inside the desktop capture a black square because it is offloaded, so that content is displayed on endpoints, which may sit outside the controls applied to the virtual desktop.

**Security & identity**
- SlimCore installs silently on the endpoint from Microsoft's public Content Delivery Network without admin privileges, and its MsTeamsVdi.exe process handles all network communications. Endpoint policies such as BlockNonAdminUserInstall, AppLocker or App Control for Business can block it; allow-listing the SlimCore package family names is the documented route.
- For Amazon, screen sharing goes directly from the user's virtual machine, so Microsoft says administrators must allow ID 11 and 12 from Microsoft 365 URLs and IP address ranges on the VM's network.

**Autonomy & actions**
- No change: the feature changes where media is processed and takes no action on its own.

**Change & support**
- Users who do not meet the minimums or whose endpoint blocks the package stay unoptimised; the VDI policy's DisableCallsAndMeetings and DisableAudioVideoInCallsAndMeetings settings govern what non-optimised users can do.
- Missing features (system audio sharing, screen sharing from chat) and the black-square screenshot behaviour will generate help desk tickets unless users are told.

## Cost and licensing

- **Licence:** the [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) states that all supported subscription plans are eligible for access to the Teams desktop clients. The New VDI solution page names no separate licence for the optimisation.
- **Add-on features:** the same page lists organisational custom backgrounds on the new optimisation as requiring a Teams Premium licence.
- **Meter:** Microsoft publishes no meter for this feature at the time of writing (December 2026).
- **Indirect costs:** admin time to bring WorkSpaces clients, the WSP agent and Teams to the minimum versions, to add allow-list entries for SlimCore on managed endpoints, and to open network access for VM-side screen sharing.

## Scope

- **Users:** Teams users in Amazon WorkSpaces (Personal and Pools) connecting with the WorkSpaces Client for Windows. AppStream is not supported.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant) and GCC.
- **Platforms (roadmap record):** Desktop. Microsoft's page lists Mac endpoints as supported only for Azure Virtual Desktop/Windows 365 and Citrix.
- **Prerequisites:** Teams 25198.1109.3837.4725; WorkSpaces Client 5.31.0.5733; WSP (Server Agent) 2.1.0.1840.
- **Rollout:** Launched; General Availability and Targeted Release per the roadmap record.

## Governance guidance

### Before rollout
- Decide which WorkSpaces users should be optimised, and create a Teams VDI policy with VDI2Optimization set to Disabled for any group that should not be.
- Check whether endpoints set BlockNonAdminUserInstall or AppLocker or App Control for Business rules, and allow-list the SlimCore Host and Framework package family names.
- Allow ID 11 and 12 from Microsoft 365 URLs and IP address ranges on the WorkSpaces' network so VM-side screen sharing works.
- Confirm the WorkSpaces Client, WSP agent and Teams versions meet the Amazon minimums.

### At rollout
- Assign any restricted VDI policy to its group with Grant-CsTeamsVdiPolicy before users upgrade their clients.
- Tell users that system audio sharing and screen sharing from chat are not supported in Amazon WorkSpaces, and that screenshots of Teams video and shares appear black.

### After rollout
- Check the VDI Status Indicator in the Teams client on a sample of WorkSpaces to confirm users are optimised.
- Watch for "Screen sharing stream" sessions in the Teams admin center and "Microsoft Teams VDI (VM Screenshare)" in the Call Quality Dashboard to confirm VM-side sharing works.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can be optimised with the SlimCore-based new VDI solution</strong><br><small>User</small><br><small class="controls__note">Enabled by default at the Global (org-wide) level. New-CsTeamsVdiPolicy creates a custom policy with the same parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups receive a custom Teams VDI policy</strong><br><small>Group</small><br><small class="controls__note">Use -Identity &lt;user&gt; in place of -Group and -Rank to assign to one user.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVdiPolicy -Group &lt;group&gt; -PolicyName &lt;policy name&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether non-optimised VDI users can make calls, join meetings and share screens from chat</strong><br><small>User</small><br><small class="controls__note">Applies only to users who are not optimised.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -DisableCallsAndMeetings $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether standard users' endpoints may install SlimCore packages where non-admin installs are blocked</strong><br><small class="controls__note">Windows endpoint setting; needs KB5052094, KB5052093, KB5055612 or later. The OMA-URI is for Intune-managed endpoints.</small></td><td data-label="Admin UI"><strong>Local Group Policy Editor</strong><br>Computer Configuration › Administrative Templates › Windows Components › App Package Deployment › Allowed package family names for non-admin user install <a href="https://learn.microsoft.com/microsoftteams/vdi-2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>./Device/Vendor/MSFT/Policy/Config/ApplicationManagement/AllowedNonAdminPackageFamilyNameRules</code> <a href="https://learn.microsoft.com/microsoftteams/vdi-2" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's page describes the VDI2Optimization setting of the Teams VDI policy as the only configuration point for whether a user gets the SlimCore-based optimisation, and states that VDI partners' policy engines don't control it. Microsoft Learn documents the Teams VDI policy through Teams PowerShell only at the time of writing (December 2026). VDI2Optimization is Enabled by default, and a user with no explicitly assigned policy falls back to the organisation's default policy. The endpoint rows are Windows device settings, not Teams settings: they decide whether SlimCore can install at all.

## Open questions

- Which WorkSpaces Client version bundles the Teams plugin: 5.28.0.5487 or 5.31.0.5733? Microsoft's page gives both; watch the New VDI solution page.
- When will system audio sharing and screen sharing from chat be supported in Amazon WorkSpaces? Watch the page's known issues.
- Will Mac endpoints be supported for Amazon WorkSpaces? Watch the roadmap and the New VDI solution page.
- When will town hall attendee optimisation for Amazon WorkSpaces leave public preview? Watch Message center.

<!-- rationale
risk: Medium. Once the minimum versions are met, Teams installs the SlimCore media engine on users' Windows devices silently and moves media processing there, which endpoint lockdown and network rules must allow.
cost: Low. The Teams service description makes the desktop client available on all supported Teams plans; the cost shown is admin time to upgrade clients and adjust endpoint and network rules.
impact: Medium. Teams users on Amazon WorkSpaces with the WorkSpaces Client for Windows notice the change in calls and meetings; other users are not affected.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / Platforms / availability: Microsoft's page lists Mac support only for Azure Virtual Desktop/Windows 365 and Citrix. | Found: Mac is only supported on AVD/W365 and Citrix. ... Mac is now rolled out 100% to General Availability for AVD/W365 and Citrix environments, and public preview for Omnissa. | Fix: Remove the broader comparison, which conflicts with the same page's Mac endpoints section documenting Omnissa public preview. End the What's changing sentence at 'The page lists Windows endpoints as supported for Amazon.' In Scope / Platforms, retain only 'Desktop.' | Source: https://learn.microsoft.com/microsoftteams/vdi-2
- [contradicted, minor] Governance guidance; Governance controls / checklist coverage / consistency: Every control that the governance checklist asks readers to set or check has a corresponding controls-table row. | Found: Checklist: 'Allow ID 11 and 12'; 'AppLocker or App Control for Business rules'; 'Check the VDI Status Indicator'; 'Watch for' TAC/CQD sessions. Table: VDI eligibility, policy assignment, non-optimised calls and non-admin package installation. | Fix: The VM-network allow rules, AppLocker/App Control for Business exceptions, VDI Status Indicator and Teams admin center/CQD monitoring checks have no corresponding controls-table rows. Do not add rows in this correction; leave the supported checklist advice unchanged.
-->
