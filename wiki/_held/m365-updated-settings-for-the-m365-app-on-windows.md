---
title: "Microsoft 365 app on Windows: settings to pin the app to the taskbar"
slug: "m365-updated-settings-for-the-m365-app-on-windows"
roadmapId: 471004
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap item plans settings in the Microsoft 365 app on Windows (now the Microsoft Copilot app) to pin it to the taskbar. Nothing to configure for the item itself; admins who want to pin it for users have a separate admin centre policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "February CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft publishes no licence specific to the app's taskbar-pin settings. The Microsoft 365 admin center policy that pins the Microsoft Copilot app applies only to users who have an active Intune licence."
audiences: ["m365-admin","end-user"]
tags: ["copilot","windows-11","intune","group-policy","m365-admin-center","taskbar-pinning"]
sources:
  - title: "Microsoft 365 Roadmap 471004"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=471004"
    kind: "roadmap"
  - title: "Pin Microsoft Copilot to the Windows taskbar"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-taskbar"
    kind: "learn"
  - title: "Pin Microsoft Copilot to the Windows taskbar using Group Policy"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-app-windows-taskbar-group-policy"
    kind: "learn"
  - title: "Pin Microsoft Copilot Chat in the Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Configure the applications pinned to the taskbar"
    url: "https://learn.microsoft.com/windows/configuration/taskbar/pinned-apps"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Deploy the unified Microsoft Copilot application"
    url: "https://learn.microsoft.com/windows/client-management/deploy-unified-copilot-app"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
videos: []
related: ["group-policy","m365-copilot-simplified-design-for-the-m365-copilot-app","m365-copilot-press-and-hold-win-c-or-copilot-key-to-activate-voice-on-the-m365-copilot-app"]
controls:
  - governs: "Whether the Microsoft Copilot app is pinned to the taskbar on Intune-managed devices, for all or selected groups"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Pin Microsoft Copilot to the Windows taskbar"
      docs: "https://learn.microsoft.com/copilot/implement/pin-copilot-taskbar"
    api: null
    note: "Existing admin policy, not described as governing the in-app settings. Requires the Intune Administrator role; applies only to users with an active Intune licence. Default: Do not pin for anyone."
  - governs: "Taskbar pins on domain-joined or MDM-managed devices through a taskbar layout XML file"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "User Configuration > Policies > Administrative Templates > Start Menu and Taskbar > Start Layout"
      docs: "https://learn.microsoft.com/copilot/implement/pin-copilot-app-windows-taskbar-group-policy"
    api:
      kind: "other"
      call: "./User/Vendor/MSFT/Policy/Config/Start/StartLayout"
      docs: "https://learn.microsoft.com/windows/configuration/taskbar/pinned-apps"
    note: "Computer Configuration has the same policy for device targeting. The API side is the Start CSP OMA-URI, whose value is the content of the XML file. Reapplying the layout overwrites user pin changes."
  - governs: "Admin switch to hide or lock the app's own taskbar-pin settings"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-01-10T23:15:46"
changes:
  - date: "2026-12-03"
    note: "New briefing: roadmap-only in-app pin settings, with the documented admin centre and Group Policy methods for pinning the Microsoft Copilot app."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 43
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "58074ec57e04932d85277908074a49be"
---

## What's changing

Microsoft plans settings in the Microsoft 365 app on Windows that pin the app to the Windows taskbar. The roadmap item gives one sentence: "The Microsoft 365 app on Windows added settings to pin the app to the taskbar." Microsoft Learn does not describe these in-app settings yet, so what follows about their behaviour is the roadmap's description: who sees them, whether they are on by default and whether they pin anything automatically are not stated.

The app has been renamed twice since the item was written. Microsoft's 2025 release notes say "The Microsoft 365 Copilot app (formerly Microsoft 365 app) has a new name and icon", and Microsoft's Windows deployment guidance says "The Microsoft 365 Copilot app is now called Microsoft Copilot". Separately from this item, Microsoft documents an admin setting in the Microsoft 365 admin center, **Pin Microsoft Copilot to the Windows taskbar**, that pins the Microsoft Copilot app on Intune-managed Windows 11 devices, and a Group Policy method for domain-joined devices. Learn does not tie either to this roadmap item.

The roadmap record lists the item as In development, targeted for February CY2025, for General Availability on Desktop in the Worldwide (Standard Multi-Tenant) cloud. The record was last modified in January 2025, so the target date has passed while the status still reads In development.

## Why it matters

