---
title: "Outlook: status bar with folder counts, reminder count and zoom in Outlook for Windows and Outlook on the web"
slug: "outlook-status-bar-in-outlook-for-windows-and-web"
roadmapId: 583068
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans a status bar at the bottom of Outlook for Windows and the web showing item, unread and reminder counts and a zoom control. No admin setting is documented; tell users and the service desk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Uses the licence Outlook already needs: the Outlook for Windows desktop app, classic or new, needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives web and mobile Outlook. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 583068"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583068"
    kind: "roadmap"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
videos: []
related: ["outlook-upcoming-visual-improvements-and-a-more-consistent-outlook-experience","outlook-new-cloud-policy-controls","outlook-mailbox-policies"]
controls:
  - governs: "Whether the status bar shows in Outlook for Windows and Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting, mailbox policy parameter or Cloud Policy setting for the status bar or its zoom control at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:02:55"
changes:
  - date: "2026-12-16"
    note: "New briefing: Microsoft plans a status bar with folder counts, reminder count and zoom in Outlook for Windows and the web; no admin setting documented."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 34 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 39 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 36
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "56f8b7d62c65d422ead66a430f290de1"
---

## What's changing

Microsoft plans to add a status bar along the bottom of the Outlook window. The roadmap item says it will show the number of items and unread items in the current folder, show the user's reminder count, and let the user adjust the zoom level without leaving the inbox.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The item is titled for Outlook for Windows and web and lists the Desktop and Web platforms; it does not say whether the Windows part is classic Outlook, new Outlook or both. Microsoft has not stated whether the status bar appears for everyone on arrival or whether users can hide it.

The roadmap item is **In development**, with a General Availability target of **January CY2027**, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This is a change to the Outlook window that people will notice, and it matters to a tenant mainly through support and communication. Users who manage large folders get counts at a glance, and the zoom control gives people who struggle with small text a visible way to enlarge the view, which may reduce questions to the service desk about text size.

Microsoft has not stated what happens on arrival: whether the bar shows for all users automatically or must be turned on. No source says it changes which mail users can see or what Outlook does with messages. Microsoft Learn documents no admin setting for it at the time of writing (December 2026), so the work for an administrator is to tell users and prepare the service desk.

## Risk assessment

**Data exposure**
- No change described: the roadmap item shows counts for the folder the user already has open and the user's own reminders, not new mailboxes or content.

**Security & identity**
- No change described: the roadmap item says nothing about sign-in, permissions or delegation.

**Autonomy & actions**
- No change described: the status bar displays counts and offers a zoom control; the roadmap describes no action on messages.

**Change & support**
- A new bar at the bottom of the window, and a zoom control that a user can change by accident, may bring "my Outlook text got bigger" tickets. Microsoft Learn documents no admin setting to hide the bar or fix the zoom level at the time of writing (December 2026); see the controls table.
- Service desk scripts and screenshots of the Outlook window may need updating once the bar appears.

## Cost and licensing

No licence specific to this feature is published. It is part of Outlook, so it takes Outlook's own licensing. The page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app, "either the classic or new version", with a Microsoft 365 organisational email address, "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that the Business Basic plan provides access through the web and mobile versions of Outlook.

That page publishes no meter or separate charge for this feature. The indirect cost is a line in user communications and a service desk note.

## Scope

- **Clients:** the roadmap item names Outlook for Windows and Outlook on the web and lists the Desktop and Web platforms. It does not say whether classic Outlook for Windows, new Outlook for Windows or both get the bar, and does not mention Outlook for Mac or mobile.
- **Users:** people using those clients. The licensing page says users with a Microsoft 365 Frontline licence are required to use the web and mobile versions of Outlook, so for them this would arrive through Outlook on the web.
- **Roles:** Microsoft Learn documents no admin setting for the feature.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Rollout:** General Availability, targeted for January CY2027.

## Governance guidance

### Before rollout
- Add a line to the next Outlook change communication describing the status bar, its folder and reminder counts and its zoom control.
- Watch Message center for a post on roadmap item 583068 that gives the rollout window, says which Outlook for Windows client is included and says whether users can hide the bar.

### At rollout
- Check the status bar on a pilot user's Outlook on the web and Outlook for Windows, and note whether it appears without any setting and how the zoom level is kept.
- Update service desk articles on text size and folder counts with what the pilot shows.

### After rollout
- Review service desk tickets about zoom and text size in the first weeks and point users to the status bar control where it answers them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the status bar shows in Outlook for Windows and Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting, mailbox policy parameter or Cloud Policy setting for the status bar or its zoom control at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for the status bar at the time of writing (December 2026). The *Policy Management in new Outlook for Windows* page says most features are managed with Exchange PowerShell cmdlets and Cloud Policy, and that most mailbox policies apply to both Outlook on the web and new Outlook for Windows, but it lists no policy for a status bar or zoom level, and the Set-OwaMailboxPolicy reference documents no parameter for either at the time of writing. If Microsoft adds a control, expect it to be announced in Message center.

## Open questions

- Does the status bar appear for all users automatically, and can users or administrators hide it? Watch Message center for a post on roadmap item 583068.
- Does "Outlook for Windows" mean new Outlook, classic Outlook or both?
- Is the zoom level set in the status bar kept per device, per account or with the mailbox?
- Will Microsoft add a mailbox policy or Cloud Policy setting for the status bar or its zoom control?

<!-- rationale
risk: Low. The roadmap item describes a display of counts and a zoom control for the user's own view, not new access to mail, new sharing or any action taken on messages.
cost: Low. Microsoft publishes no separate licence or meter for this feature; it comes with the licence Outlook already needs, and the known cost is a line in user and service desk communications.
impact: Medium. The roadmap places the status bar at the bottom of the Outlook window for Windows and web users, so many people will see it, though it changes no workflow.
-->

<!-- verifier-findings (2027-01-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft Learn does not describe this status bar feature yet. | Found: December 4, 2026 Outlook now shows a status bar when classic Outlook styling is enabled. | Fix: Replace the paragraph's opening sentence with: 'Microsoft Learn's December 4, 2026 release notes for new Outlook for Windows say it now shows a status bar when classic Outlook styling is enabled. The supplied roadmap record still lists this Windows and web item as In development with a January CY2027 target; the release note does not establish that all of this item's planned counts and zoom capabilities have shipped.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-new. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: The status bar changes no workflow. | Found: Searched: Outlook status bar folder counts zoom mail access permissions sharing message actions workflow. Read roadmap, Policy Management and new Outlook release notes. They do not establish the absolute absence of workflow changes. | Fix: Remove 'though it changes no workflow' from the impact rationale.
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The medium impact rating agrees with the rationale that many Windows and web Outlook users will notice the change. | Found: impact: "medium"; rationale: "Windows and web users, so many people will see it". The scale defines medium as specific roles or one business unit, and high as most users or a change to default behaviour. | Fix: Set impact to 'high' and replace its rationale with: 'High. The roadmap targets Outlook for Windows and Outlook on the web, so the planned window change has a broad user audience; its arrival default is not stated.'
-->
