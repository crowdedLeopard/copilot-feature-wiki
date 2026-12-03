---
title: "Microsoft Copilot Chat: cited Word, Excel and PowerPoint files open inside the chat"
slug: "m365-copilot-m365-copilot-open-word-excel-and-powerpoint-files-in-copilot-chat"
roadmapId: 548641
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Clicking a cited Word, Excel, PowerPoint or PDF file in Copilot Chat on desktop, Mac or web now opens it beside the chat instead of in a new browser tab. It reaches no new data; the work for admins is telling users and the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Copilot Chat, which Microsoft's Copilot overview describes as included with eligible Microsoft 365 licenses. The release notes name no separate licence or meter for opening cited files in chat."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-chat","m365-copilot","word","excel","powerpoint","oversharing","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 548641"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548641"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["m365-copilot-deep-citations-in-copilot","restricted-content-discovery","oversharing","sensitivity-labels","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Whether cited files open inside Copilot Chat or outside it"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or API for this behaviour at the time of writing (December 2026)."
  - governs: "Which SharePoint sites Microsoft Copilot can discover, and so cite, content from"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "SharePoint sites only, not OneDrive. Does not change permissions. Needs a Copilot licence and SharePoint Advanced Management; SharePoint administrators by default."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-03"
    note: "New briefing: cited Word, Excel, PowerPoint and PDF files now open inside Copilot Chat; no admin switch is documented."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 49 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "ac8a28c3b14c2e4cbf9904e546e87685"
---

## What's changing

When a user clicks a cited Word, Excel or PowerPoint file in a Copilot Chat answer, the file now opens inside Copilot Chat, beside the conversation, instead of outside Copilot. Microsoft's release notes (1 July 2026 entry) say that previously, clicking cited content "opened files in a new browser tab outside of Copilot", and that Word, Excel, PowerPoint and PDF files now open directly within Copilot Chat. PDFs opening inside Copilot Chat also have their own entry in the release notes for 19 May 2026.

The release notes describe the user's side in three steps: click a cited file link in Copilot Chat, see the file open within the Copilot Chat pane, and interact with the document while continuing the chat. The roadmap item states that the change is not available in the Microsoft 365 Copilot mobile app, or when using Copilot in Edge, Copilot in Excel, Copilot in Word and Copilot in PowerPoint.

The roadmap item is marked Launched, General Availability, with a target of April CY2026, for desktop, Mac and web in the Worldwide (Standard Multi-Tenant) cloud. The roadmap title names Word, Excel and PowerPoint only; the release notes add PDF.

## Why it matters

This changes where users read a cited file, not which files they can reach. Microsoft's privacy documentation says Copilot only surfaces organisational data to which individual users have at least view permissions, so a file that opens inside chat is one the user could already open in a browser tab. The release notes describe the new behaviour as what now happens when a user clicks a cited file, so it reaches Copilot Chat users on desktop, Mac and web without an administrator acting. Expect questions to the helpdesk from users who are used to a cited file opening in its own tab, and from users who see different behaviour in the mobile app or in Copilot inside Word, Excel and PowerPoint.

The feature does not change the oversharing picture, but it makes an overshared file quicker to read. If a cited file should not have been reachable, the fault is in its permissions. SharePoint sites still under permissions review can be kept out of Copilot's discovery with Restricted Content Discovery (see the controls below and /concepts/restricted-content-discovery/).

## Risk assessment

**Data exposure**
- The file opens from a citation Copilot has already returned, and Microsoft states Copilot only surfaces data the user has at least view permission to. Overshared files become quicker to read in place; Restricted Content Discovery keeps chosen SharePoint sites out of Copilot discovery without changing their permissions (see /concepts/oversharing/).
- For content encrypted by Microsoft Purview Information Protection, Microsoft's privacy page says Copilot honours the usage rights granted to the user. How the in-chat view presents an encrypted file is not described in the release notes (see Open questions).

**Security & identity**
- Nothing new to report: the release notes describe a change to where a cited file opens and name no new permission, sign-in or account.

**Autonomy & actions**
- The release notes describe the file opening when the user clicks a cited file link; nothing in Microsoft's description has Copilot open files on its own.
- The release notes say users can "interact with the document while continuing your chat session", but do not say whether the opened file becomes context for later prompts in that chat (see Open questions).

**Change & support**
- Behaviour now differs by surface: cited files open inside chat on desktop, Mac and web, but the roadmap item excludes the mobile app and Copilot in Edge, Word, Excel and PowerPoint. Microsoft Learn documents no setting to restore the old new-tab behaviour at the time of writing (December 2026), so the response is communication, not configuration.

## Cost and licensing

**Licence.** Opening cited files in chat is part of Copilot Chat. Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot Chat (Basic) as "the standalone baseline experience included with eligible Microsoft 365 licenses". The eligible plans are listed on [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options).

**Meter and caps.** Microsoft's [release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) for this change publish no charge, meter or separate licence for it, so there is no spend to cap.

