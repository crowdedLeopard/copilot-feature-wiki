---
title: "Microsoft Teams: export Copilot meeting responses to Word and Excel"
slug: "microsoft-teams-copilot-in-teams-meetings-responses-can-be-exported-to-word-and-excel"
roadmapId: 481352
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in Teams meetings offers an 'edit in' Word or Excel option on long or table-formatted responses. It is rolling out to Copilot-licensed users; admins should check who can restrict copying in meetings."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Comes with Copilot in Teams meetings, whose prerequisite is an add-on Microsoft Copilot licence for intended users. Meeting options in sensitivity labels and custom meeting templates, which enforce the copy restriction, require Teams Premium."
audiences: ["m365-admin","compliance","end-user"]
tags: ["teams","m365-copilot","word","excel","meeting-policy","sensitivity-labels","teams-premium","data-export","meeting-controls"]
sources:
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Manage chat for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    kind: "learn"
  - title: "Considerations to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot-considerations"
    kind: "learn"
  - title: "Use sensitivity labels to protect calendar items, Teams meetings, and chat"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings"
    kind: "learn"
  - title: "IT admins - Create a custom meeting template in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/create-custom-meeting-template"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 481352"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481352"
    kind: "roadmap"
  - title: "Which users hold the add-on Microsoft Copilot licence that Copilot in meetings needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the add-on Microsoft Copilot licence that Copilot in meetings needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["meeting-policy","sensitivity-labels","teams-premium","microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings","intelligent-recap"]
controls:
  - governs: "Whether organisers can stop participants copying or forwarding meeting chat, captions and transcripts"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts"
      docs: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -CopyRestriction $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "On by default. Off removes the option from organisers. Per the roadmap, export needs copying allowed in the meeting. The admin policy cannot force the restriction on."
  - governs: "Organisers' default Copilot option in meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    note: "Off sets the organiser's default to Off; organisers can change it to Only during the meeting or During and after the meeting."
  - governs: "Which users hold the add-on Microsoft Copilot licence that Copilot in meetings needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Decides who can use Copilot in Teams meetings at all, and so who sees the export option."
  - governs: "Tenant or policy switch for exporting Copilot meeting responses to Word and Excel"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this option at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2025-05-01T23:15:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: export of Copilot meeting responses to Word and Excel, the copy restriction that gates it, and conflicting Purview guidance on label inheritance."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 47
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "2cb2cbd569e57693cab419f618575a75"
---

## What's changing

Copilot in Teams meetings gains an 'edit in' option that sends a Copilot response into a new Word document or Excel file. Microsoft Learn does not describe this option yet, so what follows about its behaviour is the roadmap item's description.

The roadmap item states that the Word option appears on Copilot responses longer than 1,300 characters and opens a Word document with the response written into it, and that the Excel option appears on responses formatted as a table and opens an Excel file with the table added. Each user chooses whether to use it on a given response. Export is available only when the meeting is set to allow copying or forwarding of meeting chat, live captions, transcript and Copilot responses, and the exported file inherits the meeting's sensitivity label (the roadmap notes that sensitivity labels for meetings are available to Teams Premium users).

That last point does not match current Microsoft Purview guidance. The Purview page on managing Microsoft 365 Copilot states that sensitivity labels that protect Teams meetings and chat "aren't currently recognized by Copilot and agents", that copying chat data can't be prevented for a destination item, and that the label can't be inherited. Treat label inheritance on exported files as something to test.

The roadmap item is **Rolling out**, with a target of May CY2025, for General Availability and Targeted Release, in the Worldwide (Standard Multi-Tenant) cloud, on Desktop and Mac.

## Why it matters

Copilot's meeting answers summarise what people said, including in meetings where transcripts are tightly held. With this change a participant can turn one into a Word or Excel file, which can then be edited and shared like any other document; Microsoft has not documented where that file is saved. The roadmap item makes the meeting's copy and forward restriction the gate, so tenants that never use that restriction, or that let organisers ignore it, have no export barrier beyond the Copilot licence.

If nobody acts, the option reaches Copilot-licensed users as it rolls out; no admin switch specific to it is documented. The decision for service owners is whether sensitive meetings are already covered by a label or template that enforces the copy restriction, because the Teams admin policy alone cannot force organisers to use it.

## Risk assessment

**Data exposure**
- Exported responses carry meeting content (who said what, decisions, tables of actions) into Word and Excel files. The roadmap gates export on the meeting's copy and forward restriction; meetings without it, or whose organiser leaves it off, allow export.
- The roadmap says exports inherit the meeting's sensitivity label, but the Purview Copilot considerations page says meeting labels are not currently recognised by Copilot and cannot be inherited. Until tested, assume exported files may be unlabelled.

**Security & identity**
- No change to sign-in or permissions is described. The export is a user action on the user's own Copilot response.

**Autonomy & actions**
- No autonomous action is described: the roadmap presents 'edit in' as an option on a response that the user chooses.

**Change & support**
- Users may expect the option on every response; the roadmap limits it to responses over 1,300 characters (Word) or in table form (Excel), and to meetings that allow copying. Expect questions when it is missing.
- Depending on Microsoft Purview retention policies, Copilot prompts and responses in meetings might be retained for compliance; the exported file is a separate item.

