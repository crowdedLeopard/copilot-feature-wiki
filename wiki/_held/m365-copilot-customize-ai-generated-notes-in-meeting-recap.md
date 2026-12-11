---
title: "Microsoft Teams: choose or create templates for AI-generated notes in meeting recap"
slug: "m365-copilot-customize-ai-generated-notes-in-meeting-recap"
roadmapId: 501540
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Users can reformat the AI-generated notes in Teams meeting recap with built-in templates (Speaker summary, Executive report) or their own saved prompt templates. No template-specific admin switch is documented; recap policy and licensing gate it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Intelligent recap needs a Teams Premium or Microsoft Copilot licence on top of a Microsoft 365 subscription that includes Teams. Microsoft's January 2026 Teams release notes state that customized recap summaries are available with a Microsoft Copilot license."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","intelligent-recap","m365-copilot","teams-premium","meeting-policy","meeting-transcripts"]
sources:
  - title: "Microsoft 365 Roadmap 501540"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501540"
    kind: "roadmap"
  - title: "What's New in Microsoft 365 Copilot | November & December 2025"
    url: "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-365-copilot--november--december-2025/4469738"
    kind: "blog"
  - title: "Customize recap summaries in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/office/customize-recap-summaries-in-microsoft-teams-04c45d0b-a729-4013-8351-beaa0dc2031c"
    kind: "docs"
  - title: "What's new in Microsoft Teams"
    url: "https://support.microsoft.com/en-us/office/what-s-new-in-microsoft-teams-d7092a6d-c896-424c-b362-a472d5f105de#january-2026"
    kind: "docs"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Data, privacy, and security for intelligent recap in Teams Premium"
    url: "https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Whether users can transcribe meetings, which the full recap experience depends on (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Which users hold a Teams Premium or Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Teams Premium or Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["intelligent-recap","meeting-policy","meeting-transcripts","teams-premium","microsoft-teams-multilingual-recap-available-with-translation-button"]
controls:
  - governs: "Whether intelligent recap, including AI meeting notes, is available for meetings an organiser creates"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "On by default. The admin centre options are rolling out. The cmdlet reference says AllowIntelligentRecap has no effect yet; the Manage page says it turns recap off."
  - governs: "Whether users can transcribe meetings, which the full recap experience depends on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. Copilot-licensed organisers of scheduled meetings can get AI summaries without a saved transcript."
  - governs: "Which users hold a Teams Premium or Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Microsoft's January 2026 Teams release notes state that customized recap summaries are available with a Microsoft Copilot license."
  - governs: "Whether users can use built-in or custom AI note templates, separately from intelligent recap"
    scope: "tenant"
    ui: null
    api: null
    note: "No template-specific setting is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-29T22:30:02"
changes:
  - date: "2026-12-04"
    note: "New briefing: recap note templates, the intelligent recap and transcription policies that gate them, and the unresolved licence question."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: customized recap summaries need a Microsoft Copilot licence and a transcribed meeting, per Microsoft's support pages; built-in template now named Executive report; Q&A licence citation replaced."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: cost rated medium because customized recap summaries need a Microsoft Copilot licence; open question on template retention and eDiscovery reworded; service description added as a licensing source."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-11"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "023e7f0a2838c29809a603f7a18adb0d"
---

## What's changing

Users can change the format of the AI-generated notes in a Teams meeting recap. Microsoft's November and December 2025 Microsoft 365 Copilot update describes two ready-made templates, a **Speaker Summary** that organises insights by participant and an **Executive Summary** that highlights key takeaways, and custom templates that a user designs with a free-text prompt describing the structure they want, which can be saved for reuse. Microsoft's current user instructions call this built-in template Executive report. The roadmap item describes the same capability as a way to put notes "into the format that works best for each person".

Microsoft Learn's admin pages for intelligent recap do not describe templates yet, so what follows about their behaviour comes from the roadmap item and Microsoft's blog. The notes themselves are part of intelligent recap: Learn lists AI meeting notes among the features users reach on the **Recap** tab after a meeting.

The roadmap item is marked Launched, with a target of December CY2025, release phases General Availability and Targeted Release, Desktop and Mac platforms, and the Worldwide (Standard Multi-Tenant) cloud. Microsoft's blog of 17 December 2025 described the feature as rolling out to Public Preview in December, so the two sources describe different stages of the same rollout.

## Why it matters

For most tenants this is a change in how licensed users read recap, not a change in what data is processed. Templates work on the AI notes that intelligent recap already produces, so the decisions that matter are the existing ones: whether intelligent recap is allowed in each meeting policy, whether meetings are transcribed, and who holds the licence. Microsoft Learn documents no admin setting specific to templates at the time of writing (December 2026). Users with Microsoft Copilot can choose customized recap summaries for transcribed meetings, subject to the applicable recap policy.

The practical consequence is support and expectation management. Two people reading the same meeting's recap may see differently organised notes, and a custom prompt can steer what the summary emphasises. Expect questions about why a colleague's recap "says something different", and about why users with Teams Premium but no Copilot licence may not see the option.

## Risk assessment

**Data exposure**
- No new data source is described: templates reformat AI-generated notes that Learn says are created from the meeting transcript and stored in an Exchange folder in participants' mailboxes. Where saved custom templates are stored is not yet documented.

**Security & identity**
- No change described: the feature adds no new connection, permission or identity in the sources.

**Autonomy & actions**
- A user's prompt shapes what the AI notes emphasise. Treat templated notes as AI output to check against the transcript. The control that removes AI notes altogether is the intelligent recap setting in the meeting policy (row 1).

