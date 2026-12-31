---
title: "Microsoft Edge: energy saver toolbar icon with a temporary off option"
slug: "microsoft-edge-energy-saver-toolbar-icon"
roadmapId: 582587
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Microsoft plans a toolbar icon that shows when Edge energy saver is active and lets users turn it off temporarily. Brief laptop users and check how it fits your BatterySaverModeAvailability policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item and the BatterySaverModeAvailability policy page name no licence or charge for energy saver or its toolbar icon."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-edge","performance","policy","admin-controls","user-experience","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Edge: Energy saver toolbar icon"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582587"
    kind: "roadmap"
  - title: "BatterySaverModeAvailability"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
videos: []
related: ["microsoft-edge-simplified-energy-saver","group-policy"]
controls:
  - governs: "Whether and when energy saver is active, enforced so users can't change it"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Performance > Configure when energy saver is active"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value BatterySaverModeAvailability (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability"
    note: "Edge 160 or later, Windows and macOS. 0 turns off energy saver; 1 activates it when unplugged and the battery is low. Governs energy saver, not the icon."
  - governs: "Default energy saver setting that users can override"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge - Default Settings (users can override) > Performance > Configure when energy saver is active"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge\\Recommended, value BatterySaverModeAvailability (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability"
    note: "Recommended setting: users can override it. A mandatory EfficiencyModeEnabled, EfficiencyMode or EfficiencyModeOnPowerEnabled setting takes precedence over it."
  - governs: "Whether the energy saver toolbar icon and its temporary off option are shown"
    scope: "other"
    ui: null
    api: null
    note: "The Edge policy reference lists no policy for this icon at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "First briefing for the roadmap item: planned energy saver toolbar icon, with BatterySaverModeAvailability as the documented energy saver control."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "e1390747914d8ab45d8ff972ede417aa"
---

## What's changing

Microsoft plans to add an icon to the Microsoft Edge toolbar that appears when energy saver is active. According to the roadmap item, users will be able to see when energy saver is active and will have an option to turn the feature off temporarily from the toolbar.

Microsoft Learn does not describe the toolbar icon yet, so what follows about its behaviour is the roadmap's description. Learn does document the energy saver setting the icon reports on: the BatterySaverModeAvailability policy, available from Edge version 160, configures when energy saver becomes active, and its page says energy saver "reduces resource usage to help extend battery life" and that energy saver controlled by this policy "is active only on devices with a battery while they are unplugged".

The roadmap item lists the status as In development, with a target of April CY2027 and General Availability as the release phase. These are Microsoft's targets, not commitments. No Edge version for the icon is given.

## Why it matters

The icon makes energy saver visible to users and, per the roadmap, gives them an option to turn it off temporarily from the toolbar. Expect users who notice the icon for the first time to ask the help desk what it means, and expect some to turn energy saver off, giving up the battery saving it is meant to provide on that device.

Microsoft has not stated whether the icon appears with no admin action or whether a policy can hide it. Organisations that enforce energy saver through BatterySaverModeAvailability should find out, before the April CY2027 target, whether the temporary off option honours a mandatory policy setting, because the roadmap does not say.

## Risk assessment

**Data exposure**

- No change: the roadmap description concerns an indicator and an on/off option for energy saver, and mentions no new data access.

**Security & identity**

- No change: the roadmap description mentions no sign-in, identity or permission change.

**Autonomy & actions**

- The temporary off option lets a user stop energy saver from the toolbar. The BatterySaverModeAvailability page states that when the policy is mandatory, users can't change the energy saver setting; whether that also removes or disables the toolbar option is not yet documented.

**Change & support**

- A new toolbar icon appears on battery-powered devices when energy saver is active. Brief the help desk so that calls about an unfamiliar icon, or about shorter battery life after a user switched energy saver off, are answered first time.
- How long "temporarily" lasts is not described in the roadmap item, so support staff cannot yet tell users when energy saver comes back on.

## Cost and licensing

No licence, meter or charge is stated for the energy saver toolbar icon on the roadmap item, and the BatterySaverModeAvailability policy page lists no licence requirement. A licence for the feature is not yet published.

The cost the sources show is indirect: admin time to check energy saver policy settings, and help desk and communications time when the icon appears.

## Scope

