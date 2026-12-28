---
kind: "concept"
title: "Microsoft Purview eDiscovery: who can search, hold and delete organisational content, and what it costs"
slug: "ediscovery"
summary: "Purview eDiscovery searches, holds, reviews, exports and deletes Microsoft 365 content, including Copilot interactions, inside cases. Administrators use it to decide who can reach whose content, what is preserved and which data is billed."
created: "2026-11-19"
updated: "2026-12-14"
version: 3
tags: ["ediscovery","purview","retention","auditing","m365-copilot","microsoft-graph","exchange","role-groups","pay-as-you-go"]
covers: []
sources:
  - title: "Learn about eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc"
    kind: "learn"
  - title: "Assign permissions in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-permissions"
    kind: "learn"
  - title: "Learn about access and permission settings in eDiscovery cases"
    url: "https://learn.microsoft.com/purview/edisc-settings-access-permissions"
    kind: "learn"
  - title: "Configure search permissions filtering in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-permission-filtering"
    kind: "learn"
  - title: "Create holds in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-hold-create"
    kind: "learn"
  - title: "Search for and delete AI application data in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-copilot-data"
    kind: "learn"
  - title: "Configure general settings in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-settings-general"
    kind: "learn"
  - title: "Create and manage cases in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-cases-manage"
    kind: "learn"
  - title: "Use Microsoft Purview APIs for eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-ref-api-guide"
    kind: "learn"
  - title: "Billing in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-billing"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Add ediscoveryCaseMember"
    url: "https://learn.microsoft.com/graph/api/security-ediscoverycasemember-post?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create ediscoveryHoldPolicy"
    url: "https://learn.microsoft.com/graph/api/security-ediscoverycase-post-legalholds?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create userSource"
    url: "https://learn.microsoft.com/graph/api/security-ediscoveryholdpolicy-post-usersources?view=graph-rest-1.0"
    kind: "learn"
  - title: "ediscoverySearch: purgeData"
    url: "https://learn.microsoft.com/graph/api/security-ediscoverysearch-purgedata?view=graph-rest-1.0"
    kind: "learn"
  - title: "New-ComplianceSecurityFilter"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-compliancesecurityfilter?view=exchange-ps"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
related: ["retention","auditing","role-groups","memory","microsoft-purview-compliance-portal-ediscovery-advanced-review-set-explorer","teams-ai-generated-meeting-memory"]
controls:
  - governs: "Who holds eDiscovery Manager and eDiscovery Administrator permissions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember \"eDiscoveryManager\" -Member <name of security group>"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    note: "Needs Organization Management or Role Management. The cmdlet adds a mail-enabled security group to the eDiscovery Managers subgroup only, not to eDiscovery Administrators."
  - governs: "Which users and role groups are members of an eDiscovery case"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Cases > case > Case settings > Access and permissions > Users > Add"
      docs: "https://learn.microsoft.com/purview/edisc-settings-access-permissions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/caseMembers"
      docs: "https://learn.microsoft.com/graph/api/security-ediscoverycasemember-post?view=graph-rest-1.0"
    note: "Role groups are added under Role groups > Add on the same page."
  - governs: "Which mailboxes and sites an eDiscovery manager can search (search permissions filters)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "New-ComplianceSecurityFilter -FilterName <name of filter> -Users <user or role group> -Filters <filter> -Action All"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-compliancesecurityfilter?view=exchange-ps"
    note: "Needs Organization Management plus the eDiscovery administrator role. Does not cover Exchange public folders."
  - governs: "Creation of a case hold policy"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Cases > case > Hold policies > Create policy"
      docs: "https://learn.microsoft.com/purview/edisc-hold-create"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/legalHolds"
      docs: "https://learn.microsoft.com/graph/api/security-ediscoverycase-post-legalholds?view=graph-rest-1.0"
    note: "The request body sets displayName (required) and contentQuery. Mailboxes and sites are added to the policy as separate user and site sources."
  - governs: "Deleting Copilot and AI application data returned by a search"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseID}/searches/{ediscoverySearchID}/purgeData"
      docs: "https://learn.microsoft.com/purview/edisc-search-copilot-data"
    note: "Needs the Search And Purge role. Remove holds and retention policies on the mailbox first, or the data is retained."
  - governs: "Whether new cases default to premium eDiscovery features"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Settings > eDiscovery > General > eDiscovery (Premium)"
      docs: "https://learn.microsoft.com/purview/edisc-settings-general"
    api: null
    note: "eDiscovery Administrators only. Affects new cases only; not available with Microsoft 365 Enterprise E3. Each case can override it."
