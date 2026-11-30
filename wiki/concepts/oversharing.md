---
kind: "concept"
title: "Oversharing: what can Copilot surface that people should not see, and how do you find and fix it?"
slug: "oversharing"
summary: "Oversharing is content open to more people than need it. Copilot respects existing permissions, so it can surface overshared content to anyone with access. Administrators find it with SharePoint and Purview reports and contain or fix it with site and sharing controls."
created: "2026-11-29"
updated: "2026-11-30"
version: 2
tags: ["oversharing","sharepoint","onedrive","sharing","sharepoint-advanced-management","dspm","m365-copilot","purview","restricted-content-discovery","information-protection"]
covers: []
sources:
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Secure and govern Microsoft Copilot: Foundational deployment guidance"
    url: "https://learn.microsoft.com/copilot/plan/secure-govern-copilot-foundational-deployment-guidance"
    kind: "learn"
  - title: "Prevent oversharing with data risk assessments from Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-oversharing"
    kind: "learn"
  - title: "Setup tasks for Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-setup"
    kind: "learn"
  - title: "Permissions for Data Security Posture Management"
    url: "https://learn.microsoft.com/purview/data-security-posture-management-permissions"
    kind: "learn"
  - title: "Data access governance reports for SharePoint and OneDrive sites"
    url: "https://learn.microsoft.com/sharepoint/data-access-governance-reports"
    kind: "learn"
  - title: "Get ready for Microsoft 365 Copilot and agents with SharePoint Advanced Management"
    url: "https://learn.microsoft.com/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management"
    kind: "learn"
  - title: "Start-SPODataAccessGovernanceInsight"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spodataaccessgovernanceinsight?view=sharepoint-ps"
    kind: "learn"
  - title: "Restrict SharePoint site access with Microsoft 365 groups and Microsoft Entra security groups"
    url: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    kind: "learn"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Prerequisites for SharePoint Advanced Management"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites"
    kind: "learn"
  - title: "SharePoint Advanced Management features in Microsoft Copilot licenses"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license"
    kind: "learn"
  - title: "Initiate site access reviews for data access governance reports"
    url: "https://learn.microsoft.com/sharepoint/site-access-review"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Configure sharing agents with embedded maker credentials"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/configure-sharing-agents-embedded-maker-credentials"
    kind: "learn"
related: ["restricted-content-discovery","sensitivity-labels","agent-identity","role-groups","auditing","microsoft-purview-dspm-data-risk-assessments-item-level-investigation-and-remediati-523202","m365-copilot-files-found-via-chat-search-can-be-now-analyzed-by-code-interpreter","copilot-studio-safe-sharing-credential-oversharing"]
controls:
  - governs: "Organisation-level external sharing level for SharePoint and OneDrive"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > External sharing"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -SharingCapability <SharingCapabilities>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    note: "OneDrive has its own -OneDriveSharingCapability parameter. Requires a SharePoint Online administrator."
  - governs: "Whether site-level access restriction can be used in the organisation"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Access control > Site-level access restriction > Allow access restriction"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableRestrictedAccessControl $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    note: "Must be on before any site can be restricted; can take up to one hour."
  - governs: "Which groups' members can open a given site, in Copilot and search as well"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restricted site access > Edit > Restrict SharePoint site access to only users in specified groups"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictedAccessControl $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps"
    note: "Groups are set with -RestrictedAccessControlGroups; up to 10 per site. Needs SharePoint Advanced Management. On shared channel sites it applies only to internal users in the resource tenant."
  - governs: "Oversharing baseline: report of sites by number of permissioned users"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Reports > Data access governance > Snapshot reports > View reports"
      docs: "https://learn.microsoft.com/sharepoint/data-access-governance-reports"
    api:
      kind: "powershell"
      call: "Start-SPODataAccessGovernanceInsight -ReportEntity PermissionedUsers -Workload SharePoint -ReportType Snapshot -Name <report-name> -CountOfUsersMoreThan <number>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spodataaccessgovernanceinsight?view=sharepoint-ps"
    note: "Requires a SharePoint Advanced Management licence and the SharePoint administrator role."
  - governs: "Custom data risk assessments, including item-level scanning and remediation of overshared SharePoint items"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "DSPM > Discover > Data risk assessments > Create custom assessment > Scan level > Item-level"
      docs: "https://learn.microsoft.com/purview/data-security-posture-management-oversharing"
    api: null
    note: "Item-level scanning needs a registered Microsoft Entra application, authenticated on the Scan level page."
