---
title: "Microsoft Copilot Chat: Bing answer cards for weather, stocks and similar questions"
slug: "m365-copilot-rich-bing-web-answer-cards-on-m365-copilot"
roadmapId: 500865
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat now shows Bing's interactive answer cards, such as Weather and Stocks, in responses to related questions. No admin step is described; confirm whether your web search policy covers the cards and brief users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot requirements page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that a Microsoft Copilot licence is not required for eligible users. No licence or meter specific to answer cards is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-chat","m365-copilot","web-search","cloud-policy","web-grounding"]
sources:
  - title: "Microsoft 365 Roadmap 500865"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500865"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["web-search","m365-copilot-new-rich-answer-cards","cloud-policy","m365-copilot-domain-exclusion-web-grounding","enterprise-data-protection"]
controls:
  - governs: "Whether Copilot Chat can use web search, the nearest documented control to answer cards"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > policy configuration > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Covers Microsoft Copilot and Copilot Chat; not stated for answer cards. TCM preview: mode applyOnce, resourceType microsoft.copilot.allowwebsearch, properties.value \"0\", \"1\" or \"2\"; tenant-level only. AI Administrator."
  - governs: "Switch for answer cards on their own, separate from web search"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-04"
    note: "First briefing for this item: launched in Copilot Chat per the April 2026 release notes; the web search policy is listed as the nearest documented control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a6bc3107dfee2b117cfffd1923274b78"
---

## What's changing

Copilot Chat now shows Bing's rich, interactive answer cards, such as Weather and Stocks, inside chat responses when users ask related questions. Microsoft's Microsoft 365 Copilot release notes for 21 April 2026 (updates released between 7 and 21 April 2026) describe the change under Microsoft 365 Copilot chat, and say that previously Copilot provided only text-based responses without these cards. The examples Microsoft gives are current weather in a city, stock information for a company and sunrise and sunset times.

The release note describes the cards as showing whenever users ask related questions and names no admin step, so this briefing treats them as on for Copilot Chat users. Microsoft Learn has no page for the cards beyond the release note: it does not say what a card sends to Bing, what "interactive" lets a user do, or whether the **Allow web search in Copilot** policy hides the cards.

The roadmap record lists the item as Launched, with a target of April CY2026, release phase General Availability, cloud Worldwide (Standard Multi-Tenant) and platforms Desktop and Web. The release note tags it [Windows, Web]. The roadmap title says M365 Copilot while the release note says Copilot Chat; Microsoft's requirements page notes that Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat. No Message Center post was supplied for this item.

## Why it matters

The cards bring Bing content into Copilot Chat answers by design. Microsoft documents that when Copilot searches the web it sends a generated query and the user's client IP address to the Bing search service, and that the Data Protection Addendum, HIPAA compliance and the EU Data Boundary do not apply to generated search queries. Organisations that turned web search off for those reasons need to know whether the cards follow that decision, and Microsoft has not said.

Because the feature has launched and no admin step is described, users who ask about weather or stocks are already seeing cards. Expect questions from users about where the figures come from, and treat stock data in a card as Bing's public data, not as an organisational source.

## Risk assessment

**Data exposure**

- Microsoft does not describe how a card is filled. Its web search page documents the general route: Copilot sends a generated search query and the client IP address to Bing, and those queries fall outside the Data Protection Addendum and the EU Data Boundary. Confirm in a pilot whether cards appear when the **Allow web search in Copilot** policy is set to disabled before telling compliance teams the policy covers them.
- The web search page documents that web search queries can be searched in audit and eDiscovery; whether queries behind a card are logged the same way is not described.

**Security & identity**

- The release note names no new sign-in, permission or account for the cards. Copilot Chat still needs a work or school account in Microsoft Entra ID, per the requirements page.

**Autonomy & actions**

- The release note describes cards that present information in a response; it describes no action a card takes on the user's behalf.

**Change & support**

- Answers about weather, stocks and sunrise times now look different from earlier text replies. Brief the service desk that the content comes from Bing.

## Cost and licensing

Microsoft's Microsoft Copilot requirements page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that a Microsoft Copilot licence is required for licensed Microsoft Copilot capabilities but not for eligible Copilot Chat users. The release notes place the cards in Copilot Chat.

