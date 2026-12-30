---
title: "Microsoft Edge: InPrivate windows use the normal tracking prevention setting in version 153"
slug: "microsoft-edge-v-153-tracking-prevention-when-browsing-inprivate"
roadmapId: 530578
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 153 removes the option to force Strict tracking prevention in InPrivate windows; InPrivate now follows the normal setting. Launched; no admin action needed unless your organisation relied on that option."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "unknown"
  notes: "Microsoft's release notes describe this as a change in Microsoft Edge 153 and name no licence. Microsoft Learn publishes no licence for Edge tracking prevention at the time of writing (December 2026)."
audiences: ["m365-admin","security","end-user"]
tags: ["microsoft-edge","group-policy","edge-tracking-prevention"]
sources:
  - title: "Microsoft 365 Roadmap 530578"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=530578"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Tracking prevention in Microsoft Edge"
    url: "https://learn.microsoft.com/microsoft-edge/web-platform/tracking-prevention"
    kind: "learn"
  - title: "TrackingPrevention"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/trackingprevention"
    kind: "learn"
  - title: "InPrivateModeAvailability"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/inprivatemodeavailability"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-153-changes-to-local-ip-address-detection-for-proxy-auto-config-pac-scrip"]
controls:
  - governs: "Tracking prevention level users get, enforced for the profile"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Block tracking of users' web-browsing activity"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/trackingprevention"
    api:
      kind: "other"
      call: "Registry value TrackingPrevention (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/trackingprevention"
    note: "0 Off, 1 Basic, 2 Balanced, 3 Strict. Windows and macOS 78 or later. Not applied to profiles signed in with a Microsoft account. The page does not mention InPrivate."
  - governs: "Separate tracking prevention level for InPrivate windows"
    scope: "user"
    ui: null
    api: null
    note: "The user toggle for Strict in InPrivate was removed in Edge 153; Microsoft Learn documents no policy that replaces it."
  - governs: "InPrivate availability, subject to InPrivateModeUrlAllowlist taking precedence"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Configure InPrivate mode availability"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/inprivatemodeavailability"
    api:
      kind: "other"
      call: "Registry value InPrivateModeAvailability (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/inprivatemodeavailability"
    note: "Existing control: 0 available, 1 disabled, 2 forced. InPrivateModeUrlAllowlist takes precedence and can permit matching URLs even when InPrivate is disabled. Does not set the tracking prevention level."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-12-08"
    note: "New briefing: Edge 153 removed the Strict-for-InPrivate toggle; covers the TrackingPrevention and InPrivate availability policies."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: InPrivateModeUrlAllowlist takes precedence over InPrivate availability; risk now notes InPrivate can use Off; removed unsupported site-behaviour claims; narrowed the prerequisites statement."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "7180930e00004c3e8aece6a447e64bc1"
---

## What's changing

Microsoft Edge no longer lets users apply a separate, stricter tracking prevention level to InPrivate windows: InPrivate browsing now uses the same tracking prevention setting as a normal window.

Microsoft's release notes for Edge Stable 153 (153.0.4234.32, September 10, 2026) say the toggle that let users select "Strict" tracking prevention for InPrivate mode has been removed, and that it is no longer available in `edge://settings/privacy/trackingPrevention` or on the InPrivate new tab page. Tracking prevention itself is unchanged: users still pick Basic, Balanced or Strict, and Microsoft's tracking prevention page names Balanced as the default level. What changes is that whatever level the profile uses now applies in InPrivate windows too.

The change was first announced in the Edge 146 release notes (Beta on February 19, 2026, Stable on March 13, 2026) as a controlled feature rollout. The roadmap item lists it as Launched, with a target of September CY2026, for Worldwide (Standard Multi-Tenant), General Availability, platform Web.

The sources disagree on one point. At the time of writing (December 2026), Microsoft's developer page "Tracking prevention in Microsoft Edge" still tells users to go to `edge://settings/privacy` and click **Always use "Strict" tracking prevention when browsing InPrivate**, the option the 153 release notes say is gone. The release notes are the later statement about this change.

## Why it matters

For most tenants this is a privacy-setting tidy-up, not a governance event. It matters where people, or your own guidance, relied on InPrivate as a stricter mode: anyone who had turned on Strict for InPrivate alone now gets their normal level there, which is Balanced unless they or a policy changed it. Balanced blocks fewer tracker resource loads than Strict, according to Microsoft's tracking prevention table, so those users see slightly more third-party tracking content in InPrivate than before.

If nobody acts, the change has already reached users on Edge 153 or later.

## Risk assessment

**Data exposure**
- Users who had forced Strict in InPrivate now get their normal level there. Under Balanced, Microsoft's table shows advertising and analytics trackers are no longer blocked from loading, as they are under Strict. Where that matters, the TrackingPrevention policy can enforce Strict for the whole profile (see the controls table).

**Security & identity**
- Microsoft’s table gives Basic, Balanced and Strict the same cryptomining and fingerprinting blocking entries; this does not cover tracking prevention being turned off.

