---
title: "Viva Connections and SharePoint: AI audio overviews for news and pages, in more languages"
slug: "microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages"
roadmapId: 535423
topic: "modern-work"
products: ["SharePoint","Microsoft Viva"]
summary: "The news reader's AI audio overview of top news gains more languages, and pages and news posts get an AI audio summary on sites where Copilot in SharePoint is available. No admin step is described; plan site scoping and tell users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot in SharePoint requires an active Microsoft 365 Copilot license, with everyday capabilities included at no extra cost; the text news summary in the news reader rolls out to Microsoft 365 Copilot licensed users. Nothing specific to the audio overviews is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-connections","sharepoint-news","audio-overview","copilot-in-sharepoint","m365-copilot","restricted-content-discovery","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 535423"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=535423"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "The news reader in Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/news-reader"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Microsoft Viva Feature access management"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to Microsoft Copilot in Viva"
    url: "https://learn.microsoft.com/viva/copilot/copilot-access-management"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot license, which Copilot in SharePoint requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot license, which Copilot in SharePoint requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","oversharing"]
controls:
  - governs: "Whether Copilot in SharePoint and AI entry points appear on a site, and whether its content is discoverable by Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Not stated to cover the audio summary specifically. Also limits the site in organisation-wide search and Copilot responses. Needs a Copilot licence and SharePoint Advanced Management."
  - governs: "Which users hold a Microsoft 365 Copilot license, which Copilot in SharePoint requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs Copilot in SharePoint as a whole; a licence requirement for the news reader audio overview is not yet published."
  - governs: "Tenant-wide switch for AI audio overviews in the news reader and on pages"
    scope: "tenant"
    ui: null
    api: null
    note: "Viva Feature Access Management lists no Viva Connections feature; the preview KnowledgeAgentScope setting is retiring."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-09T23:15:17"
changes:
  - date: "2026-12-07"
    note: "New briefing: AI audio overviews for news and pages, with Restricted Content Discovery and licence controls and the government cloud discrepancy."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-22"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "727024255a37be587c5f0ddacf00a2b7"
---

## What's changing

Microsoft has extended AI-generated audio in two places. The roadmap item states that the AI audio overview of the top 10 news items in the Viva Connections news reader now supports additional languages, and that site pages and news posts "will now have the AI audio summary experience" on any site where the SharePoint Knowledge Agent is available. It describes no admin step for either. Microsoft Learn does not describe either audio experience at the time of writing (December 2026), so what follows about their behaviour is the roadmap's description.

