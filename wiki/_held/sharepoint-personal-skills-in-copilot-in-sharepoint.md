---
title: "SharePoint: personal skills in Copilot in SharePoint that follow their owner across sites"
slug: "sharepoint-personal-skills-in-copilot-in-sharepoint"
roadmapId: 567668
topic: "modern-work"
products: ["SharePoint"]
summary: "Copilot in SharePoint users can save a workflow as a personal skill, kept in their OneDrive and reused on any site they can reach. Learn documents no admin switch for skills; govern through licences, Restricted Content Discovery and spending policies."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "August CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The Get started page lists Create and manage skills among the capabilities included with the Microsoft 365 Copilot license. Skills in scheduled AI automations are advanced work, which requires usage-based billing and consumes Copilot Credits."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","skills","onedrive","m365-copilot","copilot-credits","spending-policies","restricted-content-discovery"]
sources:
  - title: "Extend Copilot in SharePoint with skills"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    kind: "learn"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 567668"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567668"
    kind: "roadmap"
  - title: "Which users hold the Microsoft 365 Copilot licence that Copilot in SharePoint requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Copilot in SharePoint requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Searching audit records for OneDrive and SharePoint activity (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records for OneDrive and SharePoint activity (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["sharepoint-extending-ai-in-sharepoint-using-custom-skills","sharepoint-site-skills-in-copilot-in-sharepoint","m365-copilot-copilot-in-sharepoint","spending-policies","restricted-content-discovery"]
controls:
  - governs: "Tenant-wide switch to turn personal skills on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "The skills page states there are no separate admin controls to turn skills on or off."
  - governs: "Which users hold the Microsoft 365 Copilot licence that Copilot in SharePoint requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs all of Copilot in SharePoint for the user, including creating and managing skills, not personal skills alone."
  - governs: "Whether Copilot in SharePoint and AI actions appear on a SharePoint site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Not supported for OneDrive sites. Needs a Copilot licence and SharePoint Advanced Management available."
  - governs: "Who can spend Copilot Credits on advanced work in SharePoint, and monthly limits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Covers skills in scheduled AI automations. The request body sets periodLimit and perUserLimit. Beta API."
  - governs: "Searching audit records for OneDrive and SharePoint activity"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Learn says personal skills are subject to applicable OneDrive auditing policies."
confidence: "high"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-14T22:41:38"
changes:
  - date: "2026-12-09"
    note: "New briefing: personal skills in Copilot in SharePoint, with licensing, credit spend and the site and spending controls that apply in place of a skills switch."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 75
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "ad7742a75a6c37259e331157cd4b1738"
---

## What's changing

Users of Copilot in SharePoint can save a repeatable, multistep workflow as a **personal skill** and reuse it on any SharePoint site, rather than recreating it site by site. The roadmap item states that personal skills travel with the user across SharePoint sites and OneDrive, and that each skill is saved as a Markdown file in the user's OneDrive.

Microsoft Learn already documents personal skills on its [skills page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills). A user asks Copilot in SharePoint chat to create a skill; the built-in **Create skill** capability helps define the workflow and choose between a personal skill and a site skill, and the user reviews the draft before saving it. A personal skill is owned by the user, stored in the user's OneDrive and can load for its owner across SharePoint sites. A site skill, by contrast, is owned by the site admin, stored in the site's **Agent Assets** library and loads only on its own site (see [site skills](/features/sharepoint-site-skills-in-copilot-in-sharepoint/)). When the user later gives an instruction, Copilot in SharePoint loads the skills the prompt needs, and a skill indicator card in chat confirms that a skill was loaded.

Learn states that skills can't connect to external systems or execute custom code, and that a personal skill can act only on sites and content the user already has permission to access.

The roadmap item is **In development**, with preview targeted for August CY2026 and general availability targeted for December CY2026, on the web, in the Worldwide (Standard Multi-Tenant) cloud. Learn already documents how to create and run personal skills while the roadmap item still reads In development. The [Get started page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) says Copilot in SharePoint itself is in public preview, with general availability beginning to roll out on September 30, 2026.

## Why it matters

Personal skills turn one person's way of working into a stored workflow that runs wherever that person works in SharePoint. For a service owner, the point is where the controls sit: Learn states there are no separate admin controls to turn skills on or off, so personal skills are governed by the controls on Copilot in SharePoint as a whole (the user's Microsoft 365 Copilot licence, Restricted Content Discovery on a site), by spending policies for advanced work, and by the OneDrive policies that Learn says apply to the skill files.

