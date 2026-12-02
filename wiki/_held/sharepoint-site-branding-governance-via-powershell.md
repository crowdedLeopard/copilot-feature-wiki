---
title: "SharePoint: govern site branding and themes with PowerShell"
slug: "sharepoint-site-branding-governance-via-powershell"
roadmapId: 526794
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint administrators can disable branding on chosen sites, apply themes to sites and audit branding changes through PowerShell. Nothing to switch on; review whether to restrict site owners' branding."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The SharePoint service description lists the SharePoint Online Management Shell and site theming among features in plans that include SharePoint. No licence specific to the branding cmdlets is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","powershell","brand-center","auditing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 526794"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526794"
    kind: "roadmap"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    kind: "learn"
  - title: "Set-SPOWebTheme"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spowebtheme"
    kind: "learn"
  - title: "Set-SPOHideDefaultThemes"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohidedefaultthemes"
    kind: "learn"
  - title: "Add-SPOTheme"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spotheme"
    kind: "learn"
  - title: "SharePoint site theming: PowerShell cmdlets"
    url: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-powershell"
    kind: "learn"
  - title: "Site theme"
    url: "https://learn.microsoft.com/sharepoint/site-theme"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Which theme a SharePoint site uses (SharePoint site (site owner))"
    url: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview"
    kind: "learn"
  - title: "Searching audit records of site branding and theme changes (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["sharepoint-powershell-support-for-brand-fonts-deletion","auditing"]
controls:
  - governs: "Whether site branding is disabled on a site collection"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -DisableSiteBranding $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    note: "Requires SharePoint Online administrator and site collection administrator. Not in the reference's list of valid parameters for Groups site collections."
  - governs: "Which theme a SharePoint site uses"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "gear icon > Change the look > theme"
      docs: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview"
    api:
      kind: "powershell"
      call: "Set-SPOWebTheme -Theme <theme-name> -Web <site-url>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spowebtheme"
    note: "The UI path is the site owner's own panel, not an admin centre."
  - governs: "Whether SharePoint's default themes appear in the Change the look theme list"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOHideDefaultThemes -HideDefaultThemes $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohidedefaultthemes"
    note: "Modern sites only. $false, the default setting, keeps the default themes available."
  - governs: "Searching audit records of site branding and theme changes"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations UpdateDisableSiteBranding,WebThemeApplied"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Needs the Audit Logs or View-Only Audit Logs role. Operation names are listed on the audit log activities page."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-12-02"
    note: "New briefing: site branding controls in SharePoint Online PowerShell (DisableSiteBranding, Set-SPOWebTheme, default themes) and the audit events that record branding changes."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 49
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "66e7abddf2c8cf5898fccd13cfaa7d79"
---

## What's changing

SharePoint administrators get PowerShell controls over how sites look. The roadmap item states that tenant administrators can enforce consistent branding, apply enterprise themes to individual sites, disable custom branding on specific sites and audit branding changes. Microsoft Learn has no page for this roadmap item as such; what follows comes from the cmdlet and audit references that cover those four tasks.

**Disable branding on a site.** The `Set-SPOSite` reference documents a `-DisableSiteBranding` parameter: "When DisableSiteBranding is set to $true, the site branding is disabled on the site collection." The reference does not describe what site owners then see in **Change the look**, or whether branding already applied to the site is removed.

**Apply a theme to a site.** `Set-SPOWebTheme` "sets the theme for a SharePoint site". Themes come from the tenant's theme list, which administrators fill with `Add-SPOTheme` and brand managers fill in the SharePoint brand center. Adding a theme does not apply it to any site; it appears in the **Change the look** list for modern pages.

**Audit.** The Microsoft 365 audit log records `UpdateDisableSiteBranding` when an administrator enables or disables site branding, `WebThemeApplied` when a theme is applied to a site, and `TenantWideThemeCreated`, `TenantWideThemeUpdated` and `TenantWideThemeDeleted` for custom themes applied across all SharePoint sites. The roadmap item is **Launched**, targeted February CY2026, in General Availability and Targeted Release, for Worldwide, GCC, GCC High and DoD, on Desktop and Web.

## Why it matters

Site owners brand their own sites today: they pick a theme under **Change the look** and manage the site header and footer, and brand managers publish organisation themes in the brand center. This release gives the SharePoint administrator a scripted way to take that choice away from a named site, or set the theme for it, and a set of audit events to show who changed what. That matters for sites that carry the organisation's identity, such as the home site, intranet portals and news sites, where an owner's colour choice is a brand or accessibility problem.