## Cost and licensing

**Licence.** The option is part of Copilot in Teams meetings. The Teams page *Manage Teams meeting transcription* lists its prerequisite as "An add-on Microsoft Copilot license for intended users". Microsoft publishes no separate licence, price or meter for the export option at the time of writing (November 2026).

**Enforcing the copy restriction.** The *Manage chat for sensitive Teams meetings* page states that meeting options in sensitivity labels and custom meeting templates require Teams Premium. Tenants without Teams Premium can let organisers use the restriction but cannot enforce it with a label or template.

**Indirect costs.** Admin time to review meeting policies and labels, and to brief users on when export is blocked.

## Scope

- **Users:** meeting participants with the add-on Microsoft Copilot licence, in meetings where Copilot is available.
- **Platforms:** Desktop and Mac, as the roadmap record lists them.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability and Targeted Release.
- **Conditions (roadmap):** Word export on responses over 1,300 characters; Excel export on table-formatted responses; only where the meeting allows copying or forwarding of chat, captions, transcript and Copilot responses.
- **Out of scope:** Copilot in Teams meetings is not available in end-to-end encrypted meetings, per the Teams Copilot page.

## Governance guidance

### Before rollout
- Check the **Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts** setting in each Teams meeting policy, so organisers of sensitive meetings keep the option to block copying and export.
- Decide with the compliance team which meeting types need the restriction enforced, and set it in a Teams Premium sensitivity label or custom meeting template for those types.
- Review the **Copilot** setting in Teams meeting policies for groups whose meetings should not use Copilot at all.
- Confirm which users hold the add-on Microsoft Copilot licence, since they are the ones who see the option.

### At rollout
- Test export in a labelled meeting on Teams desktop and note whether the Word or Excel file carries the meeting's label, given the conflicting Purview guidance.
- Tell meeting organisers that turning on the copy and forward restriction also stops Copilot responses being exported, per the roadmap.

### After rollout
- Check where exported files land and whether their sharing matches your policy for meeting content.
- Revisit the Purview Copilot considerations page for a change to its statement that meeting labels are not inherited by Copilot.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can stop participants copying or forwarding meeting chat, captions and transcripts</strong><br><small>User</small><br><small class="controls__note">On by default. Off removes the option from organisers. Per the roadmap, export needs copying allowed in the meeting. The admin policy cannot force the restriction on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts <a href="https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -CopyRestriction $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisers' default Copilot option in meetings and events</strong><br><small>User</small><br><small class="controls__note">Off sets the organiser's default to Off; organisers can change it to Only during the meeting or During and after the meeting.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the add-on Microsoft Copilot licence that Copilot in meetings needs</strong><br><small>User</small><br><small class="controls__note">Decides who can use Copilot in Teams meetings at all, and so who sees the export option.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or policy switch for exporting Copilot meeting responses to Word and Excel</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this option at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to the export option is documented; it follows the meeting's copy and forward restriction, per the roadmap.

- The Teams admin policy can allow or prevent organisers from using the copy restriction but, as Microsoft's page puts it, "can't enforce the use of the feature". To enforce it, use a sensitivity label with **Prevent copying and forwarding of meeting chat, live caption, and transcripts** ([Use sensitivity labels to protect calendar items, Teams meetings, and chat](https://learn.microsoft.com/purview/sensitivity-labels-meetings)) or a custom meeting template ([Create a custom meeting template](https://learn.microsoft.com/microsoftteams/create-custom-meeting-template)); both need Teams Premium.
- Meetings with a sensitivity label that prevents copying chat content override the Teams admin policy.
- The meeting policy **Copilot** setting sets the organiser's default; organisers can change it, so it is not a block on Copilot use. Licence assignment is what decides who can use Copilot in meetings.

## Open questions

