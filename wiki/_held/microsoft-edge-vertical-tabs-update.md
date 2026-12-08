---
title: "Microsoft Edge: vertical tabs update"
slug: "microsoft-edge-vertical-tabs-update"
roadmapId: 569217
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge is reimplementing its vertical tabs, now targeted for January CY2027. The roadmap says no admin action is required; the existing VerticalTabsAllowed policy decides whether users can use the vertical layout at all."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item, the VerticalTabsAllowed policy page and the Microsoft Edge for Business page name no licence or charge for vertical tabs or for this update."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-edge","user-experience","group-policy","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 569217"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569217"
    kind: "roadmap"
  - title: "VerticalTabsAllowed"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
videos: []
related: ["group-policy","microsoft-edge-v-149-modern-unified-and-updated-look-and-feel"]
controls:
  - governs: "Whether users can use the vertical tab layout"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Configures availability of a vertical layout for tabs on the side of the browser"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value VerticalTabsAllowed (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed"
    note: "VerticalTabsAllowed controls whether users can access the vertical tab layout. Per profile; needs a browser restart."
confidence: "medium"
created: "2026-11-23"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-11-23"
    note: "First briefing for roadmap item 569217, based on the roadmap description and the VerticalTabsAllowed policy page."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the independent check: removed an unsupported sentence about browser-wide policies and restated the VerticalTabsAllowed scope as the policy reference describes it."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-08"
    note: "Target moved from December CY2026 to January CY2027; default state now reflects the roadmap's statement that no admin action is required, and the Edge Beta release notes were re-checked."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-08"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "ecb4642af6d2311aa03be0567d221024"
---

## What's changing

Microsoft Edge is rebuilding how vertical tabs work. The roadmap item says Edge is updating its vertical tab implementation and architecture, and reimplementing capabilities across the pane, layout, controls, tab behaviour, visual treatments and embedder customisations. It states that no admin action is required, so the update is planned to reach Edge without an administrator switching it on.

Vertical tabs already exist as a layout in which tabs sit down the side of the browser instead of along the top. The [VerticalTabsAllowed policy page](https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed) describes it as an alternative layout, and says that if the policy is enabled or not configured the tab layout remains at the top, but a user has the option to turn on vertical tabs on the side. Microsoft Learn does not describe the update itself at the time of writing (December 2026), so what it changes in practice is known only from the roadmap's description.

The roadmap record lists the status as In development, with a target of January CY2027 (previously December CY2026), for Worldwide (Standard Multi-Tenant) and the Web platform, in the General Availability release phase. The date is a target, not a commitment.

## Why it matters

This is a rebuild of a user-facing layout, not a new capability, so the change falls mainly on users who already work with vertical tabs and on the help desk that supports them. Because Microsoft has not described what looks or behaves differently, treat it as a change to communicate rather than one to configure.

If nobody acts, the update is planned to arrive with Edge, as the roadmap says no admin action is required. Microsoft has not said whether users who keep tabs at the top see anything new. Administrators who disable vertical tabs already have a documented policy for it, and should confirm that setting still holds once the update reaches their Edge channel.

## Risk assessment

**Data exposure**
- No change is described: the roadmap item mentions layout, controls and visual treatments and names no new data the feature reads or sends.

**Security & identity**
- No change is described: the roadmap item names no sign-in, permission or identity change.

**Autonomy & actions**
- No change is described: vertical tabs is a layout the user operates, and the roadmap names no autonomous behaviour.

**Change & support**
- The roadmap says embedder customisations are reimplemented. Confirm whether any customisation your organisation relies on in the browser frame is affected, because Microsoft Learn does not describe what changes.
- Users who already use vertical tabs may see differences in the pane, layout, controls and tab behaviour. Prepare help-desk notes once Microsoft publishes what changes.
- The VerticalTabsAllowed policy needs a browser restart to apply, so a change to it is not picked up by running browsers.

## Cost and licensing

Microsoft has not published a licence or charge for the vertical tabs update. The roadmap item names no licence, the [VerticalTabsAllowed policy page](https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed) names none, and the [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page describes the work browser experience without naming a licence for vertical tabs.

The cost the sources show is indirect: admin time to check policy settings and communicate with users. Microsoft documents no meter or spending setting for this feature.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant), the Web platform and the General Availability release phase for item 569217; it lists no other cloud. The record does not name the Edge versions or release channels that carry the update.