Microsoft has not stated what happens on arrival. No source says existing site branding changes, so plan on site owners keeping their current freedom until an administrator runs the cmdlets. The control is per site, so a tenant with hundreds of branded sites needs a script and a list of target sites, not a one-off setting.

## Risk assessment

**Data exposure**
- No change: the cmdlets set site colours and branding and do not touch content, permissions or sharing.

**Security & identity**
- `Set-SPOSite` requires the caller to be a SharePoint Online administrator and a site collection administrator of the target site, so a script that disables branding across many sites runs under an account with broad site access. Keep it to the administrators who already manage sites.

**Autonomy & actions**
- No change: nothing runs on its own. Each change is an administrator running a cmdlet, or a site owner using **Change the look**.

**Change & support**
- Site owners whose branding is disabled may raise tickets when options they used before stop working. Microsoft does not document what the disabled state looks like to them, so test on one site before scripting a wider change.
- The `Set-SPOSite` reference lists the only valid parameters for Groups site collections, and `DisableSiteBranding` is not among them at the time of writing (December 2026). Test on a group-connected team site before relying on the control there.
- `Set-SPOHideDefaultThemes` hides the default themes on modern sites only; the reference says the default themes cannot be hidden on classic sites.

## Cost and licensing

**Licence.** The SharePoint service description says users need a licence that includes SharePoint, and lists the SharePoint Online Management Shell and site theming among the features available across all plans that include SharePoint. It notes that organisations with Frontline workers need at least one Enterprise user to access the admin center. Microsoft publishes no licence specific to the branding cmdlets.

**Meter.** Microsoft publishes no meter for these cmdlets.

**Indirect costs.** Administrator time to build and keep a list of sites to lock, to script the changes and to answer site owners. Audit records are kept for 180 days for users without an E5 licence and one year for SharePoint activity of users with Office 365 E5 or Microsoft 365 E5 (or the listed compliance add-ons), per the audit search page.

## Scope

- **Who configures it:** SharePoint Online administrators who are also site collection administrators of the target site (`Set-SPOSite`). Brand managers create themes in the SharePoint brand center, which an administrator must have enabled from the Microsoft 365 admin center.
- **Who is affected:** site owners of sites where branding is disabled or a theme is set.
- **Sites:** `Set-SPOHideDefaultThemes` affects modern sites; `DisableSiteBranding` is not in the `Set-SPOSite` list of valid parameters for Groups site collections (see Risk assessment).
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop and Web, per the roadmap record. The controls are PowerShell cmdlets in the SharePoint Online Management Shell.
- **Multi-geo:** `Add-SPOTheme` is not supported for administrators in satellite geographies; themes added in the primary geography propagate across the organisation.

## Governance guidance

### Before rollout
- Update the SharePoint Online Management Shell on administrator workstations and confirm `Set-SPOSite` accepts `-DisableSiteBranding`.
- List the sites whose look must stay fixed (home site, intranet portals, news sites) and agree with the brand owner which theme each should carry.
- Test `Set-SPOSite -DisableSiteBranding $true` on one communication site and one group-connected team site, and record what the site owner sees under **Change the look**.
- Decide whether to hide SharePoint's default themes with `Set-SPOHideDefaultThemes`, so site owners choose only from organisation themes.

### At rollout
- Run `Set-SPOWebTheme` to set the agreed theme on each listed site, then disable branding on those sites with `Set-SPOSite`.
- Tell the owners of the affected sites why their branding options changed and who to ask for a change.

