---
title: "Microsoft Copilot Chat: work context suggestions as you type in the Context IQ references menu"
slug: "m365-copilot-work-context-suggestions-in-copilot-chat-contextiq-menu"
roadmapId: 481135
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat suggests files, people, meetings, chats and emails a user can already access in the references menu as they type. No admin switch is documented; communicate it and fix overshared SharePoint sites."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Copilot Chat, for which a Microsoft Copilot licence isn't required. Microsoft's support article says users without a Microsoft Copilot licence can reference only files; people, meetings and emails are documented for licence holders."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["copilot-chat","m365-copilot","context-iq","oversharing","restricted-content-discovery","work-iq"]
sources:
  - title: "Microsoft 365 Roadmap 481135"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481135"
    kind: "roadmap"
  - title: "Refer to specific files and more in Microsoft Copilot"
    url: "https://support.microsoft.com/en-us/topic/using-context-iq-to-refer-to-specific-files-people-and-more-in-microsoft-365-copilot-and-copilot-chat-272ac2c1-c5f7-49c9-8a42-2a8a87846fa0"
    kind: "docs"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that adds people, meeting and email references (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that adds people, meeting and email references (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-unified-plus-menu","m365-copilot-lists-in-context-iq","m365-copilot-teams-channels-in-context-iq","oversharing","restricted-content-discovery"]
controls:
  - governs: "Which users hold the Microsoft Copilot licence that adds people, meeting and email references"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "License Administrator or User Administrator. Users without the licence can still reference files."
  - governs: "Whether a SharePoint site's content is discoverable by Microsoft Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "SharePoint sites only, not OneDrive. Needs SharePoint Advanced Management. Effect on references-menu suggestions is not stated."
  - governs: "Tenant-wide switch for references-menu suggestions in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-11-13T00:15:06"
changes:
  - date: "2026-12-06"
    note: "New briefing: work context suggestions in the Copilot Chat references menu, with licence differences and the SharePoint controls that bear on them."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the controls note: no dedicated tenant-wide switch is documented, and licensed users can turn off Work IQ to limit references to files; gave the full licence path and removed the report step."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "e45a3d68cd90a03839b53e44d075e182"
---

## What's changing

Copilot Chat suggests work content a user has access to while they type in the prompt box, through the Context IQ references menu. The roadmap item states that Copilot Chat 'will suggest prompts and work context you have access to as you type in the prompt'.

Microsoft's support article describes the references menu: the user types **/** and begins typing the name of a person, file, meeting or email, and 'relevant content is suggested based on scanning of your files, emails, conversations, and other Microsoft 365 apps and services'. Tabs cover people, files, meetings, Teams chats and channels, emails, SharePoint sites and lists, and connectors enabled in Copilot. People are ranked by how often and how recently the user has communicated with them; files by recent activity, including files opened, modified or shared on OneDrive for Business. The article describes content suggestions; it does not describe the prompt suggestions the roadmap item also mentions.

What a user is offered depends on their licence. Users with a Microsoft Copilot licence and the **Work IQ** button on can reference people, files, meetings and emails. With **Work IQ** turned off, or without a Microsoft Copilot licence, only files are available to reference.

The roadmap item is **Rolling out**, targeted for October CY2025, for General Availability in Worldwide (Standard Multi-Tenant) on desktop and web.

## Why it matters

The menu puts a user's recent files, meetings, chats and emails one keystroke away from the prompt. It reaches nothing the user cannot already open, but a file shared too widely and recently touched now appears as a suggestion rather than waiting to be searched for, so oversharing in SharePoint becomes easier to stumble on.

Microsoft Learn documents no admin setting that turns the references menu or its suggestions off at the time of writing (December 2026); each user chooses whether to type **/** and pick a suggestion. If nobody acts, users get the suggestions as the rollout reaches them. The decisions for a service owner are which SharePoint sites to restrict while permissions are reviewed, and how to explain to unlicensed users why they see only files.

## Risk assessment

**Data exposure**
- Suggestions are drawn from the user's files, emails, conversations and other Microsoft 365 services. Microsoft states Copilot only surfaces organisational data to which individual users have at least view permissions, so a widely shared file the user has interacted with can be suggested. Restricted Content Discovery limits discovery of a SharePoint site's content, including recently interacted files, in Microsoft Copilot responses; its page does not say whether it also removes the site's files from references-menu suggestions.

**Security & identity**
- No new identity or permission model is described: suggestions follow the user's existing view permissions, including those granted to people outside the organisation through shared channels.

**Autonomy & actions**
- No change: the menu suggests, and the user selects which people, files, meetings or emails to include in the prompt.

**Change & support**
- Users see different tabs depending on their licence and on the **Work IQ** button in chat. Expect questions from users without a Microsoft Copilot licence, who can reference only files.

## Cost and licensing

- **Licence:** the Microsoft Copilot requirements page says a Microsoft Copilot licence isn't required for Copilot Chat, and that Copilot Chat users need a Microsoft Entra ID work or school account.
- **What the licence changes:** Microsoft's support article says users without a Microsoft Copilot licence can reference only files. Referencing people, meetings and emails is documented for users with a Microsoft Copilot licence. The requirements page says users need a Microsoft Copilot licence for licensed Microsoft Copilot capabilities.
- **Indirect costs:** admin time to review SharePoint permissions. Restricted Content Discovery needs a Microsoft Copilot licence in the organisation and SharePoint Advanced Management.
- No separate charge or meter for the references menu is published.

## Scope

- **Users:** Copilot Chat users with a Microsoft Entra ID work or school account. Licence holders get people, files, meetings and emails; others get files only.
- **Platforms:** desktop and web, as the roadmap record lists them. The support article applies to Microsoft365.com.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Prerequisites:** an Exchange Online mailbox for experiences that use email, calendar or meeting data, per the requirements page.
- **Roles:** License Administrator or User Administrator to assign licences; SharePoint Administrator for Restricted Content Discovery.

## Governance guidance

### Before rollout
- Tell Copilot Chat users that typing / in the prompt opens suggestions of files, people, meetings, chats and emails they can already access, and that users without a Microsoft Copilot licence see files only.
- Check which users hold a Microsoft Copilot licence in the Microsoft 365 admin center (Users > Active users > user > Licenses and Apps > Licenses), since that decides whether suggestions include people, meetings and emails.
- Turn on Restrict content from Microsoft Copilot for SharePoint sites whose permissions are still under review, remembering it applies to SharePoint sites and not OneDrive.

### At rollout
- Brief the help desk that turning off the Work IQ button in chat limits references to files.
- Allow for propagation: Microsoft says a Restricted Content Discovery change on a site with more than 500,000 items can take more than a week to show in search and Copilot.

### After rollout
- Remove the restriction with Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $false once a site's permissions are corrected.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that adds people, meeting and email references</strong><br><small>User</small><br><small class="controls__note">License Administrator or User Administrator. Users without the licence can still reference files.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a SharePoint site's content is discoverable by Microsoft Copilot</strong><br><small>Site</small><br><small class="controls__note">SharePoint sites only, not OneDrive. Needs SharePoint Advanced Management. Effect on references-menu suggestions is not stated.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for references-menu suggestions in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No dedicated tenant-wide switch to turn off references-menu suggestions is documented at the time of writing (December 2026); users with a Microsoft Copilot licence can turn off Work IQ to limit references to files. The Copilot settings page in the Microsoft 365 admin center lists no such setting, and the Microsoft Graph copilotAdminSetting resource has only a Teams meetings limited-mode relationship.

The two rows that do act on what users can be offered are indirect. The licence decides which kinds of content a user can reference. Restricted Content Discovery is a temporary, site-level control for SharePoint sites only: it does not change permissions, users can still open content they have access to, and the page says it doesn't affect experiences that operate on content already in use by the user. By default only SharePoint administrators can manage it.

## Open questions

- Does Copilot Chat suggest prompts, and not only content, as users type, and where will Microsoft document that? Watch the Microsoft Copilot release notes.
- Does Restricted Content Discovery remove a restricted site's recently used files from references-menu suggestions? Watch the Restricted Content Discovery page.
- Will Microsoft add an admin setting or policy to turn off references-menu suggestions? Watch Message center and the Copilot settings page.
- Which desktop clients does the roadmap's Desktop platform cover: the Microsoft Copilot app, Teams, or both?

<!-- rationale
risk: Low. Microsoft states Copilot only surfaces organisational data to which each user has at least view permissions, so suggestions stay inside existing permissions; they make overshared content quicker to find, not newly reachable.
cost: Low. A Microsoft Copilot licence isn't required for Copilot Chat; users without one can reference only files. The cost shown is communication and permission clean-up time.
impact: Medium. Copilot Chat users on desktop and web who use the references menu see the suggestions, and what they see depends on whether they hold a Microsoft Copilot licence.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: tabs sentence / behaviour: Tabs cover SharePoint sites and lists. | Found: Searched: "Context IQ" "tabs" "lists"; "Copilot Chat" "Context IQ" SharePoint tabs. Read the cited support article and release-note search excerpts: sites and lists are supported, but separate tabs for them are not stated. | Fix: Replace the tabs sentence with: 'The references menu supports people, files, meetings, Teams chats and channels, emails, SharePoint sites and lists, and connectors enabled in Copilot.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance guidance; Governance controls table / admin-path: Restricted Content Discovery is under SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. Select the site you want to configure. Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the cited path. Add to controls[1].note: 'Microsoft's readiness guide labels the setting Restrict content discovery instead.' Cite https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management#step-3-prevent-accidental-oversharing, which says 'Under Restrict content discovery, select On.' | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] Risk assessment: Data exposure; controls[1].governs / applicability: Restricted Content Discovery limits discovery of site content, including recently interacted files, in Microsoft Copilot responses. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses while those reviews are taking place. | Fix: After this statement add: 'Microsoft's Copilot Search guidance instead says restricted sites are excluded unless a user owns or has recently interacted with content on them.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-manage#manage-access-to-files-and-sites. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
