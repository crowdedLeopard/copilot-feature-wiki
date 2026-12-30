---
title: "SharePoint: document translation adds XLIFF, Markdown, MHTML, TSV and OpenDocument Text files"
slug: "sharepoint-new-file-format-support-for-document-translation"
roadmapId: 492984
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint document translation is planned to accept 13 more file extensions, including .xlf and Markdown. Tenants that pay for translation per character should check which sites can use it and any automatic translation rules."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Document translation requires pay-as-you-go billing through a linked Azure subscription and is metered at $15.00 per 1M characters. Any user with a Microsoft 365 licence can use pay-as-you-go services. No separate price for the new formats is published."
audiences: ["m365-admin","service-owner","finops"]
tags: ["sharepoint","translation","pay-as-you-go","onedrive","multi-geo"]
sources:
  - title: "Microsoft 365 Roadmap 492984"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492984"
    kind: "roadmap"
  - title: "Overview of document translation"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/translation-overview"
    kind: "learn"
  - title: "Translate a document"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/translation"
    kind: "learn"
  - title: "Set up and manage document translation"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "Licensing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-licensing"
    kind: "learn"
  - title: "Set up pay-as-you-go billing for document processing"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing"
    kind: "learn"
  - title: "What is Azure Translator document translation?"
    url: "https://learn.microsoft.com/azure/ai-services/translator/document-translation/overview"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["m365-paygo-consumption-based-meter-for-your-extra-sharepoint-storage-needs"]
controls:
  - governs: "Which SharePoint sites can use document translation (all, selected or none)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > Document translation > Where document translation can be used when it's turned on > Edit > SharePoint"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -DocumentTranslationScope SelectedSites"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Administrator or Global Administrator. Valid values: NoSites, AllSites, SelectedSites. Requires pay-as-you-go billing to be set up."
  - governs: "Which sites are on document translation's selected sites list"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > Document translation > Where document translation can be used when it's turned on > Edit > SharePoint > Selected sites (up to 100)"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -DocumentTranslationSelectedSitesList <site URLs> -DocumentTranslationSelectedSitesListOperation Append"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Only when scope is SelectedSites. Up to 100 site URLs; Overwrite (default), Append or Remove. The admin centre also accepts a CSV of sites."
  - governs: "Whether document translation is available in OneDrive"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > Document translation > Where document translation can be used when it's turned on > Edit > OneDrive > Available in OneDrive"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup"
    api: null
    note: "The Set-SPOTenant translation parameters cover SharePoint sites; no PowerShell parameter for the OneDrive checkbox is documented."
  - governs: "Which Azure subscription, if any, pay-as-you-go document processing services bill to"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Pay-as-you-go services > Billing > Document processing services > Edit billing information > Disconnect Azure subscription"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing"
    api: null
    note: "Affects every pay-as-you-go document processing service, not only translation. Setting up billing needs owner or contributor rights on the Azure subscription."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-05-07T23:15:15"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned file formats for SharePoint document translation, the per-character meter, and the site scope controls with their Set-SPOTenant parameters."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 77 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 82 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 84 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "fa22fc712680dd5474d26b151fe75c37"
---

## What's changing

Microsoft plans to expand the file formats that document translation in SharePoint accepts. Document translation creates a translated copy of a selected file, in up to 10 languages at a time, either on demand from a document library or automatically through a rule. The roadmap item lists the new extensions as xlf, tsv, tab, mdown, mdtext, mdtxt, mdwn, mht, mhtml, mkd, mkdn, odt and rmd, and says the aim is to align with Azure Document Translation. It singles out .xlf (XLIFF, a file format used to exchange text for localisation) for eLearning and localisation content exported from other tools.

Microsoft Learn's overview of document translation does not list file types itself: it points to the supported document formats of Azure Translator document translation, and that list already includes every extension in the roadmap item. The roadmap record still gives the status as In development, with a target of July CY2025, a date that has passed. The two sources therefore disagree on whether SharePoint accepts these formats today; test in your tenant rather than relying on either.

