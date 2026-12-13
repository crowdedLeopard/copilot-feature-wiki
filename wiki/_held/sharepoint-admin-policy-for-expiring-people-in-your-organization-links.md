---
title: "SharePoint and OneDrive: admin policy to expire \"People in your organization\" links"
slug: "sharepoint-admin-policy-for-expiring-people-in-your-organization-links"
roadmapId: 553220
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "Administrators can set a tenant-wide maximum lifetime, and a suggested lifetime, for \"People in your organization\" sharing links, separately for SharePoint sites and OneDrive. Initial state not stated; documented only as PowerShell parameters."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The SharePoint service description says users need to be assigned a licence that includes SharePoint. Microsoft publishes no licence, add-on or meter specific to organisation-link expiry at the time of writing (November 2026)."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["sharepoint","onedrive","sharing","oversharing","powershell","admin-controls","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: SharePoint: Admin policy for expiring \"People in your organization\" links"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553220"
    kind: "roadmap"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    kind: "learn"
  - title: "How shareable links work in OneDrive and SharePoint in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Change the sharing settings for a site"
    url: "https://learn.microsoft.com/sharepoint/change-external-sharing-site"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Prerequisites for SharePoint Advanced Management"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites"
    kind: "learn"
videos: []
related: ["m365-expiration-for-access-on-sharing-main-links","m365-the-next-generation-of-file-and-folder-sharing","sharepoint-admin-center-detailed-report-on-everyone-except-external-user-permissions"]
controls:
  - governs: "Maximum lifetime of organisation sharing links on all SharePoint sites (not OneDrive)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -CoreOrganizationSharingLinkMaxExpirationInDays <7-720>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Tenant-wide; all geos inherit. 0 removes the expiration requirement. Requires a SharePoint Online administrator."
  - governs: "Maximum lifetime of organisation sharing links on all OneDrive sites"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -OneDriveOrganizationSharingLinkMaxExpirationInDays <7-720>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Tenant-wide; all geos inherit. 0 removes the expiration requirement. Requires a SharePoint Online administrator."
  - governs: "Expiry suggested to users creating organisation links on SharePoint sites"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -CoreOrganizationSharingLinkRecommendedExpirationInDays <7-720>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Must be no more than the SharePoint maximum. When set to 0, it takes the maximum's value."
  - governs: "Expiry suggested to users creating organisation links in OneDrive"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -OneDriveOrganizationSharingLinkRecommendedExpirationInDays <7-720>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Must be no more than the OneDrive maximum. When set to 0, it takes the maximum's value."
  - governs: "Whether a site overrides the tenant organisation-link expiration policy"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -OverrideTenantOrganizationSharingLinkExpirationPolicy $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    note: "Overrides both maximum and recommended values; can be more or less restrictive. Requires SharePoint Online administrator and site collection administrator."
  - governs: "Maximum lifetime of organisation sharing links on one site"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -OrganizationSharingLinkMaxExpirationInDays <7-720>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    note: "0 removes the expiration requirement. Requires SharePoint Online administrator and site collection administrator."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-07-20T22:37:15"
changes:
  - date: "2026-11-29"
    note: "New briefing: tenant and site PowerShell parameters for maximum and recommended expiry of organisation sharing links; no admin centre setting documented yet."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected the summary, scope and impact rationale so they no longer say users notice the policy only after an administrator sets it, since Microsoft has not stated its initial state; added the Management Shell source."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 64
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "8416d902106441d3dcf44a5b7b2f0a38"
---

## What's changing

Administrators can set an organisation-wide policy that makes **People in your organization** sharing links expire after a set period. The roadmap item gives 30 days, 90 days or a custom period as examples. These links work for anyone who signs in as a member of the organisation's Microsoft 365 directory, and recipients can forward them to other members.

Microsoft Learn has no article on this feature at the time of writing (November 2026). The policy appears as parameters in the SharePoint Online PowerShell reference. `Set-SPOTenant` has two pairs of tenant-wide settings, one for SharePoint sites (not including OneDrive) and one for OneDrive:

- a **maximum** number of days before organisation sharing links expire, from 7 to 720 days, where 0 removes the expiration requirement;
- a **recommended** number of days, which suggests an expiry to users when they create sharing links. It must be no more than the maximum, and when set to 0 it takes the maximum's value.

The reference says each is a tenant-wide setting that all geos inherit. `Set-SPOSite` has the same maximum and recommended values for a single site, and a switch that overrides the tenant policy on that site, "more or less restrictive".

The roadmap item is **Launched** (General Availability), with a target of March CY2026, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, on Android, Desktop, iOS, Mac and Web. The roadmap's examples (30 and 90 days) fall inside the 7 to 720 day range in the reference.

## Why it matters

