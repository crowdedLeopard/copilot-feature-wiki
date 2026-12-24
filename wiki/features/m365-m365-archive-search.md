---
title: "Microsoft 365 Archive: find archived SharePoint and OneDrive content in end-user search"
slug: "m365-m365-archive-search"
roadmapId: 494999
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Users can include archived files and sites in SharePoint and OneDrive web search, permission-trimmed, to find which site to reactivate. No dedicated tenant-wide Archived-filter switch is documented as of December 2026; set a reactivation URL."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "consumption"
  notes: "Part of Microsoft 365 Archive, which needs pay-as-you-go billing linked to an Azure subscription and is billed per GB archived, only where archived plus active SharePoint storage exceeds the tenant quota. No separate charge for search is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-archive","sharepoint","onedrive","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 494999"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=494999"
    kind: "roadmap"
  - title: "Overview of searching for content in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/search/m365-archive-search-overview"
    kind: "learn"
  - title: "Frequently asked questions about Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-faq"
    kind: "learn"
  - title: "Set up Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-pricing"
    kind: "learn"
  - title: "Manage Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    kind: "learn"
  - title: "End user experience in Microsoft 365 Archive"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-end-user"
    kind: "learn"
  - title: "site: unarchive"
    url: "https://learn.microsoft.com/graph/api/site-unarchive?view=graph-rest-beta"
    kind: "learn"
  - title: "Use the Microsoft Search API to search OneDrive and SharePoint content"
    url: "https://learn.microsoft.com/graph/search-concept-files"
    kind: "learn"
  - title: "Reactivation of an archived site that users found in search (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    kind: "learn"
  - title: "Microsoft 365 Archive overview"
    url: "https://learn.microsoft.com/microsoft-365/archive/archive-overview"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["m365-archive","sharepoint-m365-archive-in-gcc-l"]
controls:
  - governs: "Whether Microsoft 365 Archive is turned on for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > Microsoft 365 Archive > Connect a policy > Connection status"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-setup"
    api: null
    note: "Billing-node flow for new configurations after October 2026. SharePoint Administrator or Global Administrator."
  - governs: "Dedicated tenant-wide switch for the Archived filter in end-user SharePoint and OneDrive search"
    scope: "tenant"
    ui: null
    api: null
    note: "Users choose the Archived filter themselves; results are permission-trimmed."
  - governs: "Whether users can archive files manually across the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowFileArchive $false"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    note: "Overrides the site-level -AllowFileArchive. Admin-defined policies can still archive eligible files automatically. Automatic file archive policies are currently in preview."
  - governs: "Reactivation of an archived site that users found in search"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Active sites > site > Archive > Reactivate"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-manage"
    api:
      kind: "powershell"
      call: "Set-SPOSiteArchiveState -Identity <site-url> -ArchiveState Active"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate"
    note: "Cmdlet needs a SharePoint Online administrator who is also a site collection administrator. Shared or private Teams channel sites (public preview, Worldwide): use the cmdlet, not the admin UI."
  - governs: "Where users are sent to request reactivation of archived content"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -ArchiveRedirectUrl <url>"
      docs: "https://learn.microsoft.com/microsoft-365/archive/archive-end-user"
    note: "Shows a Request to reactivate button. Set per geo location in multi-geo tenants; no button appears if no URL is set."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-24"
roadmapModified: "2026-07-28T22:43:45"
changes:
  - date: "2026-12-10"
    note: "New briefing: end-user search of archived SharePoint and OneDrive content, the reactivation request URL and site reactivation controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the Archive prerequisite (existing archived content stays archived if Archive is turned off), reworded the identity and search-visibility statements, and qualified the includeHiddenContent and Graph unarchive role notes."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Replaced the claim that no admin setting removes archived content from search: no dedicated tenant-wide Archived-filter switch is documented, and Restricted Content Discovery's documented reach is now stated."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-24"
    note: "Corrected site reactivation: shared or private Teams channel sites (public preview, Worldwide) are reactivated with Set-SPOSiteArchiveState, not the admin UI; noted automatic file archive policies are in preview; narrowed the summary."
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-24"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "3e4b9137f10e5387593ec79eec319d00"
---

## What's changing

End users can now find content held in [Microsoft 365 Archive](/concepts/m365-archive/) (the cold storage tier for inactive SharePoint sites and files) through SharePoint and OneDrive search, whether it was archived at site level or file level. Microsoft's search page says the results follow permission trimming and search the contents of files, exactly as search works for active content.

Users choose to see archived results. In OneDrive web search they select the **Archived** pill; in SharePoint web search they select the **Archived** option under the **File type** dropdown. A user who has access to a file archived at file level can reactivate it; content in an archived site needs a SharePoint administrator to reactivate the site before it can be opened. Finding an archived item therefore tells the user which site to ask about, which is the purpose the roadmap item gives.

The roadmap item is **Launched**, General Availability, with a target of July CY2025, on the web, for Worldwide (Standard Multi-Tenant). No Message Center post was supplied with this item.

## Why it matters

