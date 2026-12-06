---
title: "Microsoft Edge: updated look and feel in version 149, aligned with Copilot and Bing"
slug: "microsoft-edge-v-149-modern-unified-and-updated-look-and-feel"
roadmapId: 559993
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 149 changes spacing, corners, fonts and default colours for everyone who updates. It is cosmetic and launched in June 2026. Microsoft documents no policy to keep the old look, so the work is updating guides and briefing the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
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
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 31
  confirmed: 25
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "42a3b368e42e2575ebe0d4d444c008d6"
---

## What's changing

Microsoft Edge version 149 changes the browser's look and feel so that it matches Microsoft's other AI surfaces, including Copilot and Bing. The roadmap item and the Edge release notes give the same short description: the change affects "multiple elements of the UX such as spacing, corners, fonts, default colors, etc." Microsoft has not published a fuller description of the new design, or a list of what moved, on Microsoft Learn.

The change first appeared in the Beta channel release notes for version 149.0.4022.8 (May 14, 2026). The Stable channel release notes for version 149.0.4022.52 (June 04, 2026) list it under Feature Updates and say that Microsoft Edge "has updated the Look and Feel". So it reaches users with the normal Stable update and does not wait for an administrator to turn it on. The new policies listed for version 149 include none for the new look.

The roadmap item is **Launched**, with a target of June CY2026, release phase General Availability, the Worldwide (Standard Multi-Tenant) cloud and the Web platform. No Message Center post was supplied for this item.

## Why it matters

This is a visible change for every Edge user, with no new data, identity or spend exposure. The cost is to support and adoption teams. Screenshots in internal guides, training decks and helpdesk scripts that show the Edge frame, menus or new tab page will no longer match what users see, and expect a short spike of "my browser looks different" questions as devices update.

If nobody acts, users get the new look when their Edge updates to version 149 or later. Microsoft documents no setting that keeps the previous appearance. Holding devices on an older version is not a sound way to avoid it: Microsoft's Edge lifecycle policy says security and servicing updates are only available on the latest Stable and Beta releases.

## Risk assessment

**Data exposure**
- No change. Microsoft describes only visual changes (spacing, corners, fonts, default colours), and no source says the update reads or sends anything new.

**Security & identity**
- No change to sign-in, profiles or policies is described for this item. The new policies listed in the version 149 release notes cover other features.

**Autonomy & actions**
- No change. The update adds no capability that acts on the user's behalf.

**Change & support**
- Users notice a different frame, fonts and default colours as soon as Edge updates, and Microsoft Learn documents no policy to keep the previous look. Expect helpdesk contacts and out-of-date screenshots in internal guidance.
- Microsoft has not published the specific design changes, so support teams cannot say in advance which menus or controls moved. Check this on a test device running version 149 or later.

## Cost and licensing

**Licence.** The Edge release notes and the Edge policy reference name no licence for this change. It ships as part of the Microsoft Edge version 149 update, and a licence specific to it is not yet published.

**Meter.** No meter is documented for this change.

**Indirect costs.** Staff time to refresh screenshots, training content and helpdesk articles that show the Edge interface, and to handle questions while the update reaches devices.

## Scope

- **Who:** users of Microsoft Edge once their browser updates to version 149 or later. The Beta channel received it first, in version 149.0.4022.8 (May 14, 2026). The Stable channel received it in version 149.0.4022.52 (June 04, 2026).
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** the roadmap record lists Web.
- **Roles:** Microsoft documents no setting for this change, so no admin role is involved.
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
impact: High. Every Microsoft Edge user who updates to version 149 or later sees the new look. It changes what the browser looks like by default.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing; Why it matters; Scope; rationale: impact / default: The change is on by default and every user sees it immediately after updating to version 149 or later, without administrator enablement. | Found: Searched: Edge 149 Look and Feel default users automatic; default automatically rollout visual refresh; prerequisites administrator role enable. Read Stable/Beta entries, Copilot release notes and Edge policies; no passage states universal immediate activation or the default. | Fix: Set defaultState to unknown. Replace claims of universal or immediate activation in the summary, What's changing, Why it matters, Risk assessment, Scope and impact rationale with: 'Microsoft lists the visual update in Edge 149 release notes but does not state its default activation or rollout mechanics.' Keep impact high as a judgement about a visible redesign, not a guarantee that every updated user sees it immediately.
- [contradicted, blocker] What's changing; Risk assessment: Change & support / absence: Microsoft Learn has published no fuller description of the design than the short Edge release-note entry. | Found: Changes include updated spacing, rounded corners, new font styles, and revised default color schemes. This unified design enhances consistency across Microsoft AI products without affecting browser functionality or security settings. | Fix: Replace the broad absence with: 'The Stable and Beta release notes give a short visual-change description; Microsoft has not published a before-and-after list of moved menus or controls.' Remove 'Microsoft has not published the specific design changes' from Risk assessment. Cite https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026 for its fuller description. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026
- [unsupported, major] Why it matters; Risk assessment: Data exposure / behaviour: The update introduces no new data exposure. | Found: Searched: Microsoft Edge 149 look feel data permissions actions. Read Stable/Beta visual-update entries and Copilot feature entry; reviewed Edge privacy excerpts. The feature text describes visuals and unchanged functionality/security settings, not its data collection or exposure. | Fix: Replace the assurance of no new data exposure with: 'Microsoft's description of this visual update does not identify new data access or data transfers.' Retain low risk as the wiki's assessment of the documented visual change.
- [unsupported, blocker] Why it matters / cost: The visual update creates no new spend exposure. | Found: Searched: Edge browser licensing price free business browser look feel 149 meter; Edge 149 look feel license licensing pricing consumption cost. Read Edge for Business and feature entries in Stable/Beta and Copilot notes. No passage states no charge or no new spending. | Fix: Remove 'or spend exposure' from the assurance in Why it matters. State instead: 'Microsoft documents no feature-specific licence or meter; the expected indirect cost is support and adoption staff time.' Keep cost low and licensing unknown.
- [unsupported, blocker] Scope: Roles / role: No administrator role is involved in this change. | Found: Searched: Microsoft Edge 149 modern unified look feel prerequisites administrator role enable. Read feature entries and policy index; no feature-specific role stated. That absence does not establish that no administrator role is involved in browser deployment or activation. | Fix: Replace the Roles bullet with: '**Roles:** Microsoft has not documented a configuration role specific to this visual change.'
- [unsupported, major] Risk assessment: Change & support; Why it matters / behaviour: This update specifically changes the browser frame, menus and new tab page shown in internal screenshots. | Found: Searched: Microsoft Edge 149 look feel before after menus controls changed design screenshots. Read Stable/Beta entries and Copilot feature entry; no passage identifies the browser frame, menus and new tab page as the affected surfaces of this item. | Fix: Replace 'Users notice a different frame, fonts and default colours as soon as Edge updates' with: 'Microsoft describes changes to spacing, corners, fonts and default colours.' In Why it matters, make the screenshot prediction conditional: 'Internal screenshots may need refreshing where they show the changed visual elements.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Security & identity / behaviour: The visual redesign does not change browser security or identity functionality. | Found: This unified design enhances consistency across Microsoft AI products without affecting browser functionality or security settings. | Fix: Use the source's wording: 'Microsoft says the design does not affect browser functionality or security settings.' Add https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026 to sources. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The visual redesign adds no capability that acts on the user's behalf. | Found: This unified design enhances consistency across Microsoft AI products without affecting browser functionality or security settings. | Fix: Replace the bullet with: 'Microsoft describes a visual change without affecting browser functionality.' Cite https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-15,-2026
-->
