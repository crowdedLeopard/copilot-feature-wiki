---
kind: "concept"
title: "Sharing in SharePoint and OneDrive: who can a file, folder or site be shared with?"
slug: "sharing"
summary: "The organisation-level and site-level sharing settings that decide who users can share SharePoint and OneDrive content with, which link type they get by default and how long Anyone links last."
created: "2026-12-12"
updated: "2026-12-12"
version: 2
tags: ["sharing","sharepoint","onedrive","guest-access","oversharing","auditing","admin-controls","powershell"]
covers: []
sources:
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Change the sharing settings for a site"
    url: "https://learn.microsoft.com/sharepoint/change-external-sharing-site"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    kind: "learn"
  - title: "Allow only members of specific security groups to share SharePoint and OneDrive files and folders externally"
    url: "https://learn.microsoft.com/sharepoint/manage-security-groups"
    kind: "learn"
  - title: "Plan sharing and collaboration options in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/collaboration-options"
    kind: "learn"
  - title: "Overview of external sharing in SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/external-sharing-overview"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Use sharing auditing in the audit log"
    url: "https://learn.microsoft.com/purview/audit-log-sharing"
    kind: "learn"
  - title: "Limit sharing in managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    kind: "learn"
  - title: "Data protection and auditing architecture for Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Microsoft 365 Copilot Search FAQ"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
related: ["guest-access","oversharing","auditing","managed-environments","outlook-shareable-links-now-show-as-the-document-name-in-meeting-descriptions","m365-modernized-access-denied-web-experience"]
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
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Administrator. The OneDrive level can be stricter than SharePoint's, not looser."
  - governs: "External sharing level for one site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Active sites > site > Settings > More sharing settings"
      docs: "https://learn.microsoft.com/sharepoint/change-external-sharing-site"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -SharingCapability <SharingCapabilities>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    note: "Must be the same as the organisation level or stricter. Site owners can't change it."
  - governs: "Link type selected by default when a user creates a sharing link"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > File and folder links"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -DefaultSharingLinkType <SharingLinkType>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Sites can override it under More sharing settings."
  - governs: "Maximum number of days before Anyone links expire"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > Advanced settings for Anyone links > Link expiration"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -RequireAnonymousLinksExpireInDays <Int32>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Available only when the external sharing level is Anyone."
  - governs: "Domains users may or may not share with externally"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > More external sharing settings > Limit external sharing by domain"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -SharingDomainRestrictionMode <AllowList or BlockList> -SharingAllowedDomainList <domains>"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    note: "Up to 5,000 domains. Use -SharingBlockedDomainList with BlockList."
  - governs: "Which users can share externally, by security group"
    scope: "group"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > More external sharing settings > Allow only users in specific security groups to share externally"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -WhoCanShareAnonymousAllowList <Guid[]> -WhoCanShareAuthenticatedGuestAllowList <Guid[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Each parameter takes security group IDs (System.Guid[])."
confidence: "medium"
dependents: 47
changes:
  - date: "2026-12-12"
    note: "New concept page explaining SharePoint and OneDrive sharing levels, default links, Anyone link limits and their controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 64 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: security-group sharing now lists its Set-SPOTenant parameters; root communication site default, Entra domain scope and file request link permissions fixed; unsupported Outlook claim and two checklist items removed."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 80
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "00af61dfc5b133870d4657fdc5e514dc"
---

## What it is

Sharing is how a user gives another person access to a file, folder or site in SharePoint or OneDrive, either by inviting them or by sending a link. Administrators decide how far that can reach: inside the organisation only, to guests, or to anyone holding a link.

### Two levels of setting

A SharePoint Administrator sets the **organisation-level** sharing level in the SharePoint admin center, separately for SharePoint and for OneDrive. The OneDrive setting can be more restrictive than the SharePoint setting, but not more permissive. Each **site** then has its own setting, which must be the same as the organisation's or more restrictive. Site owners cannot change a site's sharing setting.

| Level | What users can do |
| --- | --- |
| Anyone | Share files and folders by links that work without signing in, and share sites with guests who authenticate |
| New and existing guests | Invite people outside the organisation, who must sign in or enter a verification code |
| Existing guests | Share only with guests already in the directory |
| Only people in your organization | No external sharing |

### Links

The **File and folder links** setting chooses which link type users see first when they create a link: Specific people, Only people in your organization, or Anyone with the link. Anyone links can be made to expire after a set number of days and limited to view permission.

Defaults differ by site type: OneDrive starts at Anyone, classic sites and non-root communication sites at Only people in your organization; the root communication site defaults to Anyone; and group-connected sites (including Teams) start at New and existing guests or Existing guests, depending on a Microsoft 365 Groups setting.

