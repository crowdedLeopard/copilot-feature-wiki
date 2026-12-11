---
title: "Word for the web: ask spoken questions while a Copilot audio overview plays"
slug: "m365-copilot-real-time-voice-interactions-in-a-podcast-in-word"
roadmapId: 523206
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Users of Word for the web can unmute during a Copilot audio overview (the podcast-style summary of a document) and ask questions aloud. The roadmap lists it as Launched. No feature-specific admin switch is documented; tell users and check Copilot DLP."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview says users without the Microsoft 365 Copilot add-on can use Copilot in Word (Basic) and add-on holders get the full experience (Premium). Which tier includes audio overview and its voice questions is not yet published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["m365-copilot","word","speech","real-time","audio-overview","dlp","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 523206"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523206"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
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
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-use-voice-for-q-and-a-during-read-aloud-in-word","m365-copilot-realtime-voice-interactions-in-word-and-powerpoint"]
controls:
  - governs: "Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "In the rule, the Content contains > Sensitivity labels condition picks the labels. Microsoft lists Copilot in Word among the experiences covered. Security & Compliance PowerShell."
  - governs: "A switch for voice questions in Word's audio overview alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented in the Microsoft 365 admin center Copilot settings or the Graph Copilot admin settings at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-29T22:30:02"
changes:
  - date: "2026-12-04"
    note: "New briefing: spoken questions during Copilot audio overviews in Word for the web, with the Copilot DLP label control and the missing feature switch."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 41
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "00e6a37a0886db8b3082ab6a842fe8cb"
---

## What's changing

Copilot in Word for the web can already turn a document into an audio overview, a podcast-style spoken summary generated from the Summary tab. This change lets the listener ask questions about the document out loud while the overview plays. Microsoft's release notes say Audio Overview in Word now supports real-time voice interactions, so listeners can ask questions and hear answers without pausing or switching apps.

The user opts in each time: the release notes tell users to open a Word document on the web, generate an audio overview, then unmute while listening and ask a question related to the content. When the audio overview first shipped in July 2025, Microsoft's release notes said it was available in English.

The roadmap item lists the feature as Launched and generally available, with a target of April CY2026, for Word on the web in the Worldwide (Standard Multi-Tenant) cloud. Microsoft's Microsoft 365 Copilot release notes list it under July 01, 2026.

## Why it matters

This adds speech to a Copilot experience that was listen-only. People will speak questions about document content, which matters in open-plan offices, on calls and in shared spaces, and it gives help desks a new microphone-permission and audio question to answer. Expect users to find it without an administrator doing anything, because the release notes describe it as something the listener chooses mid-overview.

For compliance teams, the useful question is whether existing Copilot data controls reach a spoken question. Purview data loss prevention (DLP) rules for Copilot cover Copilot in Word, but Microsoft does not describe how they behave inside an audio overview, so test before relying on them.

## Risk assessment

**Data exposure**
- Questions are about the content of the document being summarised, per the release notes. Labelled files can be excluded from Copilot in Word processing with a Purview DLP rule (controls table, row 1); how an audio overview treats an excluded file is not described.

**Security & identity**
- No change to identity or permissions is described in the release notes.

**Autonomy & actions**
- No change: the feature answers questions aloud and the release notes describe no edits or actions taken on the user's behalf.

**Change & support**
- Users must unmute and speak, so expect questions about microphone permissions in the browser and about using voice near other people.
- The policy that turns off connected experiences that analyse content, which removes Copilot features from Word, is documented for Windows, Mac, iOS and Android. Microsoft's list of privacy controls for Office for the web names one control, the optional connected experiences setting, so an organisation that relies on the analyse-content policy should not assume it covers this web feature.

## Cost and licensing

- **Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes three tiers: Copilot Chat (Basic) users don't have access to Copilot in Word; Microsoft 365 Copilot (Basic) users don't have the add-on licence but can use Copilot in Word; Microsoft 365 Copilot (Premium) users have the add-on with the full experience of Copilot in Word. The page notes that some features are subject to fair use limits. Which tier includes audio overview and its voice questions is not yet published.
- **Meter.** Microsoft publishes no meter or per-use charge for this feature at the time of writing (December 2026).
- **Indirect costs.** User communication and help desk time for microphone and audio questions.

## Scope

- **Users:** people using Copilot in Word for the web who generate an audio overview. The licence tier that includes it is not yet published (see Cost and licensing).
- **Platforms:** Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record. No US Government cloud is listed on the roadmap item.
- **Language:** the July 2025 release notes said audio overview was available in English.
- **Rollout:** Launched and generally available per the roadmap record (target April CY2026); listed in the July 01, 2026 release notes.

## Governance guidance

### Before rollout
- Tell Word for the web users that they can unmute during an audio overview and ask questions aloud, and suggest headphones and a private space for confidential documents.
- Check which sensitivity labels your Purview DLP policy for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes from Copilot processing (controls table, row 1).
- Confirm with your browser team that microphone prompts for Word on the web are allowed where you want users to speak to Copilot.

