---
title: "Microsoft Edge: verified organisation identity in Page Info for sites with qualified certificates"
slug: "microsoft-edge-qualified-website-identity-information"
roadmapId: 582257
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge plans to show verified organisation identity in Page Info for websites with Qualified Website Authentication Certificates. Users see extra information; no admin action or policy is documented yet."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item names no licence, and Microsoft Learn publishes no licensing for this feature at the time of writing (December 2026)."
audiences: ["m365-admin","security"]
tags: ["microsoft-edge","tls-certificates"]
sources:
  - title: "Microsoft 365 Roadmap 582257"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582257"
    kind: "roadmap"
  - title: "Microsoft Edge release notes for Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether Edge shows qualified website identity information in Page Info"
    scope: "tenant"
    ui: null
    api: null
    note: "The Edge policy reference lists no policy for this display at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: Edge plans to show verified organisation identity in Page Info for sites with qualified certificates; no policy or licensing is documented yet."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 30 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 31 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 30 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 29 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 29
  confirmed: 25
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "b75be3e9f2aec262e7e32f4f40341f60"
---

## What's changing

Microsoft Edge will support Qualified Website Authentication Certificates (QWACs), so that users can see verified organisation identity information in Page Info for websites that successfully complete qualified certificate verification. The roadmap item says this information is shown alongside the existing HTTPS connection security information.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the information appears by default, which Edge version brings it, or whether a policy will govern it. The Edge Beta Channel release notes up to version 159.0.4402.36 (December 1, 2026) do not mention it.

The roadmap item is **In development**, targeted for **January CY2027**, with release phase General Availability, on the Web platform, for Worldwide (Standard Multi-Tenant).

## Why it matters

This is a display change in a part of the browser most users rarely open. Its main effect on a tenant is on user expectations: some websites will show a verified organisation name in Page Info and others will not, and users may read the presence or absence of that name as a verdict on whether the site is safe. The roadmap presents it as additional website identity information alongside existing HTTPS connection security.

Microsoft has not stated what happens on arrival. No source says existing browsing behaviour changes, and no Edge policy for this feature is documented at the time of writing (December 2026), so the practical work is to know it is coming and to brief the service desk if users start asking.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes information shown to the user in Page Info, not new data that Edge collects or sends.

**Security & identity**
- Users may take a verified organisation name as proof that a site is trustworthy. The roadmap describes it as identity information alongside HTTPS security, so security awareness material should say that it identifies who operates a site, not whether the site is safe.
- The roadmap limits the information to websites that successfully complete qualified certificate verification, so users will see it on some sites and not on others.

**Autonomy & actions**
- No change: the feature displays information and takes no action.

**Change & support**
- Microsoft Learn documents no Edge policy to turn the display on or off at the time of writing (December 2026), so the service desk cannot point to a setting if users ask why it appears.

## Cost and licensing

- **Licence:** Not yet published. The roadmap item names no licence, and Microsoft Learn publishes no licensing for this feature at the time of writing (December 2026).
- **Meter:** None is described on the roadmap item.
- **Indirect costs:** Admin time to track the release and service desk time to answer questions about the new Page Info information.

## Scope

- **Users:** Microsoft Edge users who open Page Info on a website that completes qualified certificate verification, as the roadmap describes it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web, as the roadmap record lists it. Which Edge desktop and mobile platforms get the feature is not yet published.
- **Rollout:** Targeted for January CY2027 as General Availability. The Edge version and any controlled rollout are not yet published.
- **Prerequisites:** Not yet published.

## Governance guidance

### Before rollout
- Watch the Microsoft Edge Beta and Stable Channel release notes for the version that introduces qualified website identity information and for any new policy listed with it.
- Brief the service desk that Page Info may show a verified organisation name for some websites and not for others.

### At rollout
- Check the Microsoft Edge policy reference for a new policy that governs the display, and decide whether to set it once one is published.
- Update security awareness material to say that a verified organisation name identifies the site operator and does not mean the site is safe.

### After rollout
- Review service desk tickets that mention Page Info or website identity to see whether users are misreading the information.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge shows qualified website identity information in Page Info</strong><br><small>Tenant</small><br><small class="controls__note">The Edge policy reference lists no policy for this display at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Microsoft Edge policy reference lists no policy for qualified website identity information at the time of writing (December 2026). Its Certificate management settings section covers which TLS certificates Edge trusts or distrusts for server authentication, which is a different decision from what Page Info shows.

## Open questions

- Will the identity information appear by default in Page Info, and from which Edge version? Watch the Microsoft Edge release notes.
- Will Microsoft publish an Edge policy to turn the display off or on? Watch the Microsoft Edge policy reference.
- Which Edge platforms (Windows, macOS, mobile) will show the information? Watch the release notes and the roadmap item.
- Does qualified certificate verification change how Edge connects to or trusts a website, or only what Page Info shows? Watch the Microsoft Edge documentation on certificate verification.

<!-- rationale
risk: Low. The roadmap describes extra identity information shown in Page Info alongside existing HTTPS security; it describes no new data access and no action taken on the user's behalf.
cost: Low. The only cost the sources show is admin and service desk time; licensing for this feature is not yet published.
impact: Low. Users notice it only when they open Page Info on a website that completes qualified certificate verification.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn does not describe this feature yet, so its behaviour is known only from the roadmap. | Found: Microsoft Edge will support Qualified Website Authentication Certificates (QWACs), allowing users to view verified organization identity information in Page Info for websites that successfully complete qualified certificate verification. | Fix: Replace 'Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.' with 'Microsoft Learn now describes this feature in the Edge Beta Channel release notes for version 160.0.4443.8 (December 8, 2026).' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel
- [contradicted, blocker] What's changing: second paragraph; Scope: Rollout; Open questions; Governance guidance: Before rollout / availability: Microsoft has not published which Edge version introduces qualified website identity information. | Found: ## Version 160.0.4443.8: December 8, 2026 | Fix: Remove 'which Edge version brings it,' from What's changing. In Scope replace 'The Edge version and any controlled rollout are not yet published.' with 'Any controlled rollout for this feature is not yet published.' Remove ', and from which Edge version' from the first Open question. Replace the first Before rollout bullet with 'Watch the Microsoft Edge Beta and Stable Channel release notes for further details on qualified website identity information.' The replacement for the preceding documentation-gap finding supplies the documented Beta version; do not present it as a Stable release. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel
- [unsupported, major] Why it matters: first sentence / behaviour: Most users rarely open Page Info. | Found: Searched: Microsoft Edge Page Info users rarely open usage frequency. Read per-site configuration, privacy and browser usage report excerpts; none establishes Page Info usage frequency. Rare use of Settings is not rare use of Page Info. | Fix: Replace 'This is a display change in a part of the browser most users rarely open.' with 'The roadmap describes additional identity information in Page Info.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action. | Found: Searched: Microsoft Edge QWAC qualified certificate verification browsing behavior actions data collection. Read roadmap, Beta entry, policy reference, TLS verification and privacy excerpts; none states that this feature takes no action. | Fix: Replace 'No change: the feature displays information and takes no action.' with 'The roadmap item describes additional identity information in Page Info; it describes no action taken on behalf of the user.'
-->