confidence: "medium"
dependents: 47
changes:
  - date: "2026-11-29"
    note: "New concept page: how Copilot surfaces overshared content, how DAG reports and DSPM data risk assessments find it, and the SharePoint controls that contain and fix it."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 91 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: Copilot surfaces existing oversharing; Restricted Content Discovery limits discovery but not summaries of open documents; SAM base-licence prerequisite added; restricted site access on shared channel sites covers internal users only; DAG path includes Snapshot reports."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-11-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 106
  confirmed: 106
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8c28022080d5e0d15f088542b4e7f54e"
---

## What it is

**Oversharing** is Microsoft's term for content that more people can open than need to: a site readable by the whole organisation, a file with an "Anyone" link, an item shared with *Everyone except external users* (EEEU, the built-in group of every internal user). Copilot can surface content that is already overshared. Microsoft's architecture guidance says Copilot respects existing SharePoint and OneDrive permissions, so content that is already overshared can be surfaced to anyone who has access.

### How it works

Copilot grounds its responses in the data a user already has permission to access. Oversharing is therefore a matter of permissions, sharing links and group membership, and Microsoft's deployment blueprint makes remediating it the first of its three pillars. The tools fall into three steps:

| Step | Tool | What it does |
|---|---|---|
| Find | Data access governance (DAG) reports, part of SharePoint Advanced Management (SAM) | Per-site reports of permissions, sharing links and EEEU sharing |
| Find | Data risk assessments in Microsoft Purview Data Security Posture Management (DSPM) | A weekly default scan of the top 100 SharePoint sites by usage, plus custom and item-level scans |
| Contain | [Restricted Content Discovery](/concepts/restricted-content-discovery/), restricted site access, a DLP policy for Copilot | Limit a site's content in organisation-wide search and Copilot discovery (this does not prevent summarising an open document), limit a site to named groups, or stop Copilot summarising labelled items |
| Fix | Sharing settings, site access reviews, sensitivity labels, retention | Narrow sharing, have site owners correct permissions, label or delete old content |

Microsoft describes these SharePoint, OneDrive and Purview controls as limiting what Copilot can discover and reference without changing the underlying user permissions. Containment buys time; the fix step is what removes the exposure.

A few briefings use the word in another sense: Copilot Studio agents shared together with credentials the maker supplied. That is a question of whose identity an agent uses, explained in [Agent identity](/concepts/agent-identity/) and shown in [this briefing](/features/copilot-studio-safe-sharing-credential-oversharing/).

## Why it matters

Oversharing decides how safe a Copilot rollout is. Microsoft's DSPM guidance says generative AI amplifies the problem, because AI can proactively surface content that is obsolete, over-permissioned or lacking governance controls. A site the whole organisation could read but nobody browsed becomes an answer to a prompt, and every feature that widens what Copilot reads, such as [code interpreter on files found by search](/features/m365-copilot-files-found-via-chat-search-can-be-now-analyzed-by-code-interpreter/), inherits it.

The starting point is permissive: Microsoft's SharePoint readiness guidance says that by default SharePoint sets sharing settings to the most permissive option. The DSPM default assessment runs weekly on its own, so it is the quickest first view, but it covers only the 100 most-used sites. Restricted site access has to be allowed for the organisation before it can be set on any site.

## Cost and licensing

**SharePoint Advanced Management.** DAG reports, site access reviews and restricted site access each point to the SAM prerequisites. The prerequisites also require a base licence: Office 365 E3, E5 or A5; Microsoft 365 E1, E3, E5 or A5; or Microsoft 365 GCC, GCC-High or DoD. With that base, the page says an organisation gets SAM capabilities to support a Copilot deployment when at least one user is assigned a Microsoft Copilot licence, when a subscription with SharePoint K, P1 or P2 adds the *SharePoint Advanced Management Plan 1* add-on, or with Microsoft 365 E7. Some features, such as restricted site creation, need the Plan 1 add-on. In the list of SAM features that come with Copilot licences, the sensitivity label report is marked as requiring E5 or G5. The cmdlet reference says a SAM licence is required to run DAG reports. Administrators with Microsoft 365 E5 alone can open DAG reporting, but get no snapshot reports or remedial actions, and activity reports return up to 10,000 sites.

