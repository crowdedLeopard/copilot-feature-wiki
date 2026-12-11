---
title: "Classic Outlook for Windows: opt-in Copilot summary of search results in the Copilot side pane"
slug: "outlook-enhanced-search-experience-in-win32"
roadmapId: 510107
topic: "modern-work"
products: ["Outlook"]
summary: "Classic Outlook users can choose to see a Copilot summary of their search results in the Copilot side pane and ask follow-up questions. No switch for this alone is documented; the Copilot app controls in Integrated Apps decide who has Copilot Chat in Outlook."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for this feature. Microsoft's Copilot overview says Copilot Chat (Basic), included with eligible Microsoft 365 licences, is available through Copilot Chat in Outlook, but it does not list search-result summaries under any licence tier."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","copilot-chat","m365-copilot","app-management","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 510107"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=510107"
    kind: "roadmap"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/previous-year-release-notes"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Whether anyone in the organisation can use the Copilot app, which provides Copilot Chat in Outlook (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Audit search for Copilot interactions, the classic Outlook side pane included (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Audit search for Copilot interactions, the classic Outlook side pane included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-copilot-now-provides-concise-summaries-with-outlook-search-results","app-management","m365-copilot-access-copilot-chat-in-your-m365-apps","outlook-agents-for-m365-copilot-available-in-copilot-chat-in-classic-outlook-for-windows","auditing"]
controls:
  - governs: "Whether the search-results summary in classic Outlook is offered, as a setting of its own"
    scope: "tenant"
    ui: null
    api: null
    note: "No feature-specific setting is documented at the time of writing (December 2026)."
  - governs: "Whether anyone in the organisation can use the Copilot app, which provides Copilot Chat in Outlook"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Blocks the Copilot app tenant-wide across the Microsoft Copilot app, Outlook and the web, licensed users included. Not stated whether it removes the search summary."
  - governs: "Which users or groups can install and use the Copilot app in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Does not affect admin-deployed apps."
  - governs: "Audit search for Copilot interactions, the classic Outlook side pane included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Logged as part of Audit (Standard). OutlookSidepane denotes the classic Outlook Copilot pane."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-09T23:15:17"
changes:
  - date: "2026-12-11"
    note: "New briefing: opt-in Copilot summary of search results in classic Outlook, marked Launched with a December CY2025 target."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "526678606020c21979ef249b459872cd"
---

## What's changing

After a user runs a search in classic Outlook for Windows, they can choose to see an AI-generated summary of the search results in the Copilot side pane. The roadmap item states that users can then ask further questions in the chat, open the files and emails the summary cites, or go back to their mail.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap says users "opt into" the summary, so it appears only when a user asks for it. Microsoft has not said which content the summary draws on beyond the search results, or which Copilot licence tiers are offered it. The side pane itself is an existing experience: Microsoft's 2025 Copilot release notes describe a sidebar for Copilot Chat in classic Outlook for Windows.

The roadmap item is **Launched**, with a target of **December CY2025** for General Availability, in the Worldwide (Standard Multi-Tenant) cloud. The record lists the platform as Web, although its title and description are about classic Outlook (Win32). No Message center post has been supplied for this item.

## Why it matters

This puts a Copilot entry point on a screen most mail users rely on daily. Users who opt in will read an AI summary of their results before opening the messages themselves, and some will treat it as the answer. Expect help desk questions about incomplete summaries, and about why some colleagues are offered the summary and others are not, since Microsoft has not said which licence tiers get it.

If nobody acts, the roadmap describes the summary as available for each user to choose. Microsoft Learn documents no setting for this summary alone at the time of writing (December 2026). The documented lever is the Copilot app in Integrated Apps, which governs the Copilot app that provides Copilot Chat in Outlook; whether limiting that app also removes this summary is not stated.

## Risk assessment

**Data exposure**
- The summary is built from Outlook search results and cites files and emails. Microsoft has not documented which content it can reach beyond the results, so confirm this before telling users what the summary sees. Copilot interactions in the classic Outlook side pane are recorded in the audit log under the OutlookSidepane value (see the audit row below).

**Security & identity**
- No change documented: the roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- The roadmap describes a read-only summary, follow-up chat and links to cited items. It describes no action taken on mail.

**Change & support**
- No setting for this summary alone is documented at the time of writing (December 2026). Blocking the Copilot app in Integrated Apps blocks it tenant-wide across the Microsoft Copilot app, Outlook and the web, licensed users included, so it is a blunt instrument if the only aim is to remove this summary.
- Users may rely on the summary in place of reading messages; plan communication on checking the cited emails.

## Cost and licensing

**Licence.** Not yet published for this feature. Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot Chat (Basic) as "the standalone baseline experience included with eligible Microsoft 365 licenses", available through Copilot Chat in Outlook and Teams. It also says Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) can't use organisational data via Microsoft Graph when interacting with Copilot Chat, while Microsoft 365 Copilot (Premium) can. The page does not list search-result summaries under any tier.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Admin time to decide who keeps Copilot in Outlook, and communication and help desk time as users find the option.

