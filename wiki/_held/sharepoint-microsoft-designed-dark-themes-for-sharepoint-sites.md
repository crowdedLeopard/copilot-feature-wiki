---
title: "SharePoint: two Microsoft-designed dark themes for sites"
slug: "sharepoint-microsoft-designed-dark-themes-for-sharepoint-sites"
roadmapId: 526788
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint site owners can pick from two Microsoft-designed dark themes. It is cosmetic and costs nothing extra. Admins need to act only if they want to hide Microsoft's default themes, which can be done for all of them or none."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The SharePoint service description says users need a licence that includes SharePoint to access it. Microsoft publishes no licence or charge specific to the dark themes."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","accessibility","brand-center","user-experience","powershell","gcc","gcc-high","dod"]
sources:
  - title: "SharePoint: Microsoft designed dark themes for SharePoint Sites"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526788"
    kind: "roadmap"
  - title: "Site theme"
    url: "https://learn.microsoft.com/sharepoint/site-theme"
    kind: "learn"
  - title: "SharePoint site theming"
    url: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview"
    kind: "learn"
  - title: "SharePoint site theming: PowerShell cmdlets"
    url: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-powershell"
    kind: "learn"
  - title: "Set-SPOHideDefaultThemes"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohidedefaultthemes"
    kind: "learn"
  - title: "SharePoint site theming: REST API"
    url: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-rest-api"
    kind: "learn"
  - title: "Branding your SharePoint site"
    url: "https://learn.microsoft.com/sharepoint/branding-sharepoint-online-sites-modern-experience"
    kind: "learn"
  - title: "Customize and edit the SharePoint app in Teams experience"
    url: "https://learn.microsoft.com/sharepoint/homesites/edit-sharepoint-app-in-teams"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
videos: []
related: ["sharepoint-site-branding-governance-via-powershell","sharepoint-dark-mode-support-in-sharepoint-admin-center"]
controls:
  - governs: "Whether Microsoft's default themes, including the dark themes, appear in the theme picker"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOHideDefaultThemes -HideDefaultThemes $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohidedefaultthemes"
    note: "Hides or shows all default themes together, on modern sites only. Default is $false (themes shown). Read the current value with Get-SPOHideDefaultThemes."
  - governs: "Hiding only the dark default themes while keeping the light ones"
    scope: "tenant"
    ui: null
    api: null
    note: "The cmdlet reference says it hides or shows all default themes, not particular ones."
  - governs: "Which theme a site uses"
    scope: "site"
    ui:
      surface: "SharePoint site"
      path: "gear icon > Change the look > theme"
      docs: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview"
    api:
      kind: "rest"
      call: "POST /_api/thememanager/ApplyTheme"
      docs: "https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-rest-api"
    note: "Site owner setting. The REST request body carries name and themeJson."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-07"
    note: "New briefing: Microsoft's Dark Teal and Dark Blue site themes, and the all-or-nothing PowerShell setting that hides default themes."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 41
  unconfirmed: 6
  contradicted: 0
  attempts: 1
  hash: "4f0ef1316fc4ba648bcf54455ef8f693"
---

## What's changing

Microsoft has added two official dark themes for SharePoint sites. The roadmap item says they give a look designed for visual comfort and accessibility in low-light settings, in line with Microsoft's design standards.

Microsoft Learn's [Site theme](https://learn.microsoft.com/sharepoint/site-theme) page lists ten "Default themes from Microsoft". The last two are **Dark Teal** and **Dark Blue**, and the [site theming overview](https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview) marks both as inverted themes. Neither page mentions this roadmap item, but they appear to be the two dark themes it describes. Site owners pick a theme under **Change the look** > **theme**. When a theme is chosen, the page shows it straight away, and the owner then saves or cancels. Default themes appear in the theme picker unless a tenant administrator has hidden them.

The roadmap record lists the item as **Launched**, with a January CY2026 target, for General Availability and Targeted Release on the web. Clouds listed: Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This is a cosmetic option, and it comes into play only when a site owner applies it. For a service owner the questions are brand consistency and readability. Organisations with a strict brand palette may not want Microsoft's dark themes on intranet sites. The only documented control hides all of Microsoft's default themes or none of them. Hiding the two dark themes alone is not possible.

If nobody acts, the two dark themes stay in the theme picker beside the light ones, and each site owner decides whether to use them. Expect a few support questions where a dark site theme does not carry through to the SharePoint app in Teams on mobile (see Risk assessment).

