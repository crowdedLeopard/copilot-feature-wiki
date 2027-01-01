---
title: "Microsoft Teams: autocorrect for commonly misspelled words in the compose box"
slug: "microsoft-teams-autocorrect-in-teams-compose"
roadmapId: 534487
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on desktop and Mac now corrects commonly misspelled words automatically as users type. Microsoft documents no admin setting for it, so the only work is telling users and the service desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of the Teams desktop and Mac clients. The Microsoft Teams service description says all supported subscription plans are eligible for the desktop clients; Microsoft publishes no separate licence for autocorrect."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","user-experience","messaging-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 534487"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=534487"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Release notes for Government Channel releases"
    url: "https://learn.microsoft.com/officeupdates/governmentchannel"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "docs"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "docs"
  - title: "Policy CSP - ADMX_Globalization"
    url: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-globalization"
    kind: "learn"
videos: []
related: ["microsoft-teams-expanded-markdown-support-in-microsoft-teams","microsoft-teams-slash-commands-for-apps"]
controls:
  - governs: "Whether autocorrect is available in Teams compose, for the tenant or by policy"
    scope: "tenant"
    ui: null
    api: null
    note: "The messaging policy settings and the Teams messaging cmdlets list no autocorrect or spelling option at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-20T23:15:06"
changes:
  - date: "2026-12-12"
    note: "First briefing: autocorrect in Teams compose, launched, with release-note dates by cloud and no documented admin setting."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected statements about how users turn autocorrect off and about admin controls to what Microsoft documents, revised the risk rationale, and added the Set-CsTeamsMessagingConfiguration reference."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "22e4536f58837660a9d139a4f507d12b"
---

## What's changing

Teams now corrects commonly misspelled words automatically while users type a message in the compose box. The roadmap item and the Teams admin release notes describe it in one sentence: users "will now have commonly misspelled words automatically corrected in compose". Neither mentions a step for administrators.

The Teams admin release notes give only that one-sentence description, so what follows about its behaviour is the roadmap's description. Microsoft has not said which words count as commonly misspelled, which languages are covered, or how a user undoes a correction.

The roadmap item is **Launched**, with a target of January CY2026, for General Availability and Targeted Release on the Desktop and Mac platforms. The Teams admin release notes list it in the January 28, 2026 entry. The Government Channel release notes list it for GCC High customers in the "Teams Admin and Teams App: February 11" entry and for DoD customers in the "February 25" entry. The roadmap record lists GCC among its clouds, but the Government Channel notes do not list the feature for GCC customers.

## Why it matters

This is a change to default behaviour that every desktop and Mac user meets the next time they type a message. If nobody acts, users get autocorrect, because Microsoft describes it as something users "will now have" and documents no admin setting to withhold it. The exposure is small: a word changed to one the user did not intend, sent before they notice.

The practical effect lands on the service desk. Expect questions from users who write product codes, names, abbreviations or text in a language other than their Teams language, and from users who want to know how to stop it. The Teams admin release notes do not document how users turn autocorrect off, so prepare the desk to say so rather than improvise.

## Risk assessment

**Data exposure**
- No change described: Microsoft's description covers only correcting misspelled words in compose and says nothing about new data access or where corrections are processed.

**Security & identity**
- No change described: Microsoft's description names no new sign-in, permission or app; the correction happens in the user's own compose box.

**Autonomy & actions**
- Autocorrect changes words without asking. A changed word in a message that records a decision, a figure or a name is sent as changed unless the user spots it; Microsoft has not documented a tenant-wide or policy-based Teams autocorrect switch at the time of writing (December 2026), so the mitigation is user awareness.

