---
title: "Microsoft Purview Data Map: advanced resource sets and pattern rules for grouping data-lake files"
slug: "microsoft-purview-data-catalog-advanced-resource-sets"
roadmapId: 554935
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview data governance accounts can compute size and partition counts for resource sets and group files by custom pattern rules. It is off by default, billed per use on Azure, and changes nothing until a Data Curator turns it on."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Classic Purview data governance is priced on a subscription-based pay-as-you-go model, and the Data Map pricing page lists advanced resource sets as a direct cost dimension. Microsoft says pricing is consistent with existing classic data governance rates."
audiences: ["service-owner","finops","compliance"]
tags: ["purview","data-governance","purview-data-map","azure-storage","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap item 554935"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554935"
    kind: "roadmap"
  - title: "Understanding resource sets"
    url: "https://learn.microsoft.com/purview/data-map-resource-sets"
    kind: "learn"
  - title: "Create resource set pattern rules"
    url: "https://learn.microsoft.com/purview/data-map-resource-set-pattern-rules"
    kind: "learn"
  - title: "Pricing for the Microsoft Purview Data Map"
    url: "https://learn.microsoft.com/purview/data-gov-classic-pricing-data-map"
    kind: "learn"
  - title: "Overview of pricing for classic data governance solutions in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/data-gov-classic-pricing"
    kind: "learn"
  - title: "Resource Set Rules - Create Or Update Resource Set Rule"
    url: "https://learn.microsoft.com/rest/api/purview/accountdataplane/resource-set-rules/create-or-update-resource-set-rule"
    kind: "docs"
videos: []
related: []
controls:
  - governs: "Whether advanced resource sets (enrichment and pattern rules) are on for the Purview account"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Account > Advanced Resources Sets"
      docs: "https://learn.microsoft.com/purview/data-map-resource-sets"
    api:
      kind: "rest"
      call: "PUT {endpoint}/resourceSetRuleConfigs/defaultResourceSetRuleConfig?api-version=2019-11-01-preview"
      docs: "https://learn.microsoft.com/rest/api/purview/accountdataplane/resource-set-rules/create-or-update-resource-set-rule"
    note: "Portal: Data Curator role at root collection. The request body sets advancedResourceSet (resourceSetProcessing: Default or Advanced). Preview API version."
  - governs: "How scanned files in a storage account folder are grouped into resource sets (pattern rules)"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Map > Source management > Pattern rules > New"
      docs: "https://learn.microsoft.com/purview/data-map-resource-set-pattern-rules"
    api:
      kind: "rest"
      call: "PUT {endpoint}/resourceSetRuleConfigs/defaultResourceSetRuleConfig?api-version=2019-11-01-preview"
      docs: "https://learn.microsoft.com/rest/api/purview/accountdataplane/resource-set-rules/create-or-update-resource-set-rule"
    note: "The request body sets pathPatternConfig; its scopedRules carry bindingUrl and rules with qualifiedName, displayName and isResourceSet. Requires advanced resource sets on."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-04-09T23:15:51"
changes:
  - date: "2026-11-29"
    note: "New briefing: advanced resource sets and pattern rules in the Purview Data Map, with the toggle, pattern rule path, preview REST call, billing basis and the data governance retirement timeline."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 60
  unconfirmed: 1
  contradicted: 2
  attempts: 0
  hash: "2d522ded057b05375b95ea161281cd75"
---

## What's changing

Advanced resource sets let a Microsoft Purview data governance account enrich resource sets (single catalog entries that stand for many files with the same schema in storage) and let administrators write pattern rules that decide how scanned files are grouped. When the setting is on, Purview computes a sample file path, a partition count and the total size of the files behind each resource set, and shows them on the asset details page.

Pattern rules override Purview's built-in grouping, which matches path segments such as GUIDs, numbers, dates and language codes. A rule is scoped to a storage account and folder path and gives a qualified name built from text and replacers, an optional display name, and a **Do not group as resource set** option. Rules are supported for Azure Data Lake Storage Gen2, Azure Blob Storage, Azure Files and Amazon S3, and the advanced resource set feature must be on before rules can be created. New scans apply a rule during ingestion; existing catalog assets are updated by a background process that can take up to a few hours.

The roadmap item lists the feature as Launched, General Availability, with a target of April CY2026, for the Worldwide cloud on the web. Microsoft Learn says the capability is "now rolling out" and available to all customers in Microsoft Purview Unified Catalog. Every Learn page for the feature also carries Microsoft's retirement notice for Purview data governance: new data governance accounts can no longer be created, and existing capabilities stay in maintenance mode through November 12, 2027, as Microsoft consolidates data governance in Microsoft Fabric.

## Why it matters

For an organisation that scans large data lakes into Purview, poor grouping is a catalog quality problem: thousands of partition files appear as separate assets, or unrelated files are merged. Pattern rules fix that at the source, and the partition count and size give data owners a view of how large each logical table is. The cost is a new consumption charge on the Azure subscription that pays for the Purview account, which grows with the number and size of resource sets, plus slower insights (twice a day) and schema updates that can take up to 12 hours.

If nobody acts, nothing changes in new accounts: Microsoft documents the feature as off by default there, and only a Data Curator at the root collection can turn it on. The bigger decision is timing. Because Purview data governance is in maintenance mode through November 12, 2027, effort spent writing pattern rules now should be weighed against the move to Microsoft Fabric.

## Risk assessment

**Data exposure**
- No new data source is read. The feature works on metadata from scans already configured; grouping changes what one catalog entry represents, so a resource set's schema and classifications come from a sample of its files, which applies to basic resource sets too.

**Security & identity**
- The account-level setting is managed only by users with the Data Curator role at the root collection. Review who holds that role before the setting is turned on.

**Autonomy & actions**
- With the feature on, scans can delete resource set assets; with it off, resource set assets are deleted only manually or through the API. Plan for scans removing resource set assets once it is enabled.

**Change & support**
- Asset and classification insights update twice a day while the feature is on, and schema updates can take up to 12 hours. Data stewards who rely on insights will see slower refreshes.
- A badly scoped pattern rule can regroup or split many assets; rules in a more specific folder scope take priority, then rule order within a scope.

## Cost and licensing

**Licence.** Classic Purview data governance is priced on a subscription-based pay-as-you-go model (Overview of pricing for classic data governance solutions). The resource sets page says pricing for advanced resource sets is consistent with existing rates for classic data governance.

**Meter.** The Data Map pricing page names advanced resource sets as one of three direct cost dimensions. Billing is based on the compute used by the offline tier to aggregate resource set information and depends on the size and number of resource sets in the catalog. The page refers to the Microsoft Purview (formerly Azure Purview) pricing page for specific prices.

**Avoiding the charge.** When the feature is not enabled, the catalog still holds resource set assets without the aggregated properties, and no "Resource Set" meter is billed. The Data Map pricing page documents no spending limit for this meter at the time of writing (November 2026); the classic pricing overview points to Azure Cost Management budgets and alerts for monitoring spend.

**Indirect costs.** Admin time to design and test pattern rules, and rescans of data lake sources after rules change.

## Scope

- **Who:** Purview data governance accounts in Unified Catalog that scan Azure Data Lake Storage Gen2, Azure Blob Storage, Azure Files or Amazon S3. Resource set detection also covers ADLS Gen1, but pattern rules are listed only for the four sources above.
- **Roles:** Data Curator at the root collection manages the Advanced Resource Sets setting.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** Web.
- **Rollout:** after the setting is turned on, enrichments apply to newly ingested assets and can take up to 12 hours; Microsoft recommends waiting an hour before scanning new data lake data.
- **Out of scope:** Microsoft Purview data security and compliance solutions, which the retirement notice says are not affected.

## Governance guidance

### Before rollout
- Decide which Purview accounts scan data lakes whose grouping or partition counts matter enough to justify the meter, given maintenance mode through November 12, 2027.
- Check who holds Data Curator at the root collection, since that role controls the Advanced Resources Sets setting.
- Estimate the charge with the owner of the Azure subscription that pays for the Purview account, using the Microsoft Purview pricing page.
- Tell users of asset and classification insights that refreshes drop to twice a day once the feature is on.

### At rollout
- Turn on Advanced Resources Sets under Settings > Account, then wait an hour before scanning new data lake data.
- Create pattern rules under Data Map > Source management > Pattern rules, starting with one storage account and a narrow folder path.
- Allow up to 12 hours for enrichments and schema updates before judging the result.

### After rollout
- Check resource set asset details pages for the sample path, partition count and total size.
- Track Purview charges on the paying Azure subscription, since billing grows with the number and size of resource sets.
- Record each pattern rule's scope, qualified name and display name alongside your data-lake folder conventions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether advanced resource sets (enrichment and pattern rules) are on for the Purview account</strong><br><small class="controls__note">Portal: Data Curator role at root collection. The request body sets advancedResourceSet (resourceSetProcessing: Default or Advanced). Preview API version.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Account › Advanced Resources Sets <a href="https://learn.microsoft.com/purview/data-map-resource-sets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PUT {endpoint}/resourceSetRuleConfigs/defaultResourceSetRuleConfig?api-version=2019-11-01-preview</code> <a href="https://learn.microsoft.com/rest/api/purview/accountdataplane/resource-set-rules/create-or-update-resource-set-rule" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How scanned files in a storage account folder are grouped into resource sets (pattern rules)</strong><br><small class="controls__note">The request body sets pathPatternConfig; its scopedRules carry bindingUrl and rules with qualifiedName, displayName and isResourceSet. Requires advanced resource sets on.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Map › Source management › Pattern rules › New <a href="https://learn.microsoft.com/purview/data-map-resource-set-pattern-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PUT {endpoint}/resourceSetRuleConfigs/defaultResourceSetRuleConfig?api-version=2019-11-01-preview</code> <a href="https://learn.microsoft.com/rest/api/purview/accountdataplane/resource-set-rules/create-or-update-resource-set-rule" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows use the same preview REST operation: its request body carries both the account's advanced resource set property and its path pattern rules. Pattern rules cannot be created until the advanced resource set setting is on. The Data Curator role at the root collection is the role Microsoft names for the setting; the pattern rules page names no role for creating rules.

## Open questions

- Which Purview role is needed to create and edit pattern rules? Watch the pattern rules page on Microsoft Learn.
- What happens to the advanced resource set setting and pattern rules when data governance moves to Microsoft Fabric? Watch the Microsoft Purview data governance retirement announcement.
- Are resource sets ingested before the setting was turned on enriched without a full rescan? Watch the Understanding resource sets page.

<!-- rationale
risk: Low. The feature is off by default in new Purview accounts and only changes how scanned file metadata is grouped and enriched in the catalog; it reads no new data sources.
cost: Variable. Once on, Microsoft bills advanced resource sets on the Azure pay-as-you-go model, based on the compute used to aggregate resource set information, which grows with the size and number of resource sets.
impact: Low. Data governance administrators and data curators notice grouped assets and new properties; asset and classification insights also refresh twice a day once it is on.
-->

<!-- verifier-findings (2026-11-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: Advanced resource sets read no new data sources. | Found: Searched: 'Purview advanced resource sets aggregation metadata scans data source reads enrichment existing assets rescan'; opened Understanding resource sets and pattern rules; read glossary and scans/ingestion excerpts. They describe metadata aggregation, not an explicit no-new-source guarantee. | Fix: Remove 'No new data source is read.' and 'it reads no new data sources' from the risk bullet and rationale. Retain the documented statement that advanced resource sets compute extra aggregations on metadata.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; summary; Why it matters; rationale: risk / default: Advanced resource sets require administrator enablement and are off by default, with the body specifying new accounts. | Found: Advanced resource sets are off by default in all new Microsoft Purview instances. Only users with the Data Curator role at root collection can manage Advanced Resource Sets settings. | Fix: Replace the summary's second sentence with: 'It is off by default in new Purview instances and billed per use on Azure; a Data Curator at the root collection manages the setting.' The source does not establish the current setting in existing instances. | Source: https://learn.microsoft.com/purview/data-map-resource-sets
- [supported, minor] controls[1].ui; Governance guidance: At rollout; rendered controls table / admin-path: Pattern rule creation starts at Microsoft Purview portal > Data Map > Source management > Pattern rules > New. | Found: Go to Data Map and select Source management, select Pattern rules, then select New to create a new rule set. ... To enter a rule for a configuration scope, select + New Rule. | Fix: Extend controls[1].ui.path to 'Data Map > Source management > Pattern rules > New > + New Rule'. The existing path reaches the correct rule-set creation screen but stops before entering a rule; the intervening storage account and folder scope fields are filled in on that screen. | Source: https://learn.microsoft.com/purview/data-map-resource-set-pattern-rules
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: Classic data governance and advanced resource sets use consumption-based pay-as-you-go pricing. | Found: While the pricing for classic data governance solutions in Microsoft Purview is on a subscription-based Pay-As-You-Go model | Fix: Keep the consumption model, but add to Cost and licensing: 'Microsoft's data governance billing FAQ gives a conflicting statement: "The advanced resource set isn't offered as part of Microsoft Purview, so the meter is ineffective." Confirm which billing statement applies to your account before budgeting.' Cite https://learn.microsoft.com/purview/data-governance-billing-faq alongside the existing feature and classic pricing pages. | Source: https://learn.microsoft.com/purview/data-gov-classic-pricing
- [supported, minor] Risk assessment: Data exposure; rationale: risk / behaviour: Advanced resource set enrichment operates through aggregations on metadata from ingested scans. | Found: Advanced resource sets ... when enabled, enrich resource set assets by computing extra aggregations on the metadata to provide information such as partition counts, total size, and schema counts. | Fix: Add https://learn.microsoft.com/purview/data-governance-glossary to sources for the metadata-aggregation statement. | Source: https://learn.microsoft.com/purview/data-governance-glossary
- [supported, minor] Why it matters; Governance guidance: Before rollout and After rollout / cost: Purview charges are viewed on the Azure subscription tied to the Purview account. | Found: Costs can be viewed from January 6, 2025, in the Cost management section of the subscription tied to your Microsoft Purview tenant | Fix: Add https://learn.microsoft.com/purview/data-governance-billing-faq to sources for the subscription cost-reporting statement; also carry the conflicting advanced-resource-set statement as specified in the licensing finding. | Source: https://learn.microsoft.com/purview/data-governance-billing-faq
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist tells readers to review root Data Curator assignments, but no controls row describes role-assignment review. | Found: Check who holds Data Curator at the root collection ... Controls rows: Whether advanced resource sets ... are on; How scanned files ... are grouped | Fix: Remove the checklist bullet 'Check who holds Data Curator at the root collection, since that role controls the Advanced Resources Sets setting.' The documented role requirement remains in the existing setting row and Scope.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist tells readers to track subscription charges, but no controls row describes cost monitoring. | Found: Track Purview charges on the paying Azure subscription ... Controls rows: Whether advanced resource sets ... are on; How scanned files ... are grouped | Fix: Remove the checklist bullet 'Track Purview charges on the paying Azure subscription, since billing grows with the number and size of resource sets.' Retain the billing basis in Cost and licensing.
-->