**Data Security Posture Management.** The DSPM pages refer licensing to the Microsoft Purview service description. The DSPM setup page says some options need pay-as-you-go billing, and the portal shows a notice where that billing model applies.

## Risks and limits

- **Containment leaves the item reachable.** A DLP policy for Copilot keeps Copilot from summarising labelled files and emails, but Copilot can still return a link so the user can open the item outside Copilot. The permission itself is unchanged.
- **Restricted site access needs both conditions.** Adding people to a control group does not give them access; they need site or content permission as well. Users outside the groups cannot open the site even with prior permissions or a link, and Copilot and organisation-wide search honour the policy. For shared channel sites, this restriction applies only to internal users in the resource tenant. External participants from another tenant are not evaluated against it; their access remains determined by shared-channel and associated SharePoint site permissions. Up to 10 groups per site.
- **Teams channel sites are separate.** A restricted site access policy on a team-connected site does not apply to its shared or private channel sites; set each one.
- **The DSPM default assessment misses less-used sites.** It covers the top 100 SharePoint sites by usage. First results take 4 days; custom assessment results need at least 48 hours, do not update, and expire after 30 days unless duplicated.
- **Item-level scanning is narrow.** It works on SharePoint sites only, up to 10 sites, not OneDrive, and flags items that have a sharing link for external or anonymous users. Use DAG permission reports for broad internal access. Each location is capped at 200,000 items.
- **Removing a sharing link can block legitimate users.** Microsoft says to use it sparingly; the owner then has to set a less permissive link.
- **Site access reviews stop at SharePoint.** They do not cover OneDrive accounts, start from the report view for up to 100 sites at a time, and, like DAG reports, are unavailable in Microsoft 365 operated by 21Vianet.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation-level external sharing level for SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">OneDrive has its own -OneDriveSharingCapability parameter. Requires a SharePoint Online administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SharingCapability &lt;SharingCapabilities&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether site-level access restriction can be used in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Must be on before any site can be restricted; can take up to one hour.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Access control › Site-level access restriction › Allow access restriction <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableRestrictedAccessControl $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups' members can open a given site, in Copilot and search as well</strong><br><small>Site</small><br><small class="controls__note">Groups are set with -RestrictedAccessControlGroups; up to 10 per site. Needs SharePoint Advanced Management. On shared channel sites it applies only to internal users in the resource tenant.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restricted site access › Edit › Restrict SharePoint site access to only users in specified groups <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictedAccessControl $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Oversharing baseline: report of sites by number of permissioned users</strong><br><small>Tenant</small><br><small class="controls__note">Requires a SharePoint Advanced Management licence and the SharePoint administrator role.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Reports › Data access governance › Snapshot reports › View reports <a href="https://learn.microsoft.com/sharepoint/data-access-governance-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Start-SPODataAccessGovernanceInsight -ReportEntity PermissionedUsers -Workload SharePoint -ReportType Snapshot -Name &lt;report-name&gt; -CountOfUsersMoreThan &lt;number&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spodataaccessgovernanceinsight?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Custom data risk assessments, including item-level scanning and remediation of overshared SharePoint items</strong><br><small>Tenant</small><br><small class="controls__note">Item-level scanning needs a registered Microsoft Entra application, authenticated on the Scan level page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>DSPM › Discover › Data risk assessments › Create custom assessment › Scan level › Item-level <a href="https://learn.microsoft.com/purview/data-security-posture-management-oversharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Roles.** DAG reports are opened with SharePoint administrator credentials. `Set-SPOSite` needs a SharePoint Online administrator who is also a site collection administrator. In DSPM, the Microsoft Entra Compliance Administrator and Global Administrator roles and the Microsoft Purview Compliance Administrator role group can view, create and edit; see [role groups](/concepts/role-groups/).

**How the controls interact.** Each site's sharing setting must be the same as or more restrictive than the organisation's, and the OneDrive setting can be more restrictive than SharePoint's but not more permissive. Allowing site-level access restriction can take up to an hour to take effect. Delegating restricted site access to site admins is off by default (`Set-SPOTenant -DelegateRestrictedAccessControlManagement $true` turns it on), and site admins must give a justification for changes. By default, sharing a site and its content does not follow the restricted site access policy; `Set-SPOTenant -AllowSharingOutsideRestrictedAccessControlGroups $false` restricts it.

