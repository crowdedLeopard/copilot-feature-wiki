---
title: "PowerPoint for Windows and Mac: a \"Viewing Only\" message bar on presentations you cannot edit"
slug: "powerpoint-clear-view-only-messaging"
roadmapId: 571198
topic: "modern-work"
products: ["PowerPoint"]
summary: "PowerPoint on Windows and Mac is to show a \"Viewing Only\" bar naming the file's creator when a user opens a presentation they cannot edit. Nothing to configure; brief the helpdesk and users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "PowerPoint for Windows and Mac is one of the apps in Microsoft 365 Apps, which Microsoft describes as available through Office 365 plans. No licence, price or meter specific to this message bar is published."
audiences: ["m365-admin","change-adoption"]
tags: ["powerpoint","microsoft-365-apps","user-experience","sharing","macos"]
sources:
  - title: "PowerPoint: Clear view-only messaging"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571198"
    kind: "roadmap"
  - title: "About Microsoft 365 Apps in the enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps"
    kind: "learn"
  - title: "Release notes for Current Channel releases"
    url: "https://learn.microsoft.com/officeupdates/current-channel"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether PowerPoint shows the \"Viewing Only\" message bar, or what it tells users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or policy for this bar at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-05"
    note: "New briefing: PowerPoint on Windows and Mac to show a \"Viewing Only\" bar naming the creator; no admin setting documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 36 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 32
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "532e9e149c6a334376f4ab0916c12f05"
---

## What's changing

Microsoft plans a "Viewing Only" message bar in PowerPoint for presentations the user does not have permission to edit. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

According to the roadmap item, when a user opens a presentation they don't have permission to edit, PowerPoint shows the bar, which explains that the file is view-only, shows who created it and tells the user to contact the owner if they need more access. The item describes the bar as something PowerPoint shows when such a file is opened and names no step for an administrator to turn it on.

The roadmap item is **In development**, targeted for **November CY2026**, for General Availability on Desktop and Mac in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status still reads In development, and the Current Channel release notes for Microsoft 365 Apps do not mention the bar up to Version 2611 (December 01) at the time of writing (December 2026).

## Why it matters

This is a support change rather than an access change. A user who opens a deck shared with view-only permission today has to work out why they cannot edit it; with this bar PowerPoint tells them, and sends them to the owner instead of the service desk. Because the roadmap item describes the bar as simply appearing, expect users to meet it after their PowerPoint updates without anyone in IT acting.

Two things are worth checking before it lands. The bar names the file's creator, and the creator is not always the person who can grant access today: decks made by people who have left, or by a team that has since handed a library on, will point users at the wrong person. And the helpdesk should recognise the wording, so that "PowerPoint says Viewing Only" is handled as a permissions request and not as a fault.

## Risk assessment

**Data exposure**
- The bar shows who created the presentation to everyone who opens it without edit permission. Microsoft has not described where that name comes from or whether it is shown to guests; treat it as visible to any recipient of the file.

**Security & identity**
- No change: the roadmap item describes a message about existing permissions, not a change to who can open or edit a file.

**Autonomy & actions**
- No change: the bar informs the user and tells them to contact the owner. The roadmap item describes no request or approval sent on the user's behalf.

**Change & support**
- Users will be told to contact the owner. Where the creator named on the bar no longer manages the file, requests will go unanswered and come to the service desk instead.
- Microsoft Learn documents no policy setting or admin switch for this bar at the time of writing (December 2026), so the wording users see is not something IT can adjust.

## Cost and licensing

PowerPoint is one of the apps in Microsoft 365 Apps, which Microsoft describes as "a version of Office that's available through Office 365 plans" ([About Microsoft 365 Apps in the enterprise](https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps)). The roadmap item names no separate licence. No licence, price or meter specific to this message bar is published.

The indirect cost is time: a short update to helpdesk scripts and a line in user communications.

## Scope

- **Users:** anyone who opens a presentation they do not have permission to edit in PowerPoint on the platforms the roadmap lists.
- **Platforms:** Desktop and Mac, as the roadmap item lists them. PowerPoint for the web and mobile are not listed on the item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Release phase:** General Availability.
- **Roles:** no administrator role is involved; the roadmap item describes no configuration.
- **Rollout:** which Microsoft 365 Apps version and update channel carry the bar is not yet published.

## Governance guidance

### Before rollout
- Add the "Viewing Only" wording to the service desk knowledge base, routing such calls to the presentation's owner rather than treating them as faults.
- Tell users who work from shared decks that PowerPoint will name the creator and send them to the owner for edit access.
- Ask owners of shared presentation libraries to confirm who should now receive access requests for decks whose creators have left or moved on.

### At rollout
- Watch the Microsoft 365 Apps release notes for your update channel for the version that carries the bar.
- Open a presentation shared with view-only permission on a pilot Windows device and a pilot Mac, and record the bar's exact wording for the knowledge base.

