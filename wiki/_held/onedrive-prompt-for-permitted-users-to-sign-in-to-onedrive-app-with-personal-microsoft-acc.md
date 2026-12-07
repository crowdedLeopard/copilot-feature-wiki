---
title: "OneDrive sync app: prompt to sign in with a personal Microsoft account on Windows devices"
slug: "onedrive-prompt-for-permitted-users-to-sign-in-to-onedrive-app-with-personal-microsoft-acc"
roadmapId: 490064
topic: "modern-work"
products: ["OneDrive"]
summary: "The OneDrive app on Windows prompts users to add a personal Microsoft account already signed in on the device. It is on unless a policy hides it; admins should decide whether to hide the prompt or block personal sync."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The prompt is part of the OneDrive sync app, which Microsoft's sync planning page says is included as part of Windows 10, Windows 11 and Office 2016 or higher. No separate licence or charge for the prompt is published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["onedrive","group-policy","intune","admin-controls","personal-microsoft-accounts","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 490064"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490064"
    kind: "roadmap"
  - title: "IT Admins - Use OneDrive policies to control sync settings"
    url: "https://learn.microsoft.com/sharepoint/use-group-policy"
    kind: "learn"
  - title: "Plan file sync for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/plan-file-sync"
    kind: "learn"
  - title: "Configure settings with Intune"
    url: "https://learn.microsoft.com/sharepoint/configure-sync-intune"
    kind: "learn"
  - title: "Walkthrough - Create an Intune settings catalog policy and compare with on-premises ADMX"
    url: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/tutorial-group-policy-migration"
    kind: "learn"
videos: []
related: ["onedrive-manage-access-to-the-onedrive-photos-desktop-experience","group-policy","settings-catalog","onedrive-admins-can-configure-a-group-policy-to-block-specific-folders-from-onedrive-sync"]
controls:
  - governs: "Whether users can sync a personal OneDrive account on the device, which also removes the prompt"
    scope: "user"
    ui:
      surface: "Group Policy Management Editor"
      path: "User Configuration > Policies > Administrative Templates > OneDrive > Prevent users from syncing personal OneDrive accounts"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKCU\\SOFTWARE\\Policies\\Microsoft\\OneDrive]\"DisablePersonalSync\"=dword:00000001"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Existing sync of a personal OneDrive stops; files already synced stay on the computer. Also available in the Intune settings catalog."
  - governs: "Whether the OneDrive sync app prompts users to sign in with a personal Microsoft account detected on the device"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > OneDrive > Hide toast and activity center notifications that prompt users to sign in to the OneDrive sync app with existing credentials"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKLM\\SOFTWARE\\Policies\\Microsoft\\OneDrive]\"DisableNewAccountDetection\"=dword:00000001"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Device-wide setting. Hides the prompt only; users can still add a personal account to sync by hand."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-04T00:15:19"
changes:
  - date: "2026-12-07"
    note: "New briefing: the personal-account sign-in prompt in the OneDrive app on Windows, with the two OneDrive policies that hide it or block personal sync."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 43
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "33ed91f09e8cbe91e90243ad3366a48e"
---

## What's changing

The OneDrive app on corporate Windows devices now prompts users to sign in with a personal Microsoft account when that account is already signed in on the device. The roadmap item states that the prompt appears only in that case, and that it encourages users to add the personal account to the OneDrive app alongside their work account.

Microsoft Learn documents the prompt as toast and activity center notifications governed by the policy **Hide toast and activity center notifications that prompt users to sign in to the OneDrive sync app with existing credentials** (DisableNewAccountDetection). The policy page says the setting determines whether a user is prompted to sync their Consumer files when a Microsoft Account (MSA) is detected on the device, and that if the setting is disabled or not configured, users are prompted. In other words, the prompt shows unless an administrator has hidden it.

The roadmap item states that organisations that have already disabled personal OneDrive accounts on corporate devices with the DisablePersonalSync policy will not see the prompt. The item is **Launched**, with a target of July CY2025, for General Availability on Desktop in Worldwide (Standard Multi-Tenant).

## Why it matters

Personal OneDrive sync on corporate devices is allowed by default, and this prompt invites users to take it up. Once a personal OneDrive is syncing on a work PC, a file copied from a work folder into the personal OneDrive folder syncs to the user's personal OneDrive, outside the organisation's control. Organisations that have never set a policy on personal accounts should expect more users to start syncing a personal OneDrive after this change.

