---
title: "SharePoint: Copilot file actions that rename, move and organise library files from chat"
slug: "sharepoint-file-actions-in-sharepoint"
roadmapId: 560796
topic: "modern-work"
products: ["SharePoint"]
summary: "Copilot in SharePoint is planned to rename, move and organise library files from chat after the user approves a plan. Work at scale spends Copilot Credits under a spending policy; review who holds credits and which sites are restricted."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: "April CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Get started with Copilot in SharePoint page lists renaming individual files as included with the Microsoft 365 Copilot licence, and editing files at scale as advanced work that requires Copilot Credits through usage-based billing."
audiences: ["m365-admin","service-owner","finops","end-user"]
tags: ["sharepoint","copilot-in-sharepoint","m365-copilot","copilot-credits","restricted-content-discovery","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 560796"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560796"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Get ready for Microsoft Copilot and agents with SharePoint Advanced Management"
    url: "https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Create auditLogQuery"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","restricted-content-discovery","m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","sharepoint-agents"]
controls:
  - governs: "Whether a spending policy funds advanced work in SharePoint, for whom, and its monthly limits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Covers advanced work only. When a user's monthly limit is reached, usage-based features pause until the next month. The Graph API is /beta."
  - governs: "Whether Copilot in SharePoint and AI actions appear on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Also removes the site from Copilot and organisation-wide search discovery. Managed by SharePoint administrators unless delegated to site administrators."
  - governs: "Whether site visitors see the Copilot button on site pages"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site AI"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api: null
    note: "Site owner setting. Hides the button for site visitors only, not for members or owners."
  - governs: "Switch that turns file actions on or off separately from the rest of Copilot in SharePoint"
    scope: "tenant"
    ui: null
    api: null
  - governs: "Searching audit records of Copilot interactions in SharePoint"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Copilot records carry AppHost SharePoint and list accessed resources with an Action such as read, create or modify."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-23T23:15:05"
changes:
  - date: "2026-12-09"
    note: "New briefing on Copilot file actions in SharePoint, with the included versus Copilot Credits boundary and site-level controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 50
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "693f457ae72d66548e88427c8ea27979"
---

## What's changing

Microsoft plans to let users find, analyse and organise SharePoint files from the Copilot chat. The roadmap item states that SharePoint understands requests such as "rename these files by date" or "move old reports to an archive folder", analyses the library, suggests a plan and carries it out with the user's approval.

Microsoft Learn does not describe a feature called File actions at the time of writing (December 2026). The closest documented behaviour is in [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started): it lists "Rename and share individual files" among the capabilities included with the Microsoft 365 Copilot licence, and "Create and edit files, pages, libraries, and lists at scale" among those that require Copilot Credits. Users with credits are asked to confirm before Copilot moves into advanced work that spends them. What follows about planned behaviour is the roadmap's description.

The roadmap record lists the item as In development, for the web, in the Worldwide (Standard Multi-Tenant) cloud, with a preview target of April CY2026 and a general availability target of May CY2026. Both targets have passed while the status remains In development. Separately, the Learn page states that general availability of Copilot in SharePoint began rolling out on September 30, 2026.

## Why it matters

This moves Copilot in SharePoint from answering questions about files to changing them: names, folder locations and library structure. A bulk rename or move that a user approves without reading the plan can break links, bookmarks and processes that depend on paths, and records or legal teams may care where files sit. Microsoft has not stated whether file actions are available to licensed users on arrival; the Learn page says everyday Copilot in SharePoint capabilities need no opt-in step, but it does not name file actions.

The spend question is the boundary between included and billed work. Renaming individual files is included; editing files at scale is advanced work that consumes Copilot Credits once a spending policy covers it. Expect users who organise large libraries to reach the advanced-work threshold first, and plan the spending policy and its audience around them.

## Risk assessment

**Data exposure**
- Copilot works on files in the libraries a user opens it on. [Restricted Content Discovery](/concepts/restricted-content-discovery/) is respected: where it is on, Copilot in SharePoint and AI actions do not appear on that site.
- Microsoft has not described which permissions Copilot uses when it renames or moves a file; confirm that it cannot reach a folder the requesting user cannot.

**Security & identity**
- No change documented: the Learn page names no new identity, connection or consent for Copilot in SharePoint.

**Autonomy & actions**
- The roadmap item states Copilot suggests a plan and executes it with the user's approval. A single approval can cover many files, so a wrong date pattern or archive rule changes the whole set.
- Copilot audit records list the resources Copilot accessed, with an Action value such as read, create or modify, which gives a trail of what was changed.

**Change & support**
- Expect helpdesk calls about files that moved or were renamed by a request the user did not review closely, and about links that point to old paths.
- Users without Copilot Credits get a stop message when a prompt needs advanced work, and users with credits are warned when 20% of their monthly limit remains.

## Cost and licensing

**Licence.** Users must have an active Microsoft 365 Copilot licence. The [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page lists "Rename and share individual files" as included with that licence.

**Meter.** Advanced work uses Copilot Credits through usage-based billing. The same page lists "Create and edit files, pages, libraries, and lists at scale" as requiring Copilot Credits, and says credit consumption varies with the type and complexity of the task and the volume of content. A credit rate specific to file actions is not yet published, and Microsoft has not said where the line falls between renaming individual files and editing files at scale.

**Limits.** Advanced work needs a spending policy in the Microsoft 365 admin center that includes **Advanced work in SharePoint** (first row of the controls table). When a user's monthly credit limit is reached, usage-based features pause until the next month; users can request more credits from the warning prompt.

**Indirect costs.** Admin time to set up the spending policy and its audience, and to review existing policies that have **Allow new agents and services as they become available** turned on, since they might include newly available services automatically.

## Scope

- **Users:** people with a Microsoft 365 Copilot licence; advanced work also needs a spending policy and available Copilot Credits.
- **Roles:** spending policies are set in the Microsoft 365 admin center; by default only SharePoint administrators manage Restricted Content Discovery, unless delegation to site administrators is turned on.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Learn page states that GCC, GCC High, DoD, Office 365 air-gapped clouds and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** web, per the roadmap record.
- **Languages:** Copilot in SharePoint supports only languages on both the SharePoint and Microsoft Copilot supported lists.

## Governance guidance

### Before rollout
- List sites whose folder paths other systems depend on (records, finance, integrations) and decide whether to turn on Restricted Content Discovery for them in the SharePoint admin center.
- Decide which security groups get advanced work in SharePoint, starting with content and site managers, and record that as the spending policy's access scope.
- Check existing spending policies in Copilot > Cost management for **Allow new agents and services as they become available**, so advanced work in SharePoint is not funded by accident.

### At rollout
- Create or edit the spending policy with **Advanced work in SharePoint** selected and set its limits and alerts.
- Tell site owners about **Settings > Site AI**, where they can hide the Copilot button from site visitors.
- Tell users to read the plan Copilot proposes before approving a bulk rename or move, and how to check spend with `/cost`.

### After rollout
- Search Copilot audit records in the Microsoft Purview portal for SharePoint interactions with a modify or create action on high-value libraries.
- Review credit consumption against the spending policy's limits each month and adjust the audience.
- Track helpdesk tickets about moved or renamed files and feed them into user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a spending policy funds advanced work in SharePoint, for whom, and its monthly limits</strong><br><small>Group</small><br><small class="controls__note">Covers advanced work only. When a user's monthly limit is reached, usage-based features pause until the next month. The Graph API is /beta.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site</strong><br><small>Site</small><br><small class="controls__note">Also removes the site from Copilot and organisation-wide search discovery. Managed by SharePoint administrators unless delegated to site administrators.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether site visitors see the Copilot button on site pages</strong><br><small>Site</small><br><small class="controls__note">Site owner setting. Hides the button for site visitors only, not for members or owners.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site AI <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch that turns file actions on or off separately from the rest of Copilot in SharePoint</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Copilot interactions in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">Copilot records carry AppHost SharePoint and list accessed resources with an Action such as read, create or modify.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch that governs file actions on their own at the time of writing (December 2026). The preview PowerShell parameters on Set-SPOTenant (KnowledgeAgentScope and related) that opted tenants and sites in or out of Copilot in SharePoint were honoured until November 1, 2026; after that date the page directs administrators to Site AI settings and Restricted Content Discovery. Restricted Content Discovery removes Copilot in SharePoint and AI actions from a site regardless of other availability settings; Site AI settings hide the Copilot button only for site visitors. Spending policies govern only the billed advanced work, not the included individual-file actions. The spending policy API is a /beta Microsoft Graph API that Microsoft does not support for production use.

## Open questions

- Which file actions count as included "rename individual files" and which cross into advanced work billed in Copilot Credits, and how many files does that threshold allow? Watch the Get started with Copilot in SharePoint page.
- Is File actions on for every Microsoft 365 Copilot licensed user when it arrives, or does it need an admin or site owner to enable it? Watch Message center.
- Does Copilot apply the requesting user's own permissions to every file it renames or moves, and can a move cross sites or libraries?
- Can a bulk action be undone as a set, or only through each file's version history and the recycle bin?
- Will the roadmap item's April and May CY2026 targets be revised now that both have passed while the item is In development?

<!-- rationale
risk: Medium. Copilot changes files in libraries on a user's request; Restricted Content Discovery, Site AI settings and spending policies cover much of it, but Microsoft documents no separate switch for file actions.
cost: Variable. Renaming individual files is included with the Microsoft 365 Copilot licence; editing files at scale is advanced work billed in Copilot Credits through a spending policy.
impact: Medium. Users with a Microsoft 365 Copilot licence who manage document libraries notice it, along with the site owners and records teams whose folder structures change.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: opening sentence / behaviour: This feature moves Copilot in SharePoint from answering questions about files to changing files and library structure. | Found: The everyday Copilot in SharePoint capabilities that were in public preview stay included with the Microsoft 365 Copilot license. ... Create and edit pages, libraries, or lists ... Rename and share individual files | Fix: Replace the opening sentence with: 'The roadmap describes actions that change file names and folder locations in SharePoint libraries.' Do not imply that Copilot in SharePoint previously only answered questions. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: final paragraph / date: The Learn page gives September 30, 2026 as the start of the general availability rollout for Copilot in SharePoint. | Found: Copilot in SharePoint is currently in public preview. General availability begins rolling out on September 30, 2026. Capabilities might appear in your tenant after that date as the rollout progresses. | Fix: Replace the final sentence with: 'Separately, Learn still labels Copilot in SharePoint public preview while stating that general availability begins rolling out on September 30, 2026, with capabilities appearing as rollout progresses.' | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] Cost and licensing: Indirect costs; Governance guidance: Before rollout / behaviour: Policies with Allow new agents and services as they become available enabled might automatically cover newly available services. | Found: Existing cost management policies might automatically include newly available services if the Allow new agents and services as they become available option is turned on for the policy. | Fix: Keep the cited label, but add: 'The usage-based billing overview calls this setting Auto-apply new services and says it is enabled by default for spending policies.' Cite https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits, which uses that alternative label. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[0].api; Governance controls table / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} updates spending-policy funding and consumption limits. | Found: PATCH /copilot/costManagement/spendingPolicies/{id} ... The following properties can be updated: displayName, periodLimit, perUserLimit, and billingMethods. | Fix: Add to controls[0].note and the rendered note: 'The API updates funding through billingMethods and limits through periodLimit and perUserLimit; this PATCH does not select the audience or covered services.' Keep the existing beta and monthly-limit qualifications. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance / admin-path: Restricted Content Discovery is reached through SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. ... Select the site you want to configure. ... Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the dedicated reference's path. Add to the row note: 'The linked Get ready for Microsoft Copilot and agents with SharePoint Advanced Management article instead labels the setting Restrict content discovery > On.' Both pages are already cited. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] controls[4].api; Governance controls table / command: POST /v1.0/security/auditLog/queries creates an audit-log search query. | Found: Create a new auditLogQuery object. ... POST https://graph.microsoft.com/v1.0/security/auditLog/queries ... keywordFilter ... workload-specific properties inside auditData | Fix: Add to controls[4].note and the rendered note: 'The request body can use keywordFilter for workload-specific auditData properties, including AppHost and accessed-resource details, and filterStartDateTime and filterEndDateTime for the date range.' | Source: https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0
-->