### After rollout
- Review service desk tickets about PowerPoint access for requests that the bar sent to creators who no longer manage the file.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether PowerPoint shows the &quot;Viewing Only&quot; message bar, or what it tells users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or policy for this bar at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The roadmap item describes the bar as standard PowerPoint behaviour, and Microsoft Learn documents no policy setting that hides it or changes its wording at the time of writing (December 2026). The roadmap item ties the bar to whether the user has permission to edit the presentation, so the file's existing permissions decide who sees it.

## Open questions

- Which Microsoft 365 Apps version and update channels carry the bar first, and does it reach volume-licensed Office LTSC? Watch the Microsoft 365 Apps release notes.
- Where does the creator's name on the bar come from, and is it shown to guests and external recipients of a shared presentation?
- Does the bar appear for every reason a presentation is not editable (a view-only sharing link, a sensitivity label that grants view rights only, a local read-only file), or only for some of them?
- Will Microsoft add a policy setting to hide the bar or point users to an organisation's own access-request process instead of the owner? Watch Message center and the Cloud Policy settings list.

<!-- rationale
risk: Low. The bar explains permissions a user already lacks and changes no access; the one new item is that it shows who created the file to anyone who opens it.
cost: Low. The bar is part of PowerPoint in Microsoft 365 Apps and Microsoft publishes no separate licence or meter for it; the cost is helpdesk and communication time.
impact: Medium. Users who open presentations shared with them without edit permission in PowerPoint on Windows or Mac will see the bar and may contact the creator or owner for access.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Today a user opening a presentation shared with view-only permission has to work out why they cannot edit it. | Found: Searched: PowerPoint read only presentation message bar previously permissions edit creator owner. Read Server Message bar troubleshooting and ReadOnlyRecommended excerpts; neither establishes the claimed current behaviour for view-only sharing. | Fix: Replace 'A user who opens a deck shared with view-only permission today has to work out why they cannot edit it; with this bar PowerPoint tells them, and sends them to the owner instead of the service desk.' with 'The planned bar explains that the presentation is view-only and tells the user to contact the owner for more access.'
- [unsupported, major] Why it matters; Risk assessment: Change & support; governance: After rollout; rationale: impact / behaviour: The bar directs access requests to the named creator, so departed or former creators will be the wrong destination. | Found: Searched: PowerPoint presentation view only permissions contact owner creator no longer owner sharing access request; "PowerPoint" "Viewing Only" "contact". The record says it shows the creator and tells users to contact the owner, not that these identities are the same. | Fix: Replace the creator-routing assertions with 'Confirm who should receive access requests for shared presentations before briefing users.' Replace the After rollout bullet with 'Review service desk tickets about PowerPoint access after users start seeing the bar.' In the impact rationale, replace 'creator or owner' with 'owner'.
- [unsupported, blocker] Risk assessment: Change & support / behaviour: The wording of this bar is not something IT can adjust. | Found: Searched: "PowerPoint" "Viewing Only" administrator role configuration wording; PowerPoint "Viewing Only" "message bar" policy hide customize Cloud Policy PowerShell Graph. Read Cloud Policy overview; no source states an inability to customise this bar or rules out administrator involvement. | Fix: Remove ', so the wording users see is not something IT can adjust' from Risk assessment; retain the narrower, searched statement that no policy setting or admin switch is documented.
- [unsupported, blocker] Scope: Roles / role: No administrator role is involved. | Found: Searched: "PowerPoint" "Viewing Only" administrator role configuration wording. Read Cloud Policy overview and returned role excerpts. Neither the roadmap's silence on configuration nor these pages states that no administrator role is involved. | Fix: Replace the Scope Roles bullet with 'Roles: the roadmap item describes no configuration, and Microsoft has not documented a configuration role for this bar.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes / licensing: Microsoft 365 Apps includes PowerPoint for Windows PCs and Macs. | Found: Microsoft 365 apps for enterprise is a subscription that comes with premium apps like Word, Excel, PowerPoint, OneNote, Outlook, Publisher, and Access. (Publisher and Access available on PC only). The apps can be installed on multiple devices, including PCs, Macs | Fix: Add https://learn.microsoft.com/visualstudio/subscriptions/microsoft-365-apps-for-enterprise to sources for the statement that the included apps can be installed on PCs and Macs. | Source: https://learn.microsoft.com/visualstudio/subscriptions/microsoft-365-apps-for-enterprise
- [supported, minor] Why it matters: second paragraph / role: A file's creator is not necessarily the person who can grant access to it today. | Found: To grant access or stop sharing, you will need to be a list owner of that list or library. That means, in your flow for these actions, you must connect to the list or library using a list owner user account. | Fix: Narrow the premise to 'For files in a SharePoint library, the documented Power Automate grant-access action uses a list or library owner account, not a file-creator requirement.' Cite https://learn.microsoft.com/sharepoint/dev/business-apps/power-automate/guidance/manage-list-item-file-permissions. | Source: https://learn.microsoft.com/sharepoint/dev/business-apps/power-automate/guidance/manage-list-item-file-permissions
-->