## Scope

- **Client:** classic Outlook for Windows, per the roadmap title and description; the record's platform field lists Web.
- **Cloud:** Worldwide (Standard Multi-Tenant) only on the record.
- **Users and licences:** Not yet published.
- **Roles:** the Integrated Apps controls that govern the Copilot app are, per Microsoft Learn, only available to Global Admins.
- **Rollout:** the roadmap status is Launched with a December CY2025 target; Microsoft has not described the rollout mechanics.

## Governance guidance

### Before rollout
- Decide whether everyone who has Copilot Chat in classic Outlook should be able to use the search summary, or only users with a Microsoft 365 Copilot licence.
- Set the Copilot app's availability in Integrated Apps to **Specific users/group in the organization can install** if only some groups should have Copilot in Outlook (Global Administrator).
- Prepare a short note for users explaining that the summary is AI-generated and that the cited emails are the record.

### At rollout
- Test the summary with one pilot user from each Copilot licence tier in classic Outlook to see who is offered it.
- Check, with a test user, whether limiting or blocking the Copilot app in Integrated Apps removes the option before relying on that to keep it from a group.

### After rollout
- Search the audit log for CopilotInteraction records from the Outlook side pane to see how much the summary is used.
- Watch Message center for a post on this roadmap item that states the licence tier and any setting for the summary.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the search-results summary in classic Outlook is offered, as a setting of its own</strong><br><small>Tenant</small><br><small class="controls__note">No feature-specific setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether anyone in the organisation can use the Copilot app, which provides Copilot Chat in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. Blocks the Copilot app tenant-wide across the Microsoft Copilot app, Outlook and the web, licensed users included. Not stated whether it removes the search summary.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can install and use the Copilot app in Outlook</strong><br><small>Group</small><br><small class="controls__note">Global Administrator. Does not affect admin-deployed apps.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, the classic Outlook side pane included</strong><br><small>Tenant</small><br><small class="controls__note">Logged as part of Audit (Standard). OutlookSidepane denotes the classic Outlook Copilot pane.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the search-results summary in classic Outlook on or off by itself at the time of writing (December 2026). The two Integrated Apps controls govern the Copilot app, which Microsoft says provides Copilot Chat in Outlook across web, desktop and mobile; the side pane the summary opens in is Copilot Chat. Whether those controls also remove the summary option is not stated.

Both Integrated Apps controls need a Global Administrator. Microsoft notes that the Copilot app settings on the Integrated Apps page apply to both the Microsoft Copilot and the Copilot Chat apps. Availability settings affect only which users can install the app themselves and leave admin deployments in place; blocking applies to everyone.

The Package Management API in Microsoft Graph (beta) blocks a Copilot package and requires a Microsoft Agent 365 licence. Its reference does not say whether the Copilot app itself is one of those packages.

Copilot interactions are logged automatically as part of Audit (Standard) when auditing is on.

## Open questions

- Which licence tier is offered the summary: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) or Microsoft 365 Copilot (Premium)? Watch Message center and the Microsoft 365 Copilot release notes.
- Which content does the summary draw on: only the matched search results, the whole mailbox, or other Microsoft 365 data?
- Does limiting or blocking the Copilot app in Integrated Apps remove the summary option, or will a separate setting appear?
- Why does the roadmap record list Web as the platform when the item describes classic Outlook for Windows?

<!-- rationale
risk: Low. The roadmap describes a summary each user chooses to see, in the Copilot side pane that already provides Copilot Chat in classic Outlook; the roadmap describes no action taken on mail.
cost: Low. Microsoft has not published which Copilot licence tier includes the search summary; the only cost the sources show is admin time and user communication.
impact: Medium. Classic Outlook users who have Copilot in the side pane may be offered the summary when they search, though each user decides whether to use it.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance guidance: After rollout, first bullet / applicability: Searching CopilotInteraction records from the Outlook side pane shows how much this search-summary feature is used. | Found: Searched: "OutlookSidepane" "search" summary. Read audit-copilot and Search-UnifiedAuditLog: CopilotInteraction identifies Copilot interactions and OutlookSidepane identifies the pane, including drafting and summarising messages; no discriminator for search-summary usage was documented. | Fix: Replace the bullet with: 'Search the audit log for CopilotInteraction records from the classic Outlook side pane to review Copilot interactions.' Remove the promise that these records measure search-summary usage; https://learn.microsoft.com/purview/audit-copilot documents the broader operation and AppHost only.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown because no tier specifically lists search-result summaries. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Set licensing.model to 'included' for the published product-level entitlement and retain the feature-specific uncertainty. Use notes: 'Copilot Chat (Basic) is included with eligible Microsoft 365 licences. Microsoft has not published which Copilot tier includes this search-results summary.' Keep https://learn.microsoft.com/copilot/plan/copilot-overview as the source; do not imply that Basic entitlement establishes access to the summary. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
