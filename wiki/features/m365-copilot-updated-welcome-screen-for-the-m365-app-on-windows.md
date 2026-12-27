---
title: "Microsoft Copilot app (formerly the Microsoft 365 app) on Windows: welcome message and progress bar while the app loads"
slug: "m365-copilot-updated-welcome-screen-for-the-m365-app-on-windows"
roadmapId: 471447
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a new start-up screen with a welcome message and progress bar for the Windows app. Cosmetic, no documented setting; brief the help desk. The January CY2025 target has passed and the item is still In development."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "January CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Copilot app overview says the app features available for work or school accounts depend on the Microsoft 365 licences assigned to the user. Microsoft publishes no licence, price or meter specific to the welcome screen."
audiences: ["m365-admin","change-adoption"]
tags: ["microsoft-copilot-app","m365-copilot","group-policy","adoption"]
sources:
  - title: "Microsoft 365 Roadmap item 471447"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=471447"
    kind: "roadmap"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot update policies"
    url: "https://learn.microsoft.com/windows/client-management/copilot-update-policy-control"
    kind: "learn"
  - title: "Configure Microsoft Copilot policies"
    url: "https://learn.microsoft.com/windows/client-management/configure-microsoft-copilot-policies"
    kind: "learn"
videos: []
related: ["m365-copilot-simplified-design-for-the-m365-copilot-app","m365-copilot-app-navigation-pane-update","group-policy"]
controls:
  - governs: "Tenant-wide or per-device switch for the new welcome screen"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this screen at the time of writing (December 2026)."
  - governs: "Whether automatic updates to the Microsoft Copilot app are downloaded and applied"
    scope: "other"
    ui:
      surface: "Group Policy (copilotupdate.admx)"
      path: "Administrative Templates > Microsoft Edge Update > Microsoft Copilot > Update policy override"
      docs: "https://learn.microsoft.com/windows/client-management/copilot-update-policy-control"
    api:
      kind: "other"
      call: "Registry HKEY_LOCAL_MACHINE\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate, value Update{C50565E9-CCCF-44B4-BA15-5AC5C6569197} (REG_DWORD): 1 always allow updates, 0 updates disabled"
      docs: "https://learn.microsoft.com/windows/client-management/copilot-update-policy-control"
    note: "Acts on every app update, not this screen. Updates are enabled by default. Applies to Microsoft Copilot version 152 or later."
  - governs: "Which update channel (Stable or Beta) the Microsoft Copilot app follows"
    scope: "other"
    ui:
      surface: "Group Policy (copilotupdate.admx)"
      path: "Administrative Templates > Microsoft Edge Update > Applications > Microsoft Copilot > Target Channel overrides"
      docs: "https://learn.microsoft.com/windows/client-management/copilot-update-policy-control"
    api:
      kind: "other"
      call: "Registry HKEY_LOCAL_MACHINE\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate, value TargetChannel{C50565E9-CCCF-44B4-BA15-5AC5C6569197} (REG_SZ), for example beta"
      docs: "https://learn.microsoft.com/windows/client-management/copilot-update-policy-control"
    note: "Supported only on Windows devices joined to an Active Directory domain. Not configured means the Stable channel."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2024-12-11T00:15:40"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned welcome message and progress bar for the app on Windows, with the app's renames and its update Group Policies."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 42 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "1eac842a5d3585fb302c133260b81d84"
---

## What's changing

Microsoft plans to update the welcome screen of the Microsoft 365 app on Windows so that it shows a welcome message and a progress bar while the app loads. The app has been renamed twice since the roadmap item was written in December 2024: Microsoft's 2025 Microsoft 365 Copilot release notes record that "the Microsoft 365 Copilot app (formerly Microsoft 365 app) has a new name and icon", and Microsoft Learn now states that the Microsoft 365 Copilot app is now called Microsoft Copilot.

Microsoft Learn does not describe this welcome screen at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap does not say whether the new screen is on by default, whether it can be turned off, or what the welcome message contains. No Message Center post about this item was supplied.

The roadmap record lists the item as **In development**, with a target of **January CY2025**, release phases General Availability and Targeted Release, the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud. That target is almost two years past and the record has not been modified since 11 December 2024, so treat the date as out of date rather than as a sign the change has shipped.

## Why it matters

This is a cosmetic change to the screen users see while the app starts. Microsoft has not stated what happens on arrival, and no source says anything about the app changes beyond the screen itself. The practical effect for a service owner is support load: users who notice a new start-up screen may ask whether the app has changed or been replaced, which is likelier given the app's two renames.

The item is also a planning signal of limited value. Its target date passed long ago with no status change, so do not schedule communications against it; wait for a Message center post or a release-notes entry before telling users a date.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes a welcome message and a progress bar, and names no new data the app reads or shows.

**Security & identity**
- No change described: the roadmap names no change to sign-in or to the account the app uses.

**Autonomy & actions**
- No change: a loading screen takes no actions on the user's behalf.

**Change & support**
- Users who open the app on Windows see a different screen while it loads; expect a few help-desk questions, especially from users already unsettled by the app's renames.
- Microsoft Learn documents no setting for this screen at the time of writing (December 2026). The app's update policies act on every update to the app, not on this screen, and Microsoft has not said whether this change is delivered as an app update.

## Cost and licensing

