---
title: "Microsoft Purview: Thai word breaker for sensitive information type keywords in Exchange, Teams, SharePoint and OneDrive"
slug: "microsoft-purview-compliance-portal-information-protection-enhanced-classification-support"
roadmapId: 366697
topic: "governance"
products: ["Microsoft Purview"]
summary: "The roadmap states Purview classification now adds spaces automatically to Thai keywords in sensitive information types for Exchange, Teams, SharePoint and OneDrive. Admins should re-test Thai SITs and the DLP rules that use them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: "June CY2025"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with the licence for the Purview solution that uses the sensitive information type. For DLP, Microsoft states that Office 365 and Microsoft 365 E3 include Exchange, SharePoint and OneDrive, and Teams chat needs E5. No licence specific to the word breaker is published."
audiences: ["compliance","security","m365-admin","change-adoption"]
tags: ["purview","sensitive-information-types","classifiers","dlp","exchange","teams","sharepoint","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap item 366697"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=366697"
    kind: "roadmap"
  - title: "Learn about sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about"
    kind: "learn"
  - title: "Create custom sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type"
    kind: "learn"
  - title: "Thai population identification code"
    url: "https://learn.microsoft.com/purview/sit-defn-thai-population-identification-code"
    kind: "learn"
  - title: "Data loss prevention and Microsoft Teams"
    url: "https://learn.microsoft.com/purview/dlp-microsoft-teams"
    kind: "learn"
  - title: "Test sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-test-a-sit"
    kind: "learn"
  - title: "Create a keyword dictionary"
    url: "https://learn.microsoft.com/purview/sit-create-a-keyword-dictionary"
    kind: "learn"
  - title: "Which Thai keywords a custom sensitive information type matches (keyword list) (PowerShell)"
    url: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell"
    kind: "learn"
  - title: "Which Thai terms a keyword dictionary holds (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpkeyworddictionary"
    kind: "learn"
  - title: "Testing how a sensitive information type matches Thai sample content (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/test-dataclassification"
    kind: "learn"
videos: []
related: ["sensitive-information-types","classifiers","microsoft-purview-information-protection-improved-sensitive-information-types"]
controls:
  - governs: "Tenant switch to turn the Thai word breaker on or off"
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
    note: "Existing control for SIT keywords; it does not switch the word breaker. Security & Compliance PowerShell; the XML rule package holds the keywords."
  - governs: "Which Thai terms a keyword dictionary holds"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Classifiers > Sensitive info types > Create sensitive info type > Define patterns for this sensitive info type > Create pattern > New pattern > Add a Primary element > Keyword dictionary > Add a keyword dictionary"
      docs: "https://learn.microsoft.com/purview/sit-create-a-keyword-dictionary"
    api:
      kind: "powershell"
      call: "New-DlpKeywordDictionary -Name <dictionary name> -FileData <UTF-16 encoded terms>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpkeyworddictionary"
    note: "Existing control; whether the word breaker applies to dictionaries is not stated. The cmdlet is available only in Security & Compliance PowerShell."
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
    note: "Reads results only. The UI test needs a listed Purview role group and an Exchange Online role; it supports unencrypted files, one at a time."
confidence: "low"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-05T00:15:27"
changes:
  - date: "2026-11-30"
    note: "New briefing: Thai word breaker for sensitive information type keywords in Exchange, Teams, SharePoint and OneDrive, launched June CY2025."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: roadmap status Launched; target and preview dates June CY2025 (not a launch month). Attributed the earlier keyword behaviour to the roadmap, removed unsupported data, storage and action claims, fixed the keyword dictionary path and trimmed checklist items without a control row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 55
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "d02bdc9293ba20e46b034b058ffd4e81"
---

## What's changing

Microsoft Purview classification has a Thai word breaker. Thai is written without spaces between words. The roadmap says classification previously relied on adding the right keywords when creating a sensitive information type (SIT, the pattern Purview uses to recognise sensitive data). The roadmap item states that with this feature spaces will be added automatically in keywords, which Microsoft says gives higher match accuracy across Exchange, Teams, OneDrive and SharePoint.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The Learn pages on SITs document a comparable behaviour for double-byte languages (Purview adds a space between each word in Chinese, Japanese and Korean, and removes punctuation), but at the time of writing (November 2026) they do not mention Thai. Whether the word breaker also applies to built-in SITs with Thai keywords, such as **Thai population identification code**, is not stated.

The roadmap item is **Launched**, with a preview date and a target date of June CY2025, and lists both General Availability and Preview as release phases. It covers the Worldwide (Standard Multi-Tenant) cloud on the Web platform. Microsoft lists Thai classification support for endpoints under a separate roadmap item, 365059, which also lists GCC, GCC High and DoD; this page covers the Microsoft 365 cloud locations only.

## Why it matters

The roadmap describes the spacing as automatic, so this is already part of how Purview evaluates Thai keywords in a Worldwide tenant, and Microsoft Learn documents no switch for it. For organisations that write in Thai, that is the point: DLP, auto-labelling and other policies built on Thai keyword SITs should catch more of what they were written to catch.

The flip side is that detection changed under existing policies. A Thai keyword SIT that was tuned, or padded with spelling variants, to work around the lack of word breaks may now match more often, and a DLP rule that blocks or warns will act on those matches. Expect a rise in Thai-language policy tips, alerts or blocks rather than a new exposure, and re-test before users or the support desk notice it first.

## Risk assessment

**Data exposure**
- The roadmap describes a change to keyword matching.

**Security & identity**
- No change: the roadmap item describes no new identity, permission or role.

**Autonomy & actions**
- Better matching means DLP rules that use Thai keyword SITs can take their configured action (warn, block, notify) on more items. The roadmap describes improved keyword matching; it does not describe new policy actions. Test each Thai SIT with the **Test** option or `Test-DataClassification` (controls table) to see the new match counts.

**Change & support**
- Workarounds written for unspaced Thai, such as extra keyword variants, may now be redundant or produce duplicate matches. Microsoft Learn documents no guidance on whether to remove them.
- Thai-language users may see policy tips or blocked messages they did not see before; the service desk needs to know why.

## Cost and licensing

The word breaker is part of classification, so it is covered by whatever licence the Purview solution that uses the SIT already needs. For DLP, the [Data loss prevention and Microsoft Teams](https://learn.microsoft.com/purview/dlp-microsoft-teams) page states that Office 365 and Microsoft 365 E3 include DLP protection for SharePoint, OneDrive and Exchange, and that DLP protection in Teams chat requires an E5 licence. The [Create custom sensitive information types](https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type) page refers readers to the Microsoft 365 Enterprise Plans and the Microsoft 365 Service Descriptions for licensing.

Microsoft documents no meter, and publishes no separate licence or charge, for the Thai word breaker. The indirect cost is admin time to re-test Thai SITs and to review DLP alert volumes after the change.

## Scope

- **Locations:** Exchange, Teams, OneDrive and SharePoint, as the roadmap item names them. Endpoint DLP is covered by roadmap item 365059.
- **Content:** Thai keywords in sensitive information types; Microsoft has not stated whether keyword dictionaries and built-in SITs are included.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platform:** Web.
- **Roles:** testing a SIT needs one of the Purview role groups listed on [Test sensitive information types](https://learn.microsoft.com/purview/sit-test-a-sit), such as Compliance Administrator or Information Protection Admins, and one of the listed Exchange Online roles or role groups.
- **Prerequisites:** none are stated for the word breaker itself.

## Governance guidance

### Before rollout
- List the custom sensitive information types that contain Thai keyword lists or keyword dictionaries (Information Protection > Classifiers > Sensitive info types).
- Note the keyword variants added to work around unspaced Thai, so they can be reviewed against the new matching.

### At rollout
- Test each Thai SIT against a matching and a non-matching sample file with the **Test** option, or run `Test-DataClassification -TextToClassify` with Thai sample text, and record the match counts.
- Tell the service desk and Thai-language business units that DLP policy tips and blocks on Thai content may become more frequent.

### After rollout
- Remove keyword variants that the test shows are now redundant, after re-testing the SIT.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant switch to turn the Thai word breaker on or off</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes the spacing as automatic. Microsoft Learn documents no setting for it at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Thai keywords a custom sensitive information type matches (keyword list)</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for SIT keywords; it does not switch the word breaker. Security &amp; Compliance PowerShell; the XML rule package holds the keywords.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › Sensitive info types › Create sensitive info type › Create pattern › Primary element › Keyword list <a href="https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpSensitiveInformationTypeRulePackage -FileData ([System.IO.File]::ReadAllBytes('PathToUnicodeXMLFile'))</code> <a href="https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Thai terms a keyword dictionary holds</strong><br><small>Tenant</small><br><small class="controls__note">Existing control; whether the word breaker applies to dictionaries is not stated. The cmdlet is available only in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › Sensitive info types › Create sensitive info type › Define patterns for this sensitive info type › Create pattern › New pattern › Add a Primary element › Keyword dictionary › Add a keyword dictionary <a href="https://learn.microsoft.com/purview/sit-create-a-keyword-dictionary" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpKeywordDictionary -Name &lt;dictionary name&gt; -FileData &lt;UTF-16 encoded terms&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpkeyworddictionary" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Testing how a sensitive information type matches Thai sample content</strong><br><small>Tenant</small><br><small class="controls__note">Reads results only. The UI test needs a listed Purview role group and an Exchange Online role; it supports unencrypted files, one at a time.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › Sensitive info types › sensitive information type › Test <a href="https://learn.microsoft.com/purview/sit-test-a-sit" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Test-DataClassification -TextToClassify &lt;text&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/test-dataclassification" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting or cmdlet that turns the Thai word breaker on or off at the time of writing (November 2026); the roadmap describes the spacing as automatic. The rows below are the existing controls an administrator uses to see and tune its effect: they edit and test SIT keywords and do not switch the word breaker itself.

The UI test runs against one uploaded, unencrypted file at a time and does not refresh classification of existing SharePoint or OneDrive files. Custom SITs created in the portal are stored in the `Microsoft.SCCManaged.CustomRulePack` rule package. A keyword dictionary created with `New-DlpKeywordDictionary` is used in policies only after a custom SIT references it.

## Open questions

- Does the Thai word breaker apply to built-in SITs with Thai keywords, such as **Thai population identification code**, and to keyword dictionaries as well as keyword lists? Watch the [Learn about sensitive information types](https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about) page.
- Is existing SharePoint and OneDrive content reclassified under the new matching, or only content that is updated or recrawled?
- Does Microsoft recommend string match or word match for Thai keyword lists, as it does for double-byte languages?
- Which other Purview solutions that use SITs (Communication Compliance, auto-labelling, Insider Risk Management) apply the Thai word breaker?
- Should keyword variants written for unspaced Thai be removed, or do they still match after the change?

<!-- rationale
risk: Low. The change improves keyword matching inside existing sensitive information types and policies, but Thai content may start matching DLP rules it previously missed.
cost: Low. No separate licence or meter is published for the Thai word breaker; the known cost is admin time to re-test Thai sensitive information types and the DLP rules that use them.
impact: Medium. Noticed by DLP and information protection admins, and by Thai-language users whose mail, chats and files may now trigger policy tips or blocks that Thai keywords used to miss.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: string match or word match / absence: Whether Microsoft recommends string match or word match for Thai keyword lists remains an open question. | Found: For non-space-delimited languages like Chinese, Japanese, Thai, and Korean, "string match" improves classification accuracy by detecting keywords embedded inside larger words. | Fix: Replace that open-question bullet with: 'Microsoft's pattern-based detection guidance recommends string match for non-space-delimited languages, including Thai, to detect keywords embedded inside larger words.' Cite https://learn.microsoft.com/purview/deploymentmodels/depmod-reduce-false-positives-step1. Do not claim this page describes the new word breaker's implementation. | Source: https://learn.microsoft.com/purview/deploymentmodels/depmod-reduce-false-positives-step1
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / record: Microsoft lists Thai classification support for endpoints under separate roadmap item 365059. | Found: 365059: "Information Protection - Enhanced Classification Support for Thai Language in Endpoint"; "spaces will be added automatically in keywords which will ensure higher match accuracy in EndPoint." | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=365059 to sources as a roadmap source titled 'Microsoft 365 Roadmap item 365059'.
- [supported, minor] What's changing / record: Endpoint roadmap item 365059 also lists GCC, GCC High and DoD. | Found: 365059: "clouds": ["Worldwide (Standard Multi-Tenant)", "GCC", "GCC High", "DoD"] | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=365059 for the endpoint item's cloud list.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing / licensing: The classification option takes the licence of the Purview solution using the SIT, so the model is included. | Found: appropriate subscription licenses are required for use of each online service. ... Users benefit from DLP for Exchange Online, SharePoint Online, and OneDrive for Business when their emails and files are being inspected for sensitive information | Fix: Keep model 'included' and the named DLP licences, but cite https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description for the general requirement that users benefiting from a Purview service need that service's licence. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
-->
