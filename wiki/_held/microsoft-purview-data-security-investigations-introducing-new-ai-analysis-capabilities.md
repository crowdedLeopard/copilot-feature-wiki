---
title: "Microsoft Purview Data Security Investigations: investigation context for AI, Search with AI and refined vector search and categorisation"
slug: "microsoft-purview-data-security-investigations-introducing-new-ai-analysis-capabilities"
roadmapId: 518228
topic: "governance"
products: ["Microsoft Purview"]
summary: "Investigators in Data Security Investigations can add AI context to an investigation and ask natural-language questions with Search with AI (preview). Each AI run draws pay-as-you-go compute units, so admins should review who can run them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft's billing page says Data Security Investigations is billed on stored data and the compute capacity for AI analysis, not on a dedicated plan or licence, through pay-as-you-go storage and compute unit meters."
audiences: ["security","compliance","finops"]
tags: ["data-security-investigations","purview","ai","pay-as-you-go","role-groups","data-residency"]
sources:
  - title: "Microsoft 365 Roadmap 518228"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518228"
    kind: "roadmap"
  - title: "Use AI analysis in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-ai-analysis"
    kind: "learn"
  - title: "Create an investigation in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-investigation"
    kind: "learn"
  - title: "Billing in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    kind: "learn"
  - title: "Assign permissions in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    kind: "learn"
  - title: "Who can open investigations and run AI analysis, including categorisation and vector search (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-security-investigations-ai-analysis-enhancements","microsoft-purview-data-security-investigations-introducing-new-custom-examination","microsoft-purview-data-security-investigations-role-based-access-simplification","microsoft-purview-data-security-investigations-introducing-ocr-support","role-groups"]
controls:
  - governs: "Who can open investigations and run AI analysis, including categorisation and vector search"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Role groups > role group > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Data Security Investigations Admins, Investigators and Reviewers role groups. Compliance Administrator, Organization Management, Data Security Management and Insider Risk Management also include its roles."
  - governs: "Whether AI capacity is set up and where AI analysis is processed"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Setup tasks > Set up AI capacity > AI analysis data processing location"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    api: null
    note: "Requires the Data Security Investigations Admins role group; setup also lists Global Administrator and resource group Owner or Contributor as prerequisites."
  - governs: "Storage and compute unit spend per investigation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Usage dashboard"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    api: null
    note: "Viewable only with the Data Security Investigations Admin role; billing data can take up to 48 hours to show."
  - governs: "Separate switch for Search with AI (preview)"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn describes Ask AI (preview) as a mode the investigator selects; access otherwise follows the role groups above."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-03T00:15:51"
changes:
  - date: "2026-11-30"
    note: "New briefing: investigation context for AI, Search with AI (preview), compute unit billing and role group controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 93 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 93
  confirmed: 86
  unconfirmed: 3
  contradicted: 4
  attempts: 1
  hash: "eda49b86cd351f44f0c95bf190dfab71"
---

## What's changing

Data Security Investigations (the Microsoft Purview tool for gathering content involved in a data security incident into an investigation and analysing it with AI) gains new ways to steer and query that AI. The roadmap item lists three: context an investigator adds to an investigation to focus the results, improvements to vector search relevance and content categorisation, and a new AI-powered search that takes natural-language questions and searches keywords, metadata and embeddings.

**Investigation context.** Microsoft Learn describes an **Additional context for AI** field on the **Create an investigation** dialog. Any AI-related analysis in the investigation includes that context, and context-related categories are added to AI-suggested categories and risk examinations. Context can be added or edited at any time, but categorisation and risk examinations must be rerun after a change, and every change to the context statement is recorded as an extended property of the investigation.

**Search with AI (preview).** On an investigation's **Analysis** tab, an investigator selects **Ask AI (preview)** mode and types a question or keywords. Results include matching items and a high-level summary with citations to specific items and a relevance score for each. Learn says it now includes item metadata such as file type, size and version. Alongside it, **Standard** mode runs vector search, which scores each result High, Medium or Low for relevance, and categorisation offers **Standard** and **Advanced** processing. Learn does not say which of these behaviours are the improvements the roadmap item refers to.

The roadmap item is **Launched**, with a preview date of November CY2025 and a general availability target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web. Learn still labels Search with AI as preview.

## Why it matters

These tools make content inside an investigation quicker to find, and they also make AI spend easier to incur. Search with AI writes a high-level summary of the items a question returns, so whoever can open the investigation can read a digest of sensitive mail, files and chats without going through each item. Context changes are not free: each edit requires categorisation and risk examinations to be rerun, and categorisation can use a significant number of compute units even on small scopes.

Nothing reaches ordinary users. Investigators choose whether to add context and whether to use Ask AI mode; Microsoft Learn documents no admin setting for either at the time of writing (November 2026). In a tenant where Data Security Investigations has not been set up, the tools cannot be used, because billing has to be configured first.

