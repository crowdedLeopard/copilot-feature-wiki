---
title: "Outlook: Copilot summary of search results in the Copilot side pane"
slug: "outlook-immersive-search"
roadmapId: 498319
topic: "modern-work"
products: ["Outlook"]
summary: "After a search in Outlook, users get a Copilot entry point that opens an AI summary of matching emails, Teams messages and documents in the Copilot side pane. Rolling out; no switch for it alone is documented."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for this feature. Microsoft's Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licences and can't use organisational data via Microsoft Graph, while Microsoft 365 Copilot (Premium) grounds responses in organisational data through Microsoft Graph and Work IQ when Work IQ is on; it does not list Outlook search summaries."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["outlook","copilot-chat","m365-copilot","dlp","sensitivity-labels","auditing","app-management","oversharing"]
sources:
  - title: "Microsoft 365 Roadmap 498319"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498319"
    kind: "roadmap"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Whether Copilot may use files and emails with chosen sensitivity labels in its responses (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-copilot-now-provides-concise-summaries-with-outlook-search-results","outlook-enhanced-search-experience-in-win32","oversharing","sensitivity-labels","app-management"]
controls:
  - governs: "Whether the Copilot entry point after an Outlook search is shown, as a setting of its own"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting for this entry point is documented at the time of writing (December 2026)."
  - governs: "Whether anyone in the organisation can use the Copilot app, which provides Copilot Chat in Outlook"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, licensed users included. Effect on the search entry point alone not stated."
  - governs: "Which users or groups can install and use the Copilot app in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Does not affect admin-deployed apps. Microsoft suggests a group of licensed users to keep the app from unlicensed users."
  - governs: "Whether Copilot may use files and emails with chosen sensitivity labels in its responses"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "This path selects the policy location. Add a rule with Content contains > Sensitivity labels and set Prevent Copilot and Cowork from processing content. Requires E5 in the tenant. Applies to Microsoft 365 Copilot, Copilot Chat and Cowork."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Logged under Audit (Standard). AppHost values include Outlook and OutlookSidepane; which one this feature's summaries carry is not stated."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-22"
roadmapModified: "2025-10-07T23:00:08"
changes:
  - date: "2026-12-12"
    note: "New briefing: Copilot entry point and side-pane summary after Outlook searches, rolling out more than a year past its October CY2025 target; no feature-specific switch documented."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-22"
    note: "Corrected the Microsoft 365 Copilot (Premium) grounding statement: it applies when Work IQ is on. Reworded the DLP row note and the first controls note to state each control's documented reach."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 67
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "69f403ecec4328a5ccc8883140457de9"
---

## What's changing

Microsoft is adding a Copilot entry point to Outlook search. The roadmap item states that after completing a search, a user will see a Copilot entry point that takes them to an LLM-generated summary of their search query, covering emails, Teams messages and documents, in the Copilot side pane. The user can then keep talking to Copilot to dig deeper into the results and act on them.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the entry point appears automatically, which licences include it, or how it decides which emails, messages and documents go into the summary.

The roadmap item is **Rolling out** for General Availability, with a target of **October CY2025**. That target is more than a year past (today is December 2026) and the status has not moved to Launched, so expect some users to have it and others not. The record lists Outlook on Android, Desktop, iOS, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud only. No Message center post has been supplied for this item.

## Why it matters

This puts a Copilot summary one click away from an Outlook search, and the roadmap says the summary reaches beyond the mailbox into Teams messages and documents. Expect users to treat the summary as the answer to their search, and expect questions about why a colleague sees the entry point and they do not, or why a summary includes a file they had forgotten they could open. That second point is the oversharing question every Copilot rollout raises: Microsoft states that Copilot prompts run in the security context of the user who initiates them, so the summary reflects what the user can already reach, including content shared too widely.

Microsoft has not stated what happens on arrival or whether an administrator has to enable it. No source says it needs an admin to switch it on, so plan as though users with Copilot in Outlook may get it through normal updates. The documented levers are the Copilot app in Integrated Apps, which provides Copilot Chat in Outlook, and Purview data loss prevention (DLP) for Copilot; neither is documented as a switch for this entry point alone.

## Risk assessment

**Data exposure**
- The roadmap describes a summary drawn from emails, Teams messages and documents. Microsoft states that Copilot prompts run in the security context of the user who initiates the prompt, so the summary can draw on items the user has access to, including over-shared files. A DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot using files and emails with chosen sensitivity labels in its responses (row 4); excluded items can still appear in citations.
- Microsoft has not documented which items the summary is built from (only the search hits, or wider Microsoft 365 content), so confirm before telling users what it can see.

**Security & identity**
- No new identity or permission is documented. The summary runs as the signed-in user, as for other Copilot prompts.

**Autonomy & actions**
- The roadmap says users can "take action items accordingly" after the summary. Microsoft has not described any action Copilot takes on mail without the user; treat it as a chat the user drives.

**Change & support**
- No setting for this entry point alone is documented at the time of writing (December 2026). Blocking the Copilot app in Integrated Apps blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web for all users, licensed users included, so it is a blunt instrument if the aim is only to remove this entry point.
- Users will see summaries generated by a language model in the Copilot side pane, in place of reading results themselves; plan communication on checking the source items.

## Cost and licensing

**Licence.** Not yet published for this feature. Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot Chat (Basic) as the baseline experience included with eligible Microsoft 365 licences, and says Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) can't use organisational data via Microsoft Graph. Microsoft 365 Copilot (Premium), the add-on, grounds responses in organisational data through Microsoft Graph and Work IQ when Work IQ is on; when Work IQ is off, responses are not grounded in Microsoft Graph and Work IQ. The page does not say which of these tiers gets Outlook search summaries. A summary across emails, Teams messages and documents may therefore behave differently, or not appear, for users without the add-on; confirm before promising it to them.