- Where is the Word document or Excel file saved (OneDrive, the meeting's storage, or elsewhere), and with what sharing permissions? Watch the Copilot in Teams meetings support pages.
- Does the exported file really inherit the meeting's sensitivity label, given that the Purview Copilot considerations page says meeting labels are not recognised or inherited by Copilot? Watch that page and Message center.
- Is the export option governed by the meeting's copy restriction alone, or also by the organiser's meeting policy setting when no label or template applies?
- Will Microsoft add a tenant or policy setting to turn off export to Word and Excel independently of copy restriction? Watch the Set-CsTeamsMeetingPolicy reference.
- Is the option coming to Teams on the web and mobile, which the roadmap record does not list?

<!-- rationale
risk: Medium. Copilot answers drawn from a meeting can leave the meeting as editable Word and Excel files; the roadmap ties export to the meeting's copy and forward restriction, which organisers set and admins can only enforce through labels or templates.
cost: Low. Copilot in Teams meetings already needs the add-on Microsoft Copilot licence; Microsoft publishes no separate licence or meter for the export option, so the known cost is admin and communication time.
impact: Medium. Copilot-licensed meeting participants on Teams desktop and Mac see the new option on qualifying responses; people without the licence and admins see nothing new.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: final bullet / applicability: The Copilot meeting-policy setting is generally a default that organisers can change. | Found: On with saved transcript required | EnabledWithTranscript | This is the default value. ... This option is enforced; organizers can't change this value. | Fix: Replace 'The meeting policy Copilot setting sets the organiser's default; organisers can change it, so it is not a block on Copilot use' with 'Setting the meeting policy Copilot option to Off sets the organiser's default to Off, but organisers can change it; Off is therefore not an enforced block on Copilot use.' Keep the controls[1] note unchanged. Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription
- [contradicted, blocker] Why it matters: first paragraph / applicability: Meetings without the copy restriction have no export barrier beyond the Copilot licence. | Found: Off | During and after the meeting | Licensed users can't interact with Copilot unless another participant with permission to transcribe turns on transcription for this meeting. | Fix: Replace 'so tenants that never use that restriction, or that let organisers ignore it, have no export barrier beyond the Copilot licence' with 'so meetings where copying is allowed are not blocked from export by that restriction; users still need access to Copilot and a qualifying response'. The Teams Copilot page also documents transcription-dependent availability and end-to-end-encryption exclusion: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing / record: Copilot meeting responses offer an 'edit in' export option for Word or Excel. | Found: Now, certain responses from Copilot in Teams meetings will have an option to ‘edit in’ Word or Excel. | Fix: Keep 'edit in' when quoting the roadmap, but describe the current buttons as 'Open in Word' and 'Open in Excel', as documented at https://support.microsoft.com/office/get-started-with-copilot-in-microsoft-teams-meetings-0bf9dd3c-96f7-44e2-8bb8-790bedf066b1. Add that page to sources.
- [supported, minor] Why it matters; Cost and licensing; Governance controls; rationale: risk / applicability: A meeting template or sensitivity label can require organisers to prevent copying or forwarding. | Found: You can require organizers to prevent copying or forwarding of chat messages, live captions, and transcripts with a meeting template or sensitivity label. | Fix: Qualify the label-enforcement statement with: 'Configured label meeting options cannot be enforced for participants or organisers using Teams clients that do not meet Microsoft's client requirements.' Cite https://learn.microsoft.com/purview/sensitivity-labels-meetings#requirements. | Source: https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings
- [supported, minor] front matter: licensing; Cost and licensing; Scope; controls[2].note; rationale: cost and impact / licensing: The export option is included within Copilot in Teams meetings, whose admin page requires an add-on Microsoft Copilot licence for intended users. | Found: Prerequisites: An add-on Microsoft Copilot license for intended users. | Fix: Keep model 'included' and the cited Teams prerequisite. Add to Cost and licensing: 'The general Microsoft Copilot overview also lists Teams meeting summarisation, transcription and action items under Microsoft 365 Copilot (Basic), described as access without the Copilot add-on; it does not specifically establish entitlement to this export option.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview#copilot-features-in-microsoft-365-apps. Qualify exclusive statements about licence holders as the requirement stated by the Teams meetings admin page. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription
- [supported, minor] What's changing: first paragraph / absence: Microsoft Learn does not describe this export option, so the briefing attributes its behaviour to the roadmap. | Found: Searched: Teams edit in Word; Teams 1300 Copilot; Copilot Teams meetings edit in Word Excel export responses 1300 saved OneDrive. Read Teams admin pages and search excerpts; no Learn feature description found. Microsoft Support does describe Open in Word and Open in Excel. | Fix: Replace 'Microsoft Learn does not describe this option yet, so what follows about its behaviour is the roadmap item's description' with 'Microsoft Support documents Open in Word for responses over 1,300 characters and Open in Excel for table-formatted responses; the roadmap additionally says exports inherit the meeting label.' Cite https://support.microsoft.com/office/get-started-with-copilot-in-microsoft-teams-meetings-0bf9dd3c-96f7-44e2-8bb8-790bedf066b1.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: The exported Word or Excel content can be edited and shared for collaboration. | Found: Edit Copilot's responses in Word or Excel. Copilot in Teams for meetings can help your team get started on important documents that can be exported to Word or Excel for further collaboration. | Fix: Add https://support.microsoft.com/office/get-started-with-copilot-in-microsoft-teams-meetings-0bf9dd3c-96f7-44e2-8bb8-790bedf066b1 to sources; it documents editing and collaboration for this export. | Source: https://support.microsoft.com/office/get-started-with-copilot-in-microsoft-teams-meetings-0bf9dd3c-96f7-44e2-8bb8-790bedf066b1
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: The checklist tells readers to enforce the copy restriction with a sensitivity label or custom meeting template, but neither enforcement control has a corresponding row. | Found: set it in a Teams Premium sensitivity label or custom meeting template for those types. The table instead lists organiser permission, Copilot policy, licence assignment and an absent export switch. | Fix: The 'Decide with the compliance team' checklist step names label or template enforcement without a corresponding controls-table row. Remove 'and set it in a Teams Premium sensitivity label or custom meeting template for those types' from that checklist step; retain the verified enforcement explanation under Governance controls.
-->
