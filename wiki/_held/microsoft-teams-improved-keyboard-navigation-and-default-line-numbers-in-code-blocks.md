---
title: "Microsoft Teams: keyboard navigation and line numbers by default in code blocks"
slug: "microsoft-teams-improved-keyboard-navigation-and-default-line-numbers-in-code-blocks"
roadmapId: 554933
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams code blocks on desktop and Mac gain improved keyboard controls, line numbers by default and quicker language selection. A user-facing change with no documented admin setting; tell people who share code in Teams."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Microsoft Teams, which the Teams service description says can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No licence or price specific to this change is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","user-experience","macos"]
sources:
  - title: "Microsoft 365 Roadmap 554933"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554933"
    kind: "roadmap"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether code blocks show line numbers and the new keyboard controls"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the messaging policy settings nor the Set-CsTeamsMessagingPolicy reference lists a code block option at the time of writing (November 2026)."
confidence: "low"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-11-30"
    note: "New briefing: code block keyboard navigation and default line numbers in Teams desktop and Mac, rolling out with a May CY2026 target."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 33 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 33
  confirmed: 31
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "9b99f58d1f52ba1671e9f5246915d9db"
---

## What's changing

Microsoft is changing code blocks in Microsoft Teams so that they are easier to move around with the keyboard and show line numbers by default. The roadmap item says users will be able to set the code language quickly and reference specific lines, which is meant to make it easier to discuss code in a conversation.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say which keys are added, whether line numbers can be hidden, or what happens to code blocks that were sent before the change.

The roadmap item is **Rolling out**, with a target of May CY2026, in the General Availability and Targeted Release phases. It lists the Desktop and Mac platforms and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This changes something users already have rather than adding a new capability, so plan the communication now. Microsoft has not stated what happens on arrival or whether any admin action is needed, and Microsoft Learn documents no setting that governs it at the time of writing (November 2026).

The practical effect lands on people who paste scripts, logs and configuration into Teams. Line numbers make it easier to say "look at line 12", and the keyboard changes matter most to people who navigate without a mouse. Helpdesk staff may get questions about where the line numbers came from and whether copying a block now includes them; the roadmap does not say.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers how code blocks are displayed and navigated, not who can see them or where they are stored.

**Security & identity**
- No change described: nothing in the roadmap item touches sign-in, permissions or external sharing.

**Autonomy & actions**
- No change: the feature takes no action on its own.

**Change & support**
- Line numbers appear by default, according to the roadmap item, so users who copy code from Teams into scripts should check whether the numbers are copied too; Microsoft has not said.
- Keyboard behaviour inside code blocks changes, which may surprise people who rely on keyboard shortcuts or assistive technology until they learn the new controls.

## Cost and licensing

Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, according to the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description), which lists Chat as available in every plan column it shows. The roadmap item places this change inside Teams, and no licence, add-on or price specific to it is published at the time of writing (November 2026).

No meter is documented for this feature. The indirect cost is a short communication to the people who share code in Teams.

## Scope

- **Users:** anyone who reads or writes code blocks in Teams; the roadmap item does not limit it by role or licence.
- **Platforms:** Desktop and Mac, as the roadmap item lists them. Web and mobile are not listed.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, as the roadmap item lists it.
- **Rollout:** Rolling out, General Availability and Targeted Release phases, target May CY2026.
- **Prerequisites:** none stated.

## Governance guidance

### Before rollout
- Tell developers, IT staff and others who share code in Teams that code blocks will show line numbers by default and gain new keyboard controls.
- Ask staff who rely on keyboard navigation or screen readers to try code blocks on a Targeted Release device and report problems.

### At rollout
- Check on a Teams desktop and a Mac client whether copying a code block includes the line numbers, and tell users the result.
- Update any internal guidance that explains how to share code in Teams.

### After rollout
- Watch helpdesk tickets for questions about code block line numbers or keyboard behaviour in Teams.
- Watch Message center for a post about this change in case Microsoft adds a setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether code blocks show line numbers and the new keyboard controls</strong><br><small>Tenant</small><br><small class="controls__note">Neither the messaging policy settings nor the Set-CsTeamsMessagingPolicy reference lists a code block option at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or policy setting for code block line numbers, language selection or keyboard navigation at the time of writing (November 2026). The Teams messaging policy settings and the Set-CsTeamsMessagingPolicy cmdlet reference list no code block option, so the row above records the gap rather than a control to set.

## Open questions

- Can users hide line numbers in a Teams code block, and does copying a block include them? Watch the Teams support articles and Message center.
- Will the improved code blocks reach Teams on the web and mobile, which the roadmap item does not list?
- Which keys do the new code block controls use, and are they documented for assistive technology users?
- Will Microsoft add a messaging policy setting for code blocks, or is the change client-only?

<!-- rationale
risk: Low. A change to how code blocks look and are navigated in Teams; the roadmap item describes no new data access, sharing or automated action.
cost: Low. Teams is licensed through qualifying Microsoft 365 offerings or a standalone SKU, and no separate licence or meter is published for this change; the only cost shown is the time to tell users.
impact: Medium. People who share or read code in Teams, such as developers and IT staff, notice the line numbers and new keyboard controls; most other users rarely use code blocks.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own. | Found: Searched: Teams code blocks automatically; Teams code blocks keyboard navigation hide copying rollout. Read the roadmap and messaging-policies-in-teams; cards-format excerpts concern Adaptive Cards. No passage establishes this categorical behaviour claim. | Fix: Replace 'No change: the feature takes no action on its own.' with 'No change described: the roadmap item describes no new automated action.'
- [contradicted, blocker] front matter: defaultState; Why it matters / default: The default state is unknown and Microsoft has not stated what happens on arrival. | Found: Navigate code blocks more easily with improved keyboard controls and default line numbers. | Fix: Set defaultState to 'on'. Replace 'Microsoft has not stated what happens on arrival or whether any admin action is needed' with 'The roadmap describes line numbers appearing by default; Microsoft has not documented a feature-specific admin action'.
-->
