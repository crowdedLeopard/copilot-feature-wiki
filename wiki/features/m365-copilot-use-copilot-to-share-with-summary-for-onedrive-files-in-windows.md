---
title: "OneDrive on Windows: share a file with a Copilot summary from File Explorer and the Activity Center"
slug: "m365-copilot-use-copilot-to-share-with-summary-for-onedrive-files-in-windows"
roadmapId: 527840
topic: "m365-copilot"
products: ["OneNote","Microsoft Copilot (Microsoft 365)"]
summary: "Users sharing OneDrive files from File Explorer or the OneDrive Activity Center can have Copilot summarise the file and send the summary with the share. It has launched; review sharing settings and tell licensed users."
status: "launched"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The OneDrive sync release notes tie Copilot in File Explorer and the Activity Center to a Microsoft 365 Copilot licence. Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans."
audiences: ["m365-admin","security","change-adoption"]
tags: ["onedrive","m365-copilot","sharing","sync-app","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 527840"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=527840"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "OneDrive Sync Release Notes"
    url: "https://learn.microsoft.com/sharepoint/sync-release-notes"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "IT Admins - Use OneDrive policies to control sync settings"
    url: "https://learn.microsoft.com/sharepoint/use-group-policy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Turn on AI disclaimers in Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/implement/microsoft-365-ai-disclaimers"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Copilot in File Explorer and the Activity Center needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Copilot in File Explorer and the Activity Center needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Who OneDrive files, and so their share summaries, can be shared with outside the organisation (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Who OneDrive files, and so their share summaries, can be shared with outside the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web","onedrive-m365-copilot-in-onedrive","licensing","guest-access"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence that Copilot in File Explorer and the Activity Center needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs the user's licensed Microsoft Copilot capabilities, not only the share summary."
  - governs: "Switch for the Copilot summary option in the Windows share dialog"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting, OneDrive sync policy or cmdlet parameter for this option is documented at the time of writing (December 2026)."
  - governs: "Who OneDrive files, and so their share summaries, can be shared with outside the organisation"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > External sharing"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -OneDriveSharingCapability Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Set the OneDrive level. It can be more restrictive than SharePoint's, not more permissive. Running the cmdlet needs a SharePoint Online administrator."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-06T23:00:47"
changes:
  - date: "2026-12-05"
    note: "New briefing: launched Copilot share summaries in File Explorer and the OneDrive Activity Center, with licence and sharing controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected licensing (Microsoft 365 E7 or add-on, and purchase without a qualifying subscription), the sensitivity label and audit statements, and set the action to review for this optional feature."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 41
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "267a2cdbad3cea2522fb3feb5b455596"
---

## What's changing

Users can ask Copilot to summarise a OneDrive file while sharing it from Windows, and send that summary with the share. Microsoft's release notes describe it as "a new option in File Explorer and the OneDrive Activity Center" that lets a user summarise a file with Copilot and send the summary within the share dialog, so recipients "get the key points upfront, right in the share notification".

The user starts it: in File Explorer or the OneDrive Activity Center they select a file stored in OneDrive, choose **Share**, then select the option to generate a Copilot summary and send the file with it. Microsoft Learn has no page for this feature beyond the release notes, so what follows about its behaviour rests on those notes and the roadmap description.

The roadmap item (527840) is **Launched**, with a target of January CY2026, for the Current Channel and General Availability on Desktop. The Microsoft 365 Copilot release notes list the feature in the update for March 10 to March 24, 2026, and again on April 7, 2026.

## Why it matters

The share notification now carries text that Copilot wrote from the file's content. That is a new route for a description of a file to leave its author's hands: a recipient reads the key points without opening the file, and an external recipient receives them in the same way. Who a OneDrive file can be shared with is already decided by the organisation's OneDrive sharing level, and that is the control that limits who these summaries reach.

The option is there for licensed users without an administrator turning it on, and each user decides whether to use it on each share. Expect questions from users about what the summary contains and whether to trust it, and from data owners about whether sensitive files can be summarised into a notification.

## Risk assessment

**Data exposure**
- The summary is sent in the share notification, so text drawn from the file reaches every recipient of the share, including guests where OneDrive external sharing allows them. The OneDrive external sharing level (controls table) limits who can be a recipient; Microsoft documents no setting that removes the summary option on its own.
- Microsoft documents that Copilot honours sensitivity labels and encryption during grounding and content generation ([Data protection and auditing for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing)); the Windows release notes do not specify whether a share notification inherits the file's sensitivity label. See Open questions.

**Security & identity**
- No new identity or permission model is described. The user shares a file they can already share; the release notes describe no change to the permissions the share grants.

**Autonomy & actions**
- Copilot acts only when the user selects the summary option, and the user sends the share, according to the release notes' steps.
- The summary is AI-generated and can misstate what the file says; recipients may act on it without opening the file, which is the benefit the release notes claim for it.

**Change & support**
- A new option appears in the File Explorer share dialog and the OneDrive Activity Center for licensed users. Expect help-desk questions about where it appears and why users without a Microsoft 365 Copilot licence do not see Copilot in File Explorer.

## Cost and licensing

**Licence.** The OneDrive sync release notes say "Users with a work or school account and a Microsoft 365 Copilot license can now use Copilot in File Explorer and OneDrive Activity Center" to summarise documents and work with files saved in OneDrive. The release notes entry for this feature names no licence of its own. Microsoft's licence options page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans. Microsoft also permits purchase of Microsoft 365 Copilot without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use Copilot ([What you need to use Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)).

**Meter.** Microsoft publishes no meter, credit rate or separate charge for generating a share summary at the time of writing (December 2026).

**Indirect costs.** Admin time to review OneDrive sharing levels, and communication and support time for licensed users.

**Not yet published.** Whether users with Copilot Chat but no Microsoft 365 Copilot licence get this option.

## Scope

- **Users:** people with a work or school account and a Microsoft 365 Copilot licence, per the OneDrive sync release notes for Copilot in File Explorer and the OneDrive Activity Center.
- **Files:** files stored in OneDrive, shared from File Explorer or the OneDrive Activity Center on Windows.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft's licence options page says Microsoft Copilot "is available as an add-on" in GCC, GCC High and DoD for listed plans.
- **Platform and channel (roadmap record):** Desktop; Current Channel and General Availability.
- **Roles:** licences are assigned in the Microsoft 365 admin center; changing the tenant's OneDrive sharing level with `Set-SPOTenant` needs a SharePoint Online administrator.

## Governance guidance

### Before rollout
- Check the OneDrive external sharing level in the SharePoint admin center (Policies > Sharing) and confirm it matches who should receive Copilot summaries of OneDrive files.
- List which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, since they are the users the sync release notes say get Copilot in File Explorer.
- Decide, with data owners, whether summaries of files with sensitive content may go in share notifications, and set user guidance accordingly.

### At rollout
- Tell licensed users that the File Explorer and Activity Center share dialog can add a Copilot summary, that it is optional, and that they should read it before sending.
- Brief the help desk on where the option appears and why unlicensed users do not see it.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting for this option or a change to its licensing.
- Revisit the OneDrive sharing level if summaries of internal files are reaching external recipients you did not intend.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that Copilot in File Explorer and the Activity Center needs</strong><br><small>User</small><br><small class="controls__note">Governs the user's licensed Microsoft Copilot capabilities, not only the share summary.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Copilot summary option in the Windows share dialog</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting, OneDrive sync policy or cmdlet parameter for this option is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who OneDrive files, and so their share summaries, can be shared with outside the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Set the OneDrive level. It can be more restrictive than SharePoint's, not more permissive. Running the cmdlet needs a SharePoint Online administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -OneDriveSharingCapability Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no tenant, policy or device setting that turns off the Copilot summary option in the Windows share dialog at the time of writing (December 2026). The OneDrive sync app policies list no Copilot policy, and the Copilot settings in the Microsoft 365 admin center list no setting for it. The levers today are indirect: the Microsoft 365 Copilot licence decides who has Copilot in File Explorer, and the OneDrive sharing level decides who can receive a share and its summary. The OneDrive setting can be more restrictive than the SharePoint setting, but not more permissive. Removing a licence removes more than this option.

## Open questions

- Will Microsoft add an admin setting that turns off the Copilot summary in the File Explorer and Activity Center share dialog without removing the Copilot licence? Watch Message center.
- Does the Windows share notification inherit the source file's sensitivity label?
- Do users with Copilot Chat but no Microsoft 365 Copilot licence see the summary option?
- Which AppHost value identifies Windows share-summary interactions in CopilotInteraction audit records? Watch [Audit logs for Copilot and AI applications](https://learn.microsoft.com/purview/audit-copilot).
- Is the summary in the share notification fixed at send time, or does it change if the file or the recipient's access changes?

<!-- rationale
risk: Medium. Copilot-written text about a file's content travels in the share notification to whoever the file is shared with, and Microsoft documents no switch for this option beyond licensing and the existing sharing settings.
cost: Low. The OneDrive sync release notes tie Copilot in File Explorer and the Activity Center to a Microsoft 365 Copilot licence; no separate meter or charge is published for the summary, so the known cost is communication and support time.
impact: Medium. Licensed Copilot users on Windows who share OneDrive files see the new option, and their recipients receive the summaries.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: Users without a Microsoft 365 Copilot licence do not see Copilot in File Explorer or the summary option. | Found: Searched: "File Explorer" "Copilot" "unlicensed"; "share summary" "OneDrive" "Copilot Chat". Read sync notes, Windows summary entries and Copilot requirements; licensed access is stated, but hiding the UI from unlicensed work or school users is not. | Fix: In Change & support, remove 'and why users without a Microsoft 365 Copilot licence do not see Copilot in File Explorer'. Replace the second At rollout bullet with 'Brief the help desk on where the option appears.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The OneDrive sharing level is under SharePoint admin center > Policies > Sharing > External sharing. | Found: In the SharePoint admin center, expand **Policies**, and then select **Sharing**. ... Under **External sharing**, set your sharing level for SharePoint and OneDrive. | Fix: Set controls[2].ui.path and the corresponding rendered path to 'Policies > Sharing > External sharing > OneDrive'. Replace '(Policies > Sharing)' in Before rollout with '(Policies > Sharing > External sharing > OneDrive)'. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
-->