## Risk assessment

**Data exposure**
- Search with AI returns an AI-written summary with citations across the investigation's items. Access is governed by the Data Security Investigations role groups (see the controls table); check who holds the Reviewers role, which can run vector search, categorisation and examination.
- AI processing runs on GPU resources in Azure datacentres in a location chosen when AI capacity is set up (Australia/New Zealand, Europe, United Kingdom or United States), and admins can opt in to processing anywhere in the world. Microsoft recommends the anywhere option, which matters where an investigation holds data under residency commitments.

**Security & identity**
- No new identity: the tools run inside the investigation under the investigator's Purview role. Compliance Administrator and Organization Management include the Data Security Investigation Admin role, so their members get access without a dedicated assignment.

**Autonomy & actions**
- No change: the new tools return results and summaries. From Search with AI results, the investigator chooses whether to examine, categorise or add items to the mitigation plan.

**Change & support**
- Search with AI is labelled preview on Microsoft Learn, so its behaviour may change. Categorisation results depend on relevance thresholds and can change when categories are updated; Learn advises examination where every item must be analysed.

## Cost and licensing

**Licence.** Microsoft's billing page says Data Security Investigations billing is based on stored data and the computing capacity for AI analysis, and is not based on a dedicated enterprise plan or licence.

**Meters.** Two pay-as-you-go meters apply, billed through an Azure subscription in the same tenant: a storage meter charged per gigabyte (GB) per month for data in all investigations, and Data Security Investigations Compute Units for AI analysis, where you pay only for the compute units you use. The billing page points to Microsoft Purview pricing on azure.microsoft.com for storage rates.

**What the new tools draw.**
- Categorisation: compute units in proportion to the number of categories selected; adding categories later charges only for the new ones.
- Context: changing it means rerunning categorisation and risk examinations, which consumes compute units again.
- Vector search: the AI analysis page says vector search queries add no extra compute unit costs, while the billing page's usage dashboard reports an **Interactive AI** process for storage and compute supporting semantic search and AI-suggested categories.
- Search with AI (preview): its compute unit cost is not yet published.

**Spend visibility.** The **Usage dashboard** shows storage and compute units per investigation and process; data can take up to 48 hours to appear. Microsoft recommends Azure budgets and alerts on the Data Security Investigations resource group. Cancelling a running job still bills compute units consumed before cancellation.

## Scope

- **Who**: members of the Data Security Investigations Admins, Investigators and Reviewers role groups, and of Compliance Administrator, Organization Management, Data Security Management and Insider Risk Management, which include Data Security Investigations roles. The Contributor role excludes AI job execution.
- **Prerequisites**: storage meter and AI capacity billing configured, which needs an Azure subscription and resource group in the same tenant; **Add to scope** must complete before categorisation, vector search or Search with AI can run.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Platform**: web, in the Microsoft Purview portal.
- **Status**: Launched; Search with AI is preview on Learn.

## Governance guidance

### Before rollout
- Review membership of the Data Security Investigations Admins, Investigators and Reviewers role groups, and of Compliance Administrator and Organization Management, which carry Data Security Investigation Admin.
- Confirm the AI analysis data processing location chosen in **Set up AI capacity**, and whether processing anywhere was opted in, against residency commitments.
- Create Azure budgets and alerts on the resource group linked to Data Security Investigations, as the billing page recommends.

### At rollout
- Brief investigators that editing an investigation's context requires rerunning categorisation and risk examinations, which consumes compute units.
- Tell investigators that Search with AI is preview and that its summaries cite items to be checked before findings are reported.
- Ask investigators to add categories incrementally rather than selecting all at once.

### After rollout
- Check the **Usage dashboard** for Interactive AI and Categorization compute units per investigation.
- Delete completed investigations to stop storage charges, after exporting what must be kept.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open investigations and run AI analysis, including categorisation and vector search</strong><br><small>Tenant</small><br><small class="controls__note">Data Security Investigations Admins, Investigators and Reviewers role groups. Compliance Administrator, Organization Management, Data Security Management and Insider Risk Management also include its roles.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Role groups › role group › Edit › Choose users <a href="https://learn.microsoft.com/purview/data-security-investigations-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI capacity is set up and where AI analysis is processed</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Data Security Investigations Admins role group; setup also lists Global Administrator and resource group Owner or Contributor as prerequisites.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Setup tasks › Set up AI capacity › AI analysis data processing location <a href="https://learn.microsoft.com/purview/data-security-investigations-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Storage and compute unit spend per investigation</strong><br><small>Tenant</small><br><small class="controls__note">Viewable only with the Data Security Investigations Admin role; billing data can take up to 48 hours to show.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Usage dashboard <a href="https://learn.microsoft.com/purview/data-security-investigations-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Search with AI (preview)</strong><br><small>Tenant</small><br><small class="controls__note">Learn describes Ask AI (preview) as a mode the investigator selects; access otherwise follows the role groups above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Access to the new tools follows the Data Security Investigations role groups; the permissions page lists vector search, categorisation and examination for all three groups but does not list Search with AI or adding context as separate actions. Role group changes can take up to 30 minutes to apply. The Usage dashboard is limited to the Data Security Investigations Admin role. Microsoft Learn documents no PowerShell or Graph operation for AI capacity or usage at the time of writing (November 2026). Microsoft recommends Azure budgets and alerts on the linked resource group for spend.

