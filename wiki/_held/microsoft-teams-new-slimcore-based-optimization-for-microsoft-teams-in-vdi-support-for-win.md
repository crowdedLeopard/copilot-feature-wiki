---
title: "Microsoft Teams: SlimCore-based VDI optimisation for Windows devices on Omnissa Horizon"
slug: "microsoft-teams-new-slimcore-based-optimization-for-microsoft-teams-in-vdi-support-for-win"
roadmapId: 518286
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams in Omnissa Horizon desktops now moves calls and meetings to a SlimCore media engine on the user's Windows device. It is allowed by default; VDI and network administrators should check clients, firewalls and sign-in policies."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Teams service description says all supported subscription plans are eligible for the Teams desktop clients. No separate licence is published for the optimisation; organisational custom backgrounds in it need a Teams Premium licence."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["teams","vdi","conditional-access","network-quality","powershell","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 518286"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518286"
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
  - title: "Whether users can be optimised with the new SlimCore-based VDI optimisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    kind: "learn"
  - title: "Which users or groups a Teams VDI policy applies to (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy"
    kind: "learn"
videos: []
related: ["vdi","microsoft-teams-new-vdi-solution-for-omnissa-on-mac","microsoft-teams-new-slimcore-based-optimization-for-microsoft-teams-in-vdi-support-for-mac","microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard","conditional-access"]
controls:
  - governs: "Whether users can be optimised with the new SlimCore-based VDI optimisation"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Enabled by default at the Global org-wide level. New-CsTeamsVdiPolicy takes the same parameter when creating a policy."
  - governs: "Which users or groups a Teams VDI policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVdiPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy"
    note: "The cmdlet also has a -Group parameter set with -Rank, and a -Global parameter set for the whole tenant."
  - governs: "Whether users who are not optimised can make calls and join meetings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -DisableCallsAndMeetings $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Applies to users on a non-optimised VDI environment, for example where SlimCore fails to load."
  - governs: "Whether the SlimCore packages can install on Windows devices that block non-admin app installs"
    scope: "other"
    ui:
      surface: "Local Group Policy Editor"
      path: "Computer Configuration > Administrative Templates > Windows Components > App Package Deployment > Allowed package family names for non-admin user install"
      docs: "https://learn.microsoft.com/microsoftteams/vdi-2"
    api:
      kind: "other"
      call: "./Device/Vendor/MSFT/Policy/Config/ApplicationManagement/AllowedNonAdminPackageFamilyNameRules"
      docs: "https://learn.microsoft.com/microsoftteams/vdi-2"
    note: "Intune OMA-URI. Needs KB5052094, KB5052093, KB5055612 or a later update on the device. Allow Microsoft.Teams.SlimCoreVdi*.*_8wekyb3d8bbwe."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-12"
    note: "New briefing: SlimCore-based Teams VDI optimisation for Windows devices on Omnissa Horizon, with the Teams VDI policy and endpoint install controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 78 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 75
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "bc094aea26a1443dd4bf07b663fddbb2"
---

## What's changing

Teams running in an Omnissa Horizon virtual desktop can now be optimised with the new SlimCore-based media engine when the user connects from a Windows device. SlimCore runs on the user's device, not on the virtual machine, and handles the call and meeting media; the roadmap item describes "an expanded feature set and multiple improvements in quality, reliability and performance" over the current WebRTC-based optimisation.

The [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) page says that for Omnissa Horizon "optimization is now generally available". The plugin (MsTeamsPluginOmnissa.dll) is bundled with Horizon Client for Windows 8.17 (2512) or higher, and the plugin downloads and installs the SlimCore media engine on the device silently, without admin privileges or reboots. The Teams VDI policy setting that allows the new optimisation is enabled by default at the Global level, and once minimum requirements are met Teams "will attempt to load in SlimCore optimized mode, by default". The page gives two different Teams minimums for Omnissa: 26072.521.4595.7966 in the system requirements table and 26032.206.4355.6508 in its prerequisite steps.

