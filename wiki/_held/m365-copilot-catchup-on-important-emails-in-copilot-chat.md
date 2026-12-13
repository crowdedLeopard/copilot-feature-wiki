---
title: "Microsoft 365 Copilot Chat: catch up on important and actionable emails"
slug: "m365-copilot-catchup-on-important-emails-in-copilot-chat"
roadmapId: 494515
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat is planned to pick out important and actionable emails, such as mail from a user's manager or containing tasks, when asked. It reads the user's own mailbox; no feature-specific admin switch is documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says Copilot Chat is available to users with an eligible Microsoft 365 subscription, and full work data grounding needs the Microsoft Copilot licence. No licensing specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-chat","m365-copilot","outlook","exchange","licensing","unlicensed-users"]
sources:
  - title: "Microsoft 365 Roadmap item 494515"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=494515"
    kind: "roadmap"
  - title: "Privacy and protections"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (full work data grounding) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (full work data grounding) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-summarize-email-with-copilot-chat-in-outlook","m365-copilot-access-copilot-chat-in-your-m365-apps","app-management","licensing","enterprise-data-protection"]
controls:
  - governs: "Separate on/off switch for inbox catch-up in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no feature-specific setting at the time of writing (December 2026); the Copilot app controls below govern Copilot Chat as a whole."
  - governs: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admin. Blocks Copilot Chat for every user, including users with a Microsoft 365 Copilot licence."
  - governs: "Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admin. Microsoft suggests this setting with a licensed-only group to keep the Copilot app from unlicensed users. Admin deployments are still honoured."
  - governs: "Which users hold a Microsoft Copilot licence (full work data grounding)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Microsoft Copilot licence assignment determines entitlement to full work data grounding; availability of this specific catch-up feature by licence is not yet published."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-01-15T00:15:15"
changes:
  - date: "2026-12-01"
    note: "New briefing: inbox catch-up in Copilot Chat, with the Copilot app and licence controls that govern it today."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected after the independent check: sensitivity-label DLP coverage of emails now stated from Purview, Integrated Apps availability advice and licence-control note narrowed, impact rationale aligned with the unstated default."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 63
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "187c8a556b5f35e98be005ae45e09abc"
---

## What's changing

Microsoft plans for Copilot Chat to highlight important and actionable emails when a user asks, for example, "What's hot in my inbox?" or "What were the important emails from last week?". The roadmap item names messages from the user's manager, leadership and top collaborators, and emails containing tasks, as the kind of mail it picks out.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated how the feature decides which emails are important, or whether it is on for users when it arrives. Learn's 2025 release notes (June 24, 2025) list a related capability for Windows, "Catch up on Task related emails through Microsoft 365 Copilot Chat", which lets users prioritise emails that need attention or contain action items; Learn does not link that entry to this roadmap item.

The roadmap item is **In development**, with a target of **March CY2026** for General Availability on Desktop in the Worldwide (Standard Multi-Tenant) cloud. That target date has passed while the status still reads In development, so treat the timing as open.

## Why it matters

This is a reading feature over mail the user can already see, so the exposure is small. Its value, and its support load, depend on which Copilot Chat a user has. Microsoft's privacy page says Copilot Chat is grounded in web data only, except in select cases, one of which is Copilot Chat in Outlook, where it can reach the user's emails, calendar, meetings, chats and limited files to "prioritize and triage their emails". Full work data through Work IQ and semantic indexing is available only to users with the Microsoft Copilot licence. Expect users without that licence to get different answers to the same inbox prompt depending on where they ask it, and plan help-desk guidance for that.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes for users who do not ask about their inbox. Inbox summaries can lead people to skip mail the feature does not rank as important, so adoption teams should present it as a triage aid.

## Risk assessment