**Change & support**
- Different users can format the same meeting's notes differently, which can cause confusion when recaps are compared or forwarded. Licence-related visibility questions are likely where Teams Premium and Microsoft Copilot licences are mixed.

## Cost and licensing

- **Licence.** Learn's intelligent recap page requires a Microsoft 365 subscription that includes Teams (or a Microsoft 365 subscription without Teams plus a separate Teams licence), and a Teams Premium or Microsoft Copilot licence assigned to users; that requirement is for intelligent recap in general. Microsoft's January 2026 Teams release notes state that customized recap summaries are available with a Microsoft Copilot license.
- **Meter.** No meter or per-use charge for templates is documented.
- **Indirect costs.** User guidance on when to use each template, and support time for licence-visibility questions.

## Scope

- **Users:** users with Microsoft Copilot, for transcribed meetings, subject to the applicable recap policy; licensing as in Cost and licensing.
- **Platforms:** Desktop and Mac, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item; no US Government clouds are listed there.
- **Release:** Launched; General Availability and Targeted Release on the roadmap item. Microsoft's December 2025 blog described a Public Preview rollout.
- **Prerequisites:** intelligent recap allowed by the organiser's meeting policy, and a saved transcript for the full intelligent recap experience in meetings. Learn says Copilot-licensed organisers of scheduled meetings can also get AI summaries in intelligent recap without a saved transcript; that exception is for intelligent recap generally. Microsoft's custom recap summary instructions require a transcribed meeting.
- **Admin roles:** Teams meeting policies are changed in the Teams admin center or with Teams PowerShell.

## Governance guidance

### Before rollout
- Check which meeting policies allow intelligent recap (Teams admin center > Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap), since templates have no setting of their own.
- Confirm the Transcription setting in the same policies, because the full recap experience in meetings needs a saved transcript.
- Take stock of which users hold Microsoft Copilot and Teams Premium licences (Billing > Licenses), so you can answer who should see the template options.

### At rollout
- Tell licensed users that Speaker summary, Executive report and custom templates change how their own recap notes are laid out, and that colleagues may see a different layout.
- Advise users to check AI notes against the transcript before forwarding a templated summary.

### After rollout
- Watch the Microsoft Learn intelligent recap pages and Message center for a template-specific setting.
- Record support tickets about missing template options against each user's licence to confirm which licence shows the feature in your tenant.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap, including AI meeting notes, is available for meetings an organiser creates</strong><br><small>User</small><br><small class="controls__note">On by default. The admin centre options are rolling out. The cmdlet reference says AllowIntelligentRecap has no effect yet; the Manage page says it turns recap off.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which the full recap experience depends on</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Copilot-licensed organisers of scheduled meetings can get AI summaries without a saved transcript.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Teams Premium or Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">Microsoft's January 2026 Teams release notes state that customized recap summaries are available with a Microsoft Copilot license.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use built-in or custom AI note templates, separately from intelligent recap</strong><br><small>Tenant</small><br><small class="controls__note">No template-specific setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to recap templates appears in the Teams admin center pages or the Set-CsTeamsMeetingPolicy reference at the time of writing (December 2026), so availability is governed indirectly: by the intelligent recap setting, by transcription, and by licence assignment. Meeting policy settings apply to meetings created by organisers who are assigned the policy, and Learn says intelligent recap policy changes apply to newly created meetings. The intelligent recap meeting type controls are documented as still rolling out, and the Set-CsTeamsMeetingPolicy reference carries a note that the AllowIntelligentRecap setting "will have no effect" because the feature is not fully released, which disagrees with the Manage intelligent recap page; test in your tenant before relying on it.

## Open questions

- Where are saved custom templates stored, and what retention and eDiscovery support is available for them?
- Will Microsoft add an admin setting to turn templates off, or to publish organisation-wide templates? Watch Message center and the Manage intelligent recap page.
- Is the feature still in Public Preview, as the December 2025 blog said, or generally available, as the roadmap item now states?

<!-- rationale
risk: Low. Templates reshape notes that intelligent recap already generates from the meeting transcript; no new data source is described, and the intelligent recap policy governs recap availability, while custom recap summaries require a transcribed meeting.
cost: Medium. Customized recap summaries require a Microsoft Copilot licence; tenants that do not already license the intended users must budget for that entitlement, as well as communication and support time. No template-specific meter is published.
impact: Medium. Users with Microsoft Copilot can choose customized recap summaries for transcribed meetings, subject to the applicable recap policy, on Teams desktop or Mac; nothing changes for people who do not use them, and admins have no template-specific setting to manage.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Governance controls: row 1 and paragraph after table / applicability: The current cmdlet reference says AllowIntelligentRecap has no effect because the feature is not fully released, disagreeing with the management page. | Found: Set this parameter to `$false` to turn off Intelligent Recap for meetings with or without a saved transcript. This setting doesn't turn off Copilot. For newly created meetings that save a transcript, Teams honors the configured value of this policy. | Fix: Remove the obsolete no-effect warning and the claimed disagreement from controls[0].note, the matching rendered row and the paragraph after the table. Replace those warning clauses with: 'The cmdlet reference says AllowIntelligentRecap controls intelligent recap and is honored for newly created meetings that save a transcript; it does not apply retroactively to earlier meetings.' Source: https://learn.microsoft.com/en-us/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps. Remove 'test in your tenant before relying on it' as the conclusion of that claimed disagreement; keep the separate warning that meeting-type controls are rolling out. | Source: https://learn.microsoft.com/en-us/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
-->
