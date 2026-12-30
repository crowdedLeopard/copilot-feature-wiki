---
title: "Microsoft Edge: clearer memory usage and savings in tab hover cards, with separate user settings"
slug: "microsoft-edge-v-157-updated-performance-information-in-tab-hover-cards"
roadmapId: 571692
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 157 tab hover cards show clearer tab memory use and savings from discarded tabs, with separate user settings for preview images and memory information. One existing policy, ShowTabPreviewEnabled, governs both."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The Edge 157 Stable release note and the ShowTabPreviewEnabled policy page name no licence, meter or charge for tab hover cards."
audiences: ["m365-admin","change-adoption"]
tags: ["microsoft-edge","performance","group-policy","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 571692"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571692"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "ShowTabPreviewEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled"
    kind: "learn"
  - title: "AutoDiscardSleepingTabsEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/autodiscardsleepingtabsenabled"
    kind: "learn"
videos: []
related: ["microsoft-edge-simplified-energy-saver","microsoft-edge-energy-saver-toolbar-icon","group-policy","microsoft-edge-vertical-tabs-update"]
controls:
  - governs: "Whether tab previews and memory usage show on hover, enforced so users can't change it"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable tab preview on hover"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled"
    api:
      kind: "other"
      call: "Registry value ShowTabPreviewEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled"
    note: "One Boolean covers previews and memory usage together. Disabled also hides high memory usage alerts. Windows and macOS 141 or later; per profile."
  - governs: "Default for tab previews and memory usage on hover, which users can change"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge - Default Settings (users can override) > Enable tab preview on hover"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled"
    api:
      kind: "other"
      call: "Registry value ShowTabPreviewEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge\\Recommended"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled"
    note: "Recommended mode: the value controls the default for tab previews and memory usage, and users can change both settings."
  - governs: "Admin setting for memory-usage information separately from tab-preview images"
    scope: "other"
    ui: null
    api: null
    note: "Users have separate settings; the Edge policy reference documents ShowTabPreviewEnabled, which covers both together."
  - governs: "Whether Edge automatically discards inactive background tabs"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Sleeping tabs settings > Configure auto discard sleeping tabs"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/autodiscardsleepingtabsenabled"
    api:
      kind: "other"
      call: "Registry value AutoDiscardSleepingTabsEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/autodiscardsleepingtabsenabled"
    note: "Governs discarding itself, which its page says is on when not configured; the page does not describe the hover card."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-05"
roadmapModified: "2026-11-11T00:51:09"
changes:
  - date: "2026-12-04"
    note: "New briefing: Edge 157 tab hover card memory information, the ShowTabPreviewEnabled policy that governs it, and the auto discard policy."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the default state to Not stated, since Microsoft has not stated the initial values of the two new settings, and reworded the impact rationale to match the ShowTabPreviewEnabled policy page."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e9b938a9adce3c2c0c7082e5067a0b99"
---

## What's changing

Microsoft Edge has updated the cards that appear when a user hovers over a tab, so they give clearer information about how much memory the tab uses and how much memory is saved when inactive tabs are discarded. Users also have separate settings for the tab-preview image and for the memory-usage information.

Microsoft's release notes list the change in Stable channel version 157.0.4341.42 (November 05, 2026), after Beta channel version 157.0.4341.10 (October 20, 2026). The release note describes the change as shipped in that Stable release and sets no admin action for it. It does not say whether each of the two new user settings starts on or off.

The hover card is governed by the existing **ShowTabPreviewEnabled** policy (**Enable tab preview on hover**), whose page says it controls whether Edge displays a preview of the tab content and memory usage when the user hovers over a tab. Enabled, Edge shows both and users can't turn them off; disabled, neither is shown, including high memory usage alerts, and users can't turn them on; not configured, users choose.

The roadmap item lists the change as Launched, with a target of November CY2026, for Worldwide (Standard Multi-Tenant) at General Availability on the Web platform. The same Edge 157 release also retired the fading tabs experience.

## Why it matters

This is a small change with one governance wrinkle. Users now get two separate choices, but the policy page describes ShowTabPreviewEnabled as one Boolean that covers tab previews and memory usage together. A tenant that disabled tab previews, for example to stop tab content appearing during screen sharing, also hides the memory figures and high memory usage alerts. A tenant that forces previews on forces the memory information on too.

Microsoft has not stated the initial values of the two new settings; where ShowTabPreviewEnabled is not configured, users choose whether previews and memory usage are shown. Expect a few service desk questions about the memory figures and about tabs reloading after they have been discarded.

## Risk assessment

**Data exposure**
- The tab preview shows a tab's content on hover, which can put another tab's content on screen during a meeting or screen share. The new separate settings let a user hide preview images; ShowTabPreviewEnabled set to disabled hides previews and memory usage together for managed profiles.

**Security & identity**
- Nothing to report: the release note describes memory information and display settings, and no change to sign-in or permissions.

**Autonomy & actions**
- The release note describes information shown on the card, not a change to when tabs are discarded. Edge's auto discard, which its policy page says is turned on by default, discards inactive background tabs and reloads them when the user switches back. The **Configure auto discard sleeping tabs** policy governs that behaviour.

**Change & support**
- Users see memory figures and savings they may ask about, and the same release removed the **Fade inactive tabs** setting.
- Where ShowTabPreviewEnabled is disabled, high memory usage alerts aren't shown on hover, so users lose that cue.

## Cost and licensing

Licensing for this feature is not yet published: the Edge 157 Stable release note and the [ShowTabPreviewEnabled](https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled) policy page name no licence, meter or charge for tab hover cards.

The cost the sources point to is admin time: deciding whether to set ShowTabPreviewEnabled as mandatory, recommended or not at all, and briefing the service desk on the new memory figures.

## Scope

- **Users:** people using Microsoft Edge version 157 or later on the desktop.
- **Policy platforms:** the ShowTabPreviewEnabled policy page lists Windows and macOS version 141 or later as supported, and Android and iOS as not supported. On macOS the preference key is ShowTabPreviewEnabled.
- **Profiles:** the policy is per profile and does not apply to a profile signed in with a Microsoft account.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** shipped in Stable channel version 157.0.4341.42 (November 05, 2026), according to Microsoft's release notes.

## Governance guidance

### Before rollout
- Check whether ShowTabPreviewEnabled is already set in your Edge Group Policy or registry baseline, and whether as mandatory or recommended, because it decides whether users see the memory information at all.
- Decide whether users should choose for themselves (policy not configured), start from a default they can change (recommended) or have previews and memory usage forced on or off together (mandatory).
- Brief the service desk on the new memory figures and on the removal of the Fade inactive tabs setting in the same release.

### At rollout
- Set **Enable tab preview on hover** under Microsoft Edge - Default Settings (users can override) if you want a default without removing user choice.
- Tell users that tab-preview images and memory-usage information now have separate settings, so someone who hides previews for screen sharing can keep the memory figures.

### After rollout
- Check on a managed test profile running Edge 157 that the policy value you chose shows or hides previews and memory usage as the policy page describes.
- Review **Configure auto discard sleeping tabs** if users report tabs reloading when they return to them, since its page says a discarded tab is reloaded.
- Watch the Edge release notes for a policy that sets the memory-usage information separately from preview images.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether tab previews and memory usage show on hover, enforced so users can't change it</strong><br><small class="controls__note">One Boolean covers previews and memory usage together. Disabled also hides high memory usage alerts. Windows and macOS 141 or later; per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable tab preview on hover <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ShowTabPreviewEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default for tab previews and memory usage on hover, which users can change</strong><br><small class="controls__note">Recommended mode: the value controls the default for tab previews and memory usage, and users can change both settings.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge - Default Settings (users can override) › Enable tab preview on hover <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ShowTabPreviewEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge\Recommended</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/showtabpreviewenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin setting for memory-usage information separately from tab-preview images</strong><br><small class="controls__note">Users have separate settings; the Edge policy reference documents ShowTabPreviewEnabled, which covers both together.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Edge automatically discards inactive background tabs</strong><br><small class="controls__note">Governs discarding itself, which its page says is on when not configured; the page does not describe the hover card.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Sleeping tabs settings › Configure auto discard sleeping tabs <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/autodiscardsleepingtabsenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AutoDiscardSleepingTabsEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/autodiscardsleepingtabsenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

ShowTabPreviewEnabled is one Boolean that the policy page applies to tab previews and memory usage together, while users now have separate settings for each. Microsoft Learn documents no Edge policy that sets the memory-usage information on its own at the time of writing (December 2026), and the Edge 157 release note lists no new policy for it.

The mandatory setting removes user choice for both; the recommended setting controls the default for both and users can change either. The policy supports dynamic refresh and applies per profile, but not to a profile signed in with a Microsoft account.

The auto discard policy decides whether Edge discards inactive background tabs. Its page describes auto discard only, not what the hover card shows.

## Open questions

- Where ShowTabPreviewEnabled is not configured, do the new tab-preview image and memory-usage settings start on or off for each user? Watch the Edge release notes and the policy page.
- Will Microsoft add a policy that governs memory-usage information separately from preview images, to match the new user settings?
- Which discards does the hover card's memory-savings figure count: tabs discarded by auto discard only, or other discards as well?

<!-- rationale
risk: Low. The change is information shown on hover; the release note describes no new data access, and the existing ShowTabPreviewEnabled policy can force previews and memory usage on or off.
cost: Low. Admin time to decide the policy and brief the service desk; Microsoft's Edge 157 release note and the policy page name no licence or charge for this feature, so licensing is not yet published.
impact: High. The update changes an existing desktop browser surface; whether previews and memory usage are shown depends on ShowTabPreviewEnabled and the user's settings.
-->