If nobody acts, licensed users can create personal skills when they choose to: the Get started page says everyday Copilot in SharePoint capabilities, which include creating and managing skills, come with the Microsoft 365 Copilot licence and need no opt-in step. A skill does not change anyone's permissions, but it makes it easy to repeat the same multistep operation across every site a user can reach, so existing oversharing becomes easier to act on at scale.

## Risk assessment

**Data exposure**
- A personal skill can act only on sites and content the user already has permission to access, so it does not widen access; it does let one prompt repeat the same steps on any site the user can reach. Restricted Content Discovery removes Copilot in SharePoint from a SharePoint site, but its page says it is not supported for OneDrive sites.
- The skill itself is a file in the owner's OneDrive, and Learn says personal skills are subject to applicable OneDrive retention, sensitivity, auditing and lifecycle policies. Treat the instructions users write into a skill as OneDrive content.

**Security & identity**
- Skills can't connect to external systems or execute custom code, and they run within the permissions of the person running them (Learn). No new identity, connection or consent is documented for personal skills.

**Autonomy & actions**
- A skill chains Copilot in SharePoint's built-in capabilities, which Learn says can organise files and folders and interact with SharePoint content such as lists, so one instruction can make several changes in a library or list the user can edit.
- Skills in scheduled AI automations are advanced work that consumes Copilot Credits; a spending policy covering **Advanced work in SharePoint** decides who can spend and how much.

**Change & support**
- There is no skills-specific switch to fall back on: the documented controls stop all of Copilot in SharePoint for a user or a site, not personal skills alone.
- Users may see a personal skill load on a site where they did not expect it; the skill indicator card in chat shows when a skill was loaded, and users can invoke a skill by name.

## Cost and licensing

**Licence.** The [Get started page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) says users must have an active Microsoft 365 Copilot license, and lists **Create and manage skills** among the capabilities included with that licence at no extra cost.

**Meter.** Advanced work in Copilot in SharePoint requires usage-based billing and consumes Copilot Credits; the same page lists "skills in scheduled AI automations" under advanced work. Users with credits are asked to confirm before moving into advanced work, and prompting `/cost` shows how many credits a task used and how much of the monthly limit remains. The page says credit consumption varies with the type and complexity of the task and the nature and volume of the content, and points to the Copilot Credits Guide for examples. See [Copilot Credits](/concepts/copilot-credits/).

**Limits.** Credits come from a spending policy that includes **Advanced work in SharePoint** (controls table, row 4). The page says that when 20% of the monthly credit limit remains, Copilot warns the user that usage-based features pause until the next month when the limit is reached. Existing cost management policies might automatically include newly available services if **Allow new agents and services as they become available** is turned on for the policy.

**Indirect costs.** Restricted Content Discovery can be configured where the organisation is licensed for Copilot and has SharePoint Advanced Management available. Expect admin and adoption time to explain personal and site skills.

## Scope

- **Users:** people with an active Microsoft 365 Copilot license and access to a SharePoint site where Copilot in SharePoint is available. The skills page lists site permissions as prerequisites for skills in general: **Edit** to create skills and **View** to run skills.
- **Who owns what:** the user owns their personal skills; built-in skills are maintained by Microsoft and are not personal or site skills.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Get started page says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** Web, per the roadmap record.
- **Rollout:** Copilot in SharePoint general availability begins rolling out on September 30, 2026; this roadmap item targets preview in August CY2026 and general availability in December CY2026.
- **Availability settings:** the preview PowerShell settings for opting tenants and sites in or out were honoured until November 1, 2026; after that, the Get started page says to manage availability with Site AI settings and Restricted Content Discovery.

## Governance guidance

### Before rollout
- Confirm which users hold Microsoft 365 Copilot licences in Microsoft 365 admin center > Billing > Licenses, since the licence is the documented gate on Copilot in SharePoint, and personal skills with it.
- Apply Restricted Content Discovery to SharePoint sites still under permissions review, so Copilot in SharePoint, and any personal skill run through it, does not appear there.
- Check every spending policy in Microsoft 365 admin center > Copilot > Cost management for **Advanced work in SharePoint** and for the **Allow new agents and services as they become available** option.
- Confirm that your OneDrive retention, sensitivity label and lifecycle policies suit skill files, since Learn says personal skills are subject to them.

