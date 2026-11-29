---
title: "Microsoft Purview eDiscovery: draft keyword queries from natural language with Security Copilot"
slug: "microsoft-purview-compliance-portal-ediscovery-generate-keyword-query-language-from-natura"
roadmapId: 505444
topic: "governance"
products: ["Microsoft Purview"]
summary: "eDiscovery users can describe a search in plain language and have Security Copilot draft the KeyQL query. It draws on Security Copilot compute units, so admins should check who holds Copilot access and how SCU use is tracked."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Requires Security Copilot in the tenant. Microsoft 365 E5 and E7 tenants get it with an included monthly SCU allowance; other tenants buy provisioned SCUs through Azure. No SCU rate specific to this feature is published."
audiences: ["compliance","security","finops"]
tags: ["ediscovery","security-copilot","security-compute-units","purview","role-groups","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 505444"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=505444"
    kind: "roadmap"
  - title: "Create a search for a case in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-query"
    kind: "learn"
  - title: "Security Copilot in Microsoft Purview Overview"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-overview"
    kind: "learn"
  - title: "Learn about Security Copilot for Microsoft 365 E5 and E7 included customers"
    url: "https://learn.microsoft.com/copilot/security/security-copilot-inclusion"
    kind: "learn"
  - title: "Understand how Security Copilot is auto provisioned for eligible Microsoft 365 E5 and E7 customers"
    url: "https://learn.microsoft.com/copilot/security/auto-provisioning-security-copilot"
    kind: "learn"
  - title: "Configure Copilot settings with the owner role"
    url: "https://learn.microsoft.com/copilot/security/owner-settings"
    kind: "learn"
  - title: "Microsoft Security Copilot Data and Compliance Frequently Asked Questions"
    url: "https://learn.microsoft.com/copilot/security/faq-data-compliance"
    kind: "learn"
  - title: "Onboarding to Security Copilot for non-Microsoft 365 E5 and E7 customers"
    url: "https://learn.microsoft.com/copilot/security/manual-onboarding"
    kind: "learn"
  - title: "plugin resource type"
    url: "https://learn.microsoft.com/graph/api/resources/security-securitycopilot-plugin?view=graph-rest-beta"
    kind: "docs"
  - title: "Who can use Security Copilot (Copilot owner or Copilot contributor role) (Microsoft Security Copilot)"
    url: "https://learn.microsoft.com/copilot/security/authentication"
    kind: "learn"
  - title: "Who can search content and work in eDiscovery cases (eDiscovery Manager role group) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/edisc-permissions"
    kind: "learn"
  - title: "Security Compute Unit consumption by user, plugin and Copilot experience (Microsoft Security Copilot)"
    url: "https://learn.microsoft.com/copilot/security/manage-usage"
    kind: "learn"
videos: []
related: ["ediscovery","microsoft-purview-compliance-portal-ediscovery-advanced-review-set-explorer","role-groups","microsoft-purview-compliance-portal-copilot-prompt-gallery-in-data-security-posture-manage"]
controls:
  - governs: "Whether Security Copilot experiences in Microsoft Purview, including this builder, work"
    scope: "tenant"
    ui:
      surface: "Microsoft Security Copilot"
      path: "Prompt bar > Sources > Manage plugins > Purview"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-overview"
    api: null
    note: "Enabled by default. Covers all embedded and standalone Purview experiences, not only eDiscovery. Graph beta documents only a List operation for workspace plugins."
  - governs: "Who can use Security Copilot (Copilot owner or Copilot contributor role)"
    scope: "user"
    ui:
      surface: "Microsoft Security Copilot"
      path: "Home menu > Role assignment > Add members"
      docs: "https://learn.microsoft.com/copilot/security/authentication"
    api: null
    note: "Security Copilot only supports assigning permissions to role-assignable groups. Purview roles inherit contributor access when Security Copilot is auto-provisioned."
  - governs: "Who can search content and work in eDiscovery cases (eDiscovery Manager role group)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember \"eDiscoveryManager\" -Member <name of security group>"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    note: "Security & Compliance PowerShell; the group must be mail-enabled security. Requires Organization Management or the Role Management role."
  - governs: "Security Compute Unit consumption by user, plugin and Copilot experience"
    scope: "tenant"
    ui:
      surface: "Microsoft Security Copilot"
      path: "Home menu > Owner settings > Usage monitoring"
      docs: "https://learn.microsoft.com/copilot/security/manage-usage"
    api: null
    note: "Copilot owners only. Up to 90 days of data, exportable to Excel."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-24T00:15:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: Security Copilot KeyQL builder in eDiscovery search, its SCU cost, the Security Copilot and eDiscovery roles that govern it, and the GCC discrepancy."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 77 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 69
  unconfirmed: 2
  contradicted: 6
  attempts: 1
  hash: "32b01692b0571a518dbdf1adfeee9155"
---

## What's changing

Microsoft Purview eDiscovery gains a query builder that turns a plain-language request into a Keyword Query Language (KeyQL) statement, using Microsoft Security Copilot. KeyQL is the syntax eDiscovery searches use to match email, documents and chats.

The Learn page for creating eDiscovery searches describes the option as **Natural Language Query (preview)**. After choosing data sources, the user selects **Draft a query with Copilot**, types a request or picks a suggested prompt, can select **Refine** to have Copilot improve the prompt, then selects **Generate KeyQL**. The result appears in a separate pane; the user selects **Copy KeyQL**, pastes it into the **Keyword query language (KeyQL)** tab and selects **Run query**. Copilot does not run the search itself.

The roadmap item is **Rolling out**, marked General Availability, with a target of January CY2026, and lists the Web platform and the GCC cloud. Learn still labels the builder as preview at the time of writing (November 2026). The two sources disagree on GCC: the roadmap lists it, while the Security Copilot data and compliance FAQ says Security Copilot currently isn't designed for use by customers in US government clouds, including GCC.

## Why it matters

The builder brings two things that eDiscovery permissions alone did not govern: what case details leave the search screen in a prompt, and who spends Security Compute Units. Security Copilot works under the user's own access, so the generated query searches nothing the user could not already search, but whether a person can use Copilot at all is decided by Security Copilot roles, not by eDiscovery role groups.

The builder is an option each user chooses, and the Purview source in Security Copilot is enabled by default. In a Microsoft 365 E5 or E7 tenant where Security Copilot has been auto-provisioned, expect eDiscovery staff to find the button without any admin step. Decide now whether that is acceptable, and whether SCU use from eDiscovery should be watched separately from security operations.

## Risk assessment

**Data exposure**
- Prompts can name custodians, matters and search terms. Security Copilot may copy, process and store Microsoft 365 data to provide responses, in the geography chosen at provisioning. Review the data sharing options under Owner settings before eDiscovery teams use the builder.
- The generated query does not widen access: Security Copilot doesn't go beyond the access the user has, and the search still runs under the user's eDiscovery permissions and case membership.

**Security & identity**
- In auto-provisioned tenants, Purview roles inherit Security Copilot contributor access, and Purview Compliance Admin and Purview Organization Management inherit owner access. Some organisations still have the **Everyone** group as Copilot contributor. Check the Security Copilot role assignment, not only the eDiscovery Manager role group.

**Autonomy & actions**
- No autonomous action. The user copies the KeyQL into the search and runs it. A wrong translation can miss or over-collect content, so the generated query needs the same review as a hand-written one before it supports a hold or export.

**Change & support**
- Learn labels the builder as preview while the roadmap marks it generally available; expect behaviour and labels to change. Legal teams may ask whether an AI-drafted query is defensible; keep the reviewed KeyQL, not the prompt, as the record of the search.

## Cost and licensing

**Licence.** The builder uses Security Copilot, and the Purview overview page says Security Copilot in Purview must be enabled for the embedded experiences to work. Microsoft 365 E5 and E7 customers are eligible for Security Copilot at no additional cost, with **400 SCUs each month for every 1,000 paid user licenses, up to 10,000 SCUs each month**; the allocation resets monthly and does not roll over (Security Copilot inclusion page). Customers without those licences use the existing pricing model, which needs an Azure subscription to purchase SCUs.

**Meter.** Security Compute Units. The manage-usage page states that capabilities in public preview are charged, so the preview label does not make this builder free. Microsoft publishes no SCU rate for a single KeyQL generation at the time of writing (November 2026).

**Spend control.** For included capacity, the inclusion page says usage beyond the allocation will be throttled at a future date, with an option to scale beyond it at $6 USD for each SCU on a pay-as-you-go basis, announced with 30 days' notice. For provisioned capacity, provisioned and overage units are set in the Security Copilot or Azure portal. Use is tracked on the usage monitoring dashboard (controls table).

## Scope

- **Users:** people assigned eDiscovery permissions who create searches in cases, who also hold a Security Copilot role (Copilot owner or Copilot contributor).
- **Configuring roles:** Security Copilot owners manage plugins, owner settings and usage monitoring; Organization Management or the Role Management role is needed to assign eDiscovery permissions.
- **Clouds:** the roadmap lists GCC; the Security Copilot FAQ says Security Copilot currently isn't designed for US government clouds, including GCC. Confirm with Microsoft before planning a GCC rollout.
- **Platform:** Web, in the Microsoft Purview portal.
- **Prerequisites:** Security Copilot provisioned in the same tenant as Microsoft Purview, with the Purview source enabled, and Security Copilot access to Microsoft 365 service data left on.

## Governance guidance

### Before rollout
- Confirm whether Security Copilot is provisioned in the tenant, through Microsoft 365 E5 or E7 inclusion or purchased capacity, so you know whether eDiscovery users can already see the builder.
- Review the Security Copilot **Role assignment** page and replace any **Everyone** contributor assignment with role-assignable groups that match your eDiscovery and security teams.
- Review eDiscovery Manager role group membership, because the builder drafts queries that run with those permissions.
- Decide whether the **Purview** source in Security Copilot stays on; turning it off disables both the embedded and standalone Purview experiences, not only this builder.

### At rollout
- Tell eDiscovery staff that generated KeyQL must be reviewed before it is run, and that prompts should hold no more case detail than the query needs.
- Record in your eDiscovery procedure that the saved KeyQL, not the prompt, documents the search.

### After rollout
- Check SCU consumption in Security Copilot usage monitoring, filtering by Copilot experience and user, each month against the included or provisioned capacity.
- Watch the Learn page for the preview label to be removed and for any change to how SCUs are charged for eDiscovery.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Security Copilot experiences in Microsoft Purview, including this builder, work</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Covers all embedded and standalone Purview experiences, not only eDiscovery. Graph beta documents only a List operation for workspace plugins.</small></td><td data-label="Admin UI"><strong>Microsoft Security Copilot</strong><br>Prompt bar › Sources › Manage plugins › Purview <a href="https://learn.microsoft.com/purview/copilot-in-purview-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can use Security Copilot (Copilot owner or Copilot contributor role)</strong><br><small>User</small><br><small class="controls__note">Security Copilot only supports assigning permissions to role-assignable groups. Purview roles inherit contributor access when Security Copilot is auto-provisioned.</small></td><td data-label="Admin UI"><strong>Microsoft Security Copilot</strong><br>Home menu › Role assignment › Add members <a href="https://learn.microsoft.com/copilot/security/authentication" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can search content and work in eDiscovery cases (eDiscovery Manager role group)</strong><br><small>User</small><br><small class="controls__note">Security &amp; Compliance PowerShell; the group must be mail-enabled security. Requires Organization Management or the Role Management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember &quot;eDiscoveryManager&quot; -Member &lt;name of security group&gt;</code> <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Security Compute Unit consumption by user, plugin and Copilot experience</strong><br><small>Tenant</small><br><small class="controls__note">Copilot owners only. Up to 90 days of data, exportable to Excel.</small></td><td data-label="Admin UI"><strong>Microsoft Security Copilot</strong><br>Home menu › Owner settings › Usage monitoring <a href="https://learn.microsoft.com/copilot/security/manage-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Two separate permission systems apply. eDiscovery role groups decide which content and cases a user can search; Security Copilot roles decide whether the user can use Copilot at all. Removing someone from the Copilot contributor role removes the builder without changing their eDiscovery access.

Microsoft Learn documents no setting that switches off only this builder at the time of writing (November 2026). The nearest switch is the **Purview** source in Security Copilot, which governs every Security Copilot experience in Purview. In Owner settings, customers can also stop sharing Microsoft 365 service data with Security Copilot; the inclusion page warns that the organisation then can't use Copilot with Microsoft 365 products such as Microsoft Purview. Owner settings also hold whether Security Copilot audit data is logged in Microsoft Purview; see [Configure owner settings](https://learn.microsoft.com/copilot/security/owner-settings).

Microsoft Graph beta documents a List operation for Security Copilot workspace plugins that reports each plugin's isEnabled value; the plugin resource type lists no operation that changes it. Changing provisioned or overage SCUs needs Azure capacity owner or contributor access.

## Open questions

- Will the builder be available to GCC tenants, given that the Security Copilot FAQ says Security Copilot currently isn't designed for US government clouds? Watch the roadmap item and the Security Copilot what's new page.
- How many SCUs does one KeyQL generation or refinement consume? Watch the Security Copilot usage dashboard and the manage-usage page.
- When will Learn remove the preview label to match the roadmap's General Availability phase, and will the steps change?
- Will Microsoft add a setting to turn off Copilot in eDiscovery search without turning off the whole Purview source in Security Copilot? Watch the eDiscovery search page and Message center.

<!-- rationale
risk: Medium. Case details typed into the prompt are processed by Security Copilot, which by default lets Purview roles use it; the query only runs when a person pastes it and selects Run query.
cost: Variable. Each use consumes Security Compute Units (SCUs): from the monthly allowance included with Microsoft 365 E5 and E7, or from provisioned and overage capacity billed through Azure for other tenants.
impact: Low. Only people with eDiscovery permissions who build searches in cases see the Draft a query with Copilot option.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api / absence: No automation is documented for changing the Purview plugin's enabled state. | Found: Update the navigation property plugins in security. Update-MgBetaSecurityCopilotWorkspacePlugin -PluginName <string> -WorkspaceId <string> ... [-IsEnabled]. [IsEnabled <Boolean?>]: Displays whether the plugin is enabled for use within the catalogScope. | Fix: Replace controls[0].api with kind powershell, call 'Update-MgBetaSecurityCopilotWorkspacePlugin -WorkspaceId <workspace ID> -PluginName <plugin name> -IsEnabled:$false', and docs https://learn.microsoft.com/powershell/module/microsoft.graph.beta.security/update-mgbetasecuritycopilotworkspaceplugin?view=graph-powershell-beta. Amend the note to say this Microsoft.Graph.Beta.Security command changes a workspace plugin; Graph beta APIs are subject to change and not supported for production use. Do not claim that no automation is documented. | Source: https://learn.microsoft.com/powershell/module/microsoft.graph.beta.security/update-mgbetasecuritycopilotworkspaceplugin?view=graph-powershell-beta
- [contradicted, blocker] controls[1].api / absence: Microsoft documents no automation for granting access through a Security Copilot owner or contributor group. | Found: Add the new Service Principal as an Owner in Security Copilot role assignments ... create a RAG and then add your Service Principal (SP) to it ... API—Microsoft Graph: Add group member. | Fix: Replace controls[1].api with kind graph, call 'POST /v1.0/groups/{group-id}/members/$ref', and docs https://learn.microsoft.com/graph/api/group-post-members?view=graph-rest-1.0. Add this exact qualification to the note: 'This adds membership to a role-assignable group already assigned a Copilot role; it does not assign a Copilot role to the group. The request body sets @odata.id. RoleManagement.ReadWrite.Directory is additionally required for role-assignable groups; delegated callers need Privileged Role Administrator or a supported higher role.' Cite https://learn.microsoft.com/copilot/security/activity-export-api for the Copilot access mechanism. | Source: https://learn.microsoft.com/copilot/security/activity-export-api
- [unsupported, blocker] Why it matters; Governance guidance: Before rollout / role: Auto-provisioning Security Copilot establishes that eDiscovery staff can find the builder without any admin step. | Found: Searched: Security Copilot eDiscovery Manager natural language query button permissions contributor roles. Opened auto-provisioning-security-copilot, purview-contributor-roles, authentication and edisc-search-query. No blanket button entitlement found; eDiscovery Manager is absent from the role list | Fix: Replace 'In a Microsoft 365 E5 or E7 tenant where Security Copilot has been auto-provisioned, expect eDiscovery staff to find the button without any admin step' with 'Security Copilot is automatically provisioned for eligible Microsoft 365 E5 and E7 tenants; check each eDiscovery user's Security Copilot role before assuming they can use the builder.' In the first Before rollout bullet, replace 'so you know whether eDiscovery users can already see the builder' with 'and check the users' Security Copilot role assignments'.
- [contradicted, blocker] Risk assessment: Data exposure / behaviour: Microsoft 365 data is copied, processed and stored in the geography chosen at provisioning. | Found: If your tenant's Customer Data storage location is not in the EU, then prompts are processed globally (US, UK, EU, ANZ) depending on locality and GPU availability. | Fix: Remove ', in the geography chosen at provisioning' from the Data exposure bullet. Storage and prompt processing locations are distinct; https://learn.microsoft.com/copilot/security/privacy-data-security also says that opting into data sharing can store prompts and responses outside the chosen workspace geo. | Source: https://learn.microsoft.com/copilot/security/auto-provisioning-security-copilot
- [contradicted, blocker] Governance controls: final sentence / role: Azure capacity owner or contributor access is the stated requirement for changing provisioned or overage SCUs, without a portal qualification. | Found: Azure portal required role: Azure capacity owner or contributor. Security Copilot portal required role: Azure capacity owner or contributor who are also Security Copilot owners. | Fix: Replace the final sentence with 'Changing provisioned or overage SCUs in Azure requires Azure capacity owner or contributor access; in the Security Copilot portal, the administrator must also be a Security Copilot owner.' | Source: https://learn.microsoft.com/copilot/security/manage-usage
- [contradicted, blocker] Governance controls: first paragraph / applicability: Removing someone from the Copilot contributor role removes the builder without changing their eDiscovery access. | Found: Create sessions | Yes | Yes ... The following Microsoft Entra, Microsoft Intune, and Microsoft Purview roles automatically inherit Copilot owner access ... Only the selected owner roles will inherit the owner role on that workspace. | Fix: Remove the sentence 'Removing someone from the Copilot contributor role removes the builder without changing their eDiscovery access.' Contributor removal alone does not establish loss of Copilot access because owner access and inherited or group-based assignments can remain. | Source: https://learn.microsoft.com/copilot/security/authentication
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls / behaviour: Graph beta documents only a List operation for workspace plugins, with no operation to change them on the plugin resource page. | Found: Methods: List ... Get a list of the plugin objects and their properties. | Fix: Replace the broad 'Graph beta documents only a List operation' wording with 'The Graph beta plugin resource page lists only List, but the Microsoft.Graph.Beta.Security reference also documents Update-MgBetaSecurityCopilotWorkspacePlugin with -IsEnabled.' Cite https://learn.microsoft.com/powershell/module/microsoft.graph.beta.security/update-mgbetasecuritycopilotworkspaceplugin?view=graph-powershell-beta. | Source: https://learn.microsoft.com/graph/api/resources/security-securitycopilot-plugin?view=graph-rest-beta
- [supported, minor] controls[1].ui / admin-path: Security Copilot role assignment is reached through Home menu > Role assignment > Add members. | Found: Select the home menu. Select Role assignment > Add members. ... Select the Security Copilot role to assign (Copilot owner or Copilot contributor). | Fix: Extend controls[1].ui.path to 'Home menu > Role assignment > Add members > Copilot owner or Copilot contributor'. The printed route reaches the correct dialog but stops before the role choice. | Source: https://learn.microsoft.com/copilot/security/authentication
- [supported, minor] controls[1].note; Risk assessment; rationale: risk / role: Purview roles inherit contributor access when Security Copilot is auto-provisioned. | Found: The following Microsoft Defender and Purview roles automatically inherit Security Copilot contributor access: ... Microsoft Purview roles. For more information, see Purview roles in Security Copilot. | Fix: Narrow the repeated wording to 'Some documented Microsoft Purview roles inherit Security Copilot contributor access when it is auto-provisioned.' Link https://learn.microsoft.com/copilot/security/purview-contributor-roles rather than implying every Purview role inherits access. That published list does not include eDiscovery Manager. | Source: https://learn.microsoft.com/copilot/security/auto-provisioning-security-copilot
- [supported, minor] What's changing; Scope: Clouds; Open questions / availability: The Security Copilot FAQ says the product currently is not designed for US government clouds, including GCC. | Found: Currently, Security Copilot isn't designed for use by customers using US government clouds, including but not limited to GCC, GCC High, DoD, and Microsoft Azure Government. | Fix: Keep the attributed FAQ statement and add: 'The Security Copilot privacy page also describes GCC customers adopting the Security Copilot Commercial SKU, with relevant Customer Data stored in the US Geo of the Azure Public Cloud.' Cite https://learn.microsoft.com/copilot/security/privacy-data-security. Keep the recommendation to confirm the builder's GCC availability with Microsoft; the privacy page does not establish that availability. | Source: https://learn.microsoft.com/copilot/security/faq-data-compliance
- [contradicted, minor] front matter: action / consistency: The act-now rating fits a capability the briefing otherwise describes as user-opt-in with a manually invoked workflow. | Found: action: "act-now"; defaultState: "user-opt-in"; "The builder is an option each user chooses". The assessment scale assigns review to an optional capability that changes nothing until someone chooses it. | Fix: Set action to 'review': the verified workflow is an optional query-building capability, and no supplied Message Center post sets an act-by deadline.
- [unsupported, minor] rationale: impact / behaviour: Only people with eDiscovery permissions who build searches in cases see the Draft a query with Copilot option. | Found: Searched: Security Copilot eDiscovery Manager natural language query button permissions contributor roles. Opened edisc-search-query, edisc-permissions and authentication. The pages give workflow and access requirements, not an exhaustive rule for which users see the button. | Fix: Replace the impact rationale with 'Low. The documented workflow is for building searches in eDiscovery cases.' Keep the low impact judgement without asserting an undocumented visibility rule.
-->