**Data exposure**
- The feature works over the user's own mailbox. Microsoft's privacy page says user data used by Copilot Chat in Outlook is accessed through lexical indexing, and that the security, privacy and compliance commitments for Microsoft Copilot extend to Copilot Chat. No new data source is described for this feature.
- Microsoft's Manage Copilot Chat page points to Microsoft Purview data loss prevention (DLP) to stop items with specific sensitivity labels being used in response summarisation in Microsoft Copilot and Copilot Chat. The linked [Purview documentation](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#coverage-of-email-and-file-content) says sensitivity-label DLP applies to Microsoft 365 Copilot and Copilot Chat and covers emails sent on or after January 1, 2025; calendar invites are not supported.

**Security & identity**
- No change described. Copilot Chat users sign in with a Microsoft Entra ID work or school account for enterprise data protection.

**Autonomy & actions**
- The roadmap describes answers to prompts, not actions on mail. Nothing in the record says the feature moves, deletes or replies to messages.

**Change & support**
- How "important" is decided (manager, leadership, top collaborators) is not documented, so users may ask why an email was or was not listed. Microsoft Learn documents no setting to tune or turn off this ranking at the time of writing (December 2026).
- Prompts and responses are logged and stored in Exchange for auditing and eDiscovery, so inbox catch-up conversations become discoverable content like other Copilot Chat prompts.

## Cost and licensing

- **Licence.** Microsoft's [requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that Microsoft Copilot needs a Microsoft Copilot licence and a qualifying prerequisite licence. The [privacy page](https://learn.microsoft.com/copilot/plan/privacy-and-protections) says full work data through Work IQ and semantic indexing is available only to users with the Microsoft Copilot licence.
- **Mailbox.** The requirements page says an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data.
- **Meter.** Microsoft publishes no meter or separate charge for this feature at the time of writing.
- **Indirect costs.** Admin time to decide who keeps access to the Copilot app, and adoption material that explains the different results for licensed and unlicensed users.
- **Not yet published.** Whether users without a Microsoft Copilot licence get this feature in Copilot Chat outside Outlook.

## Scope

- **Users:** Copilot Chat users with an Exchange Online mailbox. Whether the feature reaches users without a Microsoft Copilot licence, and on which Copilot Chat surfaces, is not yet published.
- **Platforms:** Desktop, as the roadmap record lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability, target March CY2026, status In development.
- **Roles:** the Integrated Apps controls that manage the Copilot app are documented as available only to Global Admins.
- **Out of scope:** Microsoft's requirements page says Microsoft Copilot isn't available in group mailboxes.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence (Users > Active users > user > Licenses and Apps), since full work data grounding depends on it.
- Review Copilot app self-install availability and existing admin deployments in Integrated Apps. Availability controls self-install access; it does not override admin deployments.
- Prepare a short user note explaining that the important-email list is a triage aid and does not replace reading the inbox.

### At rollout
- Test the roadmap's example prompts with one licensed and one unlicensed pilot user, in the Copilot app and in Outlook, and record which surfaces return inbox results.
- Brief the help desk on the documented difference between Copilot Chat in Outlook and Copilot Chat elsewhere for unlicensed users.

### After rollout
- Watch the Microsoft 365 Copilot release notes for the entry that ships this roadmap item and any admin setting it adds.
- Collect user questions about emails that were missed or wrongly flagged, and feed them into adoption guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate on/off switch for inbox catch-up in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no feature-specific setting at the time of writing (December 2026); the Copilot app controls below govern Copilot Chat as a whole.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admin. Blocks Copilot Chat for every user, including users with a Microsoft 365 Copilot licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Global Admin. Microsoft suggests this setting with a licensed-only group to keep the Copilot app from unlicensed users. Admin deployments are still honoured.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence (full work data grounding)</strong><br><small>User</small><br><small class="controls__note">Microsoft Copilot licence assignment determines entitlement to full work data grounding; availability of this specific catch-up feature by licence is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns this feature on or off separately from Copilot Chat at the time of writing (December 2026). The controls available today govern Copilot Chat as a whole:

- Blocking the Copilot app in Integrated Apps blocks it tenant-wide across the Microsoft Copilot app, Outlook and the web, including for users assigned a Microsoft 365 Copilot licence. On the Integrated Apps page, the Copilot app settings apply to both the Microsoft Copilot and Copilot Chat apps.
- The Integrated Apps controls are documented as available only to Global Admins.
- Microsoft Graph's Package Management API includes a `block` operation for Copilot packages (beta, requiring a Microsoft Agent 365 licence); its reference does not say whether the Copilot app itself is managed as a package, so it is not listed as the automation for the Copilot app rows.
- Microsoft Copilot licence assignment determines entitlement to full work data grounding; availability of this specific catch-up feature by licence is not yet published.

## Open questions

- Will users without a Microsoft Copilot licence get inbox catch-up in Copilot Chat outside Outlook, or only in Copilot Chat in Outlook? Watch the Copilot Chat privacy page.
- Is the feature on by default when it ships, and will Microsoft add an admin setting for it? Watch Message center and the Microsoft 365 Copilot release notes.
- How does Copilot Chat decide that an email is from leadership or a top collaborator, and which directory data does it use?
- Is this roadmap item the same capability as "Catch up on Task related emails" in the June 24, 2025 release notes, or an extension of it?
- The March CY2026 target has passed with the item still In development; what is the new date? Watch the roadmap item.

<!-- rationale
risk: Low. The feature answers a user's own prompt about their own mailbox, and Microsoft documents mailbox access by Copilot Chat in Outlook and by licensed Microsoft Copilot as existing behaviour.
cost: Low. Copilot Chat is available with an eligible Microsoft 365 subscription; no feature-specific licence or meter is published, so the known cost is admin time and user communication.
impact: Medium. The roadmap describes a desktop inbox catch-up capability invoked through prompts; no source says existing behaviour changes for users who do not ask about their inbox.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Licence / licensing: The requirements page says Microsoft Copilot needs both a Microsoft Copilot license and a qualifying prerequisite license. | Found: Users need a Microsoft Copilot license. You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: Replace the claim that Microsoft Copilot needs a qualifying prerequisite license with: "Microsoft Copilot requires a Microsoft Copilot license and can be purchased without a qualifying Microsoft 365 subscription; users need licenses for the Microsoft 365 apps and services where they plan to use it." Keep the requirements-page citation. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Governance guidance: At rollout / behaviour: The privacy page describes Copilot Chat as web-grounded except in selected cases, including broader user-data access in Outlook. | Found: Unlike Microsoft Copilot, Copilot Chat is not grounded in organizational content like files, emails, or chats as part of the chat experience—it is grounded in data from the web only. | Fix: After the Outlook-access explanation, add: "Microsoft's overview instead describes Copilot Chat (Basic) in Outlook as using content the user has open; the privacy page documents broader mailbox access." Cite https://learn.microsoft.com/copilot/plan/copilot-overview#copilot-features-in-microsoft-365-apps alongside the privacy page. | Source: https://learn.microsoft.com/copilot/plan/privacy-and-protections
- [supported, minor] front matter: licensing.model, licensing.notes; Cost and licensing; rationale: cost / licensing: Copilot Chat is included with eligible Microsoft 365 licenses. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Retain licensing.model as included. Replace the attribution to the requirements page for the eligible-subscription statement with an attribution and citation to https://learn.microsoft.com/copilot/plan/copilot-overview: "Microsoft's overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licenses." | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [contradicted, minor] Governance guidance: Before rollout, second bullet / consistency: The checklist asks the reader to review existing admin deployments, but the controls table has no deployment-assignment row. | Found: Checklist: "Review Copilot app self-install availability and existing admin deployments in Integrated Apps." Table: separate feature switch, app blocking, self-install availability and license assignment; no deployment-assignment row. | Fix: Replace the checklist sentence with: "Review Copilot app self-install availability in Integrated Apps." Retain the following sentence explaining that availability does not override admin deployments.
-->