Microsoft Learn now describes the Knowledge Agent as Copilot in SharePoint, keeping the old name only in its PowerShell parameters such as `KnowledgeAgentScope`. The [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page says general availability begins rolling out on September 30, 2026. The news reader is the **News** tab in Viva Connections. Its documented Copilot feature is a text **Summarize top news** button, which [Learn](https://learn.microsoft.com/sharepoint/homesites/news-reader) says is currently only available through the desktop version of Microsoft Teams and is rolling out to users with a Microsoft 365 Copilot license.

The roadmap item is Launched, with a target of February CY2026, for General Availability and Targeted Release on Desktop and Web. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The Copilot in SharePoint page says GCC, GCC High and DoD don't currently support Copilot in SharePoint, so the two sources disagree for the page audio summary in government clouds. The roadmap does not name the added languages.

## Why it matters

This is a new way to consume news and pages rather than a new place where content is published. Because the roadmap ties the page audio summary to Copilot in SharePoint being available on the site, the decision that governs it is where Copilot in SharePoint appears. The PowerShell switch used during the preview no longer serves for that: the Learn page says existing `KnowledgeAgentScope` settings remain in effect until November 1, 2026, and after that availability is managed with Site AI settings and Restricted Content Discovery. Tenants that kept Copilot in SharePoint off some sites with the preview cmdlets should expect those sites to need Restricted Content Discovery instead.

An audio summary is a generated rendition of the author's text. Corporate communicators who publish legally reviewed or sensitive news should know that readers may hear a summary instead of reading the post, and helpdesks should expect questions about which languages are supported, which Microsoft has not listed.

## Risk assessment

**Data exposure**
- The page audio summary is generated from site pages and news posts on sites where Copilot in SharePoint is available. The Copilot in SharePoint page says that where Restricted Content Discovery is enabled on a site, Copilot in SharePoint and AI actions don't appear there; Microsoft does not say specifically whether the audio summary is one of those entry points.
- The news reader filters news by the user's audience memberships, according to Learn. The roadmap says the audio overview covers the top 10 news items; Microsoft has not described how those items are chosen beyond that.

**Security & identity**
- No change described: the roadmap item names no new permission, sharing or identity setting.

**Autonomy & actions**
- No change described: the roadmap describes summaries that users listen to, with no action taken on content.

**Change & support**
- Users on sites where Copilot in SharePoint is available see a new audio option on pages and news posts without an admin step being described.
- Preview-era `KnowledgeAgentScope` settings remain in effect only until November 1, 2026, so site scoping that relied on them has to move to Restricted Content Discovery (row 1).
- The roadmap lists GCC, GCC High and DoD, while Learn says those clouds don't currently support Copilot in SharePoint; expect government tenants not to see the page audio summary until Microsoft says otherwise.

## Cost and licensing

**Licence.** The [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page says users must have an active Microsoft 365 Copilot license, and that everyday Copilot in SharePoint capabilities are included with this licence at no extra cost, with no opt-in step required. The [news reader page](https://learn.microsoft.com/sharepoint/homesites/news-reader) says the text Copilot news summary is rolling out to users with a Microsoft 365 Copilot license. Nothing specific to the audio overviews is published.

**Meter.** The same Copilot in SharePoint page says advanced work uses Copilot Credits through usage-based billing, and that users with Copilot Credits are asked to confirm before moving into advanced work that spends them. Its table of included and credit-consuming capabilities does not mention audio summaries, so whether an audio summary can ever count as advanced work is not yet published.

**Indirect costs.** Admin time to move any preview site scoping to Restricted Content Discovery, and to brief communicators and the helpdesk.

## Scope

- **Users:** for the page audio summary, people who can use Copilot in SharePoint, which requires a Microsoft 365 Copilot license. A licence requirement for the news reader audio overview is not yet published.
- **Sites:** the roadmap limits the page audio summary to sites where the Knowledge Agent (Copilot in SharePoint) is available.
- **Platforms and phase:** Desktop and Web; General Availability and Targeted Release, per the roadmap. Learn says the text news summary is currently only available through the desktop version of Microsoft Teams.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD; Learn says GCC, GCC High and DoD don't currently support Copilot in SharePoint.
- **Languages:** the roadmap does not name the added languages. Learn says Copilot in SharePoint supports only languages that appear in both the SharePoint Online and the Microsoft Copilot supported language lists.

## Governance guidance

### Before rollout
- List the sites where Copilot entry points, and so the page audio summary, should not appear, and apply Restricted Content Discovery to them in the SharePoint admin center (row 1), bearing in mind it also limits those sites in organisation-wide search and Copilot responses.
- Check whether your tenant used `KnowledgeAgentScope` site lists during the preview, and reproduce any exclusions with Restricted Content Discovery, since those settings remain in effect only until November 1, 2026.
- Brief corporate communicators that news posts and pages can be heard as AI audio summaries on sites where Copilot in SharePoint is available.

### At rollout
- Confirm which users hold Microsoft 365 Copilot licences under Billing > Licenses (row 2), since Copilot in SharePoint requires one.
- Tell the helpdesk that the audio option depends on Copilot in SharePoint being available on the site and that the supported languages are not yet listed.

### After rollout
- Run `Start-SPORestrictedContentDiscoverabilityReport` to confirm which sites carry Restricted Content Discovery (row 1).
- Watch the Copilot in SharePoint and news reader pages on Microsoft Learn for the language list and any licence or Copilot Credit statement about audio summaries.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI entry points appear on a site, and whether its content is discoverable by Copilot</strong><br><small>Site</small><br><small class="controls__note">Not stated to cover the audio summary specifically. Also limits the site in organisation-wide search and Copilot responses. Needs a Copilot licence and SharePoint Advanced Management.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot license, which Copilot in SharePoint requires</strong><br><small>User</small><br><small class="controls__note">Governs Copilot in SharePoint as a whole; a licence requirement for the news reader audio overview is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for AI audio overviews in the news reader and on pages</strong><br><small>Tenant</small><br><small class="controls__note">Viva Feature Access Management lists no Viva Connections feature; the preview KnowledgeAgentScope setting is retiring.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Restricted Content Discovery** is managed by SharePoint administrators by default; `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` lets site administrators manage it for their own sites, with a justification for each change. Microsoft says it can be configured where the organisation is licensed for Copilot and has SharePoint Advanced Management available. For sites with more than 500,000 items an update could take more than a week to process.
- **Site AI settings** (Settings > Site AI on the site) let site owners hide the Copilot button on site pages for site visitors only. Microsoft does not say whether this hides the audio summary.
- The preview `KnowledgeAgentScope` parameters of `Set-SPOTenant` are retiring; existing settings remain in effect until November 1, 2026.
- Viva Feature Access Management lists no Viva Connections feature at the time of writing (December 2026), and Microsoft Learn documents no setting that turns the audio overviews off on their own (row 3).

## Open questions

- Which languages does the news reader audio overview now support, and do they match the Microsoft 365 Copilot supported languages that the text summary follows? Watch the news reader page on Learn.
- Does the news reader audio overview require a Microsoft 365 Copilot license, as the text summary does, and is it limited to Teams desktop?
- Can generating a page audio summary count as advanced work that spends Copilot Credits, or is it always an included capability? Watch the Copilot in SharePoint page.
- Do Restricted Content Discovery and the Site AI option that hides the Copilot button also remove the audio summary from pages and news posts?
- Will the page audio summary reach GCC, GCC High and DoD, which the roadmap lists but where Learn says Copilot in SharePoint is not currently supported?

<!-- rationale
risk: Low. The audio overviews summarise news and pages inside existing Copilot experiences, and per-site Restricted Content Discovery removes Copilot entry points from a site, though Microsoft does not say specifically that it removes the audio summary.
cost: Low. Copilot in SharePoint, which the page audio summary depends on, needs a Microsoft 365 Copilot license and its everyday capabilities are included with it; no separate licence or Copilot Credit charge for audio overviews is published.
impact: Medium. Microsoft 365 Copilot users who read SharePoint news and pages see a new audio option, and corporate communicators' posts can be heard as AI summaries.
-->

<!-- verifier-findings (2026-12-22, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; Governance guidance: Before rollout / applicability: Applying Restricted Content Discovery to sites where Copilot entry points should not appear also suppresses the page audio summary. | Found: Searched: 'SharePoint AI audio overview summary Copilot Credits licensing languages Restricted Content Discovery Site AI'; opened restricted-content-discovery and Copilot in SharePoint get-started. Neither identifies audio summaries among the removed entry points. | Fix: In the first Before rollout bullet, remove ', and so the page audio summary'. Replace the second sentence of Why it matters with: 'The roadmap ties page audio summaries to sites where Copilot in SharePoint is available. Restricted Content Discovery manages Copilot in SharePoint availability; Microsoft does not explicitly document its effect on the audio summary.' Keep the existing documented general control and the audio-specific caveats.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Copilot in SharePoint rollout date / date: The Copilot in SharePoint page says general availability begins rolling out on September 30, 2026. | Found: Copilot in SharePoint is currently in public preview. General availability begins rolling out on September 30, 2026. Capabilities might appear in your tenant after that date as the rollout progresses. | Fix: Replace the rollout-date sentence with: 'The Get started with Copilot in SharePoint page still labels Copilot in SharePoint public preview and says general availability begins rolling out on September 30, 2026; capabilities might appear later as rollout progresses.' Keep the existing citation. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] title; What's changing: news reader location; sources / behaviour: The news reader is the News tab in Viva Connections. | Found: Users can access the news reader by selecting the News tab in their SharePoint app in Teams experience. | Fix: Use 'SharePoint app in Teams (formerly Viva Connections)' for the current experience: change the title to 'SharePoint app in Teams and SharePoint: AI audio overviews for news and pages, in more languages' and the location sentence to 'The news reader is the News tab in the SharePoint app in Teams (formerly Viva Connections).' Update the source title to 'The news reader in the SharePoint app in Teams'. Keep Viva Connections when quoting or attributing the roadmap's wording. Cite https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview, which states 'The SharePoint app in Teams, formerly Viva Connections'. | Source: https://learn.microsoft.com/sharepoint/homesites/news-reader
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: Restricted Content Discovery is reached through SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. 2. Select the site you want to configure. 3. Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the cited path. Add to its note: 'Microsoft's readiness guide uses the label Restrict content discovery > On for the same site setting.' Cite https://learn.microsoft.com/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management#step-3-prevent-accidental-oversharing, which says to select the site, open Settings and set Restrict content discovery to On. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
