---
title: "Outlook for iOS and Android: Copilot Chat opens as an overlay that is aware of what is on screen"
slug: "outlook-chat-for-outlook-ios-and-android"
roadmapId: 500160
topic: "modern-work"
products: ["Outlook"]
summary: "Copilot Chat in Outlook for iOS and Android moves from a bottom tab to an overlay that can use the email, calendar item or contact on screen. Rolling out; tell mobile users and check who has the Copilot app."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot requirements page states that a Microsoft Copilot licence isn't required for Copilot Chat (not required for eligible users). The roadmap item says users with a Microsoft 365 Copilot licence also get responses that draw on Microsoft 365 Graph."
audiences: ["m365-admin","change-adoption","end-user","security"]
tags: ["outlook","copilot-chat","mobile","ios","android","app-management","auditing","m365-copilot","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 500160"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500160"
    kind: "roadmap"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Copilot interaction events overview"
    url: "https://learn.microsoft.com/office/office-365-management-api/copilot-schema"
    kind: "learn"
  - title: "Create auditLogQuery"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["outlook-copilot-chat-sheet-ux-update-for-mobile","outlook-summarize-email-with-copilot-chat-in-outlook","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","outlook-prepare-for-your-meeting-with-copilot-chat-in-outlook-mobile","outlook-copilot-chat-pop-out-for-outlook-for-mac-and-ipad"]
controls:
  - governs: "Whether the Copilot app, and so Copilot Chat in Outlook mobile, is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Blocks the Copilot app across the Microsoft Copilot app, Outlook and the web, including for Microsoft 365 Copilot licensed users."
  - governs: "Which users can install and use the Copilot app themselves in Outlook and the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Does not affect apps an admin has deployed. The CoPilot app settings apply to both Microsoft Copilot and Copilot Chat."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Filter on the CopilotInteraction operation; the request body sets operationFilters. Logged under Audit (Standard). Graph API listed for the global service only."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-09-22T23:00:43"
changes:
  - date: "2026-12-07"
    note: "New briefing on the context-aware Copilot Chat overlay in Outlook for iOS and Android phones, now rolling out."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 51
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "49c7c69884d6439ded4477e2616992f3"
---

## What's changing

Microsoft is changing how Copilot Chat opens in Outlook for iOS and Android on phones. Today users reach it from a tab at the bottom of the screen (or under Apps); the roadmap item describes a new overlay that lets users chat with Copilot while they carry on working in their email, calendar and contacts.

The roadmap item says the overlay will be context-aware: it understands what the user is viewing, so users can ask Copilot about the content on their screen. It also says that users with a Microsoft 365 Copilot licence get responses that draw on Microsoft 365 Graph. Microsoft Learn does not describe the overlay itself yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the overlay replaces the tab or sits beside it, or what happens on arrival.

The [Outlook mobile release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile) for December 04, 2026 (build 5.2647.0, iOS) list a feature update that matches this description: "Chat with Copilot in a floating window alongside your email". The release note does not cite this roadmap item, and no matching Android line appears in that build.

The roadmap item is **Rolling out**, in the General Availability release phase, with a target of **September CY2025**, on Android and iOS, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This is a change to an experience users already have, so the main effect is on support and expectations rather than on data boundaries. Copilot Chat in Outlook mobile is delivered by the Copilot app, an integrated app that Microsoft documents as providing Copilot Chat in Outlook on web, desktop and mobile, so whoever can use Copilot Chat in Outlook on a phone today is who will meet the overlay. Microsoft has not stated what happens on arrival or documented a separate switch for the overlay; plan on the basis that the Copilot app controls you already use decide who sees it.

The context-aware part is what to explain to users and data owners. Asking Copilot about "this email" or "this meeting" becomes the natural thing to do on a phone, and licensed users get answers that also draw on Microsoft 365 Graph. Microsoft's requirements page says Copilot can use content a user is permitted to access in archive, shared and delegate mailboxes, so the mailbox permissions you already grant decide what a delegate can bring into the chat.

## Risk assessment

**Data exposure**
- The overlay can use the email, calendar item or contact on screen (roadmap). Microsoft documents that Copilot can use content a user is permitted to access, including shared and delegate mailboxes, so existing mailbox delegations decide what a delegate can ask about.
- Licensed users get responses that draw on Microsoft 365 Graph (roadmap), so oversharing in SharePoint or OneDrive shows up in mobile answers as it does elsewhere.

**Security & identity**
- No new identity is described. Users still reach Copilot Chat in Outlook through the Copilot app, which the Integrated Apps controls in the Microsoft 365 admin center govern (controls table, rows 1 and 2).

**Autonomy & actions**
- No change described: the roadmap item covers chatting about on-screen content and does not add actions Copilot takes on its own.

**Change & support**
- The way into Copilot Chat on phones changes from a tab to an overlay; expect "where did Copilot go" and "why does Copilot know about this email" questions.
- The roadmap item describes the overlay for phone devices, so user guidance needs a phone-specific line.

## Cost and licensing

**Licence.** Microsoft's [Copilot requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) states that a Microsoft Copilot licence isn't required for Copilot Chat, and its summary table lists the licence as "Not required for eligible users". The same page states that an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data. The roadmap item says users with a Microsoft 365 Copilot licence also get responses grounded in Microsoft 365 Graph. Nothing specific to the overlay is published.

**Meter.** No meter or charge is published for this feature.

**Monitoring.** Copilot interactions are logged as part of Audit (Standard), and the [audit page](https://learn.microsoft.com/purview/audit-copilot) states that pay-as-you-go billing doesn't apply to Microsoft applications.

**Indirect costs.** Admin and adoption time to tell mobile users about the overlay, and helpdesk time while it rolls out.

## Scope

- **Users:** people who use Copilot Chat in Outlook on iOS and Android phones; Copilot Chat users need a Microsoft Entra ID work or school account. Microsoft 365 Graph grounding is for users with a Microsoft 365 Copilot licence (roadmap).
- **Platforms:** Android and iOS, as the roadmap item lists them; the roadmap description refers to phone devices.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Roles:** the Integrated Apps page states its controls are only available to Global Admins.
- **Rollout:** Rolling out, target September CY2025. The Outlook mobile release notes list a floating Copilot chat window for iOS in build 5.2647.0 (December 04, 2026).
- **Prerequisites:** a supported version of the Outlook app; an Exchange Online mailbox for mailbox-based answers.

## Governance guidance

### Before rollout
- Check the Copilot app's status and user availability under Settings > Integrated Apps in the Microsoft 365 admin center, so you know which users will see the overlay.
- Add a line to mobile and Copilot adoption material explaining that Copilot Chat in Outlook on phones opens over the mail, calendar or contact and can answer questions about what is on screen.

### At rollout
- Confirm on a test iPhone and Android phone, on the current Outlook build, how the overlay opens and whether the bottom tab remains.
- Brief the helpdesk on the overlay and on the user-level Settings > Privacy control in Outlook mobile that also disables Copilot features.

### After rollout
- Search the audit log in the Microsoft Purview portal for CopilotInteraction records to see Copilot use from Outlook.
- Watch the Outlook mobile release notes and Message center for the Android release of the floating window.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, and so Copilot Chat in Outlook mobile, is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins only. Blocks the Copilot app across the Microsoft Copilot app, Outlook and the web, including for Microsoft 365 Copilot licensed users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can install and use the Copilot app themselves in Outlook and the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Global Admins only. Does not affect apps an admin has deployed. The CoPilot app settings apply to both Microsoft Copilot and Copilot Chat.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Filter on the CopilotInteraction operation; the request body sets operationFilters. Logged under Audit (Standard). Graph API listed for the global service only.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the overlay itself at the time of writing (December 2026); the rows decide whether users get Copilot Chat in Outlook at all, and so whether they see it.

- **Roles.** The Integrated Apps page states that these controls are only available to Global Admins.
- **Which surfaces a block reaches.** The Integrated Apps page says a block applies in the Microsoft Copilot application and Outlook, and that Teams keeps its Teams admin center setting. [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat#block-users-from-using-copilot-chat) says the block covers the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, including for users assigned a Microsoft 365 Copilot licence. The two pages differ on Teams.
- **Availability versus deployment.** The availability setting decides who can install the app themselves; it does not affect apps an admin has deployed.
- **User setting.** The Outlook mobile release notes describe a user-level privacy control, "Connected experiences that analyze your content" under Settings > Privacy, that also disables Copilot features.
- **Audit API clouds.** The Graph audit log query reference lists the API for the global service and not for US Government L4 or L5 (DOD).

## Open questions

- Does the overlay replace the bottom Copilot tab on phones, or sit alongside it? Watch the Outlook mobile release notes.
- When does the floating window reach Outlook for Android, and in which build? Watch the Outlook mobile release notes and Message center.
- Does the overlay's use of on-screen content respect Purview data loss prevention rules for Copilot the same way the side pane does? Watch the Purview Copilot documentation.
- Will the CoPilot app in Integrated Apps become scriptable, for example through the Package Management API in Microsoft Graph? Watch the Package Management API reference.

<!-- rationale
risk: Low. Copilot Chat already runs in Outlook mobile under the Copilot app; the overlay changes how it opens and lets it use what the user is viewing, and the same Integrated Apps controls decide who gets it.
cost: Low. Microsoft's Copilot requirements page says a Microsoft Copilot licence isn't required for Copilot Chat; the cost is telling mobile users and the helpdesk about the new overlay.
impact: Medium. Everyone who uses Copilot Chat in Outlook on a phone meets a different way into it, and it can now draw on the message, event or contact they have open.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / consistency: Learn does not describe the overlay itself yet, although the next paragraph cites a matching Learn description. | Found: Microsoft Learn does not describe the overlay itself yet. / The Outlook mobile release notes ... list a feature update that matches this description: "Chat with Copilot in a floating window alongside your email". | Fix: Replace 'Microsoft Learn does not describe the overlay itself yet, so what follows about its behaviour is the roadmap's description' with 'The roadmap supplies the description of the overlay's context-aware behaviour; the iOS release notes describe a matching floating chat window.'
- [contradicted, blocker] Open questions: Purview data loss prevention / applicability: Whether Copilot DLP rules cover the overlay's on-screen content remains undocumented. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork ... Emails sent on or after January 1, 2025. ... Calendar invites aren't supported. | Fix: Replace this open question with 'Microsoft documents that sensitivity-label DLP rules apply to Copilot Chat and cover emails sent on or after January 1, 2025; calendar invites are not supported.' Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. Do not assert identical overlay and side-pane UI behavior. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and licensing.notes / licensing: The overlay is an included Copilot Chat experience rather than a separately licensed option. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Keep model included. Add 'Copilot Chat (Basic) is included with eligible Microsoft 365 licenses; no overlay-specific licensing is published' to the licensing notes and cite https://learn.microsoft.com/copilot/plan/copilot-overview. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [contradicted, minor] Why it matters; Governance guidance: Before rollout; rationale: impact / consistency: Every current mobile Copilot Chat user will meet the overlay, while its arrival behaviour is explicitly not stated. | Found: whoever can use Copilot Chat in Outlook on a phone today is who will meet the overlay / Microsoft has not stated what happens on arrival | Fix: Replace the audience guarantee with 'The Copilot app controls access to Copilot Chat in Outlook mobile; confirm the overlay's availability on test devices.' Remove 'and so whether they see it' in Governance controls, change 'so you know which users will see the overlay' to 'so you know who can access Copilot Chat', and change 'Everyone ... meets' in the impact rationale to 'Mobile Copilot Chat users are the audience for'.
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The guidance names the Outlook mobile privacy control, but that control has no row in the controls table. | Found: Brief the helpdesk ... on the user-level Settings > Privacy control ... / Controls table contains only Copilot app blocking, app availability and audit search. | Fix: Remove the privacy-control clause from the At rollout checklist bullet, leaving 'Brief the helpdesk on the overlay.' Keep the documented user-setting explanation in Governance controls; do not add a new row during correction.
-->
