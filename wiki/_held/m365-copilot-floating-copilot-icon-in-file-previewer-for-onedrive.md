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
  model: "included"
  notes: "For work or school accounts, Copilot in OneDrive requires a Copilot licence and is bundled as part of Microsoft Copilot. Microsoft's Copilot in OneDrive FAQ says it is always on for licensed users."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["onedrive","sharepoint","copilot-chat","m365-copilot","dlp","sensitivity-labels","user-experience"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Frequently asked questions about Copilot in OneDrive"
    url: "https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947"
    kind: "docs"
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
  - governs: "Separate switch for the floating button, independent of Copilot in OneDrive access"
    scope: "tenant"
    ui: null
    api: null
    note: "No separate previewer-button switch is documented. Microsoft documents disabling Copilot in OneDrive and SharePoint through the Microsoft Copilot for SharePoint service plan."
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
    note: "This path reaches the policy location. Enable it, then configure a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action. For Microsoft 365 Copilot, Copilot Chat and Cowork."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-05T00:15:18"
changes:
  - date: "2026-12-05"
    note: "New briefing: launched floating Copilot button in the OneDrive and SharePoint web file previewer, with the Copilot DLP label control and the missing admin switch."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: licensing now cites the Copilot in OneDrive FAQ (Copilot licence, bundled with Microsoft Copilot); named the Microsoft Copilot for SharePoint service plan switch; stated that the Copilot DLP label rule covers Copilot Chat and open files."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed the incomplete admin-centre route for the Microsoft Copilot for SharePoint service plan; noted that the OneDrive FAQ still lists SharePoint Q&A as coming; the Purview path note now says it ends at the policy location."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-10"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "e4e6909550ba162e25ae6256461341f3"
---

## What's changing

When a user previews a file in OneDrive on the web, a Copilot button now sits at the bottom-right corner of the previewer instead of in the command bar. The roadmap item describes it as an entry point that surfaces contextual prompts tailored to the file type and opens Copilot chat without leaving the preview.

Microsoft's Microsoft 365 Copilot release notes for July 29, 2026 describe the change as shipped: "The file previewer in OneDrive and SharePoint now shows a floating Copilot button at the bottom right corner instead of the command bar." The same entry says the button offers prompts tailored to the file type and quick access to Copilot chat. The release notes for May 19, 2026 describe a related change: suggested Copilot prompts, such as summarising documents or generating FAQs, shown next to the Copilot button when a file is previewed.

The Copilot in OneDrive FAQ still says Q&A is available from OneDrive Web only and that SharePoint support is coming; this differs from the July 29, 2026 release notes ([FAQ](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947); [release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes)).

The roadmap item is Launched, as General Availability, for Worldwide (Standard Multi-Tenant) on the Web, with a target date of November CY2025 and a preview date of January CY2026. The roadmap title names OneDrive only; the release notes name both the OneDrive and SharePoint previewers, and the record lists SharePoint among its products.

## Why it matters

This is a change of placement more than a new capability. Microsoft's release note says that previously users had to open Copilot separately to get insights on files; now the way in sits on the preview itself. Expect more users to ask Copilot about the files they open, including files shared with them, and expect questions to the help desk about the new button. No separate previewer-button switch is documented. Microsoft documents disabling Copilot in OneDrive and SharePoint through the Microsoft Copilot for SharePoint service plan, and Copilot in OneDrive is always on for licensed users ([FAQ](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947)).

For the service owner, the decision is less about the button than about what Copilot may read once it is pressed. Copilot's answers follow the permissions on the file and the Purview policies that apply to Copilot. The Copilot-location sensitivity-label rule applies to Microsoft 365 Copilot, Copilot Chat and Cowork and supports stored and actively open file items, so a tenant that has set it up should still test it from the previewer.

## Risk assessment

**Data exposure**
- The button offers prompts tailored to the file type and Copilot chat about the previewed file. Microsoft states that Copilot prompts run in the security context of the user who starts them, and that a user must have permission to an item's content to see it in a response, so files the user can already open are the exposure; overshared files remain the main risk.
- A Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot processing files with chosen sensitivity labels. The policy applies to Microsoft 365 Copilot, Copilot Chat and Cowork and supports stored and actively open file items (see the controls table).

**Security & identity**
- No change described: Microsoft describes no new identity, connection or consent for the button.

**Autonomy & actions**
- Microsoft describes prompts and chat about the file; it does not describe the button acting on the file by itself.

**Change & support**
- The Copilot entry point moves from the command bar to a floating button at the bottom right of the previewer, which users will notice and may ask about.

## Cost and licensing

**Licence.** For work or school accounts, Copilot in OneDrive requires a Copilot licence and is bundled as part of Microsoft Copilot ([Frequently asked questions about Copilot in OneDrive](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947)).

**Indirect costs.** Admin time to check that Copilot DLP rules hold in the previewer, and a note to users and the help desk about the moved button.

## Scope

- **Users:** people who preview files in OneDrive or SharePoint on the web. For work or school accounts, Copilot in OneDrive requires a Copilot licence and is bundled as part of Microsoft Copilot.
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
<tr><td data-label="Control"><strong>Separate switch for the floating button, independent of Copilot in OneDrive access</strong><br><small>Tenant</small><br><small class="controls__note">No separate previewer-button switch is documented. Microsoft documents disabling Copilot in OneDrive and SharePoint through the Microsoft Copilot for SharePoint service plan.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes files that carry chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">This path reaches the policy location. Enable it, then configure a rule with Content contains &gt; Sensitivity labels and the Prevent Copilot and Cowork from processing content action. For Microsoft 365 Copilot, Copilot Chat and Cowork.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No separate previewer-button switch is documented at the time of writing (December 2026). Microsoft documents disabling Copilot in OneDrive and SharePoint by unchecking the Microsoft Copilot for SharePoint service plan in the Microsoft 365 admin center ([FAQ](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947)). The Copilot settings page in the Microsoft 365 admin center lists no OneDrive or SharePoint previewer setting.

Blocking the Copilot app through Integrated Apps is described on [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) as blocking Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web. That page does not name OneDrive or the file previewer, so test it before relying on it here.

The DLP rule acts on content, not on the button: Microsoft says excluded items can still appear in the citations of a response, and that DLP policy updates can take up to four hours to reach the Copilot experiences. Creating the policy needs one of the roles the DLP page lists, such as Purview Compliance Administrator.

## Open questions

- Will Microsoft add a separate button-only switch for the previewer, and does blocking the Copilot app in Integrated Apps remove it?
- Does Restricted Content Discovery on a SharePoint site hide the button in that site's previewer?

<!-- rationale
risk: Low. The button is a new way into Copilot chat about a file the user is already previewing, and Microsoft states that Copilot prompts run in the security context of the user who starts them.
cost: Low. The only cost the sources show is admin time and user communication; Copilot in OneDrive is bundled as part of Microsoft Copilot.
impact: Medium. People who preview files in OneDrive or SharePoint on the web see the Copilot entry point move from the command bar to a floating button.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; controls[1].note; Cost and licensing; Governance guidance; rationale: cost / licensing: The briefing recommends configuring the Copilot-location sensitivity-label DLP control without stating its E5 tenant-licence prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: - Content contains > Sensitivity labels, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Add to controls[1].note and Cost and licensing: 'Your tenant must have an E5 licence to configure Content contains > Sensitivity labels for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location.' Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. Qualify the DLP recommendation with this prerequisite. Replace the cost rationale with: 'Low. This button-placement change is within Copilot in OneDrive, which is bundled with Microsoft Copilot; allow for admin time and user communication. The recommended sensitivity-label DLP control requires an E5 tenant licence.' | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Microsoft Purview route reaches the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Complete the route beyond the policy location with the documented rule condition and action: 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content'. Retain the instruction to enable the location. The cited page documents the condition and action under Supported conditions and actions. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
