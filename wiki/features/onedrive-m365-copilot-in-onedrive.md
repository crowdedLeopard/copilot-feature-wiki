---
title: "OneDrive: Microsoft 365 Copilot chat experience in OneDrive on the web"
slug: "onedrive-m365-copilot-in-onedrive"
roadmapId: 557174
topic: "m365-copilot"
products: ["OneDrive","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a unified Microsoft 365 Copilot chat experience in OneDrive on the web. Microsoft has not stated the default, the licence for this feature or a OneDrive-specific switch. Check Copilot licence assignment and wait for Message center notice."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Microsoft Learn says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. Licensing specific to this OneDrive chat experience, including whether users without the add-on get it, is not yet published."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["onedrive","m365-copilot","copilot-chat","licensing","oversharing","restricted-content-discovery","usage-based-billing"]
sources:
  - title: "Microsoft 365 Roadmap item 557174"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557174"
    kind: "roadmap"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Required configuration for Copilot guidance for Sensitive and Regulated customers"
    url: "https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which SharePoint sites Microsoft Copilot can discover content from (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web","onedrive-prompt-gallery-for-copilot","restricted-content-discovery","licensing","oversharing"]
controls:
  - governs: "Tenant-wide switch for the Copilot chat experience in OneDrive on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no OneDrive-specific switch for this experience at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft Copilot licence (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Microsoft has not said whether this experience requires the Microsoft Copilot licence."
  - governs: "Which SharePoint sites Microsoft Copilot can discover content from"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "SharePoint sites only; Microsoft's page says it is not supported for OneDrive sites, so it does not govern a user's OneDrive."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-12-01"
    note: "First briefing for this roadmap item: plans only, with no Microsoft Learn page for the feature yet."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-13"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 57
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "759e8dfae8498971e32baf773ef0190a"
---

## What's changing

Microsoft plans to bring Microsoft 365 Copilot into OneDrive as what the roadmap item calls "a new unified Copilot chat experience" for working with files across Microsoft 365.

Microsoft Learn does not describe this feature yet, so what is known about its behaviour is the roadmap's one-sentence description. The roadmap does not say which files the chat can use, whether it replaces the Copilot entry points OneDrive already has, or what happens on arrival. Copilot already appears in OneDrive on the web: the Microsoft 365 Copilot release notes for July 29, 2026 describe a floating Copilot button in the OneDrive and SharePoint file previewer that offers prompts and access to Copilot chat. Microsoft has not said how the new experience relates to it.

The roadmap record shows the status as In development, with release phase General Availability, a target of April CY2026, Web as the platform and Worldwide (Standard Multi-Tenant) as the cloud. These are Microsoft's targets. The April CY2026 target has passed while the status is still In development, and no Message center post was supplied for this item.

## Why it matters

A chat surface inside OneDrive puts Copilot beside the files users store and open there. Expect the files users can open in OneDrive to become material they ask Copilot to summarise or build on. For a service owner the questions are who holds the licence that unlocks it, whether it brings metered work with it, and whether there is a switch for OneDrive specifically. Microsoft has answered none of these for this feature.

Microsoft has not stated what happens on arrival, and no source says existing behaviour changes. Treat this as a capability to evaluate when Microsoft publishes details: confirm the licence position for your users now, so the decision is ready when a Message center post arrives.

## Risk assessment

**Data exposure**
- The roadmap describes the chat as a way of working with your files, so expect it to summarise or build on content from files a user can open. Restricted Content Discovery, the control that keeps SharePoint sites out of organisation-wide Copilot discovery, is not supported for OneDrive sites, so it does not narrow what this experience can use from a user's OneDrive.

**Security & identity**
- No change documented: Microsoft has not described any new identity, permission or consent model for this experience.

**Autonomy & actions**
- Microsoft has not described whether the chat can create, save or share files from OneDrive. Confirm this before rollout, because it decides whether the experience only reads or also writes.

**Change & support**
- Users may meet two Copilot entry points in OneDrive (the file previewer button and the new chat) if both remain. Expect questions about which to use and who is meant to see it, since Microsoft has not yet published who gets this feature.

## Cost and licensing

Microsoft Learn's licensing page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans, and lists OneDrive for work or school Plan 1 and Plan 2 among the eligible prerequisite plans ([License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)). Microsoft's Copilot overview lists Word, Excel, PowerPoint and OneNote as the Microsoft 365 apps where people without the add-on get Microsoft 365 Copilot (Basic); OneDrive is not in that list, and whether users without the add-on will get this experience is not yet published ([Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview)).

Microsoft lists "Advanced work in OneDrive (Copilot license required)" among the services managed by usage-based billing in Copilot Credits. The page gives no description of that service and does not link it to this roadmap item, so whether this chat experience consumes Copilot Credits is not yet published. The same page says spending policies can automatically apply to future supported services, with **Auto-apply new services** enabled by default ([Understand usage-based billing and cost management for Copilot Credits](https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits)).

