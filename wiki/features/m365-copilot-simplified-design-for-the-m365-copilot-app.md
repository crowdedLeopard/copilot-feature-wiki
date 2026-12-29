---
title: "Microsoft 365 Copilot app: redesigned chat home screen, response layout and navigation pane"
slug: "m365-copilot-simplified-design-for-the-m365-copilot-app"
roadmapId: 561488
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "The Microsoft 365 Copilot app on web, Windows and Mac has a new home screen, response layout and navigation pane. It has launched, and no admin setting is documented, so the work is updating guides and briefing the service desk."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2026"
previewDate: "May CY2026"
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of the Microsoft 365 Copilot app. The Microsoft Copilot requirements page says users need a Microsoft Copilot licence, which can be purchased without a qualifying Microsoft 365 subscription, and that a Microsoft Copilot licence isn't required for Copilot Chat. Nothing specific to the redesign is published."
audiences: ["end-user","change-adoption","m365-admin"]
tags: ["m365-copilot","copilot-chat","user-experience","adoption"]
sources:
  - title: "Microsoft 365 Roadmap item 561488"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561488"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#august-25,-2026"
    kind: "learn"
  - title: "Introducing a new design for Microsoft 365 Copilot"
    url: "https://www.microsoft.com/en-us/microsoft-365/blog/2026/05/28/introducing-a-new-design-for-microsoft-365-copilot/"
    kind: "blog"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
videos: []
related: ["m365-copilot-app-navigation-pane-update","m365-copilot-branded-footer-in-the-m365-copilot-app","m365-copilot-copilot-app-mode-handoffs"]
controls:
  - governs: "Whether users keep or can return to the previous Copilot app design"
    scope: "tenant"
    ui: null
    api: null
    note: "No such setting is documented in Copilot > Settings or in the Graph copilotPolicySetting list at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-13"
roadmapModified: "2026-08-04T22:45:42"
changes:
  - date: "2026-11-30"
    note: "New briefing on the launched redesign of the Microsoft 365 Copilot app's home screen, response layout and navigation pane."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected the licensing statements to the current requirements page: a Microsoft Copilot licence can be bought without a qualifying Microsoft 365 subscription, and Copilot Chat needs no Copilot licence; removed the network check from the checklist."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 56
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "87f3b34a86184b1f44f6dd905dcd4f9c"
---

## What's changing

Microsoft has redesigned the Microsoft 365 Copilot app on the web and desktop. The roadmap item names three parts that change: the chat home screen, the layout of chat responses and the navigation pane. Microsoft's release notes for August 25, 2026 say the app "now features an updated chat home screen, a streamlined chat response layout, and a redesigned navigation pane", and point users to the home screen for recent conversations and to the new pane to switch between chats and tools.

Microsoft's design blog post of May 28, 2026 describes the new app in more detail: a left navigation pane that expands and contracts, with space for agents, conversations and history; a shared pinning system with more room for session recall; a prompt box that can expand for pasted content and inline formatting; and answers that start as a readable response, then add structure, suggested prompts and follow-up actions as the user refines the request. The same post also describes a new Copilot entry point inside Word, Excel and PowerPoint, which is not part of this roadmap item's description.

The roadmap record shows the item as Launched, with a preview target of May CY2026 and general availability targeted for June CY2026, on Desktop, Mac and Web, for Worldwide (Standard Multi-Tenant). Learn now names the product Microsoft Copilot (formerly Microsoft 365 Copilot) and says the primary URL for the updated Copilot app is changing to copilot.cloud.microsoft.

## Why it matters

This is a change users meet without anyone in IT choosing it: the release notes present the new design as what the app now has, and Microsoft Learn documents no setting that keeps the previous layout at the time of writing (November 2026). The governance work is therefore communication, not configuration. Screenshots in internal Copilot guides, adoption decks and service desk scripts that show the old home screen or navigation pane are now out of date, and users who relied on where chat history or agents sat will ask where they went.

Microsoft describes no new data access, sign-in change or autonomous behaviour, so the settings that decide what Copilot can reach and do are unchanged by this item. Expect a short spike in "where has it gone" questions rather than a security or spending decision.

## Risk assessment

**Data exposure**
- No change described: Microsoft describes layout, navigation and response presentation, not a new data source. What Copilot can reach is still set under Copilot > Settings in the Microsoft 365 admin center, for example web search and agent access.

**Security & identity**
- No change described: Microsoft describes no change to sign-in or permissions. Users still need a work or school account in Microsoft Entra ID, as the requirements page states.

**Autonomy & actions**
- The new response layout offers suggested prompts and follow-up actions. The blog presents these as support offered while the user refines a request; it describes nothing that runs without the user.