Who may be invited as a guest is governed separately by Microsoft Entra external collaboration settings; see [Guest access](/concepts/guest-access/). In Power Platform, "sharing" means sharing apps, flows and agents, whose limits are explained under [Managed Environments](/concepts/managed-environments/).

## Why it matters

Microsoft states that external sharing is enabled by default in Microsoft 365, including SharePoint and OneDrive. A tenant that never visits the Sharing page therefore runs on Microsoft's defaults, and OneDrive's default site level is Anyone. Anyone links can be forwarded freely, and Microsoft says you can't track who has access to items shared that way.

Sharing settings also decide what Copilot and search can surface, because they decide who has access in the first place: see [Oversharing](/concepts/oversharing/). For changes such as [shareable links in Outlook for Android](/features/outlook-shareable-links-now-show-as-the-document-name-in-meeting-descriptions/), the tenant and site settings here still set the limits.

## Cost and licensing

Sharing settings are part of SharePoint and OneDrive. No separate licence or meter for them is documented. Guests can work in a site, but the SharePoint service description says they won't have the same capabilities as a licensed user. Trial tenants have a narrower scope of external sharing than licensed tenants; Microsoft does not publish the exact limits.

## Risks and limits

- **Turning sharing back on restores old access.** If external sharing is turned off for the organisation and later turned back on, guests regain access. Turn it off on the affected sites first if that is not wanted.
- **Restricting takes up to about an hour.** Guests typically lose access within one hour of the change, not immediately.
- **Shortening Anyone link expiry changes existing links; lengthening it does not.** Existing links take the new limit only when it is shorter than their current expiry.
- **File requests depend on Anyone links.** They need OneDrive set to Anyone and folder link permissions set to View, edit, and upload or View and Upload. Any other OneDrive level turns them off.
- **Domain lists have a ceiling.** The organisation-level allow or block list takes at most 5,000 domains, and Microsoft Entra allowed or blocked domains also apply to site sharing always, and to file and folder sharing when Microsoft Entra B2B integration is enabled.
- **Organisation-level changes break site links.** If a site allows external sharing and the organisation-level setting is then turned off, the site's shared links stop working until it is turned back on.
- **Guests can reshare only with full control.** By default a guest must have full control permission to share an item externally. The setting **Allow guests to share items they don't own** changes this.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation-level external sharing level for SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator. The OneDrive level can be stricter than SharePoint's, not looser.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SharingCapability &lt;SharingCapabilities&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>External sharing level for one site</strong><br><small>Site</small><br><small class="controls__note">Must be the same as the organisation level or stricter. Site owners can't change it.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Active sites › site › Settings › More sharing settings <a href="https://learn.microsoft.com/sharepoint/change-external-sharing-site" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -SharingCapability &lt;SharingCapabilities&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Link type selected by default when a user creates a sharing link</strong><br><small>Tenant</small><br><small class="controls__note">Sites can override it under More sharing settings.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › File and folder links <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -DefaultSharingLinkType &lt;SharingLinkType&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Maximum number of days before Anyone links expire</strong><br><small>Tenant</small><br><small class="controls__note">Available only when the external sharing level is Anyone.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › Advanced settings for Anyone links › Link expiration <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -RequireAnonymousLinksExpireInDays &lt;Int32&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Domains users may or may not share with externally</strong><br><small>Tenant</small><br><small class="controls__note">Up to 5,000 domains. Use -SharingBlockedDomainList with BlockList.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › More external sharing settings › Limit external sharing by domain <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SharingDomainRestrictionMode &lt;AllowList or BlockList&gt; -SharingAllowedDomainList &lt;domains&gt;</code> <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can share externally, by security group</strong><br><small>Group</small><br><small class="controls__note">Each parameter takes security group IDs (System.Guid[]).</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › More external sharing settings › Allow only users in specific security groups to share externally <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -WhoCanShareAnonymousAllowList &lt;Guid[]&gt; -WhoCanShareAuthenticatedGuestAllowList &lt;Guid[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Organisation-level and site-level settings need at least the SharePoint Administrator role; site owners cannot change a site's sharing level. Set-SPOTenant needs a SharePoint Online administrator. A site's setting can only be the same as the organisation's or stricter, and the OneDrive setting can only be the same as SharePoint's or stricter. Microsoft Entra external collaboration settings decide who can invite guests for site sharing, and for file and folder sharing when Microsoft Entra B2B integration is enabled. These settings do not stop internal oversharing, such as Only people in your organization links. Sharing events appear in the Microsoft Purview audit log under **Sharing and access request activities**, including AnonymousLinkCreated and SharingSet; see [Auditing](/concepts/auditing/).

## What to check