Learn describes an organisation link as one that recipients can forward to other members of the directory. A maximum lifetime limits how long such a link keeps working. Learn's sharing settings page documents a required expiry in the admin centre for **Anyone** links only. For tenants that steer users towards organisation links in place of Anyone links, this policy gives internal sharing a comparable time limit.

Microsoft has not stated what value the tenant has before an administrator sets one, and no source says existing behaviour changes on arrival. The SharePoint and OneDrive settings are separate, so a policy set for SharePoint sites leaves OneDrive untouched until its own parameter is set. A site-level override can be looser than the tenant value, so the tenant maximum does not limit every site.

## Risk assessment

**Data exposure**
- Organisation links can be forwarded to any member of the directory. A maximum expiry limits how long a forwarded link keeps working. It does not remove access granted another way: Learn says a user's effective access is the highest permission from any source, including direct access, a group or the parent site.
- What a new or shorter maximum does to links that already exist is not stated for organisation links.

**Security & identity**
- No change: organisation links still require the recipient to sign in as a member of the directory, and they do not work for guests.

**Autonomy & actions**
- No change: the policy sets how long links last. Microsoft describes no automated action beyond expiry.

**Change & support**
- Expect access requests and help-desk calls from people whose links have expired, especially for long-running internal documents shared with an organisation link.
- Microsoft Learn documents the policy only as PowerShell parameters at the time of writing (November 2026), with no admin centre setting. Record the values you set in your own change log.

## Cost and licensing

**Licence.** The SharePoint service description says that to access SharePoint, users need to be assigned a licence that includes SharePoint. The policy is a setting of that service.

**Meter.** Microsoft publishes no meter, add-on or licence specific to organisation-link expiry at the time of writing (November 2026). The roadmap item names none, and the `Set-SPOTenant` and `Set-SPOSite` references give only the role needed to run the cmdlets.

**Indirect costs.** Admin time to choose and script values for SharePoint, OneDrive and any site overrides. User communication explaining why links stop working. Help-desk time for expired links.

## Scope

- **Who it affects:** people who create **People in your organization** links in SharePoint sites and OneDrive. The tenant settings apply to all SharePoint sites (not including OneDrive sites) or to all OneDrive sites, and all geos inherit them.
- **Who configures it:** `Set-SPOTenant` requires a SharePoint Online administrator. `Set-SPOSite` requires a SharePoint Online administrator who is also a site collection administrator.
- **Site overrides:** the `Set-SPOSite` reference lists the valid parameters for OneDrive site collections and for Groups site collections. Neither list includes the organisation-link expiry parameters, so whether overrides work on those sites is unclear.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android, Desktop, iOS, Mac and Web, as the roadmap record lists them.
- **Release:** Launched, General Availability, target March CY2026.

## Governance guidance

### Before rollout
- Decide a maximum lifetime for organisation links on SharePoint sites and, separately, on OneDrive, between 7 and 720 days.
- Decide whether to set a shorter recommended lifetime, which is the expiry suggested to users when they create a link.
- List the sites that need a different value, such as long-lived intranet or policy libraries, and confirm that the person who will set them is a site collection administrator there.
- Brief the service desk and change team on what users will see when an organisation link expires.

### At rollout
- Run `Set-SPOTenant` with `-CoreOrganizationSharingLinkMaxExpirationInDays` and `-OneDriveOrganizationSharingLinkMaxExpirationInDays` as a SharePoint Online administrator.
- Set the recommended values with `-CoreOrganizationSharingLinkRecommendedExpirationInDays` and `-OneDriveOrganizationSharingLinkRecommendedExpirationInDays`.
- Apply site exceptions with `Set-SPOSite -OverrideTenantOrganizationSharingLinkExpirationPolicy $true` and the site's own maximum.

### After rollout
- Test on a non-critical site what happens to an organisation link created before the policy, and adjust your communication.
- Review site overrides periodically, since they can be less restrictive than the tenant value.
- Watch the Learn sharing settings page for an admin centre setting, and the related [main-link expiration briefing](/features/m365-expiration-for-access-on-sharing-main-links/) for how this interacts with the hero link.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Maximum lifetime of organisation sharing links on all SharePoint sites (not OneDrive)</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-wide; all geos inherit. 0 removes the expiration requirement. Requires a SharePoint Online administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -CoreOrganizationSharingLinkMaxExpirationInDays &lt;7-720&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Maximum lifetime of organisation sharing links on all OneDrive sites</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-wide; all geos inherit. 0 removes the expiration requirement. Requires a SharePoint Online administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -OneDriveOrganizationSharingLinkMaxExpirationInDays &lt;7-720&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Expiry suggested to users creating organisation links on SharePoint sites</strong><br><small>Tenant</small><br><small class="controls__note">Must be no more than the SharePoint maximum. When set to 0, it takes the maximum's value.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -CoreOrganizationSharingLinkRecommendedExpirationInDays &lt;7-720&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Expiry suggested to users creating organisation links in OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Must be no more than the OneDrive maximum. When set to 0, it takes the maximum's value.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -OneDriveOrganizationSharingLinkRecommendedExpirationInDays &lt;7-720&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a site overrides the tenant organisation-link expiration policy</strong><br><small>Site</small><br><small class="controls__note">Overrides both maximum and recommended values; can be more or less restrictive. Requires SharePoint Online administrator and site collection administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -OverrideTenantOrganizationSharingLinkExpirationPolicy $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Maximum lifetime of organisation sharing links on one site</strong><br><small>Site</small><br><small class="controls__note">0 removes the expiration requirement. Requires SharePoint Online administrator and site collection administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -OrganizationSharingLinkMaxExpirationInDays &lt;7-720&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All controls below are PowerShell parameters in the SharePoint Online Management Shell. Microsoft Learn documents no SharePoint admin center setting for organisation-link expiry at the time of writing (November 2026). The admin centre's **Link expiration** option under advanced settings for **Anyone** links covers Anyone links only.

