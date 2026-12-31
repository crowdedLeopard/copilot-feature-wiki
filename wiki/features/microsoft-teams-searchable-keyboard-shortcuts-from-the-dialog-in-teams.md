---
title: "Microsoft Teams: search the keyboard shortcuts dialog by name or key combination"
slug: "microsoft-teams-searchable-keyboard-shortcuts-from-the-dialog-in-teams"
roadmapId: 562413
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams keyboard shortcuts dialog gains a search box on desktop, Mac and web, so users can find a shortcut by name or by part of its key combination. No admin setting is documented; update user guidance."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and all supported subscription plans can use the Teams web, desktop and mobile clients. Nothing specific to this search is published."
audiences: ["service-owner","change-adoption","end-user"]
tags: ["teams","accessibility","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft Teams: Searchable keyboard shortcuts from the dialog in Teams"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562413"
    kind: "roadmap"
  - title: "Keyboard shortcuts for Microsoft Teams"
    url: "https://support.microsoft.com/office/2e8e2a70-e8d8-4a19-949b-4c36dd5292d2"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Accessibility guide for Microsoft Teams Admins"
    url: "https://learn.microsoft.com/microsoftteams/accessibility-guide-admin"
    kind: "learn"
  - title: "MicrosoftTeams PowerShell module"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/"
    kind: "learn"
videos: []
related: ["microsoft-teams-improved-keyboard-navigation-and-default-line-numbers-in-code-blocks"]
controls:
  - governs: "Tenant-wide or per-user switch for the keyboard shortcuts dialog and its search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Teams admin center setting or MicrosoftTeams PowerShell cmdlet for keyboard shortcuts at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-12-10"
    note: "First briefing for roadmap item 562413: searchable keyboard shortcuts dialog in Teams, with no admin setting documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 29 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 32 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 38
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "bea495af21a25c55a183ffe2a484db89"
---

## What's changing

Microsoft Teams' keyboard shortcuts dialog gains a search box. The roadmap item states that users can search by a shortcut's name, or type part of a key combination directly in the dialog to find what it does. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description, set beside Microsoft's support article on Teams keyboard shortcuts.

The dialog itself already exists. Microsoft's support article gives **Ctrl+Period (.)** or **Alt+/** as the shortcut to show keyboard shortcuts in the Teams desktop and web apps on Windows, and **Command+Period (.)** on Mac and in the web app on Mac. On Mac it can also be opened from the **Settings and more** button by selecting **Keyboard shortcuts**. On Windows, the same article says users of the Teams desktop app can edit a shortcut from the Keyboard shortcuts window and change it to a different key combination.

Microsoft has not stated whether the search reaches every user on arrival or needs anything enabled. The roadmap item lists the change as Launched, with a target of June CY2026, in General Availability and Targeted Release, for Desktop, Mac and Web, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For most tenants this is a usability change, not a governance one. It shortens the route from "what does this key combination do?" to an answer, which matters most to people who work from the keyboard or with assistive technology: Microsoft's support article describes keyboard shortcuts as an essential alternative to a mouse for people with mobility or vision disabilities.

Microsoft has not stated what users see on arrival. Microsoft Learn documents no Teams admin center setting or Teams PowerShell cmdlet for keyboard shortcuts at the time of writing (December 2026), so the work for a service owner is keeping training, accessibility guidance and help desk scripts in step with the client.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a search over the list of keyboard shortcuts in the dialog, not over messages, files or people.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: the search finds shortcuts; the roadmap describes no action taken on a user's behalf.

**Change & support**
- Searching by key combination may give users unexpected results on non-US keyboards: Microsoft's shortcut list refers to the US keyboard layout and says keys for other layouts might not correspond exactly. Microsoft Learn documents no admin setting for the dialog, so the mitigation is guidance for users and the help desk.

## Cost and licensing

**Licence.** The Microsoft Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and that all supported subscription plans are eligible for access to the Teams web client, desktop clients and mobile apps. The keyboard shortcuts dialog is reached from within those apps, according to Microsoft's support article. Nothing specific to the new search is published.

**Indirect costs.** Time to update user training, accessibility guidance and help desk scripts that describe the dialog.

## Scope

- **Users:** Teams users on the platforms the roadmap item lists: Desktop, Mac and Web. The item does not list iOS or Android.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Release:** General Availability and Targeted Release; status Launched, target June CY2026.
- **Admin roles:** Microsoft Learn documents no admin setting for the dialog at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Update Teams training and help desk articles to say that Ctrl+Period (.) on Windows and the web, or Command+Period (.) on Mac, opens a keyboard shortcuts dialog that users can now search.
- Brief accessibility champions and keyboard-first users that they can type part of a key combination to find what it does.
- Note in guidance for staff on non-US keyboards that Microsoft's shortcut list refers to the US layout.

### At rollout
- Open the dialog in a Teams desktop, Mac and web client in your tenant and confirm the search box is present before pointing users at it.
- Add the searchable dialog to onboarding material for new Teams users.

### After rollout
- Route help desk questions about what a key combination does to the searchable dialog rather than to a static shortcut list.
- Watch Message center for any later change to the dialog or to shortcut customisation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for the keyboard shortcuts dialog and its search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Teams admin center setting or MicrosoftTeams PowerShell cmdlet for keyboard shortcuts at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting and no MicrosoftTeams PowerShell cmdlet for the keyboard shortcuts dialog or its search at the time of writing (December 2026). The Teams accessibility guide for admins covers captions, transcription, lobby, video effects and messaging policies, and the MicrosoftTeams module reference lists no cmdlet for keyboard shortcuts. Where Microsoft's support article describes changing a shortcut, it is done by each user in the Teams desktop app on Windows.

## Open questions

- Does searching by key combination work as expected on non-US keyboard layouts, given that Microsoft's shortcut list refers to the US layout? Watch the Teams keyboard shortcuts support article.
- Does the search find a shortcut a user has customised in the Teams desktop app under its new key combination?
- Will Microsoft add an admin setting for the shortcuts dialog or for shortcut customisation? Watch Message center and the Teams accessibility guide for admins.
- Is the searchable dialog the same in GCC High and DoD as in Worldwide, and when did it reach those clouds? Watch Message center.

<!-- rationale
risk: Low. The search looks up shortcuts inside an existing Teams dialog; the roadmap describes no new data access, permission or automated action.
cost: Low. The Teams service description says all supported Teams subscription plans can use the Teams clients, and nothing specific to this search is published; the only cost shown is updating user guidance.
impact: Low. Only users who open the keyboard shortcuts dialog notice the change, mostly people who work from the keyboard or with a screen reader.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Cost and licensing: Licence / behaviour: The support article documents reaching the keyboard shortcuts dialog from all the previously named apps, including mobile apps. | Found: Searched: 'Microsoft Teams iPad mobile show keyboard shortcuts dialog'. Opened Keyboard shortcuts for Microsoft Teams: desktop and web instructions show how to open the dialog; the iPad section lists shortcuts but gives no dialog-opening instructions. | Fix: Replace 'The keyboard shortcuts dialog is reached from within those apps, according to Microsoft's support article.' with 'Microsoft's support article documents opening the keyboard shortcuts dialog in the desktop and web apps.'
-->
