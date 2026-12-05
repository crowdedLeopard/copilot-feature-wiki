---
title: "OneDrive on Mac: ask Microsoft 365 Copilot about OneDrive files from Finder"
slug: "m365-copilot-use-copilot-with-onedrive-files-in-finder"
roadmapId: 527839
topic: "m365-copilot"
products: ["OneDrive","Microsoft Copilot (Microsoft 365)"]
summary: "Mac users with a Microsoft 365 Copilot licence can use Copilot in Finder and the OneDrive Activity Center on OneDrive files. Launched; no admin switch for it is documented, so tell licensed Mac users what it does."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's OneDrive Sync release notes say users with a Microsoft 365 Copilot license, or a Microsoft 365 Personal, Family, or Premium subscription, can use Copilot in Finder. No price or meter specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","onedrive","macos","sync-app","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 527839"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=527839"
    kind: "roadmap"
  - title: "OneDrive Sync Release Notes"
    url: "https://learn.microsoft.com/sharepoint/sync-release-notes"
    kind: "learn"
  - title: "Deploy and configure the OneDrive sync app for Mac"
    url: "https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, the requirement the release notes name (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, the requirement the release notes name (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-use-copilot-to-share-with-summary-for-onedrive-files-in-windows","onedrive-m365-copilot-in-onedrive","licensing","sensitivity-labels"]
controls:
  - governs: "Tenant or device switch for Copilot actions in Finder and the OneDrive Activity Center"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026): no OneDrive for Mac .plist key and no Microsoft 365 admin center Copilot setting covers this feature."
  - governs: "Which users hold a Microsoft 365 Copilot licence, the requirement the release notes name"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs the Microsoft 365 Copilot licence as a whole, not Finder alone."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-05"
    note: "New briefing: Copilot in Finder for OneDrive files on Mac, with licence requirement and sync app builds from the OneDrive release notes."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "f19d914ed5a14ebed3e91d19b32262c6"
---

## What's changing

Microsoft 365 Copilot now appears in Finder on Mac, so users can ask Copilot about their OneDrive files without opening them in an app. Microsoft's OneDrive Sync release notes call this **Copilot Actions in Finder and OneDrive Activity Center** and list four things it does: summarise documents, generate FAQs, compare files, and answer questions about files saved in OneDrive.

The feature ships in the OneDrive sync app for Mac. The release notes list it under "New features gradually rolling out" in Production ring build 26.007.0112.0002 (January 30, 2026), and again in Deferred ring build 26.040.0301.0001 (June 1, 2026). They describe it as available to users with a Microsoft 365 Copilot licence ("can now use"); each user then chooses whether to call on Copilot for a file. Microsoft Learn documents no admin setting that turns it on or off at the time of writing (December 2026).

The roadmap item is **Launched**, with a target of December CY2025, released as General Availability for Mac in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The release notes date the first Production ring build that lists it to January 30, 2026, a little after the roadmap target. What this page says about the feature's behaviour rests on those release notes and the roadmap description.

## Why it matters

This is a new place to start a Copilot conversation: the file manager rather than Word, Excel or Copilot Chat. For a tenant that already licenses Microsoft 365 Copilot it adds no cost, but it does add a surface users will meet without being told, and helpdesks will be asked what it is and whether it is safe for sensitive files.

If nobody acts, licensed Mac users can use it as their sync app updates, and the documented lever an administrator holds is the Copilot licence itself. The work is communication and a quick test of how it treats your most sensitive labelled files, not configuration.

## Risk assessment

**Data exposure**
- The release notes describe Copilot in Finder acting on files saved in OneDrive: summaries, FAQs, comparisons and answers. Microsoft describes no reach beyond those files. How sensitivity label exclusions and DLP for Copilot apply on this surface is not described for Finder; see Open questions.

**Security & identity**
- No change described: Microsoft describes no new sign-in, permission or identity for the feature.

**Autonomy & actions**
- The four actions listed produce text for the user. None is described as editing, moving or sharing a file.

**Change & support**
- Microsoft Learn documents no OneDrive for Mac preference and no Microsoft 365 admin center Copilot setting for this feature at the time of writing (December 2026), so it reaches licensed Mac users as their sync app updates. Expect questions from Mac users who see Copilot in Finder for the first time.

## Cost and licensing

**Licence.** The OneDrive Sync release notes say users with a Microsoft 365 Copilot license, or a Microsoft 365 Personal, Family, or Premium subscription, can use Copilot in Finder and the OneDrive Activity Center. In a work tenant that means the Microsoft 365 Copilot licence.

**Meter.** The release notes tie the feature to that licence and describe no other charge. No price or meter specific to this feature is published.

**Indirect costs.** Admin time to tell licensed Mac users about the feature and to answer helpdesk questions.

## Scope

- **Users:** Mac users who hold a Microsoft 365 Copilot licence and run a OneDrive sync app build that includes the feature (Production ring 26.007.0112.0002 or later; Deferred ring 26.040.0301.0001 or later, per the release notes).
- **Platforms:** Mac, per the roadmap record. A separate entry in the release notes covers Copilot actions in File Explorer on Windows.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Release phase:** General Availability, status Launched.
- **Content:** files saved in OneDrive, as the release notes describe it.

