---
title: "Viva Connections: Forms card for list-based forms and surveys on the dashboard"
slug: "microsoft-viva-list-based-forms-card-for-viva-connections-dashboard"
roadmapId: 408537
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans a dashboard card that puts a form or survey in front of employees in Viva Connections (now the SharePoint app in Teams). Dashboard editors would add it. It is not yet documented, so no admin action is needed now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Viva service description lists Viva Connections Desktop, Dashboard and Mobile in its plan table and says Viva Connections is available to all Microsoft 365 or Office 365 enterprise plan users. Nothing specific to the Forms card is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["viva-connections","home-sites","microsoft-forms","sharepoint-lists","sharepoint"]
sources:
  - title: "Available dashboard cards for the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/available-dashboard-cards"
    kind: "learn"
  - title: "Edit the SharePoint app in Teams dashboard"
    url: "https://learn.microsoft.com/sharepoint/homesites/create-dashboard"
    kind: "learn"
  - title: "Customize and edit the SharePoint app in Teams experience"
    url: "https://learn.microsoft.com/sharepoint/homesites/edit-sharepoint-app-in-teams"
    kind: "learn"
  - title: "Use audience targeting to personalize the SharePoint app in Teams experience"
    url: "https://learn.microsoft.com/sharepoint/homesites/use-audience-targeting-sharepoint-app-in-teams"
    kind: "learn"
  - title: "What's new for SharePoint home sites"
    url: "https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Control settings for Microsoft Lists"
    url: "https://learn.microsoft.com/sharepoint/control-lists"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 408537"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=408537"
    kind: "roadmap"
  - title: "Who can add and edit dashboard cards (site access on the home site) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spouser?view=sharepoint-ps"
    kind: "learn"
videos: []
related: ["sharepoint-viva-connections-multi-home-site-management-moving-to-sharepoint-admin-center","microsoft-teams-scoped-search-for-sharepoint-app-in-teams-viva-connections"]
controls:
  - governs: "Tenant-wide switch for the Forms dashboard card"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting that turns individual dashboard cards on or off at the time of writing (December 2026)."
  - governs: "Who can add and edit dashboard cards (site access on the home site)"
    scope: "site"
    ui:
      surface: "SharePoint app in Teams"
      path: "ellipsis > Manage access > Grant access > Site Access"
      docs: "https://learn.microsoft.com/sharepoint/homesites/edit-sharepoint-app-in-teams"
    api:
      kind: "powershell"
      call: "Add-SPOUser -Site <site collection URL> -LoginName <login name> -Group <SharePoint group name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spouser?view=sharepoint-ps"
    note: "Choose visitor, member or owner. Learn pages differ on whether member or owner permission is needed to edit the dashboard. Add-SPOUser needs the SharePoint Admin role and site collection administrator rights."
  - governs: "Which groups see a given dashboard card"
    scope: "group"
    ui:
      surface: "SharePoint app in Teams"
      path: "Dashboard > Edit > card > Edit > Audience to target"
      docs: "https://learn.microsoft.com/sharepoint/homesites/use-audience-targeting-sharepoint-app-in-teams"
    api: null
    note: "Filters content only; Microsoft says audience targeting isn't a security measure. Publish or republish for it to take effect."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2024-12-11T00:15:40"
changes:
  - date: "2026-12-10"
    note: "New briefing: planned Forms card for the Viva Connections dashboard, not yet documented on Learn; target date May CY2025 has passed."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "232baba23b1b00d169c08b1f78274335"
---

## What's changing

Microsoft plans a Forms card for the Viva Connections dashboard. The roadmap item says the feature "will allow operators to add a card for any form/survey created for data collection on the Viva Connections Dashboard for attention and quick action", and its title calls the card "List-based". Microsoft Learn does not describe this card yet, so what follows about its behaviour is the roadmap's description.

The dashboard has since been renamed. Microsoft's What's new page for SharePoint home sites describes "the rename of Viva Connections to SharePoint app", and the Learn pages now call the experience the SharePoint app in Teams. Its list of available dashboard cards (Approvals, Assigned tasks, Events, People, Power Apps, Quick links, Viva Pulse, Web link and others) includes no Forms card at the time of writing (December 2026). Today, the edit-dashboard page notes that links to Forms open within Teams, with a sign-in the first time.

The roadmap item is **In development** for **General Availability**, with a target of **May CY2025** on Desktop and Web in the Worldwide (Standard Multi-Tenant) cloud. That target is more than a year and a half past, and the record was last modified on 11 December 2024, so treat the date as unreliable until Microsoft updates it.

## Why it matters

For a service owner this is a dashboard content decision rather than a tenant change. The roadmap describes the card as something operators add, so no source says the dashboard changes on its own; the people who will decide whether employees see a form are whoever holds edit rights on the home site behind the app, not an administrator in an admin centre.

The open matter is data. A card that collects responses from the dashboard puts a data collection point in front of a broad audience, and Microsoft has not said where those responses are stored or who can read them. Plan to answer that before the first survey goes on the organisation's dashboard.

## Risk assessment

**Data exposure**
- Microsoft has not described where responses from a Forms card are stored. The title's "List-based" suggests a Microsoft Lists form, but that is not confirmed; until it is, treat the card's data location as unknown.
- Audience targeting on a card decides who sees it, not who can open the form behind it: Microsoft states audience targeting "isn't a security measure".

**Security & identity**
- Today, Forms links opened from the dashboard open within Teams after a first sign-in, per the edit-dashboard page. Microsoft has not described how the new card signs people in.

**Autonomy & actions**
- The roadmap describes a card for people to fill in and describes no automated action.

**Change & support**
- Editors of the home site add dashboard cards, so a survey could reach the whole dashboard audience on one editor's decision. Keep the home site's member and owner lists short.

