---
title: "Word for the web: generate a Copilot audio overview from the Summary tab at the top of the document"
slug: "m365-copilot-access-audio-overviews-from-the-top-of-your-word-document"
roadmapId: 492615
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot in Word for the web can turn the open document into a spoken audio overview, started from the Summary tab of the document snapshot. Launched; each user chooses to generate one. No feature switch is documented; tell users and check Copilot DLP."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview says Microsoft 365 Copilot (Basic) users can use Copilot in Word without the add-on and Premium add-on holders get the full experience; Copilot Chat (Basic) users don't have Copilot in Word. Which tier includes audio overview is not yet published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["m365-copilot","word","audio-overview","dlp","sensitivity-labels","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 492615"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492615"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-real-time-voice-interactions-in-a-podcast-in-word","m365-copilot-document-snapshot-in-word-personalizes-output","microsoft-teams-copilot-in-teams-can-generate-an-audio-overview-of-your-meetings","sensitivity-labels","m365-copilot-audio-overview-updates-in-copilot-notebooks"]
controls:
  - governs: "Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Your tenant must have an E5 licence to configure this sensitivity-label DLP control. Microsoft lists Copilot in Word among the experiences covered. Security & Compliance PowerShell."
  - governs: "A switch for audio overview in Word alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented in the Microsoft 365 admin center Copilot settings or the Graph copilotAdminSetting resource at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-11"
roadmapModified: "2026-03-30T23:00:38"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot audio overviews from the Summary tab in Word for the web, with the Copilot DLP label control and the missing feature switch."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 35 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the Purview DLP control: the admin path now runs to the Sensitivity labels condition and its action, and the E5 licence needed to configure it is stated."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "04ae8a8b5eeca88e77d5c765fec61d77"
---

## What's changing

Copilot in Word for the web can generate an audio overview of the open document, started from the **Summary** tab in the document snapshot (the Copilot summary shown at the top of the document). Microsoft's release notes describe it as a way to "generate a convenient audio overview of your document through Copilot from the Summary tab".

The user starts it: the roadmap item describes asking Copilot to generate the overview, and Microsoft documents no admin setting for it. When Microsoft announced the audio summary of Word documents in its July 22, 2025 release notes, it described a podcast-style discussion of the document and said it was currently available in English.

The roadmap item lists the feature as Launched and generally available for Word on the web in the Worldwide (Standard Multi-Tenant) cloud, with a target of October CY2025; Microsoft notes on the item that it updated the status to reflect the feature's current state. Microsoft's 2025 Microsoft 365 Copilot release notes list "Access audio overviews in Word" under August 5, 2025.

## Why it matters

This gives users a second way to consume a Word document: listening to a generated spoken summary instead of reading it. It reaches users without an administrator doing anything, because it sits in Copilot's Summary tab in Word and Microsoft documents no switch for it; each user still chooses to generate an overview. Expect questions about audio playback in shared spaces and about how accurate a spoken summary is compared with the document.

For compliance teams, the existing Copilot data controls are the ones that matter. Purview data loss prevention (DLP) rules that exclude labelled files from Copilot processing cover Copilot in Word, and Microsoft says Copilot skills in Word are disabled for a file open with such a label. Check which labels your policy excludes before users rely on audio overviews for sensitive documents.

## Risk assessment

**Data exposure**
- The overview is generated from the document the user has open. Microsoft states that Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt. A Purview DLP rule on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location can exclude files with chosen sensitivity labels; Microsoft says the skills in Word are disabled when such a file is open (controls table, row 1).
- The DLP rule is evaluated when the file is opened, so a label applied mid-session takes effect the next time the file is opened.

**Security & identity**
- No change to identity or permissions is described for this feature.

**Autonomy & actions**
- No change: the feature produces audio from the document and Microsoft describes no edits or actions taken on the user's behalf.

**Change & support**
- Audio plays from the user's device, so expect help desk questions about playback and about using it near other people.
- Microsoft documents no tenant switch for audio overview alone (controls table, row 2) at the time of writing (December 2026), so plan how to answer requests to turn it off.

## Cost and licensing