confidence: "high"
dependents: 73
changes:
  - date: "2026-11-19"
    note: "New page: explains Purview eDiscovery cases, holds, roles, search permissions filters, licensing, pay-as-you-go billing and the controls that bound them."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 99 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected group membership for the eDiscovery Manager role, narrowed the hold control to creating a policy, and added the -Action parameter, request-body notes and conflicting limits between Microsoft pages."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 120 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 144 statements confirmed"
  - date: "2026-12-14"
    note: "Re-checked against Microsoft Learn: completed the role-group path, added the 30-day delay hold, the Premium case-type caveat, app-only API licensing and Copilot memory item class; dropped the shared-mailbox hold rule and the administrator-licence conflict, which the current pages no longer state."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 121 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 122 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 119 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 119
  confirmed: 117
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "f61d3668aaf808ee1e34c526883abfb6"
---

## What it is

Microsoft Purview eDiscovery is the Microsoft 365 tool for finding and delivering electronic content that can be used as evidence in investigations and legal cases. The work happens inside a **case**, which holds the searches, holds and review sets of one investigation and has its own member list.

One search can cover Exchange Online mailboxes, OneDrive, SharePoint, Microsoft Teams, Microsoft 365 Groups and Viva Engage. Content that other Microsoft 365 apps store in mailboxes and sites is included. All prompts and responses from AI applications are stored in the user's mailbox, so Copilot interactions are searched, held and exported like other mailbox items, each identified by an item class (for example `IPM.SkypeTeams.Message.Copilot.*` for Microsoft 365 Copilot; Copilot memories are `IPM.Contact`).

### The parts

| Part | What it does |
| --- | --- |
| Search | Keyword queries and conditions, with statistics and samples |
| Hold | Preserves content in chosen mailboxes and sites during the investigation |
| Export | Copies results from their original location into a package to download |
| Review set (premium) | A Microsoft-provided Azure Storage location holding copies of collected items to filter, tag and analyse |
| Search and delete | Removes harmful or high-risk email, Teams chat messages and Copilot and AI application data |

Review sets, analytics, tagging, decryption and app-only Graph access are premium features. Who can do any of this is set by [Purview role groups](/concepts/role-groups/), case membership and search permissions filters.

## Why it matters

eDiscovery decides who can read other people's mail, files, chats and Copilot conversations, and which of that content survives deletion while a case is open. Reach is set in three separate places: role-group membership admits a person to eDiscovery, case membership admits them to a case, and search permissions filters narrow which mailboxes and sites their searches reach. Microsoft describes the eDiscovery Administrator as able to view and access all cases, and advises limiting the number of people who hold it.

A hold is an investigation tool, not a retention scheme: Microsoft points to retention policies and labels for long-term retention unrelated to investigations (see [Microsoft Purview retention](/concepts/retention/)). For new content types the question is whether they land in a mailbox or site eDiscovery can search, and under which item class.

## Cost and licensing

The Microsoft Purview service description marks **eDiscovery (standard)** for sites, files and email as Included in every plan column it lists, including Office 365 E3 and Microsoft 365 E3. **eDiscovery (premium)** is Included for E5-level plans, the Microsoft Purview Suite and Microsoft 365 E5 eDiscovery and Audit, and Not included for Office 365 E3/A3/G3/F3 and Microsoft 365 E3. The service description gives custodians of held or searched data, and owners of held mailboxes and sites, as examples of users benefiting from the service.

- **Holds:** every user whose content is preserved needs an eligible licence; Office 365 F1 and F3 do not include the rights to be the target of a hold.
- **Premium analysis:** to analyse a user's data with premium features, that user needs an Office 365 E5 or Microsoft 365 E5 licence, or an E1 or E3 licence plus the Microsoft Purview Suite or eDiscovery and Audit add-on. Case members who use premium features do not need an E5 licence.
- **Pay-as-you-go (Azure):** storage for Microsoft 365 data and Microsoft 365 AI data (such as Microsoft 365 Copilot) is included in the enterprise subscription. Non-Microsoft 365 AI data (Copilot in Fabric, Security Copilot, connected and cloud AI apps) is billed when exported directly, added to a review set or exported through Graph; search, hold and case management processes are not billed. Charges are calculated daily across active and closed cases and appear in the Azure portal.
- **Graph APIs with E3 eDiscovery licences** need a pay-as-you-go Azure subscription. Only Export API usage is billed, by volume above a monthly free amount. The billing page refers to the Microsoft Purview pricing page for the per-GB rate.

## Risks and limits

