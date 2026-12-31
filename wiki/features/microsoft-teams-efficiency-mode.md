---
title: "Microsoft Teams: efficiency mode for desktop and Mac on hardware-constrained devices"
slug: "microsoft-teams-efficiency-mode"
roadmapId: 560055
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Windows desktop and Mac applies a reduced resource configuration by default on hardware-constrained devices. No admin switch is documented; brief the service desk so users on older devices know why Teams behaves differently."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Teams service description says all supported subscription plans are eligible for access to the Teams desktop clients. Nothing specific to efficiency mode is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","performance","user-experience","macos","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 560055: Microsoft Teams: Efficiency Mode"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560055"
    kind: "roadmap"
  - title: "Teams client system requirements"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-system-requirements"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft Teams client"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-desktop-admin"
    kind: "learn"
  - title: "Set-CsTeamsClientConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "EfficiencyModeEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/efficiencymodeenabled"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether Teams efficiency mode applies to users or devices in the tenant"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for efficiency mode is documented at the time of writing (November 2026); the roadmap says it applies by default on hardware-constrained devices."
confidence: "low"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-11-29"
    note: "New briefing: Teams efficiency mode on Windows and Mac, launched with a May CY2026 target; no admin control documented yet."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 39 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 48 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 52 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "47b2b8f8af58063ae52b624d988cf920"
---

## What's changing

