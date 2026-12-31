---
title: "Microsoft Edge: personalise Microsoft 365 Copilot responses with Edge browsing data"
slug: "microsoft-edge-personalize-m365-copilot-responses-with-edge-browsing-data"
roadmapId: 583238
topic: "m365-copilot"
products: ["Microsoft Edge","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot will be able to use Edge browsing data, including page content, for licensed Entra ID users. It is off until an admin enables a new Edge policy and each user turns it on. Decide before enabling the policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The roadmap item says users need an eligible Microsoft 365 Copilot licence and an Entra ID sign-in in Edge. It does not say which Copilot licences count as eligible, and names no separate charge."
audiences: ["m365-admin","security","compliance"]
tags: ["microsoft-edge","edge-for-business","m365-copilot","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 583238"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583238"
    kind: "roadmap"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
videos: []
related: ["microsoft-edge-microsoft-edge-can-now-send-work-related-browsing-history-to-copilot-for-mo","m365-copilot-enhanced-m365-copilot-memory-copilot-is-now-personalized-with-work-data","memory","microsoft-edge-ground-m365-copilot-chat-in-edge-for-business"]
controls:
  - governs: "Whether users may turn on sharing of Edge browsing data with Microsoft 365 Copilot"
    scope: "other"
    ui: null
    api: null
    note: "The roadmap item describes a new Edge policy that must be enabled first; it is not in the Edge policy reference at the time of writing (December 2026)."
  - governs: "Which sites' browsing data and page content Edge shares with Microsoft 365 Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap item describes no site scoping for this feature."
confidence: "low"
created: "2026-12-17"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:15:34"
changes:
  - date: "2026-12-17"
    note: "New briefing: planned Edge sharing of browsing data with Microsoft 365 Copilot for personalised responses, off until an admin enables a new Edge policy."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 43
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7f2efe18decf6d71d55dde3fef347d70"
---

## What's changing

Microsoft plans to let Microsoft 365 Copilot use Microsoft Edge browsing data, including page content, to give more relevant, personalised responses. The roadmap item's example is a user asking Microsoft 365 Copilot to find pages they visited in Edge, such as an article read last week or pages used to troubleshoot an issue. Microsoft Learn does not describe this feature or its policy at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item states that the feature is off by default and that administrators must enable a new Microsoft Edge policy before users can turn it on. Users who are signed in to Edge with an Entra ID account and hold an eligible Microsoft 365 Copilot licence can then turn it on in Edge settings or in Microsoft 365 Copilot. Browsing data is shared only after the user turns the feature on. InPrivate and guest browsing are excluded, and a user who turns the feature off stops sharing and has previously shared browsing data deleted.

The item is **In development**, General Availability, with a target of February CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

This is a new flow of browsing data, including the content of the pages a user reads, from the browser into the organisation's Microsoft 365 tenant, where Microsoft 365 Copilot can draw on it. The roadmap item says the data is stored in the tenant, handled according to the organisation's policies and not used to train AI models, but it does not say which retention, eDiscovery or data loss prevention policies reach it. That matters for organisations with works council, privacy or regulatory commitments about browsing records.

If nobody acts, the roadmap item says nothing is shared: the policy has to be enabled first. The decision is therefore whether to enable the policy at all, and for whom, once Microsoft publishes it.

## Risk assessment

**Data exposure**
- Once a user turns it on, Edge shares browsing data including page content, so internal pages, web mail or line-of-business pages viewed in Edge could become material Copilot answers from. The roadmap item does not describe any way to limit which sites are shared; the controls table records this.
- The roadmap item says shared data is stored in the organisation's Microsoft 365 tenant and handled according to the organisation's policies. Which Purview retention or eDiscovery policies apply to it is not stated.

**Security & identity**
- The roadmap item limits the feature to users signed in to Edge with an Entra ID account and holding an eligible Microsoft 365 Copilot licence. InPrivate and guest browsing are excluded.

**Autonomy & actions**
- No change described: the roadmap item says Copilot uses the data to personalise and find content in responses. It describes no actions taken on the user's behalf.

**Change & support**
- Users can turn the feature on in either Edge settings or Microsoft 365 Copilot, and off at any time, which the roadmap item says deletes previously shared data. Expect questions about why Copilot can or cannot find a page, depending on whether sharing was on when it was visited.

## Cost and licensing

**Licence.** The roadmap item says users need an eligible Microsoft 365 Copilot licence and an Entra ID sign-in in Edge. It does not say which Microsoft 365 Copilot licences count as eligible.

**Meter.** The roadmap item names no separate charge or meter for this feature.

**Indirect costs.** Admin time to decide on and deploy the new Edge policy once it is published, privacy or works council review of the browsing data that would be shared, and communication to users.

**Not yet published.** Microsoft Learn has no page for this feature at the time of writing (December 2026), so no licensing detail beyond the roadmap item is published.

## Scope

- **Users:** signed in to Microsoft Edge with an Entra ID account and holding an eligible Microsoft 365 Copilot licence, per the roadmap item.
- **Excluded:** InPrivate and guest browsing, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Web, as the roadmap item lists it. Supported Edge versions and operating systems are not yet published.
- **Prerequisite:** an administrator enables the new Edge policy; each user then turns the feature on in Edge settings or Microsoft 365 Copilot.
- **Rollout:** In development, General Availability targeted for February CY2027.

## Governance guidance

### Before rollout
- Decide with the privacy or data protection lead whether Edge browsing data, including page content, should be available to Microsoft 365 Copilot, and for which users.
- Ask your Microsoft account team or watch Message center for the name of the new Edge policy and whether it can be scoped to groups of users.
- Confirm with your Purview administrator which retention and eDiscovery policies will apply to shared browsing data once Microsoft documents where it is stored.

### At rollout
- Leave the new Edge policy unconfigured until the decision is made; the roadmap item says the feature stays off until an admin enables it.
- Enable the new Edge policy only for the approved users, once the Edge policy reference documents the policy and how it can be targeted.
- Tell users in scope that turning the feature off stops sharing and deletes previously shared browsing data, and that InPrivate browsing is not shared.

### After rollout
- Check on a sample device that the policy is applied as intended and that users outside scope cannot turn the feature on.
- Watch the Edge release notes and policy reference for changes to the policy's settings or supported platforms.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users may turn on sharing of Edge browsing data with Microsoft 365 Copilot</strong><br><small class="controls__note">The roadmap item describes a new Edge policy that must be enabled first; it is not in the Edge policy reference at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sites' browsing data and page content Edge shares with Microsoft 365 Copilot</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap item describes no site scoping for this feature.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The roadmap item names a new Microsoft Edge policy as the switch, but it is not in the Edge policy reference at the time of writing (December 2026). The existing policy **ShareBrowsingHistoryWithCopilotSearchAllowed** (Allow sharing tenant-approved browsing history with Microsoft 365 Copilot Search) governs a different, launched feature (see /features/microsoft-edge-microsoft-edge-can-now-send-work-related-browsing-history-to-copilot-for-mo/); the roadmap item does not say it controls this one. After the admin policy, each user's own toggle in Edge settings or Microsoft 365 Copilot decides whether their data is shared.

## Open questions

- What is the new Edge policy called, what values does it take, and can it be applied per user or group? Watch the Edge policy reference and Edge release notes.
- Can an administrator limit which sites, or which page content, Edge shares with Microsoft 365 Copilot?
- Where in the tenant is shared browsing data stored, and do Purview retention, eDiscovery and audit cover it? Watch Message center.
- Which Microsoft 365 Copilot licences count as eligible?
- Can an administrator delete a user's shared browsing data, or only the user by turning the feature off?

<!-- rationale
risk: Low. The roadmap item says the feature is off by default and needs an admin to enable a new Edge policy and a user to turn it on, so nothing is shared until both act. Once enabled, browsing data including page content leaves the browser for the tenant.
cost: Low. The roadmap item ties the feature to an eligible Microsoft 365 Copilot licence and names no separate charge; the cost the sources show is admin time to decide on the policy and brief users. Separate licensing is not yet published.
impact: Low. Only users in tenants where an admin enables the policy, who hold an eligible Microsoft 365 Copilot licence and choose to turn the feature on, notice a change.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls / paragraph after table / launched / availability: The separate work-browsing-history feature for Microsoft 365 Copilot Search has launched. | Found: With admin approval, Microsoft Edge can now send selected work-related browsing history from third-party apps to Microsoft 365 Copilot to improve search result ranking. | Fix: Add https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel to sources with the title 'Archived release notes for Microsoft Edge Stable Channel' to support the word 'launched'. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel#version-1480396754-may-07-2026-stable
-->