Microsoft publishes no licence, price or meter for the welcome screen. The [Microsoft Copilot app overview](https://learn.microsoft.com/copilot/plan/copilot-app-overview) says the app features available for work or school experiences depend on the Microsoft 365 licences assigned to the user, and that users with a Copilot licence get the full app experience; a start-up screen falls under the app itself rather than any one licensed feature.

Indirect costs are small: a help-desk note and refreshed screenshots in any user guides that show the app starting.

## Scope

- **Users:** people who open the app (now Microsoft Copilot, formerly the Microsoft 365 app) on Windows, per the roadmap record.
- **Platforms:** Desktop, per the record; the roadmap description names Windows.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phases:** General Availability and Targeted Release, as the record lists them.
- **Products:** Microsoft 365 and Microsoft Copilot (Microsoft 365), as the record lists them.
- **Roles and prerequisites:** not stated for this screen.

## Governance guidance

### Before rollout
- Check whether your Windows devices set the **Update policy override** for the Microsoft Copilot app; where it is set to Updates disabled, the app receives no updates of any kind.
- Add a help-desk note that roadmap item 471447 describes a welcome message and progress bar while the app loads, so calls about a new start-up screen can be closed as expected behaviour.
- Decide whether a pilot group of domain-joined devices should follow the Beta channel through **Target Channel overrides** to see app builds before Stable; Microsoft has not said which channel carries this change.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for an entry announcing the welcome screen, since the January CY2025 target has passed with the item still In development.
- Open the app on a pilot device when the screen appears and confirm what the welcome message shows before users ask.

### After rollout
- Replace screenshots of the old start-up screen in user guides and adoption material.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or per-device switch for the new welcome screen</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this screen at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether automatic updates to the Microsoft Copilot app are downloaded and applied</strong><br><small class="controls__note">Acts on every app update, not this screen. Updates are enabled by default. Applies to Microsoft Copilot version 152 or later.</small></td><td data-label="Admin UI"><strong>Group Policy (copilotupdate.admx)</strong><br>Administrative Templates › Microsoft Edge Update › Microsoft Copilot › Update policy override <a href="https://learn.microsoft.com/windows/client-management/copilot-update-policy-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate, value Update{C50565E9-CCCF-44B4-BA15-5AC5C6569197} (REG_DWORD): 1 always allow updates, 0 updates disabled</code> <a href="https://learn.microsoft.com/windows/client-management/copilot-update-policy-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which update channel (Stable or Beta) the Microsoft Copilot app follows</strong><br><small class="controls__note">Supported only on Windows devices joined to an Active Directory domain. Not configured means the Stable channel.</small></td><td data-label="Admin UI"><strong>Group Policy (copilotupdate.admx)</strong><br>Administrative Templates › Microsoft Edge Update › Applications › Microsoft Copilot › Target Channel overrides <a href="https://learn.microsoft.com/windows/client-management/copilot-update-policy-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate, value TargetChannel{C50565E9-CCCF-44B4-BA15-5AC5C6569197} (REG_SZ), for example beta</code> <a href="https://learn.microsoft.com/windows/client-management/copilot-update-policy-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Neither Group Policy row targets the welcome screen: **Update policy override** decides whether any update to the Microsoft Copilot app is downloaded and applied, and **Target Channel overrides** decides whether devices follow the Stable or Beta channel. Turning updates off holds back every app update, fixes included, so it is not a proportionate way to defer a cosmetic change. Both policies come from copilotupdate.admx and apply to Microsoft Copilot version 152 or later; Target Channel overrides is supported only on Windows devices joined to an Active Directory domain. The policy page notes that automatic updates are enabled by default.

## Open questions

- Is this item still planned, given its January CY2025 target has passed, its status is still In development and the app has since been renamed Microsoft Copilot? Watch the roadmap item and Message center.
- Will the new welcome screen appear for every user, and will Microsoft add a setting to turn it off? Watch the Microsoft Copilot policies page on Microsoft Learn.
- Does the welcome message show anything specific to the user or organisation, such as the signed-in name, which matters on shared devices? Watch the Microsoft 365 Copilot release notes.
- Will the change reach devices through the Copilot app's own update channel, and in which channel first? Watch Message center.

<!-- rationale
risk: Low. The roadmap describes a welcome message and a progress bar shown while the app loads, and names no new data access, sign-in change or action.
cost: Low. Microsoft publishes no licence, price or meter for the welcome screen; the only cost the sources show is telling users and the help desk about the new screen.
impact: Low. Users who open the app on Windows see a different screen while it starts; nothing they do in the app is described as changing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A loading screen takes no actions on the user's behalf. | Found: Searched: '"Copilot" "welcome screen" default channel actions'; read the roadmap record and Copilot app overview; searched 2025 release notes for welcome and progress bar. No passage establishes the absence of actions while loading. | Fix: Replace the bullet with 'No new actions described: the roadmap describes a welcome message and progress bar while the app loads.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout / behaviour: A Beta validation group can receive new app versions before devices staying on Stable. | Found: Move a validation group to the Beta channel so it receives new versions before the rest of your devices, which stay on Stable. | Fix: Add 'Deploy the unified Microsoft Copilot application' at https://learn.microsoft.com/windows/client-management/deploy-unified-copilot-app to sources and cite it on the Beta-channel bullet. | Source: https://learn.microsoft.com/windows/client-management/deploy-unified-copilot-app
- [supported, minor] Governance controls / behaviour: Turning app updates off also holds back fixes. | Found: We don't recommend turning off updates. Turning off updates also stops security fixes. | Fix: Cite https://learn.microsoft.com/windows/client-management/deploy-unified-copilot-app on 'Turning updates off holds back every app update, fixes included' and add that page to sources once. | Source: https://learn.microsoft.com/windows/client-management/deploy-unified-copilot-app
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The low impact rating conflicts with the scale for a change to existing user-facing app behaviour. | Found: impact: "low"; 'Users who open the app on Windows see a different screen while it starts'. The scale defines low as 'admins only, or a small opt-in group' and high as 'most users, or a change to default behaviour'. | Fix: Set impact to 'high' and replace its rationale with 'High. The planned welcome-screen change affects the existing start-up experience for people opening the app on Windows.'
-->