Microsoft publishes no licence, meter or charge specific to answer cards at the time of writing (December 2026). The cost the sources show is admin time to test the web search policy against the cards and to brief users and the service desk.

## Scope

- **Users:** Copilot Chat users in the organisation; Copilot Chat needs an eligible Microsoft 365 subscription and a work or school account in Microsoft Entra ID.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record; the record lists no US Government cloud.
- **Platforms:** Desktop and Web on the record; Windows and Web in the release note.
- **Roles:** Cloud Policy, which holds the web search policy, supports Office Apps Administrator (recommended), Security Administrator and Global Administrator. Applying the web search setting through Tenant Configuration Management needs AI Administrator as the least-privileged role for the signed-in user.
- **Status:** Launched, General Availability, target April CY2026.

## Governance guidance

### Before rollout

- Check in the Microsoft 365 Apps admin center whether the **Allow web search in Copilot** policy is configured, and for which groups. If it is not configured, Microsoft says web search is available unless **Allow the use of additional optional connected experiences in Office** is set to **Disabled**.
- Decide whether answer cards are acceptable for groups where web search is enabled, and record the decision on your change record.

### At rollout

- Test with a pilot account in Copilot Chat on Windows and the web by asking for the weather in a city and for a company's stock price, and record whether cards appear.
- Repeat the test with **Allow web search in Copilot** set to **Disabled in Microsoft Copilot and Microsoft Copilot Chat** for the pilot account's group, to learn whether the cards follow the policy.
- Brief the service desk that cards show Bing data, using Microsoft's release note examples.

### After rollout

- Watch the Microsoft 365 Copilot release notes and Message center for a page that describes answer cards and any setting for them.
- Revisit the web search policy decision if Microsoft documents that cards follow it, or that they do not.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat can use web search, the nearest documented control to answer cards</strong><br><small>Group</small><br><small class="controls__note">Covers Microsoft Copilot and Copilot Chat; not stated for answer cards. TCM preview: mode applyOnce, resourceType microsoft.copilot.allowwebsearch, properties.value &quot;0&quot;, &quot;1&quot; or &quot;2&quot;; tenant-level only. AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › policy configuration › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for answer cards on their own, separate from web search</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Allow web search in Copilot** policy is the nearest documented control. Microsoft says it applies to both Microsoft Copilot and Microsoft Copilot Chat; whether it hides answer cards is not stated, so test it before relying on it. Where an admin turns web search on, users can still turn it off with the **Web content** toggle; where an admin turns it off, the toggle is dimmed.

The Graph row uses Tenant Configuration Management (preview) in Microsoft Graph beta. Microsoft supports these Copilot settings only in tenant-level policies in the Microsoft 365 Apps admin center; if **Allow web search in Copilot** is configured in a group-level policy, monitoring, snapshots, remediation and applyOnce fail for that resource. The second row records that Microsoft Learn documents no setting for answer cards on their own at the time of writing (December 2026).

## Open questions

- Does setting **Allow web search in Copilot** to disabled stop answer cards from appearing in Copilot Chat? Watch the web search page on Microsoft Learn.
- Does a card send a generated query and the client IP address to Bing in the same way as web search, and are those queries logged for audit and eDiscovery?
- What does "interactive" let a user do in a card, for example open a Bing page?
- Will the cards reach Microsoft Copilot (licensed) users, mobile clients or US Government clouds? Watch the release notes and Message center.

<!-- rationale
risk: Low. Microsoft describes a change to how Copilot Chat displays public information such as weather and stock data; no new access to organisational data is described. Whether the cards follow the web search policy is not stated.
cost: Low. The cards appear in Copilot Chat, which Microsoft says is available to users with an eligible Microsoft 365 subscription; no licence or meter specific to the cards is published. The known cost is admin time to test and brief users.
impact: Medium. Copilot Chat users who ask about weather, stocks or similar topics see cards in place of text-only answers on Windows and the web; other users notice nothing.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Scope: Users; rationale: cost / licensing: Copilot Chat is included with eligible Microsoft 365 subscriptions, supporting the included licensing model. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Add https://learn.microsoft.com/copilot/plan/copilot-overview to sources. In licensing.notes and Cost and licensing, replace the eligible-subscription attribution with: "Microsoft's Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licences." Keep model included and retain the requirements-page attribution for the statement that a Microsoft Copilot licence is not required for Copilot Chat. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