**Elsewhere.** Restricted Content Discovery and DLP for Copilot have their own pages: [Restricted Content Discovery](/concepts/restricted-content-discovery/), [sensitivity labels](/concepts/sensitivity-labels/). Site access reviews are started from a DAG report. Applying, removing and changing restricted site access, and site admins' justifications, are logged as audit events in the Microsoft Purview portal ([auditing](/concepts/auditing/)).

## What to check

- Record the external sharing level for SharePoint and OneDrive under Policies > Sharing in the SharePoint admin centre.
- Run the DAG site permissions report and list the sites with the most permissioned users and EEEU access.
- Open DSPM > Discover > Data risk assessments, read the default assessment and run a custom assessment for sensitive sites outside the top 100.
- Confirm whether site-level access restriction is allowed for the organisation and which sensitive sites use it.
- Check that the shared and private channel sites of restricted teams carry their own restriction.

## Open questions

- Will item-level scanning in data risk assessments extend to OneDrive and to more than 10 SharePoint sites? Watch the DSPM oversharing page.
- Which DSPM options used against oversharing fall under pay-as-you-go billing, and at what rate?
- Will Microsoft publish an API or cmdlet to create and run data risk assessments?

<!-- verifier-findings (2026-11-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Contain table row / applicability: Restricted Content Discovery limits SharePoint content in organization-wide search and Copilot discovery. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses | Fix: Add: 'The SAM features table describes an exception for recent interactions, whereas the Restricted Content Discovery page says recently interacted files are included in the restriction.' Cite https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license and https://learn.microsoft.com/sharepoint/restricted-content-discovery. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] Why it matters: code interpreter example; sources / behaviour: Code interpreter can analyze files found through Copilot Chat search. | Found: Copilot's code interpreter can now analyze files found via enterprise search in Chat, even if they weren't manually uploaded or linked. | Fix: Add the Microsoft pages relied on but not cited, together: https://learn.microsoft.com/microsoft-365/copilot/release-notes#april-7,-2026 for code interpreter; https://learn.microsoft.com/security/zero-trust/copilots/zero-trust-microsoft-365-copilot#step-7-deploy-or-validate-minimum-user-permissions-to-data for the oversharing definition; https://learn.microsoft.com/sharepoint/data-access-governance-site-permissions-report for the baseline report's final navigation. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#april-7,-2026
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Tenant access restriction is enabled at SharePoint admin center > Policies > Access control > Site-level access restriction > Allow access restriction. | Found: Expand Policies and select Access control. Select Site-level access restriction. Select Allow access restriction and then select Save. | Fix: Keep the path from the restricted-access-control page. Add: 'The SharePoint readiness guide instead labels the option Enable site access restriction; the control's own article gives Site-level access restriction > Allow access restriction.' Cite https://learn.microsoft.com/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management alongside https://learn.microsoft.com/sharepoint/restricted-access-control. | Source: https://learn.microsoft.com/sharepoint/restricted-access-control
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The baseline report is reached through SharePoint admin center > Reports > Data access governance > Snapshot reports > View reports. | Found: From the Data access governance landing page, select View reports under Site permissions across your organization. | Fix: Replace the path with 'Reports > Data access governance > Snapshot reports > Site permissions across your organization > View reports' and set controls[3].ui.docs to https://learn.microsoft.com/sharepoint/data-access-governance-site-permissions-report. The omitted report heading distinguishes this button from other View reports buttons; the cited overview and already cited readiness guide establish the preceding navigation. | Source: https://learn.microsoft.com/sharepoint/data-access-governance-site-permissions-report
- [supported, minor] controls[4].ui; Governance controls table; What to check / admin-path: Item-level assessment scanning is at Microsoft Purview portal > DSPM > Discover > Data risk assessments > Create custom assessment > Scan level > Item-level. | Found: For oversharing insights in SharePoint and OneDrive, use the Microsoft 365 tab Select Item-level on the Scan level page, and then Authenticate to specify the Entra application information. | Fix: Add the assessment-list tab: 'DSPM > Discover > Data risk assessments > Microsoft 365 > Create custom assessment > Scan level > Item-level'. In What to check, use 'DSPM > Discover > Data risk assessments > Microsoft 365' when directing readers to the SharePoint default assessment. | Source: https://learn.microsoft.com/purview/data-security-posture-management-oversharing
-->
