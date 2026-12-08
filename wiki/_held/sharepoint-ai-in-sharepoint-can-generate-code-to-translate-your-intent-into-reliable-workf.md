---
title: "SharePoint: Copilot in SharePoint writes code to carry out requests such as reports"
slug: "sharepoint-ai-in-sharepoint-can-generate-code-to-translate-your-intent-into-reliable-workf"
roadmapId: 560596
topic: "modern-work"
products: ["SharePoint"]
summary: "Copilot in SharePoint can now generate code to do what a user asks, such as building a report. It is for Microsoft 365 Copilot users; admins should check which spending policies cover advanced work in SharePoint and which sites are restricted."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Copilot in SharePoint needs a Microsoft 365 Copilot licence; everyday capabilities are included and advanced work consumes Copilot Credits through usage-based billing. Which side code generation falls on is not yet published."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","m365-copilot","copilot-credits","spending-policies","usage-based-billing","restricted-content-discovery"]
sources:
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "What's New in Copilot in SharePoint: July 2026"
    url: "https://techcommunity.microsoft.com/blog/spblog/what%E2%80%99s-new-in-copilot-in-sharepoint-july-2026/4535420"
    kind: "blog"
  - title: "SharePoint: AI in SharePoint can generate code to translate your intent into reliable workflows"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560596"
    kind: "roadmap"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","copilot-credits","restricted-content-discovery","sharepoint-extending-ai-in-sharepoint-using-custom-skills"]
controls:
  - governs: "Monthly credit limits on a spending policy that covers advanced work in SharePoint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta API; the request body sets periodLimit and perUserLimit. Covers advanced work only; whether code generation is advanced work is not yet published."
  - governs: "Whether Copilot in SharePoint and AI actions appear on a given site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "SharePoint sites only, not OneDrive. Managed by SharePoint administrators unless delegated to site admins. Does not change permissions."
  - governs: "Tenant-wide switch for code generation in Copilot in SharePoint"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for code generation on its own at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-12-08"
    note: "New briefing: code generation in Copilot in SharePoint, with the spending policy and Restricted Content Discovery controls that apply today."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 61
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "3327a069f93c3c7d663ea028c6a7ae90"
---

## What's changing

The roadmap item states that AI in SharePoint can now generate code, which lets it take what a user asks and build the behind-the-scenes instructions or "helper programs" needed to do the work, with generating reports given as the example. Microsoft Learn does not describe code generation in Copilot in SharePoint at the time of writing (December 2026), so what this page says about the capability's behaviour is the roadmap's description.

The capability sits inside Copilot in SharePoint, which Microsoft's [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page describes as letting teams "ask questions, run workflows, and create sites, pages, interactive reports, and Office files from their SharePoint content by using natural language". That page splits the product into everyday capabilities included with the Microsoft 365 Copilot licence and **advanced work** billed in Copilot Credits, and lists "Build multistep, complex AI workflows, such as skills in scheduled AI automations" under advanced work. It does not say which group code generation belongs to.

The roadmap item is **Launched**, with a target of June CY2026, for the web, in the Worldwide (Standard Multi-Tenant) cloud, under General Availability and Targeted Release. Microsoft's sources on the surrounding product differ: the SharePoint blog's July 2026 roundup says that "starting June 16 Copilot in SharePoint began rolling out as on by default for everyone with a Microsoft 365 Copilot license", while the Learn page still says Copilot in SharePoint "is currently in public preview" and that general availability "begins rolling out on September 30, 2026". No Message center post was supplied for this item.

## Why it matters

A report or workflow that Copilot builds by writing its own code is only as good as that code, and the person asking may never read it. Expect outputs that look finished but rest on logic nobody has checked, which matters most where reports feed decisions or records work. Microsoft has not described where the generated code runs, what it can read or write, or whether it is kept, so service owners should treat those as things to confirm before relying on it for sensitive sites.

Microsoft has not stated whether code generation is on for licensed users without any admin step. No source says it needs separate enabling, and Copilot in SharePoint itself requires no opt-in step for its everyday capabilities, so plan on licensed users being able to reach it. If it counts as advanced work, it spends Copilot Credits under whichever spending policy covers **Advanced work in SharePoint**, including policies set to pick up new services automatically.

## Risk assessment

**Data exposure**
- Copilot in SharePoint works from SharePoint content; Microsoft has not described what content the generated code reads or where its results are saved. Restricted Content Discovery removes Copilot in SharePoint and AI actions from a site, and is the documented way to keep this capability off sites under permissions review.
- Restricted Content Discovery does not change permissions: people who can open content directly still can.

**Security & identity**
- Microsoft has not described which identity the generated code runs under or what it can call. Confirm this before encouraging use on sites holding regulated data.

**Autonomy & actions**
- Learn places multistep AI workflows and "skills in scheduled AI automations" in advanced work, which is work that "needs to run on its own". Whether code generated by this feature runs on a schedule or only within a chat session is not stated.
- Users with Copilot Credits are asked to approve credit use before Copilot moves into advanced work, so a person confirms each billed session.

**Change & support**
- Copilot in SharePoint runs on a Microsoft-managed reasoning model that "might change over time", so the code it writes, and the reports that result, can change without any change on your side. Expect questions from users when a regenerated report differs from the last one.

## Cost and licensing

**Licence.** Users must have an active Microsoft 365 Copilot licence to use Copilot in SharePoint, and its everyday capabilities are included with that licence "at no extra cost" ([Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started)).

**Meter.** Advanced work consumes Copilot Credits through usage-based billing, which needs a spending policy in the Microsoft 365 admin center that includes **Advanced work in SharePoint**, and available credits. Microsoft says consumption "varies based on the type and complexity of the task and nature and volume of the content involved". Users can prompt `/cost` to see credits used and how much of the monthly limit remains.

