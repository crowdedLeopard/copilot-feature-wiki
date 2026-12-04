---
title: "Microsoft Teams: choose or create templates for AI-generated notes in meeting recap"
slug: "m365-copilot-customize-ai-generated-notes-in-meeting-recap"
roadmapId: 501540
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Users can reformat the AI-generated notes in Teams meeting recap with built-in templates (Speaker Summary, Executive Summary) or their own saved prompt templates. No template-specific admin switch is documented; recap policy and licensing gate it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Intelligent recap needs a Teams Premium or Microsoft Copilot licence on top of a Microsoft 365 subscription that includes Teams. Learn names no licence for recap templates specifically; a Microsoft Q&A moderator answer says they need Microsoft 365 Copilot."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","intelligent-recap","m365-copilot","teams-premium","meeting-policy","meeting-transcripts"]
sources:
  - title: "Microsoft 365 Roadmap 501540"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501540"
    kind: "roadmap"
  - title: "What's New in Microsoft 365 Copilot | November & December 2025"
    url: "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-365-copilot--november--december-2025/4469738"
    kind: "blog"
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
  - title: "Which license is needed for Teams custom summary templates - Microsoft Q&A"
    url: "https://learn.microsoft.com/answers/a/12658977"
    kind: "docs"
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
    note: "Learn does not say which of the two licences shows recap templates."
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
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 45
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "bbed64e404ada1798731c4b34c87ad7a"
---

## What's changing

Users can change the format of the AI-generated notes in a Teams meeting recap. Microsoft's November and December 2025 Microsoft 365 Copilot update describes two ready-made templates, a **Speaker Summary** that organises insights by participant and an **Executive Summary** that highlights key takeaways, and custom templates that a user designs with a free-text prompt describing the structure they want, which can be saved for reuse. The roadmap item describes the same capability as a way to put notes "into the format that works best for each person".

Microsoft Learn's admin pages for intelligent recap do not describe templates yet, so what follows about their behaviour comes from the roadmap item and Microsoft's blog. The notes themselves are part of intelligent recap: Learn lists AI meeting notes among the features users reach on the **Recap** tab after a meeting.

The roadmap item is marked Launched, with a target of December CY2025, release phases General Availability and Targeted Release, Desktop and Mac platforms, and the Worldwide (Standard Multi-Tenant) cloud. Microsoft's blog of 17 December 2025 described the feature as rolling out to Public Preview in December, so the two sources describe different stages of the same rollout.

## Why it matters

For most tenants this is a change in how licensed users read recap, not a change in what data is processed. Templates work on the AI notes that intelligent recap already produces, so the decisions that matter are the existing ones: whether intelligent recap is allowed in each meeting policy, whether meetings are transcribed, and who holds the licence. Microsoft Learn documents no admin setting specific to templates at the time of writing (December 2026), so if nobody acts, licensed users can choose to use them wherever recap is available.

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

- **Licence.** Learn's intelligent recap page requires a Microsoft 365 subscription that includes Teams (or a Microsoft 365 subscription without Teams plus a separate Teams licence), and a Teams Premium or Microsoft Copilot licence assigned to users. Learn does not say whether recap templates are available with Teams Premium alone; a Microsoft Q&A moderator answer (community support, not product documentation) states they require a Microsoft 365 Copilot licence.
- **Meter.** No meter or per-use charge for templates is documented.
- **Indirect costs.** User guidance on when to use each template, and support time for licence-visibility questions.
- **Not yet published.** A licence statement for templates on a Microsoft Learn page.

## Scope

- **Users:** people who can see intelligent recap for a meeting; licensing as in Cost and licensing.
- **Platforms:** Desktop and Mac, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item; no US Government clouds are listed there.
- **Release:** Launched; General Availability and Targeted Release on the roadmap item. Microsoft's December 2025 blog described a Public Preview rollout.
- **Prerequisites:** intelligent recap allowed by the organiser's meeting policy, and a saved transcript for the full intelligent recap experience in meetings. Learn says Copilot-licensed organisers of scheduled meetings can also get AI summaries without a saved transcript; whether templates apply to those summaries is not documented.
- **Admin roles:** Teams meeting policies are changed in the Teams admin center or with Teams PowerShell.

## Governance guidance

### Before rollout
- Check which meeting policies allow intelligent recap (Teams admin center > Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap), since templates have no setting of their own.
- Confirm the Transcription setting in the same policies, because the full recap experience in meetings needs a saved transcript.
- Take stock of which users hold Microsoft Copilot and Teams Premium licences (Billing > Licenses), so you can answer who should see the template options.
### At rollout
- Tell licensed users that Speaker Summary, Executive Summary and custom templates change how their own recap notes are laid out, and that colleagues may see a different layout.
- Advise users to check AI notes against the transcript before forwarding a templated summary.
### After rollout
- Watch the Microsoft Learn intelligent recap pages and Message center for a template-specific setting or licence statement.
- Record support tickets about missing template options against each user's licence to confirm which licence shows the feature in your tenant.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap, including AI meeting notes, is available for meetings an organiser creates</strong><br><small>User</small><br><small class="controls__note">On by default. The admin centre options are rolling out. The cmdlet reference says AllowIntelligentRecap has no effect yet; the Manage page says it turns recap off.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which the full recap experience depends on</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Copilot-licensed organisers of scheduled meetings can get AI summaries without a saved transcript.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Teams Premium or Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">Learn does not say which of the two licences shows recap templates.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use built-in or custom AI note templates, separately from intelligent recap</strong><br><small>Tenant</small><br><small class="controls__note">No template-specific setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to recap templates appears in the Teams admin center pages or the Set-CsTeamsMeetingPolicy reference at the time of writing (December 2026), so availability is governed indirectly: by the intelligent recap setting, by transcription, and by licence assignment. Meeting policy settings apply to meetings created by organisers who are assigned the policy, and Learn says intelligent recap policy changes apply to newly created meetings. The intelligent recap meeting type controls are documented as still rolling out, and the Set-CsTeamsMeetingPolicy reference carries a note that the AllowIntelligentRecap setting "will have no effect" because the feature is not fully released, which disagrees with the Manage intelligent recap page; test in your tenant before relying on it.

