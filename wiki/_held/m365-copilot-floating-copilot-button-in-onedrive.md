---
title: "OneDrive on the web: floating Copilot button with suggested actions for selected files"
slug: "m365-copilot-floating-copilot-button-in-onedrive"
roadmapId: 513421
topic: "m365-copilot"
products: ["OneDrive","Microsoft Copilot (Microsoft 365)"]
summary: "A floating Copilot button in OneDrive on the web offers to summarise, compare or answer questions about files. The roadmap lists it as launched. No OneDrive-specific switch is documented; brief users and help desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft Learn says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans, and that the Copilot experiences each user gets depend on their apps and services licence. Which licence gives users this OneDrive button is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["onedrive","m365-copilot","user-experience","adoption","dlp","sensitivity-labels","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 513421"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513421"
    kind: "roadmap"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Application card: Microsoft Copilot (for organizations)"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-application-card"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Whether files with chosen sensitivity labels are excluded from processing by Copilot (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web","onedrive-m365-copilot-in-onedrive","onedrive-prompt-gallery-for-copilot","sensitivity-labels","oversharing"]
controls:
  - governs: "Tenant-wide switch for the floating Copilot button in OneDrive on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no OneDrive-specific setting for this button at the time of writing (December 2026)."
  - governs: "Whether files with chosen sensitivity labels are excluded from processing by Copilot"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The rule uses Content contains > Sensitivity labels. Microsoft's page lists Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; it does not name Copilot in OneDrive."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-06T23:00:47"
changes:
  - date: "2026-12-05"
    note: "New briefing on the floating Copilot button in OneDrive on the web, launched per the roadmap; no OneDrive-specific switch is documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 36 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 34
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "f6b3731ff0e34fb1153b4fa6246ec5a9"
---

## What's changing

Microsoft has added a floating Copilot button to OneDrive on the web. The roadmap item describes it as a quick-access button that "appears prominently" in the OneDrive web interface and lets users ask questions about their files, summarise documents or compare content without leaving OneDrive.

The roadmap also says the button will suggest actions based on the user's file selection, giving as examples a status report generated from a selected file and a summary of a new file shared with the user. Microsoft Learn does not describe this feature yet, so what is known about its behaviour is the roadmap's description. Microsoft has not stated whether the button appears for every user without admin action, or which licence it needs.

The roadmap record lists the item as Launched, with General Availability as the release phase, a target of November CY2025, the Web platform and the Worldwide (Standard Multi-Tenant) cloud. A separate roadmap item (513432), described in the Microsoft 365 Copilot release notes, puts a floating Copilot button in the OneDrive and SharePoint file previewer; this briefing covers the button in the main OneDrive web interface.

## Why it matters

The button moves Copilot from a menu into the middle of the OneDrive web page and starts offering suggestions, such as summarising a file someone has just shared. Expect more users to try Copilot on their own files and on files shared with them, and expect questions about what the suggestions are and who can see them.

Microsoft has not stated what happens on arrival, and has documented no OneDrive-specific switch for the button. As the item is launched, plan on the button being present for some users now. The controls that matter are the ones that already govern Copilot: what files users can open, and which labelled files Copilot may process.

## Risk assessment

**Data exposure**
- The button works on files in OneDrive, including files shared with the user. Microsoft's Copilot overview says access is scoped by user permissions, so the risk lies in files that are already overshared, which a prominent button makes easier to summarise.
- Restricted Content Discovery does not help here for personal files: Microsoft's page says it applies only to SharePoint sites and is not supported for OneDrive sites.

**Security & identity**
- No change documented: Microsoft describes no new identity, consent or connection for this button.

**Autonomy & actions**
- The roadmap describes suggestions and on-demand actions (summaries, comparisons, a generated status report). It does not say whether generated content is saved to OneDrive automatically; confirm this before telling users.

**Change & support**
- Users may meet two floating Copilot buttons, this one and the file previewer button from roadmap item 513432, and ask which is which.
- Microsoft Learn documents no OneDrive-specific switch for the button at the time of writing (December 2026), so a request to hide it cannot be met with a documented setting.

## Cost and licensing

Microsoft's [License options](https://learn.microsoft.com/copilot/plan/copilot-license-options) page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans, and that the Copilot experiences available to each user depend on their Microsoft 365 apps and services licence.

The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) lists Word, Excel, PowerPoint and OneNote as the Microsoft 365 apps where users without the add-on get Microsoft 365 Copilot (Basic); OneDrive is not in that list. Which licence tier gives users this OneDrive button is not yet published.

No meter is documented for this feature at the time of writing. The cost that is known is communication and help desk time.

## Scope

- **Users:** OneDrive users on the web. Which licences bring the button is not yet published.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Web.
- **Status:** Launched, General Availability, target November CY2025.
- **Out of scope:** the floating Copilot button in the OneDrive and SharePoint file previewer, which is a separate roadmap item (513432).

