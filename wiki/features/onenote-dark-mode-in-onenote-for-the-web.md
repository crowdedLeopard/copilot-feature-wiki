---
title: "OneNote for the web: Dark Mode for the ribbon, navigation pane and page"
slug: "onenote-dark-mode-in-onenote-for-the-web"
roadmapId: 582579
topic: "modern-work"
products: ["OneNote"]
summary: "Users of OneNote for the web will be able to switch on Dark Mode from View > Dark Mode. It is a per-user display choice that leaves notebook content unchanged. No admin action is needed beyond telling the helpdesk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with OneNote for the web. The Office for the web service description says editing in Office for the web needs a suite licence such as Office 365 Enterprise E1, and that all customers can view and lightly edit. Nothing specific to Dark Mode is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["onenote","user-experience","accessibility","personal-settings"]
sources:
  - title: "OneNote: Dark Mode in OneNote for the web"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582579"
    kind: "roadmap"
  - title: "OneNote for the web"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/onenote-online"
    kind: "learn"
  - title: "Office for the web service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/office-online-service-description"
    kind: "learn"
  - title: "Word for the web"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/word-online"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["sharepoint-dark-mode-support-in-sharepoint-admin-center","microsoft-teams-clearer-text-highlighting-in-dark-mode-and-high-contrast-mode","onenote-copilot-notebooks-available-in-onenote-on-web"]
controls:
  - governs: "Whether administrators can turn Dark Mode on or off for users of OneNote for the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Per the roadmap item, each user turns Dark Mode on from View > Dark Mode in OneNote for the web."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-08"
    note: "New briefing: per-user Dark Mode in OneNote for the web, targeted for January CY2027; no admin control documented."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 31 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 33
  confirmed: 32
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "64ccdaa1b637f898b8b22846adeb83a8"
---

## What's changing

OneNote for the web is getting a Dark Mode that each user can turn on from **View > Dark Mode**. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

According to the roadmap item, turning it on switches the ribbon, the navigation pane and the page to a dark colour scheme, and text and ink colours are adjusted so they stay readable. OneNote remembers each user's choice, and notebook content is not changed. In other words, the dark colours are a display setting for the person viewing the notebook, not an edit to the notebook that co-authors would see.

For comparison, the Word for the web service description already documents Dark Mode in Word for the web, with its settings in the View tab.

The roadmap item is **In development**, with a target of **January CY2027** for General Availability on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This is a cosmetic, per-user change. It reaches nobody until a user chooses it, and the roadmap item states that notebook content is not changed, so shared notebooks look the same to colleagues who keep the light scheme. The roadmap item describes nothing that moves data, changes permissions or adds spend.

The practical effect is on support. Expect some tickets from users who switch on Dark Mode and then report that text or ink colours look different from what a colleague sees, or from what they wrote. A one-line note to the helpdesk that the colours are adjusted for display only, and where the switch is, answers most of them.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes a display setting that does not change notebook content.

**Security & identity**
- No change: the roadmap item describes nothing that affects sign-in, permissions or sharing.

**Autonomy & actions**
- No change: Dark Mode acts only on what the user who turns it on sees.

**Change & support**
- Adjusted text and ink colours mean that a user in Dark Mode sees different colours from a co-author in the light scheme. Users comparing screenshots or describing colour-coded notes may raise tickets; the helpdesk answer is the **View > Dark Mode** switch.
- Microsoft Learn documents no admin setting to turn Dark Mode on or off for users of OneNote for the web at the time of writing (December 2026), so support depends on users switching it themselves.

## Cost and licensing

Dark Mode is an option inside OneNote for the web, so it follows that product's entitlement. The Office for the web service description says that Microsoft 365 customers with OneNote can view, create and edit files in the browser, that editing in Office for the web needs a suite licence such as Office 365 Enterprise E1, and the OneNote for the web page says that all customers can view and lightly edit Office files using Microsoft 365 for the web.

Microsoft publishes no meter, price or licence specific to Dark Mode in OneNote for the web at the time of writing (December 2026). The indirect cost is helpdesk time and a short communication.

## Scope

- **Users:** anyone who uses OneNote for the web, under the licensing described above. Each user chooses for themselves.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only. It does not list GCC, GCC High or DoD.
- **Platforms:** web. The roadmap item does not cover the OneNote desktop or mobile apps.
- **Rollout:** In development, General Availability targeted for January CY2027.
- **Prerequisites:** none are stated in the roadmap item.

## Governance guidance

### Before rollout
- Tell the helpdesk that OneNote for the web will offer **View > Dark Mode**, that it is a per-user choice, and that it does not change notebook content.
- Add a line to the release notes or change communications your organisation sends about Microsoft 365 web apps.

### At rollout
- Check in OneNote for the web, once the roadmap item shows Rolling out, that **View > Dark Mode** appears and behaves as the roadmap item describes.
- Point users who ask for a dark display to the **View > Dark Mode** switch.

### After rollout
- Watch helpdesk tickets about text or ink colours in OneNote for the web and answer them with the display-only explanation.
- Watch Message center and the roadmap item for any admin policy for Dark Mode in OneNote for the web.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether administrators can turn Dark Mode on or off for users of OneNote for the web</strong><br><small>Tenant</small><br><small class="controls__note">Per the roadmap item, each user turns Dark Mode on from View &gt; Dark Mode in OneNote for the web.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting, Cloud Policy setting or API for Dark Mode in OneNote for the web at the time of writing (December 2026). The roadmap item describes it as a choice each user makes from the View tab, which OneNote remembers per user, so the row above records that no administrator control is documented.

## Open questions

- Will Microsoft add a policy that lets administrators set or disable Dark Mode for OneNote for the web? Watch Message center and the Cloud Policy settings list in the Microsoft 365 Apps admin center.
- Does a user's Dark Mode choice in OneNote for the web follow the browser's or operating system's theme, or carry over to other Microsoft 365 web apps? Watch the roadmap item and Microsoft Support.
- How are adjusted text and ink colours handled when a user in Dark Mode prints a page or shares a screenshot? Watch the OneNote for the web documentation once the feature rolls out.
- Does Dark Mode also apply where OneNote for the web is opened inside Teams or from a SharePoint library? Watch the roadmap item for an update.

<!-- rationale
risk: Low. Dark Mode changes only how OneNote for the web looks to the user who turns it on; the roadmap item states that notebook content is not changed.
cost: Low. Dark Mode is an option inside OneNote for the web, which comes with Microsoft 365 plans that include OneNote; the only cost the sources show is helpdesk and communication time. No price specific to Dark Mode is published.
impact: Low. Only users who choose View > Dark Mode see a change, and the roadmap item states that OneNote remembers each user's own choice.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing / licensing: All customers can view and lightly edit Office files using Microsoft 365 for the web. | Found: All customers can view and lightly edit Office files using Microsoft 365 for the web. | Fix: In licensing.notes, replace 'and that all customers can view and lightly edit' with 'and the OneNote for the web service description says that all customers can view and lightly edit'. The body already attributes this statement to the correct cited page. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/onenote-online
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist asks readers to check the per-user View > Dark Mode control, but the table contains only the separate tenant administrator-control gap. | Found: Check in OneNote for the web, once the roadmap item shows Rolling out, that **View > Dark Mode** appears and behaves as the roadmap item describes. / Whether administrators can turn Dark Mode on or off for users of OneNote for the web | Fix: Remove the 'At rollout' bullet beginning 'Check in OneNote for the web': it asks readers to check the user-level View > Dark Mode control, which has no controls-table row. The existing row describes the different tenant administrator-control gap.
-->