If nobody acts, users with a personal Microsoft account on the device see the prompt. The decision is whether personal sync is acceptable on corporate devices at all (block it with DisablePersonalSync) or acceptable but not to be encouraged (hide the prompt with DisableNewAccountDetection).

## Risk assessment

**Data exposure**
- Accepting the prompt sets up sync with the user's personal OneDrive, so work files can be copied into a folder that uploads to a personal account. **Prevent users from syncing personal OneDrive accounts** stops new personal sync relationships and stops existing ones; files already synced to the computer stay on the computer.

**Security & identity**
- If a user accepts, a personal account is added to the OneDrive app on a managed device alongside the work account. Hiding the prompt does not remove that option: the policy page says users can still manually configure their Consumer accounts to sync.

**Autonomy & actions**
- No change: the prompt asks the user to sign in; it does not add the account or start sync on its own.

**Change & support**
- Users who see the prompt may ask whether personal sync is allowed at work. Blocking personal sync after users have started it ends their sync with a message that syncing has stopped, which needs communicating first.
- Setting either policy back to **Not configured** does not remove the registry key, so the change does not take effect; set it to **Disabled** to reverse it.

## Cost and licensing

The prompt is part of the OneDrive sync app. Microsoft's page *Plan file sync for SharePoint and OneDrive in Microsoft 365* says the OneDrive sync app is included as part of Windows 10, Windows 11 and Office 2016 or higher. No licence, meter or charge specific to this prompt is published.

The indirect cost is admin time: deciding on personal-account policy, deploying one or both settings through Group Policy or Intune, and briefing users and the service desk.

## Scope

- **Users:** the roadmap item describes users on corporate Windows devices who already have a personal Microsoft account signed in on the device. Organisations that have enabled DisablePersonalSync will not see the prompt, according to the roadmap item.
- **Platforms:** Desktop, as the record lists it. The roadmap item describes Windows devices.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Configuration:** both settings are marked on the policy page as applying to Group Policy and Intune. Microsoft's planning page says that using Group Policy requires that Windows computers be joined to an Active Directory domain, and using Intune requires that the device be managed by Microsoft Intune. The Group Policy templates (.admx and .adml files) are downloaded when the sync app is installed.

## Governance guidance

### Before rollout
- Decide, with security and compliance owners, whether personal OneDrive sync is acceptable on corporate Windows devices, or acceptable but not to be promoted.
- Check whether **Prevent users from syncing personal OneDrive accounts** is already enabled in your Group Policy objects or Intune settings catalog profiles; if it is, users do not see the prompt.
- Brief the service desk that the prompt comes from the OneDrive app and that personal sync is governed by OneDrive policy.

### At rollout
- Enable **Prevent users from syncing personal OneDrive accounts** (User Configuration) where personal sync is not allowed, after telling affected users that existing personal sync will stop.
- Enable **Hide toast and activity center notifications that prompt users to sign in to the OneDrive sync app with existing credentials** (Computer Configuration) where personal sync is allowed but should not be promoted.
- Set each policy to **Enabled** or **Disabled**, not back to **Not configured**, because the registry key is not modified when a setting returns to Not configured.

### After rollout
- Confirm on a sample of devices that the registry values DisablePersonalSync (HKCU) or DisableNewAccountDetection (HKLM) are set to 1, as the policy page suggests for checking a setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can sync a personal OneDrive account on the device, which also removes the prompt</strong><br><small>User</small><br><small class="controls__note">Existing sync of a personal OneDrive stops; files already synced stay on the computer. Also available in the Intune settings catalog.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>User Configuration › Policies › Administrative Templates › OneDrive › Prevent users from syncing personal OneDrive accounts <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKCU\SOFTWARE\Policies\Microsoft\OneDrive]&quot;DisablePersonalSync&quot;=dword:00000001</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the OneDrive sync app prompts users to sign in with a personal Microsoft account detected on the device</strong><br><small class="controls__note">Device-wide setting. Hides the prompt only; users can still add a personal account to sync by hand.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › OneDrive › Hide toast and activity center notifications that prompt users to sign in to the OneDrive sync app with existing credentials <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKLM\SOFTWARE\Policies\Microsoft\OneDrive]&quot;DisableNewAccountDetection&quot;=dword:00000001</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two controls work at different levels. **Prevent users from syncing personal OneDrive accounts** is a User Configuration policy that blocks personal sync outright, which also removes the prompt according to the roadmap item. **Hide toast and activity center notifications...** is a Computer Configuration policy that only hides the prompt; users can still set up personal sync by hand.

