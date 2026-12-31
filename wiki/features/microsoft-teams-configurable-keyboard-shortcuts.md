---
title: "Microsoft Teams on Mac: users set their own keyboard shortcuts"
slug: "microsoft-teams-configurable-keyboard-shortcuts"
roadmapId: 490048
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users can reassign the key combination for an action from the Keyboard shortcuts window. It is a personal choice and Microsoft documents no admin setting for it. Brief the helpdesk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Teams desktop client. The Teams service description says all supported subscription plans are eligible for access to the desktop clients. Microsoft publishes no licence requirement specific to custom shortcuts."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","macos","accessibility","personal-settings","user-experience"]
sources:
  - title: "Keyboard shortcuts for Microsoft Teams"
    url: "https://support.microsoft.com/en-us/office/keyboard-shortcuts-for-microsoft-teams-2e8e2a70-e8d8-4a19-949b-4c36dd5292d2"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage Teams with policies"
    url: "https://learn.microsoft.com/microsoftteams/manage-teams-with-policies"
    kind: "learn"
  - title: "Set-CsTeamsClientConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 490048"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490048"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-searchable-keyboard-shortcuts-from-the-dialog-in-teams","microsoft-teams-add-emoji-updated-keyboard-shortcut"]
controls:
  - governs: "Whether users may customise Teams keyboard shortcuts, or receive a standard set"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents shortcut customisation as a user setting in the Teams client. No Teams admin center or PowerShell setting is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-06-18T17:30:36"
changes:
  - date: "2026-12-12"
    note: "New briefing: user-customisable keyboard shortcuts in Teams on Mac, with no admin setting documented at the time of writing."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 33 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 38
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "86f5d70def9b319fcfe601a5eab28795"
---

## What's changing

Teams users can change the keyboard shortcut for an action they use often. The roadmap item says users click the ellipsis and choose **Keyboard shortcuts** from the menu, then customise the shortcut for that action.

Microsoft's support article *Keyboard shortcuts for Microsoft Teams* says users can now customise shortcuts in Teams if the defaults don't suit how they work. A user can change any current shortcut to a different key combination. The article gives the steps on its Windows tab: press Ctrl+Period (.) to open the Keyboard shortcuts window, select **Edit shortcut** on the shortcut you want, then save. Shortcuts must combine a key such as Ctrl, Alt or Shift with a letter or character, and Windows reserves some combinations, such as Ctrl+C and Ctrl+V.

The roadmap item lists Mac as the platform. The article's macOS tab explains how to open the shortcuts list on Mac: press Command+Period (.), or select **Settings and more** and then **Keyboard shortcuts**. At the time of writing (December 2026), the macOS tab does not give the steps for editing a shortcut, and it does not say which key combinations macOS reserves.

The roadmap record lists the item as Rolling out, with a target of June CY2025, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud. The record was last modified on 18 June 2025.

## Why it matters

This is a personal setting, so it changes little for the tenant. It can affect support. When a user has reassigned a shortcut, the key combination in Microsoft's published list or your internal guides may no longer do what the guide says, and a call about a "broken" shortcut may be a customisation. Keyboard users who depend on assistive technology may also find it useful to move an action to keys they can reach more easily.

If nobody acts, users who never open the Keyboard shortcuts window keep the default shortcuts. Microsoft Learn documents no tenant or policy setting that turns customisation off or sets shortcuts for users at the time of writing (December 2026). Administrators cannot standardise shortcuts through any documented control.

## Risk assessment

**Data exposure**
- No change. Microsoft describes reassigning key combinations for existing Teams actions, not any new access to content.

**Security & identity**
- No change. Microsoft describes no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change. A custom shortcut starts an action the user could already take with the mouse or the default keys.

**Change & support**
- A reassigned shortcut no longer matches the published list. Helpdesk scripts that tell a user to "press Command+E to search" can fail for that user. Microsoft Learn documents no admin setting to reset or lock shortcuts at the time of writing (December 2026), so the user changes them back themselves in the Keyboard shortcuts window.
- The Mac instructions are incomplete. The support article gives the editing steps and the reserved-key note only for Windows, so Mac users may try combinations that conflict with macOS shortcuts.

## Cost and licensing

**Licence.** Microsoft publishes no licence condition specific to custom shortcuts. The feature is part of the Teams desktop client. The Microsoft Teams service description (Microsoft Learn) says that "all supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps".

**Meter.** Microsoft documents no meter or usage charge for this feature.

**Indirect cost.** Expect some helpdesk time for shortcut calls, and an update to any internal guide for Teams on Mac that lists key combinations.

## Scope

- **Users:** Teams desktop users who choose to change a shortcut. Each user's change is made in their own Keyboard shortcuts window.
- **Platform:** the roadmap item lists Mac. The support article documents the editing steps on its Windows tab.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability and Targeted Release, per the roadmap record.
- **Admin roles:** Microsoft Learn documents no admin setting, and so no admin role, for this feature at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Tell helpdesk staff that Teams users can reassign shortcuts. When a shortcut "stops working", the first step is to ask the user to open the Keyboard shortcuts window (Command+Period on Mac) and check the current key.
- Find internal guides and training for Teams on Mac that quote key combinations, and add a line saying that a user may have changed them.

### At rollout
- Point accessibility champions and keyboard-first users to Microsoft's *Keyboard shortcuts for Microsoft Teams* article, which explains how to open the shortcuts list on Mac.
- Tell Mac users that the article lists keys reserved by Windows but not by macOS, so they should test a new combination before relying on it.

### After rollout
- Check the macOS tab of the support article for editing steps and reserved keys, and update helpdesk scripts when they appear.
- Watch Message center and the Teams PowerShell reference for any admin setting for shortcut customisation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users may customise Teams keyboard shortcuts, or receive a standard set</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents shortcut customisation as a user setting in the Teams client. No Teams admin center or PowerShell setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

At the time of writing (December 2026), Microsoft documents shortcut customisation only as a user action in the Teams client. Teams policies are managed in the Teams admin center or with the Teams PowerShell module, but no documented policy covers keyboard shortcuts. `Set-CsTeamsClientConfiguration`, which holds the organisation-wide Teams client settings, has no parameter for them. The table shows this gap.

## Open questions

- Do custom shortcuts follow a user to Teams on another Mac or a Windows PC, or to the Teams web app? Watch the *Keyboard shortcuts for Microsoft Teams* support article.
- Which key combinations does Teams on Mac refuse because macOS reserves them? The article gives this only for Windows.
- Can a user reset every shortcut to the default in one step, or must each be changed back by hand?
- Will Microsoft add a Teams policy or `Set-CsTeamsClientConfiguration` parameter to turn customisation off or deploy a standard set? Watch Message center and the Teams PowerShell reference.
- Has the Mac rollout finished? The roadmap still lists it as Rolling out, against a June CY2025 target.

<!-- rationale
risk: Low. Users change the keys for actions they can already take in Teams. Microsoft describes no new data access or permissions.
cost: Low. The Teams service description says all supported subscription plans can use the Teams desktop clients. The only cost is helpdesk time when a user's shortcuts no longer match the published list.
impact: Low. Only users who choose to change a shortcut notice a difference. Everyone else keeps the default shortcuts.
-->
