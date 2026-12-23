---
title: "SharePoint: AI-powered workflows that review content on triggers or schedules, with AI steps billed in Copilot Credits"
slug: "sharepoint-ai-powered-workflows"
roadmapId: 583886
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint users will build workflows in natural language, with AI steps that review library content and run on triggers or schedules. AI steps consume Copilot Credits, so check spending policies before the January CY2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "The roadmap item states that AI steps in workflows consume Copilot Credits. For Copilot in SharePoint, users need a Microsoft 365 Copilot licence, and advanced work needs a spending policy; a licence or rate specific to this feature is not yet published."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","copilot-credits","spending-policies","usage-based-billing","restricted-content-discovery","automation","triggers"]
sources:
  - title: "SharePoint: AI-powered workflows"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583886"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Automate workflows in a SharePoint document library"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["sharepoint-create-new-workflows-with-copilot-in-sharepoint","m365-copilot-copilot-in-sharepoint","copilot-credits","spending-policies","restricted-content-discovery"]
controls:
  - governs: "Who can spend Copilot Credits on advanced work in SharePoint, with monthly policy and per-user limits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Request body sets periodLimit and perUserLimit (beta). Covers advanced work in Copilot in SharePoint; not yet confirmed that AI steps in this feature bill under it."
  - governs: "Whether Copilot in SharePoint and AI actions appear on a site, and its content in organisation-wide Copilot discovery"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs Copilot licensing and SharePoint Advanced Management. Does not change permissions; propagation can take time on large sites."
confidence: "medium"
created: "2026-12-23"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:15:15"
changes:
  - date: "2026-12-23"
    note: "New briefing: AI-powered SharePoint workflows, with the Copilot in SharePoint spending policy and Restricted Content Discovery as the documented controls."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-23"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 66
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "485c9f65fb45b977f780204e50a0955f"
---

## What's changing

Microsoft plans to let SharePoint users build workflows by describing them in natural language, and to combine AI steps that analyse and reason over SharePoint content with existing workflow actions. The roadmap item states that workflows can run automatically from triggers or on schedules. Its example is a workflow that, when a new document is uploaded to a library, reviews it against business requirements, identifies potential issues and notifies the appropriate people.

Microsoft Learn does not describe this feature by name yet, so what follows about its behaviour is the roadmap's description. The nearest documentation is Copilot in SharePoint. Its [get-started page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) lists "Create simple rules, approvals, and deterministic workflows" among the capabilities included with the Microsoft 365 Copilot licence, and "Build multistep, complex AI workflows, such as skills in scheduled AI automations" among those that require Copilot Credits. Copilot in SharePoint can already set up library rules from a prompt: the [Automate workflows](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows) page lists triggers for a new, modified or deleted item, four actions (email, move, copy and set value) and up to 15 rules per list or library. AI reasoning steps and schedules are not on that page.

The roadmap lists the item as In development, targeted for January CY2027, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web. Microsoft has not stated whether it is on by default.

## Why it matters

This moves SharePoint automation from fixed rules to steps in which a model reads a document and decides what to flag, then tells people about it, with nobody reviewing each run. A review step that misreads a contract or invoice will do so every time the trigger fires, and site owners will field the questions from the people it notifies.

Spend is the other change. Because AI steps consume Copilot Credits, a workflow on a busy library turns document volume into credit consumption. Microsoft has not stated what happens on arrival, and no source says existing rules change. Expect, but confirm, that AI steps bill as advanced work in Copilot in SharePoint: for that, the get-started page says an admin action is required for most organisations before anyone can use advanced capabilities, which makes the spending policy the main control to settle before January.

## Risk assessment

**Data exposure**
- AI steps read library content and, in the roadmap's example, notify people about what they find. Confirm what a notification contains, and whether it can carry content to people who cannot open the document, before allowing workflows on libraries that hold HR, legal or finance material. Restricted Content Discovery keeps Copilot in SharePoint and AI actions off a site (row 2).