- **eDiscovery Administrators reach every case.** They can access case data for any case in the organisation. Keep the role small.
- **A case can be orphaned.** If its only member leaves, nobody, including Organization Management, can open it except an eDiscovery Administrator, who can add a new member.
- **Role-group edits remove case access.** Adding or removing a role on a role group that is a case member removes it from every case it belongs to.
- **Group type matters.** The eDiscovery Managers subgroup accepts mail-enabled security groups, not distribution groups or Microsoft 365 Groups; a mail-enabled security group cannot be a case member or an eDiscovery Administrator.
- **Holds are snapshots and are slow.** Group membership is captured when the hold policy is created; later members are not held. A hold can take up to 24 hours to take effect. A hold on a subsite lands on the parent site, and SharePoint Recycle Bin content is not indexed.
- **Releasing a hold is delayed.** Removing a location from a hold applies a 30-day delay hold before content can be purged.
- **Filters have a ceiling and a gap.** A search query can have at most 100 conditions, counting the query and every permissions filter applied to the user. Filters cannot limit who searches Exchange public folders.
- **Deleting Copilot data needs holds removed first.** A hold or retention policy left on the mailbox keeps the data. The AI-data page allows up to 10 items per mailbox at a time; the purgeData reference says a maximum of 100 items per location. Deleting a conversation does not delete the associated Copilot memory.
- **The premium toggle is not an entitlement.** All cases created in the portal are the Premium type regardless of licence, and access to premium features is not governed by the case settings toggle.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds eDiscovery Manager and eDiscovery Administrator permissions</strong><br><small>Tenant</small><br><small class="controls__note">Needs Organization Management or Role Management. The cmdlet adds a mail-enabled security group to the eDiscovery Managers subgroup only, not to eDiscovery Administrators.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember &quot;eDiscoveryManager&quot; -Member &lt;name of security group&gt;</code> <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and role groups are members of an eDiscovery case</strong><br><small class="controls__note">Role groups are added under Role groups &gt; Add on the same page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Cases › case › Case settings › Access and permissions › Users › Add <a href="https://learn.microsoft.com/purview/edisc-settings-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/caseMembers</code> <a href="https://learn.microsoft.com/graph/api/security-ediscoverycasemember-post?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which mailboxes and sites an eDiscovery manager can search (search permissions filters)</strong><br><small>User</small><br><small class="controls__note">Needs Organization Management plus the eDiscovery administrator role. Does not cover Exchange public folders.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-ComplianceSecurityFilter -FilterName &lt;name of filter&gt; -Users &lt;user or role group&gt; -Filters &lt;filter&gt; -Action All</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-compliancesecurityfilter?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Creation of a case hold policy</strong><br><small class="controls__note">The request body sets displayName (required) and contentQuery. Mailboxes and sites are added to the policy as separate user and site sources.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Cases › case › Hold policies › Create policy <a href="https://learn.microsoft.com/purview/edisc-hold-create" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/legalHolds</code> <a href="https://learn.microsoft.com/graph/api/security-ediscoverycase-post-legalholds?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deleting Copilot and AI application data returned by a search</strong><br><small class="controls__note">Needs the Search And Purge role. Remove holds and retention policies on the mailbox first, or the data is retained.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseID}/searches/{ediscoverySearchID}/purgeData</code> <a href="https://learn.microsoft.com/purview/edisc-search-copilot-data" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new cases default to premium eDiscovery features</strong><br><small>Tenant</small><br><small class="controls__note">eDiscovery Administrators only. Affects new cases only; not available with Microsoft 365 Enterprise E3. Each case can override it.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Settings › eDiscovery › General › eDiscovery (Premium) <a href="https://learn.microsoft.com/purview/edisc-settings-general" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Roles.** Assigning eDiscovery permissions needs the Organization Management role group or the Role Management role. Creating search permissions filters needs Organization Management plus the eDiscovery administrator role. Deleting AI data needs the Search And Purge role, which Data Investigator and Organization Management hold by default.

**How the controls interact.** Role groups admit a person to eDiscovery, case membership admits them to a case, and a permissions filter narrows what their searches reach. The premium default applies to new cases only and can be overridden per case. App-only Graph authentication requires a case with premium features enabled.