## Cost and licensing

The Microsoft Viva service description says "Viva Connections is available to all Microsoft 365 or Office 365 enterprise plan users", and its feature table lists "Viva Connections - Desktop, Dashboard, Mobile" as available in every plan column it shows, including Microsoft 365 F1/F3, Office 365 E1 and Microsoft 365 Business Basic, Standard and Premium. A dashboard card falls inside that entitlement.

No meter is documented for the dashboard. The indirect cost is editors' time to build, target and retire cards. A licence or charge specific to the Forms card, and any licence the underlying form or list needs, is not yet published.

## Scope

- **Who edits:** Learn pages differ. The customise page says people with member permissions or higher on the home site can edit the dashboard; the edit-dashboard page says operator or member permissions are required; the audience-targeting page says site owner permissions are required. Expect member permission to be enough and owner to be needed for some settings.
- **Who sees it:** employees who open the SharePoint app in Teams, filtered by any audience targeting on the card.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Platforms:** Desktop and Web, as the roadmap item lists. Mobile is not listed.
- **Prerequisites:** a home site set up as the SharePoint app in Teams experience.

## Governance guidance

### Before rollout
- Take stock of who holds member or owner permission on the home site behind the SharePoint app in Teams, since those people can add cards to the dashboard.
- Decide which forms or surveys, if any, belong on the organisation's dashboard, and name an owner for each one's responses.
- Agree with communications owners that no survey goes on the dashboard until Microsoft documents where the card's responses are stored.

### At rollout
- Set **Audience to target** on each Forms card so it reaches only the groups it is meant for, and keep sensitive surveys out of the dashboard, since targeting is not access control.
- Preview the dashboard for each targeted audience on desktop and mobile before selecting **Publish** or **Republish**.

### After rollout
- Delete Forms cards whose survey has closed, using the card's **Delete** (trash can) icon in edit mode.
- Check the available dashboard cards page on Microsoft Learn for the card's documentation, and revisit this checklist when it appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the Forms dashboard card</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting that turns individual dashboard cards on or off at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can add and edit dashboard cards (site access on the home site)</strong><br><small>Site</small><br><small class="controls__note">Choose visitor, member or owner. Learn pages differ on whether member or owner permission is needed to edit the dashboard. Add-SPOUser needs the SharePoint Admin role and site collection administrator rights.</small></td><td data-label="Admin UI"><strong>SharePoint app in Teams</strong><br>ellipsis › Manage access › Grant access › Site Access <a href="https://learn.microsoft.com/sharepoint/homesites/edit-sharepoint-app-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOUser -Site &lt;site collection URL&gt; -LoginName &lt;login name&gt; -Group &lt;SharePoint group name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spouser?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups see a given dashboard card</strong><br><small>Group</small><br><small class="controls__note">Filters content only; Microsoft says audience targeting isn't a security measure. Publish or republish for it to take effect.</small></td><td data-label="Admin UI"><strong>SharePoint app in Teams</strong><br>Dashboard › Edit › card › Edit › Audience to target <a href="https://learn.microsoft.com/sharepoint/homesites/use-audience-targeting-sharepoint-app-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The controls that exist today sit in the SharePoint app in Teams itself, not in an admin centre. Edit rights follow SharePoint site permissions on the home site; the Learn pages disagree on whether member or owner permission is needed to edit the dashboard (see Scope). Add-SPOUser needs the SharePoint Admin role and site collection administrator rights. Audience targeting filters what each person sees and does not restrict access to the form behind a card. At the time of writing (December 2026), Microsoft Learn documents no tenant setting that governs individual dashboard cards.

## Open questions

- Is the card built on Microsoft Lists forms, Microsoft Forms, or both, and where are the responses stored? Watch the available dashboard cards page on Microsoft Learn.
- Will a tenant-level setting let administrators remove the Forms card from the dashboard toolbox? Watch Message center.
- What is the new target date, given that May CY2025 has passed and the item is still In development? Watch the roadmap item.
- Will the card reach the Teams mobile app, which the roadmap item does not list?
- Can a respondent answer anonymously from the card, and does the card follow the form's own sharing settings?

<!-- rationale
risk: Low. The roadmap item describes a card that dashboard operators add, so nothing reaches employees until an editor of the home site places it on the dashboard.
cost: Low. The Viva service description lists the Viva Connections dashboard in the Microsoft 365 and Office 365 plans it covers; the only cost the sources show is editors' time. No licence specific to this card is published.
impact: Low. Until an editor adds the card, only the people who edit the dashboard notice it; employees see it only where a card is placed and targeted to them.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Governance controls table; Governance controls: final sentence / absence: Microsoft Learn documents no tenant setting that turns individual dashboard cards on or off. | Found: Set-SPOTenant -DisabledAdaptiveCardExtensionIds 0d2d0fd0-9489-47ef-acfb-90edca009cba This example disables the Power Apps Adaptive Card Extension. | Fix: Replace controls[0].note, its rendered table note and the final sentence of Governance controls with: 'No tenant-wide switch specific to the planned Forms dashboard card is documented.' Do not extend DisabledAdaptiveCardExtensionIds to Forms: its reference currently lists only Power Apps. | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps
- [unsupported, blocker] Governance guidance: At rollout, first bullet / applicability: Each planned Forms card will expose the Audience to target setting. | Found: Searched: "Forms" "dashboard" "card" "Viva Connections" "audience". Opened available-dashboard-cards, create-dashboard and use-audience-targeting-sharepoint-app-in-teams; targeting is available where applicable, but no Forms-card targeting support is established. | Fix: Replace the first At rollout bullet with: 'Check whether the Forms card supports audience targeting once Microsoft documents it; keep sensitive surveys out of the dashboard, since audience targeting is not access control.'
-->
