---
title: "OneDrive and SharePoint on the web: floating Copilot button in the file previewer"
slug: "m365-copilot-floating-copilot-icon-in-file-previewer-for-onedrive"
roadmapId: 513432
topic: "m365-copilot"
products: ["OneDrive","SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "Previewing a file in OneDrive or SharePoint on the web now shows a Copilot button at the bottom right, with file-type prompts and Copilot chat. It has launched; tell users, and check that your Copilot DLP rules hold there."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: "January CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for this button. Microsoft's requirements page says Microsoft Copilot needs a Microsoft Copilot licence and Copilot Chat does not; it does not say which of the two the previewer button belongs to."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["onedrive","sharepoint","copilot-chat","m365-copilot","dlp","sensitivity-labels","user-experience"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 513432"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513432"
    kind: "roadmap"
  - title: "Whether Copilot processes files that carry chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["onedrive-m365-copilot-in-onedrive","onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web","sensitivity-labels"]
controls:
  - governs: "Tenant-wide switch for the floating Copilot button in the file previewer"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or command for this button at the time of writing (December 2026)."
  - governs: "Whether Copilot processes files that carry chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule condition: Content contains > Sensitivity labels. Microsoft lists Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; the previewer is not named."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-05T00:15:18"
changes:
  - date: "2026-12-05"
    note: "New briefing: launched floating Copilot button in the OneDrive and SharePoint web file previewer, with the Copilot DLP label control and the missing admin switch."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 42
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "385cb305855d5b808e49c652bce1c18b"
---

## What's changing

When a user previews a file in OneDrive on the web, a Copilot button now sits at the bottom-right corner of the previewer instead of in the command bar. The roadmap item describes it as an entry point that surfaces contextual prompts tailored to the file type and opens Copilot chat without leaving the preview.

Microsoft's Microsoft 365 Copilot release notes for July 29, 2026 describe the change as shipped: "The file previewer in OneDrive and SharePoint now shows a floating Copilot button at the bottom right corner instead of the command bar." The same entry says the button offers prompts tailored to the file type and quick access to Copilot chat. The release notes for May 19, 2026 describe a related change: suggested Copilot prompts, such as summarising documents or generating FAQs, shown next to the Copilot button when a file is previewed.

The roadmap item is Launched, as General Availability, for Worldwide (Standard Multi-Tenant) on the Web, with a target date of November CY2025 and a preview date of January CY2026. The roadmap title names OneDrive only; the release notes name both the OneDrive and SharePoint previewers, and the record lists SharePoint among its products.

## Why it matters

This is a change of placement more than a new capability. Microsoft's release note says that previously users had to open Copilot separately to get insights on files; now the way in sits on the preview itself. Expect more users to ask Copilot about the files they open, including files shared with them, and expect questions to the help desk about the new button. Microsoft documents no setting that hides this button, so users who are offered it see it in the previewer without an admin doing anything.

For the service owner, the decision is less about the button than about what Copilot may read once it is pressed. Copilot's answers follow the permissions on the file and the Purview policies that apply to Copilot, so a tenant that has set those up for Copilot Chat should test that the same policies hold when Copilot is opened from the previewer.

## Risk assessment

**Data exposure**
- The button offers prompts tailored to the file type and Copilot chat about the previewed file. Microsoft states that Copilot prompts run in the security context of the user who starts them, and that a user must have permission to an item's content to see it in a response, so files the user can already open are the exposure; overshared files remain the main risk.
- A Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot processing files with chosen sensitivity labels. Microsoft lists that protection for Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; the page does not name the OneDrive or SharePoint previewer (see the controls table).

**Security & identity**
- No change described: Microsoft describes no new identity, connection or consent for the button.

**Autonomy & actions**
- Microsoft describes prompts and chat about the file; it does not describe the button acting on the file by itself.

**Change & support**
- The Copilot entry point moves from the command bar to a floating button at the bottom right of the previewer, which users will notice and may ask about.

## Cost and licensing

**Licence.** Not yet published for this button. Microsoft's [requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) says users need a Microsoft Copilot licence for Microsoft Copilot, and that a Microsoft Copilot licence isn't required for Copilot Chat. The release notes say the button gives access to Copilot chat but do not say which of the two experiences, or which users, it is offered to.

**Indirect costs.** Admin time to check that Copilot DLP rules hold in the previewer, and a note to users and the help desk about the moved button.

**Not yet published.** Which licence makes the button appear in the previewer.

## Scope

- **Users:** people who preview files in OneDrive or SharePoint on the web. Microsoft has not said whether the button needs a Microsoft Copilot licence or is also offered to Copilot Chat users.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web.
- **Rollout:** Launched, General Availability; target date November CY2025 and preview date January CY2026 on the record.
- **Roles:** Microsoft's DLP page lists the roles that can create a DLP policy for the Copilot location, among them Purview Compliance Administrator and Purview Data Security AI Admin.

## Governance guidance

### Before rollout
- Tell users and the help desk that the Copilot button in the OneDrive and SharePoint web previewer now sits at the bottom-right corner and offers prompts for the file type.
- Check whether a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels from Copilot processing.

### At rollout
- Preview a file carrying a label that your DLP rule covers in OneDrive on the web, open Copilot from the floating button, and record whether the response uses the file's content.
- Ask a user with a Microsoft Copilot licence and a user without one to preview the same file, and note whether each sees the button.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting for the previewer button.
- Track help-desk tickets about the moved button and add the answer to your Copilot user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the floating Copilot button in the file previewer</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or command for this button at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes files that carry chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule condition: Content contains &gt; Sensitivity labels. Microsoft lists Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; the previewer is not named.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no admin centre setting, PowerShell parameter or Graph call that hides the floating Copilot button in the file previewer at the time of writing (December 2026). The Copilot settings page in the Microsoft 365 admin center lists no OneDrive or SharePoint previewer setting.

Blocking the Copilot app through Integrated Apps is described on [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) as blocking Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web. That page does not name OneDrive or the file previewer, so test it before relying on it here.

The DLP rule acts on content, not on the button: Microsoft says excluded items can still appear in the citations of a response, and that DLP policy updates can take up to four hours to reach the Copilot experiences. Creating the policy needs one of the roles the DLP page lists, such as Purview Compliance Administrator.

## Open questions

- Which users see the floating Copilot button in the previewer: only users with a Microsoft Copilot licence, or Copilot Chat users as well? Watch the Microsoft 365 Copilot release notes and Message center.
- Does a DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location apply when Copilot is opened from the OneDrive or SharePoint previewer? Watch the Purview page on DLP for Copilot.
- Will Microsoft add a tenant or site setting to hide the previewer button, and does blocking the Copilot app in Integrated Apps remove it?
- Does Restricted Content Discovery on a SharePoint site hide the button in that site's previewer?

<!-- rationale
risk: Low. The button is a new way into Copilot chat about a file the user is already previewing, and Microsoft states that Copilot prompts run in the security context of the user who starts them.
cost: Low. The only cost the sources show is admin time and user communication; Microsoft has not published which licence makes the previewer button appear.
impact: Medium. People who preview files in OneDrive or SharePoint on the web see the Copilot entry point move from the command bar to a floating button; Microsoft has not said which users get it.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.model and notes; Cost and licensing; Scope; Open questions; rationale: cost / licensing: Microsoft has not published which licence covers the previewer button or whether it is offered to Copilot Chat users without a Copilot licence. | Found: You'll need a Microsoft 365 Personal or Family subscription, or have a work or school account with a Copilot licence. Copilot in OneDrive is bundled as a part of Microsoft Copilot and is always on for licensed users. | Fix: Set licensing.model to included. Replace the unpublished-licence claims and the corresponding open question with 'For work or school accounts, Copilot in OneDrive requires a Copilot licence and is bundled as part of Microsoft Copilot.' Cite the FAQ. Retain cost low for this placement change, but replace the cost rationale's unpublished-licence clause with 'Copilot in OneDrive is bundled as part of Microsoft Copilot.' | Source: https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947
- [contradicted, blocker] controls[0]; Why it matters; Governance controls; Open questions / absence: Microsoft documents no administrator setting or command controlling the floating previewer button's availability. | Found: Copilot in OneDrive can be disabled in your service plan by your administrator by unchecking Microsoft Copilot for SharePoint from the Microsoft 365 admin center > Turn apps and services on or off. Note that this will disable Copilot in both OneDrive and SharePoint. | Fix: Narrow controls[0].governs to 'Separate switch for the floating button, independent of Copilot in OneDrive access'; keep its ui and api null. Replace the blanket absence in its note and prose with 'No separate previewer-button switch is documented. Microsoft documents disabling Copilot in OneDrive and SharePoint through the Microsoft Copilot for SharePoint service plan.' Cite the FAQ. Narrow the open question to whether Microsoft will add a separate button-only switch. Searches of the Copilot settings page, Set-SPOTenant reference and Graph-related results found no separate button-only control. | Source: https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947
- [contradicted, blocker] Open questions: DLP coverage; Why it matters / applicability: Whether the Copilot-location DLP policy applies to chat opened from the OneDrive or SharePoint previewer remains undocumented. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork and supports the following content: File items, which are stored and items that are actively open. | Fix: Remove the DLP-applicability open question. State 'The Copilot-location sensitivity-label rule applies to Microsoft 365 Copilot, Copilot Chat and Cowork and supports stored and actively open file items.' Keep the suggested validation test as operational advice, not as evidence that coverage is unpublished. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Scope; rationale: impact / behaviour: The floating bottom-right Copilot button replaces the command-bar entry point in both OneDrive and SharePoint file previewers. | Found: The file previewer in OneDrive and SharePoint now shows a floating Copilot button at the bottom right corner instead of the command bar. | Fix: Keep the release-note statement. Add 'The OneDrive FAQ still describes file Q&A as available from OneDrive Web only, whereas the July 29, 2026 release notes explicitly describe the floating button and chat access in both previewers.' Cite https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947, whose wording is 'Currently, you can use Copilot to ask questions on your files from OneDrive Web only.' | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes
- [supported, minor] front matter: defaultState; Why it matters: first paragraph / default: The changed entry point is on for its intended users without a separate administrator enablement step. | Found: Copilot in OneDrive is bundled as a part of Microsoft Copilot and is always on for licensed users. | Fix: Keep defaultState as on, add this FAQ to sources, and qualify the arrival statement as 'Copilot in OneDrive is always on for licensed users.' | Source: https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947
- [supported, minor] controls[1].ui / admin-path: Microsoft Purview portal > Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork reaches the policy location for excluding labelled content. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Keep the printed route, which reaches the correct location, and append the remaining rule configuration to the row's note: 'Enable this location, then configure Content contains > Sensitivity labels with the Prevent Copilot and Cowork from processing content action.' The cited page's Supported conditions and actions table gives these labels. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].note; Risk assessment: Data exposure / absence: The DLP article does not explicitly name the OneDrive or SharePoint previewer as an experience. | Found: Searched: OneDrive SharePoint previewer Copilot chat DLP sensitivity labels policy applicability; read the DLP article in full. It names Copilot Chat and stored or actively open files, but not the previewer experience. | Fix: Replace the row's caveat and the corresponding Risk assessment caveat with 'The policy applies to Microsoft 365 Copilot, Copilot Chat and Cowork and supports stored and actively open file items.' The previewer's chat belongs to the class the page names.
-->
