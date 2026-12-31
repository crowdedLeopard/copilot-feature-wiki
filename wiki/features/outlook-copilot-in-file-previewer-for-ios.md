---
title: "Outlook for iOS: Copilot button in the file previewer for summaries and answers about attachments"
slug: "outlook-copilot-in-file-previewer-for-ios"
roadmapId: 560340
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS adds a Copilot button to the file previewer so users can get summaries and answers about the file they are looking at. Rolling out. No previewer-specific switch is documented; existing Copilot controls are the levers."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft's Copilot requirements page says licensed Microsoft Copilot capabilities need a Microsoft Copilot licence and Copilot Chat needs none for eligible users. Which of the two the previewer button belongs to is not yet published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["outlook","ios","mobile","copilot-chat","m365-copilot","sensitivity-labels","dlp","auditing"]
sources:
  - title: "Microsoft 365 Roadmap item 560340"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560340"
    kind: "roadmap"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
videos: []
related: ["outlook-summarize-email-with-copilot-chat-in-outlook","outlook-chat-for-outlook-ios-and-android","outlook-improved-pdf-preview-on-ios","sensitivity-labels","auditing"]
controls:
  - governs: "Whether the Copilot app, and so Copilot Chat in Outlook mobile, is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Covers Copilot Chat in Outlook across web, desktop and mobile; Microsoft has not said whether the previewer button is part of this app."
  - governs: "Which users can install and use the Copilot app themselves in Outlook and the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Does not affect admin-deployed apps. CoPilot app settings apply to both Microsoft Copilot and Copilot Chat."
  - governs: "Whether Copilot can use the content of files and emails with chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The rule uses the Content contains > Sensitivity labels condition. Tenant needs E5. Applies to Microsoft 365 Copilot and Copilot Chat; labelled items can still appear in citations."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Logged under Audit (Standard). The AppHost value Outlook covers Copilot in Outlook desktop, web or mobile."
  - governs: "Switch for the Copilot button in the Outlook for iOS file previewer specifically"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no previewer-specific admin setting or app configuration key at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-10"
    note: "New briefing: Copilot button in the Outlook for iOS file previewer, rolling out; Copilot-wide block, DLP label and audit controls, with no previewer-specific switch documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 52 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 59 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 61 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 58
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "36e4ee4d0864690aec830b0993d2a9ac"
---

## What's changing

Outlook for iOS gets a Copilot button inside the file previewer. According to the roadmap item, users tap it while previewing a file to get suggestions, summaries and answers about the document without leaving the previewer, which Microsoft positions as quick help with attachments.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the button appears for every user on arrival, which file types it supports, or whether it needs a Microsoft Copilot licence. The [Outlook mobile release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile) do not mention it at the time of writing (December 2026).

The roadmap item is **Rolling out**, with a target of **May CY2026**, release phase General Availability, for iOS in the Worldwide (Standard Multi-Tenant) cloud. The record was last modified on 9 June 2026.

## Why it matters

Attachments are where much of an organisation's sensitive content arrives, including files from outside senders. This button puts Copilot one tap away from every file a user previews on an iPhone or iPad, so the content of attachments becomes Copilot input far more often than when users had to open Copilot Chat and point it at a file.

Microsoft has not stated what happens on arrival, and the roadmap item is already rolling out. Tenants that have blocked the Copilot app in Integrated Apps, or that rely on Purview DLP label rules to keep labelled content out of Copilot, should check on a test device that those controls reach the previewer, because no source yet says how they apply to this button.

## Risk assessment

**Data exposure**
- The roadmap describes Copilot answering questions about the file being previewed, so attachment content, including files from external senders, can feed Copilot responses from one tap.
- A Purview DLP rule on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with the **Content contains** > **Sensitivity labels** condition stops Copilot using the content of labelled items; it covers stored files, files that are actively open, and emails sent on or after January 1, 2025. Labelled items can still appear in citations ([DLP for Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about)).

**Security & identity**
- No change described: the roadmap item names no new permission, account or sign-in step.

**Autonomy & actions**
- The roadmap describes suggestions, summaries and answers only; it describes no action Copilot takes on the file or the mailbox.

**Change & support**
- A new button appears in a screen users already know. Expect questions about whether it needs a Copilot licence and whether it is approved for confidential attachments, until Microsoft publishes which Copilot tier it belongs to.

## Cost and licensing