The policy page marks both settings as applying to Group Policy and Intune. In Intune, the sync app settings are in the settings catalog: the page *Configure settings with Intune* says that in the settings picker, selecting **OneDrive** shows all the available settings. Group Policy settings apply to all user and computer objects in the container the policy is linked to, and security filtering narrows that to a subset.

## Open questions

- Does the prompt also appear in the OneDrive app on macOS, or only on Windows as the roadmap item describes? Watch the OneDrive policy pages on Microsoft Learn.
- What does the prompt show users, and how often does it reappear after a user dismisses it? Watch the OneDrive release notes.
- Can administrators see which devices have accepted the prompt and now sync a personal OneDrive? Watch the OneDrive sync reporting pages on Microsoft Learn.

<!-- rationale
risk: Medium. The prompt nudges users to sync a personal OneDrive on corporate devices, a route for work files to leave the organisation, but two existing OneDrive policies hide the prompt or block personal sync.
cost: Low. The prompt is part of the OneDrive sync app; the cost is admin time to decide on and deploy two existing Group Policy or Intune settings, and to answer user questions.
impact: Medium. Only users who already have a personal Microsoft account signed in on a corporate Windows device see the prompt, unless an admin has hidden it or blocked personal sync.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Accepting the prompt sets up sync with the user's personal OneDrive. | Found: Searched: OneDrive personal account prompt accept; OneDrive DisableNewAccountDetection notification accept prompt sign in manually start sync. Read use-group-policy and searched sync-release-notes; these describe an invitation to sign in and sync, not the outcome of accepting the prompt. | Fix: Replace 'Accepting the prompt sets up sync with the user's personal OneDrive' with 'The prompt invites users to sign in with their personal Microsoft account and sync their Consumer files', as documented at https://learn.microsoft.com/sharepoint/use-group-policy.
- [unsupported, major] Why it matters / behaviour: Work files uploaded to a personal OneDrive are outside the organisation's control. | Found: Searched: OneDrive personal organization control; OneDrive personal outside organization control. Read use-group-policy, plan-file-sync, OneDrive for personal and OneDrive for work or school; none states the unqualified absence of organisational control over these files. | Fix: Remove ', outside the organisation's control' from the file-copy sentence. The preceding description of personal-account sync already supplies the factual premise for the risk analysis.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The prompt does not add the personal account on its own. | Found: Searched: DisableNewAccountDetection automatically sync; OneDrive DisableNewAccountDetection notification accept prompt sign in manually start sync. Read use-group-policy and searched sync-release-notes; no passage states this automatic-account-addition guarantee. | Fix: Replace the Autonomy & actions bullet with 'The prompt asks users to sign in with their personal Microsoft account.' The roadmap description supports that statement without asserting an undocumented account-addition guarantee.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The prompt does not start sync on its own. | Found: Searched: DisableNewAccountDetection automatically sync; OneDrive DisableNewAccountDetection notification accept prompt sign in manually start sync. Read use-group-policy and searched sync-release-notes; neither states that this prompt cannot start sync itself. | Fix: Replace the Autonomy & actions bullet with 'The prompt asks users to sign in with their personal Microsoft account.' Remove the unsupported guarantee about automatic sync.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Security & identity / behaviour: The OneDrive app can hold a personal account alongside a work account. | Found: Select the Settings icon, then Settings > Account > Add an account. ... Go through the short tutorial, and then select Open my OneDrive folder. If you also use the personal version of OneDrive, you'll see it here. | Fix: Add https://learn.microsoft.com/microsoft-365/admin/setup/files-to-onedrive?view=o365-worldwide to sources to support personal and work accounts coexisting in the app. | Source: https://learn.microsoft.com/microsoft-365/admin/setup/files-to-onedrive?view=o365-worldwide
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Files copied into a syncing OneDrive folder are uploaded to its cloud account. | Found: In File Explorer, go to the files you want to copy. Select the files, and then drag and drop them into your OneDrive folder. Blue circular arrows beside your files mean that they're syncing to the cloud. | Fix: Add https://learn.microsoft.com/microsoft-365/admin/setup/files-to-onedrive?view=o365-worldwide to sources to support the described file-copy and cloud-sync behaviour. | Source: https://learn.microsoft.com/microsoft-365/admin/setup/files-to-onedrive?view=o365-worldwide
-->