Teams on Windows desktop and Mac gains an efficiency mode for hardware-constrained devices. Microsoft Learn does not describe this feature yet (November 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item states that Teams efficiency mode "improves performance and responsiveness on hardware constrained devices by applying a reduced resource configuration by default, helping maintain meeting quality and responsiveness during collaboration." Microsoft has not published what the reduced configuration switches off or turns down, how Teams decides that a device is hardware-constrained, or whether users can leave the mode.

The roadmap item is marked **Launched**, with a target of May CY2026, release phases General Availability and Targeted Release, and platforms Desktop and Mac. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. No Message center post was supplied with this item.

This is a different feature from efficiency mode in Microsoft Edge, which is governed by Edge policies such as **EfficiencyModeEnabled**; that policy's page describes the Edge browser and does not mention Teams.

## Why it matters

The roadmap says the reduced configuration applies by default, so users on lower-specification machines can see Teams behave differently without anyone in IT choosing it. Expect questions to the service desk from those users, and expect them to look like meeting or performance faults. Because Microsoft has not said what the mode changes or which devices it targets, the service desk cannot yet tell a user exactly what is different or how to restore the previous behaviour.

For most tenants this is a communication task, not a configuration one. It is worth knowing which part of the estate sits near the Teams minimum hardware: the Teams client system requirements page gives a minimum of 4.0 GB RAM on Windows and Mac, and recommends a four-core processor from 2018 or later for large meetings of 10 or more participants. Devices near that floor are the likeliest to be treated as hardware-constrained, though Microsoft has not published the criteria.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes a resource configuration in the client and mentions no new data access.

**Security & identity**
- No change described: the roadmap item says nothing about sign-in, identity or permissions.

**Autonomy & actions**
- The client applies the reduced configuration on its own on devices it treats as hardware-constrained, according to the roadmap. Microsoft Learn documents no admin setting to turn this off or force it on at the time of writing (November 2026).

**Change & support**
- Users on older or low-memory devices can notice a different Teams experience in meetings with no announcement from IT. Without published details of what the mode changes, the service desk has no script for it; prepare a short note from the roadmap text.

## Cost and licensing

**Licence.** The Microsoft Teams service description states that all supported subscription plans are eligible for access to the Teams web client, desktop clients and mobile apps. Efficiency mode is part of the Teams desktop client on Windows and Mac, according to the roadmap item. Nothing specific to efficiency mode is published on that page.

**Meter.** Microsoft publishes no meter or separate price for efficiency mode at the time of writing (November 2026).

**Indirect costs.** Service desk time and user communication. Where users report that Teams is slow on older devices, hardware refresh is a decision this feature may defer or bring into focus; that is the wiki's reading, not Microsoft's.

## Scope

- **Users:** people running Teams on hardware-constrained devices, as the roadmap item puts it. Microsoft has not published how a device qualifies.
- **Platforms:** Desktop and Mac, as the record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Rollout:** marked Launched, target May CY2026, through General Availability and Targeted Release.
- **Reference hardware:** the Teams client system requirements page gives a Windows minimum of 1.1 GHz or faster with two cores and 4.0 GB RAM, and a macOS minimum of a dual core processor and 4.0 GB RAM.
- **Not stated:** whether the mode applies in virtual desktop (VDI) sessions or on the web client; the record lists neither.

## Governance guidance

### Before rollout
- Brief the service desk that Teams on Windows and Mac can apply a reduced resource configuration by default on hardware-constrained devices, using the roadmap wording.
- Identify devices running Teams near the published minimum of 4.0 GB RAM, using your device management inventory, so support staff know who is likeliest to see the change.

### At rollout
- Tell users on older or low-memory devices that Teams may run in a reduced configuration to keep meetings responsive, and where to report problems.
- Record Teams performance tickets from those devices separately so a pattern linked to efficiency mode is visible.

### After rollout
- Watch the Teams client system requirements page and Message center for a Microsoft description of what efficiency mode changes and any admin setting for it.
- Review whether persistent complaints from constrained devices should feed into hardware refresh planning.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams efficiency mode applies to users or devices in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for efficiency mode is documented at the time of writing (November 2026); the roadmap says it applies by default on hardware-constrained devices.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting and no Teams PowerShell parameter for efficiency mode at the time of writing (November 2026): neither the Teams client configuration cmdlet nor the meeting policy cmdlet lists one. Microsoft Edge's **EfficiencyModeEnabled** policy governs efficiency mode in the Edge browser; its page describes Edge and does not mention Teams, so do not treat it as a control over this feature.

## Open questions

- What does the reduced resource configuration change in Teams: video resolution, incoming video streams, background effects or something else? Watch the Teams client documentation on Microsoft Learn.
- How does Teams decide that a device is hardware-constrained, and can an administrator see which devices are in efficiency mode?
- Can users leave efficiency mode, and will Microsoft add a Teams admin center or PowerShell setting to turn it off or force it on? Watch Message center.
- Does efficiency mode apply in VDI sessions, which the roadmap record does not list?

<!-- rationale
risk: Low. The roadmap describes a performance setting in the Teams client that reads no new data and takes no actions; the exposure is support calls about changed behaviour, not data or identity.
cost: Low. Teams desktop clients come with every supported Teams subscription plan, and Microsoft publishes no separate licence or meter for efficiency mode; the known cost is service desk and communication time.
impact: Medium. Users on hardware-constrained Windows and Mac devices get a different default configuration in Teams; users on well-specified devices are not the stated target.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The efficiency-mode performance setting reads no new data. | Found: Searched: '"Teams" "efficiency mode" "data access" "actions"' and '"Teams" "efficiency mode"'; read the roadmap record, Microsoft Teams client and Teams client system requirements. None establishes that the feature reads no new data. | Fix: Replace 'that reads no new data and takes no actions' with 'for which the roadmap describes no new data access or autonomous actions beyond applying the reduced resource configuration'.
- [unsupported, minor] rationale: risk / behaviour: The efficiency-mode performance setting takes no actions. | Found: Searched: '"Teams" "efficiency mode" "data access" "actions"'; read the roadmap record, Microsoft Teams client and Teams client system requirements. They establish the automatic configuration change but no broader assurance that the feature takes no actions. | Fix: Replace 'that reads no new data and takes no actions' with 'for which the roadmap describes no new data access or autonomous actions beyond applying the reduced resource configuration'.
-->