The new optimisation adds features the WebRTC-based one lacks, including 1080p video, Gallery View 3x3 and 7x7, Quality of Service and user-uploaded backgrounds. Separately, the [Install Teams for VDI](https://learn.microsoft.com/microsoftteams/teams-client-vdi-requirements-deploy) page gives Omnissa timelines for Windows-based endpoints, communicated in Message Center post 1465766: End of Support July 1st, 2027 and End of Availability October 1st, 2027.

The roadmap item is Rolling out, with a target of February CY2026, for General Availability and Targeted Release on Desktop, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This moves the network and security boundary for Teams calls. With SlimCore, MsTeamsVdi.exe on the user's device makes all the TCP and UDP connections for signalling and media, while outgoing screen sharing on Omnissa is sent from the virtual machine. Firewall, DNS and proxy rules on both the endpoint network and the virtual-machine network now matter, and locked-down Windows devices must allow a Microsoft MSIX package to install.

Because the policy allows the new optimisation by default and the plugin ships with current Horizon clients, expect users to move to SlimCore as their Horizon client and Teams versions reach the minimums, without anyone opting them in. Tenants that want a pilot first need a Teams VDI policy with the setting disabled, applied with PowerShell, before clients are upgraded.

## Risk assessment

**Data exposure**
- Media flows as Secure Real-time Transport Protocol (SRTP) between MsTeamsVdi.exe on the device and the peer or Teams servers, according to Learn.
- SlimCore keeps a per-user profile on the device (logs, ringtones, configuration and models) that Learn says can grow to about 100 MB, and custom backgrounds a user uploads are downloaded from the user's OneDrive to it. Shared or kiosk Windows devices hold this data per user.

**Security & identity**
- Learn warns that with Conditional Access policies using Continuous Access Evaluation and strict location enforcement, authentication is evaluated against the endpoint IP rather than the virtual machine's, so users on untrusted networks may see repeated sign-in prompts or failed calls. Learn's mitigations are to relax strict location enforcement or add endpoint or ISP ranges to trusted locations.
- The SlimCore MSIX packages install without admin rights. Policies such as BlockNonAdminUserInstall, AppLocker or App Control for Business can block them; Learn documents an allow-list policy for the packages (see the controls table).

**Autonomy & actions**
- No change: the media engine acts only when a user makes or joins a call or meeting.

**Change & support**
- Horizon's own Teams optimisation settings do not govern the new mode: Learn says "the VDI Partner's policy engines don't control the new optimization mode". The Teams VDI policy does.
- For Omnissa, outgoing screen sharing is sent from the virtual machine, so Learn says administrators must allow Microsoft 365 endpoint IDs 11 and 12 on the virtual machine's network. The device itself needs IDs 11, 12, 47, 127 and 184.
- Learn lists Omnissa Horizon as currently not supported for cross-cloud collaboration with the new optimisation, which matters to GCC, GCC High and DoD tenants that meet users in other clouds.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says "All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps." The optimisation is part of the Teams desktop client in the virtual desktop. Microsoft publishes no separate licence or meter for it at the time of writing (December 2026).

**Premium features.** The feature list on [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) marks organisational custom backgrounds as requiring a Teams Premium licence.

**Indirect costs.** Admin time to upgrade Horizon Client for Windows to 8.17 (2512) or higher, open endpoint and virtual-machine network rules, allow the SlimCore packages on managed devices, and review Conditional Access location rules. User-uploaded backgrounds rely on the user's OneDrive having enough storage.

## Scope

- **Users:** people who run Teams in an Omnissa Horizon virtual desktop from a Windows device.
- **Endpoints:** Windows 10 1809 or later (the SlimCore minimum), with a minimum of an Intel Celeron (or equivalent) at 1.10 GHz with four cores and 4 GB RAM, per Learn. Horizon clients are 64-bit only.
- **Client versions:** Horizon Client for Windows 8.17 (2512) or higher; Teams 26072.521.4595.7966 or 26032.206.4355.6508, as the two sections of the Learn page differ.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop, per the roadmap record. Mac devices on Omnissa are a separate roadmap item, and Linux thin clients keep the existing optimisation.
- **Configuration:** the Teams VDI policy, managed with the MicrosoftTeams PowerShell module.

## Governance guidance

### Before rollout
- Create a Teams VDI policy with VDI2Optimization set to Disabled and grant it to users or groups who must stay on the WebRTC-based optimisation during a pilot.
- Add the SlimCore Host and Framework packages to the Allowed package family names for non-admin user install policy on Windows devices that block non-admin app installs.
- Ask network teams to allow Microsoft 365 endpoint IDs 11, 12, 47, 127 and 184 from user devices, and IDs 11 and 12 from the Horizon virtual machines for screen sharing.

### At rollout
- Upgrade pilot devices to Horizon Client for Windows 8.17 (2512) or higher and check the VDI status indicator in Teams shows SlimCore optimisation.
- Test calls from home and other untrusted networks where Conditional Access uses strict location enforcement, before widening the pilot.
- Grant the default policy back, or set VDI2Optimization to Enabled, for each group once its tests pass.

### After rollout
- Watch outgoing screen sharing for Omnissa users in the Teams admin center, where it appears as an extra "Screen sharing stream" session, and in Call Quality Dashboard, where it appears as "Microsoft Teams VDI (VM Screenshare)".
- Plan the move off the WebRTC-based optimisation before the Omnissa End of Support date of July 1st, 2027.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can be optimised with the new SlimCore-based VDI optimisation</strong><br><small>User</small><br><small class="controls__note">Enabled by default at the Global org-wide level. New-CsTeamsVdiPolicy takes the same parameter when creating a policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups a Teams VDI policy applies to</strong><br><small>User</small><br><small class="controls__note">The cmdlet also has a -Group parameter set with -Rank, and a -Global parameter set for the whole tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVdiPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users who are not optimised can make calls and join meetings</strong><br><small>User</small><br><small class="controls__note">Applies to users on a non-optimised VDI environment, for example where SlimCore fails to load.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -DisableCallsAndMeetings $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the SlimCore packages can install on Windows devices that block non-admin app installs</strong><br><small class="controls__note">Intune OMA-URI. Needs KB5052094, KB5052093, KB5055612 or a later update on the device. Allow Microsoft.Teams.SlimCoreVdi*.*_8wekyb3d8bbwe.</small></td><td data-label="Admin UI"><strong>Local Group Policy Editor</strong><br>Computer Configuration › Administrative Templates › Windows Components › App Package Deployment › Allowed package family names for non-admin user install <a href="https://learn.microsoft.com/microsoftteams/vdi-2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>./Device/Vendor/MSFT/Policy/Config/ApplicationManagement/AllowedNonAdminPackageFamilyNameRules</code> <a href="https://learn.microsoft.com/microsoftteams/vdi-2" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Teams VDI policy is the only configuration point Learn documents for whether a user gets the new optimisation; Horizon's own Teams settings do not control it. Microsoft Learn documents the policy through the MicrosoftTeams PowerShell module and gives no Teams admin center path for it at the time of writing (December 2026). Group assignment with Grant-CsTeamsVdiPolicy needs a -Rank.

The allow-list policy for the SlimCore packages needs the Windows updates Learn names (KB5052094, KB5052093, KB5055612 or later); AppLocker and App Control for Business need their own exception for the Host and Framework packages. Conditional Access location rules are set in Microsoft Entra, not in Teams; see [/concepts/conditional-access/](/concepts/conditional-access/).

## Open questions

- What does End of Availability on October 1st, 2027 mean for Omnissa users whose devices cannot run SlimCore: fallback to server-side rendering, as Learn describes for Citrix and Azure Virtual Desktop? Watch Message Center post 1465766.
- Which Teams minimum applies to Omnissa, 26072.521.4595.7966 or 26032.206.4355.6508? Watch the New VDI solution for Teams page.
- When will cross-cloud collaboration be supported on Omnissa Horizon with the new optimisation, for GCC, GCC High and DoD tenants?
- Will Microsoft add the Teams VDI policy to the Teams admin center?

<!-- rationale
risk: Medium. Call media and signalling move from the virtual machine to a media engine installed silently on the user's Windows device, so endpoint firewalls, app-install policies and Conditional Access location rules now decide whether calls work.
cost: Low. The optimisation is part of the Teams desktop client, which the Teams service description makes available on all supported plans; the cost is admin time for clients, network rules and testing.
impact: Medium. Users who run Teams in Omnissa Horizon desktops from Windows devices notice it: a different media engine, new features and new failure modes. Other Teams users are unaffected.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: The media engine acts only when a user makes or joins a call or meeting. | Found: Start Teams.; The VDI Client app spawns a new process called MsTeamsVdi.exe; If these AppData folders are purged after a user signs out ... MsTeamsVdi.exe recreates them and downloads the user-specific configuration | Fix: Remove 'No change: the media engine acts only when a user makes or joins a call or meeting.' Alternatively replace it with 'Teams starts the endpoint media engine during optimisation; MsTeamsVdi.exe can recreate its profile folders and download user-specific configuration.' Source: https://learn.microsoft.com/microsoftteams/vdi-2#network-architecture and #slimcore-user-profile-on-the-endpoint. | Source: https://learn.microsoft.com/microsoftteams/vdi-2
- [unsupported, major] rationale: risk; Why it matters / behaviour: This change moves call media and signalling from the virtual machine to the user's device, implying both previously ran in the VM. | Found: Searched: 'Teams VDI WebRTC optimization media processed local endpoint not virtual machine'; 'Teams WebRTC signaling virtual machine'. Read vdi-2, Teams VDI requirements and teams-on-avd excerpts; no Omnissa passage establishes both previously ran in the VM. | Fix: Replace the risk rationale with 'Medium. SlimCore handles call media and signalling on the user endpoint, while Omnissa outgoing screen sharing runs on the virtual machine, so network, app-install and Conditional Access rules need review.' Replace 'This moves the network and security boundary for Teams calls' with 'This changes which endpoint media engine and associated network and security rules Teams calls depend on.' Source: https://learn.microsoft.com/microsoftteams/vdi-2.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: The new optimisation adds user-uploaded backgrounds that WebRTC optimisation lacks. | Found: | User-uploaded background effect | Yes ^2^ | No |; If you join a meeting as a guest, this feature isn't supported. | Fix: Qualify 'user-uploaded backgrounds' with '(not supported when joining a meeting as a guest)', as stated at https://learn.microsoft.com/microsoftteams/vdi-2#feature-list-with-the-new-optimization. | Source: https://learn.microsoft.com/microsoftteams/vdi-2
- [supported, minor] Scope: Platforms / record: Omnissa Mac support is a separate roadmap item. | Found: 580870: Microsoft Teams: New VDI solution for Omnissa on Mac. This feature allows Mac endpoints to optimize Microsoft Teams in VDI environments with the new SlimCore-based media engine | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=580870 to sources for the sentence about the separate Omnissa Mac roadmap item.
- [supported, minor] Governance controls / applicability: Conditional Access location rules are configured in Microsoft Entra, not Teams. | Found: Locations are in the Microsoft Entra admin center under Entra ID > Conditional Access > Named locations. | Fix: Add https://learn.microsoft.com/entra/identity/conditional-access/concept-assignment-network to sources for the statement that Conditional Access location rules are configured in Microsoft Entra. | Source: https://learn.microsoft.com/entra/identity/conditional-access/concept-assignment-network
- [contradicted, minor] Governance guidance; Governance controls / consistency: All controls the governance checklist asks administrators to configure, review or monitor are represented in the controls table. | Found: Checklist: 'Ask network teams to allow ... endpoint IDs'; 'Conditional Access uses strict location enforcement'; 'Watch outgoing screen sharing ... Teams admin center ... Call Quality Dashboard'. Table: VDI optimisation, assignment, non-optimised calls and package installs only. | Fix: The checklist's network/firewall rules, Conditional Access location review and Teams admin center/CQD monitoring have no corresponding control rows. Record this as a checklist/table coverage gap; do not add unverified rows during correction.
-->
