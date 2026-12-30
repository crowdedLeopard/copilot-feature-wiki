---
title: "PowerPoint desktop: set slide size from a task pane with social media presets"
slug: "powerpoint-set-slide-size-in-a-modern-powerpoint-pane"
roadmapId: 573149
topic: "modern-work"
products: ["PowerPoint"]
summary: "Microsoft plans a task pane for changing slide size in PowerPoint desktop, with social media presets and custom dimensions. It changes an editing screen, not data. No admin control is documented; tell people who build decks."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "November CY2026"
previewDate: "October CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says Microsoft 365 Apps, which includes PowerPoint, comes with many Microsoft 365 enterprise and business plans. No licence, add-on or price specific to this feature is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["powerpoint","microsoft-365-apps","user-experience","adoption"]
sources:
  - title: "PowerPoint: Set slide size in a modern PowerPoint pane"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573149"
    kind: "roadmap"
  - title: "Plan an upgrade from older versions of Office to Microsoft 365 Apps"
    url: "https://learn.microsoft.com/microsoft-365-apps/end-of-support/plan-upgrade-older-versions-office"
    kind: "learn"
  - title: "Release Notes for Office Current Channel (Preview)"
    url: "https://learn.microsoft.com/officeupdates/current-channel-preview"
    kind: "learn"
  - title: "Release Notes for Beta Channel"
    url: "https://learn.microsoft.com/officeupdates/beta-channel"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["powerpoint-present-with-ease-using-a-modernized-presenter-view-577178","powerpoint-present-with-confidence-on-a-single-screen-in-slide-show"]
controls:
  - governs: "Tenant-wide switch for the slide size task pane"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). The roadmap item describes slide size as a choice each user makes while editing."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-19T23:15:15"
changes:
  - date: "2026-12-05"
    note: "New briefing; Microsoft Learn does not yet describe the slide size pane, so the page rests on the roadmap text."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 37 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "583ec46a2921315b4c058d547015b8b6"
---

## What's changing

Microsoft plans a task pane in PowerPoint for changing the size of slides. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap item's description.

According to the roadmap item, the pane keeps the user in the flow of editing with real-time slide changes. Users can choose common slide sizes, including new social media presets, or set custom dimensions, in what the roadmap calls a cleaner, more approachable experience. The roadmap does not say whether the pane replaces the current way of changing slide size or sits beside it.

The roadmap lists item 573149 for PowerPoint on the Desktop platform, with status In development, release phases Preview and General Availability, a preview date of October CY2026 and a target of November CY2026. Both dates are Microsoft's targets, and both have passed while the status still reads In development. The Current Channel (Preview) and Beta Channel release notes on Microsoft Learn do not mention the feature at the time of writing (December 2026).

## Why it matters

This changes a screen that people use when they build or repurpose decks, so the effect falls on users and the help desk rather than on data or spend. People who resize decks for social media or print will need to know where the new pane is.

Microsoft has not stated whether the pane arrives on by default or how it reaches devices. The useful work is a short note to the teams that resize decks most, timed to when the feature appears in release notes.

## Risk assessment

**Data exposure**

- No change described: the roadmap item covers how slide size is set and mentions no new data source, sharing or connection.

**Security & identity**

- No change described: the roadmap item mentions no new permission, sign-in or identity use.

**Autonomy & actions**

- No change described: the user makes each change in the pane, and the roadmap item mentions no agent or automated action.

**Change & support**

- Users who resize slides may not find the option where they expect it once the pane arrives. Expect a small number of help-desk questions from communications and design staff.
- New social media presets make it easier to resize a corporate template for social channels. Brand teams may want to say which sizes they support before people start using them.
- Microsoft Learn documents no administrator switch for the pane at the time of writing (December 2026), so communication is the available mitigation.

## Cost and licensing

Microsoft Learn says Microsoft 365 Apps "is the version of Office that comes with many of those enterprise and business subscription plans" and that it includes PowerPoint ([Plan an upgrade from older versions of Office to Microsoft 365 Apps](https://learn.microsoft.com/microsoft-365-apps/end-of-support/plan-upgrade-older-versions-office)). That page covers the product the feature belongs to; it does not mention this pane.

The roadmap item names no licence, add-on or meter, and no price or licence specific to this feature is published at the time of writing (December 2026). The indirect cost is the time to brief users and the help desk.

## Scope

- **Product and platform:** PowerPoint, Desktop platform, as the roadmap record lists them. The record does not say whether Desktop means Windows, Mac or both.
- **Cloud:** Worldwide (Standard Multi-Tenant). No US Government cloud (GCC, GCC High or DoD) is listed on the item.
- **Release phase:** Preview and General Availability.
- **Users:** people who change slide size in PowerPoint desktop; the roadmap item names no licence or user group.
- **Not stated:** the build or update channel that brings the feature, any prerequisite, and any administrator role.

## Governance guidance

### Before rollout

- Identify the teams that resize decks most often, such as communications, marketing, events and design, and who supports them.
- Draft a short note describing the roadmap's planned pane: common sizes, new social media presets and custom dimensions with real-time changes.
- Ask the brand team which slide sizes your corporate templates support, so the note can point people to them.
- Watch the Current Channel (Preview) and Beta Channel release notes for the feature, since the roadmap's October CY2026 preview date has passed.

### At rollout

- Send the note when the feature appears in the release notes for the update channel your devices use.
- Tell the help desk where the new pane is, so it can answer questions about resizing slides.

### After rollout

- Check with the brand team whether decks resized with the new presets still follow template guidance, and update the note if not.
- Re-check Microsoft Learn and the roadmap item for documentation of the feature, and update help-desk guidance when Microsoft publishes it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the slide size task pane</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). The roadmap item describes slide size as a choice each user makes while editing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no administrator setting for the slide size pane at the time of writing (December 2026), in the Microsoft 365 Apps admin center, Cloud Policy or through an API. The table records that gap so it is not mistaken for an omission.

The roadmap item describes slide size as something each user sets while editing a presentation. That is a user's editing choice, not an organisation-level setting.

## Open questions

- Does the task pane replace the current way of changing slide size in PowerPoint desktop, or sit beside it? Watch the roadmap item and the Microsoft 365 Apps release notes.
- Which platforms does "Desktop" cover: PowerPoint for Windows, for Mac, or both?
- Which social media presets will the pane offer, and can an organisation add or hide sizes to match its templates?
- Which version and update channel bring the feature, given that the October CY2026 preview date has passed while the item is still In development? Watch the Current Channel (Preview) and Beta Channel release notes.

<!-- rationale
risk: Low. The roadmap item describes a new way to set slide size inside PowerPoint and names no new data source, sharing or connection.
cost: Low. PowerPoint comes with Microsoft 365 Apps in many Microsoft 365 plans; no licence or meter specific to this feature is published, so the known cost is communication time.
impact: Medium. People who change slide size, such as communications, marketing and design staff, will notice a different screen; other users are unlikely to.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary; Why it matters / first paragraph / behaviour: The change affects an editing screen rather than data. | Found: Searched: "PowerPoint" "slide size" "pane" "data" "security". Read roadmap, Current Channel (Preview) and Beta Channel notes, and Learn excerpts for Panes, PageSetup, PPTX settings and security; none states that this pane leaves data unaffected. | Fix: Replace 'It changes an editing screen, not data.' in the summary with 'The roadmap describes an editing change and mentions no new data access.' In Why it matters, replace 'rather than on data or spend' with 'based on the editing change the roadmap describes'.
-->
