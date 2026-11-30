---
title: "Microsoft Teams: change the language of a multilingual intelligent meeting recap after it is generated"
slug: "microsoft-teams-multilingual-recap-available-with-translation-button"
roadmapId: 567458
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Users with intelligent recap can switch a recap to another language after it has been generated in their live translation language. No admin setting is documented for the button; communicate it to licensed users."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop","Mac","Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Intelligent recap requires a Teams Premium or Microsoft Copilot licence on top of a Microsoft 365 subscription that includes Teams; live translated transcription needs a Teams Premium licence on the organiser. No price specific to the translation button is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["teams","intelligent-recap","teams-premium","m365-copilot","meeting-policy","meeting-transcripts","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 567458"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567458"
    kind: "roadmap"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Intelligent recap in Teams meetings without saving transcripts"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "Which users hold a Teams Premium or Microsoft Copilot licence, which intelligent recap requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Teams Premium or Microsoft Copilot licence, which intelligent recap requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["intelligent-recap","teams-premium","meeting-policy","meeting-transcripts"]
controls:
  - governs: "Which users hold a Teams Premium or Microsoft Copilot licence, which intelligent recap requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Live translated transcription also needs the meeting organiser to hold a Teams Premium licence."
  - governs: "Whether intelligent recap, multilingual recap included, is available to users with a meeting policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts"
    note: "Turns off intelligent recap for all meetings, whether or not transcripts are saved."
  - governs: "Whether users can transcribe meetings, which intelligent recap and live translated transcription depend on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Setting Transcription to Off also turns off live translated transcription and intelligent recap for users with the policy."
  - governs: "Separate switch for the recap translation button"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (November 2026); use the intelligent recap or transcription settings above."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-08-12T22:47:48"
changes:
  - date: "2026-11-30"
    note: "New briefing: changing the language of a multilingual intelligent recap after it is generated, with the licence and policy controls that reach it."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "89e1953f5dc84de5e5da8c2daaa26555"
---

## What's changing

Microsoft plans to let users change the language of a Teams intelligent meeting recap after it has been generated. The roadmap item states that the recap is first generated automatically in the translation language the user chose during the meeting, and that users can then go on to change its language with a translation button.

The first half of this is documented. Microsoft Learn's intelligent recap page describes **intelligent meeting recap for multilingual meetings**, which "translates the meeting's recap into each participant's language": when the meeting ends, the recap appears in the language each participant selected for live translated transcription. It supports English, Spanish, Japanese, French, German, Portuguese, Italian, Mandarin (Simplified Chinese) and Korean, and does not currently support events optimised for large audiences (town halls). At the time of writing (November 2026), that page does not describe changing the language after the recap is generated, so what follows about the button is the roadmap's description.

The roadmap item is **Rolling out**, for General Availability and Targeted Release, with a target of August CY2026, on Desktop, Mac and Web, in Worldwide (Standard Multi-Tenant), GCC and GCC High. The Learn page still marks multilingual recap as "currently in Public preview", so the record and Learn disagree on its status.

## Why it matters

For organisations that run meetings across languages, this means a participant who picked an unhelpful live translation language, or who reads the recap with a colleague who prefers another language, can switch the recap's language after the meeting. That is a support and adoption point more than a governance one: the roadmap describes it as changing the language of the existing recap, not as a new source of data.

If nobody acts, licensed users in multilingual meetings will find the option in their recap as the rollout reaches them. Microsoft Learn documents no administrator setting specific to the button, so the controls that decide who sees it are the ones that already decide who gets intelligent recap: licences, the transcription policy and the intelligent recap policy setting.

## Risk assessment

**Data exposure**
- No change in who can read the recap is described: the button acts on a recap the user already has. Users can already share a recap with specified external attendees from the Recap tab (**Share** > **Share via Outlook**).
- Where the on-demand translation is processed is not described for this feature; see Open questions.

**Security & identity**
- No change: no new sign-in, permission or connection is described.

**Autonomy & actions**
- No change: the roadmap describes a user choosing a language for an existing recap; nothing new acts without the user.