Microsoft has not stated whether the new formats need any admin action on arrival. What is documented is how translation itself arrives: once an Azure subscription is linked to pay-as-you-go, document translation is turned on for all SharePoint sites and for OneDrive. The record lists Worldwide (Standard Multi-Tenant) and the web platform, with General Availability as the release phase.

## Why it matters

This is a billing question more than a security one. Translation is charged per character processed, so formats that hold a lot of text, such as XLIFF exports of whole courses or Markdown documentation sets, can produce larger charges than a typical Word file. Libraries with a rule that translates every new file are where spend could grow without anyone choosing to translate a particular file; Microsoft has not said whether existing rules will pick up the new formats.

For localisation and eLearning teams the change removes a step: .xlf files can be translated where they are stored instead of being converted first. Microsoft has not stated what happens on arrival, so confirm the behaviour in a test library before telling those teams it is available.

## Risk assessment

**Data exposure**
- Translated copies are written into the same document library as the source, with the language's ISO code added to the file name, so they sit inside the library's existing permissions. Sensitivity labelling of the copies is not described on the translation pages.
- Encrypted and password-protected files are not translated, so protected content in the new formats stays untranslated.

**Security & identity**
- To create translated copies, a user must be a site member with the Manage Lists permission on the library. The roadmap item describes no change to who can translate.

**Autonomy & actions**
- Library rules can translate a file automatically when it is created or when a column value changes. If such rules apply to the new formats, translation and its charges happen without a person selecting each file; Microsoft has not said whether rules filter by file type.

**Change & support**
- Azure Translator's batch service returns .odt sources as .docx. Whether SharePoint does the same for .odt is not stated, and users may ask why the copy has a different extension.
- The roadmap still shows In development against a July CY2025 target, so expect questions from users who read the Learn list and find a format refused.

## Cost and licensing

**Licence.** Before document translation can be used, an Azure subscription must be linked in pay-as-you-go ([Set up and manage document translation](https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup)). Microsoft's licensing page says any user in the tenant can use pay-as-you-go services provided they have a Microsoft 365 licence, and that pay-as-you-go services are not yet available to GCC organisations ([Licensing for document processing](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-licensing)).

**Meter.** Document translation is billed on the number of characters processed, including letters, Unicode code points, punctuation and white space, at $15.00/1M characters (USD) ([Pay-as-you-go pricing for document processing](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services)). Charges appear on the meters of the linked Azure subscription and do not count towards a Microsoft Azure Consumption Commitment (MACC).

**Limits and monitoring.** The document processing billing pages document no spending limit for translation. Usage can be watched in Microsoft Cost Management for Azure, filtered by product and by tag (Site is the available tag); usage can take up to 24 hours to appear. Limiting the sites where translation is available (controls table, rows 1 and 2) narrows where charges can arise. The billing page also documents disconnecting the Azure subscription (row 4), which applies to document processing services as a whole rather than to translation alone.

**Not yet published.** A separate rate for the new formats; the per-character rate above is the published rate for document translation.

## Scope

- **Users:** site members with the Manage Lists permission on a library, in sites where translation is available. Files up to 40 MB.
- **Sites:** SharePoint sites, including hub sites, sites associated with a hub and the primary site of a site collection; subsites are not supported. Translation is also available in OneDrive.
- **Configuration roles:** SharePoint Administrator or Global Administrator set up and scope translation in the Microsoft 365 admin center; linking billing also needs owner or contributor rights on the Azure subscription.
- **Multi-Geo:** the service can be configured only in the central location; satellite locations need Microsoft support.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and web.
- **Prerequisite:** pay-as-you-go billing linked to an Azure subscription and resource group in the same tenant.

## Governance guidance

### Before rollout
- Check whether pay-as-you-go document processing is linked in your tenant; if it is not, this change has no effect on you.
- Review the document translation site scope (All sites, Selected sites or No sites) and the OneDrive checkbox, and narrow them if translation spend is not wanted everywhere.
- List libraries with rules that translate new or changed files, and ask their owners whether .xlf, Markdown, MHTML or TSV files are added there in volume.
- Tell localisation and eLearning teams which formats Microsoft plans to add, and that translated .odt copies may not keep the .odt extension.