**Meter.** No meter is documented for this feature at the time of writing.

**Related costs.** The DLP sensitivity-label condition for the Copilot location requires an E5 licence in the tenant, per the [Purview DLP for Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about) page. Otherwise, admin time to decide who keeps Copilot in Outlook, and help desk time when the entry point appears.

## Scope

- **Clients:** Outlook on Android, Desktop, iOS, Mac and Web, as the roadmap record lists them.
- **Cloud:** Worldwide (Standard Multi-Tenant) only on the record.
- **Users and licences:** Not yet published.
- **Roles:** Microsoft Learn states the Integrated Apps controls are available only to Global Admins. DLP policies for the Copilot location can be edited by roles including Purview Data Security AI Admin and Purview Compliance Administrator.
- **Rollout:** Rolling out against an October CY2025 target; Microsoft has not described the rollout mechanics.

## Governance guidance

### Before rollout
- Decide which users should have Copilot Chat in Outlook, and if not everyone, set the Copilot app's availability in Integrated Apps to **Specific users/group in the organization can install** with a group of the intended users (Global Administrator).
- Create a Purview DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location that excludes your most sensitive labels from Copilot processing, if one is not already in place (needs E5 in the tenant; see [/concepts/sensitivity-labels/](/concepts/sensitivity-labels/)).
- Check the sites and teams most likely to be over-shared before users can summarise across documents and Teams messages from a mail search (see [/concepts/oversharing/](/concepts/oversharing/)).

### At rollout
- Test with a pilot user on each licence tier you hold to see who gets the entry point, since Microsoft has not published it.
- Tell users the summary is generated by Copilot from emails, Teams messages and documents they can open, and to check the source items before acting.
- Brief the help desk that blocking the Copilot app removes Copilot from Outlook, Teams, the Microsoft Copilot app and the web for everyone, so it is not the fix for a complaint about this entry point alone.

### After rollout
- Search the audit log for **CopilotInteraction** records from Outlook users and check which items appear under AccessedResources.
- Watch Message center and the Microsoft 365 Copilot release notes for a notice that names this feature, its licence tier or a setting for it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot entry point after an Outlook search is shown, as a setting of its own</strong><br><small>Tenant</small><br><small class="controls__note">No setting for this entry point is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether anyone in the organisation can use the Copilot app, which provides Copilot Chat in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. Blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, licensed users included. Effect on the search entry point alone not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can install and use the Copilot app in Outlook</strong><br><small>Group</small><br><small class="controls__note">Global Administrator. Does not affect admin-deployed apps. Microsoft suggests a group of licensed users to keep the app from unlicensed users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot may use files and emails with chosen sensitivity labels in its responses</strong><br><small>Tenant</small><br><small class="controls__note">This path selects the policy location. Add a rule with Content contains &gt; Sensitivity labels and set Prevent Copilot and Cowork from processing content. Requires E5 in the tenant. Applies to Microsoft 365 Copilot, Copilot Chat and Cowork.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Logged under Audit (Standard). AppHost values include Outlook and OutlookSidepane; which one this feature's summaries carry is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- No separate switch for the Outlook search entry point is documented. The app rows govern Copilot Chat availability; the DLP rule applies to Microsoft 365 Copilot, Copilot Chat and Cowork, and the audit row covers Copilot interactions.
- The Integrated Apps controls are available only to Global Admins. On the Integrated Apps page, the CoPilot app settings apply to both the Microsoft Copilot and Copilot Chat apps. The availability setting does not affect apps an admin has deployed, so a user with an admin deployment keeps the app whatever the availability setting says.
- The DLP location also offers an **Email is received from > External users** condition, in preview, which Microsoft says applies to Microsoft 365 Copilot and Copilot Chat, including email summarisation experiences. The sensitivity-label rule covers emails sent on or after January 1, 2025.
- Copilot interactions are logged as part of Audit (Standard) with no extra setup if auditing is enabled.

