---
title: "Microsoft Teams: AI Interpreter for town halls and webinars"
slug: "microsoft-teams-ai-interpreter-for-teams-events"
roadmapId: 576711
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans AI audio interpretation for Teams town halls and webinars, on by default per MC1584666 and governed by the existing Interpreter settings. Check -AIInterpreter and the default voice before the February CY2027 target."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Teams requires a Teams license for each user in the organisation, except for joining meetings anonymously. Licensing specific to AI Interpreter for events is not yet published; MC1584666 names organisations with a Microsoft Copilot licence as those affected."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","interpreter-agent","meeting-policy","real-time","ai"]
sources:
  - title: "Microsoft Teams: AI Interpreter for Teams Events"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576711"
    kind: "roadmap"
  - title: "MC1584666: Microsoft Teams: Interpreter Agent for events"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1584666"
    kind: "message-center"
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
videos: []
related: ["interpreter-agent","meeting-policy","microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android","copilot-credits"]
controls:
  - governs: "Whether users can use Interpreter in Teams meetings, and per MC1584666 in events"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default. Learn documents this for meetings and lists Teams events as not supported; MC1584666 says events use the existing Interpreter admin controls."
  - governs: "Default voice option for Interpreter, and whether Simulate my voice can be chosen"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled (Simulate my voice) is the default. Learn documents it for meetings; MC1584666 says admins can use PowerShell to configure the default voice option."
  - governs: "A separate events setting for AI Interpreter, apart from the meeting policy"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1584666 states that events use the existing Interpreter admin controls and that there is no new policy."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Blunt fallback: stops town halls for organisers with this policy, not interpretation alone. The Set-CsTeamsEventsPolicy reference labels this policy as currently still in preview."
  - governs: "Whether organisers can create events with up to 1,000 attendees (webinars)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Blunt fallback: stops webinars for organisers with this policy, not interpretation alone. The Set-CsTeamsEventsPolicy reference labels this policy as currently still in preview."
confidence: "medium"
created: "2026-11-26"
updated: "2026-12-09"
roadmapModified: "2026-11-19T00:53:06"
changes:
  - date: "2026-11-26"
    note: "New briefing: AI Interpreter for Teams town halls and webinars, in development with a February CY2027 target."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: town hall caption languages without Teams Premium, consecutive interpretation prerequisites in the cost rationale, removed an unsupported claim about human interpreters, and noted the events policy is in preview."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Corrected the licensing model and added the Teams licence requirement; added MC1584666: on by default, existing Interpreter controls apply, rollout from late February 2027, and the default voice control."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-09"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 68
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c34028adf4eecd7865dc173f83c9f45c"
---

## What's changing

Microsoft plans to add real-time, AI-powered audio interpretation to Teams town halls and webinars. According to the roadmap item, organisers configure the supported languages for their event, and attendees follow the event in their preferred language as interpreted audio, which goes beyond translated captions.

Microsoft's notice MC1584666 adds detail. Organisers can turn on Interpreter and select up to 10 languages in event options when scheduling or any time before the event starts; languages cannot be added or removed after the event starts. Attendees turn Interpreter on during the event, choose a language and adjust the balance between original and interpreted audio. The voice options are **Simulate my voice**, which is the default, and **Automated voice**. The post states that Interpreter is on by default and that events use the existing Interpreter admin controls, with no new policy.