**Change & support**
- Moved navigation, history and pinning change where users look for familiar items, which lands on the service desk and on anyone who owns Copilot training material.
- The renamed app's primary URL is changing to copilot.cloud.microsoft. Learn asks administrators to allow *.cloud.microsoft and to verify that proxies, firewalls, Conditional Access, tenant restrictions and app-control policies don't block the Copilot app; a blocked address shows up as a broken app, not as a design question.

## Cost and licensing

**Licence.** The redesign is part of the Microsoft 365 Copilot app, so it follows the app's own requirements. The current [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says users need a Microsoft Copilot licence, which can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use Copilot. The same page says a Microsoft Copilot licence isn't required for Copilot Chat.

**Meter.** The release note and the design blog publish no separate licence, price or meter for the redesign.

**Indirect costs.** Admin and adoption-team time to refresh screenshots, guides and training, and service desk time for navigation questions in the weeks after users notice.

## Scope

- **Users:** people who use the Microsoft 365 Copilot app on the web or desktop, with Copilot Chat or a Microsoft Copilot licence.
- **Platforms:** Desktop, Mac and Web in the roadmap record; the release note lists Windows, Mac and Web. Mobile apps are not listed.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the record lists.
- **Roles:** nothing to configure for the redesign. Copilot settings in general are managed with a role such as AI Administrator; Global Reader can view but not change them.
- **Prerequisites:** a Microsoft Entra ID work or school account; Copilot Chat does not require a Microsoft Copilot licence for eligible users, while licensed Microsoft Copilot capabilities require a Microsoft Copilot licence.

## Governance guidance

### Before rollout
- Compare internal Copilot guides, adoption decks and service desk scripts with the current app, and replace screenshots of the old home screen and navigation pane.
- Brief the service desk on where chat history, pinned items and agents now sit in the left navigation pane.

### At rollout
- Tell users through your usual adoption channel that the home screen, answer layout and navigation pane have changed, and show where recent conversations are now.

### After rollout
- Track service desk tickets about Copilot navigation for a few weeks and add the common answers to your Copilot FAQ.
- Watch the Microsoft 365 Copilot release notes and Message center for further changes to the app's navigation pane and home screen.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users keep or can return to the previous Copilot app design</strong><br><small>Tenant</small><br><small class="controls__note">No such setting is documented in Copilot &gt; Settings or in the Graph copilotPolicySetting list at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, group or user setting that keeps or restores the previous app design at the time of writing (November 2026), in the Microsoft 365 admin center or in the Microsoft Graph Copilot policy settings API. The Copilot controls in the admin centre decide what users can do in the app (web search, image generation, agents, Chat pinning), not how it looks. Removing user access to Copilot Chat entirely is documented ([Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview#copilot-controls)), but it withdraws the experience rather than the redesign. Managing Copilot settings needs a role such as AI Administrator.

## Open questions

- Will Microsoft offer any per-user or tenant option to return to the previous layout during a transition? Watch the Microsoft 365 Copilot release notes.
- Will the redesign reach the Copilot app in GCC, GCC High and DoD, which the roadmap record does not list?
- Is the new design tied to the move to copilot.cloud.microsoft, and when will the older addresses stop serving the app? Watch the Microsoft Copilot requirements page.
- Will the Copilot mobile apps get the same home screen and navigation pane? The record lists Desktop, Mac and Web only.

<!-- rationale
risk: Low. Microsoft describes a change of layout and navigation only, with no new data source or action, so the exposure stays where the existing Copilot settings already put it.
cost: Low. The redesign comes with the app users already have under Copilot Chat or a Microsoft Copilot licence; the cost is the time to refresh training material and handle questions.
impact: High. Users who open the Copilot app on the web or desktop see a rearranged home screen, navigation pane and answer layout.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: The requirements page says Microsoft Copilot can be purchased without a qualifying Microsoft 365 subscription. | Found: You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. | Fix: Keep the requirements-page statement, but add to licensing.notes and the Licence paragraph: "Microsoft's service description still describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites." Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot, whose Available plan section states this. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
- [supported, minor] Governance controls: examples of existing controls / applicability: The admin center's controls over this app include Chat pinning. | Found: Control whether Copilot Chat is [pinned across experiences](../implement/pin-copilot-chat-navbar#pinning-options), such as in the Microsoft 365 app and other Copilot surfaces, based on licensing. | Fix: Remove "Chat pinning" from the examples said to control this app. The more specific https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar states: "The Pin Copilot Chat in Microsoft 365 apps setting no longer applies to the Microsoft Copilot app." | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