**Autonomy & actions**
- No change: the feature takes no action on its own beyond applying the existing setting to InPrivate windows.

**Change & support**
- Internal guidance or training that tells users to switch on Strict for InPrivate is now out of date, as is Microsoft's own developer page describing that option. Expect a few help desk questions from users who look for the toggle.

## Cost and licensing

Microsoft's Edge 153 release notes describe this as a change in the browser and name no licence, and Microsoft Learn publishes no licence for Edge tracking prevention at the time of writing (December 2026). Microsoft documents no meter or charge for this change.

The indirect cost is small: updating any internal guidance that mentions the InPrivate Strict option, and deciding whether to enforce a tracking prevention level by policy instead.

## Scope

- **Who**: every Edge user on version 153 or later. The visible change affects users who had turned on Strict tracking prevention for InPrivate.
- **Clouds**: the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Platforms**: the roadmap item lists Web. The TrackingPrevention policy page lists Windows and macOS (version 78 or later) as supported and Android and iOS as not supported.
- **Rollout**: shipped in Edge Stable 153.0.4234.32 on September 10, 2026; earlier Edge 146 notes described a controlled feature rollout.
- **Prerequisites**: the Edge 153 release-note entry lists no additional prerequisites.

## Governance guidance

### Before rollout
- Check whether your Edge baseline sets the TrackingPrevention policy (**Block tracking of users' web-browsing activity**), since that level now also governs InPrivate windows.
- Decide, with your privacy or security lead, whether users who relied on Strict in InPrivate should have Strict enforced for the whole profile through that policy.

### At rollout
- Remove references to the "Always use Strict tracking prevention when browsing InPrivate" option from internal browser guidance and training material.
- Brief the help desk that the toggle is gone in Edge 153 and that InPrivate now follows the user's normal tracking prevention level.

### After rollout
- Test any line-of-business sites that staff open in InPrivate against the tracking prevention level your policy sets, if you set it to Strict.
- Review InPrivate availability (**Configure InPrivate mode availability**) if your organisation's reason for allowing InPrivate was its stricter tracking protection.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tracking prevention level users get, enforced for the profile</strong><br><small>User</small><br><small class="controls__note">0 Off, 1 Basic, 2 Balanced, 3 Strict. Windows and macOS 78 or later. Not applied to profiles signed in with a Microsoft account. The page does not mention InPrivate.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Block tracking of users' web-browsing activity <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/trackingprevention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value TrackingPrevention (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/trackingprevention" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate tracking prevention level for InPrivate windows</strong><br><small>User</small><br><small class="controls__note">The user toggle for Strict in InPrivate was removed in Edge 153; Microsoft Learn documents no policy that replaces it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>InPrivate availability, subject to InPrivateModeUrlAllowlist taking precedence</strong><br><small>User</small><br><small class="controls__note">Existing control: 0 available, 1 disabled, 2 forced. InPrivateModeUrlAllowlist takes precedence and can permit matching URLs even when InPrivate is disabled. Does not set the tracking prevention level.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Configure InPrivate mode availability <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/inprivatemodeavailability" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value InPrivateModeAvailability (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/inprivatemodeavailability" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no policy that sets a separate tracking prevention level for InPrivate windows at the time of writing (December 2026); with the toggle removed, the TrackingPrevention policy is the documented way to enforce one level. Its page does not mention InPrivate, so confirm in a pilot that the enforced level applies in InPrivate windows. Its page also says it does not apply to a profile signed in with a Microsoft account. InPrivateModeAvailability controls InPrivate availability, subject to InPrivateModeUrlAllowlist taking precedence; it does not set the tracking prevention level.

## Open questions

- Does the level enforced by the TrackingPrevention policy apply in InPrivate windows exactly as in normal windows? Watch the policy page on Microsoft Learn.
- Will Microsoft update the "Tracking prevention in Microsoft Edge" developer page, which still describes the InPrivate Strict option? Watch that page.
- Does the removed toggle still apply on Edge for Android or iOS, which the TrackingPrevention policy does not support? Watch the Edge release notes.

<!-- rationale
risk: Low. InPrivate now uses the normal tracking prevention setting, including Off if tracking prevention is disabled. Only users who had chosen Strict for InPrivate alone get less blocking there, and the TrackingPrevention policy still sets the level centrally.
cost: Low. The only cost the sources show is admin time to answer questions about the missing toggle; Microsoft publishes no licence specific to this change.
impact: Low. The visible change is one removed toggle in Edge privacy settings and on the InPrivate new tab page; users who never turned it on see no difference.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action; Governance guidance / consistency: The action rating is none despite guidance requiring a policy decision and communication about an automatic change. | Found: action: "none" Decide, with your privacy or security lead, whether users who relied on Strict in InPrivate should have Strict enforced for the whole profile through that policy. Brief the help desk that the toggle is gone in Edge 153 | Fix: Change action from "none" to "prepare". The assessment scale assigns prepare to an automatic low-risk change needing a decision or communication; none means awareness only, with nothing to configure or decide.
-->