**Change & support**
- The [Teams admin release notes](https://learn.microsoft.com/officeupdates/teams-admin) do not document how users turn autocorrect off.
- Users who type in more than one language are the most likely to report unwanted corrections; Microsoft has not said which languages autocorrect covers.

## Cost and licensing

Autocorrect is part of the Teams desktop and Mac clients. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says all supported subscription plans are eligible for access to the Teams web client, desktop clients and mobile apps, and that Teams is available as part of qualifying Microsoft 365 offerings and as a standalone SKU. Microsoft publishes no separate licence, add-on or meter for autocorrect.

The indirect cost is a short user communication and service desk briefing.

## Scope

- **Users:** Teams users composing messages, on the platforms the roadmap record lists: Desktop and Mac. Web and mobile are not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them. The Government Channel release notes list GCC High (February 11 entry) and DoD (February 25 entry) only.
- **Release phase:** General Availability and Targeted Release.
- **Roles:** Microsoft documents no admin setting to configure.
- **Prerequisites:** a Teams client on a listed platform; Microsoft states no other prerequisite.

## Governance guidance

### Before rollout
- Test autocorrect on a Teams desktop and a Mac client in your tenant, typing words common in your organisation (product codes, names, non-English text), so you know what users will see.
- Write a short note for users explaining that Teams now corrects common misspellings as they type and that they should reread messages before sending.

### At rollout
- Brief the service desk that the change is by design and that Microsoft has not documented a tenant-wide or policy-based Teams autocorrect switch at the time of writing (December 2026).
- Send the user note through your usual Teams change channel, aimed first at teams that write in more than one language.

### After rollout
- Log user reports of unwanted corrections, grouped by language, and raise recurring ones with Microsoft support.
- Watch the Teams admin release notes and Message center for a supported user procedure or an admin setting for autocorrect, and update the service desk answer if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether autocorrect is available in Teams compose, for the tenant or by policy</strong><br><small>Tenant</small><br><small class="controls__note">The messaging policy settings and the Teams messaging cmdlets list no autocorrect or spelling option at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for autocorrect in Teams compose at the time of writing (December 2026). The messaging policy settings in the Teams admin center include **Text predictions**, which the messaging policies page describes as letting "a user get text predictions for chat messages"; that is a different feature, and Microsoft does not say it affects autocorrect. Neither Set-CsTeamsMessagingPolicy nor Set-CsTeamsMessagingConfiguration has a parameter for autocorrect or spelling.

## Open questions

- What is the supported user procedure for disabling this autocorrect rollout? Watch the Teams admin release notes and Message center.
- Will Microsoft add a messaging policy setting or a Teams PowerShell parameter for autocorrect?
- Which languages does autocorrect cover, and what happens to words typed in a language the user has not set in Teams?
- Does the Windows policy "Turn off autocorrect misspelled words" (ADMX_Globalization/TurnOffAutocorrectMisspelledWords) affect Teams compose? Microsoft documents it as a Windows option and does not mention Teams.
- Is autocorrect released to GCC tenants, given that the Government Channel release notes list only GCC High and DoD?

<!-- rationale
risk: Low. The change automatically corrects words in the user's own compose box; Microsoft's feature description states no new data access or sharing.
cost: Low. It comes with the Teams desktop and Mac clients and Microsoft publishes no separate licence or charge; the only cost is communication and service desk time.
impact: High. It changes default typing behaviour for every Teams user on desktop and Mac, who will notice words being changed as they type.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence; rationale: impact / behaviour: Every desktop and Mac user encounters or notices an autocorrection the next time they type a message. | Found: Searched: Teams autocorrect compose languages undo disable user spelling dictionary prerequisites. Read roadmap and both release notes: correction of commonly misspelled words is promised, not a visible correction for every user or every next message. | Fix: Replace the first sentence of Why it matters with 'This changes typing behaviour in Teams compose on desktop and Mac.' Replace the impact rationale with 'High. It changes default typing behaviour in Teams compose on desktop and Mac.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A changed word is sent as changed unless the user spots it. | Found: Searched: Teams autocorrect compose languages undo disable user spelling dictionary prerequisites. Read roadmap, both release notes and the multilingual spelling Support article; none describes persistence through sending or exhaustive conditions for reversal. | Fix: Replace 'A changed word in a message that records a decision, a figure or a name is sent as changed unless the user spots it' with 'An unintended correction could alter a message that records a decision, a figure or a name'.
-->