For most tenants this is a convenience change: a user who wants the app on the taskbar can put it there from the app. It adds no new data access. What Microsoft has not stated is what happens on arrival: whether the setting is off until a user turns it on, or whether the app offers or applies the pin itself. No source says existing taskbars change.

The practical interest for administrators is consistency. If you already pin apps through a managed taskbar layout, or plan to use the admin centre policy, a user-level pin option adds another way the app reaches the taskbar. Microsoft's taskbar documentation says that when a policy-managed taskbar configuration is reapplied, user changes are overwritten, so expect questions from users whose own pinning choices do not stick on managed devices.

## Risk assessment

**Data exposure**
- No change: Microsoft describes the item only as settings that pin the app, and nothing in it reads or shares new data.

**Security & identity**
- No change: the item adds no sign-in, permission or identity behaviour that Microsoft documents.

**Autonomy & actions**
- No change: pinning places a shortcut on the taskbar; the app does nothing new on its own.

**Change & support**
- On devices where admins manage taskbar pins by policy, a user's own pin or unpin can be undone: Microsoft's taskbar page says user changes are overwritten when the policy-managed configuration is reapplied. Expect support calls if the in-app option and the managed layout disagree.
- The app's name has changed from Microsoft 365 app to Microsoft 365 Copilot app to Microsoft Copilot, so user guidance and screenshots written for the old name will not match what users see.

## Cost and licensing

Microsoft publishes no licence, price or meter for the in-app taskbar-pin settings at the time of writing (December 2026).