**Indirect costs.** User communication and helpdesk briefing. Restricted Content Discovery, the control below for keeping sites out of Copilot discovery, can be configured when the organisation is licensed for Copilot and has SharePoint Advanced Management available, according to the [Restricted Content Discovery page](https://learn.microsoft.com/sharepoint/restricted-content-discovery).

## Scope

- **Users:** Copilot Chat users who click a cited file, on desktop, Mac and web (the platforms the roadmap record lists).
- **File types:** Word, Excel and PowerPoint in the roadmap item; the release notes add PDF.
- **Out of scope:** the roadmap item states the change is not available in the Microsoft 365 Copilot mobile app, or in Copilot in Edge, Copilot in Excel, Copilot in Word and Copilot in PowerPoint.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only; US Government clouds are not listed.
- **Roles:** by default, only SharePoint administrators can manage Restricted Content Discovery.
- **Status:** Launched, General Availability, target April CY2026.

## Governance guidance

### Before rollout
- Tell Copilot Chat users that a cited Word, Excel, PowerPoint or PDF file now opens beside the chat on desktop, Mac and web, and that the mobile app and Copilot in Edge, Word, Excel and PowerPoint do not have this change.
- Brief the helpdesk on the new behaviour so that "the file did not open in a new tab" is not logged as a fault.
- Apply Restricted Content Discovery to SharePoint sites still under permissions review (SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot), allowing more than a week for sites with over 500,000 items.

### At rollout
- Test with a pilot account that a cited file opens inside Copilot Chat, and note how a file carrying an encrypting sensitivity label is shown.
- Check that the sites you restricted show the setting with `Get-SPOSite -Identity <site-url> | Select RestrictContentOrgWideSearch`.

### After rollout
- Run `Start-SPORestrictedContentDiscoverabilityReport` to list restricted sites, and lift the restriction with `Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $false` once a site's review is complete.
- Watch Message center and the Microsoft 365 Copilot release notes for a setting that governs where cited files open.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether cited files open inside Copilot Chat or outside it</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or API for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Microsoft Copilot can discover, and so cite, content from</strong><br><small>Site</small><br><small class="controls__note">SharePoint sites only, not OneDrive. Does not change permissions. Needs a Copilot licence and SharePoint Advanced Management; SharePoint administrators by default.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **No feature switch.** The Copilot settings page in the Microsoft 365 admin center lists no setting for where cited files open, and the Microsoft Graph `copilotPolicySetting` reference lists no such setting among its supported identifiers, at the time of writing (December 2026). That list does include **Block Copilot Access to Open Content** (`microsoft.copilot.blockaccesstoopenfiles`); Microsoft has not said whether it affects files opened inside Copilot Chat.
- **Removing Copilot Chat altogether.** [Blocking Copilot through Integrated Apps](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) is a tenant-wide control that can be scoped to users or groups. It blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, so it removes the whole chat experience, not only this behaviour.
- **Restricted Content Discovery** applies to SharePoint sites only, not OneDrive. It does not change permissions: users who already have access can continue to open the content directly. It does not affect experiences that operate on content already in use, such as summarising an open document. Site administrators can manage it only after delegation with `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true`.

## Open questions

- Does a file opened inside Copilot Chat become context for the user's later prompts in the same chat, given the release notes' "interact with the document while continuing your chat session"? Watch the Microsoft 365 Copilot release notes and Copilot Chat documentation.
- Does the **Block Copilot Access to Open Content** policy setting apply to files opened inside Copilot Chat? Watch the Graph `copilotPolicySetting` reference.
- How does the in-chat view handle files encrypted with sensitivity labels: does it open them under the same usage rights as the desktop apps, or refuse them?
- Will Microsoft add a setting to make cited files open in a new tab, as before? Watch Message center and the Copilot settings page in the Microsoft 365 admin center.
- Will the change reach GCC, GCC High or DoD, which the roadmap record does not list?

<!-- rationale
risk: Low. The file opens from a citation Copilot already returned, and Microsoft says Copilot only surfaces data the user has at least view permission to, so no new data is reached.
cost: None. Opening files in chat is part of Copilot Chat, which Microsoft describes as included with eligible Microsoft 365 licences; the release notes publish no charge or meter for it.
impact: Medium. Every Copilot Chat user who clicks a cited file on desktop, Mac or web sees it open beside the chat; the change is limited to that click, and the mobile app and Copilot in the Office apps are unchanged.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Cost and licensing: Licence / licensing: License options for Microsoft Copilot supplies the eligible-plan list for the included Copilot Chat baseline. | Found: Searched: "Copilot Chat" "eligible" "licenses" included. Read learn.microsoft.com/copilot/plan/copilot-license-options and copilot-overview; the former labels its tables as Microsoft Copilot prerequisite licences, not a baseline Copilot Chat eligibility list. | Fix: Remove the sentence 'The eligible plans are listed on License options for Microsoft Copilot.' That page lists prerequisites for Microsoft Copilot licensing, not an eligibility table expressly for the included Copilot Chat baseline. Keep the preceding, supported Copilot overview statement.
- [unsupported, blocker] Cost and licensing: Meter and caps / cost: Because the release notes publish no charge or meter, there is no spend to cap. | Found: Searched: "Copilot Chat" "opening" "files" "meter". Read the release-notes entry, Copilot overview and pay-as-you-go-meters excerpt. None states that silence about this viewer means there is no spend to cap; the overview separately documents pay-as-you-go agents. | Fix: Delete ', so there is no spend to cap'. End the paragraph: 'Microsoft's release notes for this change publish no charge, meter or separate licence for it.'
-->
