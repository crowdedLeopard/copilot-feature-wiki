---
title: "Outlook on the web: highlight part of an email draft and ask Copilot to rewrite it"
slug: "outlook-co-authoring-highlight-and-rewrite"
roadmapId: 564605
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web users can select part of an email draft and ask Copilot to change its length, tone or structure. Launched; Microsoft documents no switch specific to it, so tell users and check Copilot audit coverage."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview lists 'Outlook: Draft emails, summarize threads, and use the coaching tips' among in-app features of Microsoft 365 Copilot (Basic), and Premium includes everything in Basic. Nothing licence-specific to this item is published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["outlook","m365-copilot","auditing","connected-experiences"]
sources:
  - title: "Microsoft 365 Roadmap 564605"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564605"
    kind: "roadmap"
  - title: "What is Microsoft Copilot?"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook compose included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-draft-edit-and-format-emails-conversationally-with-copilot-in-outlook-552595","outlook-copilot-provides-coaching-feedback-in-chat-as-you-draft-edit-and-format-emails","outlook-draft-edit-and-format-emails-conversationally-with-copilot-in-outlook","enterprise-data-protection"]
controls:
  - governs: "Whether users can use Copilot highlight-and-rewrite in Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "No switch specific to this capability is documented at the time of writing (December 2026)."
  - governs: "Audit search for Copilot interactions, Outlook compose included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Records Copilot interactions; the AppHost value OutlookOnCanvas covers Copilot inline in Outlook compose. Monitoring only, not a switch."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-11T22:10:10"
changes:
  - date: "2026-12-08"
    note: "New briefing: launched highlight-and-rewrite for Outlook on the web, with licensing context, the missing web switch and Copilot audit coverage."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 37
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "373d4606211884a9a860583417908a52"
---

## What's changing

Copilot in Outlook on the web lets a user select a section of an email draft and ask Copilot to change it. The roadmap item describes this as collaborating with Copilot on the draft: the user highlights text and asks for changes such as a different length, tone or structure.

Microsoft Learn does not describe this item yet, so what follows about its behaviour is the roadmap's description. Similar capabilities appear in Microsoft's Copilot release notes: the October 2024 notes list **Rewrite selected text in emails using Copilot** for new Outlook, with Web among the platforms, and the September 2025 notes list **Highlight and rewrite email drafts with Copilot** for classic Outlook for Windows. The roadmap item does not say how this "co-authoring" version differs from the earlier rewrite option.

The roadmap item is **Launched**, in **General Availability**, for **Web**, in the Worldwide (Standard Multi-Tenant) cloud, with a target of July CY2026.

## Why it matters

This is a change to how people edit their own email, not a new data path that administrators configure. It acts only when a user selects text and asks Copilot, so if nobody acts, users who have Copilot in Outlook on the web can start using it whenever they choose. Expect questions from users about the new option in the compose window and about whether rewritten text should be checked before sending.

For compliance teams the useful fact is that Copilot help inside Outlook compose is recorded in the Microsoft Purview audit log, so existing Copilot audit searches should already capture this activity. Microsoft Learn documents no admin setting to turn this one capability off on the web at the time of writing (December 2026).

## Risk assessment

**Data exposure**
- Copilot works on the draft text the user selects. Microsoft states that prompts, responses and data accessed through Microsoft Graph are not used to train foundation models. Microsoft has not described what other content, if any, the rewrite draws on.

**Security & identity**
- No change described: the roadmap gives no new identity, permission or sharing behaviour.

**Autonomy & actions**
- The roadmap describes Copilot changing the selected section when the user asks. Whether the user approves each rewrite before it replaces their text is not described; check this in a pilot.

**Change & support**
- A new rewrite option appears for users. The connected-experiences privacy control that removes Copilot from Outlook is documented for Windows, Mac, iOS and Android devices, not for the web, so it is not a way to withhold this capability in Outlook on the web.
- Copilot interactions in Outlook compose are logged in Purview Audit (AppHost **OutlookOnCanvas**: "Copilot inline in Outlook compose"), which supports investigations into what users asked Copilot to write.

## Cost and licensing

**Licence.** The Microsoft Copilot overview lists "Outlook: Draft emails, summarize threads, and use the coaching tips to improve clarity, sentiment and tone" among in-app features of **Microsoft 365 Copilot (Basic)**, which it describes as users without the Copilot add-on licence who have access to Copilot capabilities inside apps. **Microsoft 365 Copilot (Premium)** includes everything in Basic. Microsoft has not published licensing specific to highlight-and-rewrite on the web.