**Monitoring.** The audit log records eDiscovery activity, including CaseAdded, HoldCreated and PurviewSearchAdded; see [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- List the members of the eDiscovery Manager role group and its eDiscovery Administrators subgroup, and reduce the administrators to those who need every case.
- Find cases with a single member and add a second member before that person leaves.
- Confirm that users placed on hold have a licence with hold rights, and re-add groups to holds after membership changes.
- Check whether search permissions filters exist where managers should search only part of the tenant, and count the conditions that apply to each user.
- Confirm whether an Azure pay-as-you-go subscription is linked for eDiscovery, and exclude non-Microsoft 365 AI data from exports that should not be billed.
- Review the eDiscovery (Premium) default toggle against the licences you hold.

## Open questions

- Will Microsoft offer a portal path for search permissions filters? At the time of writing (December 2026) they are documented only as Security & Compliance PowerShell cmdlets.
- Can the tenant-wide eDiscovery (Premium) default be scripted? Microsoft documents only the portal toggle.
- Which limit applies to purging Copilot data: 10 items per mailbox or 100 items per location?
- Will the item class table for AI data be updated as each new Copilot feature ships?

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Premium analysis / licensing: Case members using premium features do not need an E5 licence. | Found: Administrators, compliance officers, or legal personnel who are assigned to cases as members and use premium eDiscovery features to collect, view, and analyze data don't need an E5 license. | Fix: Attribute the existing sentence to the permissions article. Add: "The Microsoft Purview service description gives different guidance: when premium features are used, both the user whose data is analysed and the administrator performing the analysis must have the appropriate licence or add-on." Cite https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description. | Source: https://learn.microsoft.com/purview/edisc-permissions
- [supported, minor] Risks and limits: The premium toggle / behaviour: Access to premium features is not governed by the case settings toggle. | Found: Access to premium features isn't governed by the case settings toggle. | Fix: Attribute this statement to the case-management article and append: "Microsoft's case-settings article nevertheless instructs users to turn on the eDiscovery (Premium) toggle to use premium features in the selected case (https://learn.microsoft.com/purview/edisc-settings-cases)." | Source: https://learn.microsoft.com/purview/edisc-cases-manage
- [supported, minor] controls[1].api; Governance controls: second row / command: POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/caseMembers adds a user or role group to a case. | Found: POST /security/cases/ediscoveryCases/{ediscoveryCaseId}/caseMembers | Fix: Keep the call. Add to controls[1].note and the rendered row: "The request body sets recipientType to user or roleGroup and identifies the member with id, smtpAddress for a user, or displayName for a role group." | Source: https://learn.microsoft.com/graph/api/security-ediscoverycasemember-post?view=graph-rest-1.0
- [supported, minor] controls[3].note; Governance controls: fourth row / behaviour: Site sources are added to hold policies separately. | Found: POST /security/cases/ediscoveryCases/{ediscoveryCaseId}/legalHolds/{ediscoveryHoldPolicyId}/siteSources | Fix: Add https://learn.microsoft.com/graph/api/security-ediscoveryholdpolicy-post-sitesources?view=graph-rest-1.0 to sources for the existing site-source statement. Also add https://learn.microsoft.com/purview/edisc-settings-cases to sources when citing its conflicting premium-toggle guidance. These are the supporting Microsoft pages read in this run that are missing from the page's source list. | Source: https://learn.microsoft.com/graph/api/security-ediscoveryholdpolicy-post-sitesources?view=graph-rest-1.0
- [supported, minor] controls[4].api; Governance controls: fifth row / command: POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseID}/searches/{ediscoverySearchID}/purgeData deletes AI data returned by a search. | Found: Use the value `https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases/{ediscoveryCaseID}/searches/{ediscoverySearchID}/purgeData` in the address bar of the request query | Fix: Keep the call. Add to controls[4].note and the rendered row: "The request-body properties purgeAreas and purgeType select the locations and deletion mode." Cite the existing source https://learn.microsoft.com/graph/api/security-ediscoverysearch-purgedata?view=graph-rest-1.0, which documents mailboxes or teamsMessages and recoverable or permanentlyDelete. | Source: https://learn.microsoft.com/purview/edisc-search-copilot-data
- [supported, minor] Governance controls: Roles / role: Data Investigator has Search And Purge by default. | Found: The Data Investigator and Organization Management role groups have this role by default. | Fix: Attribute the default-role sentence to the AI-data article and append: "The purgeData API reference instead says Search And Purge is only available to Organization Management members: https://learn.microsoft.com/graph/api/security-ediscoverysearch-purgedata?view=graph-rest-1.0." | Source: https://learn.microsoft.com/purview/edisc-search-copilot-data
- [contradicted, minor] What to check: Azure subscription linkage / consistency: The Azure subscription linkage control the checklist asks administrators to check is represented in the controls table. | Found: Checklist: "Confirm whether an Azure pay-as-you-go subscription is linked for eDiscovery". The table covers role assignment, case membership, search filters, hold creation, AI-data deletion and the premium default, but not subscription linkage. | Fix: Remove "Confirm whether an Azure pay-as-you-go subscription is linked for eDiscovery, and" from the fifth checklist bullet. Together with the export-exclusion correction, remove that bullet; do not add a control row.
- [contradicted, minor] What to check: export exclusions / consistency: The export exclusion control the checklist asks administrators to set is represented in the controls table. | Found: Checklist: "exclude non-Microsoft 365 AI data from exports that should not be billed". The table's search permissions filters limit managers' reach, not the export-data exclusions in this checklist bullet. | Fix: Remove "exclude non-Microsoft 365 AI data from exports that should not be billed" from the fifth checklist bullet. Together with the subscription-linkage correction, remove that bullet; do not add a control row.
-->