## Governance guidance

### Before rollout
- Check which Mac users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses), since the release notes name that licence as the requirement.
- Confirm which OneDrive sync app build your managed Macs run against the builds listed in the OneDrive Sync release notes.

### At rollout
- Tell licensed Mac users that Copilot in Finder and the OneDrive Activity Center can summarise documents, generate FAQs, compare files and answer questions about OneDrive files.
- Test on a managed Mac how Copilot in Finder handles a file carrying your most restrictive sensitivity label before advising users on sensitive files.
- Brief the helpdesk that the feature comes with the sync app and the Copilot licence, and that Microsoft Learn documents no separate admin switch for it.

### After rollout
- Watch the OneDrive Sync release notes and the OneDrive for Mac settings page for a Copilot setting, and add it to your Mac configuration profile if one appears.
- Remove a user's Microsoft 365 Copilot licence (Set-MgUserLicense) only where that user should lose Microsoft 365 Copilot as a whole, not to hide Finder alone.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or device switch for Copilot actions in Finder and the OneDrive Activity Center</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026): no OneDrive for Mac .plist key and no Microsoft 365 admin center Copilot setting covers this feature.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, the requirement the release notes name</strong><br><small>User</small><br><small class="controls__note">Governs the Microsoft 365 Copilot licence as a whole, not Finder alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Microsoft 365 Copilot licence is the gate the release notes name for this feature. Withdrawing it is a decision about the user's Microsoft 365 Copilot access as a whole, not a Finder setting. The OneDrive sync app for Mac is configured through .plist preference keys, and the documented list of keys has no Copilot entry at the time of writing (December 2026); the Copilot settings page in the Microsoft 365 admin center lists no OneDrive or Finder setting either.

## Open questions

- Will Microsoft add a OneDrive for Mac preference key, or a Copilot setting in the Microsoft 365 admin center, to turn off Copilot actions in Finder? Watch the Deploy and configure the OneDrive sync app for Mac page.
- Do DLP policies for Microsoft 365 Copilot and sensitivity label exclusions apply to Copilot actions started from Finder and the OneDrive Activity Center?
- Are prompts and responses from Finder recorded in Microsoft Purview Audit and Copilot usage reports in the same way as other Microsoft 365 Copilot interactions?
- Does the feature cover SharePoint library files synced through the OneDrive sync app, or only files saved in OneDrive?

<!-- rationale
risk: Low. Copilot in Finder works on files saved in OneDrive for users who already hold a Microsoft 365 Copilot licence, and the actions described produce summaries and answers rather than changing or sharing files.
cost: None. The OneDrive release notes tie the feature to the Microsoft 365 Copilot licence and describe no other charge, so tenants pay nothing beyond licences they already hold.
impact: Medium. Mac users who hold a Microsoft 365 Copilot licence see Copilot in Finder and the OneDrive Activity Center once their OneDrive sync app build includes it.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: first paragraph / behaviour: Users can ask about their OneDrive files without opening them in an app. | Found: Searched: 'Copilot Finder OneDrive permissions sign in identity SharePoint files summarize without opening'; '"Copilot" "Finder" "opening"'. Read sync-release-notes; results about Outlook attachments and Windows sharing do not establish the Finder workflow. | Fix: Remove 'without opening them in an app' from the first paragraph of What's changing.
- [unsupported, blocker] Why it matters: first paragraph; rationale: cost / cost: Tenants pay nothing beyond licenses they already hold because the release notes describe no other charge. | Found: Searched: 'Copilot Finder OneDrive Activity Center licensing pricing meter default availability'; '"Copilot" "Finder" "price" "meter"'. Read sync-release-notes, copilot-license-options and pay-as-you-go-meters excerpt; entitlement is stated, an assurance of no other charge is not. | Fix: Replace 'For a tenant that already licenses Microsoft 365 Copilot it adds no cost' with 'For a tenant that already licenses Microsoft 365 Copilot, the release notes name that licence as the entitlement'. Replace the cost rationale with 'None. The feature is available under the Microsoft 365 Copilot licence users already hold; no feature-specific price or meter is published at the time of writing (December 2026).'
- [contradicted, blocker] Risk assessment: Data exposure; Open questions: DLP and sensitivity label exclusions / absence: Whether Copilot DLP and sensitivity-label exclusions apply to these Finder file interactions is not documented. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork and supports the following content: - File items, which are stored and items that are actively open. | Fix: Replace the Data exposure sentence about unconfirmed protection with 'Microsoft documents Copilot DLP sensitivity-label rules for stored and actively open file items; identified items may still appear in citations, but their content is not used in the response (https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about). Finder-specific policy messaging is not described.' Replace the corresponding Open questions bullet with 'How does Finder display existing Copilot DLP restrictions to users?' Add that Microsoft page to sources. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