Archived content is discoverable in permission-trimmed SharePoint and OneDrive search results. Users who have lost track of an archived site can find its documents by name and content, and then need a route to ask for it back. Expect a rise in site reactivation requests to SharePoint administrators once users learn the filter exists, and plan who decides them, because reactivated content returns to active storage.

Archived content stays out of Microsoft Copilot: the Archive FAQ says archived content isn't used by Microsoft Copilot. Users who look for an old project will therefore find it in SharePoint or OneDrive search and not in Copilot answers, which is worth saying in user guidance. No dedicated tenant-wide Archived-filter switch is documented as of December 2026, so the filter is available to users without an administrator acting. [Restricted Content Discovery](https://learn.microsoft.com/sharepoint/restricted-content-discovery) limits discovery of content from selected SharePoint sites in organisation-wide search; it does not affect site-context searches or OneDrive sites.

## Risk assessment

**Data exposure**
- Search shows archived files only to users the results are permission-trimmed for, as for active content. Content that was overshared before archiving is still overshared in search results; fix permissions before archiving, not after.
- Search covers file contents, so archived documents can match on what they contain, while the archived site itself stays closed until reactivated.

**Security & identity**
- Archived search results follow permission trimming, as for active content.

**Autonomy & actions**
- A user with access can reactivate a file archived at file level; a whole archived site needs a SharePoint administrator. Microsoft 365 Archive reactivation of a file can take up to 24 hours.

**Change & support**
- Without a reactivation request URL, users who find archived site content see no **Request to reactivate** button and will raise tickets by other routes.
- Microsoft pages disagree on reactivation cost: the pricing page says the SharePoint reactivation fee was eliminated on March 31, 2025, while the `Set-SPOSiteArchiveState` reference says reactivations after seven days will be charged and the manage page describes an estimated price on confirmation.

## Cost and licensing

