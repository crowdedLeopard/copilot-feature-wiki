---
title: "Microsoft Teams on Mac: automatic installation and updates of NDI for broadcast production"
slug: "microsoft-teams-automatic-installation-and-update-of-network-device-interface-ndi-in-teams"
roadmapId: 532724
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Mac now installs and updates Network Device Interface (NDI) itself, so producers need no manual install. NDI use still depends on a meeting policy that is Off by default; admins only need to review who has it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Teams service description says Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Meetings in every plan column. No licence specific to NDI or its automatic installation on Mac is published."
audiences: ["m365-admin","service-owner"]
tags: ["teams","ndi","meeting-policy","macos","powershell","gcc","gcc-high","dod"]
sources:
  - title: "Allow broadcast production in Teams meetings with NDI and SDI hardware"
    url: "https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Why it's important to keep Teams updated."
    url: "https://learn.microsoft.com/microsoftteams/teams-client-update"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 532724"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=532724"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-streaming-switchboard-for-network-device-interface-ndi-sources","meeting-policy"]
controls:
  - governs: "Whether users can use NDI and SDI broadcast production in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Broadcast production with NDI and SDI hardware"
      docs: "https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowNDIStreaming $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Off by default in the Teams settings reference. Microsoft advises against turning it on as a global setting."
  - governs: "Separate switch for the automatic NDI installation and updates on Mac"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the installer itself at the time of writing (December 2026); the meeting policy above governs NDI use."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-03T00:00:03"
changes:
  - date: "2026-12-12"
    note: "First briefing for this item: Mac auto-install of NDI is launched; NDI use still rests on the broadcast production meeting policy, Off by default."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 42 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 40
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "d95051b9c180da3cee5ea5f681de578b"
---

## What's changing

Teams on Mac now installs and updates Network Device Interface (NDI) automatically, so users who produce broadcasts from Teams no longer install it by hand. NDI is the industry standard Teams uses to send meeting audio and video to studio production tools over a local network; Microsoft's admin page describes NDI technology as enabling "connectivity over a local intranet, including on a local machine".

The roadmap item states that the update lets users install and update NDI "automatically in Microsoft Teams on MAC devices without any manual process", so that organisations can broadcast audio and video streams from Teams to a user's local network. Microsoft Learn does not yet describe the Mac version, so what follows about its behaviour is the roadmap's description. Learn's Teams admin release notes record the Windows equivalent on February 27, 2025, saying it was "currently available only on Windows devices".

The automatic installation does not change who may use NDI. Use is still governed by the **Broadcast production with NDI and SDI hardware** setting in a Teams meeting policy, which the settings reference lists as Off by default, and users with an enabled policy must then turn on **Production capabilities** under **Settings** > **App Permissions** in their client.

The roadmap item is marked Launched, as General Availability, with a target of January CY2026, for Mac, in Worldwide, GCC, GCC High and DoD.

## Why it matters

For tenants that already allow NDI, this removes a support task: Mac producers no longer need a separate NDI install, and keeping NDI current moves into Teams. For everyone else nothing about NDI use changes unless an administrator turns on the broadcast production policy, because that policy, not the installer, decides who can send meeting media to the local network.

The point to check is the policy's reach. Microsoft's guidance is not to turn it on as a global setting. Once a user has it, the easier install on Mac means fewer practical hurdles between that user and sending meeting audio and video onto the local network, so the list of users with the policy is the list that matters.

## Risk assessment

**Data exposure**
- Users with the broadcast production policy can send Teams meeting audio and video to their local network through NDI, as the roadmap describes. The control is the **Broadcast production with NDI and SDI hardware** meeting policy setting; Microsoft advises against turning it on as a global setting.

**Security & identity**
- The change installs and updates an NDI component on Mac devices through Teams. Microsoft has not described where that component is downloaded from or whether it installs on Macs whose users lack the policy, so confirm both with your Mac management team before relying on device allow lists.

**Autonomy & actions**
- No change: the feature acts only when a user with the policy uses production capabilities.

**Change & support**
- Requests to install NDI manually on Mac should drop for users who already have the policy. Microsoft Learn documents no separate admin switch for the automatic installation at the time of writing (December 2026).

## Cost and licensing

- **Licence:** the Teams service description says Teams "can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU" and lists Meetings as available in Business, Enterprise, GCC, GCC High, DoD and Education plans. NDI broadcast production is set in a Teams meeting policy ([Allow broadcast production in Teams meetings with NDI and SDI hardware](https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings)), and that page names no licence.
- **Meter:** none is documented for this feature.
- **Indirect costs:** admin time to review which meeting policies allow NDI, and any NDI-capable production software or hardware the producers use.
- **Not yet published:** any licence or charge specific to NDI or its automatic installation on Mac.

## Scope

- **Users:** Mac users of Teams whose meeting policy has **Broadcast production with NDI and SDI hardware** turned on, and who turn on **Production capabilities** in their client.
- **Configures it:** a Teams administrator, in the Teams admin center or with Set-CsTeamsMeetingPolicy.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Mac. The Windows equivalent was recorded in the Teams admin release notes on February 27, 2025.
- **Locales:** Microsoft states NDI and SDI technology is supported in all locales.

## Governance guidance

### Before rollout
- List the meeting policies that have Broadcast production with NDI and SDI hardware turned on, in the Teams admin center under Meetings > Meeting policies.
- Move any global policy with the setting on to a dedicated producer policy, following Microsoft's advice not to turn it on as a global setting.
- Ask the Mac management team whether device controls should allow the NDI component Teams now installs.