### After rollout
- Search the audit log for `UpdateDisableSiteBranding` and `WebThemeApplied` to confirm the scripted changes and to spot theme changes by site owners on other sites.
- Re-run the branding script for new sites that join the list, such as new portals or hub sites.
- Review `TenantWideThemeUpdated` events in the audit log and revisit the site list when a tenant-wide theme changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether site branding is disabled on a site collection</strong><br><small>Site</small><br><small class="controls__note">Requires SharePoint Online administrator and site collection administrator. Not in the reference's list of valid parameters for Groups site collections.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -DisableSiteBranding $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which theme a SharePoint site uses</strong><br><small>Site</small><br><small class="controls__note">The UI path is the site owner's own panel, not an admin centre.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>gear icon › Change the look › theme <a href="https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOWebTheme -Theme &lt;theme-name&gt; -Web &lt;site-url&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spowebtheme" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether SharePoint's default themes appear in the Change the look theme list</strong><br><small>Tenant</small><br><small class="controls__note">Modern sites only. $false, the default setting, keeps the default themes available.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOHideDefaultThemes -HideDefaultThemes $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohidedefaultthemes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of site branding and theme changes</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Audit Logs or View-Only Audit Logs role. Operation names are listed on the audit log activities page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations UpdateDisableSiteBranding,WebThemeApplied</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- `Set-SPOSite` needs the SharePoint Online administrator role and site collection administrator rights on the target site. Searching the audit log needs the **Audit Logs** or **View-Only Audit Logs** role in the Microsoft Purview portal; `Search-UnifiedAuditLog` runs in Exchange Online PowerShell.
- Disabling branding and setting a theme are separate controls, and Microsoft does not document how they interact. Confirm on a test site whether a theme set before branding is disabled stays in place.
- The theme row's UI side is the site owner's own **Change the look** panel, not an admin centre: site owners can change the theme there, and whether disabling branding stops that is not documented.
- Hiding default themes is tenant-wide and all-or-nothing: the reference says it hides or shows all default themes, not particular ones.

## Open questions

- What does a site owner see when `DisableSiteBranding` is `$true`: are **Change the look** options hidden or read-only, and is existing branding (logo, header, footer) reset? Watch the `Set-SPOSite` reference.
- Does `DisableSiteBranding` apply to group-connected team sites, given the reference's list of valid parameters for Groups site collections omits it?
- Will a SharePoint admin center setting for site branding follow, or does this stay PowerShell-only? Watch Message center.
- Which cmdlet or setting applies a theme across all sites, as the `TenantWideTheme` audit events describe? Watch the site theming PowerShell page.

<!-- rationale
risk: Low. The controls govern site colours and branding, not content, permissions or sharing; left unused, site owners keep branding their sites as they do today.
cost: Low. The SharePoint Online Management Shell is listed among features in plans that include SharePoint; the cost is administrator time to script and maintain branding settings.
impact: Low. SharePoint administrators use the cmdlets; site owners notice on the sites where an administrator disables branding or sets the theme.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The branding cmdlets do not touch content. | Found: Searched: SharePoint branding DisableSiteBranding Set-SPOWebTheme content permissions sharing changes. Read Set-SPOSite, Set-SPOWebTheme and the theming references; they describe branding operations but do not state this no-content-effects assurance. | Fix: Replace the Data exposure bullet with 'The documented operations disable site branding, set a site theme or hide default themes.' Remove 'not content, permissions or sharing' from the risk rationale; the references do not state these categorical assurances.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The branding cmdlets do not touch permissions. | Found: Searched: SharePoint branding DisableSiteBranding Set-SPOWebTheme content permissions sharing changes. Read Set-SPOSite and Set-SPOWebTheme; neither states that these branding operations have no effects on permissions. | Fix: Remove the assurance that these operations do not touch permissions from the Data exposure bullet and risk rationale. Describe only their documented branding operations.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The branding cmdlets do not touch sharing. | Found: Searched: SharePoint branding DisableSiteBranding Set-SPOWebTheme content permissions sharing changes. Read Set-SPOSite and Set-SPOWebTheme; neither states that these branding operations have no effects on sharing. | Fix: Remove the assurance that these operations do not touch sharing from the Data exposure bullet and risk rationale. Describe only their documented branding operations.
- [contradicted, blocker] summary; front matter: defaultState; Risk assessment: Autonomy & actions; rationale: risk / consistency: The page treats arrival behaviour as unknown while also asserting unchanged site-owner freedom and no automatic action. | Found: defaultState: "unknown"; "Microsoft has not stated what happens on arrival." versus "Nothing to switch on"; "No change: nothing runs on its own"; "left unused, site owners keep branding their sites as they do today." | Fix: Keep defaultState unknown. Replace the summary's second sentence with 'The arrival default is not stated; review whether to restrict site branding.' Replace the Autonomy & actions bullet with 'The documented controls are administrator-run cmdlets and the site-owner Change the look panel.' Replace the risk rationale with 'Low. The documented controls govern site colours and branding. With the arrival default unstated, this rating uses current site-owner branding behaviour as its planning baseline.' In Why it matters, replace 'so plan on site owners keeping their current freedom until an administrator runs the cmdlets' with 'so use current site-owner branding behaviour as a planning baseline, not a confirmed arrival default'.
-->