## Open questions

- Which licence tiers get the Outlook search entry point: Copilot Chat (Basic), Microsoft 365 Copilot (Basic), or only Microsoft 365 Copilot (Premium)? Watch the Copilot overview and Message center.
- Does the summary use only the items the Outlook search returned, or wider Microsoft 365 content the user can reach? Watch for a Learn or support page on the feature.
- Is there, or will there be, a setting to turn off the search entry point without blocking the Copilot app? Watch Message center.
- Which AppHost value do audit records for these summaries carry (Outlook, OutlookSidepane or another)? Check a pilot user's CopilotInteraction records.
- Why has the item stayed Rolling out for over a year past its October CY2025 target, and when will it reach all users?

<!-- rationale
risk: Medium. The summary draws together emails, Teams messages and documents the user can already reach; existing Copilot controls (the Copilot app in Integrated Apps, Purview DLP for Copilot) apply, but no setting for this entry point is documented.
cost: Low. The only cost the sources show is admin and help desk time. Which Copilot licence tier includes Outlook search summaries is not yet published.
impact: Medium. Users who search in Outlook will see a new Copilot entry point after their search; who sees it depends on a licence tier Microsoft has not published.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls / absence: Automation for the app's blocked state is not documented. | Found: This cmdlet updates app state and app available values for the Microsoft Teams app. ... -IsBlocked ... The state of the app in the tenant. | Fix: Replace this null side with powershell call 'Update-M365TeamsApp -Id <TeamsAppId> -IsBlocked <$true | $false>', docs https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps. Qualify its reach: 'Teams app-state changes synchronize with Integrated Apps after migration to unified agent and app management.' Cite https://learn.microsoft.com/microsoftteams/uam-tac-mac. Keep the Boolean as a placeholder: the reference's examples inconsistently describe $true as unblocking, so do not prescribe a literal value. | Source: https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps
- [contradicted, blocker] controls[2].api; Governance controls / absence: Automation for assigning app availability to users or groups is not documented. | Found: This cmdlet allows administrators to modify app state, availability and installation status by adding or removing users and groups or changing assignment type or installation status. | Fix: Replace this null side with powershell call 'Update-M365TeamsApp -Id <TeamsAppId> -AppAssignmentType UsersAndGroups -OperationType Add -Groups <groupIds>', docs https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps. Add the qualification: 'Teams app-availability changes synchronize with Integrated Apps after migration to unified agent and app management.' Cite https://learn.microsoft.com/microsoftteams/uam-tac-mac, which documents synchronization of availability and user assignments across the two admin centers. | Source: https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Risk assessment: Change & support; Governance guidance: At rollout / applicability: Blocking Copilot through Integrated Apps blocks the Copilot app, Teams, Outlook and the web for all users, including licensed users. | Found: This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: Add this qualification to the blocking-control note and qualify the repeated prose: 'Manage Copilot Chat describes blocking across these hosts, but the general cross-application apps page says blocking affects only Outlook and the Microsoft Copilot application and leaves Teams settings unchanged.' Both pages are already cited: https://learn.microsoft.com/copilot/manage/manage-copilot-chat and https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
- [supported, minor] controls[3].ui; Governance controls / admin-path: The printed Purview route through Data Loss Prevention, Policies and the Custom policy template reaches the Microsoft Copilot, Copilot Chat, and Copilot Cowork location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Extend the existing route to the documented condition and action: 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content'. The current route stops early at the correct policy location; its note already names the condition and action. Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