## Governance guidance

### Before rollout
- Open OneDrive on the web with test accounts that hold and do not hold a Microsoft Copilot licence, and record which ones show the floating button.
- Decide which sensitivity labels should keep file content out of Copilot responses, and create a DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location in the Microsoft Purview portal if you do not have one.
- Test, with a labelled file, whether that DLP policy holds for an action started from the OneDrive button, since Microsoft's page does not name Copilot in OneDrive.

### At rollout
- Tell OneDrive web users what the button offers (questions, summaries, comparisons) and that its suggestions come from Copilot, based on the file they select.
- Brief the help desk that Microsoft documents no OneDrive-specific switch for the button, and on how it differs from the file previewer's Copilot button.

### After rollout
- Review DLP alerts for the Copilot policy location to see whether labelled files are being reached from OneDrive.
- Watch Message center and the Microsoft 365 Copilot release notes for a OneDrive-specific setting or licence statement.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the floating Copilot button in OneDrive on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no OneDrive-specific setting for this button at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether files with chosen sensitivity labels are excluded from processing by Copilot</strong><br><small>Tenant</small><br><small class="controls__note">The rule uses Content contains &gt; Sensitivity labels. Microsoft's page lists Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; it does not name Copilot in OneDrive.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the floating button off in OneDrive alone at the time of writing (December 2026). The DLP control acts on what Copilot may process, not on whether the button shows. Microsoft's DLP page says the label exclusion is available in Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint, and that excluded items can still appear in citations. Policy updates can take up to four hours to reach Copilot experiences. Restricted Content Discovery applies only to SharePoint sites and is not supported for OneDrive sites.

## Open questions

- Does the floating button appear for every OneDrive web user without admin action, or only for users with a Microsoft Copilot licence? Watch Message center.
- Is there, or will there be, a tenant or user setting to hide the button in OneDrive? Watch the Microsoft 365 Copilot release notes.
- Do DLP policies on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location apply to actions started from the OneDrive button?
- Is content the button generates, such as a status report, saved to the user's OneDrive automatically or only on request?

<!-- rationale
risk: Low. The button is a new entry point to Copilot actions on files, and Microsoft describes Copilot access as scoped by the user's own permissions, so it opens no new data path on its own.
cost: Low. The only cost the sources show is communication and help desk time. Which Copilot licence tier gives users the button is not yet published.
impact: Medium. OneDrive web users who have Copilot see a prominent new button and file suggestions; Microsoft has not published which users get it.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.model and notes; What's changing; Cost and licensing; Scope; rationale: cost / licensing: The licensing model is unknown because Microsoft has not published which licence covers this OneDrive Copilot entry point. | Found: You'll need a Microsoft 365 Personal or Family subscription, or have a work or school account with a Copilot licence. ... Copilot in OneDrive is bundled as a part of Microsoft Copilot and is always on for licensed users. | Fix: Set licensing.model to included. Replace the licensing-unknown statements with: 'For work or school accounts, Copilot in OneDrive requires a Copilot licence and is bundled with Microsoft Copilot. Microsoft has not published a separate licence requirement for the floating button.' Cite https://support.microsoft.com/office/1bd55d10-7c46-417c-ab3d-e9c7be346947. Remove the licensing-unknown clause from the cost rationale; retain communication and help desk time as the indirect cost of this entry-point change. | Source: https://support.microsoft.com/office/1bd55d10-7c46-417c-ab3d-e9c7be346947
- [unsupported, major] Why it matters / behaviour: The button moves Copilot from a menu into the middle of the OneDrive web page. | Found: Searched: floating Copilot button OneDrive 513421; OneDrive floating default Copilot. Read roadmap and release notes: roadmap says prominently, not middle; the documented command-bar replacement is for separate previewer item 513432. | Fix: Replace the first sentence with: 'The button provides prominent access to Copilot in the OneDrive web interface and offers suggestions, such as summarising a file someone has just shared.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Microsoft Purview path reaches the Copilot policy location used for sensitivity-label exclusions. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Retain the documented path, but clarify the remainder in controls[1].note: 'The path selects the policy location. Configure a rule with Content contains > Sensitivity labels and the action Prevent Copilot and Cowork from processing content to exclude labelled items from processing.' The cited page gives this condition and action in its Supported conditions and actions table. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].note; Governance guidance; Governance controls; Open questions / applicability: The DLP page names Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint, but does not explicitly name Copilot in OneDrive. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork and supports the following content: File items, which are stored and items that are actively open. | Fix: Replace the row's unconfirmed-applicability caveat with: 'The rule applies to Microsoft 365 Copilot, Copilot Chat and Cowork and supports stored and actively open file items.' In the test checklist, replace 'since Microsoft's page does not name Copilot in OneDrive' with 'to validate enforcement in your tenant'. Remove the open question about whether the general Copilot label policy applies; retain the tenant test. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