- **Licence:** Microsoft's [Copilot requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) states that a Microsoft Copilot licence is required for licensed Microsoft Copilot capabilities, and that a Microsoft Copilot licence isn't required for Copilot Chat. Microsoft has not published which of these the previewer button belongs to.
- **Meter:** no meter is documented for this feature at the time of writing.
- **Audit:** Copilot interactions are logged as part of Audit (Standard), and the [audit page](https://learn.microsoft.com/purview/audit-copilot) states that pay-as-you-go billing doesn't apply to Microsoft applications.
- **Indirect cost:** the DLP **Sensitivity labels** condition for the Copilot location needs an E5 licence on the tenant ([DLP for Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about)). Admin time goes on testing the button against existing controls and briefing iOS users.

## Scope

- **Users:** Outlook for iOS users, per the roadmap item. Licence requirements are not yet published.
- **Platforms:** iOS, as the record lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Rollout:** Rolling out, target May CY2026, General Availability.
- **Roles:** the Integrated Apps steps start by signing in to the Microsoft 365 admin center as a Global Administrator. A DLP policy for the Copilot location can be created by the roles the [DLP for Copilot page](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about) lists, including Microsoft Entra AI Admin and Purview Compliance Administrator.

## Governance guidance

### Before rollout
- Decide whether Copilot Chat in Outlook should stay available to iOS users; if not, block the CoPilot app in Integrated Apps, knowing that the block also covers the Microsoft Copilot app, Outlook on other platforms and Copilot Chat on the web.
- Restrict who can install the CoPilot app with **Specific users/group in the organization can install** if only some groups should use Copilot Chat in Outlook.
- Choose the sensitivity labels whose content Copilot should not use and, where the tenant has E5, create a DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with the **Sensitivity labels** condition.

### At rollout
- Test the previewer on iOS devices for a user with a Microsoft Copilot licence and one without, and record whether the button appears and what it answers.
- Preview an attachment carrying a label covered by the DLP rule and confirm whether Copilot uses its content.
- Tell iOS users that the **Connected experiences that analyze your content** privacy control in Outlook's Settings > Privacy also disables Copilot features.

### After rollout
- Search the audit log for **CopilotInteraction** operations and review records whose AppHost is Outlook.
- Watch the Outlook mobile release notes and Message center for an admin setting specific to the previewer button.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, and so Copilot Chat in Outlook mobile, is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. Covers Copilot Chat in Outlook across web, desktop and mobile; Microsoft has not said whether the previewer button is part of this app.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can install and use the Copilot app themselves in Outlook and the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Global Administrator. Does not affect admin-deployed apps. CoPilot app settings apply to both Microsoft Copilot and Copilot Chat.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot can use the content of files and emails with chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">The rule uses the Content contains &gt; Sensitivity labels condition. Tenant needs E5. Applies to Microsoft 365 Copilot and Copilot Chat; labelled items can still appear in citations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Logged under Audit (Standard). The AppHost value Outlook covers Copilot in Outlook desktop, web or mobile.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Copilot button in the Outlook for iOS file previewer specifically</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no previewer-specific admin setting or app configuration key at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **No previewer-specific switch.** Microsoft Learn documents no admin setting or Intune app configuration key for the Copilot button in the Outlook for iOS previewer at the time of writing (December 2026). The rows above are Copilot-wide controls; Microsoft has not said how each applies to this button.
- **Block versus availability.** Blocking the CoPilot app overrides earlier deployments and user installations. The [Integrated Apps page](https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365) says the block applies in the Microsoft Copilot application and Outlook, while [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat#block-users-from-using-copilot-chat) says it covers the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, including for licensed users. The two pages differ on Teams.
- **DLP licence.** Selecting sensitivity labels in a rule for the Copilot location needs an E5 licence on the tenant.
- **User-side control.** The Outlook mobile release notes state that the **Connected experiences that analyze your content** privacy control, in the app's Settings > Privacy, also disables Copilot features. It is a per-user choice, not an admin setting.

## Open questions

- Is the previewer button part of Copilot Chat (managed through the CoPilot app in Integrated Apps) or a licensed Microsoft Copilot capability, and do unlicensed users see it? Watch the Outlook mobile release notes and the Copilot requirements page.
- Does blocking the CoPilot app in Integrated Apps remove the button from the previewer? Watch Manage Copilot Chat on Microsoft Learn.
- Does a DLP sensitivity-label rule for the Copilot location evaluate an attachment's own label when the file is opened in the previewer, and which file types does the button support? Watch the DLP for Copilot page.
- Is the button on by default, and will Microsoft add an Intune app configuration key for it? Watch Message center and the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Medium. One tap lets users ask Copilot about any attachment they preview, including files from outside the organisation. The Integrated Apps block and Purview DLP label rules cover Copilot in Outlook, but Microsoft has not said how they act on this button.
cost: Low. The only cost the sources show is admin time. Whether the button needs a Microsoft Copilot licence or comes with Copilot Chat is not yet published.
impact: Medium. Outlook for iOS users who preview attachments see a new Copilot button. The roadmap item names iOS only.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; rationale: risk / behaviour: The button lets users ask Copilot about every file or any attachment they preview. | Found: Searched: Outlook iOS Copilot file previewer 560340 license default supported file types disable Intune configuration; "Outlook" "Copilot" "file previewer". Read roadmap; searched mobile and current Copilot notes. No source establishes support for every previewable file. | Fix: In Why it matters, replace 'every file a user previews on an iPhone or iPad' with 'files previewed in Outlook for iOS'. In the risk rationale, replace 'any attachment they preview' with 'attachments in the previewer'.
- [unsupported, major] Why it matters / behaviour: Previously, Outlook for iOS users had to open Copilot Chat and point it at a file. | Found: Searched: Outlook iOS Copilot attachments previously open Copilot Chat summarize file. Read 2025 release-note passages; searched current Copilot and mobile notes. A OneDrive previewer entry gives that history for OneDrive, not Outlook for iOS. | Fix: Remove 'than when users had to open Copilot Chat and point it at a file' from Why it matters.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The DLP label-control route is Purview > Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The printed route reaches the policy location but stops before its label condition. Extend controls[2].ui.path and the corresponding table path to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels', retaining the existing docs URL. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: Every control the governance checklist tells readers to use is represented in the controls table. | Found: Checklist: 'Tell iOS users that the Connected experiences that analyze your content privacy control ... also disables Copilot features.' Table: app block, app availability, DLP, audit, previewer switch; no user privacy-control row. | Fix: Remove the 'Tell iOS users' bullet from Governance guidance > At rollout. Retain the documented user-side privacy control in the Governance controls prose; do not add a row.
-->