### At rollout
- Test an audio overview on a document carrying a label your DLP rule excludes, and record what the voice questions return.
- Brief the help desk that no admin switch for this feature alone is documented, so requests to turn it off go to the change owner, not to a settings change.

### After rollout
- Watch Microsoft's release notes and Message center for a switch, audit detail or language list for voice questions in audio overview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word</strong><br><small>User</small><br><small class="controls__note">In the rule, the Content contains &gt; Sensitivity labels condition picks the labels. Microsoft lists Copilot in Word among the experiences covered. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for voice questions in Word's audio overview alone</strong><br><small>Tenant</small><br><small class="controls__note">Not documented in the Microsoft 365 admin center Copilot settings or the Graph Copilot admin settings at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **No feature-specific switch is documented.** The Copilot settings page in the Microsoft 365 admin center and the Microsoft Graph Copilot admin settings resource list no setting for audio overview or its voice questions at the time of writing (December 2026).
- **Connected experiences policies and the web.** Turning off connected experiences that analyse content removes Copilot features from Word; Microsoft documents that this applies on Windows, Mac, iOS and Android. For Office for the web, Microsoft lists one privacy control, *Allow the use of additional optional connected experiences in Office* privacy control, set through Cloud Policy.
- **DLP roles.** Creating or editing a DLP policy for the Copilot location needs one of the roles Microsoft lists, such as Purview Data Security AI Admin. Excluded items can still appear in citations, but Copilot does not use their content in the response.

## Open questions

- Which licence tier (Microsoft 365 Copilot Basic or Premium) includes audio overview and its voice questions? Watch the Copilot overview page.
- Does a DLP rule that excludes labelled files from Copilot in Word stop an audio overview, or voice answers, for those files? Watch the Purview DLP for Copilot page.
- Do DLP rules that check prompts for sensitive information types apply to questions asked by voice during an audio overview?
- Are spoken questions and answers kept as Copilot interaction history, and are they audited and searchable in eDiscovery like typed prompts?
- Which languages do voice questions support, and will the feature reach Word on Windows, Mac or mobile?

<!-- rationale
risk: Low. Each user chooses to unmute and ask about the document they already have open in Word, so the feature works inside the Copilot in Word experience users already have rather than reaching new data.
cost: Low. Microsoft publishes no separate charge or meter for this feature, and which Copilot licence tier includes it is not yet published; the known cost is telling users about it.
impact: Low. Only people who generate an audio overview in Word for the web and choose to unmute and speak will notice it.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Risk assessment: Data exposure; Governance guidance / applicability: Administrators can use the recommended sensitivity-label DLP rule to exclude labelled files from Copilot in Word processing. | Found: Your tenant must have an E5 license to configure the following DLP controls for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** policy location: - **Content contains** > **Sensitivity labels**, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Retain the DLP control, but qualify controls[0].note, the rendered note, and the Cost and licensing section with: 'Your tenant must have an E5 license to configure the Content contains > Sensitivity labels control for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location.' This is a prerequisite for the recommended control, not a stated licence requirement for voice questions. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: rendered table / admin-path: The printed Purview route reaches the Copilot DLP policy location. | Found: Go to **Data Loss Prevention** > **Policies** and select **+ Create policy**. Select the **Custom** template, then **Custom policy**. On the **Locations** page, set the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location to on. | Fix: Set controls[0].ui.path and the rendered route to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork'. Add to the note: 'This route reaches the policy location; in the rule, use Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action.' | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [unsupported, minor] rationale: risk / behaviour: The voice feature does not reach new data beyond the document the user already has open. | Found: Searched: Word audio overview questions data sources document only. Read the 523206 release-note entry and Copilot privacy page. Asking a question related to document content does not establish an exclusive data-source boundary. | Fix: Replace the risk rationale with: 'Low. The documented workflow is for a user to generate an audio overview, unmute and ask a question related to the document content.' Remove the assertion that the feature does not reach new data.
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits this optional voice capability. | Found: action: "prepare"; defaultState: "user-opt-in"; "The user opts in each time"; "Only people who generate an audio overview ... and choose to unmute and speak will notice it." | Fix: Set action to 'review': this optional capability requires the listener to choose it, and no source states that existing document behaviour changes without that choice.
- [contradicted, minor] Governance guidance: Before rollout, microphone-prompts bullet / consistency: The control the checklist asks the browser team to check appears in the controls table. | Found: "Confirm with your browser team that microphone prompts for Word on the web are allowed"; the controls table contains only a Copilot DLP row and the missing feature-specific switch. | Fix: Remove the Before rollout bullet beginning 'Confirm with your browser team'. It asks readers to check a browser control that has no controls-table row; do not add an unverified control as part of this correction.
-->