### At rollout
- Translate one test file of each new format in a test library to confirm SharePoint accepts it and to see the output file type.
- Compare the document translation charges in Microsoft Cost Management for Azure, filtered by the Site tag, for the first weeks against earlier months.

### After rollout
- Review document translation cost by site in Cost Management each month and move high-cost sites to a selected list if needed.
- Keep the selected sites list current with Set-SPOTenant when sites are added or retired.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which SharePoint sites can use document translation (all, selected or none)</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or Global Administrator. Valid values: NoSites, AllSites, SelectedSites. Requires pay-as-you-go billing to be set up.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › Document translation › Where document translation can be used when it's turned on › Edit › SharePoint <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -DocumentTranslationScope SelectedSites</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sites are on document translation's selected sites list</strong><br><small>Site</small><br><small class="controls__note">Only when scope is SelectedSites. Up to 100 site URLs; Overwrite (default), Append or Remove. The admin centre also accepts a CSV of sites.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › Document translation › Where document translation can be used when it's turned on › Edit › SharePoint › Selected sites (up to 100) <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -DocumentTranslationSelectedSitesList &lt;site URLs&gt; -DocumentTranslationSelectedSitesListOperation Append</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether document translation is available in OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">The Set-SPOTenant translation parameters cover SharePoint sites; no PowerShell parameter for the OneDrive checkbox is documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › Document translation › Where document translation can be used when it's turned on › Edit › OneDrive › Available in OneDrive <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Azure subscription, if any, pay-as-you-go document processing services bill to</strong><br><small>Tenant</small><br><small class="controls__note">Affects every pay-as-you-go document processing service, not only translation. Setting up billing needs owner or contributor rights on the Azure subscription.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Pay-as-you-go services › Billing › Document processing services › Edit billing information › Disconnect Azure subscription <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Site scope and the OneDrive checkbox decide where users can start a translation; they do not limit how many characters are translated within an allowed site. Microsoft's document translation and billing pages document no spending cap for translation; the billing page documents disconnecting the Azure subscription, which applies to pay-as-you-go document processing services as a whole rather than to translation alone. The Set-SPOTenant translation parameters need pay-as-you-go billing set up, a SharePoint Online administrator to run them, and the selected sites list holds at most 100 sites. No control specific to file formats is documented: translation is governed as a whole.

## Open questions

- Does SharePoint accept the new formats today, given that Learn points to Azure's list but the roadmap still says In development? Watch the roadmap item and the Overview of document translation page.
- Will existing rules that translate new or changed files start translating .xlf, Markdown, MHTML and TSV files without being edited?
- Will a translated .odt file be saved as .odt or as .docx in the library?
- Can administrators restrict translation to particular file types, or only to sites?

