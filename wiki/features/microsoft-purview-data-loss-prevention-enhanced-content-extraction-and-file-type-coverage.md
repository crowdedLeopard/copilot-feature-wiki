---
title: "Microsoft Purview Endpoint DLP: more file types, metadata and PDF form scanning on Mac devices"
slug: "microsoft-purview-data-loss-prevention-enhanced-content-extraction-and-file-type-coverage"
roadmapId: 558289
topic: "governance"
products: ["Microsoft Purview"]
summary: "Endpoint DLP on Mac devices is planned to scan 100+ file types instead of about 40, plus metadata, PDF forms and labels on protected files. Expect more policy matches on Macs; review device rules and exclusions."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Endpoint DLP as included in Microsoft 365 E5/A5/G5, the Microsoft Purview Suite plans and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. Nothing specific to the Mac file type expansion is published."
audiences: ["security","compliance","change-adoption"]
tags: ["purview","dlp","endpoint-dlp","macos","sensitivity-labels","sensitive-information-types","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 558289"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558289"
    kind: "roadmap"
  - title: "Learn about Endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    kind: "learn"
  - title: "Configure endpoint data loss prevention settings"
    url: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    kind: "learn"
  - title: "Onboard macOS devices into Microsoft 365 overview"
    url: "https://learn.microsoft.com/purview/device-onboarding-macos-overview"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Create and deploy data loss prevention policies"
    url: "https://learn.microsoft.com/purview/dlp-create-deploy-policy"
    kind: "learn"
  - title: "Create a DLP policy that uses device scoping"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping"
    kind: "learn"
  - title: "Set-PolicyConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig"
    kind: "docs"
  - title: "Disable Microsoft Purview data loss prevention scanning for some supported files and apply controls"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-disable-scan-supported-files"
    kind: "learn"
videos: []
related: ["endpoint-dlp","microsoft-purview-compliance-portal-endpoint-data-loss-prevention-optical-character-recogn","microsoft-purview-data-loss-prevention-endpoint-dlp-now-detects-sensitivity-labels-on-file","sensitive-information-types","sensitivity-labels"]
controls:
  - governs: "Folders on Mac devices that Endpoint DLP does not monitor or enforce on"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > File path exclusions for Mac"
      docs: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    api: null
    note: "Includes the Include recommended file path exclusions for Mac toggle, which Microsoft recommends leaving On. Files in excluded locations aren't audited or enforced."
  - governs: "File extensions Endpoint DLP does not scan for content"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > Disable classification"
      docs: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    api: null
    note: "For files on the Monitored files list, Endpoint DLP doesn't scan content in the configured extensions or perform policy evaluation based on their content."
  - governs: "Whether file activity on onboarded devices is audited without a policy match"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > Always audit file activity for devices"
      docs: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    api: null
    note: "Listed as supported on macOS. On by default for Office, PDF and CSV files on onboarded devices."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-31T23:15:47"
changes:
  - date: "2026-11-29"
    note: "New briefing: Mac file type expansion for Endpoint DLP, with the Endpoint settings that decide what Macs scan and audit, and the gap between the roadmap and Learn's macOS file list."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 61 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected how Endpoint DLP re-evaluates already classified files, the policy-scope note, the Data exposure bullet and the Disable classification note; removed three checklist steps with no matching control."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "e54f1a2168dacdb79af2eec7a110a877"
---

## What's changing

Microsoft Purview Endpoint DLP (data loss prevention enforced on onboarded devices) is to scan and classify many more file types on Mac devices. The roadmap item states that coverage on Macs will grow from about 40 file types to more than 100, making endpoint coverage consistent with Exchange, SharePoint and OneDrive. It also lists three further enhancements: detecting the sensitivity label on protected files (pfile), detecting sensitive content in file metadata, and detecting sensitive content in PDF forms.

Microsoft Learn has not caught up with the roadmap. At the time of writing (November 2026), the [Learn about Endpoint data loss prevention](https://learn.microsoft.com/purview/endpoint-dlp-learn-about) page still gives a shorter monitored-file list for macOS than for Windows, and only the Windows list has a Protected Files (PFile) row. Learn does not yet describe metadata or PDF form scanning on Macs. What follows about the new behaviour is therefore the roadmap's description.

The page does describe when Endpoint DLP classifies a file: every time a file is created or modified it is fully scanned for sensitive information types and labels, and when an already classified file is read, Endpoint DLP checks for changes to policies, rules or sensitive information types; if the DLP configuration has changed, it re-evaluates policies and rules without re-extracting text. Microsoft has not stated whether the expansion is on for every tenant on arrival.

The roadmap item shows the feature as Launched, in General Availability, with a target of March CY2026. It lists the GCC, GCC High and DoD clouds and the Web platform.

## Why it matters

This closes a gap between Macs and the rest of the estate: a file type that a DLP rule catches in SharePoint or on a Windows device could pass unscanned on a Mac. Once more types are classified, the same Devices-location rules that apply today reach more Mac files, so expect more policy matches, policy tips and alerts from Mac users, especially for rules that block or warn on copy, upload or print.

Microsoft has not stated whether the wider coverage applies on arrival or needs configuration. No source says existing rules stay as they are, so plan as if your current Mac rules will start matching new file types, and check alert volumes and user reports from Macs after the change.

## Risk assessment

**Data exposure**
- The change is intended to narrow exposure: the roadmap describes wider Mac file type coverage and enhancements for detecting sensitive content in metadata and PDF forms.
- Files in folders excluded under **File path exclusions for Mac**, including the recommended exclusions that are on by default, remain outside DLP monitoring whatever their type.

**Security & identity**
- No change: the roadmap describes no new identity, permission or sign-in behaviour.

**Autonomy & actions**
- Existing rules that block or warn act on more files. A rule written with Windows file types in mind may begin blocking Mac users on types it never saw before.
- Rules that use **Apply restrictions to only unsupported file extensions** apply to files Endpoint DLP does not scan; confirm how those rules behave once a type becomes scanned on Macs.

**Change & support**
- Expect help-desk contacts from Mac users who meet new policy tips or blocks. The macOS onboarding page notes that **Content is not labeled** works only for doc/docx, xls/xlsx, ppt/pptx and pdf files, so not every new type is covered by every condition.

## Cost and licensing

The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Endpoint Data Loss Prevention as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. The Mac file type expansion is a change within Endpoint DLP, so it comes with that entitlement.

No meter or charge specific to this change is published. The indirect cost is admin time: reviewing Devices-location rules, exclusions and alert volumes for Macs, and supporting users who meet new blocks.

## Scope

- **Devices:** onboarded Mac devices. Learn states Endpoint DLP supports the three latest released major versions of macOS.
- **Policies:** DLP policies that include the **Devices** location. Learn states both the user and the device must be in the policy scope for a policy to be enforced on an endpoint.
- **Roles:** creating and deploying DLP policies needs membership of one of the Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator role groups.
- **Clouds:** the roadmap item lists GCC, GCC High and DoD.
- **Limits on macOS:** the **Document could not be scanned** condition covers files over the size limit, which the macOS onboarding page gives as 64 MB for non-archive and 256 MB for archive files.
- **Status:** Launched, General Availability, target March CY2026.

## Governance guidance

### Before rollout
- Check **File path exclusions for Mac** in Endpoint settings so you know which Mac folders stay outside scanning.
- Decide whether any newly scanned extension should be kept out of classification with **Disable classification**, and record why.
- Brief the help desk and Mac users that DLP policy tips may appear on file types that did not trigger them before.

### At rollout
- Test a policy match on an onboarded Mac with a file type from the Windows monitored list that is missing from the macOS list, such as a .gz archive, and confirm the result in Activity explorer.
- Test a PDF form and a protected (pfile) file carrying a sensitivity label on a Mac, and confirm whether the rule matches.

### After rollout
- Compare DLP alert and block volumes from Mac devices with the weeks before the change.
- Check the Learn monitored-files list for macOS for the updated file types and update internal guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Folders on Mac devices that Endpoint DLP does not monitor or enforce on</strong><br><small>Tenant</small><br><small class="controls__note">Includes the Include recommended file path exclusions for Mac toggle, which Microsoft recommends leaving On. Files in excluded locations aren't audited or enforced.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Data loss prevention settings › Endpoint settings › File path exclusions for Mac <a href="https://learn.microsoft.com/purview/dlp-configure-endpoint-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>File extensions Endpoint DLP does not scan for content</strong><br><small>Tenant</small><br><small class="controls__note">For files on the Monitored files list, Endpoint DLP doesn't scan content in the configured extensions or perform policy evaluation based on their content.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Data loss prevention settings › Endpoint settings › Disable classification <a href="https://learn.microsoft.com/purview/dlp-configure-endpoint-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether file activity on onboarded devices is audited without a policy match</strong><br><small>Tenant</small><br><small class="controls__note">Listed as supported on macOS. On by default for Office, PDF and CSV files on onboarded devices.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Data loss prevention settings › Endpoint settings › Always audit file activity for devices <a href="https://learn.microsoft.com/purview/endpoint-dlp-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These are the existing Endpoint settings that decide what Endpoint DLP scans and logs; none is specific to the Mac expansion. They are central settings that apply to all DLP policies for devices. The [Set-PolicyConfig](https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig) reference documents an **EndpointDlpGlobalSettings** parameter whose example values include `PathExclusion` with Windows paths; it gives no value for macOS path exclusions, **Disable classification** or **Always audit file activity for devices** at the time of writing (November 2026). The support table on the Endpoint DLP page lists **File path exclusions for Mac** and **Always audit file activity for devices** as supported on macOS; it does not list **Disable classification** for either platform. For a DLP policy to be enforced on a Mac endpoint, both the user and the device must be included in the policy scope.

## Open questions

- Does the wider Mac file type coverage apply to existing Devices-location policies on arrival, or does it need a setting or a minimum Endpoint DLP client version? Watch the Learn monitored-files page and Message center.
- When will the macOS list on the Learn page show the 100+ file types and the Protected Files (PFile) row?
- Are Mac files of newly supported types that were never classified scanned when they are next read, or only when created or modified?
- Can **Disable classification** be scripted?
- How are metadata and PDF form matches shown in Activity explorer and alerts?

<!-- rationale
risk: Medium. Existing Devices-location DLP rules may start matching file types on Macs that they did not scan before, so blocks, warnings and alerts can rise; the Endpoint settings exclusions cover it but need review.
cost: Low. Endpoint DLP is included in Microsoft 365 E5/A5/G5 and the Purview suites the service description lists; no charge specific to this change is published, so the cost is admin time tuning rules.
impact: Medium. Mac users covered by a Devices-location DLP policy are the ones who notice, through new policy tips or blocked actions on file types that were not scanned before.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Disable classification is at Microsoft Purview portal > Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > Disable classification. | Found: from the Microsoft Purview portal, go to Data loss prevention > Overview > Data loss prevention settings > Endpoint settings. ... Disable classification | Fix: Keep the path. Add to controls[1].note: 'The disable-scanning scenario also documents Settings > Data Loss Prevention > Endpoint DLP settings > Disable classification (https://learn.microsoft.com/purview/dlp-create-policy-disable-scan-supported-files).' The cited Microsoft pages give different routes. | Source: https://learn.microsoft.com/purview/dlp-configure-endpoint-settings
- [supported, minor] controls[1].note; Governance guidance: Before rollout / behaviour: Disable classification excludes configured extensions on the Monitored files list from content scanning. | Found: For files that are on the Monitored files list, you can disable classification through this setting. When you add a file extension to this setting, Endpoint DLP doesn't scan content in files with this extension. | Fix: Add to controls[1].note: 'The disable-scanning-and-controls scenario is documented as preview (https://learn.microsoft.com/purview/dlp-create-policy-disable-scan-supported-files).' That page states: 'Disable scanning for some supported files and apply controls is in preview.' | Source: https://learn.microsoft.com/purview/dlp-configure-endpoint-settings
- [contradicted, minor] Governance guidance: At rollout and After rollout / consistency: The checklist requires Activity explorer verification and alert/block-volume checks but the controls table has no corresponding monitoring rows. | Found: confirm the result in Activity explorer; Compare DLP alert and block volumes from Mac devices ... Controls table: Mac path exclusions; Disable classification; Always audit file activity for devices. | Fix: The Activity explorer verification and alert/block-volume comparison have no matching monitoring-control row. Remove 'and confirm the result in Activity explorer' from the first At rollout bullet and remove the first After rollout bullet; do not add a control row.
-->
