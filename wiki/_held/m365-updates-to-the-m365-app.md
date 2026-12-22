---
title: "Microsoft 365 app: new name, icon and a layout with a smaller header and a left App toolbar"
slug: "m365-updates-to-the-m365-app"
roadmapId: 471003
topic: "modern-work"
products: ["Microsoft 365"]
summary: "The Microsoft 365 app gets a new name, icon and layout, with app-level tools and settings consolidated into the App toolbar on the left. Administrators should update user guidance."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Get started with the Microsoft Copilot app page says the app features for work or school experiences depend on the Microsoft 365 licences assigned to the user. No separate licence, price or meter is published for this redesign."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-copilot-app","user-experience","adoption","targeted-release"]
sources:
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 471003"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=471003"
    kind: "roadmap"
videos: []
related: ["m365-copilot-simplified-design-for-the-m365-copilot-app","m365-copilot-app-navigation-pane-update","m365-copilot-updated-welcome-screen-for-the-m365-app-on-windows","m365-updated-settings-for-the-m365-app-on-windows"]
controls:
  - governs: "Tenant setting to keep the previous app name, icon or layout"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026); user and help desk communication is the available lever."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2024-12-20T23:15:46"
changes:
  - date: "2026-12-10"
    note: "New briefing: the Microsoft 365 app's new name, icon and left App toolbar layout, with the 2025 release note that records the name and icon change."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 35 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: the page no longer says app-level tools and settings previously sat in the top header, or that every user of the app sees the change; the summary and impact rationale were reworded to match."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: Why it matters no longer says Microsoft has not stated what happens on arrival; the gap is narrowed to how the smaller header and left App toolbar changes arrive and whether they can be deferred."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 38 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-22"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "bf4fd46d87b56d3bb893267246376763"
---

## What's changing

Microsoft plans to change the Microsoft 365 app's name, icon and interface to support what the roadmap item calls "future AI-first experiences". The roadmap names two layout changes: a smaller top header, and app-level tools and settings consolidated into the App toolbar on the left of the app.

Microsoft Learn records the naming part as released. The 2025 Microsoft 365 Copilot release notes, under updates released between January 24, 2025, and February 4, 2025, list "Updates to the Microsoft 365 (Office) app" for Windows, Web, Android and iOS, and state that the Microsoft 365 Copilot app (formerly Microsoft 365 app) has a new name and icon. Those release notes do not describe the smaller header or the App toolbar, so what this page says about the layout is the roadmap's description.

The name has since changed again: Microsoft's Get started with the Microsoft Copilot app page states that the Microsoft 365 Copilot app is now called Microsoft Copilot.

The roadmap record still shows the item as In development, with a target of January CY2025, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud. The record lists the Desktop and Web platforms; the release note lists Windows, Web, Android and iOS. No Message Center post was supplied for this item.

## Why it matters

The effect of this change is on recognition and support, not on data. Users who look for the "Microsoft 365" app by name or icon, and internal guides, screenshots and training that show the previous header and layout, go out of date. Because the name has changed twice (to Microsoft 365 Copilot app, then to Microsoft Copilot), guidance written in 2025 may already be one name behind.

Microsoft has not stated how the smaller header and left App toolbar changes arrive in a tenant, or whether those layout changes can be deferred. For the name and icon, Microsoft's release notes list the change as released in early 2025, so the practical question is whether your guidance has caught up. For the header and App toolbar changes, expect the same kind of support questions when they reach users.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes a new name, icon and layout and names nothing new that the app reads or stores.

**Security & identity**
- No change described: neither the roadmap item nor the release note mentions a change to sign-in, accounts or permissions.

**Autonomy & actions**
- No change described: the roadmap item describes interface changes and no new action the app takes on its own.

**Change & support**
- Consolidating app-level tools and settings into the App toolbar on the left changes where users find them, so help desk scripts and screenshots that show the previous layout become wrong. Microsoft Learn documents no tenant setting to keep the previous name, icon or layout (see the controls table), so communication is the lever.
- A new name and icon can leave users unsure whether the app they see is the one they used before; tell them in advance through your usual channels.

## Cost and licensing