**Change & support**
- Users may expect the option in town halls; Learn states multilingual recap does not currently support events optimised for large audiences.
- Live translated transcription, which sets the recap's first language, needs the organiser to hold a Teams Premium licence, and is turned off when **Transcription** is off in the meeting policy.

## Cost and licensing

- **Licence:** Microsoft's intelligent recap page requires a Microsoft 365 subscription that includes Teams (or Microsoft 365 without Teams plus a separate Teams licence), and "a Teams Premium license or Microsoft Copilot license" for each user. The Microsoft 365 Copilot release notes list translated intelligent meeting recap for multilingual meetings under "Copilot and Teams Premium".
- **Organiser licence:** the transcription and captions page states that the meeting or event organiser must have a Teams Premium licence for attendees to use live translated transcription, which sets the recap's first language.
- **Meter:** none is documented for this feature at the time of writing (November 2026).
- **Indirect costs:** communication to licensed users, and help-desk time while the Learn page and the roadmap disagree on preview status.
- **Not yet published:** a price or licence rule specific to the translation button.

## Scope

- **Users:** those with intelligent recap, that is a Teams Premium or Microsoft Copilot licence, in meetings where live translated transcription was used.
- **Meeting types:** multilingual recap does not currently support events optimised for large audiences. For Teams events, intelligent recap is available only to organisers, co-organisers and presenters.
- **Languages:** English, Spanish, Japanese, French, German, Portuguese, Italian, Mandarin (Simplified Chinese) and Korean, per the Learn page.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC and GCC High.
- **Platforms (roadmap record):** Desktop, Mac and Web.
- **Rollout:** General Availability and Targeted Release; status Rolling out, target August CY2026.
- **Prerequisites:** transcription allowed in the user's meeting policy; recording allowed for the full recap experience.

## Governance guidance

### Before rollout
- Check which users hold Teams Premium or Microsoft Copilot licences (Microsoft 365 admin center > Billing > Licenses), since intelligent recap requires one of them.
- Confirm that meeting policies for multilingual teams have **Transcription** on, because turning it off removes both live translated transcription and intelligent recap.
- Decide whether any meeting policy should have intelligent recap off with `-AllowIntelligentRecap $false`; that removes the multilingual recap along with every other intelligent recap.

### At rollout
- Tell licensed users that a recap can now be switched to another of the nine supported languages after the meeting, and that town halls are not covered.
- Brief the help desk that Learn still labels multilingual recap as public preview while the roadmap shows it rolling out.

### After rollout
- Collect user reports of mistranslated recaps and point users to the transcript as the record of what was said.
- Watch Message center and the intelligent recap Learn page for a documented admin setting or language list change for this button.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Teams Premium or Microsoft Copilot licence, which intelligent recap requires</strong><br><small>User</small><br><small class="controls__note">Live translated transcription also needs the meeting organiser to hold a Teams Premium licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether intelligent recap, multilingual recap included, is available to users with a meeting policy</strong><br><small>User</small><br><small class="controls__note">Turns off intelligent recap for all meetings, whether or not transcripts are saved.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policyname&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which intelligent recap and live translated transcription depend on</strong><br><small>User</small><br><small class="controls__note">Setting Transcription to Off also turns off live translated transcription and intelligent recap for users with the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the recap translation button</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (November 2026); use the intelligent recap or transcription settings above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the translation button on or off by itself at the time of writing (November 2026). The controls that reach it act on intelligent recap as a whole: `-AllowIntelligentRecap $false` turns off intelligent recap for all meetings for users with that policy, regardless of whether transcripts are saved. The Teams Premium overview answers "No, contact support for assistance" to whether admins can turn intelligent meeting recap on or off, and notes that turning **Transcription** off makes it unavailable for users with that policy. Live translated transcription, which sets the recap's first language, follows the **Transcription** setting and needs a Teams Premium licence on the organiser.

## Open questions

