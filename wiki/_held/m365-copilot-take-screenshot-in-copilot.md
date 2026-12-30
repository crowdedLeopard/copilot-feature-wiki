---
title: "Copilot Chat on Windows: built-in screenshot capture for prompts"
slug: "m365-copilot-take-screenshot-in-copilot"
roadmapId: 558105
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat on Windows gains a screenshot capture button that adds an image of part of the screen to a prompt. It is launched; no feature-specific admin switch is documented, so tell users what they may capture."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Copilot Chat, which Microsoft states is available to users with an eligible Microsoft 365 subscription and needs no Microsoft Copilot licence for eligible users. No price or meter specific to screenshot capture is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["copilot-chat","file-upload","app-management","dlp","privacy"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Copilot (Microsoft 365): Take Screenshot in Copilot"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558105"
    kind: "roadmap"
  - title: "Whether the Copilot app, which provides Copilot Chat, is blocked for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
videos: []
related: ["app-management","enterprise-data-protection","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Whether the Copilot app, which provides Copilot Chat, is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Removes Copilot Chat as a whole, not screenshot capture alone; applies to licensed users too."
  - governs: "Which users can self-install and use the Copilot app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Does not affect admin-deployed apps; limits Copilot Chat as a whole, not screenshot capture alone."
  - governs: "Switch for the screenshot capture button in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-12-04"
    note: "New briefing: launched screenshot capture in Copilot Chat on Windows, its licensing and the Copilot app controls that apply."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the Purview DLP statements: Microsoft states the check reads only text typed into the prompt and cannot scan files uploaded into prompts; removed the open question on this."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "4481e1f48c169db6b1c2c33d60c7eac0"
---

## What's changing

Copilot Chat on Windows now has a screenshot capture button. A user selects it, captures an area of the screen and includes the image in the prompt. Microsoft's release notes describe it as a built-in screenshot capture tool that lets users add images directly to their prompts, and say that previously users had to capture and upload screenshots manually outside Copilot.

The tool is there for users to choose: nothing is captured until a user selects the button and picks the area. Microsoft Learn describes the feature only in the release notes, so what follows about its behaviour rests on that entry and the roadmap description.

The roadmap item is **Launched** for general availability on desktop, with a target of March CY2026, in the Worldwide (Standard Multi-Tenant) cloud. The Microsoft 365 Copilot release notes list it as "Take Screenshot in Copilot [Windows]" under Microsoft 365 Copilot Chat, in the release covering updates between July 15, 2026, and July 29, 2026. The release notes say Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation. Microsoft has since renamed Microsoft 365 Copilot Chat to Microsoft Copilot Chat.

## Why it matters

The button removes the step of saving or pasting a screenshot, so expect more prompts that carry images of whatever is on screen: other applications, other people's messages, dashboards and documents. For work accounts these prompts stay within Copilot Chat, which Microsoft covers by its enterprise data protection commitment. The practical question for a service owner is what users may capture, not whether data leaves the tenant.

If nobody acts, the button is available to Copilot Chat users on Windows and each user decides when to use it. Microsoft documents no setting that removes the button on its own, so the levers are user guidance and the controls that apply to Copilot Chat as a whole.

## Risk assessment

**Data exposure**
- A screenshot can hold anything visible on screen, including content from other applications and other people's messages. Users can already attach images manually, so the exposure is not new, but the capture is now one click away.
- Purview DLP can stop Copilot responding to prompts that contain sensitive information types (in preview). Microsoft states that this DLP control checks only text typed into the prompt and cannot scan files uploaded directly into prompts; do not rely on it to inspect attached screenshots.

**Security & identity**
- No change: users signed in with a Microsoft Entra work or school account are covered by enterprise data protection in Copilot Chat. Users signed in with a personal Microsoft account are in a separate experience; Tenant Restrictions v2 governs whether personal accounts can sign in.

**Autonomy & actions**
- No change: the user starts every capture and chooses the area; the roadmap and release notes describe no automatic capture.

**Change & support**
- A new button in Copilot Chat on Windows. Expect questions about what is acceptable to capture, particularly from teams handling customer or HR data.

## Cost and licensing

- **Licence:** Microsoft lists the feature under Microsoft 365 Copilot Chat in its release notes. The Microsoft Copilot requirements page states that Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that a Microsoft Copilot licence is not required for eligible users. Microsoft's Windows client management page states that Microsoft Copilot Chat is available at no additional cost.
- **Meter:** Microsoft publishes no price or meter specific to screenshot capture at the time of writing (December 2026).
- **Indirect costs:** user communication about acceptable captures, and admin time if you decide to restrict Copilot Chat.

## Scope

- **Users:** Copilot Chat users on Windows, per the release notes entry tagged [Windows]; the roadmap lists the platform as Desktop.
- **Licences:** an eligible Microsoft 365 subscription for Copilot Chat.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability, rolled out gradually through the safe deployment model the release notes describe.
- **Roles:** blocking or limiting the Copilot app on the Integrated Apps page is documented as a Global Administrator task.

## Governance guidance

### Before rollout
- Decide whether your acceptable-use guidance for Copilot Chat needs a line on screenshots of customer, HR or other regulated data.
- Check which users can install and use the Copilot app on the Integrated Apps page, since that is the documented lever over Copilot Chat in the Microsoft Copilot app, Outlook and the web.

### At rollout
- Tell Copilot Chat users on Windows that the capture button exists and what they should not capture.
- Ask the service desk to expect questions about the new button and where captured images go.

### After rollout
- Watch user feedback and service desk tickets for screenshots of data that should not have gone into prompts, and adjust guidance.
- Check the Microsoft 365 Copilot release notes and Message center for an admin setting specific to screenshot capture.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, which provides Copilot Chat, is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. Removes Copilot Chat as a whole, not screenshot capture alone; applies to licensed users too.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app</strong><br><small>User</small><br><small class="controls__note">Global Administrator. Does not affect admin-deployed apps; limits Copilot Chat as a whole, not screenshot capture alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for the screenshot capture button in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no admin setting for the screenshot button itself at the time of writing (December 2026); the controls available act on Copilot Chat as a whole.

- The Integrated Apps controls require a Global Administrator. Microsoft states that blocking the Copilot app there blocks it tenant-wide across the Microsoft Copilot app, Outlook and the web, including for users assigned a Microsoft 365 Copilot licence, and that the Copilot app settings apply to both Microsoft Copilot and Copilot Chat.
- The **Screen and camera sharing** setting under Copilot > Settings > Copilot actions is described as managing Vision in Microsoft Copilot; Microsoft does not say it governs screenshot capture.
- Purview DLP for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location can block prompts that contain sensitive information types (preview). Microsoft states that this DLP control checks only text typed into the prompt and cannot scan files uploaded directly into prompts; do not rely on it to inspect attached screenshots.

## Open questions

- Which Windows client carries the button: the Microsoft Copilot app, Copilot Chat in other apps, or both? Watch the Microsoft 365 Copilot release notes.
- Will Microsoft add a setting to turn off screenshot capture separately from Copilot Chat? Watch Message center and the Copilot settings page in the Microsoft 365 admin center.
- Are captured images kept with the conversation history, and for how long? Watch the Copilot Chat privacy documentation.

<!-- rationale
risk: Low. Users could already attach screenshots by hand; the button makes it quicker, and the prompts stay inside Copilot Chat under enterprise data protection for work accounts.
cost: None. Microsoft lists the feature under Copilot Chat, which Microsoft states is available at no additional cost to users with an eligible Microsoft 365 subscription.
impact: Medium. Copilot Chat users on Windows see a new capture button; nothing changes for users who do not select it.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: first paragraph / behaviour: The practical question is what users may capture, not whether data leaves the tenant. | Found: Additional terms from uploaded files or content actively viewed in Edge may also be sent to the Bing search service to ground responses if Copilot Chat needs them to understand the user's prompt. | Fix: Replace 'The practical question for a service owner is what users may capture, not whether data leaves the tenant.' with 'Service owners should decide what users may capture.' Enterprise data protection does not justify dismissing all outbound-data questions: Microsoft distinguishes protected prompts from generated search queries sent to Bing. | Source: https://learn.microsoft.com/copilot/plan/privacy-and-protections
-->
