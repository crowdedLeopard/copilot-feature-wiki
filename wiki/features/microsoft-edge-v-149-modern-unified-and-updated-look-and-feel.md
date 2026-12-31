---
title: "Microsoft Edge: updated look and feel in version 149, aligned with Copilot and Bing"
slug: "microsoft-edge-v-149-modern-unified-and-updated-look-and-feel"
roadmapId: 559993
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 149 changes spacing, corners, fonts and default colours. It is cosmetic and launched in June 2026. Microsoft documents no policy to keep the old look, so the work is updating guides and briefing the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "The Edge release notes and the Edge policy reference name no licence or meter for this change. It arrives with the Microsoft Edge version 149 browser update."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-edge","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 559993"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559993"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge Lifecycle Policy"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-support-lifecycle"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-149-unifying-copilot-chat-policy-controls","microsoft-edge-pdf-viewer-performance-improvement-and-minor-visual-updates"]
controls:
  - governs: "Whether users keep Edge's previous look and feel instead of the version 149 design"
    scope: "tenant"
    ui: null
    api: null
    note: "No policy for the new look is listed among the version 149 policy updates or in the Edge policy reference (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-06"
    note: "New briefing: Edge 149 look-and-feel update, launched in Stable on June 04, 2026, with no documented policy to keep the previous design."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 31 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after the independent check: default state set to Not stated, the fuller July 15, 2026 design description added, and claims about data, spend, roles and affected surfaces narrowed to what Microsoft says."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 33 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 33 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 38
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b54a254dadeeffb575e2dfa869b32a71"
---

## What's changing

Microsoft Edge version 149 changes the browser's look and feel so that it matches Microsoft's other AI surfaces, including Copilot and Bing. The roadmap item and the Edge release notes give the same short description: the change affects "multiple elements of the UX such as spacing, corners, fonts, default colors, etc." The Microsoft 365 Copilot release notes for July 15, 2026 add that the "changes include updated spacing, rounded corners, new font styles, and revised default color schemes". The Stable and Beta release notes give a short visual-change description; Microsoft has not published a before-and-after list of moved menus or controls.

The change first appeared in the Beta channel release notes for version 149.0.4022.8 (May 14, 2026). The Stable channel release notes for version 149.0.4022.52 (June 04, 2026) list it under Feature Updates and say that Microsoft Edge "has updated the Look and Feel". Microsoft lists the visual update in Edge 149 release notes but does not state its default activation or rollout mechanics. The new policies listed for version 149 include none for the new look.

The roadmap item is **Launched**, with a target of June CY2026, release phase General Availability, the Worldwide (Standard Multi-Tenant) cloud and the Web platform. No Message Center post was supplied for this item.

## Why it matters

This is a visible change to the Edge interface. Microsoft's description of this visual update does not identify new data access or data transfers, and Microsoft says the design does not affect browser functionality or security settings. Microsoft documents no feature-specific licence or meter; the expected indirect cost is support and adoption staff time. Internal screenshots may need refreshing where they show the changed visual elements, in guides, training decks and helpdesk scripts, and expect a short spike of "my browser looks different" questions.

Microsoft lists the visual update in Edge 149 release notes but does not state its default activation or rollout mechanics. Microsoft documents no setting that keeps the previous appearance. Holding devices on an older version is not a sound way to avoid it: Microsoft's Edge lifecycle policy says security and servicing updates are only available on the latest Stable and Beta releases.

## Risk assessment

**Data exposure**
- Microsoft's description of this visual update does not identify new data access or data transfers.

**Security & identity**
- Microsoft says the design does not affect browser functionality or security settings. The new policies listed in the version 149 release notes cover other features.

**Autonomy & actions**
- Microsoft describes a visual change without affecting browser functionality.

**Change & support**
- Microsoft describes changes to spacing, corners, fonts and default colours, and Microsoft Learn documents no policy to keep the previous look. Expect helpdesk contacts, and internal screenshots may need refreshing where they show the changed visual elements.
- Check on a test device running version 149 or later which menus and controls look different.

## Cost and licensing

**Licence.** The Edge release notes and the Edge policy reference name no licence for this change. It ships as part of the Microsoft Edge version 149 update, and a licence specific to it is not yet published.

**Meter.** No meter is documented for this change.

**Indirect costs.** Staff time to refresh screenshots, training content and helpdesk articles that show the Edge interface, and to handle questions while the update reaches devices.

## Scope

- **Who:** users of Microsoft Edge version 149 or later. Microsoft lists the visual update in Edge 149 release notes but does not state its default activation or rollout mechanics. The Beta channel received it first, in version 149.0.4022.8 (May 14, 2026). The Stable channel received it in version 149.0.4022.52 (June 04, 2026).
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** the roadmap record lists Web.
- **Roles:** Microsoft has not documented a configuration role specific to this visual change.
- **Prerequisites:** the Edge version 149 update. Nothing else is stated.

## Governance guidance

### Before rollout
- Install Edge version 149 or later on a test device and compare it with your user guides, so you know which screenshots and instructions are now out of date.
- Brief the helpdesk that the new spacing, corners, fonts and default colours come from the Edge version 149 update and are not a fault or a policy change.

### At rollout
- Tell users, in your usual change communication, that Edge looks different from version 149 onwards and that the change comes from Microsoft's update.
- Refresh the screenshots in internal Edge guides and training material.

### After rollout
- Track helpdesk tickets about the Edge appearance for the first weeks and update the guidance where users struggle.
- Watch the Edge Stable release notes for any follow-up changes to the design or any new policy for it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users keep Edge's previous look and feel instead of the version 149 design</strong><br><small>Tenant</small><br><small class="controls__note">No policy for the new look is listed among the version 149 policy updates or in the Edge policy reference (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Edge policy or registry value that keeps Edge's previous look and feel at the time of writing (December 2026). The Edge policy reference lists theme and new tab page policies, but none of them restores the previous design. Holding devices on an earlier Edge version is not a substitute: the Edge lifecycle policy says security and servicing updates are only available on the latest Stable and Beta releases.

## Open questions

- Which specific menus, controls and surfaces changed in version 149, and will Microsoft publish a before-and-after description? Watch the Edge Stable release notes.
- Will Microsoft add a policy that affects the new look, for example for organisation branding or accessibility needs? Watch the Edge policy reference.
- Will further changes to the look and feel follow in later versions as Copilot and Bing change? Watch the roadmap and the Edge release notes.

<!-- rationale
risk: Low. The change is visual: spacing, corners, fonts and default colours. No source describes new data access, new permissions or new actions.
cost: Low. The only cost the sources show is staff time to refresh screenshots, training material and helpdesk scripts. Microsoft publishes no licence specific to this change.
impact: High. The change is a visible redesign of the Edge interface. Microsoft lists the visual update in Edge 149 release notes but does not state its default activation or rollout mechanics.
-->