## Open questions

- Does a Teams Premium licence without Microsoft Copilot give access to the templates, or only to standard AI notes? Watch the intelligent recap Learn page.
- Where are saved custom templates stored, and are they covered by retention and eDiscovery like the AI notes in participants' mailboxes?
- Do templates apply to AI summaries generated without a saved transcript?
- Will Microsoft add an admin setting to turn templates off, or to publish organisation-wide templates? Watch Message center and the Manage intelligent recap page.
- Is the feature still in Public Preview, as the December 2025 blog said, or generally available, as the roadmap item now states?

<!-- rationale
risk: Low. Templates reshape notes that intelligent recap already generates from the meeting transcript; no new data source is described, and the existing intelligent recap and transcription policies still decide whether notes exist at all.
cost: Low. Intelligent recap already needs a Teams Premium or Microsoft Copilot licence; no separate licence or meter for templates is published, so the known cost is user communication and support time.
impact: Medium. Licensed users who read meeting recap on Teams desktop or Mac see new template options; nothing changes for people who do not use them, and admins have no template-specific setting to manage.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Prerequisites; Open questions / absence: Whether recap templates apply to AI summaries generated without a saved transcript is undocumented. | Found: AI summaries are only available for meetings that were transcribed. | Fix: Replace 'whether templates apply to those summaries is not documented' with 'Microsoft's custom recap summary instructions require a transcribed meeting.' Remove the corresponding open question. Add https://support.microsoft.com/en-us/office/customize-recap-summaries-in-microsoft-teams-04c45d0b-a729-4013-8351-beaa0dc2031c to sources. Keep the separate general-intelligent-recap exception, clearly distinguished from templates. | Source: https://support.microsoft.com/en-us/office/customize-recap-summaries-in-microsoft-teams-04c45d0b-a729-4013-8351-beaa0dc2031c
- [contradicted, blocker] Why it matters; Scope: Users; rationale: impact / licensing: Users licensed for intelligent recap can choose templates wherever recap is available. | Found: View meeting recaps in your desired format with customized recap summaries, available with a Microsoft Copilot license. Choose a ready-made summary template or create your own. | Fix: Replace the blanket availability sentence with: 'Users with Microsoft Copilot can choose customized recap summaries for transcribed meetings, subject to the applicable recap policy.' Use the same qualification in Scope: Users and the impact rationale. Cite the January 2026 entry at https://support.microsoft.com/en-us/office/what-s-new-in-microsoft-teams-d7092a6d-c896-424c-b362-a472d5f105de and the custom recap instructions at https://support.microsoft.com/en-us/office/customize-recap-summaries-in-microsoft-teams-04c45d0b-a729-4013-8351-beaa0dc2031c. | Source: https://support.microsoft.com/en-us/office/what-s-new-in-microsoft-teams-d7092a6d-c896-424c-b362-a472d5f105de
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; summary; Governance guidance / behaviour: Microsoft's December 2025 blog names an Executive Summary template that highlights key takeaways. | Found: or an Executive Summary that highlights key takeaways at a glance. | Fix: Keep Executive Summary as the historical blog wording, but add: 'Microsoft's current user instructions call this built-in template Executive report.' Cite https://support.microsoft.com/en-us/office/customize-recap-summaries-in-microsoft-teams-04c45d0b-a729-4013-8351-beaa0dc2031c and use Executive report in the current-user guidance. | Source: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-365-copilot--november--december-2025/4469738
- [supported, minor] Cost and licensing; licensing.notes; controls[2].note; Open questions; rationale: cost / absence: The cited Learn product documentation does not specify the recap-template license, leaving the page to rely on a Q&A answer. | Found: Searched: "Customize recap summaries" "license". Opened intelligent-recap-calls-meetings, Q&A 12658977, Customize recap summaries, and What's new in Microsoft Teams. Learn's recap article omits template licensing, but Microsoft's Support release notes state it. | Fix: Replace the documentation-gap wording and the licensing open question with: 'Microsoft's January 2026 Teams release notes state that customized recap summaries are available with a Microsoft Copilot license.' Cite https://support.microsoft.com/en-us/office/what-s-new-in-microsoft-teams-d7092a6d-c896-424c-b362-a472d5f105de#january-2026. Keep the Teams Premium-or-Copilot requirement explicitly limited to general intelligent recap.
- [contradicted, minor] rationale: risk / consistency: The existing intelligent recap and transcription policies decide whether notes exist at all. | Found: Can I allow intelligent recap while keeping recording and transcription turned off? Yes. First check the prerequisites, then configure the organizer's policy to prevent saved recordings and transcripts. | Fix: Replace the risk rationale's final clause with: 'the intelligent recap policy governs recap availability, while custom recap summaries require a transcribed meeting.' This also agrees with the briefing's own exception for scheduled meetings without saved transcripts. Cite https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings and https://support.microsoft.com/en-us/office/customize-recap-summaries-in-microsoft-teams-04c45d0b-a729-4013-8351-beaa0dc2031c. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts#faq
-->
