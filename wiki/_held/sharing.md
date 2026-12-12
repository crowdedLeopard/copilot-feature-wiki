---
kind: "concept"
title: "Sharing in SharePoint and OneDrive: who can a file, folder or site be shared with?"
slug: "sharing"
summary: "The organisation-level and site-level sharing settings that decide who users can share SharePoint and OneDrive content with, which link type they get by default and how long Anyone links last."
created: "2026-12-12"
updated: "2026-12-12"
version: 1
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
    api: null
confidence: "medium"
dependents: 46
changes:
  - date: "2026-12-12"
    note: "New concept page explaining SharePoint and OneDrive sharing levels, default links, Anyone link limits and their controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 64 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 58
  unconfirmed: 1
  contradicted: 5
  attempts: 1
  hash: "a4a29d06b32d12d7b05089a405ffced1"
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

Defaults differ by site type: OneDrive starts at Anyone, communication and classic sites at Only people in your organization, and group-connected sites (including Teams) at New and existing guests or Existing guests, depending on a Microsoft 365 Groups setting.

Who may be invited as a guest is governed separately by Microsoft Entra external collaboration settings; see [Guest access](/concepts/guest-access/). In Power Platform, "sharing" means sharing apps, flows and agents, whose limits are explained under [Managed Environments](/concepts/managed-environments/).

## Why it matters

Microsoft states that external sharing is enabled by default in Microsoft 365, including SharePoint and OneDrive. A tenant that never visits the Sharing page therefore runs on Microsoft's defaults, and OneDrive's default site level is Anyone. Anyone links can be forwarded freely, and Microsoft says you can't track who has access to items shared that way.

Sharing settings also decide what Copilot and search can surface, because they decide who has access in the first place: see [Oversharing](/concepts/oversharing/). Briefings such as [shareable links in Outlook for Android](/features/outlook-shareable-links-now-show-as-the-document-name-in-meeting-descriptions/) add new places where users create or change links, but the tenant and site settings here still set the limits.

## Cost and licensing

Sharing settings are part of SharePoint and OneDrive. No separate licence or meter for them is documented. Guests can work in a site, but the SharePoint service description says they won't have the same capabilities as a licensed user. Trial tenants have a narrower scope of external sharing than licensed tenants; Microsoft does not publish the exact limits.

## Risks and limits

- **Turning sharing back on restores old access.** If external sharing is turned off for the organisation and later turned back on, guests regain access. Turn it off on the affected sites first if that is not wanted.
- **Restricting takes up to about an hour.** Guests typically lose access within one hour of the change, not immediately.
- **Shortening Anyone link expiry changes existing links; lengthening it does not.** Existing links take the new limit only when it is shorter than their current expiry.
- **File requests depend on Anyone links.** They need OneDrive set to Anyone with edit permission for Anyone links. Any other OneDrive level turns them off.
- **Domain lists have a ceiling.** The organisation-level allow or block list takes at most 5,000 domains, and Microsoft Entra allowed or blocked domains also apply.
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
<tr><td data-label="Control"><strong>Which users can share externally, by security group</strong><br><small>Group</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › More external sharing settings › Allow only users in specific security groups to share externally <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Organisation-level and site-level settings need at least the SharePoint Administrator role; site owners cannot change a site's sharing level. Set-SPOTenant needs a SharePoint Online administrator. A site's setting can only be the same as the organisation's or stricter, and the OneDrive setting can only be the same as SharePoint's or stricter. Microsoft Entra external collaboration settings decide who can invite guests for site sharing, and for file and folder sharing when Microsoft Entra B2B integration is enabled. These settings do not stop internal oversharing, such as Only people in your organization links. Sharing events appear in the Microsoft Purview audit log under **Sharing and access request activities**, including AnonymousLinkCreated and SharingSet; see [Auditing](/concepts/auditing/).

## What to check

- Review the SharePoint and OneDrive levels under Policies > Sharing, and whether OneDrive should stay at Anyone.
- Check which default link type users get under File and folder links.
- Set a maximum expiry and view-only permission for Anyone links if they stay on.
- Compare each site's sharing setting with the organisation level, starting with group-connected sites and the root site.
- Decide whether to limit external sharing by domain or to named security groups.
- Search the audit log for AnonymousLinkCreated to see how often Anyone links are created.

## Open questions

