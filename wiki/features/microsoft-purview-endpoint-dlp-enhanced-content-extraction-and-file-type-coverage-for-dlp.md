---
title: "Microsoft Purview Endpoint DLP: more file types scanned on Mac devices"
slug: "microsoft-purview-endpoint-dlp-enhanced-content-extraction-and-file-type-coverage-for-dlp"
roadmapId: 543714
topic: "governance"
products: ["Microsoft Purview"]
summary: "Endpoint DLP on Mac devices is to scan and classify 100+ file types instead of about 40, matching Exchange, SharePoint and OneDrive. Mac users in Devices-scoped DLP policies may see new matches; review Mac exclusions and rules."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Endpoint Data Loss Prevention (DLP) as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. Nothing specific to this change is published."
audiences: ["security","compliance","change-adoption"]
tags: ["purview","dlp","endpoint-dlp","macos","sensitive-information-types","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap item 543714"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543714"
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
  - title: "Disable Microsoft Purview data loss prevention scanning for some supported files and apply controls"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-disable-scan-supported-files"
    kind: "learn"
  - title: "Set-PolicyConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig"
    kind: "docs"
videos: []
related: ["endpoint-dlp","microsoft-purview-data-loss-prevention-enhanced-content-extraction-and-file-type-coverage","microsoft-purview-compliance-portal-endpoint-data-loss-prevention-optical-character-recogn","endpoint-data-loss-prevention-endpoint-dlp-now-supports-a-pre-curated-list-of-file-extensi","sensitive-information-types"]
controls:
  - governs: "Folders on Mac devices that Endpoint DLP does not monitor or enforce on"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > File path exclusions for Mac"
      docs: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    api: null
    note: "Includes the Include recommended file path exclusions for Mac toggle, which Microsoft says to keep On. Files in excluded locations aren't audited."
  - governs: "File extensions Endpoint DLP does not scan for content"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > Disable classification"
      docs: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    api: null
    note: "Applies to files on the Monitored files list. Another Learn page gives the route Settings > Data Loss Prevention > Endpoint DLP settings > Disable classification."
  - governs: "Whether file activity on onboarded devices is audited without a policy match"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Data loss prevention settings > Endpoint settings > Always audit file activity for devices"
      docs: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    api: null
    note: "Listed as supported on macOS. When on, activity on Word, PowerPoint, Excel, PDF and .csv files is audited even if the device isn't targeted by any policy."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-01-30T00:15:33"
changes:
  - date: "2026-11-30"
    note: "New briefing: wider file type scanning for Endpoint DLP on Mac devices, with the Endpoint settings that decide what Macs scan and audit."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 59
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7260b3a23440cb411182b95577b114c3"
---

## What's changing

Microsoft Purview Endpoint DLP (data loss prevention enforced on onboarded devices) is to scan, classify and protect sensitive content in many more file types on Mac devices. The roadmap item states that coverage on Macs will grow from about 40 file types to more than 100, making endpoint coverage consistent with Exchange, SharePoint and OneDrive.

Microsoft Learn does not describe this release itself, so what follows about the change is the roadmap's description. At the time of writing (November 2026), the [Learn about Endpoint data loss prevention](https://learn.microsoft.com/purview/endpoint-dlp-learn-about) page gives a separate monitored-files table for the latest three major releases of macOS. Unlike the Windows table, it has no Protected Files (PFile) row, and its archive row lists `.zip, .zipx, .rar, .7z, .tar`. The same page says Endpoint DLP fully scans a file for sensitive information types and labels every time it is created or modified; when an already classified file is read, it re-evaluates policies and rules if the DLP configuration has changed, but does not re-extract the text.

Microsoft has not stated whether the wider coverage applies to existing policies on arrival or needs configuration. The roadmap item shows the change as Launched, in General Availability, with a target of January CY2026, for the Worldwide (Standard Multi-Tenant) cloud and the Web platform.

## Why it matters

This narrows a gap between Macs and the rest of the estate: a file type that a DLP rule catches in SharePoint or Exchange could pass unscanned on a Mac. Once more types are classified, the same Devices-location rules reach more Mac files, so expect more policy matches, policy tips and alerts from Mac users, especially where rules warn on or block copy, upload or print.

Microsoft has not stated what happens on arrival. No source says existing rules stay as they are, so plan as if current Mac rules may start matching new file types, and watch alert volumes and help-desk contacts from Mac users.

## Risk assessment

**Data exposure**
- The change is intended to narrow exposure: sensitive content in file types Endpoint DLP did not scan on Macs becomes subject to classification. Files in folders excluded under **File path exclusions for Mac**, including `/System` and the recommended exclusions when that toggle is **On**, are not audited or subject to enforcement whatever their type.

**Security & identity**
- No change: the roadmap describes no new identity, permission or sign-in behaviour.

**Autonomy & actions**
- Rules that block or warn act on more files. A rule tuned against today's Mac file list may begin blocking Mac users on types it never matched before.
- Rules built with **Apply restrictions to only unsupported file extensions** act on files without scanning their content; confirm how they behave once a type becomes scanned on Macs.

**Change & support**
- Expect help-desk contacts from Mac users who meet new policy tips or blocks. The macOS onboarding page notes that **Content is not labeled** works only for doc/docx, xls/xlsx, ppt/pptx and pdf files for Endpoint DLP, so not every newly scanned type is covered by every condition.

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Endpoint Data Loss Prevention (DLP) as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. This change extends Endpoint DLP on Macs, so it comes with that entitlement.

**Meter.** The service description publishes no separate meter or charge for this change.

**Indirect cost.** Admin time to review Devices-location rules and Mac exclusions, and support time for Mac users who meet new blocks. The Endpoint DLP page notes that content scanning may use more CPU and memory on devices for some file types.

## Scope

- **Devices:** onboarded Mac devices running the three latest released major versions of macOS, as the Endpoint DLP page states.
- **Policies:** DLP policies that include the **Devices** location. For a policy to be enforced on an endpoint, both the user and the device must be in its scope.
- **Roles:** the account that creates and deploys DLP policies must be a member of the Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator role group.
- **Limits:** the macOS onboarding page gives the file size limit behind the **Document could not be scanned** condition as 64 MB for non-archive and 256 MB for archive files.
- **Cloud and status:** the roadmap item lists Worldwide (Standard Multi-Tenant); Launched, General Availability, target January CY2026.

## Governance guidance

### Before rollout
- Check **File path exclusions for Mac** in Endpoint settings, including the **Include recommended file path exclusions for Mac** toggle, so you know which Mac folders stay outside DLP.
- Decide whether any file extension should be kept out of content scanning with **Disable classification**, and record why.
- Brief the help desk and Mac users that DLP policy tips may appear on file types that did not trigger them before.

### At rollout
- Test a policy match on an onboarded Mac with a file type absent from the current macOS monitored-files table, and confirm the result in Activity explorer.
- Confirm that **Always audit file activity for devices** is set the way you want, so you know which Mac file activity is logged without a policy match.

### After rollout
- Compare DLP alert and block volumes from Mac devices with the weeks before the change.
- Check the macOS monitored-files table on the Learn page for the updated list and update internal guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Folders on Mac devices that Endpoint DLP does not monitor or enforce on</strong><br><small>Tenant</small><br><small class="controls__note">Includes the Include recommended file path exclusions for Mac toggle, which Microsoft says to keep On. Files in excluded locations aren't audited.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Data loss prevention settings › Endpoint settings › File path exclusions for Mac <a href="https://learn.microsoft.com/purview/dlp-configure-endpoint-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>File extensions Endpoint DLP does not scan for content</strong><br><small>Tenant</small><br><small class="controls__note">Applies to files on the Monitored files list. Another Learn page gives the route Settings &gt; Data Loss Prevention &gt; Endpoint DLP settings &gt; Disable classification.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Data loss prevention settings › Endpoint settings › Disable classification <a href="https://learn.microsoft.com/purview/dlp-configure-endpoint-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether file activity on onboarded devices is audited without a policy match</strong><br><small>Tenant</small><br><small class="controls__note">Listed as supported on macOS. When on, activity on Word, PowerPoint, Excel, PDF and .csv files is audited even if the device isn't targeted by any policy.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Data loss prevention settings › Endpoint settings › Always audit file activity for devices <a href="https://learn.microsoft.com/purview/endpoint-dlp-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These are existing Endpoint settings that decide what Endpoint DLP scans and logs; none is specific to the Mac file type expansion. The settings page says they apply to all DLP policies for devices. The Endpoint DLP support table lists **File path exclusions for Mac** and **Always audit file activity for devices** as supported on macOS; it does not list **Disable classification**.

The [Set-PolicyConfig](https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig) reference documents an **EndpointDlpGlobalSettings** parameter whose example values include `PathExclusion` with Windows paths; at the time of writing (November 2026) it gives no value for Mac path exclusions, **Disable classification** or **Always audit file activity for devices**. Creating and deploying the DLP policies these settings feed needs one of the role groups listed under Scope.

## Open questions

- Does the wider Mac file type coverage apply to existing Devices-location policies on arrival, or does it need a setting or a minimum client version? Watch the Learn Endpoint DLP page and Message center.
- When will the macOS monitored-files table on Learn show the 100+ file types the roadmap describes?
- Are existing Mac files of newly supported types classified when next read, or only when created or modified?
- Does **Disable classification** apply to Mac devices, and can it be scripted through Set-PolicyConfig?

<!-- rationale
risk: Medium. Existing DLP rules for devices may start matching, warning on or blocking Mac file types they did not scan before; the Endpoint settings exclusions cover this but need review.
cost: Low. Endpoint DLP is included in Microsoft 365 E5/A5/G5 and the other plans the Purview service description lists; no charge for this change is published, so the cost is admin time tuning rules.
impact: Medium. Mac users covered by a DLP policy that includes the Devices location notice, through new policy tips, warnings or blocks on file types that were not scanned before.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Devices; What's changing / availability: The Endpoint DLP page supports Mac devices running the three latest released major versions of macOS. | Found: Endpoint data loss prevention (Endpoint DLP) extends the activity monitoring and protection capabilities of DLP to Windows 10/11, macOS (the three latest released major versions) devices | Fix: Append to Scope's Devices bullet: 'The cited Purview service description instead describes macOS as Catalina 10.15 and higher; the Endpoint DLP page gives the narrower three-latest-major-versions requirement.' The conflicting source is https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description. | Source: https://learn.microsoft.com/purview/endpoint-dlp-learn-about
- [supported, minor] controls[1].governs and note; rendered controls table; Governance guidance / behaviour: Disable classification excludes selected extensions on the Monitored files list from content scanning. | Found: For files that are on the Monitored files list, you can disable classification through this setting. When you add a file extension to this setting, Endpoint DLP doesn't scan content in files with this extension. | Fix: Append to controls[1].note and the corresponding rendered table note: 'The cited disable-scanning scenario is marked preview.' https://learn.microsoft.com/purview/dlp-create-policy-disable-scan-supported-files states: 'Disable scanning for some supported files and apply controls is in preview.' | Source: https://learn.microsoft.com/purview/dlp-configure-endpoint-settings
-->