**Meter.** No meter is documented for this item.

**Audit.** Microsoft states Copilot interactions are logged automatically as part of Audit (Standard).

**Indirect costs.** User communication and helpdesk time.

## Scope

- **Users:** people using Outlook on the web who have Copilot in Outlook (see Cost and licensing).
- **Platform:** Web, as the roadmap record lists it.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability; status Launched.
- **Admin roles:** Copilot settings in the Microsoft 365 admin center are managed with an admin role such as **AI Administrator**; no setting there is specific to this capability.
- **Prerequisites:** not stated beyond Copilot access in Outlook.

## Governance guidance

### Before rollout
- Confirm which users have Copilot in Outlook on the web, using the Microsoft 365 Copilot (Basic) and Premium descriptions in the Copilot overview.
- Brief users that selected text in a draft can be rewritten by Copilot and that rewritten text should be read before sending.

### At rollout
- Run a test rewrite in Outlook on the web and search Purview Audit for the CopilotInteraction operation to see which AppHost value it records.
- Note for the helpdesk that the connected-experiences policy does not withhold Copilot in Outlook on the web.

### After rollout
- Review CopilotInteraction audit records for Outlook as part of existing Copilot monitoring.
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting or a change in licensing for this capability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Copilot highlight-and-rewrite in Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">No switch specific to this capability is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook compose included</strong><br><small>Tenant</small><br><small class="controls__note">Records Copilot interactions; the AppHost value OutlookOnCanvas covers Copilot inline in Outlook compose. Monitoring only, not a switch.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or per-user switch for Copilot rewriting in Outlook on the web at the time of writing (December 2026). The Microsoft 365 admin center's Copilot settings page lists user access, data access, Copilot actions and other settings, none for Outlook drafting. The connected-experiences privacy control that removes Copilot from Outlook applies, in Microsoft's words, to the most current apps on Windows, Mac, iOS or Android devices, so it does not reach Outlook on the web. Audit needs auditing to be enabled for the organisation; Microsoft states no extra configuration is needed for Copilot once it is.

## Open questions

- How does this co-authoring highlight-and-rewrite differ from the rewrite-selected-text option Microsoft's release notes listed for new Outlook in October 2024? Watch the Microsoft 365 Copilot release notes.
- Is highlight-and-rewrite on the web available to Microsoft 365 Copilot (Basic) users, or only with the Premium add-on? Watch the Copilot overview page.
- Does the rewrite use any content beyond the selected text, such as the rest of the thread or other mailbox content?
- Which AppHost value does a web highlight-and-rewrite record in the audit log: Outlook or OutlookOnCanvas?
- Will Microsoft add an admin setting to turn this capability off in Outlook on the web? Watch Message center.

<!-- rationale
risk: Low. Copilot works on text the user selects in their own draft at the user's request, and Copilot interactions in Outlook compose are recorded in the Purview audit log.
cost: Low. Microsoft's Copilot overview lists Outlook email drafting among in-app features of Microsoft 365 Copilot (Basic); no separate licence or meter is published for this item, so the known cost is user communication.
impact: Medium. People who write email in Outlook on the web and have Copilot in Outlook gain a new rewrite option in the compose window; admins see no new setting.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Change & support; Governance guidance: At rollout; Governance controls / applicability: Connected-experiences policy does not reach Outlook on the web and cannot withhold this capability there. | Found: Searched: '"Outlook on the web" "connected experiences" Copilot policy'. Read microsoft-365-copilot-privacy, office-web-privacy-controls and blueprint-copilot-reqconfig. None expressly establishes this Outlook web exclusion; the last discusses Cloud Policy for web experiences. | Fix: Replace the categorical web-exclusion statements in Risk assessment and Governance controls with: 'Microsoft's Copilot privacy page describes this control for current Outlook apps on Windows, Mac, iOS and Android; it does not state its effect on Outlook on the web.' Cite https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy. Remove the At rollout bullet telling the helpdesk that connected-experiences policy does not withhold Copilot in Outlook on the web.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits this optional rewrite capability. | Found: action: "prepare"; defaultState: "user-opt-in"; "It acts only when a user selects text and asks Copilot". The standard assigns review to optional new capabilities where no source says existing behaviour changes. | Fix: Change action from prepare to review: this is an optional new capability, and no supplied notice or verified source says it replaces existing behaviour or sets an administrator deadline.
-->