The tenant values are set separately for SharePoint sites and OneDrive. A recommended value must not be more than the maximum for the same scope. Setting a maximum to 0 removes the expiration requirement.

The site override replaces both the tenant maximum and the recommended value on that site, and the reference says it can be more or less restrictive. It is a way to exempt a site as well as to tighten one, and it needs both the SharePoint Online administrator role and site collection administrator rights.

## Open questions

- What value does a tenant have before an administrator sets one: no expiry, or a default maximum? Watch Message center and the `Set-SPOTenant` reference.
- When a maximum is set or shortened, do existing organisation links take the new limit, as Microsoft documents for **Anyone** links when the new setting is shorter?
- Does the maximum apply to the hero link when its scope is set to **People in your organization**, or only to extra links under **Other links**? See the [main-link expiration briefing](/features/m365-expiration-for-access-on-sharing-main-links/).
- Do site-level overrides work on OneDrive and group-connected sites, given that the `Set-SPOSite` parameter lists for those site types omit them?
- Will an admin center setting for this policy be added to **Policies > Sharing**? Watch the Learn sharing settings page.

<!-- rationale
risk: Low. This is a new control that narrows internal sharing. Microsoft has not stated its default, so rated on today's behaviour: organisation links work only for signed-in members of the directory, and nothing new is exposed.
cost: Low. Users need a licence that includes SharePoint; no licence or meter specific to this policy is published. The cost is admin time to script the settings and help-desk calls when links expire.
impact: Low. Microsoft has not stated that anything changes on arrival. With the initial policy state not stated, this rating assumes today's behaviour continues.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; What's changing; Why it matters; Scope; Risk assessment / applicability: The policy limits the lifetime of People in your organization sharing links without distinguishing additional links from the hero link. | Found: These expiration policies apply only to additional sharing links listed under Other links. They don't apply to the hero link. | Fix: Qualify the policy's scope wherever described: 'The expiration policy applies only to additional People in your organization sharing links listed under Other links; it does not apply to the hero link.' Cite https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization. | Source: https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization
- [contradicted, blocker] What's changing; summary; Risk assessment: Change & support; Governance controls / absence: Microsoft Learn has no article describing the feature and documents it only as PowerShell parameters. | Found: Administrators can configure expiration policies for People in your organization sharing links in SharePoint and OneDrive. When administrators enable an expiration policy, new links get an expiration date and stop working after that date. | Fix: Replace the no-article and only-parameters statements with 'Microsoft Learn now describes organisation-link expiration in How shareable links work in OneDrive and SharePoint in Microsoft 365; configuration is documented through SharePoint Online PowerShell parameters.' Retain the independently confirmed absence of an admin centre setting. Cite https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization. | Source: https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization
- [contradicted, blocker] Risk assessment: Data exposure; Open questions: existing links; Governance guidance: After rollout / absence: Microsoft has not stated what setting or shortening an organisation-link maximum does to existing links. | Found: when someone accesses an existing link after the policy takes effect, SharePoint or OneDrive evaluates the link against the configured expiration limit using its original creation date. | Fix: Replace the absence statement and existing-link open question with 'Enabling the policy does not automatically modify existing organisation links. When an existing link is accessed after the policy takes effect, SharePoint or OneDrive evaluates its age from its original creation date against the configured limit; links exceeding that age are treated as expired.' Cite https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization. Keep pilot testing as advice, not as an undocumented mechanism. | Source: https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization
- [contradicted, blocker] Open questions: hero link / absence: Whether the organisation-link maximum applies to the hero link or only to Other links remains undocumented. | Found: These expiration policies apply only to additional sharing links listed under Other links. They don't apply to the hero link. | Fix: Remove the hero-link open question and replace it in the scope description with 'The expiration policy applies only to additional sharing links listed under Other links, not to the hero link.' Cite https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization. | Source: https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization
-->
