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
updated: "2026-12-09"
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
  - date: "2026-12-09"
    note: "Corrected: the feature now appears in the Edge Beta Channel release notes for version 160.0.4443.8 (December 8, 2026); removed unsupported statements about Page Info use and feature actions."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 29 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 27 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 26 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 25 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 25 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 25 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 26 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 25 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 25
  confirmed: 24
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c1675387b658ae92a483cf52a7882a78"
---

## What's changing

Microsoft Edge will support Qualified Website Authentication Certificates (QWACs), so that users can see verified organisation identity information in Page Info for websites that successfully complete qualified certificate verification. The roadmap item says this information is shown alongside the existing HTTPS connection security information.

Microsoft Learn now describes this feature in the Edge Beta Channel release notes for version 160.0.4443.8 (December 8, 2026). Microsoft has not stated whether the information appears by default, or whether a policy will govern it.

The roadmap item is **In development**, targeted for **January CY2027**, with release phase General Availability, on the Web platform, for Worldwide (Standard Multi-Tenant).

## Why it matters

The roadmap describes additional identity information in Page Info. Its main effect on a tenant is on user expectations: some websites will show a verified organisation name in Page Info and others will not, and users may read the presence or absence of that name as a verdict on whether the site is safe. The roadmap presents it as additional website identity information alongside existing HTTPS connection security.

Microsoft has not stated what happens on arrival. No source says existing browsing behaviour changes, and no Edge policy for this feature is documented at the time of writing (December 2026), so the practical work is to know it is coming and to brief the service desk if users start asking.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes information shown to the user in Page Info, not new data that Edge collects or sends.

**Security & identity**
- Users may take a verified organisation name as proof that a site is trustworthy. The roadmap describes it as identity information alongside HTTPS security, so security awareness material should say that it identifies who operates a site, not whether the site is safe.
- The roadmap limits the information to websites that successfully complete qualified certificate verification, so users will see it on some sites and not on others.

**Autonomy & actions**
- The roadmap item describes additional identity information in Page Info; it describes no action taken on behalf of the user.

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
- **Rollout:** Targeted for January CY2027 as General Availability. Any controlled rollout for this feature is not yet published.
- **Prerequisites:** Not yet published.

## Governance guidance

### Before rollout
- Watch the Microsoft Edge Beta and Stable Channel release notes for further details on qualified website identity information.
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

- Will the identity information appear by default in Page Info? Watch the Microsoft Edge release notes.
- Will Microsoft publish an Edge policy to turn the display off or on? Watch the Microsoft Edge policy reference.
- Which Edge platforms (Windows, macOS, mobile) will show the information? Watch the release notes and the roadmap item.
- Does qualified certificate verification change how Edge connects to or trusts a website, or only what Page Info shows? Watch the Microsoft Edge documentation on certificate verification.

<!-- rationale
risk: Low. The roadmap describes extra identity information shown in Page Info alongside existing HTTPS security; it describes no new data access and no action taken on the user's behalf.
cost: Low. The only cost the sources show is admin and service desk time; licensing for this feature is not yet published.
impact: Low. Users notice it only when they open Page Info on a website that completes qualified certificate verification.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Users notice the feature only when they open Page Info on a website that completes qualified certificate verification. | Found: Searched: Microsoft Edge qualified website identity information only Page Info browsing behavior data collection actions. Read the roadmap and Beta feature entry; neither says opening Page Info is the only way users can notice the feature. | Fix: Replace the impact rationale with: 'Low. The roadmap locates the additional identity information in Page Info for websites that successfully complete qualified certificate verification.'
-->