The VerticalTabsAllowed policy page lists support for Windows and macOS from version 88 and states that Android and iOS are not supported. The policy is per profile and does not apply to a profile that is signed in with a Microsoft account. Whether the update follows the same platform support is not stated.

## Governance guidance

### Before rollout
- Inventory whether VerticalTabsAllowed is set in your Group Policy or registry baselines, and record its current value.
- Decide whether vertical tabs should stay available to users; if not, disable VerticalTabsAllowed before the update arrives.
- Draft a short notice for users and the help desk that says the vertical tabs layout is being updated and that Microsoft has not yet detailed what changes.

### At rollout
- Watch the roadmap item and the Edge release notes for the version that carries the update and for any new policy.
- Test the update on a pilot group with vertical tabs turned on, checking the pane, tab controls and any browser customisations your organisation uses.

### After rollout
- Confirm that VerticalTabsAllowed still behaves as set on pilot devices: with the policy disabled, vertical tabs should not be offered to users.
- Collect help-desk tickets that mention tabs and update the notice with what users actually see.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use the vertical tab layout</strong><br><small>User</small><br><small class="controls__note">VerticalTabsAllowed controls whether users can access the vertical tab layout. Per profile; needs a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Configures availability of a vertical layout for tabs on the side of the browser <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value VerticalTabsAllowed (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The VerticalTabsAllowed policy page documents a policy that can be set as mandatory but not recommended, is per profile, and needs a browser restart to take effect. Disabling it removes the vertical tab layout as an option for users; enabling it or leaving it unset leaves tabs at the top and lets the user turn vertical tabs on. On macOS the same page gives the preference key name VerticalTabsAllowed.

The policy reference describes its scope as access to the vertical tab layout. Microsoft has not said whether it will govern the reimplemented vertical tabs in the same way, or whether new policies will accompany the update.

## Open questions

- What changes for users in the updated vertical tabs, and where will Microsoft document it (Edge release notes, Message center)?
- Do users who keep tabs at the top see any change, or only those who have vertical tabs turned on?
- Will VerticalTabsAllowed continue to govern the updated implementation, and will any new policy be added?
- Which Edge version and release channel carry the update, and does it reach Windows and macOS only, as the current policy page lists?
- Which embedder customisations does the roadmap mean, and could any enterprise configuration be affected?

<!-- rationale
risk: Low. The roadmap describes a rebuild of an existing browser layout and states that no admin action is required; it describes no new data access, sign-in change or autonomous behaviour.
cost: Low. The only cost the sources show is admin and communication time; Microsoft has not published a licence or charge for this update.
impact: Low. The VerticalTabsAllowed policy page describes vertical tabs as an option a user turns on, so users who have turned it on are the likeliest to notice; the roadmap does not say who is affected.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing: previously December CY2026; changes: 2026-12-08 / date: The roadmap previously targeted December CY2026. | Found: Searched: '"569217" "December"'; 'Microsoft Edge vertical tabs update 569217 new policies release channels January 2027 December 2026'. Opened the cited roadmap URL; the supplied record gives January CY2027 only and contains no previous target. | Fix: Remove '(previously December CY2026)' from What's changing. Replace the December-to-January assertion in the 2026-12-08 change note with 'The current roadmap target is January CY2027.' The supplied record does not establish the previous target.
- [contradicted, blocker] Governance controls: final paragraph; Open questions / applicability: Microsoft has not confirmed that VerticalTabsAllowed governs the reimplemented vertical tabs. | Found: Configures whether a user can access an alternative layout where tabs are vertically aligned on the side of the browser instead of at the top. If you disable this policy, then the vertical tab layout isn't available as an option for users. | Fix: The reference scopes this policy to access to the vertical tab layout, without excluding a reimplementation. Replace the last sentence of Governance controls with 'Microsoft has not said whether new policies will accompany the update.' Replace the related Open questions bullet with 'Will any new policy be added?' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/verticaltabsallowed
-->