### At rollout
- Tell producers on Mac that Teams now installs and updates NDI, and that they still turn on Production capabilities under Settings > App Permissions.
- Retire any internal instructions for installing NDI manually on Mac.

### After rollout
- Recheck the producer meeting policy's assignments when event staff change.
- Watch the Teams admin release notes and the NDI admin page for Mac-specific guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use NDI and SDI broadcast production in meetings</strong><br><small>User</small><br><small class="controls__note">Off by default in the Teams settings reference. Microsoft advises against turning it on as a global setting.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Broadcast production with NDI and SDI hardware <a href="https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowNDIStreaming $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the automatic NDI installation and updates on Mac</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the installer itself at the time of writing (December 2026); the meeting policy above governs NDI use.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The broadcast production meeting policy is the control over NDI use; it is assigned per user through meeting policies, and Microsoft advises against turning it on as a global setting. Users with the policy must also turn on Production capabilities in their own client, which is a user choice rather than an admin setting. The NDI admin page names the -ContentSharingInExternalMeetings parameter in its PowerShell heading but its script uses -AllowNDIStreaming, which is the parameter listed in the Set-CsTeamsMeetingPolicy reference; use -AllowNDIStreaming.

## Open questions

- Does Teams on Mac install the NDI component on every Mac, or only for users whose meeting policy allows broadcast production? Watch the NDI admin page on Microsoft Learn.
- Do NDI updates on Mac follow Microsoft AutoUpdate (MAU) channels and organisation-specific update settings, or a separate route? Watch the Teams client update page.
- Will Microsoft document a way to stop the automatic installation, for organisations that manage NDI themselves? Watch Message center and the Teams admin release notes.
- Who on the local network can receive the NDI streams a Mac producer sends? Watch the NDI admin page.

<!-- rationale
risk: Low. NDI broadcast production stays off for a user until an admin turns on Broadcast production with NDI and SDI hardware in their meeting policy, which the Teams settings reference lists as Off by default.
cost: Low. NDI broadcast production is a Teams meeting policy setting; Microsoft publishes no separate licence or charge for it or for the Mac installer, so the known cost is admin time.
impact: Low. Only Mac users whose meeting policy allows NDI and SDI broadcast production, typically event producers, notice the change.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState / default: The automatic NDI installation and update change on Mac is admin-opt-in. | Found: Searched: Teams NDI Mac automatic installation users without AllowNDIStreaming policy Production capabilities download source; read roadmap, use-ndi-in-meetings, teams-admin and teams-client-update. The enabled policy gates broadcast use; no text gates automatic Mac installation on admin opt-in. | Fix: Set defaultState to 'unknown' for the installer change and add: 'Microsoft has not stated what triggers automatic NDI installation on Mac or whether it installs for users without the broadcast-production policy. The existing policy is Off by default and governs broadcast use, not a documented installer setting.'
- [unsupported, blocker] Risk assessment: Autonomy & actions / default: The feature acts only when a user with the policy uses production capabilities. | Found: Searched: Teams NDI Mac automatic installation users without AllowNDIStreaming policy Production capabilities download source. Read roadmap, use-ndi-in-meetings and teams-client-update. No Mac installation trigger is stated; the briefing itself says installation scope is not described. | Fix: Replace the Autonomy & actions sentence with: 'Microsoft has not stated what triggers automatic NDI installation on Mac; broadcast use requires an enabled policy and Production capabilities.' Do not present the broadcast-use requirements as the installer's execution trigger.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Governance guidance: At rollout / record: Mac producers no longer need to install NDI manually. | Found: This update now enables users to install and update the Network Device Interface (NDI) automatically in Microsoft Teams on MAC devices without any manual process. | Fix: Keep the roadmap claim, but add: 'The Microsoft Support article still describes selecting Download Link to install NDI binaries and repeating setup after every Teams update; it does not distinguish the launched Mac change.' Cite https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3.
- [supported, minor] What's changing; Scope: Users; Governance guidance: At rollout; Governance controls / admin-path: Users with an enabled policy must turn on Production capabilities at Settings > App Permissions in their client. | Found: Users with an enabled Broadcast production with NDI and SDI hardware policy must turn on Production capabilities from Settings > App Permissions in their specific client. | Fix: Keep the Learn path, but add: 'Microsoft Support calls the NDI toggle Production tools, whereas Learn calls it Production capabilities.' Cite https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3. | Source: https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings
- [supported, minor] Scope: Configures it / role: A Teams Administrator can configure meeting policies in the Teams admin center and associated PowerShell controls. | Found: Teams Administrator ... Everything in the Microsoft Teams admin center and associated PowerShell controls, including: Manage meetings, including meeting policies, configurations, and conference bridges. | Fix: Add https://learn.microsoft.com/microsoftteams/using-admin-roles to sources to support the Teams administrator role. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [supported, minor] Governance controls; Governance guidance: After rollout / applicability: Meeting policies are assigned to users. | Found: You can assign a policy directly to users, either individually or at scale through a batch assignment (if supported for the policy type), or to a group that the users are members of (if supported for the policy type). | Fix: Add https://learn.microsoft.com/microsoftteams/meeting-policies-overview to sources to support meeting-policy assignments. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-overview
-->