## Open questions

- Which roles can use Search with AI (preview) and add investigation context, given the permissions table does not list them? Watch the Data Security Investigations permissions page.
- How many compute units does a Search with AI query consume, and does it appear under Interactive AI on the Usage dashboard? Watch the billing page.
- Is vector search billed or not, given the AI analysis page and the billing page describe it differently?
- When will Search with AI leave preview, and will its behaviour or billing change then? Watch Message center and the AI analysis page.
- Will Microsoft add an admin setting to turn off Search with AI separately from other AI analysis?

<!-- rationale
risk: Medium. The AI tools summarise and surface content already gathered into an investigation, and every holder of a Data Security Investigations role, Reviewers included, can run categorisation and vector search.
cost: Variable. AI analysis is billed through Data Security Investigations Compute Units and a storage meter, both pay-as-you-go through an Azure subscription; changing context means rerunning categorisation and examinations.
impact: Low. Only members of the Data Security Investigations role groups, and the Purview role groups that include its roles, see or use these tools.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary / cost: Each AI run draws pay-as-you-go compute units. | Found: Vector search queries don't add any extra compute unit related capacity costs because the system already processes these scoped items. | Fix: Replace 'Each AI run draws pay-as-you-go compute units' with 'Categorisation and examination consume pay-as-you-go compute units'. The AI analysis page explicitly excludes additional vector-query compute costs and publishes no per-query charge for Search with AI. | Source: https://learn.microsoft.com/purview/data-security-investigations-ai-analysis
- [unsupported, blocker] Why it matters / role: Anyone who can open an investigation can read its Search with AI digest. | Found: Searched: Data Security Investigations Search with AI permissions identity runs investigator context admin switch. Read permissions, investigation and AI analysis pages; none states that every user able to open an investigation can read Search with AI summaries. | Fix: Replace 'so whoever can open the investigation can read a digest of sensitive mail, files and chats without going through each item' with 'so its summary can surface sensitive content without the investigator reading each returned item'. Do not equate investigation access with permission to use or read Search with AI.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The tools introduce no new identity. | Found: Searched: Data Security Investigations Search with AI permissions identity runs investigator context admin switch. Read permissions, AI analysis, investigation and billing; these describe access roles, not the execution identity of the AI backend. | Fix: Replace 'No new identity: the tools run inside the investigation under the investigator's Purview role' with 'Access to Data Security Investigations capabilities is controlled through Purview permissions'. The permissions page establishes access, not an execution-identity mechanism.
- [unsupported, major] Risk assessment: Security & identity / behaviour: AI tools execute under the investigator's Purview role. | Found: Searched: Data Security Investigations Search with AI permissions identity runs investigator context admin switch. Read permissions, AI analysis, investigation and billing; access permissions and the signed-in user are described, but the backend execution identity is not. | Fix: Replace 'No new identity: the tools run inside the investigation under the investigator's Purview role' with 'Access to Data Security Investigations capabilities is controlled through Purview permissions'. Do not infer backend execution identity from access permissions.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] rationale: risk / role: Every holder of a Data Security Investigations role can run categorisation and vector search. | Found: Members with the Data Security Investigation Contributor role can create and manage investigations they own or are members of. This role doesn't include access to data storage, AI job execution, or the Pay-as-you-go usage dashboard. | Fix: Replace 'every holder of a Data Security Investigations role, Reviewers included, can run categorisation and vector search' with 'members of the Data Security Investigations Admins, Investigators and Reviewers role groups can run categorisation and vector search'. Contributor-only access does not permit AI execution. | Source: https://learn.microsoft.com/purview/data-security-investigations-permissions
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist directs readers to create Azure budgets and alerts, but the controls table omits that control. | Found: Create Azure budgets and alerts on the resource group linked to Data Security Investigations; the table covers role membership, AI capacity, usage reporting and the absence of a Search with AI switch. | Fix: Remove the checklist bullet 'Create Azure budgets and alerts on the resource group linked to Data Security Investigations, as the billing page recommends'. The documented recommendation already remains in Cost and licensing and Governance controls; do not add an unverified row.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist directs readers to delete investigations, but the controls table omits that control. | Found: Delete completed investigations to stop storage charges, after exporting what must be kept; the four control rows contain no investigation-deletion control. | Fix: Remove the checklist bullet 'Delete completed investigations to stop storage charges, after exporting what must be kept'. No deletion control row is present; do not add an unverified row.
-->