<!-- rationale
risk: Low. The change widens which files an existing feature accepts; translated copies are made in the same library, and the existing site scope setting still decides where translation can be used.
cost: Variable. Document translation is a pay-as-you-go service billed to a linked Azure subscription at $15.00 per 1M characters processed, so more translatable formats can mean more billed characters.
impact: Low. Noticed by people who translate .xlf, Markdown, MHTML, TSV or .odt files in libraries where translation is available, and by whoever watches the Azure bill.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: localisation and eLearning paragraph / behaviour: The new support removes a conversion step previously needed to translate .xlf files. | Found: Searched: SharePoint document translation new file formats 492984 default administrator enable XLIFF conversion. Read roadmap, translation-overview, translation and Azure Translator overview; none states a previous conversion requirement. | Fix: Replace 'For localisation and eLearning teams the change removes a step: .xlf files can be translated where they are stored instead of being converted first.' with 'The roadmap describes planned .xlf support for eLearning and localisation content exported from other tools.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; rationale: risk / applicability: Copies in the document library sit within that library's permissions framework. | Found: List items and library files inherit permissions from their parent list or library. If you have control of a list or library, you can stop permissions inheritance and change permissions settings directly on a specific item. | Fix: Replace 'so they sit inside the library's existing permissions' with 'library files inherit permissions from their parent list or library by default, although inheritance can be broken for individual items'. Cite https://learn.microsoft.com/sharepoint/understanding-permission-levels. | Source: https://learn.microsoft.com/sharepoint/understanding-permission-levels
- [supported, minor] controls[3].note; Scope: Configuration roles / role: Setting up billing requires Owner or Contributor rights to the Azure subscription. | Found: You must have owner or contributor rights to the Azure subscription that you want to use for pay-as-you-go billing. | Fix: The cited page supports this requirement, but https://learn.microsoft.com/microsoft-365/commerce/pay-as-you-go-setup additionally says 'You must have Owner or Contributor rights to the Azure subscription and resource group.' Cite that page and replace the billing-rights sentence in the row note and Scope with 'Setting up billing requires Owner or Contributor rights to the Azure subscription and resource group.' | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing
- [supported, minor] controls[0].ui; Governance controls: row 1 / admin-path: The printed Microsoft 365 admin center path reaches the SharePoint translation site-scope section. | Found: On the Where can document translation be used? panel: ... Under SharePoint, change the setting from All sites to Selected sites (up to 100) or No sites. | Fix: In front matter and the rendered row, use 'Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > Document translation > Where document translation can be used when it's turned on > Edit > Where can document translation be used? > SharePoint > Selected sites (up to 100)'. The existing path omits the panel heading and stops at the correct section before its scope option. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup
- [supported, minor] controls[1].ui; Governance controls: row 2 / admin-path: The printed admin center path reaches the selected-sites option for translation. | Found: On the Where can document translation be used? panel: ... Under SharePoint, change the setting from All sites to Selected sites (up to 100) or No sites. | Fix: In front matter and the rendered row, use 'Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > Document translation > Where document translation can be used when it's turned on > Edit > Where can document translation be used? > SharePoint > Selected sites (up to 100)'. This restores the omitted panel heading. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup
- [supported, minor] controls[2].ui; Governance controls: row 3; Governance guidance / admin-path: The printed admin center path reaches the OneDrive Available in OneDrive translation checkbox. | Found: On the Where can document translation be used? panel: ... Under OneDrive, to turn off document translation in OneDrive, clear the Available in OneDrive checkbox. | Fix: In front matter and the rendered row, use 'Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > Document translation > Where document translation can be used when it's turned on > Edit > Where can document translation be used? > OneDrive > Available in OneDrive'. This restores the omitted panel heading. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/translation-setup
- [supported, minor] controls[3].ui; Governance controls: row 4 / admin-path: The printed admin center path reaches Disconnect Azure subscription for document processing billing. | Found: On the Manage billing panel, under Azure subscription, select Edit billing information. ... Under Manage billing, select Disconnect Azure subscription. | Fix: In front matter and the rendered row, use 'Settings > Org settings > Services > Pay-as-you-go services > Billing > Document processing services > Manage billing > Azure subscription > Edit billing information > Manage billing > Disconnect Azure subscription'. This restores the omitted panel and section headings. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing
- [contradicted, minor] Governance guidance; Governance controls / consistency: Every control the checklist asks readers to review, and every explicitly claimed control gap, is represented in the controls table. | Found: List libraries with rules that translate new or changed files ... Compare the document translation charges in Microsoft Cost Management for Azure ... No control specific to file formats is documented ... Table rows cover site scope, selected sites, OneDrive and billing disconnection. | Fix: Remove the Before rollout bullet beginning 'List libraries with rules', the At rollout bullet beginning 'Compare the document translation charges', and the After rollout bullet beginning 'Review document translation cost by site'. Remove 'No control specific to file formats is documented: translation is governed as a whole.' from the controls notes. These statements have no matching control rows; no new rows are needed for this correction.
-->
