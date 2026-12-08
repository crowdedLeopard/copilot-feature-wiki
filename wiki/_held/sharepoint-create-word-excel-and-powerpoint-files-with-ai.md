---
title: "SharePoint: Copilot in SharePoint creates Word, Excel and PowerPoint files from site content"
slug: "sharepoint-create-word-excel-and-powerpoint-files-with-ai"
roadmapId: 560337
topic: "modern-work"
products: ["SharePoint"]
summary: "Users with a Microsoft 365 Copilot licence can ask Copilot in SharePoint to create Word, Excel or PowerPoint files from SharePoint content, with no opt-in step. Check site restrictions and any spending policy that covers advanced work."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "June CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Creating Word, Excel or PowerPoint files is listed as included with the Microsoft 365 Copilot licence. Creating and editing files at scale is advanced work that needs usage-based billing and consumes Copilot Credits."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","word","excel","powerpoint","m365-copilot","copilot-credits","spending-policies","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 560337"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560337"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","restricted-content-discovery","sharepoint-html-pages","sharepoint-plan-and-create-pages-with-ai","sharepoint-create-charts-on-pages-with-ai"]
controls:
  - governs: "Which users have Copilot in SharePoint, including Office file creation (Microsoft 365 Copilot licence)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License or User Administrator. The Microsoft 365 Copilot licence is the prerequisite for everyday Copilot in SharePoint capabilities."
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
    note: "Does not change permissions. Needs a Copilot licence and SharePoint Advanced Management. SharePoint administrators only, by default."
  - governs: "Monthly Copilot Credit limits for advanced work in SharePoint, including file creation at scale"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta API. The request body sets periodLimit and perUserLimit. Usage-based features pause until the next month when the limit is reached."
  - governs: "Tenant-wide switch for Copilot in SharePoint, or for its file creation alone, after November 1, 2026"
    scope: "tenant"
    ui: null
    api: null
    note: "Preview Set-SPOTenant KnowledgeAgentScope settings remained in effect until November 1, 2026; Microsoft now points to Site AI settings and Restricted Content Discovery."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-12-08"
    note: "New briefing: Office file creation in Copilot in SharePoint, included with the Microsoft 365 Copilot licence, with licence, site and spending controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "6c6c73574646275609869513ce5133cf"
---

## What's changing

Copilot in SharePoint can create a Word document, Excel workbook or PowerPoint presentation from information a user has gathered in SharePoint. The roadmap item describes it as asking AI in SharePoint to create the file; Microsoft's [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page lists "Create HTML, Word, Excel, or PowerPoint files" among the capabilities included with the Microsoft 365 Copilot licence. Microsoft Learn has no page of its own for this capability at the time of writing (December 2026), so how the file is built, named and stored is not described.

The same page states that everyday Copilot in SharePoint capabilities are included with the licence "and no opt-in step is required", so licensed users get file creation without an admin action. Creating and editing files at scale is listed separately as advanced work, which consumes Copilot Credits; users with credits are asked to confirm before Copilot moves into it.

The roadmap record shows the item as **Launched**, with preview in June CY2026 and general availability targeted for December CY2026, through Targeted Release and General Availability, on the web, in the Worldwide (Standard Multi-Tenant) cloud. The Learn page says Copilot in SharePoint is "currently in public preview" and that general availability begins rolling out on September 30, 2026. The two sources give different dates; the capability may already be in tenants.

## Why it matters

Any Microsoft 365 Copilot user can now turn SharePoint content into a new Office file that can be saved, shared and forwarded, so oversharing on a site becomes easier to repackage. Nothing has to be switched on: if nobody acts, licensed users get the capability as Copilot in SharePoint reaches the tenant.

The tenant-wide PowerShell opt-in and opt-out used in preview stopped applying after November 1, 2026. Availability now turns on who holds a Microsoft 365 Copilot licence and on Restricted Content Discovery for individual sites, with spending policies governing work at scale. A tenant that relied on the preview setting to keep Copilot in SharePoint off should check where it stands now.

## Risk assessment

**Data exposure**
- New files are built from SharePoint content the user prompts with. Restricted Content Discovery removes Copilot in SharePoint and AI actions from a site where it is turned on, but it does not change permissions, so it is a gate on the entry point, not on access.
- Microsoft Learn does not say where a generated file is saved or whether it inherits a sensitivity label from its source files; plan labelling and data loss prevention coverage with that in mind.

**Security & identity**
- Copilot in SharePoint runs on a Microsoft-managed reasoning model from OpenAI, which Microsoft selects and may change; admins do not configure it.

**Autonomy & actions**
- Copilot creates the file when a user asks. Work that crosses the at-scale threshold needs the user's confirmation and Copilot Credits.

**Change & support**
- The preview PowerShell settings remained in effect only until November 1, 2026, so a tenant set to `NoSites` in preview should not rely on that setting to keep Copilot in SharePoint off. Expect questions from site owners about files nobody wrote by hand.

## Cost and licensing

**Licence.** Users need an active Microsoft 365 Copilot licence. [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) lists creating HTML, Word, Excel or PowerPoint files among the capabilities included with that licence, and says everyday capabilities come "at no extra cost".

**Meter.** Creating and editing files at scale is advanced work, which needs usage-based billing through a spending policy in the Microsoft 365 admin center and consumes Copilot Credits. The page says consumption varies with the type and complexity of the task and the volume of content, and points to the Copilot Credits Guide for examples; it gives no rate per file.

**Limits.** A spending policy's **Limits and alerts** set a monthly credit limit (third row of the controls table). Copilot warns users when 20% remains, and usage-based features pause until the next month when the limit is reached. Existing cost management policies might pick up newly available services automatically if **Allow new agents and services as they become available** is on.

