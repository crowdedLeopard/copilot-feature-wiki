---
title: "Word, Excel and PowerPoint for the web: Catch Up keeps comment activity for up to 28 days"
slug: "m365-app-catch-up-improvements-on-web"
roadmapId: 184359
topic: "modern-work"
products: ["Excel","PowerPoint","Word","Microsoft 365 app"]
summary: "Catch Up in Word, Excel and PowerPoint for the web now keeps comment activity aimed at a user for up to 28 days, marks new items with a blue dot and lets users dismiss items. Launched; no admin control is documented."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "January CY2024"
previewDate: "November CY2023"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Catch Up comes with Office for the web: the Office for the web service description lists Catchup as a Word for the web feature and points to the Microsoft 365 business and enterprise plan comparisons for the plans that enable Office for the web. No licence specific to Catch Up is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["word","excel","powerpoint","comments","microsoft-365-apps","office-for-the-web","gcc"]
sources:
  - title: "Microsoft 365 app: Catch Up Improvements on Web"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=184359"
    kind: "roadmap"
  - title: "Word for the web"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/word-online"
    kind: "learn"
  - title: "Office for the web service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/office-online-service-description"
    kind: "learn"
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
videos: []
related: ["m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","m365-copilot-catch-up-on-a-summary-of-document-comments-in-the-top-of-your-document","connected-experiences"]
controls:
  - governs: "Whether Catch Up is shown in Word, Excel and PowerPoint for the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin switch for Catch Up at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-24T23:15:57"
changes:
  - date: "2026-12-11"
    note: "New briefing: Catch Up in Word, Excel and PowerPoint for the web keeps comment activity for up to 28 days; no admin control is documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 34 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 34 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 34 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 34
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "c03b5dd684c58858bc135c10ee0d56d6"
---

## What's changing

Catch Up, the pane in Word, Excel and PowerPoint for the web that shows a user the latest comment activity directed at them and a summary of recent changes, now keeps that comment activity between sessions for up to 28 days. The roadmap item states that new items are marked with a blue dot and that users can dismiss items one at a time if they do not want to keep them.

Microsoft Learn describes Catch Up itself: the Word for the web service description says users "can use Catch up to view a summarized list of recent changes and comments made by others", and the Office for the web service description lists Catchup as available in Word for the web and not in the Word desktop app. Learn does not describe the 28-day persistence, the blue dot or dismissal, so what follows about those is the roadmap's description.

The roadmap item is **Launched**, release phase General Availability, on the web, for Worldwide (Standard Multi-Tenant) and GCC. Its preview date was November CY2023 and its target date January CY2024. Microsoft has not stated whether the improvements apply by default or need any action.

## Why it matters

For most tenants this is a change users see rather than one administrators manage. Comment activity directed at a person now stays in Catch Up between sessions for up to 28 days, so people who were away from a shared document can still find what was asked of them. Expect a few questions about the blue dot and about why older items are still listed, which the option to dismiss items individually answers.

The roadmap item describes changes to how long items stay in Catch Up and how they are marked, not to who can open a document or its comments. Microsoft has not stated whether the improvements reach users without any action, and Microsoft Learn documents no admin setting for Catch Up, so there is nothing to configure.

## Risk assessment

**Data exposure**
- Catch Up surfaces comment activity directed at the user and a summary of recent changes. With persistence of up to 28 days, a comment aimed at someone can stay listed in their Catch Up pane across sessions. Microsoft has not described how a deleted or resolved comment is reflected in Catch Up.

**Security & identity**
- No change described: the roadmap item adds persistence, a marker and dismissal, not new access.

**Autonomy & actions**
- No change: Catch Up lists activity and the user chooses what to open or dismiss.

**Change & support**
- Users may ask why items persist or what the blue dot means. Microsoft Learn documents no admin setting that turns Catch Up off at the time of writing (December 2026), so the answer is user guidance, not configuration.

## Cost and licensing

Catch Up is part of Office for the web. The Office for the web service description lists Catchup among the features available in Word for the web, and refers to the Microsoft 365 business and enterprise plan comparisons for the subscriptions that enable Office for the web. The same page says that editing a document in Office for the web needs a suite licence, such as Office 365 Enterprise E1.

A licence, price or meter specific to Catch Up is not yet published. The only cost the sources show is the time to brief help desk staff and users.

## Scope

- **Apps and platform:** Word, Excel and PowerPoint for the web, per the roadmap item. The Office for the web service description lists Catchup for Word for the web and not for the Word desktop app.
- **Users:** people who receive comment activity on documents they open in the web apps.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as listed on the roadmap item.
- **Status:** Launched, General Availability; preview date November CY2023, target date January CY2024.

## Governance guidance

### Before rollout
- Tell help desk staff that Catch Up in Word, Excel and PowerPoint for the web now keeps comment activity for up to 28 days, marks new items with a blue dot and lets users dismiss items one at a time.

### At rollout
- Add a line to user guidance on comments in the web apps explaining that items persist in Catch Up and can be dismissed individually.

### After rollout
- Watch Message center and the Word for the web service description for an admin setting for Catch Up.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Catch Up is shown in Word, Excel and PowerPoint for the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin switch for Catch Up at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or API for Catch Up at the time of writing (December 2026). The "Connected experiences in Office" page, which lists the experiences that the privacy policy settings for connected experiences govern, does not name Catch Up; it lists @mention and co-authoring under other connected experiences. The *Allow the use of additional optional connected experiences in Office* policy is therefore not a documented way to turn Catch Up off.

## Open questions

- Is the 28-day persistence, the blue dot or individual dismissal on for every user automatically, or can a user or administrator turn any of them off? Watch the Word for the web service description.
- When a comment is deleted or resolved in the document, is it removed from Catch Up before the 28 days pass?
- Will Microsoft add a Cloud Policy setting or other admin control for Catch Up in the web apps? Watch Message center.

<!-- rationale
risk: Low. Catch Up shows each user comment activity directed at them and a summary of recent changes; this update changes how long those items stay in the pane and how they are marked, not who can see a document.
cost: Low. Catch Up is listed as a Word for the web feature in the Office for the web service description, and no separate licence or meter for it is published; the cost is the time to answer user questions.
impact: Medium. People who collaborate through comments in Word, Excel and PowerPoint for the web notice items staying in Catch Up between sessions, the blue dot and the option to dismiss items.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; Risk assessment: Data exposure; rationale: risk / behaviour: Catch Up is a pane in Word, Excel and PowerPoint for the web. | Found: Searched: 'Catch up Word web pane open activity'; '"Catch Up" "pane" "dismiss"'. Read the roadmap and cited Word and Office for the web service descriptions; none identifies Catch Up as a pane. | Fix: In What's changing replace 'Catch Up, the pane in Word, Excel and PowerPoint for the web' with 'Catch Up, the feature in Word, Excel and PowerPoint for the web'. In Data exposure replace 'their Catch Up pane' with 'Catch Up'. In the risk rationale replace 'the pane' with 'Catch Up'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Users choose which activity to open from Catch Up. | Found: Searched: 'Catch up Word web pane open activity'; '"Catch up" "Word for the web"'. Read the roadmap and both cited service descriptions; they describe viewing summaries and dismissing items, not opening activity from Catch Up. | Fix: Replace 'No change: Catch Up lists activity and the user chooses what to open or dismiss.' with 'Catch Up lists activity, and users can dismiss items individually.'
-->
