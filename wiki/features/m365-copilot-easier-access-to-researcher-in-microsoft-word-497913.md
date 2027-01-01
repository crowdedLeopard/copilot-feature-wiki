---
title: "Microsoft 365 Copilot in Word on the web: easier access to the Researcher agent from the document"
slug: "m365-copilot-easier-access-to-researcher-in-microsoft-word-497913"
roadmapId: 497913
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Researcher now has easier entry points on the Word canvas in Word on the web. Copilot-licensed web users are affected; no Word-specific admin control is documented, so check the existing Researcher block, licence and web search settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Researcher is available to everyone with a Microsoft 365 Copilot licence, per Microsoft's general availability announcement, and the Researcher FAQ gives a maximum of 25 queries per user per month. Nothing specific to the Word on the web entry points is published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["researcher","word","m365-copilot","web-search","cloud-policy","licensing"]
sources:
  - title: "Microsoft 365 Roadmap item 497914"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497914"
    kind: "roadmap"
  - title: "Get started with Researcher agent in Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/manage/researcher-agent"
    kind: "learn"
  - title: "Microsoft Copilot Researcher agent frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/faq-researcher"
    kind: "learn"
  - title: "Researcher and Analyst are now generally available in Microsoft 365 Copilot"
    url: "https://www.microsoft.com/en-us/copilot/blog/2025/06/02/researcher-and-analyst-are-now-generally-available-in-microsoft-365-copilot/"
    kind: "blog"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Whether Researcher is available to anyone in the organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Whether Researcher is available to anyone in the organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that brings Researcher (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that brings Researcher (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot, including Researcher, can use web search (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-easier-access-to-researcher-in-microsoft-word","m365-copilot-researcher-is-in-microsoft-word","web-search","agent-registry","cloud-policy"]
controls:
  - governs: "Whether Researcher is available to anyone in the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Tenant-wide only for Researcher: the Edit users panel is disabled. The Graph call is beta and requires a Microsoft Agent 365 licence."
  - governs: "Which users hold the Microsoft 365 Copilot licence that brings Researcher"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. Researcher is available to Microsoft 365 Copilot licence holders."
  - governs: "Whether Copilot, including Researcher, can use web search"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > policy configuration > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI: users or groups; Office Apps Administrator recommended. Graph: preview, tenant-level only; the request body sets mode to applyOnce with a microsoft.copilot.allowwebsearch baseline resource. See the notes below."
  - governs: "Separate switch for Researcher entry points in Word"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Word-specific or per-app setting for Researcher at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-11-29"
    note: "New briefing for the Word on the web roadmap item: Researcher licensing and query limit, the tenant-wide block, licence assignment and the web search policy."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected the web search row: added its Graph automation (preview applyOnce configuration monitor, tenant-level only) in place of 'Not yet documented', and narrowed the FAQ statement on website controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 86 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 91 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 91
  confirmed: 90
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "55ebcafa5235dde4a5db73048f4c2f04"
---

## What's changing

Researcher, Microsoft's agent for multi-step research, now has easier entry points on the Word canvas, so a user can go from an idea in a document to a research report without leaving Word. Researcher returns source-cited reports drawn from the web and from the user's work content, including files, emails, meetings and chats the user has access to ([Get started with Researcher agent](https://learn.microsoft.com/copilot/manage/researcher-agent)).

Microsoft Learn does not describe the Word entry points yet, so what follows about them is the roadmap's description. The Learn page for Researcher tells users to find **Researcher** under **Agents** in Chat in the Microsoft Copilot app. Microsoft has not stated what the Word entry points look like, where the finished report goes, or whether they appear without admin action. Researcher itself is, in the words of its [FAQ](https://learn.microsoft.com/copilot/manage/faq-researcher), 'part of the core default experience for Microsoft Copilot licensed users'.

This item covers Word on the **Web** in the Worldwide (Standard Multi-Tenant) cloud. Its status is **Launched**, at General Availability, with a target of August CY2025; the record was last modified in March 2026. Microsoft lists the same feature for Word for Mac as roadmap item 497914, which is In development with the same August CY2025 target; the two records differ by platform and status.

## Why it matters

For most tenants this is a discoverability change rather than a new capability. Copilot-licensed users can already run Researcher from the Microsoft Copilot app; entry points in Word on the web put it in front of them while they write. Expect more Researcher runs, and so more reports that mix web results with internal content. Each run counts towards the monthly query limit, and the FAQ says complex runs take 10 to 45 minutes, so users who first meet Researcher inside Word may raise support questions about both.

Microsoft has not stated what happens on arrival in Word on the web. No source says what Researcher can reach or who can use it changes: the controls that govern Researcher today, the tenant-wide block, the Microsoft 365 Copilot licence and the web search policy, are the ones to check.

## Risk assessment

**Data exposure**
- Researcher uses Microsoft Graph, connectors and the Bing index, and reads work content the user can already access. The FAQ says it adheres to DLP policies and follows the same policies as Microsoft Copilot. No new data reach is documented for the Word entry points.
- With web search on, Copilot sends generated search queries to Bing. Microsoft's web search page, which says it also applies to Researcher, says a query may be informed by a document when the user prompts Copilot in Word with that document open. The Data Protection Addendum and the EU Data Boundary don't apply to generated search queries. The **Allow web search in Copilot** policy (row 3) governs web search for Researcher.

**Security & identity**
- No change: Microsoft says that at work Researcher respects the same permissions, policies and compliance the organisation already relies on.

**Autonomy & actions**
- No change documented: the roadmap describes new ways into an existing agent. Researcher may ask clarifying questions before it writes its report.

**Change & support**
- Users can't disable Researcher, or remove or unpin it, according to the FAQ. Administrators can block it only for the whole tenant (row 1).
- The FAQ says that, by default, the content of Researcher sessions isn't directly accessible to admins or compliance tools. The web search page, which also covers Researcher, says admins can search, audit and eDiscover the web search queries Copilot derived from prompts. The two pages differ; tell compliance teams before users start running reports from Word.

## Cost and licensing

Researcher is available to users with a Microsoft 365 Copilot licence: Microsoft's [general availability announcement](https://www.microsoft.com/en-us/copilot/blog/2025/06/02/researcher-and-analyst-are-now-generally-available-in-microsoft-365-copilot/) says Researcher and Analyst 'are available to everyone with a Microsoft 365 Copilot license'. The [Researcher FAQ](https://learn.microsoft.com/copilot/manage/faq-researcher) gives a usage limit of a maximum of 25 queries per user per month; the June 2025 announcement described this as up to 25 combined Researcher and Analyst queries per month.

Neither page names a meter or a separate charge for Researcher, and nothing specific to the Word on the web entry points is published. The indirect cost is user communication and support time. Scripting the tenant block through Microsoft Graph needs a Microsoft Agent 365 licence (row 1).

## Scope

- **Users:** Microsoft 365 Copilot licence holders who use Word on the web.
- **Platforms:** Web, per this record. Word for Mac is roadmap item 497914.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant). The Researcher FAQ answers the question of sovereign cloud availability with 'To be released soon.'
- **Roles:** assigning licences needs at least the License or User Administrator role; Office Apps Administrator is the recommended role for Cloud Policy.
- **Release:** the record gives General Availability as the release phase and Launched as the status.

## Governance guidance

### Before rollout
- Decide whether Researcher should be available in your tenant at all; if not, block it in the Microsoft 365 admin center under Agents > All agents (row 1), knowing the block applies to every user.
- Check how the **Allow web search in Copilot** policy is set in Cloud Policy (row 3), since Researcher follows it and generated queries go to Bing outside the Data Protection Addendum.
- Review which users hold a Microsoft 365 Copilot licence (row 2), because that licence is what brings Researcher to them.

### At rollout
- Tell Copilot-licensed Word on the web users that Researcher runs can take many minutes and count towards a limit of 25 queries per user per month.
- Brief compliance teams on what the FAQ and the web search page each say about admin access to Researcher sessions and web search queries.

### After rollout
- Open Word on the web with a Copilot-licensed test account to see the entry points before users ask about them.
- Watch the Researcher FAQ on Microsoft Learn for a reporting tool, since the FAQ says none exists for Researcher today.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Researcher is available to anyone in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-wide only for Researcher: the Edit users panel is disabled. The Graph call is beta and requires a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that brings Researcher</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Researcher is available to Microsoft 365 Copilot licence holders.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot, including Researcher, can use web search</strong><br><small>Group</small><br><small class="controls__note">UI: users or groups; Office Apps Administrator recommended. Graph: preview, tenant-level only; the request body sets mode to applyOnce with a microsoft.copilot.allowwebsearch baseline resource. See the notes below.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › policy configuration › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Researcher entry points in Word</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Word-specific or per-app setting for Researcher at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Researcher can't be scoped to some users from agent management: Microsoft says the **Edit users** panel is disabled for Researcher and Analyst, and their availability is managed by blocking the agent for the entire tenant. The Microsoft 365 Copilot licence (row 2) is therefore the per-user route.
- Disabling Copilot agents for users does not remove Researcher: the FAQ says it remains accessible in Microsoft Copilot Chat under **Tools** even when Copilot agents are disabled for some or all users. Use **Block** (row 1).
- The Graph block call is a `/beta` API, needs the delegated permission CopilotPackages.ReadWrite.All, and requires a Microsoft Agent 365 licence.
- If **Allow web search in Copilot** is not configured, web search is available unless **Allow the use of additional optional connected experiences in Office** is set to **Disabled**. Choosing **Disabled in Microsoft Copilot Work mode; Enabled in Microsoft Copilot Web mode and Microsoft Copilot Chat** disables web search in Researcher. For Researcher web search, the FAQ documents the global web search toggle and no granular website allow/block setting.
- The web search policy in the Microsoft 365 Apps admin center applies to users or groups; the Graph call (row 3) is tenant-level only. It creates an `applyOnce` monitor whose baseline resource has resourceType `microsoft.copilot.allowwebsearch`, resourceVersion 1 and a value of "0" (enables web search in Microsoft 365 Copilot and Microsoft 365 Copilot Chat), "1" (disables it in both) or "2" (disables it in Work mode, enables it in Web mode and Copilot Chat). It fails if the setting is configured in any group-level policy. The calling app needs delegated ConfigurationMonitoring.ReadWrite.All, the TCM (Tenant Configuration Management) service principal needs delegated CopilotPolicySettings.ReadWrite, and the signed-in user needs AI Administrator. TCM is available only in the global service.

## Open questions

- Do the Word on the web entry points appear for every Copilot-licensed user automatically, or behind a Word or Cloud Policy setting? Watch the Researcher FAQ on Microsoft Learn.
- Does a report started from the Word canvas land in the open document, a new document or the Copilot pane? Watch the Researcher pages on Microsoft Learn.
- Does blocking Researcher in the Microsoft 365 admin center also remove its entry points from Word on the web? Watch the agent management pages on Microsoft Learn.
- Which report will show Researcher use from Word? The FAQ says there is no existing reporting tool for Researcher and Analyst, yet also says admins can see usage metrics.

<!-- rationale
risk: Low. The item adds entry points to Researcher, which Copilot-licensed users already have; no source says it changes what Researcher can reach or who can use it.
cost: None. Microsoft says Researcher is available to everyone with a Microsoft 365 Copilot licence, and no separate meter or charge for Researcher or its Word entry points is published.
impact: Medium. Noticed by Microsoft 365 Copilot licence holders who write in Word on the web; other users and platforms are not covered by this item.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: first paragraph / behaviour: A user can go from an idea in a document to a research report without leaving Word. | Found: Searched: "Researcher" "Word" "report" "without leaving"; "Researcher" "Word" "entry points". Read roadmap, Researcher get-started and FAQ: easier canvas entry points are stated, but completion without leaving Word is not. | Fix: Replace the first sentence with 'Researcher, Microsoft's agent for multi-step research, now has easier entry points on the Word canvas.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; rationale: risk / record: Researcher now has easier entry points on the Word canvas. | Found: The Researcher agent now has easier entry points on the Word canvas | Fix: Add a source titled 'Microsoft 365 Roadmap item 497913' with URL https://www.microsoft.com/microsoft-365/roadmap?id=497913; retain the 497914 source for the Mac comparison.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The web-search policy is reached in Microsoft 365 Apps admin center through Customization > Policy Management > Policy configurations > policy configuration > Choose the scope > Configure Settings > Allow web search in Copilot. | Found: Select Customization from the left pane. ... Select Policy Management. ... Create a new policy configuration or edit an existing one. ... From the Choose the scope dropdown list ... In Configure Settings | Fix: Keep the path and its docs link. Add https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide to sources for the edit-existing-policy steps; the cited Cloud Policy overview supplies Policy configurations and the web-search page supplies the setting. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide
-->