## Risk assessment

**Data exposure**
- No change. A theme sets a site's colours. It does not change who can open the site or what it contains.

**Security & identity**
- No change to permissions. The [branding guidance](https://learn.microsoft.com/sharepoint/branding-sharepoint-online-sites-modern-experience) says people who brand a site need site designer permissions or above.

**Autonomy & actions**
- No change. Nothing runs automatically. A site owner picks the theme.
- On a hub site, the owner can choose to apply its branding, including the theme, to every site associated with the hub. A dark theme on a hub can therefore reach many sites at once.

**Change & support**
- In the SharePoint app in Teams, dark themes (those with isInverted=True) are not applied to the mobile experience. Mobile users keep their own light or dark mode with the default colours, so a home site can look different on phones.
- Hiding the dark themes with Set-SPOHideDefaultThemes also hides all eight light default themes. Site owners are then left with custom themes only.

## Cost and licensing

- **Licence:** the [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) says users need a licence that includes SharePoint to access SharePoint. The dark themes are an option in the existing theme picker.
- **Meter:** Microsoft publishes no meter or charge for site themes on the site theme or site theming pages.
- **Indirect costs:** admin time to decide whether default themes stay visible, and to tell site owners what the brand policy allows.
- **Not yet published:** a licence statement specific to these two themes.

## Scope

- **Who can apply it:** site owners, and anyone with site designer permissions or above. The site theme page also names Viva Connections operators for their experiences.
- **Who can hide it:** SharePoint tenant administrators, using SharePoint Online PowerShell. The setting covers modern sites. According to the cmdlet reference, default themes cannot be hidden on classic sites.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Web.
- **Rollout:** General Availability and Targeted Release. Status: Launched.

## Governance guidance

### Before rollout
- Run Get-SPOHideDefaultThemes to see whether default themes are currently shown in your tenant.
- Decide with the brand owner whether Microsoft's dark themes are acceptable on intranet and communication sites.
- Decide whether to hide all default themes with Set-SPOHideDefaultThemes, knowing it removes the light themes too and leaves only custom themes.

### At rollout
- Tell site owners that Dark Teal and Dark Blue are in Change the look, and say what your brand policy allows.
- Ask hub site owners to check how a dark theme would carry to associated sites before they apply one.

### After rollout
- Check home sites that use a dark theme in the SharePoint app in Teams on mobile, where dark themes are not applied.
- Handle site owner reports that a theme is missing by checking the HideDefaultThemes setting first.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft's default themes, including the dark themes, appear in the theme picker</strong><br><small>Tenant</small><br><small class="controls__note">Hides or shows all default themes together, on modern sites only. Default is $false (themes shown). Read the current value with Get-SPOHideDefaultThemes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOHideDefaultThemes -HideDefaultThemes $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohidedefaultthemes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Hiding only the dark default themes while keeping the light ones</strong><br><small>Tenant</small><br><small class="controls__note">The cmdlet reference says it hides or shows all default themes, not particular ones.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which theme a site uses</strong><br><small>Site</small><br><small class="controls__note">Site owner setting. The REST request body carries name and themeJson.</small></td><td data-label="Admin UI"><strong>SharePoint site</strong><br>gear icon › Change the look › theme <a href="https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /_api/thememanager/ApplyTheme</code> <a href="https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-rest-api" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Set-SPOHideDefaultThemes needs the SharePoint Online Management Shell and a SharePoint tenant administrator connection. It hides or shows every default theme together, and on modern sites only.
- Hiding default themes takes them out of the theme picker. Microsoft Learn does not say what happens to sites that already use a default theme when the themes are hidden.
- ApplyTheme in the SharePoint REST API sets the theme on one site. It is useful for applying a theme in a script or for resetting a site.
- Microsoft Learn documents no SharePoint admin center or Microsoft 365 admin center setting for default themes at the time of writing (December 2026).

## Open questions

- Are Dark Teal and Dark Blue the two themes this roadmap item delivers, or will Microsoft add others? Watch the [Site theme](https://learn.microsoft.com/sharepoint/site-theme) page.
- Will Microsoft add a way to hide only the dark default themes and keep the light ones? Watch the Set-SPOHideDefaultThemes reference.
- If default themes are hidden, does a site that already uses Dark Teal or Dark Blue keep that theme?
- Will dark themes be applied to the SharePoint app in Teams on mobile in future? Watch the SharePoint app in Teams page.

<!-- rationale
risk: Low. A theme changes a site's colours only; it reads no new data and grants no new access, and a site owner chooses whether to apply it.
cost: Low. The themes are part of SharePoint, which needs a licence that includes SharePoint; Microsoft publishes no separate charge for them. The only cost is admin and comms time if you have a brand policy.
impact: Low. Site owners see two more choices in the theme picker. Visitors notice only on sites whose owners apply a dark theme.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters / applicability: Hiding the two dark themes alone is not possible. | Found: Searched: SharePoint hide only dark default themes admin center setting HideDefaultThemes dark themes enable disable. The cmdlet reference rules out selecting particular themes with that cmdlet; the overview and REST reference do not establish impossibility by every route. | Fix: Replace 'The only documented control hides all of Microsoft's default themes or none of them. Hiding the two dark themes alone is not possible.' with 'Set-SPOHideDefaultThemes hides or shows all default themes together. Microsoft Learn documents no control for hiding only the two dark default themes at the time of writing (December 2026).'
- [unsupported, blocker] summary; rationale: cost / cost: The dark themes cost nothing extra and their only cost is administration and communications time. | Found: Searched: SharePoint Dark Teal Dark Blue site themes licensing price meter charge. Read Site theme, the site theming overview and the SharePoint service description licensing passage; none states no additional charge or that indirect costs are the only costs. | Fix: Replace 'It is cosmetic and costs nothing extra.' in the summary with 'It changes site colours; Microsoft publishes no separate charge for the themes.' Replace 'The only cost is admin and comms time if you have a brand policy.' in the cost rationale with 'Plan for admin and comms time if you have a brand policy.'
- [unsupported, major] Risk assessment: Data exposure; Security & identity; rationale: risk / behaviour: Applying a theme changes no permissions and grants no new access. | Found: Searched: SharePoint dark site themes change colors permissions content data access automatic apply owner site designer. Read Site theme, theming overview, branding guidance and search excerpts; these describe visual changes, not an explicit guarantee about access or permissions. | Fix: Remove 'It does not change who can open the site' and 'No change to permissions.' Replace the risk rationale with 'Low. Microsoft describes site themes as a way to apply site colours, and site owners choose a theme in the theme picker.'
- [unsupported, major] Risk assessment: Data exposure / behaviour: Applying a theme does not change what the site contains. | Found: Searched: SharePoint dark site themes change colors permissions content data access automatic apply owner site designer. Read Site theme, theming overview and branding guidance; none expressly states that applying a theme cannot change site contents. | Fix: Replace the Data exposure bullet with 'A theme sets a site's colours.'
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions; rationale: impact / behaviour: Nothing runs automatically and a dark theme comes into play only when a site owner applies it. | Found: Searched: SharePoint dark site themes change colors permissions content data access automatic apply owner site designer. Read overview, branding and REST references; they document owner selection, hub branding and scripted application, not an exclusive owner-only mechanism. | Fix: Replace 'it comes into play only when a site owner applies it' with 'site owners can choose it in the theme picker'. Replace 'No change. Nothing runs automatically. A site owner picks the theme.' with 'A site owner can pick the theme in Change the look.' Replace 'Visitors notice only on sites whose owners apply a dark theme.' with 'Visitors notice on sites where a dark theme is applied.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Change & support / behaviour: Microsoft Learn lists ten default themes, consisting of eight light themes and two dark themes. | Found: A simplified set of default themes, with eight light themes and two dark themes presently available. | Fix: Add: 'The site theming overview lists eight light themes and two dark themes; the separate Branding scenario guidance still lists six light themes and two dark themes.' Cite https://learn.microsoft.com/sharepoint/dev/scenario-guidance/branding#modern-themes for the differing count. | Source: https://learn.microsoft.com/sharepoint/dev/declarative-customization/site-theming/sharepoint-site-theming-overview
- [unsupported, minor] rationale: risk / behaviour: Applying a theme reads no new data. | Found: Searched: SharePoint dark site themes change colors permissions content data access automatic apply owner site designer. Read Site theme, theming overview and REST ApplyTheme documentation; none states what data is or is not read when applying a theme. | Fix: Remove 'it reads no new data' from the risk rationale; use 'Low. Microsoft describes site themes as a way to apply site colours, and site owners choose a theme in the theme picker.'
-->