### At rollout
- Explain to Copilot in SharePoint users that a personal skill is theirs, lives in their OneDrive and follows them, and that team processes belong in site skills owned by the site admin.
- Set **Limits and alerts** on the spending policy that covers Advanced work in SharePoint before users schedule skills in AI automations.
- Tell users that `/cost` shows the credits a task used and what remains of the monthly limit.

### After rollout
- Search OneDrive and SharePoint activity in Microsoft Purview portal > Audit > Search when investigating changes a user made with Copilot in SharePoint.
- Review Copilot Credit use against the spending policy's limits each month.
- Watch the skills Learn page and Message center for changes as the roadmap item moves from In development.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn personal skills on or off</strong><br><small>Tenant</small><br><small class="controls__note">The skills page states there are no separate admin controls to turn skills on or off.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that Copilot in SharePoint requires</strong><br><small>User</small><br><small class="controls__note">Governs all of Copilot in SharePoint for the user, including creating and managing skills, not personal skills alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a SharePoint site</strong><br><small>Site</small><br><small class="controls__note">Not supported for OneDrive sites. Needs a Copilot licence and SharePoint Advanced Management available.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can spend Copilot Credits on advanced work in SharePoint, and monthly limits</strong><br><small>Group</small><br><small class="controls__note">Covers skills in scheduled AI automations. The request body sets periodLimit and perUserLimit. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records for OneDrive and SharePoint activity</strong><br><small>Tenant</small><br><small class="controls__note">Learn says personal skills are subject to applicable OneDrive auditing policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **No skills switch.** The skills page states that skills are a native capability within Copilot in SharePoint and that there are no separate admin controls to turn skills on or off. The licence and Restricted Content Discovery rows govern all of Copilot in SharePoint, and the spending policy row governs all advanced work in SharePoint, not personal skills alone.
- **Restricted Content Discovery** is not supported for OneDrive sites. By default only SharePoint administrators can manage it; `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` lets site administrators manage it for their own sites, with a justification required for each change.
- **Site owners** can use **Settings > Site AI** on a site to hide the Copilot button on site pages for site visitors only.
- The spending policy API is under `/beta`, which the reference says is subject to change and not supported for production use.
- Personal skills are subject to applicable OneDrive retention, sensitivity, auditing and lifecycle policies, so the Purview row searches the same audit log as other OneDrive activity.

## Open questions

- Where in OneDrive is a personal skill's Markdown file kept, and can a user share it with colleagues like any other file? Watch the [skills page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills).
- What happens to a user's personal skills when they leave and their OneDrive is deleted or handed to a manager?
- Which Microsoft Purview audit activities record a personal skill being created, edited or run?
- The roadmap says personal skills work across SharePoint sites and OneDrive; how does a personal skill behave in OneDrive, where Restricted Content Discovery does not apply?
- Will Microsoft add a setting to turn personal skills off separately from Copilot in SharePoint? Watch Message center.

<!-- rationale
risk: Medium. A personal skill runs with its owner's own permissions on every SharePoint site they use, and Learn states there are no separate admin controls for skills, so only Copilot in SharePoint's wider controls apply.
cost: Variable. Creating and managing skills is included with the Microsoft 365 Copilot licence, but skills in scheduled AI automations are advanced work that consumes Copilot Credits under a spending policy.
impact: Low. Only Microsoft 365 Copilot users who choose to create a personal skill see a change, and a skill does not widen anyone's access.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].api; controls[3].governs; rendered controls table / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} is presented as the automation for both who can spend and monthly limits, with periodLimit and perUserLimit in the body. | Found: The following properties can be updated: displayName, periodLimit, perUserLimit, and billingMethods. | Fix: Keep the PATCH call and its periodLimit/perUserLimit note, but rename controls[3].governs to 'Monthly Copilot Credit limits for advanced work in SharePoint'. Append to its note: 'The UI also selects access scope; this PATCH operation updates limits, not who is in the policy access scope.' The cited update reference documents no access-scope or membership update. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout, final bullet; controls / consistency: The checklist tells administrators to check OneDrive retention, sensitivity label and lifecycle policies, but none has a controls-table row. | Found: Confirm that your OneDrive retention, sensitivity label and lifecycle policies suit skill files, since Learn says personal skills are subject to them. The table has only skills-switch, licensing, Restricted Content Discovery, spending-policy and audit-search rows. | Fix: Remove the final Before rollout checklist bullet beginning 'Confirm that your OneDrive retention, sensitivity label and lifecycle policies suit skill files'. The existing Risk assessment and Governance controls statements can retain the verified policy applicability; do not add unverified control rows.
-->