- **Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) compares three experiences: Copilot Chat (Basic) users don't have access to Copilot in Word; Microsoft 365 Copilot (Basic) users don't have the add-on licence but can use Copilot in Word; Microsoft 365 Copilot (Premium) users have the add-on with the full experience of Copilot in Word. The page says some features are subject to fair use limits. Which of these tiers includes audio overview is not yet published.
- **Meter.** Microsoft publishes no meter or per-use charge for audio overview in Word at the time of writing (December 2026).
- **Indirect costs.** User communication and help desk time for audio playback questions.

## Scope

- **Users:** people with Copilot in Word using Word for the web; the licence tier that includes audio overview is not yet published (see Cost and licensing).
- **Platforms:** Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record. No US Government cloud is listed on the roadmap item.
- **Language:** Microsoft's July 22, 2025 release notes said the audio summary of a Word document was currently available in English.
- **Rollout:** Launched and generally available per the roadmap record (target October CY2025); listed in the August 5, 2025 release notes.
- **Admin role:** Microsoft names AI Administrator as an appropriate role for Copilot settings in the Microsoft 365 admin center, though no setting there covers this feature.

## Governance guidance

### Before rollout
- Tell Word for the web users that the Summary tab can generate an audio overview of the open document, and suggest headphones for confidential content.
- Check which sensitivity labels your Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes from Copilot processing (controls table, row 1). Your tenant must have an E5 licence to configure this sensitivity-label DLP control.

### At rollout
- Open a document carrying a label your DLP rule excludes in Word for the web, and confirm the audio overview option is unavailable, as Microsoft says Copilot skills in Word are disabled for such files.
- Brief the help desk that no switch for audio overview alone is documented, so requests to turn it off go to the change owner.

### After rollout
- Watch Microsoft's release notes and Message center for an admin setting, language list or audit detail for audio overview in Word.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word</strong><br><small>User</small><br><small class="controls__note">Your tenant must have an E5 licence to configure this sensitivity-label DLP control. Microsoft lists Copilot in Word among the experiences covered. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › Content contains › Sensitivity labels › Prevent Copilot and Cowork from processing content <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for audio overview in Word alone</strong><br><small>Tenant</small><br><small class="controls__note">Not documented in the Microsoft 365 admin center Copilot settings or the Graph copilotAdminSetting resource at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **No feature-specific switch is documented.** The Copilot settings page in the Microsoft 365 admin center (Copilot > Settings) lists no setting for audio overview in Word, and the Microsoft Graph copilotAdminSetting resource has a single relationship, limitedMode, which concerns sentiment-related prompts in Teams meetings, at the time of writing (December 2026).
- **DLP timing.** In Word, the DLP policy that prevents Copilot processing is evaluated at file open, so a label applied mid-session is enforced the next time the file is opened. Excluded items can still appear in citations, but Copilot does not use their content.
- **Roles.** Microsoft names AI Administrator as an appropriate role for Copilot settings in the Microsoft 365 admin center; DLP policies are created in the Microsoft Purview portal or Security & Compliance PowerShell.

## Open questions

- Which licence tier, Microsoft 365 Copilot (Basic) or Premium, includes audio overview in Word? Watch the Copilot overview page.
- Are generated audio overviews stored anywhere, and are they kept as Copilot interaction history that is audited and searchable in eDiscovery?
- Which languages does audio overview in Word support today, beyond the English listed in July 2025?
- Will Microsoft add an admin setting to turn audio overview off separately from Copilot in Word? Watch Message center and the Copilot settings page.

<!-- rationale
risk: Low. A user asks Copilot for an audio overview of the document they already have open, and Microsoft says Copilot prompts run in that user's security context; Purview DLP label exclusions apply to Copilot in Word.
cost: Low. Microsoft publishes no separate charge or meter for audio overviews, and which Copilot in Word licence tier includes them is not yet published; the known cost is telling users about it.
impact: Low. Only Word for the web users with Copilot in Word who choose to generate an audio overview from the Summary tab will notice it.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support / behaviour: Audio plays from the user's device. | Found: Searched: "audio overview" "Word" "device"; Word audio overview playback device document permissions identity edits audio summary. Read 2025 release notes and current-release-notes excerpts. The linked support URL returns the Copilot help hub; no passage specifies the playback device. | Fix: Replace 'Audio plays from the user's device, so expect help desk questions about playback and about using it near other people.' with 'Plan for help desk questions about audio playback and about using it near other people.'
-->