- Review the SharePoint and OneDrive levels under Policies > Sharing, and whether OneDrive should stay at Anyone.
- Check which default link type users get under File and folder links.
- Set a maximum expiry for Anyone links if they stay on.
- Compare each site's sharing setting with the organisation level, starting with group-connected sites and the root site.
- Decide whether to limit external sharing by domain or to named security groups.

## Open questions

- Which external sharing limits apply to trial tenants? Microsoft says the scope is restricted but does not list the limits.
- Will new sharing surfaces, such as links created from Copilot Notebooks or Outlook for Android, always respect the site's default link type? Microsoft does not say for each surface.

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What it is: Links / behaviour: File and folder links selects the initial link type from Specific people, Only people in your organization, or Anyone with the link. | Found: File and folder links | Specifies options to show by default when a user creates a sharing link. | Fix: After the sentence listing default link types, add: 'The default sharing link setting applies only to libraries using the new experience; it does not affect Outlook Web App, Outlook 2016 or Office clients before Office 2016.' This qualification is documented at https://learn.microsoft.com/sharepoint/change-default-sharing-link. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
- [supported, minor] controls[1].ui; Governance controls table / admin-path: A site's external sharing setting is reached through Active sites > site > Settings > More sharing settings. | Found: On the Settings tab, select More sharing settings. Select an external sharing option (see the table in the next section). | Fix: Extend the path in front matter and the rendered table to 'Active sites > site > Settings > More sharing settings > external sharing option'. It currently stops in the correct pane. | Source: https://learn.microsoft.com/sharepoint/change-external-sharing-site
- [supported, minor] controls[4].ui; Governance controls table / admin-path: Tenant domain restrictions are at Policies > Sharing > More external sharing settings > Limit external sharing by domain. | Found: Under External sharing, set your sharing level for SharePoint and OneDrive. Expand More external sharing settings and then select the options you want to use. Limit external sharing by domain | Fix: Restore the omitted heading in front matter and the rendered table: 'Policies > Sharing > External sharing > More external sharing settings > Limit external sharing by domain'. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
- [supported, minor] controls[4].api; Governance controls table / command: Set-SPOTenant uses SharingDomainRestrictionMode with SharingAllowedDomainList, substituting SharingBlockedDomainList for BlockList as the note says. | Found: You can also limit external sharing by domain by using the Set-SPOTenant Microsoft PowerShell cmdlet with -SharingDomainRestrictionMode and either -SharingAllowedDomainList or -SharingBlockedDomainList. | Fix: Make the call unambiguous in front matter and the rendered table: 'Set-SPOTenant -SharingDomainRestrictionMode AllowList -SharingAllowedDomainList <domains>'. Retain the note 'Use -SharingBlockedDomainList with BlockList'. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
- [supported, minor] controls[5].ui; Governance controls table / admin-path: Security-group sharing restrictions are under Policies > Sharing > More external sharing settings > Allow only users in specific security groups to share externally. | Found: Expand More external sharing settings and then select the options you want to use. Allow only users in specific security groups to share externally | See Manage security groups. | Fix: Restore the omitted heading in front matter and the rendered table: 'Policies > Sharing > External sharing > More external sharing settings > Allow only users in specific security groups to share externally'. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
- [supported, minor] controls[2].note; Governance controls table / admin-path: Sites can override the organisation's default link type under More sharing settings. | Found: If you want to change the default sharing link type or permissions for this site, clear the Same as organization-level setting check boxes and set the values that you want to use for this site. | Fix: Replace the note in front matter and the table with: 'Sites can override the organisation default under More sharing settings. Microsoft also documents Active sites > site > Sharing > Default sharing link type > Same as organization-level setting; clear that checkbox to choose a site default. Teams private or shared channel sites require Set-SPOSite.' The alternative route and exception are at https://learn.microsoft.com/sharepoint/change-default-sharing-link. | Source: https://learn.microsoft.com/sharepoint/change-external-sharing-site
- [supported, minor] sources / behaviour: Additional Microsoft documentation supplies the link-sharing definition, default-link qualifications and context for the open question. | Found: The default sharing link setting applies only to libraries that use the new experience.This setting doesn't affect Outlook Web App, Outlook 2016, or Office clients prior to Office 2016. | Fix: Add https://learn.microsoft.com/sharepoint/change-default-sharing-link to sources for the link-sharing definition, alternative site route, channel-site exception and client qualifications. Add https://learn.microsoft.com/microsoft-365/loop/cpcn-permission and https://learn.microsoft.com/microsoft-365-apps/outlook/email-management/shareable-links-functionality for the documentation examined for the new-surfaces open question. | Source: https://learn.microsoft.com/sharepoint/change-default-sharing-link
-->
