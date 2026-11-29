---
title: "Microsoft 365 Copilot Chat: code interpreter analyses files found through enterprise search"
slug: "m365-copilot-files-found-via-chat-search-can-be-now-analyzed-by-code-interpreter"
roadmapId: 519570
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat's code interpreter can now run analysis on files that enterprise search finds, without the user uploading or attaching them. No admin switch is documented; review overshared SharePoint sites."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's code interpreter page says the capability is available to users with a Microsoft 365 Copilot license and Copilot Chat users without metered usage enabled. Full work data in Copilot Chat is only available with the Microsoft Copilot licence. No separate price is published."
audiences: ["m365-admin","security","compliance","end-user"]
tags: ["m365-copilot","copilot-chat","code-interpreter","oversharing","restricted-content-discovery","sharepoint","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 519570"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=519570"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Add the code interpreter capability to your agent"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/code-interpreter"
    kind: "learn"
  - title: "Privacy and protections"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Meters for Microsoft Copilot pay-as-you-go services"
    url: "https://learn.microsoft.com/copilot/plan/pay-as-you-go-meters"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "docs"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","licensing","m365-copilot-code-blocks-in-m365-copilot","microsoft-copilot-microsoft-m365-copilot-chat-can-now-better-match-search-results-from-tex"]
controls:
  - governs: "Tenant-wide switch for code interpreter on files found by Copilot Chat search"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (November 2026). The Copilot actions settings list Copilot image generation but no code interpreter setting."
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
    note: "SharePoint sites only, not OneDrive. Changes discoverability, not permissions. Needs a Copilot licence and SharePoint Advanced Management."
  - governs: "Which users hold a Microsoft 365 Copilot licence (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Decides who gets Copilot Chat with full work data; it removes all of Microsoft 365 Copilot, not only this capability."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-04-03T22:15:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: code interpreter in Copilot Chat now works on files found through enterprise search; no dedicated admin switch is documented."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 47
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "4c360f633d10ac72c501ef45fb3dff6d"
---

## What's changing

Copilot Chat's code interpreter can now analyse files that Copilot Chat finds through enterprise search, without the user uploading or linking them first. Microsoft's Microsoft 365 Copilot release notes put it this way: "Previously, code interpreter only worked on files explicitly uploaded or attached. Now, it can also analyze files surfaced through enterprise search in Copilot Chat." Microsoft's examples include finding a spreadsheet in Copilot Chat and asking code interpreter to summarise trends, or locating a CSV file through search and asking for a data visualisation.

Code interpreter is the tool that writes and runs Python code. Microsoft's page on the code interpreter capability for agents describes it running code in a sandboxed environment, accepting Word, Excel, PowerPoint, PDF, CSV/TSV and TXT files, and producing downloadable charts and files that are hosted temporarily and available during the active session only. Microsoft Learn has no page for this specific change beyond the release note, so what follows about its behaviour rests on the release note and the roadmap description.

The roadmap item (519570) is **Launched**, with a target of November CY2025, General Availability, on the Web, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft's release notes say Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation. No Message Center post was supplied for this item.

## Why it matters

This change removes a step that used to act as a small brake: a user had to know where a file was and attach it before Copilot could compute over it. Now a prompt can find a workbook the user has never looked at, then aggregate, chart or export its contents in one exchange. Any spreadsheet that is shared more widely than intended (a salary list on a site open to everyone, say) is now easier to find and analyse.

The feature has launched and Microsoft documents no admin step to turn it on, so licensed users already have it. The controls that matter are the ones that decide what enterprise search can surface: SharePoint permissions and Restricted Content Discovery on sites still under review.

## Risk assessment

**Data exposure**
- Code interpreter can now compute over any file Copilot Chat's enterprise search returns to the user, for the user. Restricted Content Discovery keeps chosen SharePoint sites out of Microsoft Copilot discovery; it does not apply to OneDrive sites.
- Generated charts and files can be downloaded during the session, according to Microsoft's code interpreter page, so derived extracts of overshared data can leave Microsoft 365 as new files. Microsoft documents no control specific to these outputs.

**Security & identity**
- The release note describes no new sign-in or identity; the files are those enterprise search surfaces for the user. Microsoft's Copilot Chat privacy page says Copilot Chat prompts and responses are logged and stored in Exchange for auditing and eDiscovery.

**Autonomy & actions**
- Code interpreter runs Python code that Copilot writes, in a sandbox, in response to the user's prompt. Microsoft's code interpreter page describes its results as output and code shown in the response, plus downloadable files.

**Change & support**
- Expect questions from users who see Copilot pull in files they did not attach, and from data owners who find their content summarised by others. Microsoft documents no tenant setting to turn this behaviour off on its own at the time of writing (November 2026).

## Cost and licensing

**Licence.** Microsoft's page on the code interpreter capability says it "is available to users with a Microsoft 365 Copilot license and Copilot Chat users without metered usage enabled". Microsoft's Copilot Chat privacy page says Copilot Chat is grounded in web data only, unlike Microsoft Copilot, and that full work data through Work IQ and semantic indexing is only available for users with the Microsoft Copilot licence. The release note itself names no licence.

**Meter.** A meter or price for this change is not yet published. Microsoft's pay-as-you-go meters page for Copilot Chat lists one meter, Copilot Studio, for agent usage, and does not mention code interpreter.

**Indirect costs.** Admin time to review overshared SharePoint sites and apply Restricted Content Discovery. Restricted Content Discovery needs an organisation licensed for Copilot with SharePoint Advanced Management available.

## Scope

- **Users:** people using Copilot Chat with enterprise search. Microsoft's Copilot Chat privacy page says Copilot Chat is grounded in web data and reaches organisational content only in select circumstances, and that full work data needs the Microsoft Copilot licence, so expect this to concern licensed users.
- **Platforms and clouds:** Web, in the Worldwide (Standard Multi-Tenant) cloud, as the roadmap record lists them.
- **Release phase:** General Availability; status Launched, target November CY2025.
- **Rollout:** gradual within each tenant, per Microsoft's release notes.
- **File types:** Microsoft's code interpreter page lists Word, Excel, PowerPoint, PDF, CSV/TSV and TXT/UTF8 as supported formats.

## Governance guidance

### Before rollout
- Identify SharePoint sites that hold spreadsheets and data exports shared more widely than intended, starting with finance and HR sites.
- Apply Restricted Content Discovery to those sites while their owners review permissions, allowing time for it to propagate (more than a week for sites with over 500,000 items).
- Check which users hold a Microsoft 365 Copilot licence, since they are the users whose Copilot Chat searches organisational files.

### At rollout
- Tell licensed users that Copilot Chat can now analyse files it finds by search, and that charts and files it produces are downloadable during the session.
- Brief data owners that content they share broadly can now be found and analysed in a single Copilot prompt.

### After rollout
- Run Start-SPORestrictedContentDiscoverabilityReport to list the sites that still have Restricted Content Discovery applied.
- Remove Restricted Content Discovery from each site once its permissions review is done, with Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $false.
- Watch the Microsoft 365 Copilot release notes and Message center for a setting that governs code interpreter in Copilot Chat.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for code interpreter on files found by Copilot Chat search</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (November 2026). The Copilot actions settings list Copilot image generation but no code interpreter setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Microsoft Copilot can discover content from</strong><br><small>Site</small><br><small class="controls__note">SharePoint sites only, not OneDrive. Changes discoverability, not permissions. Needs a Copilot licence and SharePoint Advanced Management.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Decides who gets Copilot Chat with full work data; it removes all of Microsoft 365 Copilot, not only this capability.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns off code interpreter's access to search results while leaving the rest of Copilot Chat in place, so the levers are what search can surface and who holds the licence. Restricted Content Discovery changes discoverability, not permissions: users can still open the files directly, and it does not affect content already in use by the user, such as an open document. It applies to SharePoint sites only, not OneDrive. By default only SharePoint administrators can manage it; Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true lets site administrators manage it for their own sites. See /concepts/restricted-content-discovery/ and /concepts/licensing/.

## Open questions

- Does code interpreter on search-found files also apply to Copilot Chat users without a Microsoft 365 Copilot licence, for example through Copilot Chat in Outlook? Watch the Microsoft 365 Copilot release notes.
- Do charts and files that code interpreter generates from a labelled source file carry the source's sensitivity label? Watch Microsoft Purview documentation for Copilot.
- Will Microsoft add an admin setting for code interpreter in Copilot Chat, alongside Copilot image generation under Copilot actions? Watch Message center.
- Does the audit record for a Copilot Chat interaction list the search-found files that code interpreter processed? Watch the Microsoft Purview audit documentation for Copilot.

<!-- rationale
risk: Medium. Python analysis now reaches any file Copilot Chat's search can surface for the user, so overshared spreadsheets become easier to mine, and Microsoft documents no setting that turns this behaviour off on its own.
cost: Low. Microsoft's code interpreter page says the capability is available to users with a Microsoft 365 Copilot licence; no meter or price for this change is published, so the cost is admin time on oversharing review.
impact: Medium. Licensed users who analyse data in Copilot Chat, such as analysts and finance staff, notice it; other users see no change unless they ask Copilot to run calculations.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters; rationale: impact / default: This change is on by default, licensed users already have it without an admin enablement step, and other users see no change unless they request calculations. | Found: Searched: "code interpreter" "Chat" "enterprise search" "default". Read release notes, code-interpreter, configure-copilot-admin-center and copilotAdminSetting. Documented defaults concern agents, not this search-found-files change. | Fix: Set defaultState to unknown. Replace 'The feature has launched and Microsoft documents no admin step to turn it on, so licensed users already have it' with 'The feature has launched, but Microsoft has not stated its arrival default.' Remove 'other users see no change unless they ask Copilot to run calculations' from the impact rationale. General rollout wording and an absent switch do not establish this feature's default.
- [contradicted, blocker] Risk assessment: Data exposure; rationale: risk / applicability: Code interpreter can compute over any file that Copilot Chat enterprise search surfaces for the user. | Found: Identified items still appear in the citations of the response, but Copilot and Cowork don't access or use the content of the item in the response. | Fix: Replace the first Data exposure sentence with 'Code interpreter can now analyse files found through Copilot Chat enterprise search without explicit linking or uploading. Microsoft Purview DLP can exclude sensitivity-labelled items from processing even when they appear in response citations.' Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. In the risk rationale, replace 'any file Copilot Chat's search can surface for the user' with 'files found through Copilot Chat enterprise search'. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, blocker] Governance guidance: Before rollout / licensing: Microsoft 365 Copilot licensees are the users whose Copilot Chat searches organisational files. | Found: Copilot Chat in Outlook can access user data to provide relevant responses. The accessible user data includes their emails, calendar, meetings, chats, and files limited to the following boundaries | Fix: Replace 'Check which users hold a Microsoft 365 Copilot licence, since they are the users whose Copilot Chat searches organisational files' with 'Check which users hold a Microsoft 365 Copilot licence, since full work data through Work IQ and semantic indexing requires that licence.' The existing Open question can remain: the source does not establish whether this code interpreter change covers unlicensed Outlook users. | Source: https://learn.microsoft.com/copilot/plan/privacy-and-protections
- [unsupported, major] Why it matters; Governance guidance: At rollout / behaviour: A single prompt or exchange can find a previously unviewed workbook and aggregate, chart or export its contents. | Found: Searched: "code interpreter" "Copilot Chat" "single" "files". Read the 519570 release-note entry and code-interpreter page. They document searching for files and requesting analysis or downloads, not a single-exchange guarantee or previously unviewed-workbook scenario. | Fix: Replace 'Now a prompt can find a workbook the user has never looked at, then aggregate, chart or export its contents in one exchange' with 'Users can search for a spreadsheet in Copilot Chat and ask code interpreter to summarise trends.' In At rollout, replace 'content they share broadly can now be found and analysed in a single Copilot prompt' with 'files found through Copilot Chat enterprise search can now be analysed without explicit linking or uploading'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Risk assessment: Data exposure; controls / consistency: The controls table covers every checklist control and explicitly asserted missing control. | Found: After rollout: 'Run Start-SPORestrictedContentDiscoverabilityReport'. Data exposure: 'Microsoft documents no control specific to these outputs.' The table has only a tenant switch, site discovery restriction and direct licence assignment. | Fix: The report-generation checklist step has no controls row, and the asserted absence of an output-specific control has no both-null row. Without adding rows, remove the report-generation checklist bullet and remove 'Microsoft documents no control specific to these outputs.'
-->
