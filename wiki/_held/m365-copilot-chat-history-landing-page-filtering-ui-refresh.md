---
title: "Microsoft 365 Copilot Chat: simpler filters on the Chat History page"
slug: "m365-copilot-chat-history-landing-page-filtering-ui-refresh"
roadmapId: 543423
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "The Chat History page in Copilot Chat has a simplified filter layout with a clearer way to remove filters. It has launched; Microsoft documents no admin setting for it, and no admin action is needed beyond telling users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's release notes list this change under Microsoft 365 Copilot Chat, and the Microsoft Copilot overview describes Copilot Chat (Basic) as included with eligible Microsoft 365 licenses. Nothing specific to the filtering refresh is published."
audiences: ["change-adoption","m365-admin"]
tags: ["m365-copilot","copilot-chat","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 543423"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543423"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
videos: []
related: ["m365-copilot-infinite-scroll-chat-history","m365-copilot-app-navigation-pane-update","m365-copilot-simplified-design-for-the-m365-copilot-app"]
controls:
  - governs: "Tenant-wide or per-user switch for the refreshed Chat History filters"
    scope: "tenant"
    ui: null
    api: null
    note: "Not among the Copilot settings in the Microsoft 365 admin center or the copilotPolicySetting identifiers at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-06T23:00:47"
changes:
  - date: "2026-12-05"
    note: "New briefing: simplified Chat History filters in Copilot Chat, launched and listed in the March 10, 2026 release notes; no admin setting documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 35 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 35
  confirmed: 32
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "d7df0a9e2257b0a913a010838cc8c650"
---

## What's changing

The filters on the Chat History page in Microsoft 365 Copilot Chat have been redesigned. Microsoft's release notes describe it as follows: "The filtering interface on the Chat History landing page has been simplified to help users locate conversations more quickly. The updated design makes filters easier to apply and provides a clearer way to remove them, reducing the chance of getting stuck in a filtered view." The release notes tell users to apply a filter, then "Select the clear option to remove all filters and return to the full list."

Microsoft's release notes list the change among updates released between February 24, 2026 and March 10, 2026, and describe no admin step. Copilot features are introduced using a safe deployment model, gradually rolling out to a subset of users within a tenant before expanding across the organisation, so some users may have seen it before others.

The roadmap item is **Launched**, in **General Availability**, for **Web**, in the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds, with a target of **January CY2026**. The release notes entry (the March 10, 2026 update) names no platform. The roadmap target and the release notes date differ; the release notes are the later record.

## Why it matters

This is a usability change to a page each user sees only for their own conversations. Microsoft describes no new data, permission or setting, and the refresh reached users as a released update with no admin step. Expect few service owners to notice it; plan at most a line in Copilot adoption material or a helpdesk note for users who look for the old filter layout.

What a user can find in Chat History depends on what is kept, not on how the filters look. Microsoft's privacy page says admins can use Microsoft Purview to set retention policies for Copilot interaction data, and that users can delete their own Copilot activity history from the My Account portal. Organisations that want older conversations gone should look there, not at this change.

## Risk assessment

**Data exposure**
- No change: the release notes describe the page as the user's own chat history. Filtering makes past conversations quicker to find but shows nothing the user could not already open.

**Security & identity**
- No change: Microsoft describes no new sign-in, permission or identity behaviour for this feature.

**Autonomy & actions**
- No change: Microsoft describes a redesigned filter layout for a list of past conversations, with no new Copilot action.

**Change & support**
- Users who learned the previous filter layout will find it different. Microsoft Learn documents no setting to keep the old layout at the time of writing (December 2026), so the helpdesk answer is that this is the product's current design.
- The release notes say the new design reduces the chance of getting stuck in a filtered view; a user who reports missing conversations may have a filter applied, and the clear option is the first thing to check.

## Cost and licensing

- **Licence:** Microsoft's release notes list the change under Microsoft 365 Copilot Chat. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot Chat (Basic) as the standalone baseline experience included with eligible Microsoft 365 licenses. Microsoft publishes nothing specific to the filtering refresh, including whether it differs between users with and without a Microsoft 365 Copilot licence.
- **Meter:** Microsoft documents no meter or charge for this change.
- **Indirect costs:** a line in user communications at most.

## Scope

- **Users:** Copilot Chat users who open the Chat History page.
- **Platforms:** Web, as the roadmap record lists it. The release notes entry names no platform.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Rollout:** the roadmap item is Launched with a target of January CY2026; the release notes list it among updates released between February 24, 2026 and March 10, 2026, rolled out gradually within each tenant.
- **Prerequisites:** the release notes entry names none beyond using Copilot Chat.

## Governance guidance

### Before rollout
- Note that the change has already been released and that Microsoft documents no setting for it, so there is nothing to configure.

### At rollout
- Add a line to Copilot adoption material or the helpdesk knowledge base explaining the new filter layout and the clear option that removes all filters.

### After rollout
- Point users who report missing conversations in Chat History to the clear option before escalating.
- Watch the Microsoft 365 Copilot release notes for further Chat History changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for the refreshed Chat History filters</strong><br><small>Tenant</small><br><small class="controls__note">Not among the Copilot settings in the Microsoft 365 admin center or the copilotPolicySetting identifiers at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents this as a change to the product's design, not as a feature with its own setting. The Copilot settings in the Microsoft 365 admin center and the Copilot policy settings that Microsoft Graph exposes include nothing for Chat History filtering at the time of writing (December 2026). How long conversations are kept is governed through Microsoft Purview retention, which this change does not alter.

## Open questions

- Does the filtering refresh apply only to Copilot Chat on the web, as the roadmap lists, or also to Copilot Chat in Teams, Outlook and the desktop and mobile apps? Watch the Microsoft 365 Copilot release notes.
- Which filter types does the Chat History page offer, and do they differ between users with and without a Microsoft 365 Copilot licence? Watch the Copilot Chat support pages.
- Did GCC, GCC High and DoD tenants receive the refresh in the same release as the worldwide cloud? The release notes entry does not say.

<!-- rationale
risk: Low. A layout change to how users filter their own chat history; Microsoft describes no new data, permission or action.
cost: Low. Listed under Microsoft 365 Copilot Chat, which Microsoft describes as included with eligible Microsoft 365 licences; no meter is documented, so the only cost is a line in user communications.
impact: Medium. Noticed by Copilot Chat users who filter their past conversations on the Chat History page; nobody else sees a difference.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; Why it matters / default: The filtering refresh is on by default and reaches its intended users without administrator action. | Found: Searched: '"Copilot" "Chat History" "filtering" "default"' and '"Copilot" "Chat History" "filtering" "setting"'; read roadmap, release-notes, configure-copilot-admin-center, copilotpolicysetting and manage-copilot-chat. No feature-specific default statement found. | Fix: Set defaultState to "unknown" and add "Microsoft has not explicitly stated the default state of this refresh." Replace "the refresh reached users as a released update with no admin step" with "the refresh is listed as a released update, and its release notes entry describes no admin step." The general safe deployment statement does not explicitly establish this feature's default.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Filtering shows nothing the user could not already open. | Found: Searched: 'Copilot Chat History filtering refresh 543423 retention permissions sign-in actions'; read release-notes and microsoft-365-copilot-privacy. The entry says users revisit their own chat history, but does not compare all accessible content before and after the refresh. | Fix: Replace "Filtering makes past conversations quicker to find but shows nothing the user could not already open" with "Microsoft describes the refresh as making it easier for individuals to manage and revisit their own chat history."
- [unsupported, major] Governance controls / behaviour: The filtering refresh does not alter conversation retention. | Found: Searched: 'Copilot Chat History filtering refresh 543423 retention permissions sign-in actions'; read release-notes, microsoft-365-copilot-privacy and retention-policies-copilot search excerpts. None explicitly states the refresh leaves retention unchanged. | Fix: Remove the clause ", which this change does not alter". Keep "How long conversations are kept is governed through Microsoft Purview retention."
-->