**Indirect costs.** Admin time to review site restrictions and spending policies, and storage for the files users create.

## Scope

- **Users:** people with an active Microsoft 365 Copilot licence.
- **Platform:** SharePoint on the web, per the roadmap record.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant). The Learn page says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Rollout:** Targeted Release and General Availability, per the record.
- **Excluded sites:** sites with Restricted Content Discovery turned on, where Copilot in SharePoint and AI actions don't appear.
- **Limits:** daily service protection limits may apply; when a user reaches one, Copilot features in SharePoint are temporarily unavailable until the limit resets.

## Governance guidance

### Before rollout
- Check who holds a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), since the licence is what gives a user file creation.
- Turn on Restricted Content Discovery for sites still under permissions review, so Copilot in SharePoint does not appear there.
- Confirm whether any spending policy has **Allow new agents and services as they become available** turned on, and whether it now covers Advanced work in SharePoint.

### At rollout
- Set **Limits and alerts** on the spending policy that covers Advanced work in SharePoint, if at-scale file creation is to be allowed.
- Tell site owners and users that Copilot can create Office files from site content, and that work at scale asks for confirmation and spends credits.

### After rollout
- Review Copilot Credit use against the spending policy's monthly limit, and adjust the policy's scope or limit.
- Remove Restricted Content Discovery from sites once their permissions review ends; updates on sites with more than 500,000 items can take more than a week to take effect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users have Copilot in SharePoint, including Office file creation (Microsoft 365 Copilot licence)</strong><br><small>User</small><br><small class="controls__note">Needs at least License or User Administrator. The Microsoft 365 Copilot licence is the prerequisite for everyday Copilot in SharePoint capabilities.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site</strong><br><small>Site</small><br><small class="controls__note">Does not change permissions. Needs a Copilot licence and SharePoint Advanced Management. SharePoint administrators only, by default.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly Copilot Credit limits for advanced work in SharePoint, including file creation at scale</strong><br><small>Group</small><br><small class="controls__note">Beta API. The request body sets periodLimit and perUserLimit. Usage-based features pause until the next month when the limit is reached.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot in SharePoint, or for its file creation alone, after November 1, 2026</strong><br><small>Tenant</small><br><small class="controls__note">Preview Set-SPOTenant KnowledgeAgentScope settings remained in effect until November 1, 2026; Microsoft now points to Site AI settings and Restricted Content Discovery.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no control for file creation on its own at the time of writing (December 2026): the controls govern Copilot in SharePoint as a whole. After November 1, 2026, Microsoft directs admins to Site AI settings and Restricted Content Discovery for availability. Site owners can use **Settings > Site AI** to hide the Copilot button on site pages, for site visitors only.

By default only SharePoint administrators manage Restricted Content Discovery. Assigning licences needs at least the License or User Administrator role. A spending policy governs Copilot Credit use; it does not affect the file creation included with the licence.

## Open questions

- Where is a file created by Copilot in SharePoint saved, and does it take a sensitivity label from the files it was built from? Watch the Copilot in SharePoint pages on Microsoft Learn.
- What makes file creation cross the "working at scale" threshold and start using Copilot Credits?
- Will Microsoft add a tenant-level switch for Copilot in SharePoint now the preview PowerShell settings no longer apply?
- Which audit events record a file created by Copilot in SharePoint?
- When does general availability reach tenants: from September 30, 2026 as Learn states, or December CY2026 as the roadmap targets? Watch Message center.

<!-- rationale
risk: Medium. Licensed users can turn SharePoint content into new Office files without an admin step; licence assignment and Restricted Content Discovery govern it, but Microsoft documents no separate switch for file creation.
cost: Low. Creating Word, Excel or PowerPoint files is included with the Microsoft 365 Copilot licence; creating files at scale draws Copilot Credits only where a spending policy covers Advanced work in SharePoint.
impact: Medium. Users with a Microsoft 365 Copilot licence notice it in SharePoint on the web; site owners and the helpdesk see the new files.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The low cost rating correctly describes a briefing that includes credit-metered file creation at scale. | Found: cost: "low"; licensing.model: "mixed"; "Creating and editing files at scale is advanced work, which needs usage-based billing through a spending policy in the Microsoft 365 admin center and consumes Copilot Credits." | Fix: Set cost to variable under the standard's metered-cost definition. Replace the cost rationale with: 'Variable. Everyday Word, Excel and PowerPoint file creation is included with the Microsoft 365 Copilot licence; creating and editing files at scale consumes Copilot Credits when usage-based billing is enabled.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Restricted Content Discovery is at SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. ... Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the cited path, but add: 'Microsoft's readiness guidance calls the same setting Restrict content discovery > On.' Cite https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management#step-3-prevent-accidental-oversharing, which uses that alternative label. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The cited SharePoint page gives Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts. | Found: In the Microsoft 365 admin center, go to Copilot > Cost management. ... Under Access scope ... Under Agents and services, select Advanced work in SharePoint. ... Set Limits and alerts for the policy | Fix: Keep the source-supported route but add: 'The general cost-management guide instead includes Configuration before + Add spending policy and an Identity scope choice.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits#add-identity-based-spending-policy to acknowledge the differing guidance. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] Cost and licensing: Limits; Governance guidance: Before rollout / behaviour: Existing spending policies might automatically include new services if Allow new agents and services as they become available is on. | Found: Existing cost management policies might automatically include newly available services if the Allow new agents and services as they become available option is turned on for the policy. | Fix: Add: 'The general cost-management guide calls this setting Auto-apply new services.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits#select-agents-and-services; preserve the SharePoint guide's wording as an alternative label. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
-->
