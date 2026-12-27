---
title: "Microsoft Purview Endpoint DLP: automatic spacing of Thai keywords in sensitive information types on devices (Worldwide, GCC, GCC High, DoD)"
slug: "microsoft-purview-compliance-portal-information-protection-enhanced-classification-365059"
roadmapId: 365059
topic: "governance"
products: ["Microsoft Purview"]
summary: "The roadmap states Purview now adds spaces automatically to Thai keywords in sensitive information types when classifying on endpoint devices, in Worldwide and US Government clouds. Admins should re-test Thai SITs used by Endpoint DLP."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: "September CY2025"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Endpoint DLP, which the Microsoft Purview service description lists as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. No licence specific to Thai spacing is published."
audiences: ["compliance","security","change-adoption"]
tags: ["purview","endpoint-dlp","dlp","sensitive-information-types","classifiers","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 365059"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=365059"
    kind: "roadmap"
  - title: "Create custom sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type"
    kind: "learn"
  - title: "Get started with endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-getting-started"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Thai population identification code"
    url: "https://learn.microsoft.com/purview/sit-defn-thai-population-identification-code"
    kind: "learn"
  - title: "Configure endpoint data loss prevention settings"
    url: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    kind: "learn"
  - title: "New-DlpSensitiveInformationTypeRulePackage"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpsensitiveinformationtyperulepackage"
    kind: "learn"
  - title: "Modify a custom sensitive information type using PowerShell"
    url: "https://learn.microsoft.com/purview/sit-modify-a-custom-sensitive-information-type-in-powershell"
    kind: "learn"
  - title: "Set-DlpSensitiveInformationTypeRulePackage"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpsensitiveinformationtyperulepackage"
    kind: "learn"
  - title: "Learn about sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about"
    kind: "learn"
  - title: "Learn about Endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    kind: "learn"
  - title: "Which Thai keywords a custom sensitive information type matches (keyword list) (PowerShell)"
    url: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell"
    kind: "learn"
  - title: "Testing how a sensitive information type matches Thai sample content (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/sit-test-a-sit"
    kind: "learn"
  - title: "Testing how a sensitive information type matches Thai sample content (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/test-dataclassification"
    kind: "learn"
videos: []
related: ["sensitive-information-types","endpoint-dlp","classifiers","microsoft-purview-information-protection-improved-sensitive-information-types"]
controls:
  - governs: "Tenant switch to turn automatic Thai keyword spacing on devices on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap describes the spacing as automatic. Microsoft Learn documents no setting for it at the time of writing (November 2026)."
  - governs: "Which Thai keywords a custom sensitive information type matches (keyword list)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Classifiers > Sensitive info types > Create sensitive info type > Create pattern > Primary element > Keyword list"
      docs: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type"
    api:
      kind: "powershell"
      call: "New-DlpSensitiveInformationTypeRulePackage -FileData ([System.IO.File]::ReadAllBytes('PathToUnicodeXMLFile'))"
      docs: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell"
    note: "Existing control for SIT keywords; it does not switch the spacing. The Unicode XML rule package holds the keywords. Creates a new rule package; updating an existing package uses Set-DlpSensitiveInformationTypeRulePackage."
  - governs: "Testing how a sensitive information type matches Thai sample content"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Classifiers > Sensitive info types > sensitive information type > Test"
      docs: "https://learn.microsoft.com/purview/sit-test-a-sit"
    api:
      kind: "powershell"
      call: "Test-DataClassification -TextToClassify <text>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/test-dataclassification"
    note: "Returns results only. The portal test supports unencrypted files, one at a time, and needs a listed Purview role group and an Exchange Online role."
confidence: "low"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-05T00:15:27"
changes:
  - date: "2026-11-30"
    note: "New briefing: automatic spacing of Thai keywords in sensitive information types on endpoint devices, launched with a target of October CY2025."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the rule-package update command to Set-DlpSensitiveInformationTypeRulePackage, narrowed the Endpoint DLP scoping prerequisite, and added supporting Learn sources."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 65
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "419aba926fbd3f4f4b6d786e2ad9fd23"
---

## What's changing

Microsoft Purview classification on endpoint devices now adds spaces automatically between Thai keywords in sensitive information types (SITs, the patterns Purview uses to recognise sensitive data). Thai is written without spaces between words. The roadmap item says classification relied on administrators adding the right keywords when creating a SIT, and that with this feature spaces will be added automatically in keywords, which Microsoft says gives higher match accuracy on endpoints.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The Learn page on creating custom SITs documents a comparable behaviour for double-byte languages (Purview adds a space between each word in Chinese, Japanese and Korean, and removes punctuation), but at the time of writing (November 2026) it does not mention Thai. Whether the spacing also applies to built-in SITs that carry Thai keywords, such as **Thai population identification code**, is not stated.

The roadmap item is **Launched**, with a preview date of September CY2025 and a target date of October CY2025, and lists both General Availability and Preview as release phases. It covers the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds, with Web as the platform. Microsoft lists the same Thai support for Exchange Online, Teams, SharePoint and OneDrive under a separate roadmap item, 366697, which lists the Worldwide cloud only; see [the briefing for that item](/features/microsoft-purview-compliance-portal-information-protection-enhanced-classification-support/).

## Why it matters

The roadmap describes the spacing as automatic, so it is already part of how Thai keywords are evaluated on onboarded devices, and Microsoft Learn documents no switch for it. For organisations that write in Thai, Endpoint DLP policies built on Thai keyword SITs should now catch more of what they were written to catch when users copy, print or upload files on their devices.

The other side is that detection changed under policies nobody edited. A Thai keyword SIT that was padded with spelling variants to work around unspaced text may now match more often, and an Endpoint DLP rule that warns or blocks will act on those matches. Expect more Thai-language policy tips and alerts from devices rather than a new exposure, and re-test before users or the service desk find the difference first.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a change to how keywords are matched, not to which files or devices are scanned.

**Security & identity**
- No change: the roadmap item describes no new identity, permission or role.

**Autonomy & actions**
- Better matching means Endpoint DLP rules that use Thai keyword SITs can take their configured action on more items on devices. The roadmap describes no new policy actions. Use the SIT **Test** option or `Test-DataClassification` (controls table) to see what a Thai SIT now matches.

**Change & support**
- Keyword variants written to cope with unspaced Thai may now be redundant or add duplicate matches; Microsoft Learn gives no guidance on whether to remove them.
- Thai-language users may see device policy tips or blocked actions they did not see before, and the service desk needs to know why.

## Cost and licensing

Thai spacing is part of classification on devices, so it comes with Endpoint DLP. The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Endpoint Data Loss Prevention as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance.

The service description publishes no separate licence, meter or charge for Thai keyword spacing. The indirect cost is admin time to re-test Thai SITs and to watch Endpoint DLP alert volumes from Thai-language users.

## Scope

- **Location:** endpoint devices, as the roadmap item says. The [Endpoint DLP getting-started page](https://learn.microsoft.com/purview/endpoint-dlp-getting-started) says Endpoint DLP monitors onboarded Windows 10, Windows 11 and macOS devices; which of these get Thai spacing is not stated.
- **Content:** Thai keywords in sensitive information types. Microsoft has not stated whether keyword dictionaries or built-in SITs are included.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Platform:** Web, per the roadmap record.
- **Prerequisite:** devices must be onboarded to Purview; for a DLP policy to be enforced on an endpoint, both the user and the device must be included in the policy scope ([Learn about Endpoint data loss prevention](https://learn.microsoft.com/purview/endpoint-dlp-learn-about)).
- **Not covered here:** Exchange Online, Teams, SharePoint and OneDrive, which roadmap item 366697 covers.

## Governance guidance

### Before rollout
- Take stock of custom SITs with Thai keywords in Microsoft Purview portal > Information Protection > Classifiers > Sensitive info types, and note which carry spelling variants added to work around unspaced text.
- Prepare a matching and a non-matching Thai sample file for each of those SITs so the same test can be repeated later.
- Brief the service desk that Thai-language users on onboarded devices may see new Endpoint DLP policy tips or blocks.

### At rollout
- Run the **Test** option on each Thai SIT with both sample files and record the match results; the test supports unencrypted files, one at a time.
- Run `Test-DataClassification -TextToClassify` with Thai sample text to compare counts and confidence for the same SITs.

### After rollout
- Remove keyword variants that the test shows are now redundant, by editing the SIT in the portal or importing the edited XML into its existing rule package with `Set-DlpSensitiveInformationTypeRulePackage -FileData ([System.IO.File]::ReadAllBytes('PathToUnicodeXMLFile'))` ([Modify a custom sensitive information type using PowerShell](https://learn.microsoft.com/purview/sit-modify-a-custom-sensitive-information-type-in-powershell)).
- Re-run the SIT tests after any change to a Thai SIT before it is used in an Endpoint DLP policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant switch to turn automatic Thai keyword spacing on devices on or off</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes the spacing as automatic. Microsoft Learn documents no setting for it at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Thai keywords a custom sensitive information type matches (keyword list)</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for SIT keywords; it does not switch the spacing. The Unicode XML rule package holds the keywords. Creates a new rule package; updating an existing package uses Set-DlpSensitiveInformationTypeRulePackage.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › Sensitive info types › Create sensitive info type › Create pattern › Primary element › Keyword list <a href="https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpSensitiveInformationTypeRulePackage -FileData ([System.IO.File]::ReadAllBytes('PathToUnicodeXMLFile'))</code> <a href="https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Testing how a sensitive information type matches Thai sample content</strong><br><small>Tenant</small><br><small class="controls__note">Returns results only. The portal test supports unencrypted files, one at a time, and needs a listed Purview role group and an Exchange Online role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › Sensitive info types › sensitive information type › Test <a href="https://learn.microsoft.com/purview/sit-test-a-sit" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Test-DataClassification -TextToClassify &lt;text&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/test-dataclassification" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns Thai keyword spacing on or off at the time of writing (November 2026); the rows below are the existing controls administrators use to see and adjust what Thai SITs match. Testing a SIT in the portal needs one of the Purview role groups the [Test sensitive information types](https://learn.microsoft.com/purview/sit-test-a-sit) page lists, such as Compliance Administrator or Information Protection Admins, and also an Exchange Online role or role group from that page. Neither test is documented as reproducing classification on a device, so confirm results on an onboarded device too. `New-DlpSensitiveInformationTypeRulePackage` is available only in Security & Compliance PowerShell.

## Open questions

- Does the automatic Thai spacing apply on both Windows and macOS onboarded devices? Watch the Endpoint DLP Learn pages.
- Does it apply to keyword dictionaries and to built-in SITs with Thai keywords, such as Thai population identification code, or only to keyword lists in custom SITs?
- Should existing Thai keyword variants written for unspaced text be removed, or do they now cause duplicate matches? Watch the custom SIT Learn page.
- Do the portal **Test** option and `Test-DataClassification` reflect the spacing that devices apply, or only cloud classification?

<!-- rationale
risk: Low. The change alters how Thai keywords match on onboarded devices under policies that already exist; it reads no new data, though more matches can trigger existing DLP actions.
cost: Low. Endpoint DLP is included in Microsoft 365 E5/A5/G5 and the other plans the Purview service description lists; the only new cost is admin time to re-test Thai SITs.
impact: Medium. Users who write in Thai on devices covered by Endpoint DLP policies may see more policy tips or blocks; other users notice nothing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The Thai spacing change reads no new data and makes no change to the files or devices scanned. | Found: Searched: Purview Thai classification new data permissions scans 365059. Read the roadmap, custom SIT creation, SIT overview and Endpoint DLP settings/overview; no passage guarantees unchanged data access or scanning scope for Thai spacing. | Fix: Replace the Data exposure bullet with 'The roadmap describes improved keyword matching, not an expansion of the files or devices scanned.' Replace 'it reads no new data' in the risk rationale with 'the roadmap describes improved keyword matching, not an expansion of the files or devices scanned'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Thai is written without spaces between words. | Found: Writing systems used for other East Asian languages, such as Thai, Japanese, and Chinese, don't separate words or syllables with word separators like spaces. | Fix: Cite https://learn.microsoft.com/globalization/fonts-layout/text-boundaries for 'Thai is written without spaces between words' and add it to sources with the title 'Text boundaries'. | Source: https://learn.microsoft.com/globalization/fonts-layout/text-boundaries
- [supported, minor] What's changing; Scope: Not covered here / record: Separate roadmap item 366697 covers automatic Thai keyword spacing in Exchange Online, Teams, SharePoint and OneDrive. | Found: Record 366697: spaces will be added automatically in keywords which will ensure higher match accuracy across all cloud locations (Exchange, Teams, One Drive, SharePoint). | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=366697 for the separate cloud-workload feature and add it to sources as 'Microsoft 365 Roadmap item 366697'; the related briefing alone is not evidence.
- [supported, minor] Scope: Location / availability: Endpoint DLP can monitor onboarded macOS devices. | Found: onboarded macOS devices running any of the three latest released versions. | Fix: In the Location bullet, replace 'and macOS devices' with 'and macOS devices running any of the three latest released versions', preserving the statement that Thai-spacing operating-system coverage is not stated. | Source: https://learn.microsoft.com/purview/endpoint-dlp-getting-started
- [supported, minor] Governance guidance: After rollout / behaviour: An administrator can edit an existing custom SIT in the Microsoft Purview portal. | Found: Information Protection > Classifiers > Sensitive info types and choose the sensitive information type from the list that you want to modify. ... Choose Edit. ... or edit/remove the existing ones. | Fix: Cite https://learn.microsoft.com/purview/sit-manage-custom-sits-compliance-center for 'by editing the SIT in the portal' in the After rollout bullet and add it to sources with the title 'Manage custom sensitive information types'. | Source: https://learn.microsoft.com/purview/sit-manage-custom-sits-compliance-center
-->
