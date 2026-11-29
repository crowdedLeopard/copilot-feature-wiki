---
title: "Microsoft Copilot: work content added from the Plus menu shows as a pill, not as prompt text"
slug: "m365-copilot-simplifying-content-in-the-input-box"
roadmapId: 552592
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans for content added with 'Add Work Content' to show only as a pill in the Copilot input box. The record says Launched but also that the item was pulled back for relaunch. Microsoft documents no admin setting; tell users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says Microsoft Copilot needs a Microsoft Copilot licence and a qualifying prerequisite licence, and Copilot Chat is available to users with an eligible Microsoft 365 subscription. Nothing specific to this input box change is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["copilot-chat","m365-copilot","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 552592"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552592"
    kind: "roadmap"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
videos: []
related: ["m365-copilot-unified-plus-menu","m365-copilot-copilot-chat-tools-control"]
controls:
  - governs: "Admin setting for how content added with 'Add Work Content' appears in the Copilot input box"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or API for the input box layout at the time of writing (November 2026); the change is presentational."
confidence: "low"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-10-09T22:04:35"
changes:
  - date: "2026-11-29"
    note: "New briefing: planned pill display for content added with Add Work Content, with the record's Launched status and its April 2026 withdrawal both reported."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 34
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "dcad4026b281fa4428d759994d67f965"
---

## What's changing

Microsoft plans to change how content added to a Copilot prompt is shown. According to the roadmap item, when a user inserts content with 'Add Work Content' under the Plus menu, the content will only appear as a pill (a small labelled chip) in the input box and will not be repeated as part of the user's prompt text. Microsoft says the aim is to simplify the input box and reserve it for writing the prompt.

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. Microsoft Learn does document the earlier step it builds on: the Microsoft 365 Copilot release notes for June 10, 2025 describe a 'Simplified Input box update' that put access to local files, cloud files and agents under the Plus Menu. Microsoft has also renamed the product: Microsoft 365 Copilot is now Microsoft Copilot, and Microsoft 365 Copilot Chat is now Microsoft Copilot Chat.

The record is contradictory on status. Its status is Launched, with release phase General Availability and a target of May CY2026, for Desktop and Web in the Worldwide (Standard Multi-Tenant) cloud. Its description, updated April 22, 2026, says Microsoft is moving the item back to In Development and will relaunch it after further updates. The record was last modified on 9 October 2026 and gives no relaunch date.

## Why it matters

This is a presentation change, not a change to what Copilot can reach: the roadmap describes where the reference to a file is displayed, not which files a user can add. Its practical effect is on users and on support. People who are used to seeing the file name written into their prompt will see a pill instead, and training material or screenshots that show file names inside prompt text will no longer match what users see.

Microsoft has not stated whether the change arrives for everyone when it relaunches or how it is rolled out, and the April 2026 withdrawal means the final design may differ from the description. No source says an administrator has to enable it, and Microsoft documents no setting that governs it, so plan a short communication rather than any configuration.

## Risk assessment

**Data exposure**
- No change described: the roadmap covers how added content is displayed in the input box, not which content a user can add or what Copilot reads.

**Security & identity**
- No change described: the roadmap names no new permission, sign-in or identity behaviour.

**Autonomy & actions**
- No change: the feature takes no action on its own; the user still chooses the content and sends the prompt.

**Change & support**
- Users who check their prompt text to confirm which file they referenced will now have to look at the pill instead; expect a few helpdesk questions when it relaunches.
- The item was withdrawn once in April 2026, so the behaviour users eventually see may differ from the roadmap text, and internal guides written now may need a second update.

## Cost and licensing

This change belongs to Microsoft Copilot and takes that product's licensing. The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says users need a Microsoft Copilot licence and a qualifying prerequisite licence for Microsoft Copilot, and that Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription.

Microsoft publishes no licence, meter or charge specific to this input box change at the time of writing (November 2026). The indirect cost is the time to update training material and brief the helpdesk.

## Scope

- **Product:** Microsoft Copilot (Microsoft 365), as the record names it. The record does not say whether the change also reaches users of Microsoft Copilot Chat without a Microsoft Copilot licence.
- **Who notices:** users who add content with 'Add Work Content' under the Plus menu.
- **Platforms:** Desktop and Web, as the record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Rollout:** target May CY2026, release phase General Availability, status Launched; the description says the item was moved back to In Development on April 22, 2026, pending relaunch.
- **Admin roles:** none needed; Microsoft documents no setting for this change.

## Governance guidance

### Before rollout
- Tell the adoption or training team that file references added through 'Add Work Content' are planned to appear as pills, not as prompt text.
- Mark any internal Copilot guides with screenshots of file names inside prompt text for review once the change relaunches.
- Watch the roadmap item and Message center for a relaunch date, since the April 2026 update withdrew the first launch.

### At rollout
- Confirm in a test account on Desktop and Web what the input box shows after adding content with 'Add Work Content'.
- Brief the helpdesk that the pill is the reference to the added content and that the content is no longer echoed in the prompt.

### After rollout
- Update training screenshots and prompt-writing guidance to match the relaunched design.
- Log user questions about missing file names in prompts and pass recurring confusion to the adoption team.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting for how content added with 'Add Work Content' appears in the Copilot input box</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or API for the input box layout at the time of writing (November 2026); the change is presentational.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no admin setting for how added content is shown in the Copilot input box at the time of writing (November 2026). The Copilot settings page in the Microsoft 365 admin center lists settings for user access, data access, Copilot actions and the Copilot app experience, and none of them covers the input box layout.

## Open questions

- When will Microsoft relaunch the item, and will the relaunched behaviour match the original description? Watch the roadmap item and Message center.
- Does the change reach users of Microsoft Copilot Chat without a Microsoft Copilot licence, or only licensed Microsoft Copilot users?
- Does the change arrive for all users at once, or through a staged or targeted release?
- Does the pill apply only to content added through 'Add Work Content', or also to files referenced in other ways, such as typing a reference in the prompt?

<!-- rationale
risk: Low. The roadmap describes a change to how referenced content is displayed in the input box, and Microsoft documents no new data access or admin setting for it.
cost: Low. The only cost the sources show is the time to update training material and brief the helpdesk; Microsoft publishes no licence or meter specific to this change.
impact: Medium. Copilot users who add files through 'Add Work Content' will see the reference as a pill rather than as text in their prompt; administrators see nothing new.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: This is not a change to what Copilot can reach. | Found: Searched: 'Copilot Add Work Content prompt file name text user selects content sends prompt'; 'Copilot input box pill'. Read record, requirements and release-note passages; the record describes presentation but does not affirm unchanged data access. | Fix: Replace 'This is a presentation change, not a change to what Copilot can reach' with 'The roadmap describes a presentation change and does not describe a change to what Copilot can reach'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own. | Found: Searched: 'Copilot Add Work Content prompt file name text user selects content sends prompt'; 'Copilot input box pill'. Read record and release notes. No passage states that this feature takes no action on its own; display-only description is not that assurance. | Fix: Replace 'No change: the feature takes no action on its own' with 'No autonomous action is described in the roadmap item'.
- [unsupported, major] Why it matters; Risk assessment: Change & support; Governance guidance / behaviour: Before this change, Add Work Content writes the file name into the user's prompt text. | Found: Searched: 'Copilot Add Work Content prompt file name text user selects content sends prompt'. Read record and 2025 input-box release-note entry. The record says content will not be repeated but does not specify that file names were written into prompt text. | Fix: Replace 'People who are used to seeing the file name written into their prompt will see a pill instead' with 'The roadmap plans to show added content as a pill rather than repeating it in the prompt'. In later advice, replace claims about existing file-name text with 'Check internal screenshots against the relaunched design'.
- [unsupported, blocker] Scope: Admin roles / role: No administrator role is needed for this change. | Found: Searched: 'Simplifying Content in the Input Box Copilot rollout default admin role'; 'Copilot Add Work Content pill input box default rollout licensing admin settings API'. Read requirements and admin settings. No feature-specific role requirement or statement that none is needed. | Fix: Replace '**Admin roles:** none needed; Microsoft documents no setting for this change' with '**Admin roles:** Not yet documented for this change; Microsoft documents no input-box layout setting at the time of writing (November 2026)'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The user sends the Copilot Chat prompt. | Found: Copilot Chat (work) | Go to the left side of Outlook web app, select Copilot from the apps list, type a prompt, and send. | Fix: Cite https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage?view=o365-worldwide for the background statement that users send Copilot Chat prompts, or remove '; the user still chooses the content and sends the prompt'. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage?view=o365-worldwide#interpret-the-microsoft-copilot-usage-report
-->