The roadmap item lists Microsoft Edge, the Worldwide (Standard Multi-Tenant) cloud, the Web platform and General Availability as the release phase. Status is In development with a target of April CY2027.

The icon reports on energy saver, which the BatterySaverModeAvailability page describes as active only on devices with a battery while they are unplugged. That policy lists Windows and macOS from version 160 and marks Android and iOS as not supported. Which platforms and which Edge version will show the toolbar icon is not stated in the roadmap item.

## Governance guidance

### Before rollout

- Record whether BatterySaverModeAvailability is set in Group Policy or the registry, whether it is mandatory or recommended, and which value (0 or 1) is in use.
- Check whether the older EfficiencyMode, EfficiencyModeEnabled or EfficiencyModeOnPowerEnabled policies are still deployed, since BatterySaverModeAvailability takes precedence over them and the policy reference lists them as deprecated.
- Decide whether users may switch energy saver off themselves; if not, plan to deploy BatterySaverModeAvailability as mandatory and test the toolbar option against it when it arrives.

### At rollout

- Tell laptop users what the energy saver icon means and that switching it off shortens battery life.
- Test on a pilot laptop, unplugged and with a low battery, whether the temporary off option is offered when BatterySaverModeAvailability is mandatory.

### After rollout

- Watch help desk tickets for battery and performance complaints from users who switched energy saver off.
- Check the Microsoft Edge policy reference for a policy covering the energy saver toolbar icon, and add it to your baseline if one is published.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether and when energy saver is active, enforced so users can't change it</strong><br><small class="controls__note">Edge 160 or later, Windows and macOS. 0 turns off energy saver; 1 activates it when unplugged and the battery is low. Governs energy saver, not the icon.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Performance › Configure when energy saver is active <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value BatterySaverModeAvailability (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default energy saver setting that users can override</strong><br><small class="controls__note">Recommended setting: users can override it. A mandatory EfficiencyModeEnabled, EfficiencyMode or EfficiencyModeOnPowerEnabled setting takes precedence over it.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge - Default Settings (users can override) › Performance › Configure when energy saver is active <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge\Recommended, value BatterySaverModeAvailability (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/batterysavermodeavailability" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the energy saver toolbar icon and its temporary off option are shown</strong><br><small class="controls__note">The Edge policy reference lists no policy for this icon at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

BatterySaverModeAvailability decides whether and when energy saver is active, and so whether the icon has anything to show; it is not documented as a control over the icon itself. Its page states that a mandatory setting stops users changing the energy saver setting, that a recommended setting lets users override it, and that if the policy is not configured, existing energy saver settings and policies continue to apply.

BatterySaverModeAvailability takes precedence over EfficiencyModeEnabled, EfficiencyMode and EfficiencyModeOnPowerEnabled, except that a mandatory setting of any of those three takes precedence over a recommendation from BatterySaverModeAvailability. The Microsoft Edge policy reference lists those three older policies as deprecated.

The Edge policy reference documents no policy for the energy saver toolbar icon or its temporary off option at the time of writing (December 2026).

## Open questions

- Will a policy let administrators hide the energy saver toolbar icon or remove the temporary off option? Watch the Microsoft Edge policy reference and Message center.
- Does the temporary off option respect BatterySaverModeAvailability when it is set as mandatory?
- How long does "temporarily" last, and what turns energy saver back on?
- Which Edge version and platforms will show the icon, given the roadmap target of April CY2027?

<!-- rationale
risk: Low. The roadmap describes a visible indicator and a temporary off option for an existing battery-saving feature, with no new data access or identity change.
cost: Low. The only cost the sources show is admin time to brief users and check energy saver policy; no licence or charge for the icon is yet published.
impact: Medium. Users on battery-powered devices see the icon whenever energy saver is active, and can switch energy saver off for a while from it.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout, second bullet; Governance controls table / consistency: The checklist asks administrators to inspect three older policies that have no controls-table rows. | Found: Checklist: 'Check whether the older EfficiencyMode, EfficiencyModeEnabled or EfficiencyModeOnPowerEnabled policies are still deployed'. The table covers mandatory and recommended BatterySaverModeAvailability and an undocumented icon control, not these three policies. | Fix: Remove the Before rollout bullet beginning 'Check whether the older EfficiencyMode'. Retain the precedence and deprecation explanation in Governance controls; do not add control rows.
-->