Microsoft Learn does not describe the events version yet: the [Interpreter agent](https://learn.microsoft.com/microsoftteams/interpreter-agent-teams) admin page still lists Teams events as not supported at the time of writing (December 2026). The post and the page disagree until Learn is updated.

The item is **In development**, with a target of **February CY2027**, for General Availability and Targeted Release. The record lists the Worldwide (Standard Multi-Tenant) cloud and the Android, Desktop, iOS, Mac and Web platforms. MC1584666 gives the rollout as Frontier from late February 2027, expected to complete by late March 2027, then General Availability (Worldwide) from late March 2027, expected to complete by late April 2027. The post sets no act-by date.

## Why it matters

Town halls and webinars are often the largest and most outward-facing Teams sessions an organisation runs, and can include external attendees. Interpreted audio means a spoken message reaches those audiences in words generated by an AI service rather than said by the presenter, and by default in a simulation of the presenter's voice, so communications and legal teams will want a say in when it is used. For meetings, Microsoft describes Interpreter as real-time speech-to-speech translation using Azure Cognitive Services, with a bot that transmits meeting audio for cloud-based processing; for events, MC1584666 states that original audio is analysed in real time and is not retained.

Because MC1584666 says Interpreter is on by default, organisers will be able to offer it in events once the rollout reaches them unless an administrator has turned Interpreter off with the existing PowerShell settings. Which policy is evaluated for an event, the organiser's or each attendee's, is not stated. The licence an organiser or attendee needs for events is not yet published.

## Risk assessment

**Data exposure**
- Event audio is sent for AI interpretation. MC1584666 states that original audio is analysed in real time and is not retained, and that voice samples and biometric data are never stored. For meetings, Microsoft documents that a bot transmits audio for cloud-based processing; Learn does not yet describe the processing path for events.

**Security & identity**
- **Simulate my voice** is the default voice option for events, per MC1584666. In meetings, the meeting policy's -VoiceSimulationInInterpreter parameter sets that default or hides the option. The post says admins can use PowerShell to configure the default voice option, without naming the parameter for events.

**Autonomy & actions**
- Interpretation speaks for the presenter in another language. A mistranslated announcement in a company-wide town hall reaches every listener of that language at once.

**Change & support**
- MC1584666 states there is no new policy for events: the existing Interpreter admin controls apply, while the Learn page has not yet been updated to list events as supported. The documented fallback that removes events entirely is the Teams events policy.
- Languages cannot be added or removed after an event starts, so the choice has to be made before the event begins.
- Organisers and helpdesk staff will need to explain the difference between translated captions and interpreted audio, and which licence each needs.

## Cost and licensing

**Licence for this feature:** Teams requires a Teams license for each user in the organisation, except for joining meetings anonymously, according to [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access). Licensing specific to AI Interpreter for events is not yet published. MC1584666 names organisations that use Teams town halls and webinars and have a Microsoft Copilot licence as those affected, without saying which licence an organiser or attendee needs.

**What the meetings version needs, for comparison:** the [Interpreter agent page](https://learn.microsoft.com/microsoftteams/interpreter-agent-teams), which lists Teams events as not supported, states that the Interpreter agent is available as part of the Microsoft Copilot license, with 20 hours of interpretation included per user per month. Consecutive interpretation in meetings is a usage-based billing experience that consumes [Copilot Credits](/concepts/copilot-credits/), charged to the eligible meeting organiser's applicable billing policy; MC1584666 describes interpretation in events as simultaneous. Microsoft's [meetings and events feature comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) instead lists Interpreter for meetings as "Premium or Microsoft Copilot"; the Interpreter prerequisites page lists Microsoft Copilot.

**Related events feature:** for live translated captions, the meeting or event organiser must have a Teams Premium licence, according to the [captions admin page](https://learn.microsoft.com/microsoftteams/meeting-transcription-captions). For events optimized for large audiences, such as town halls, organisers can preselect up to ten languages for attendees to use during the event without Teams Premium.

**Indirect costs:** admin time to decide policy, and organiser time to set languages and brief presenters. A meter, rate or included hours for events are not yet published.

## Scope

- **Events:** town halls and webinars, per the roadmap item and MC1584666, including breakout rooms in webinars. Ordinary Teams meetings are covered by the existing Interpreter agent, not this item.
- **Who configures it:** event organisers turn on Interpreter and choose the languages; attendees turn it on and pick a language, per MC1584666. Which roles or licences they need is not yet published.
- **Languages:** MC1584666 lists Chinese (Mandarin), Chinese (Traditional), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish, up to 10 per event. For meetings, the Learn page lists Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish.
- **Clouds:** Worldwide (Standard Multi-Tenant), as listed on the roadmap record.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Rollout:** Targeted Release and General Availability, target February CY2027; MC1584666 gives Frontier from late February 2027 and General Availability (Worldwide) from late March 2027.

## Governance guidance

### Before rollout
- Decide with communications and legal teams whether AI-interpreted audio, with **Simulate my voice** as the default, is acceptable in company-wide town halls and in public webinars.
- Check the current -AIInterpreter value in your Teams meeting policies, since MC1584666 says events use the existing Interpreter admin controls and Interpreter is enabled by default.
- Set -VoiceSimulationInInterpreter in your meeting policies to the default voice behaviour you want: Enabled, Disabled or VoiceSimulationDisabled.
- Check which events policies have **Events optimized for a large audience** and **Events up to 1k attendees** turned on, so you know which organisers could use the feature.

### At rollout
- Test a town hall and a webinar to confirm that your meeting policy settings govern Interpreter in events as MC1584666 describes, and record the result for the helpdesk.
- Brief town hall and webinar organisers that interpretation languages must be selected before the event starts, and on telling attendees that the audio is AI-interpreted.
- Add the language selection step to event production runbooks.

### After rollout
- Review a sample of interpreted events with organisers for accuracy in the languages your audiences use.
- Watch the Interpreter agent page for events to be listed as supported and for the events licensing model.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in Teams meetings, and per MC1584666 in events</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Learn documents this for meetings and lists Teams events as not supported; MC1584666 says events use the existing Interpreter admin controls.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default voice option for Interpreter, and whether Simulate my voice can be chosen</strong><br><small>User</small><br><small class="controls__note">Enabled (Simulate my voice) is the default. Learn documents it for meetings; MC1584666 says admins can use PowerShell to configure the default voice option.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -VoiceSimulationInInterpreter VoiceSimulationDisabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A separate events setting for AI Interpreter, apart from the meeting policy</strong><br><small>Tenant</small><br><small class="controls__note">MC1584666 states that events use the existing Interpreter admin controls and that there is no new policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Blunt fallback: stops town halls for organisers with this policy, not interpretation alone. The Set-CsTeamsEventsPolicy reference labels this policy as currently still in preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Blunt fallback: stops webinars for organisers with this policy, not interpretation alone. The Set-CsTeamsEventsPolicy reference labels this policy as currently still in preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

MC1584666 states that events use the existing Interpreter admin controls and that there is no new policy. The Interpreter agent page, which says you must use PowerShell to manage Interpreter for your entire organisation, documents -AIInterpreter and -VoiceSimulationInInterpreter in the meeting policy for meetings and -AIInterpreter in the calling policy for 1:1 VoIP calls, and still lists Teams events as not supported at the time of writing (December 2026). Neither source says whether the organiser's or each attendee's policy applies in an event. The Set-CsTeamsEventsPolicy syntax lists no interpretation parameter. The two events policy rows stop organisers creating town halls or webinars altogether, which removes far more than interpretation; if the value is changed to Off after an event is scheduled, the organiser can't run or start that event.

## Open questions

- Which policy decides Interpreter in an event: the organiser's or each attendee's meeting policy -AIInterpreter and -VoiceSimulationInInterpreter values? Watch the Interpreter agent page.
- Which licence does an organiser or attendee need for events, and does use count against the 20 hours included per user per month with a Microsoft Copilot licence? Watch MC1584666 and the Interpreter agent page.
- Can external and anonymous attendees listen to interpreted audio?
- Does interpreted audio appear in event recordings or transcripts?

<!-- rationale
risk: Medium. MC1584666 says Interpreter is on by default for town halls and webinars, with the speaker's simulated voice as the default option; the existing Interpreter PowerShell settings govern it, but Learn does not yet document them for events.
cost: Low. Licensing specific to events is not yet published, so the only known cost is admin and organiser time. MC1584666 names organisations with a Microsoft Copilot licence as those affected.
impact: Medium. Town hall and webinar organisers and their attendees notice it, in events where an organiser sets up interpretation languages.
-->

<!-- verifier-findings (2026-12-09, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Languages / behaviour: For meetings, the Interpreter guide lists Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. | Found: Interpreter supports the following languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish. | Fix: After the meetings language list, add: 'Microsoft's Teams admin release notes for May 20, 2026 also say Traditional Chinese is officially supported, although it is missing from this guide's list.' Cite https://learn.microsoft.com/officeupdates/teams-admin#may-20,-2026, whose text says 'Traditional Chinese is now officially supported.' | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] controls[1].api; Governance controls table; Risk assessment; Governance guidance / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled hides Simulate my voice. | Found: To hide the Simulate my voice option, use the following script: Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled | Fix: Keep the command and add to controls[1].note and the corresponding rendered note: 'The Interpreter guide documents VoiceSimulationDisabled, but the Set-CsTeamsMeetingPolicy reference currently lists only Enabled and Disabled as possible values.' The differing reference is https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-voicesimulationininterpreter. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] controls[1].note; Governance controls table / default: For meetings, VoiceSimulationInInterpreter defaults to Enabled, making Simulate my voice the default. | Found: By default, this parameter is set to enabled. | Fix: Keep the guide's stated default and add to controls[1].note and the corresponding rendered note: 'The Interpreter guide says Enabled is the default; the Set-CsTeamsMeetingPolicy reference instead lists Disabled as the default.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-voicesimulationininterpreter, whose parameter table says 'Default value: | Disabled'. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
-->