- Does the translation button offer the same nine languages as the automatic multilingual recap, or a wider set? Watch the intelligent recap Learn page.
- Can a user without live translated transcription in the meeting (for example, because the organiser had no Teams Premium licence) still use the button to translate the recap?
- Where is the on-demand translation processed, and is a translated recap stored or regenerated each time? Watch the data, privacy and security page for intelligent recap.
- When will Learn drop the public preview label for multilingual recap to match the roadmap's Rolling out status?
- Will Microsoft add a meeting policy setting specific to multilingual or translated recaps? Watch Message center.

<!-- rationale
risk: Low. The roadmap describes users changing the language of a recap they already have, and intelligent recap itself stays under the existing licence and meeting policy controls.
cost: Low. It sits inside intelligent recap, which needs a Teams Premium or Microsoft Copilot licence; Microsoft publishes no separate charge for the button, so the only new cost is communication.
impact: Low. Users who hold a Teams Premium or Microsoft Copilot licence and attend meetings with live translated transcription are the ones who notice the option.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance guidance: At rollout; Open questions / availability: The new button can switch a generated recap to another of the nine supported languages. | Found: Searched: "recap" "translation button" language Teams; Teams "recap" "change the language" translation languages. Read intelligent-recap-calls-meetings and previous-year-release-notes: nine languages describe automatic recap, not the button. | Fix: Replace the first At rollout bullet with: 'Tell licensed users that the roadmap describes changing a recap to another language after generation; the button's supported languages are not yet documented. The existing multilingual recap does not currently support town halls.' Keep the open question about the button's language list.
- [unsupported, blocker] rationale: cost / cost: Because Microsoft publishes no separate charge for the button, communication is the only new cost. | Found: Searched: Teams intelligent recap translation button separate license price consumption billing; Teams multilingual intelligent recap translation button pricing license meter charge. Read intelligent-recap-calls-meetings and licensing-enhance-teams; neither states the button has no additional charge | Fix: Replace the cost rationale with: 'Low. Known indirect costs are communication and help-desk time for users already licensed for intelligent recap. Microsoft has not published a price or licence rule specific to the translation button.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls table and prose; Governance guidance / command: Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false turns off intelligent recap for all meetings, whether transcripts are saved or not. | Found: Turning off intelligent recap disables intelligent recap for all meetings, regardless of whether transcripts are saved. Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false | Fix: Keep the call, but append to controls[1].note and the governance paragraph: 'The Set-CsTeamsMeetingPolicy reference says AllowIntelligentRecap has not been fully released and the setting will have no effect, unlike this guidance.' Reference: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts
- [supported, minor] controls[2].governs and note; Scope: Prerequisites; Governance guidance / applicability: Intelligent recap depends on transcription being allowed and becomes unavailable for users whose Transcription policy is off. | Found: If you toggle the Transcription setting to Off in your Meeting policies, intelligent meeting recap isn't available for users with this policy. | Fix: Narrow controls[2].governs to 'Whether users can transcribe meetings, which transcript-based intelligent recap and live translated transcription depend on'; use 'transcript-based intelligent recap' in its note, the prerequisite and matching guidance. Add: 'The transcript-free recap page documents AI summaries even when recording and transcription are not enabled.' Cite the already listed https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts. | Source: https://learn.microsoft.com/microsoftteams/enhanced-teams-experience
- [supported, minor] Governance controls prose / behaviour: The Teams Premium overview answers 'No, contact support for assistance' to whether admins can turn intelligent meeting recap on or off. | Found: Intelligent meeting recap | No, contact support for assistance. | Fix: Append to that sentence: 'This conflicts with the transcript-free recap guidance, which documents Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false.' Both pages are already cited. | Source: https://learn.microsoft.com/microsoftteams/enhanced-teams-experience
- [supported, minor] rationale: risk; Why it matters; Governance controls prose / applicability: As part of intelligent recap, multilingual recap remains within the existing security boundaries and intelligent recap license and meeting-policy controls. | Found: Intelligent recap automatically inherits your organization's security, compliance, and privacy policies for Microsoft Teams. | Fix: Add https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap to sources for the existing-security-boundaries premise. Keep the button-specific processing question open. | Source: https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap
-->
