---
title: "Microsoft 365 Copilot Chat: search results match content in scanned PDFs"
slug: "m365-copilot-copilot-chat-can-now-better-match-search-results-from-scanned-pdfs"
roadmapId: 559613
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat is rolling out better matching of scanned PDFs in users' working files, for new or updated files only. Microsoft documents no switch for it, so check who can read scanned files before they surface."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's overview ties automatic grounding of Copilot Chat in organisational data to the Microsoft 365 Copilot (Premium) licence; Microsoft Copilot is available with Microsoft 365 E7 or as an add-on. Nothing specific to scanned PDFs is published."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["copilot-chat","m365-copilot","copilot-search","microsoft-365-files","sharepoint","onedrive","oversharing","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap item 559613"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559613"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Which users hold a licence for a product (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a licence for a product (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","microsoft-copilot-microsoft-m365-copilot-chat-can-now-better-match-search-results-from-tex","m365-copilot-newly-created-declarative-agents-now-understand-referenced-scanned-pdfs","m365-copilot-now-smarter-with-visuals-copilot-chat-leverages-embedded-images-for-richer-mo","licensing"]
controls:
  - governs: "Whether Copilot Chat matches content in scanned PDFs, tenant-wide"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting for this feature is documented at the time of writing (November 2026)."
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
    note: "Existing control, not specific to scanned PDFs. Needs a Copilot licence and SharePoint Advanced Management; affects discovery, not permissions; SharePoint sites only, not OneDrive."
  - governs: "Which users hold a licence for a product (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Existing control. Decides who holds Microsoft 365 Copilot, which the overview ties to automatic grounding in organisational data. Needs License or User Administrator."
confidence: "low"
created: "2026-11-29"
updated: "2026-12-01"
roadmapModified: "2026-10-01T23:00:07"
changes:
  - date: "2026-11-29"
    note: "First briefing for this item: rolling out with an October CY2026 target; Microsoft Learn does not yet describe the feature or any setting for it."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the held page: narrowed the rollout gap to this improvement, reworded the licence-assignment note to the overview's Work IQ on/off wording, and dropped the audit-review clause from the checklist."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the held page: usage-based billing is now shown as also requiring the Microsoft 365 Copilot (Premium) licence; removed unsupported claims about how scanned files are kept; dropped the access-check clause from the Before rollout step."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the held page: removed the claim that usage-based billing capabilities also require the Premium licence, and reworded how Basic users supply content (copy and paste, upload or select a file)."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
version: 4
verification:
  status: "verified"
  date: "2026-12-29"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 57
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "46e8b498bb9e2bf4c63707dee3430c80"
---

## What's changing

Copilot Chat is getting better at matching search results against scanned PDFs in the files Copilot users are working on. The roadmap item describes these as content that was previously difficult to search and find, and says the improvement applies to new or updated working files on a go-forward basis, so scans that nobody touches are not described as covered.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. At the time of writing (November 2026) the Microsoft 365 Copilot release notes do not list it, and Microsoft has not said how the text in a scanned PDF is read, which storage locations count as "working files", or what happens on arrival.

The roadmap record gives the status as Rolling out, with a target of October CY2026 and the General Availability release phase. It lists Worldwide (Standard Multi-Tenant) as the cloud and Android, Desktop and Web as platforms. No Message Center post was supplied for this item.

## Why it matters

Prioritise scanned contracts, HR forms, invoices and archived records for an access review. Once Copilot Chat can match on their contents, a prompt about a supplier or a person can return a scan that the user could always open but would never have found. Any oversharing on those libraries becomes visible through Copilot Chat rather than through a file browser.

Microsoft has not stated what happens on arrival, and no switch is documented. Plan on the basis that the roadmap item is rolling out now and that no source says existing permissions change: the work is an access review of scanned content and a briefing for the service desk, not a configuration change.

## Risk assessment

**Data exposure**
- Text inside scanned PDFs becomes a search target, so overshared scans are more likely to appear in Copilot Chat answers. Restricted Content Discovery can limit discovery of selected SharePoint sites, including recently interacted files, in Copilot responses; it does not change permissions and is not supported for OneDrive sites (see the controls table).
- The roadmap limits the change to new or updated files. Re-saving or bulk-updating an archive library could bring older scans into scope; plan such migrations with this in mind.

**Security & identity**
- No change: the roadmap item names no new identity, permission or connector.

**Autonomy & actions**
- No change: the roadmap item describes search matching only, not actions Copilot takes.

**Change & support**
- Users may see scanned files returned for words that appear only in the image of a page and ask why. Microsoft Learn documents no setting that turns this matching off at the time of writing (November 2026), so the support answer is to review access to the file.

## Cost and licensing

**Licence.** Microsoft has published no licence specific to this feature. The Learn page "License options for Microsoft Copilot" says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans. The "Microsoft Copilot overview" says responses grounded in organisational data are automatic via Microsoft Graph and Work IQ with the Microsoft 365 Copilot (Premium) licence and with usage-based billing capabilities; with the Basic licences, users can explicitly provide content with the prompt by copying and pasting, uploading or selecting a file, use Copilot Chat with open content in Outlook and Teams, or use a pay-as-you-go agent.

**Meter.** No meter or price for scanned-PDF matching is published.

**Indirect costs.** Admin and site-owner time to find libraries of scanned documents and review who can read them. Restricted Content Discovery, the closest existing control, needs a Copilot licence and SharePoint Advanced Management.

## Scope

- **Users**: the roadmap item says "Copilot users". The licence rules for grounding in organisational data are under Cost and licensing.
- **Files**: scanned PDFs among users' working files, new or updated from rollout onwards, per the roadmap item.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the record lists it. That is a record fact, not a statement that other clouds are excluded.
- **Platforms**: Android, Desktop and Web.
- **Rollout**: Rolling out, target October CY2026. No release channel, prerequisite or rollout mechanics specific to this scanned-PDF matching improvement are published.

## Governance guidance

### Before rollout
- Identify SharePoint libraries that hold scanned contracts, HR forms or invoices.
- Decide which of those sites are not ready to be discoverable through Copilot and list them for Restricted Content Discovery.
- Brief the service desk that Copilot Chat may now return scanned PDFs for words that appear only in the scanned page.

### At rollout
- Turn on **Restrict content from Microsoft Copilot** for the listed sites, allowing more than a week for sites with over 500,000 items to take effect.
- Hold back bulk re-saves or migrations of archive libraries until their access review is done, because the roadmap scopes the change to new or updated files.

### After rollout
- Test Copilot Chat with words that appear only inside known scanned PDFs, using an account with ordinary access, and compare the results with the access review.
- Remove restrictions once a site's permissions are fixed.
- Watch the Microsoft 365 Copilot release notes and Message center for a setting or licence statement for this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat matches content in scanned PDFs, tenant-wide</strong><br><small>Tenant</small><br><small class="controls__note">No setting for this feature is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Microsoft Copilot can discover content from</strong><br><small>Site</small><br><small class="controls__note">Existing control, not specific to scanned PDFs. Needs a Copilot licence and SharePoint Advanced Management; affects discovery, not permissions; SharePoint sites only, not OneDrive.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence for a product (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Existing control. Decides who holds Microsoft 365 Copilot, which the overview ties to automatic grounding in organisational data. Needs License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No setting for scanned-PDF matching appears among the user access, data access and Copilot actions settings documented for **Copilot > Settings** in the Microsoft 365 admin center at the time of writing (November 2026). Changing Copilot settings there needs a role such as AI Administrator.

The other two rows are existing controls, not switches for this feature. Restricted Content Discovery limits organisation-wide and Copilot discovery of a SharePoint site; by default only SharePoint administrators can manage it, it does not affect experiences that work on content already in use by the user, such as summarising an open document, and it does not cover OneDrive. Licence assignment decides who holds Microsoft 365 Copilot; the overview describes organisational grounding for Microsoft 365 Copilot (Premium) when Work IQ is on, and says responses are not grounded in Microsoft Graph and Work IQ when it is off. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Which component reads the text in a scanned PDF, and does it draw on any separately billed service? Watch the Microsoft 365 Copilot release notes.
- Which locations count as users' "working files": the user's OneDrive only, or SharePoint libraries they work in as well?
- Does a metadata change or a move count as an update that brings an old scan into scope?
- Does the improvement apply to Copilot Chat users without a Microsoft 365 Copilot licence when they upload a scanned PDF? Watch the Copilot overview page.
- Will Microsoft publish a tenant setting to exclude scanned content from Copilot Chat matching? Watch Message center.

<!-- rationale
risk: Medium. Scanned PDFs that were hard to find become search targets in Copilot Chat, so files that are already overshared are more likely to surface; no setting specific to this feature is documented.
cost: Low. Microsoft publishes no licence, meter or price specific to this improvement; the known cost is admin time to review access to libraries that hold scanned documents.
impact: Medium. Copilot Chat users who search their work files notice different results; administrators and site owners handle any questions about scans that start to appear.
-->