**Security & identity**
- The roadmap item does not say which account a triggered or scheduled workflow runs as, or what happens when its creator leaves. Confirm both before workflows are used on sites with broad membership.

**Autonomy & actions**
- Workflows run without a person present, on triggers or schedules. A step that misjudges a document repeats that judgement on every upload, so pilot on a low-stakes library and check its output before extending it.

**Change & support**
- For Copilot in SharePoint advanced work, the get-started page says usage-based features pause until the next month when the monthly credit limit is reached. Expect support requests if workflows stop mid-month; whether scheduled workflows pause the same way is an open question.

## Cost and licensing

**Licence.** The roadmap item names no licence. For Copilot in SharePoint, the [get-started page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) says users must have an active Microsoft 365 Copilot licence, and that everyday capabilities, including simple rules, approvals and deterministic workflows, are included with it. A licence requirement specific to AI-powered workflows is not yet published.

**Meter.** The roadmap item states that AI steps in workflows consume Copilot Credits (see [Copilot Credits](/concepts/copilot-credits/)). The get-started page says Copilot Credit consumption varies with the type and complexity of the task and the nature and volume of the content, and lists multistep AI workflows, such as skills in scheduled AI automations, among capabilities that require Copilot Credits. A credit rate for AI steps in this feature is not yet published. Users can prompt `/cost` in Copilot in SharePoint to see how many credits a task used.

**Limits.** Advanced work in Copilot in SharePoint needs a spending policy that selects **Advanced work in SharePoint**, with limits and alerts (row 1). The page says usage-based features pause until the next month when the monthly credit limit is reached, and that existing policies might include newly available services automatically if **Allow new agents and services as they become available** is on.

**Indirect costs.** Admin time to set and review spending policies, and site owners' time testing workflows before relying on them.

## Scope

- **Users:** the roadmap item says users can create workflows; it does not say which site permissions are needed.
- **Licences:** Copilot in SharePoint needs a Microsoft 365 Copilot licence; advanced work also needs a spending policy and available Copilot Credits.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it. The get-started page says GCC, GCC High, DoD, air-gapped clouds and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** Web.
- **Rollout:** In development, targeted for January CY2027. Copilot in SharePoint itself began rolling out to general availability on September 30, 2026, according to the get-started page.
- **Today's rule limits:** for Copilot in SharePoint rules, the Automate workflows page says encrypted files can't be analysed to run rules and files can only be processed in English.

## Governance guidance

### Before rollout
- Decide which groups may spend Copilot Credits on advanced work in SharePoint, and create a spending policy in the Microsoft 365 admin center that selects Advanced work in SharePoint with limits and alerts (row 1).
- Check each existing spending policy for the Allow new agents and services as they become available option, which can add newly available services to a policy automatically.
- Apply Restricted Content Discovery to sites whose content should be kept out of Copilot in SharePoint and AI actions while permissions are reviewed (row 2).
- Tell site owners and content managers that the roadmap targets January CY2027 and that AI steps consume Copilot Credits.

### At rollout
- Pilot AI workflows on one low-stakes library with a small group in the spending policy's access scope, and have them use /cost to record credits per run.
- Confirm, from the Learn page once published, which account workflows run as and what notifications contain before widening the policy's access scope.