- Which external sharing limits apply to trial tenants? Microsoft says the scope is restricted but does not list the limits.
- Will new sharing surfaces, such as links created from Copilot Notebooks or Outlook for Android, always respect the site's default link type? Microsoft does not say for each surface.

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[5].api; Governance controls table / absence: Automation for limiting external sharing to specific security groups is not yet documented. | Found: -WhoCanShareAnonymousAllowList ... Sets the list of security groups who are allowed to share with anonymous (non-authenticated) users as well as authenticated guest users. ... -WhoCanShareAuthenticatedGuestAllowList | Fix: Replace the null API with kind powershell, call 'Set-SPOTenant -WhoCanShareAnonymousAllowList <Guid[]> -WhoCanShareAuthenticatedGuestAllowList <Guid[]>', and docs https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant. Add the note: 'Use security-group object IDs. WhoCanShareAnonymousAllowList allows anonymous and authenticated-guest sharing; WhoCanShareAuthenticatedGuestAllowList allows authenticated-guest sharing only.' Update the rendered table to match. | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant
- [contradicted, blocker] What it is > Links, site defaults / default: Communication sites default to Only people in your organization, without an exception. | Found: Communication | Only people in your organization ... Note ... The root communication site (tenant-name.sharepoint.com) has a default sharing setting of Anyone. | Fix: In the defaults sentence, replace 'communication and classic sites at Only people in your organization' with 'classic sites and non-root communication sites at Only people in your organization; the root communication site defaults to Anyone'. Keep the existing OneDrive and group-connected-site statements. | Source: https://learn.microsoft.com/sharepoint/change-external-sharing-site
- [unsupported, major] Why it matters, second paragraph, Outlook for Android example / behaviour: The linked Outlook for Android change adds new places where users create or change sharing links. | Found: Searched: Outlook Android shareable links document name meeting descriptions; "Outlook" "Android" "shareable links" "meeting". Opened Learn's Shareable links in Outlook; it describes email links, not this Android meeting-description change. | Fix: Remove 'add new places where users create or change links' from the Outlook-for-Android example. Keep the briefing as a cross-reference without asserting that its display change creates a new sharing or permissions-editing surface.
- [contradicted, blocker] Risks and limits, Domain lists have a ceiling / applicability: Microsoft Entra allowed or blocked domains also apply to sharing, without qualification. | Found: Allowed or blocked domains in Microsoft Entra ID also affect SharePoint and OneDrive site sharing (always) and file and folder sharing (if Azure B2B collaboration is enabled). | Fix: Replace 'and Microsoft Entra allowed or blocked domains also apply' with 'and Microsoft Entra allowed or blocked domains also apply to site sharing always, and to file and folder sharing when Microsoft Entra B2B integration is enabled'. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is > Links, Power Platform cross-reference; sources / behaviour: Power Platform sharing includes apps, flows and agents, with sharing limits in Managed Environments. | Found: In managed environments, admins can limit how broadly users can share canvas apps, flows, and agents. | Fix: Add the Microsoft sources supporting the Power Platform and Copilot/search statements: https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits, https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing, and https://learn.microsoft.com/copilot/manage/copilot-search-faq. | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits
- [supported, minor] Risks and limits, File requests depend on Anyone links / behaviour: File requests require edit permission for Anyone links. | Found: File requests requires that OneDrive be set to Anyone and edit permissions for Anyone links be enabled. ... To use the Request Files feature, set the link permissions to View, edit, and upload or View and Upload for folders. | Fix: The cited article also permits the upload-only folder option. Replace 'They need OneDrive set to Anyone with edit permission for Anyone links' with 'They need OneDrive set to Anyone and folder link permissions set to View, edit, and upload or View and Upload', following the article's Advanced settings for Anyone links section. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
- [contradicted, minor] What to check, Set a maximum expiry and view-only permission / consistency: The view-only Anyone-link control recommended by the checklist has no controls-table row. | Found: What to check: "Set a maximum expiry and view-only permission for Anyone links". The table contains "Maximum number of days before Anyone links expire", but no link-permissions control. | Fix: Remove 'and view-only permission' from that checklist bullet so it recommends only the expiry control already represented in the table; do not add a row.
- [contradicted, minor] What to check, Search the audit log / consistency: The audit-log control recommended by the checklist has no controls-table row. | Found: What to check: "Search the audit log for AnonymousLinkCreated". The controls table lists sharing levels, default links, link expiry, domains and security groups, but no audit-log control. | Fix: Remove the audit-log checklist bullet; retain the documented audit events and Auditing cross-reference in the governance notes. Do not add a row.
-->
