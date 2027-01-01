---
title: "Microsoft Teams: Interpreter quality upgrade, custom dictionary support and Traditional Chinese"
slug: "microsoft-teams-enhancements-to-interpreter-quality-and-support-for-traditional-chinese"
roadmapId: 558434
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Interpreter in Teams meetings gets better recognition of names and industry terms, uses the tenant's Copilot custom dictionary and adds Traditional Chinese. Copilot-licensed users are affected; admins should review the dictionary."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Simultaneous Interpreter is available as part of the Microsoft Copilot licence, with 20 hours included per user per month, and Microsoft states its licensing and billing model is unchanged. Custom dictionary users also need a Microsoft Copilot licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","interpreter-agent","copilot-custom-dictionary","meeting-policy","calling-policy","m365-copilot","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 558434"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558434"
    kind: "roadmap"
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Manage custom dictionaries for Microsoft Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/copilot-custom-dictionary"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
videos: []
related: ["interpreter-agent","microsoft-teams-interpreter-simultaneous-mode-enhancements","microsoft-teams-consecutive-interpretation-in-interpreter","meeting-policy","meeting-transcripts"]
controls:
  - governs: "Whether users can use Interpreter, in simultaneous and consecutive modes, in Teams meetings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default. Microsoft states PowerShell must be used to manage Interpreter for the organisation."
  - governs: "Whether users can use Interpreter in 1:1 Teams VoIP calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Simultaneous interpretation only. Enabled by default."
  - governs: "Organisation terms used by Teams AI, uploaded as one dictionary per language"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot Custom Dictionary > Upload Dictionary > Upload"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-custom-dictionary"
    api: null
    note: "Requires the AI administrator role. Up to 1,000 terms per dictionary; a new upload replaces that language's dictionary."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-12-06"
    note: "New briefing: Interpreter quality update, custom dictionary support and Traditional Chinese, with the meeting and calling policy controls and the dictionary upload path."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: the AI administrator role is now stated as the dictionary page's requirement, not an exclusive one; replaced the 'takes no actions' line; removed the claim that no dictionary applies without action; extended the upload path to Upload; dropped the role-review step."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 78 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 72 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 85 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 88 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 86
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "952a7234ddc417d5e1daba7eb9ede089"
---

## What's changing

Interpreter, the Teams agent that translates speech in meetings in real time, gets a quality update. The roadmap item states that Interpreter now recognises people's names and common industry terms more accurately, supports the organisation's Custom Dictionary from the Microsoft 365 admin center so tenant-specific terms translate more consistently, and supports Traditional Chinese. Microsoft's Teams admin release notes for May 20, 2026 describe the same change as an update to Interpreter's simultaneous mode.

Interpreter itself is not new. In simultaneous mode it lets participants with a Microsoft Copilot licence listen to a meeting in their chosen language, and the meeting policy parameter that turns it on or off is enabled by default. So the improvements reach licensed users without an admin doing anything; the custom dictionary only helps once an AI administrator has uploaded one.

Two Microsoft pages do not yet match the release notes at the time of writing (December 2026). The Interpreter admin page lists its supported languages as Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish, with no separate entry for Traditional Chinese. The custom dictionary page says the dictionary currently only enhances the meeting transcript and does not mention Interpreter.

The roadmap record shows the item as Launched, targeted for April CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud, on Android, Desktop, iOS, Mac and Web.

## Why it matters

For most tenants this is a quiet improvement to a feature already in use, and the decision it creates is about the dictionary. The dictionary page describes one tenant-wide dictionary per language for transcription, and the release notes say Interpreter now uses it so preferred terms translate more consistently. Its contents therefore matter to more than transcripts.

Tenants with Traditional Chinese speakers will want to tell them it is supported and to check which dictionary language covers them: the dictionary page maps Chinese (Traditional) to the Chinese (Traditional, Taiwan) transcription language. If nobody acts, licensed users get the model improvements.

## Risk assessment

**Data exposure**
- The dictionary page says the dictionary must not contain confidential, sensitive or personal information, and that its data is used only within the organisation and not for AI model training. Do not load staff name lists to improve name recognition; the roadmap item attributes better name recognition to Interpreter itself.
- Interpreter sends meeting audio for cloud-based translation using Azure Cognitive Services, and Microsoft states voice samples are not stored.

**Security & identity**
- The custom dictionary page requires the AI administrator role to upload and manage dictionaries, and users cannot add terms. Check who holds that role before the dictionary becomes a translation input.

**Autonomy & actions**
- Interpreter performs real-time speech-to-speech translation using Azure Cognitive Services.

**Change & support**
- Support staff may be asked why Traditional Chinese is missing from the Interpreter admin page's language list, or why a term in the dictionary was not used, while the Learn pages and the release notes disagree.
- A new upload replaces the existing dictionary for that language, and the page allows up to 24 hours before it is available, so mistakes are not reversed instantly.

## Cost and licensing