### After rollout
- Compare Copilot Credit consumption with the policy's monthly limit and per-user limit, and adjust them in the policy or through Microsoft Graph (row 1).
- Review with site owners which workflows notify people outside a site's membership, and remove those that do not need to.
- Track requests from users who hit the monthly credit limit, and decide whether to raise limits or narrow the access scope.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can spend Copilot Credits on advanced work in SharePoint, with monthly policy and per-user limits</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets periodLimit and perUserLimit (beta). Covers advanced work in Copilot in SharePoint; not yet confirmed that AI steps in this feature bill under it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site, and its content in organisation-wide Copilot discovery</strong><br><small>Site</small><br><small class="controls__note">Needs Copilot licensing and SharePoint Advanced Management. Does not change permissions; propagation can take time on large sites.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Spending policy (row 1)** governs advanced work in Copilot in SharePoint. Microsoft has not stated that AI steps in this feature bill under **Advanced work in SharePoint**; confirm when the feature's documentation is published. The Graph call is beta: the reference says beta APIs are subject to change and not supported in production, and the call needs the CopilotCostManagement-Policy.ReadWrite.All permission.
- **Restricted Content Discovery (row 2)** is a site-level setting. By default only SharePoint administrators can manage it; `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` lets site administrators manage it for their sites. It does not change permissions, and the page describes it as a temporary governance control. It needs Copilot licensing and SharePoint Advanced Management.
- **Availability.** The get-started page says the preview PowerShell controls (`KnowledgeAgentScope` and related parameters) are retiring, with existing settings honoured until November 1, 2026; after that, availability is managed with Site AI settings and Restricted Content Discovery. In **Settings > Site AI**, site owners choose which agent opens from the header, hide the Copilot button for site visitors only and enable advanced document processing for the site.

## Open questions

- Will AI steps bill under the Advanced work in SharePoint service in spending policies, and at what credit rate per step or per document? Watch the Get started with Copilot in SharePoint page.
- Will there be a tenant or site setting that turns AI workflows off separately from Copilot in SharePoint as a whole? Watch Message center.
- Which account does a triggered or scheduled workflow run as, and does it keep running after its creator loses their licence or leaves?
- Do scheduled workflows pause when the creator's monthly credit limit is reached, as other advanced work does?
- Can an AI step's notification include document content for recipients who cannot open the document?

<!-- rationale
risk: Medium. Workflows act on SharePoint content without a person present and notify people, but spend for Copilot in SharePoint advanced work needs a spending policy and Restricted Content Discovery keeps AI actions off chosen sites.
cost: Variable. The roadmap item states that AI steps consume Copilot Credits; no credit rate for these steps is published yet.
impact: Medium. Site owners and content managers who build workflows notice first, along with the people the workflows notify.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: Spending policy; Why it matters; Open questions / absence: Microsoft has not stated that AI workflows fall under Advanced work in SharePoint spending policies. | Found: Requires Copilot Credits ... Build multistep, complex AI workflows, such as skills in scheduled AI automations ... Under Agents and services, select Advanced work in SharePoint. | Fix: Replace the prose billing-coverage caveats with: 'Copilot in SharePoint advanced work, including multistep complex AI workflows such as skills in scheduled AI automations, uses spending policies with Advanced work in SharePoint selected.' In the first open question retain only: 'What credit rate applies per AI step or per document? Watch the Get started with Copilot in SharePoint page.' | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Rollout; What's changing / date: The get-started page gives September 30, 2026 as the start of Copilot in SharePoint general-availability rollout. | Found: Copilot in SharePoint is currently in public preview. General availability begins rolling out on September 30, 2026. Capabilities might appear in your tenant after that date as the rollout progresses. | Fix: Replace the Scope rollout sentence with: 'The get-started page still labels Copilot in SharePoint public preview, while also stating that general availability begins rolling out on September 30, 2026; its documented behaviour and licensing should be read with that qualification.' | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The spending-policy path runs through Copilot, Cost management, Add spending policy, Access scope, Agents and services, Advanced work in SharePoint, and Limits and alerts. | Found: Under Access scope, choose whether the policy applies to all users or to specific security groups. ... Under Agents and services, select Advanced work in SharePoint. ... Set Limits and alerts for the policy | Fix: Keep the path supported by the SharePoint page, but add: 'The general spending-policy guide additionally selects Configuration before Add spending policy and Identity as the scope.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits, which gives those steps. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[0].note; Governance controls table / applicability: The correctly documented spending-policy row says coverage of this feature's AI steps is not yet confirmed. | Found: Build multistep, complex AI workflows, such as skills in scheduled AI automations ... Under Agents and services, select Advanced work in SharePoint. | Fix: Replace 'not yet confirmed that AI steps in this feature bill under it' with 'covers advanced work, including multistep complex AI workflows such as skills in scheduled AI automations'. The general control's documented reach includes that workflow class. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
-->