Indirect costs are admin time to check licence assignment and user communication.

## Scope

The roadmap lists OneDrive and Microsoft Copilot (Microsoft 365) as the products, Web as the platform and Worldwide (Standard Multi-Tenant) as the only cloud. Government clouds are not listed on the roadmap item; that is a record fact, not a statement that the feature will not reach them.

Which users get the experience, which admin role configures it and the rollout mechanics are not yet published. Assigning Microsoft Copilot licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft Copilot licence (Microsoft 365 admin center > Users > Active users), so you know who would get the experience if it follows the add-on licence.
- Identify SharePoint sites that should stay out of organisation-wide Copilot discovery and apply Restricted Content Discovery to them, noting that it does not cover OneDrive sites.

### At rollout
- Watch Message center for a post on roadmap item 557174 that states the default, the licence and the rollout window.
- Test in OneDrive on the web with one account that holds a Microsoft Copilot licence and one that does not, and record which sees the new chat.

### After rollout
- Re-check Microsoft Learn for a OneDrive-specific switch for this experience and add it to your runbook when one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the Copilot chat experience in OneDrive on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no OneDrive-specific switch for this experience at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence (direct assignment)</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Microsoft has not said whether this experience requires the Microsoft Copilot licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Microsoft Copilot can discover content from</strong><br><small>Site</small><br><small class="controls__note">SharePoint sites only; Microsoft's page says it is not supported for OneDrive sites, so it does not govern a user's OneDrive.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to this experience at the time of writing (December 2026), so the table lists the controls that exist around it. Licence assignment decides who holds Microsoft Copilot; Microsoft has not said whether this experience requires that licence. Microsoft's configuration guide for regulated customers describes the licence's **Microsoft Copilot in SharePoint** component as covering integration with SharePoint and OneDrive and says the components can be turned on or off for individual users ([Required configuration for Copilot guidance](https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig)); whether this new experience depends on that component is not stated.

Restricted Content Discovery applies to SharePoint sites only and needs a Copilot licence and SharePoint Advanced Management; by default only SharePoint administrators can manage it.

## Open questions

- Will the experience be on by default for licensed users, and will there be a tenant or per-user switch for OneDrive? Watch Message center.
- Will users without a Microsoft Copilot licence get the chat in OneDrive, as they get Copilot (Basic) in Word, Excel, PowerPoint and OneNote? Watch the license options page.
- Does any part of this experience count as Advanced work in OneDrive and consume Copilot Credits? Watch the usage-based billing page.
- Does the new chat replace the floating Copilot button in the OneDrive file previewer, or sit beside it?
- With the April CY2026 target passed and the status still In development, when will Microsoft publish a revised date?

<!-- rationale
risk: Medium. A Copilot chat over OneDrive files adds a new way to reach file content, and Microsoft Learn documents no OneDrive-specific switch for it; Restricted Content Discovery is not supported for OneDrive sites.
cost: Medium. Microsoft Copilot is an add-on licence, or comes with Microsoft 365 E7. Microsoft also lists Advanced work in OneDrive under Copilot Credits usage-based billing, but has not tied that service to this feature.
impact: Medium. People who work with files in OneDrive on the web would notice it; the roadmap lists Web as the only platform and does not say which users get it.
-->

<!-- verifier-findings (2026-12-13, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: first paragraph / licensing: The licensing page lists OneDrive for work or school Plan 1 and Plan 2 as eligible prerequisite plans. | Found: Search: | OneDrive for work or school | OneDrive for work or school Plan 2OneDrive for work or school Plan 1 |. Direct fetch: You can also purchase Microsoft 365 Copilot without a qualifying Microsoft 365 subscription. | Fix: Replace 'and lists OneDrive for work or school Plan 1 and Plan 2 among the eligible prerequisite plans' with '. The current page also says: "You can also purchase Microsoft 365 Copilot without a qualifying Microsoft 365 subscription. The Copilot experiences available to each user depend on the Microsoft 365 apps and services license."' Keep the existing licensing-page citation. The search excerpt supports the older table, but the directly fetched page now gives this qualification. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options#microsoft-copilot-licenses
- [supported, minor] controls[1].ui; Governance controls; Governance guidance: Before rollout / admin-path: Direct licence assignment is under Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses. | Found: go to the Users > Active users page. ... Select the row of the user ... In the right pane, select Licenses and Apps. ... Expand the Licenses section | Fix: The control row is correct. In Governance guidance > Before rollout, replace the abbreviated parenthetical path 'Microsoft 365 admin center > Users > Active users' with 'Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses'. The checklist currently stops on the correct user-list page rather than at the licence control. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