The separate admin centre policy that pins the Microsoft Copilot app has its own condition: the [Pin Microsoft Copilot Chat in the Microsoft 365 apps](https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar) page says "This setting applies only to users who have an active Intune license." Group Policy pinning needs Active Directory Domain Services and a network share for the layout file, per [the Group Policy page](https://learn.microsoft.com/copilot/implement/pin-copilot-app-windows-taskbar-group-policy).

The indirect cost is admin time to decide whether pins are managed by policy or left to users, and to update user guidance for the renamed app.

## Scope

- **Users:** the roadmap item names the Microsoft 365 app on Windows. It does not say which users or licences see the settings.
- **Platform and cloud:** Desktop, Worldwide (Standard Multi-Tenant), as the record lists them.
- **Admin pinning policy (separate):** pins the Microsoft Copilot app on the Windows 11 taskbar of Intune-managed devices; configuring it requires the Intune Administrator role. The app must already be installed: Microsoft says that if it isn't, the policy has no effect.
- **Group Policy pinning (separate):** for domain-joined devices managed through on-premises Active Directory Domain Services, using the **Start Layout** policy and a taskbar layout XML file.

## Governance guidance

### Before rollout
- Decide whether taskbar pins for the Microsoft Copilot app are left to users or set by admins, and record which method (admin centre policy for Intune-managed devices, Group Policy for domain-joined devices) applies to which devices.
- Check whether an existing taskbar layout XML is already deployed through Group Policy or the Start CSP, since reapplying it overwrites users' own pin changes.
- Confirm that the Microsoft Copilot app is installed on target devices before setting the admin pinning policy, because Microsoft says the policy has no effect without it.

### At rollout
- Set **Pin Microsoft Copilot to the Windows taskbar** in the Microsoft 365 admin center to **Pin for selected groups** for a pilot group if you want the app pinned, using an account with the Intune Administrator role.
- Update user guidance to use the current name, Microsoft Copilot, and explain where pinning is managed for their device.

### After rollout
- Check on a sample of devices that pins appear as intended; Microsoft says admin centre changes take up to eight hours to apply on Windows 11.
- Watch Message center and the roadmap item for a description of the in-app settings and their default.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Microsoft Copilot app is pinned to the taskbar on Intune-managed devices, for all or selected groups</strong><br><small>Tenant</small><br><small class="controls__note">Existing admin policy, not described as governing the in-app settings. Requires the Intune Administrator role; applies only to users with an active Intune licence. Default: Do not pin for anyone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Pin Microsoft Copilot to the Windows taskbar <a href="https://learn.microsoft.com/copilot/implement/pin-copilot-taskbar" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Taskbar pins on domain-joined or MDM-managed devices through a taskbar layout XML file</strong><br><small class="controls__note">Computer Configuration has the same policy for device targeting. The API side is the Start CSP OMA-URI, whose value is the content of the XML file. Reapplying the layout overwrites user pin changes.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>User Configuration › Policies › Administrative Templates › Start Menu and Taskbar › Start Layout <a href="https://learn.microsoft.com/copilot/implement/pin-copilot-app-windows-taskbar-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>./User/Vendor/MSFT/Policy/Config/Start/StartLayout</code> <a href="https://learn.microsoft.com/windows/configuration/taskbar/pinned-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch to hide or lock the app's own taskbar-pin settings</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The admin centre policy and the Group Policy method are existing ways to pin the Microsoft Copilot app; Microsoft does not describe them as controls over the in-app settings this item adds. Microsoft documents them as alternatives for different device types: the Group Policy page says to use the admin centre setting if devices are managed with Intune, and advises against configuring the equivalent taskbar setting through both Group Policy and Intune/MDM on the same device.

Two Microsoft pages give different paths to the admin centre setting: the feature page gives **Copilot > Settings > View all**, while the Copilot settings overview places it under **Copilot > Settings > User access**. The table uses the feature page.

With **Pin for all devices**, Microsoft says a user who unpins the app keeps that choice at later policy refreshes on Windows 11, version 24H2 with KB5058499 and version 23H2 with KB5058502.

## Open questions

- Are the in-app taskbar-pin settings off until a user turns them on, or does the app offer or apply the pin on its own? Watch the roadmap item and Message center.
- Does the admin centre policy, or a managed taskbar layout, override or hide the in-app pin option on managed devices?
- Will Microsoft add an admin setting, or a Graph policy setting, to hide or lock the in-app pin option?
- The roadmap status is still In development with a February CY2025 target: has the setting shipped under the app's new name, and where is it documented?

<!-- rationale
risk: Low. The item adds a way to pin an app users already have to the Windows taskbar; it reads no new data and Microsoft describes no new access or actions.
cost: Low. The only cost the sources show is admin and communication time; no licence or meter for the in-app settings is published. The separate admin pinning policy applies only to users with an active Intune licence.
impact: Low. Users who open the app's settings see the option; Microsoft has not stated that anything is pinned on arrival.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The in-app taskbar-pin settings add no data access and read or share no new data. | Found: Searched: 'Microsoft 365 app taskbar settings data' and 'Microsoft Copilot pin taskbar data access'; read roadmap, pinning and app deployment pages. None states the data-access behaviour of this in-app setting; a pinning-only description does not establish a no-data-access guarantee. | Fix: Replace the categorical data-access assurances in Why it matters, Data exposure and the risk rationale with 'The roadmap describes taskbar pinning and does not describe any new data access.'
- [unsupported, blocker] Risk assessment: Autonomy & actions / default: The app does nothing new on its own as a result of this change. | Found: Searched: 'Microsoft 365 app pin taskbar default' and 'Microsoft 365 Copilot app settings taskbar automatically'; read roadmap and pinning guidance. None rules out an automatic in-app pin action. The briefing itself says whether the app offers or applies the pin is not stated. | Fix: Replace 'No change: pinning places a shortcut on the taskbar; the app does nothing new on its own.' with 'Microsoft has not stated whether the in-app setting offers or applies the pin automatically.' Keep defaultState as unknown.
- [unsupported, major] Why it matters; rationale: impact / behaviour: Users can currently pin the app from its settings, and users opening those settings see the option. | Found: Searched: 'Microsoft 365 Copilot app Windows pin to taskbar setting' and 'Microsoft 365 app settings to pin'; read roadmap, release-note excerpts and pinning guidance. Only the In development roadmap describes this option; no source confirms its current presentation or recipients. | Fix: Replace 'a user who wants the app on the taskbar can put it there from the app' with 'the roadmap describes an in-app way to pin the app to the taskbar'. Replace the impact rationale's first clause with 'The roadmap describes a taskbar-pinning setting'; retain that Microsoft has not stated what is pinned on arrival.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Why it matters; Risk assessment; Governance guidance: Before rollout / behaviour: Reapplying the policy-managed taskbar layout overwrites user pin changes. | Found: When the taskbar configuration is reapplied, user changes are overwritten. ... When PinGeneration is defined, users can unpin that element, and the pin isn't repinned during the next policy update cycle | Fix: Narrow the unconditional statements in controls[1].note, Why it matters and Before rollout to 'Reapplying the policy-managed taskbar layout can overwrite user pin changes.' The cited page also documents PinGeneration exceptions, so do not imply that every policy always reverses user unpinning. | Source: https://learn.microsoft.com/windows/configuration/taskbar/pinned-apps
-->
