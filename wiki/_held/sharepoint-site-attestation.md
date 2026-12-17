---
title: "SharePoint: site attestation policies ask owners to confirm sites are still needed"
slug: "sharepoint-site-attestation"
roadmapId: 494159
topic: "modern-work"
products: ["SharePoint"]
summary: "A SharePoint Advanced Management policy asks site owners or admins to confirm, on a schedule, that a site is still needed and correctly set up, and can make unattested sites read-only or archive them. Nothing runs until a SharePoint admin creates a policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Part of SharePoint Advanced Management: available when at least one user has a Microsoft Copilot licence, through the SharePoint Advanced Management Plan 1 add-on, or with Microsoft 365 E7, on a qualifying base subscription. The archive action needs Microsoft 365 Archive, billed pay-as-you-go per GB archived."
audiences: ["m365-admin","service-owner","change-adoption","finops"]
tags: ["sharepoint","sharepoint-advanced-management","lifecycle","governance","stale-content","m365-archive","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 494159"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=494159"
    kind: "roadmap"
  - title: "Request recurring site attestations for SharePoint sites"
    url: "https://learn.microsoft.com/sharepoint/request-site-attestations"
    kind: "learn"
  - title: "SharePoint site lifecycle management"
    url: "https://learn.microsoft.com/sharepoint/site-lifecycle-management"
    kind: "learn"
  - title: "Prerequisites for SharePoint Advanced Management"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites"
    kind: "learn"
  - title: "SharePoint Advanced Management features in Microsoft Copilot licenses"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license"
    kind: "learn"
  - title: "Set up Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-pricing"
    kind: "learn"
  - title: "Set-SPOSiteArchiveState"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    kind: "learn"
videos: []
related: ["sharepoint-governance-reviews-dashboard-for-site-owners","oversharing"]
controls:
  - governs: "Whether a site attestation policy only reports (Simulation) or sends requests and enforces (Active)"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Finish > Policy mode"
      docs: "https://learn.microsoft.com/sharepoint/request-site-attestations"
    api: null
    note: "SharePoint administrator. Active mode runs monthly and can apply enforcement actions; Simulation runs once and reports."
  - governs: "Which sites a policy asks to be attested, and which are excluded"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Set policy scope"
      docs: "https://learn.microsoft.com/sharepoint/request-site-attestations"
    api: null
    note: "CSV of up to 10,000 URLs, or sites at scale by template, sensitivity label, creation source and retention status; up to 100 sites excluded."
  - governs: "Attestation frequency, who attests, excluded recipients and the action on unattested sites"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Configure policy"
      docs: "https://learn.microsoft.com/sharepoint/request-site-attestations"
    api: null
    note: "Actions after three notifications: Do nothing, Read-only access, or Archive sites after mandatory read-only period (3, 6, 9 or 12 months)."
  - governs: "Whether Microsoft 365 Archive is turned on, which the archive action depends on"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Archive > Connect a policy > Connection status"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "Needs a pay-as-you-go billing policy linked to an Azure subscription first. Tenants on the earlier flow use Settings > Org settings > Pay-as-you-go services."
  - governs: "Reactivating a site that the policy archived"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Archived sites > site > Reactivate"
      docs: "https://learn.microsoft.com/sharepoint/request-site-attestations"
    api:
      kind: "powershell"
      call: "Set-SPOSiteArchiveState -Identity <site-url> -ArchiveState Active"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    note: "Only tenant admins can reactivate an archived site. The cmdlet reference still describes charges after seven days, but Archive pricing says SharePoint reactivation fees were eliminated on March 31, 2025."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-06-23T23:15:26"
changes:
  - date: "2026-12-03"
    note: "New briefing: site attestation policy settings, SharePoint Advanced Management licensing and Microsoft 365 Archive costs of the archive action."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: added the Open step to the policy paths; Archive storage is charged only above the tenant's storage quota; reactivation fees were eliminated in March 2025; risk lowered to Low."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 104 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 105 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-17"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 105
  confirmed: 102
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "2393510656f7c5cbba1deaf62858ca89"
---

## What's changing

SharePoint adds a third site lifecycle management policy type, the site attestation policy, alongside site ownership and inactive site policies. A SharePoint administrator creates a policy in the SharePoint admin center that sends attestation requests to site owners, site admins or both, who confirm that the site is still needed and that its ownership, membership, permissions and sharing settings remain appropriate.

The administrator chooses which sites are in scope (a CSV of up to 10,000 URLs, or sites selected at scale by template, sensitivity label, creation source and retention status, with up to 100 sites excluded), how often each site must be attested (3, 6 or 12 months) and what happens after three monthly notifications go unanswered: **Do nothing**, **Read-only access**, or **Archive sites after mandatory read-only period**, which archives the site through Microsoft 365 Archive after 3, 6, 9 or 12 months read-only. A policy runs in **Simulation** mode (once, report only) or **Active** mode (monthly, with notifications and enforcement). Recently attested and newly created sites are skipped.

The roadmap item lists the feature as In development, targeted for August CY2025, for Worldwide (Standard Multi-Tenant) on the web. Microsoft Learn already documents how to create the policy, and the SharePoint Advanced Management licensing table lists site attestation in simulation and active mode for Microsoft Copilot (WW), (GCC), (GCC-H) and (DoD). The roadmap status has not caught up with the documentation.

## Why it matters

Unlike inactive site policies, which work from detected activity, this policy asks named people for an explicit review, so it gives a tenant a recurring, recorded answer to "does anyone still stand behind this site and who can see it". That is useful evidence for oversharing reviews before or during a Copilot deployment, and the downloadable report records who last attested each site and when.

The cost of getting it wrong falls on site owners. With an enforcing action, a site whose owners ignore or never receive three monthly emails becomes read-only, and only a tenant admin can unlock it; with the archive action it later moves to Microsoft 365 Archive, where storage charges apply only when the tenant's combined active and archived SharePoint storage exceeds its licensed storage quota ([Archive pricing](https://learn.microsoft.com/microsoft-365/archive/archive-pricing)). Nothing happens unless a SharePoint administrator creates a policy, so the decision is when and how hard to enforce.

## Risk assessment

**Data exposure**
- The policy asks owners to confirm that members, permissions and sharing remain appropriate; its own enforcement actions are read-only and archive.
- The detailed CSV report lists the email addresses of every site owner and site admin, sensitivity label, storage and last activity per site; treat downloaded reports as internal governance data.

**Security & identity**
- Requests arrive as Outlook Actionable Messages from noreply@sharepoint.com unless a custom sender domain is set up; owners trained to distrust unexpected action emails may ignore them, which drives sites towards enforcement.
- Excluding a user or group from notifications does not exclude the site from evaluation; check in Simulation mode how the report treats sites that have no one to notify before going Active.

**Autonomy & actions**
- In Active mode the policy runs monthly and, as configured, applies the read-only or archive action automatically once three monthly notifications go unanswered.
- Disabling or deleting a policy stops future actions but does not reverse sites already made read-only or archived.

**Change & support**
- Site owners cannot remove read-only mode themselves and must contact a tenant admin; only tenant admins can reactivate an archived site. Expect help-desk tickets after the first enforcement cycle.
- A site made read-only by one lifecycle policy drops out of the scope of other policy types, so overlapping ownership, inactivity and attestation policies can produce outcomes that are hard to predict.

## Cost and licensing

**Licence.** The feature page points to the [SharePoint Advanced Management prerequisites](https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites): a base licence such as Office 365 E3, E5 or A5 or Microsoft 365 E1, E3, E5 or A5, plus one of: at least one user assigned a Microsoft Copilot licence; SharePoint K, P1 or P2 with the *SharePoint Advanced Management Plan 1* add-on; or Microsoft 365 E7. The [Copilot licence features page](https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license) lists site attestation policy, simulation and active mode, as included in Microsoft Copilot licences.

**Meter.** The archive action relies on [Microsoft 365 Archive](https://learn.microsoft.com/microsoft-365/archive/archive-setup), which follows a pay-as-you-go model through a linked Azure subscription and is billed by the number of GB archived. The [cmdlet reference](https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate) still describes charges after seven days, but [Archive pricing](https://learn.microsoft.com/microsoft-365/archive/archive-pricing) says SharePoint reactivation fees were eliminated on March 31, 2025. Archive's pay-as-you-go billing policy has an optional budget and alerts.

**Indirect costs.** Admin time to scope policies and handle unlock and reactivation requests, and owners' time to attest every 3, 6 or 12 months.

## Scope

- **Who configures:** a SharePoint administrator in the SharePoint admin center. A custom sender domain for the emails needs a Global Administrator; turning on Microsoft 365 Archive needs a SharePoint Administrator or Global Administrator.
- **Who is asked:** site owners, site admins or both, as the policy sets; specific users or groups (up to 100 entries) can be excluded from receiving requests.
- **Sites:** classic, communication, group-connected without Teams, team sites without a Microsoft 365 group and Teams-connected sites. Sites already locked read-only by a different policy type are excluded; sites locked to no access are evaluated but not actioned.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). The Learn licensing table also lists GCC, GCC-H and DoD, and the feature page describes a one-time actionable-message approval needed in GCC High and DoD.
- **Platform:** web (SharePoint admin center and email).

## Governance guidance

### Before rollout
- Confirm the tenant holds SharePoint Advanced Management through a Microsoft Copilot licence, the Plan 1 add-on or Microsoft 365 E7.
- Decide whether the archive action is acceptable, and if so check that Microsoft 365 Archive is connected to a pay-as-you-go billing policy.
- Map existing ownership and inactive site policies so a new attestation policy does not overlap sites they already govern.
- Tell site owners that attestation emails will come from noreply@sharepoint.com.

### At rollout
- Create the first policy in **Simulation** mode and read its report for sites with no one to notify.
- Scope by template or sensitivity label rather than all sites, and add business-critical sites to **Exclude sites**.
- Start with **Do nothing** or **Read-only access**; move to the archive action only after one full cycle.

### After rollout
- Download the detailed report each month and follow up sites listed as unattested or with no one to notify.
- Reactivate wrongly archived sites promptly to restore access.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a site attestation policy only reports (Simulation) or sends requests and enforces (Active)</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint administrator. Active mode runs monthly and can apply enforcement actions; Simulation runs once and reports.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Site lifecycle management › Site attestation policies › Open › Create a policy › Finish › Policy mode <a href="https://learn.microsoft.com/sharepoint/request-site-attestations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sites a policy asks to be attested, and which are excluded</strong><br><small>Site</small><br><small class="controls__note">CSV of up to 10,000 URLs, or sites at scale by template, sensitivity label, creation source and retention status; up to 100 sites excluded.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Site lifecycle management › Site attestation policies › Open › Create a policy › Set policy scope <a href="https://learn.microsoft.com/sharepoint/request-site-attestations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Attestation frequency, who attests, excluded recipients and the action on unattested sites</strong><br><small>Site</small><br><small class="controls__note">Actions after three notifications: Do nothing, Read-only access, or Archive sites after mandatory read-only period (3, 6, 9 or 12 months).</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Site lifecycle management › Site attestation policies › Open › Create a policy › Configure policy <a href="https://learn.microsoft.com/sharepoint/request-site-attestations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive is turned on, which the archive action depends on</strong><br><small>Tenant</small><br><small class="controls__note">Needs a pay-as-you-go billing policy linked to an Azure subscription first. Tenants on the earlier flow use Settings &gt; Org settings &gt; Pay-as-you-go services.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Archive › Connect a policy › Connection status <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Reactivating a site that the policy archived</strong><br><small>Site</small><br><small class="controls__note">Only tenant admins can reactivate an archived site. The cmdlet reference still describes charges after seven days, but Archive pricing says SharePoint reactivation fees were eliminated on March 31, 2025.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Archived sites › site › Reactivate <a href="https://learn.microsoft.com/sharepoint/request-site-attestations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSiteArchiveState -Identity &lt;site-url&gt; -ArchiveState Active</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All attestation policy settings sit in one wizard in the SharePoint admin center and are edited later through **Edit configuration** on the policy. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph API for site attestation policies at the time of writing (December 2026). To lift read-only mode, a tenant admin goes to the **Active sites** page, selects the site and selects **Unlock** ([feature page](https://learn.microsoft.com/sharepoint/request-site-attestations#removing-sites-from-read-only-mode)). Microsoft recommends that policies of the same type do not have overlapping scopes; overlapping notifications within 30 days are suppressed and shown as "Notified by another policy". The archive action does nothing useful unless Microsoft 365 Archive is turned on for the tenant.

## Open questions

- What does the attestation request show an owner, and can members, permissions or sharing be changed from it, or only confirmed? Watch the feature page.
- How long is the grace period that skips newly created sites?
- Will Microsoft add PowerShell or Microsoft Graph support for creating and reporting on attestation policies, as it has for inactive files policies?
- When will the roadmap item, still In development with an August CY2025 target, move to Launched given that Learn already documents the feature?
- Does a site in read-only mode after a missed attestation stay visible in search and Microsoft Copilot? Watch the site lifecycle management overview.

<!-- rationale
risk: Low. Nothing changes until a SharePoint administrator creates an Active policy; an enforcing policy can then make unattested sites read-only or archive them.
cost: Variable. The policy comes with SharePoint Advanced Management (one Microsoft Copilot licence, the Plan 1 add-on or Microsoft 365 E7); the archive action bills Microsoft 365 Archive pay-as-you-go by GB archived.
impact: Medium. Site owners and site admins of in-scope sites receive monthly attestation emails and, if the policy enforces, lose write access to sites they do not attest.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note; Governance controls table / role: The reactivation row gives only the tenant-admin requirement, without qualifying the PowerShell route's additional site collection administrator requirement. | Found: You must be at least a SharePoint Online administrator and be a site collection administrator to run the cmdlet. | Fix: Keep the tenant-admin statement for the UI, and append to controls[4].note and the rendered row: 'For Set-SPOSiteArchiveState, the reference requires at least a SharePoint Online administrator who is also a site collection administrator.' | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate
- [unsupported, major] Governance controls: prose / behaviour: All attestation policy settings can subsequently be edited through Edit configuration. | Found: Searched: "site attestation" "Edit configuration"; SharePoint site attestation new sites grace period Edit configuration attestation request email. Opened request-site-attestations and site-lifecycle-management; only email customization is explicitly documented under Edit configuration. | Fix: Replace 'All attestation policy settings sit in one wizard in the SharePoint admin center and are edited later through Edit configuration on the policy' with 'The documented attestation policy settings sit in one creation wizard in the SharePoint admin center. For existing policies, Microsoft documents selecting the policy and Edit configuration to customize emails.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Policy mode is at Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Finish > Policy mode in the SharePoint admin center. | Found: Under Site attestation policies, select Open. Then select Create a policy. ... On the Finish step, specify whether to test your policy or activate it immediately. ... Under Policy mode, select either the Simulation or Active mode. | Fix: Use 'Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Overview > Set policy scope > Configure policy > Finish > Policy mode' in the front matter and rendered table to include the intervening wizard pages. | Source: https://learn.microsoft.com/sharepoint/request-site-attestations
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Policy scope is at Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Set policy scope in the SharePoint admin center. | Found: On the Overview page of Manage site attestation, review the information, and then select Next. ... To define the scope of a site attestation policy, on the Set policy scope page, select one of the following options | Fix: Use 'Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Overview > Set policy scope' in the front matter and rendered table to include the pass-through Overview page. | Source: https://learn.microsoft.com/sharepoint/request-site-attestations
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Frequency, recipients, recipient exclusions and enforcement are at Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Configure policy. | Found: On the Configure policy step ... Choose how often ... Identify who is responsible ... Exclude site owners or admins from receiving requests. ... Specify what action the policy should take after three notifications. | Fix: Use 'Policies > Site lifecycle management > Site attestation policies > Open > Create a policy > Overview > Set policy scope > Configure policy' in the front matter and rendered table to include the preceding wizard pages. | Source: https://learn.microsoft.com/sharepoint/request-site-attestations
- [supported, minor] controls[3].note; Governance controls table / admin-path: Tenants on the earlier flow reach Archive setup through Settings > Org settings > Pay-as-you-go services. | Found: On the Pay-as-you-go services page, select the Settings tab. ... Under Storage services, select Archive. ... in the SharePoint site archive section, select the status toggle | Fix: Complete the earlier-flow note with 'Settings > Org settings > Pay-as-you-go services > Settings > Storage services > Archive > SharePoint site archive > status toggle'. The existing path stops early on the correct service page. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-setup
- [supported, minor] Open questions: PowerShell support / behaviour: Inactive files policies already have PowerShell support for policy creation and reporting. | Found: New-SPOFileArchivePolicy -Name "TenantInactiveFilesPreview" ... Retrieve the policy's run reports: ... Get-SPOFileArchivePolicyReport -PolicyId $policyId | Fix: Cite https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files for the comparison with inactive files policies, or remove 'as it has for inactive files policies' from the question. | Source: https://learn.microsoft.com/microsoft-365/archive/manage-inactive-files
- [contradicted, minor] Governance guidance: Before rollout; After rollout; Governance controls table / consistency: The checklist includes policy-inventory and report-download controls that are not represented in the controls table. | Found: Map existing ownership and inactive site policies ... Download the detailed report each month ... Controls table: policy mode, site scope, attestation configuration, Archive enablement and reactivation. | Fix: Remove the checklist bullets beginning 'Map existing ownership and inactive site policies' and 'Download the detailed report each month'. The existing explanatory discussion may remain; do not add controls rows.
-->
