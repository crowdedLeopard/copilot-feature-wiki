---
title: "Access: zoom in continuous forms, multiple-items forms and pop-up forms"
slug: "access-zooming-for-continuous-forms-and-multiple-items-forms"
roadmapId: 561856
topic: "modern-work"
products: ["Access"]
summary: "The Access desktop app lets users zoom continuous and pop-up forms, using the ribbon, the status bar slider, Ctrl+mouse wheel or keyboard shortcuts. Each user chooses to zoom; no admin setting is documented, so the task is to test custom forms and tell users."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "August CY2026"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn lists Access among the apps in Microsoft 365 Apps, and a user must have a Microsoft 365 account and an assigned licence to use them. No licence, price or meter specific to zoom in forms is published at the time of writing (November 2026)."
audiences: ["m365-admin","maker","change-adoption"]
tags: ["access","microsoft-365-apps","accessibility","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 561856"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561856"
    kind: "roadmap"
  - title: "Zoom further in more Microsoft Access views"
    url: "https://techcommunity.microsoft.com/blog/accessblog/zoom-further-in-more-microsoft-access-views/4553273"
    kind: "blog"
  - title: "Fixes in Microsoft Access – Version 2607 (Build 16.0.20228.20110)"
    url: "https://techcommunity.microsoft.com/blog/accessblog/fixes-in-microsoft-access-%E2%80%93-version-2607-build-16-0-20228-20110/4544081"
    kind: "blog"
  - title: "Release notes for Current Channel"
    url: "https://learn.microsoft.com/officeupdates/current-channel"
    kind: "learn"
  - title: "About Microsoft 365 Apps in the enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["access-rounded-corners-on-access-form-controls","cloud-policy"]
controls:
  - governs: "Administrator switch or policy for zoom in Access continuous and pop-up forms"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented on Microsoft Learn at the time of writing (November 2026). Each user chooses to zoom; database designers can set a database's default zoom level."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-29"
roadmapModified: "2026-09-14T23:03:47"
changes:
  - date: "2026-11-28"
    note: "New briefing: zoom for continuous and pop-up forms in Access desktop, with the roadmap and Access Blog zoom ranges compared and the VBA mouse-coordinate fix noted."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: replaced the claim that zoom changes nothing about data, identity or spend with what the sources describe, and removed the default zoom level checklist step, which had no control row."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: replaced the statement that no administrator role is involved with Microsoft's description of how users apply zoom, citing the Access Blog."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 53
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dac88e34465fed02ac0394ebdc1c3af6"
---

## What's changing

Access now lets users zoom continuous forms and pop-up forms in the desktop app. The roadmap item says this builds on the zoom support already available in tables and queries, and the item's title also names multiple-items forms.

Microsoft's Access Blog post "Zoom further in more Microsoft Access views" (4 September 2026) says zoom "is now supported in both continuous forms and popup forms". In a continuous form, zoom scales the repeating records and their controls together, and embedded continuous forms scale with their parent form. Pop-up forms can be zoomed without changing their underlying design; because they do not use the standard status bar zoom control, users zoom them with Ctrl+mouse wheel or the zoom keyboard shortcuts. The post lists the ways to zoom, depending on the object: a percentage from the Zoom menu on the ribbon, the zoom slider on the status bar, Ctrl+mouse wheel, Ctrl+Alt+Plus or Ctrl+Alt+Minus, and Ctrl+Alt+0 to return to 100%. The same post adds zoom for reports in Report View.

The two sources give different ranges. The roadmap item says magnification runs from 10 percent to 500 percent. The blog post says supported Access views can now be zoomed from 10% to 1000%, "expanding the previous range of 50% to 500%", and that the wider range also applies when configuring the default zoom level for a database.

The roadmap item's status is Launched, with a preview date of July CY2026 and a target date of August CY2026. It lists General Availability and Preview as release phases, Desktop as the platform and Worldwide (Standard Multi-Tenant) as the cloud. Microsoft has not published the Access version or build that first includes zoom for continuous and pop-up forms.

## Why it matters

For most tenants this is a usability change, and a helpful one for people who need larger text on dense forms. The sources describe display changes and mention no new data access or identity behaviour; no price or meter specific to zoom in forms is published. The sources describe zoom as something each user applies, from the ribbon, the status bar slider, the mouse wheel or the keyboard.

The part worth a service owner's attention is custom Access applications. Microsoft's fix list for Access Version 2607 (Build 16.0.20228.20110) records that, on a zoomed form, the X and Y coordinates passed to VBA mouse event handlers such as MouseDown and MouseMove were wrong while a mouse button was held, which broke drag-and-drop built in VBA. Databases that position things from mouse coordinates are the ones to test at zoom levels other than 100%, on the build your users run.

## Risk assessment

**Data exposure**
- No change described: Microsoft's description covers how forms and reports are displayed, and mentions no new data the app reads or sends.

**Security & identity**
- No change described: the sources mention no new permissions, sign-in or identity behaviour.

**Autonomy & actions**
- No change described: zoom is applied by the user, and the sources describe no automated action.

**Change & support**
- VBA code that relies on mouse coordinates misbehaved on zoomed forms in earlier builds. Microsoft's Version 2607 (Build 16.0.20228.20110) fix list says mouse event coordinates now report correctly at all zoom levels, and the Current Channel release notes for Version 2607 (July 23) record a fix for dragging items on zoomed forms.
- Help desk guidance may need updating: pop-up forms do not use the status bar zoom control, so users who look for the slider there need the Ctrl+mouse wheel or Ctrl+Alt+Plus and Ctrl+Alt+Minus shortcuts instead.
- The roadmap (10 to 500 percent) and the Access Blog (10% to 1000%) give different ranges, so internal guidance that quotes a maximum may be wrong for some users.

## Cost and licensing

**Licence.** Microsoft Learn's "About Microsoft 365 Apps in the enterprise" page lists Access among the apps included in Microsoft 365 Apps, and says that to use Microsoft 365 Apps a user must have a Microsoft 365 account and an assigned licence. Zoom in forms is part of the Access desktop app, so it comes with that entitlement.

**Meter.** Microsoft publishes no meter, price or separate licence for zoom in forms at the time of writing (November 2026).

**Indirect cost.** Time for database owners to test custom forms, especially those with VBA mouse handling, and to update user guidance.

## Scope

- **Users:** people who use the Access desktop app and open continuous, multiple-items or pop-up forms. The same Access Blog post also covers reports in Report View.
- **Platform and cloud:** the roadmap item lists Desktop and Worldwide (Standard Multi-Tenant). It lists no US Government cloud.
- **Release phases:** General Availability and Preview, per the roadmap item.
- **Roles:** Microsoft describes zoom as something users apply with the ribbon, status bar, mouse wheel or keyboard, depending on the object ([Access Blog](https://techcommunity.microsoft.com/blog/accessblog/zoom-further-in-more-microsoft-access-views/4553273)); database designers can set a database's default zoom level, which the Access Blog says now accepts the wider range.
- **Version:** the Access version or build that first includes this zoom support is not yet published.

## Governance guidance

### Before rollout
- Identify Access databases whose forms use VBA mouse event handlers such as MouseDown and MouseMove, and ask their owners to test them at zoom levels other than 100%.

### At rollout
- Tell Access users how to zoom pop-up forms with Ctrl+mouse wheel, Ctrl+Alt+Plus or Ctrl+Alt+Minus, and how to return to 100% with Ctrl+Alt+0.
- Brief the help desk that pop-up forms do not use the standard status bar zoom control, according to Microsoft's Access Blog.

### After rollout
- Route reports of misplaced controls or broken drag-and-drop on zoomed forms to the database owner, with the user's Access version and build.
- Watch the Access Blog fix lists for further zoom fixes, since recent Access builds have carried several.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Administrator switch or policy for zoom in Access continuous and pop-up forms</strong><br><small>Tenant</small><br><small class="controls__note">Not documented on Microsoft Learn at the time of writing (November 2026). Each user chooses to zoom; database designers can set a database's default zoom level.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no administrator policy, admin centre setting or script that turns zoom in Access forms on or off at the time of writing (November 2026). Cloud Policy for Microsoft 365 Apps lets administrators search its policy list by name in the Microsoft 365 Apps admin center; Learn names no Access zoom policy among them. Within a database, designers can set a default zoom level; the Access Blog mentions this setting but gives no path for it.

## Open questions

- Which Access version and build first includes zoom for continuous and pop-up forms, and when does it reach Monthly Enterprise Channel and Semi-Annual Enterprise Channel? Watch the Office release notes on Microsoft Learn.
- Is the maximum zoom 500 percent, as the roadmap item says, or 1000%, as the Access Blog says, and does it depend on the build? Watch the roadmap item and the Access Blog.
- Does a user's zoom level persist when a form is closed and reopened, or per user across databases? Watch the Access Blog and support articles.
- Will Microsoft add a Cloud Policy or Group Policy setting to fix or limit zoom in Access forms? Watch the Microsoft 365 Apps admin center policy list.
- Does the same zoom support reach Access LTSC versions? Watch the Access Blog.

<!-- rationale
risk: Low. Microsoft describes a display change inside the Access desktop app that each user applies when they choose to; the sources describe no new data access, permissions or automated actions.
cost: Low. Access comes with Microsoft 365 Apps, which needs an assigned licence; nothing separate is published for this feature. The only cost the sources show is time to test custom forms and brief users.
impact: Low. Only Access desktop users who open continuous or pop-up forms and choose to zoom notice it, plus the owners of Access databases whose VBA code reacts to the mouse.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing / Licence / licensing: The cited Microsoft 365 Apps overview says a user must have a Microsoft 365 account to use the apps. | Found: To use Microsoft 365 Apps, a user must have a Microsoft 365 account and assigned a license. | Fix: Replace the account requirement in licensing.notes and Cost and licensing with 'Under subscription user-based licensing, users sign in with a Microsoft Entra account.' Cite https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps#licensing-modes, which also says device-based licensing does not require a Microsoft Entra account. | Source: https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps
- [supported, minor] front matter: licensing.notes; Cost and licensing / Licence; rationale: cost / licensing: The cited overview says a user needs an assigned licence to use Microsoft 365 Apps. | Found: To use Microsoft 365 Apps, a user must have a Microsoft 365 account and assigned a license. | Fix: Qualify the requirement in licensing.notes, Cost and licensing and the cost rationale as 'Under subscription user-based licensing, each user needs an assigned licence.' Cite https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps#licensing-modes, which also documents device-based licensing without user-level activation. Keep licensing.model as included. | Source: https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps
-->