Searching archived content comes with Microsoft 365 Archive. The setup page says Archive follows a pay-as-you-go model: you link an Azure subscription in pay-as-you-go billing, and Archive is billed by the number of gigabytes archived. The [pricing page](https://learn.microsoft.com/microsoft-365/archive/archive-pricing) says the per-GB monthly storage meter is charged only when archived plus active SharePoint storage exceeds the tenant's SharePoint storage quota; the Archive FAQ gives the rate as $0.05/GB/month against $0.20/GB/month for standard storage. Budgets and alerts are set on the pay-as-you-go billing policy.

The pricing page describes storage as what Archive charges for and publishes no separate charge for searching archived content. Indirect costs follow from what users find: the pricing page says reactivating archived SharePoint content became free of charge after March 31, 2025, with re-archiving restricted for four months, but the manage page says a reactivated site's storage accrues to your storage quota consumption again. Admin time handling reactivation requests is the other cost.

## Scope

- **Users:** anyone using SharePoint or OneDrive web search, seeing only archived content their permissions allow.
- **Content:** sites archived by administrators and files archived at file level.
- **Roles:** SharePoint Administrator or Global Administrator sets up Archive and reactivates sites; any user with read access can reactivate an archived file.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web.
- **Prerequisite:** New archive actions require Microsoft 365 Archive to be enabled and billing healthy; existing archived content stays archived if Archive is turned off.

## Governance guidance

### Before rollout
- Confirm whether Microsoft 365 Archive is connected to a billing policy in the Microsoft 365 admin center; this feature only matters where content has been archived.
- Decide who approves site reactivation requests and how storage growth from reactivated sites is reviewed.
- Create a request form or ticket queue for reactivations and set it with `Set-SPOTenant -ArchiveRedirectUrl`, once per geo location in a multi-geo tenant.

### At rollout
- Tell users where the **Archived** pill (OneDrive) and the **Archived** option under **File type** (SharePoint) are, and that archived site content needs a SharePoint administrator to reactivate it.
- Tell users that archived content isn't used by Microsoft Copilot, so they search SharePoint or OneDrive for it.
- Decide whether users should archive files themselves, and set `Set-SPOTenant -AllowFileArchive $false` if not.

### After rollout
- Track reactivation requests arriving through the redirect URL and reactivate approved sites from **Active sites** in the SharePoint admin center or with `Set-SPOSiteArchiveState`. For shared or private Teams channel sites (public preview for Worldwide tenants), use `Set-SPOSiteArchiveState -Identity <site-url> -ArchiveState Active` instead of the admin UI.
- Watch active storage after reactivations, since reactivated sites count against the tenant quota again.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Archive is turned on for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Billing-node flow for new configurations after October 2026. SharePoint Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › Microsoft 365 Archive › Connect a policy › Connection status <a href="https://learn.microsoft.com/microsoft-365/archive/archive-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Dedicated tenant-wide switch for the Archived filter in end-user SharePoint and OneDrive search</strong><br><small>Tenant</small><br><small class="controls__note">Users choose the Archived filter themselves; results are permission-trimmed.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can archive files manually across the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Overrides the site-level -AllowFileArchive. Admin-defined policies can still archive eligible files automatically. Automatic file archive policies are currently in preview.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowFileArchive $false</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Reactivation of an archived site that users found in search</strong><br><small>Site</small><br><small class="controls__note">Cmdlet needs a SharePoint Online administrator who is also a site collection administrator. Shared or private Teams channel sites (public preview, Worldwide): use the cmdlet, not the admin UI.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Active sites › site › Archive › Reactivate <a href="https://learn.microsoft.com/microsoft-365/archive/archive-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSiteArchiveState -Identity &lt;site-url&gt; -ArchiveState Active</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spositearchivestate" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Where users are sent to request reactivation of archived content</strong><br><small>Tenant</small><br><small class="controls__note">Shows a Request to reactivate button. Set per geo location in multi-geo tenants; no button appears if no URL is set.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -ArchiveRedirectUrl &lt;url&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/archive/archive-end-user" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No dedicated tenant-wide Archived-filter switch is documented as of December 2026. [Restricted Content Discovery](https://learn.microsoft.com/sharepoint/restricted-content-discovery) limits discovery of content from selected SharePoint sites in organisation-wide search; it does not affect site-context searches or OneDrive sites. The Microsoft Search API's `includeHiddenContent` property is a per-query option for apps using delegated permissions; it is automatically false with application permissions, set to false by default, not a tenant control. Sites can also be reactivated with the Microsoft Graph beta call `POST /beta/sites/{site-id}/unarchive`, for which SharePoint Administrator is the least privileged role in delegated work or school account scenarios. `Set-SPOSiteArchiveState` needs a SharePoint Online administrator who is also a site collection administrator. For shared or private Teams channel sites (public preview for Worldwide tenants), use `Set-SPOSiteArchiveState -Identity <site-url> -ArchiveState Active` instead of the admin UI. `-AllowFileArchive` on `Set-SPOTenant` overrides the site-level property of the same name, and admin-defined policies can still archive files when it is off. Automatic file archive policies are currently in preview.

## Open questions

- Will Microsoft add a dedicated tenant-wide setting to keep archived content out of end-user search? Watch the [search overview page](https://learn.microsoft.com/microsoft-365/archive/search/m365-archive-search-overview).
- Restricted Content Discovery limits discovery of content from selected SharePoint sites in organisation-wide search and does not affect site-context searches or OneDrive sites. Which of those does the Archived option in SharePoint web search count as, and so does a restricted site's archived content stay out of it? Watch the Archive search overview and [Restricted Content Discovery](https://learn.microsoft.com/sharepoint/restricted-content-discovery) pages.
- Is site reactivation free, as the pricing page says, or charged after seven days, as the `Set-SPOSiteArchiveState` reference says? Watch the pricing page.
- Will the reactivation request URL get a SharePoint admin center setting, or stay PowerShell only? Watch the end-user experience page.

<!-- rationale
risk: Low. Results are permission-trimmed exactly as for active content, and content in an archived site stays closed until a SharePoint administrator reactivates the site.
cost: Low. Microsoft publishes no charge for searching archived content. The costs are admin time on reactivation requests and reactivated sites counting against active storage quota again; Archive storage itself is pay-as-you-go.
impact: Medium. SharePoint and OneDrive web users in tenants that archive content gain an Archived filter, and SharePoint administrators handle the site reactivation requests it leads to.
-->

<!-- verifier-findings (2026-12-24, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: Before rollout / admin-path: Archive is enabled in the Microsoft 365 admin center through Billing > Pay-as-you-go > Services > Microsoft 365 Archive > Connect a policy > Connection status. | Found: connect Microsoft 365 Archive to a pay-as-you-go billing policy in Billing > Pay-as-you-go. Connecting the policy turns on Archive in this flow. ... go to the Services tab and find Microsoft 365 Archive. Select Connect a policy, turn on the Connection status toggle for the billing policy | Fix: Keep the path. Add this sentence to Governance controls: 'The Archive overview separately says to enable SharePoint Site Archive from the Settings page after connecting the billing policy, whereas the setup page says connecting the policy turns on Archive in the post-October 2026 flow.' Cite https://learn.microsoft.com/microsoft-365/archive/archive-overview and https://learn.microsoft.com/microsoft-365/archive/archive-setup. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-setup
- [supported, minor] controls[3].note; Governance guidance: After rollout; Governance controls / command: Shared or private Teams channel sites are reactivated with Set-SPOSiteArchiveState -Identity <site-url> -ArchiveState Active rather than the admin UI. | Found: To reactivate a shared or private Teams channel site, follow the PowerShell steps for channel sites. ... Set-SPOSiteArchiveState -Identity "https://contoso.sharepoint.com/sites/ChannelSite" -ArchiveState Active | Fix: Keep the documented preview command. Add this sentence to Governance controls: 'The Archive overview still lists channel sites as unsupported and says they cannot be archived directly; the manage page documents shared and private channel site archiving and reactivation in public preview for Worldwide tenants.' Cite https://learn.microsoft.com/microsoft-365/archive/archive-overview and https://learn.microsoft.com/microsoft-365/archive/archive-manage. | Source: https://learn.microsoft.com/microsoft-365/archive/archive-manage
-->