**Limits.** When 20% of a user's monthly credit limit remains, Copilot warns that usage-based features pause until the next month once the limit is reached; users can request more credits from that prompt. The limits are set on the spending policy (first row of the controls table).

**Not yet published.** Whether code generation is an everyday capability or advanced work, and any credit rate specific to it. Microsoft's Copilot Credits guide gives credit scenarios for the product as a whole.

## Scope

- **Users:** people with a Microsoft 365 Copilot licence using Copilot in SharePoint on the web; advanced work also needs a spending policy and Copilot Credits.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The Learn page states that Microsoft 365 Government (GCC, GCC High, DoD), Office 365 air-gapped clouds and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Rollout:** General Availability and Targeted Release, status Launched, target June CY2026.
- **Roles:** SharePoint administrators manage Restricted Content Discovery by default; site owners manage the **Site AI** settings panel on their sites; spending policies are set in the Microsoft 365 admin center.
- **Languages:** only languages on both the SharePoint and Microsoft Copilot supported lists.

## Governance guidance

### Before rollout
- Open each spending policy under Copilot > Cost management in the Microsoft 365 admin center and check whether it includes **Advanced work in SharePoint** or has **Allow new agents and services as they become available** turned on.
- Decide which security groups get Copilot Credits for advanced work in SharePoint; Microsoft's guidance prioritises content managers and site managers.
- Turn on Restricted Content Discovery for sites still under permissions review, so Copilot in SharePoint and its AI actions do not appear there.
- Ask a pilot group to request a report from a known library and compare the result with the source data before wider use.

### At rollout
- Set **Limits and alerts** on the spending policy that covers **Advanced work in SharePoint**, sized for the pilot groups.
- Tell licensed users that Copilot asks them to approve credit use before advanced work, and that `/cost` shows what a task used.
- Advise report owners to keep a check step for any generated report that feeds a decision or a record.

### After rollout
- Review the spending policy alerts each month and adjust limits for the groups that reach them.
- Revisit sites under Restricted Content Discovery as permission reviews finish, since it is designed as a temporary control.
- Watch the Get started with Copilot in SharePoint page for documentation of code generation and its billing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Monthly credit limits on a spending policy that covers advanced work in SharePoint</strong><br><small>Group</small><br><small class="controls__note">Beta API; the request body sets periodLimit and perUserLimit. Covers advanced work only; whether code generation is advanced work is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a given site</strong><br><small>Site</small><br><small class="controls__note">SharePoint sites only, not OneDrive. Managed by SharePoint administrators unless delegated to site admins. Does not change permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for code generation in Copilot in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for code generation on its own at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Nothing specific to code generation.** Microsoft Learn documents no setting that turns code generation on or off separately from Copilot in SharePoint at the time of writing (December 2026). The documented availability controls are site-level: Restricted Content Discovery and the site owner's **Site AI** settings panel (**Settings** > **Site AI**), which can hide the Copilot button on site pages for site visitors only.
- **Preview cmdlets retired.** The `Set-SPOTenant` parameters `KnowledgeAgentScope`, `KnowledgeAgentSelectedSitesList` and `KnowledgeAgentSelectedSitesListOperation` used during the preview are retiring; existing settings were honoured until November 1, 2026, after which Microsoft directs admins to Site AI settings and Restricted Content Discovery.
- **Spending policies govern advanced work only.** They decide who can spend Copilot Credits on advanced work in SharePoint and how much; they do not govern the everyday capabilities included with the licence. See /concepts/copilot-credits/ and /concepts/restricted-content-discovery/.

## Open questions

- Is code generation an everyday Copilot in SharePoint capability included with the Microsoft 365 Copilot licence, or advanced work billed in Copilot Credits? Watch the licensing section of the Get started with Copilot in SharePoint page.
- Where does generated code run, under whose permissions, and is the code itself kept anywhere a user or admin can inspect it?
- Can generated helper programs run again on a schedule, or only inside the chat session that created them?
- Are code-generation runs recorded in the unified audit log, and under which activity?
- Will Microsoft add a tenant or site setting for code generation separate from Copilot in SharePoint as a whole?

<!-- rationale
risk: Medium. Generated code now does work on SharePoint content for users, and Microsoft has not described where it runs or what it can touch; site-level and spending controls exist but none is specific to code generation.
cost: Variable. Copilot in SharePoint needs a Microsoft 365 Copilot licence and bills its advanced work in Copilot Credits through a spending policy; whether code generation counts as advanced work is not yet published.
impact: Medium. Copilot-licensed users who ask Copilot in SharePoint for reports or automation notice it, along with the site owners and content managers who rely on what it produces.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The feature's variable cost rating treats it as metered while the page says its billing classification has not been published. | Found: cost: "variable" ... whether code generation counts as advanced work is not yet published. | Fix: Set cost to "low". Replace the cost rationale with "Low. The known cost is administrator review and user guidance; Microsoft has not published whether code generation is included with the Microsoft 365 Copilot licence or billed as advanced work in Copilot Credits." Keep the conditional product-level billing explanation.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout, first bullet; controls / consistency: The governance checklist asks administrators to check automatic service inclusion, but no control row identifies that setting as the control it governs. | Found: check whether it includes Advanced work in SharePoint or has Allow new agents and services as they become available turned on. ... Monthly credit limits on a spending policy that covers advanced work in SharePoint | Fix: The first Before rollout checklist step's automatic-service-inclusion check has no corresponding control row. Remove "or has Allow new agents and services as they become available turned on" from that step; the explanation of automatic inclusion elsewhere can remain.
-->