**Licence.** Microsoft's [Get started with the Microsoft Copilot app](https://learn.microsoft.com/copilot/plan/copilot-app-overview) page says the app features available for work or school experiences depend on the Microsoft 365 licences assigned to the user, and that users with a Copilot licence get the full app experience. This redesign applies to the app those users already have.

**Meter.** No meter is documented for this change.

**Indirect costs.** Staff time to update user guides, intranet pages, screenshots and training material, and to brief the help desk.

**Not yet published.** Microsoft publishes no separate licence, price or meter for the new name, icon or layout.

## Scope

- **Product:** the Microsoft 365 app, which Microsoft's release notes call the Microsoft 365 Copilot app after this change, and which Microsoft Learn now calls Microsoft Copilot.
- **Platforms:** Desktop and Web on the roadmap record; Windows, Web, Android and iOS in the release note.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability and Targeted Release, as the record lists them.
- **Status:** In development on the roadmap, target January CY2025; the release note lists the new name and icon as released between January 24, 2025, and February 4, 2025.

## Governance guidance

### Before rollout
- List the user guides, intranet pages and training modules that name the "Microsoft 365 app" or show its top header, and assign owners to update them.
- Brief the help desk on the app's new name and icon, and on the later name Microsoft Copilot, so tickets that use any of the three names reach the right queue.
- Tell users in advance that the app's name, icon and layout are changing, and where app-level settings will appear.

### At rollout
- Open the app on web and desktop with a pilot account to see which app-level tools and settings now sit in the App toolbar on the left, and capture new screenshots for guides.
- Update screenshots and instructions wherever the verified layout differs.

### After rollout
- Review help desk tickets for users who cannot find the app or its settings, and update the guidance they point to.
- Check the Microsoft 365 Copilot release notes and the roadmap item for the header and App toolbar changes, which Microsoft Learn has not yet described.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant setting to keep the previous app name, icon or layout</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026); user and help desk communication is the available lever.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that keeps the previous name, icon or layout of the app at the time of writing (December 2026). The Copilot settings page in the Microsoft 365 admin center covers user access, data access, Copilot actions and the Microsoft Copilot app experience, and none of its listed settings covers the app's name, icon, header or toolbar. Communication to users and the help desk is the lever available for this change.

## Open questions

- Have the smaller header and the App toolbar consolidation shipped, given that the roadmap still shows the item as In development with a January CY2025 target while the release notes list the new name and icon as released? Watch the roadmap item and the Microsoft 365 Copilot release notes.
- Which app-level tools and settings move into the App toolbar, and does anything leave the header without a new place? Watch the Learn pages for the Microsoft Copilot app.
- Can administrators defer the layout change for some users, for example through release preferences in the Microsoft 365 admin center? Watch Message center.
- Does the smaller top header still show an organisation's custom Microsoft 365 theme? Watch the Learn page on customising the Microsoft 365 theme.

<!-- rationale
risk: Low. The roadmap describes a change to the app's name, icon and layout and names no new data access, permission or automated action.
cost: Low. App features follow the Microsoft 365 licences users already hold; Microsoft publishes no separate licence or meter for this redesign, so the cost is staff time to update guides and brief the help desk.
impact: High. The app name and icon change, and the roadmap plans to consolidate app-level tools and settings into the left App toolbar, affecting recognition and navigation.
-->

<!-- verifier-findings (2026-12-22, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState / default: The default state of the app update is unknown. | Found: ## Will existing users need to take any action? Existing users with a work/school and/or personal account can see these changes reflected on their web, mobile (iOS, Android) and Windows app. | Fix: Set defaultState to 'on' for the documented name and icon transition. Add: 'Microsoft's transition FAQ says existing users see the name and icon changes on web, mobile and Windows; users not seeing them should connect to the internet and restart the app.' Cite https://support.microsoft.com/office/the-microsoft-365-app-transition-to-the-microsoft-365-copilot-app-22eac811-08d6-4df3-92dd-77f193e354a5. Retain the narrower caveat that the smaller header and left App toolbar rollout mechanics are not stated. | Source: https://support.microsoft.com/office/the-microsoft-365-app-transition-to-the-microsoft-365-copilot-app-22eac811-08d6-4df3-92dd-77f193e354a5
-->