- **Licence.** The Interpreter admin page states that Interpreter is available as part of the Microsoft Copilot licence, alongside an eligible Microsoft 365 base licence and an eligible Teams licence, and that 20 hours of interpretation is included per user per month, with access beyond that subject to available capacity. It also states that the existing licensing and billing model for simultaneous interpretation remains unchanged.
- **Dictionary.** The custom dictionary page lists the same three licences for users, including a Microsoft Copilot licence, and says the dictionary enhances meetings organised or initiated by Copilot-licensed users.
- **Meter.** Consecutive interpretation, a separate mode, consumes Copilot Credits; the release notes describe this update as a simultaneous-mode change.
- **Indirect cost.** Admin time to collect terms per language, up to 1,000 entries per dictionary.

## Scope

- **Users:** participants with a Microsoft Copilot licence, or Teams Rooms on Windows with a Teams Rooms Pro licence, per the Interpreter page.
- **Role:** AI administrator for the dictionary; Interpreter policy changes are made in PowerShell, per the Interpreter page.
- **Where:** the Interpreter page lists Teams desktop, mobile and web, Teams Rooms on Windows, scheduled and channel meetings, 1:1 Teams VoIP calls and VDI, and excludes Teams events, PSTN calls and Teams Rooms on Android. The dictionary page lists scheduled meetings and events, and excludes group and 1:1 calls.
- **Cloud and rollout:** Worldwide (Standard Multi-Tenant), General Availability and Targeted Release, per the roadmap record.

## Governance guidance

### Before rollout
- Confirm which meeting and calling policies have AIInterpreter enabled, since the parameter is enabled by default.
- Collect product names, acronyms and industry terms per language, leaving out personal and confidential data as the dictionary page requires.

### At rollout
- Upload a dictionary for each meeting language in the Microsoft 365 admin center, including Chinese (Traditional) where Traditional Chinese meetings are held.
- Tell Traditional Chinese speakers with a Microsoft Copilot licence that Interpreter now supports their language.
- Allow up to 24 hours after upload before testing a term in a meeting.

### After rollout
- Test a few dictionary terms in an Interpreter session to see whether they are applied, given that the dictionary page still describes transcript use only.
- Add new terms with Add entries rather than re-uploading, unless a full replacement is intended.
- Recheck the Interpreter admin page's language list for Traditional Chinese.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Interpreter, in simultaneous and consecutive modes, in Teams meetings</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Microsoft states PowerShell must be used to manage Interpreter for the organisation.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in 1:1 Teams VoIP calls</strong><br><small>User</small><br><small class="controls__note">Simultaneous interpretation only. Enabled by default.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisation terms used by Teams AI, uploaded as one dictionary per language</strong><br><small>Tenant</small><br><small class="controls__note">Requires the AI administrator role. Up to 1,000 terms per dictionary; a new upload replaces that language's dictionary.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot Custom Dictionary › Upload Dictionary › Upload <a href="https://learn.microsoft.com/microsoftteams/copilot-custom-dictionary" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Interpreter admin page states that PowerShell must be used to manage Interpreter for the whole organisation, so the Teams admin center has no row here. The meeting policy setting applies to both simultaneous and consecutive modes; the calling policy setting covers 1:1 VoIP calls in simultaneous mode only. The custom dictionary is managed at tenant level, and the page says group or user specific dictionaries are not currently supported. The Copilot settings page lists the same setting under Copilot > Settings > Other settings > Copilot custom dictionary.

## Open questions

- Does Traditional Chinese apply to both speaking and listening in Interpreter, and when will the Interpreter admin page list it? Watch the Interpreter admin page.
- Does Interpreter use the custom dictionary in 1:1 VoIP calls and in consecutive mode, or only in simultaneous meeting interpretation? Watch the custom dictionary page.
- Which dictionary language applies when Interpreter translates between two languages: the speaker's, the listener's, or both?
- Does the dictionary apply to Interpreter in meetings whose organiser has no Microsoft Copilot licence?

<!-- rationale
risk: Low. The update improves an existing feature that already runs under the same meeting and calling policies; the only new input is a tenant dictionary whose upload requires the AI administrator role.
cost: Low. Simultaneous interpretation stays under the Microsoft Copilot licence with its existing licensing and billing model; the new cost is admin time to build and maintain dictionaries.
impact: Medium. Users with a Microsoft Copilot licence who use Interpreter notice better accuracy, and Traditional Chinese speakers gain a supported language.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The tenant dictionary is the update's only new input. | Found: Searched: Teams Interpreter quality enhancements custom dictionary only new input Traditional Chinese May 20 2026; opened interpreter-agent-teams, copilot-custom-dictionary and teams-admin. Dictionary support is stated, but no exhaustive inventory of new inputs is given. | Fix: Replace 'the only new input is a tenant dictionary whose upload requires the AI administrator role' with 'the update adds support for a tenant dictionary whose upload requires the AI administrator role'. Dictionary support is stated at https://learn.microsoft.com/officeupdates/teams-admin and the role at https://learn.microsoft.com/microsoftteams/copilot-custom-dictionary.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs administrators to use Add entries, but that control operation has no row in the controls table. | Found: Checklist: 'Add new terms with Add entries rather than re-uploading, unless a full replacement is intended.' Table: meeting policy, calling policy and dictionary 'Upload Dictionary > Upload'; no Add entries operation. | Fix: Remove the After rollout bullet 'Add new terms with Add entries rather than re-uploading, unless a full replacement is intended.' Do not add a control row.
-->
