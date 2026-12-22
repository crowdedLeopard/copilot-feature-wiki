---
title: "PowerPoint on Mac: reference a Teams meeting or chat when creating a presentation with Copilot Agent Mode"
slug: "m365-copilot-reference-a-teams-meeting-or-chat-when-creating-a-presentation-with-agent-mod"
roadmapId: 555885
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Agent Mode in PowerPoint on Mac can now use a Teams meeting or chat as source material for a new deck. Launched for Worldwide; Microsoft has not stated a default or explained its Basic/Premium licence boundary for this option, so review fit."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's service description lists Edit with Copilot in PowerPoint (previously marketed as Agent Mode) as a Premium feature requiring a Microsoft 365 Copilot licence; the overview lists presentation creation and editing under Basic. Microsoft does not explain that boundary for this Teams-reference option, and no price or meter for it is published."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["powerpoint","m365-copilot","teams","meeting-transcripts","macos","licensing"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Get started editing with Copilot in Office"
    url: "https://support.microsoft.com/office/copilot-frontier/get-started-editing-with-copilot-in-office"
    kind: "docs"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 555885"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555885"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 555883"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555883"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 555884"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555884"
    kind: "roadmap"
videos: []
related: ["meeting-transcripts","m365-copilot-reference-files-saved-in-sharepoint-libraries-and-onedrive-folders-whe-555897","m365-copilot-attach-and-reference-an-image-when-creating-a-presentation-with-copilot-in-po"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot add-on licence for Copilot in PowerPoint"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Existing route, not a switch for this option. The service description lists Edit with Copilot in PowerPoint as a Premium feature requiring a Microsoft 365 Copilot licence. Needs at least License or User Administrator."
  - governs: "Whether users with a meeting policy can transcribe meetings and group calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity \"Your Policy Name\" -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Existing Teams control, not a switch for this option. Microsoft says Copilot needs transcription or recording to reference meeting content after a meeting ends; whether this option reads transcripts is not yet published."
confidence: "medium"
created: "2026-11-24"
updated: "2026-12-22"
roadmapModified: "2026-06-03T23:00:57"
changes:
  - date: "2026-11-24"
    note: "First briefing for the Mac item: referencing a Teams meeting or chat in Copilot Agent Mode, launched; default, licence experience and permission model not yet published."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected: replaced the claim that Microsoft has not said whose permissions apply with its documented view-permission statement, and removed the unsupported claim about the deck's own sharing."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: in-app Copilot without the add-on licence is now limited to Microsoft 365 Copilot (Basic), not Copilot Chat (Basic); replaced the 'new file' claim with the release-note wording; removed a checklist item with no control row; added the Web and Desktop roadmap items to sources."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-22"
    note: "Corrected: the licence statements now give the service description's listing of Edit with Copilot in PowerPoint (previously marketed as Agent Mode) as a Premium feature, and keep only the unexplained Basic/Premium boundary as open."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-22"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 56
  unconfirmed: 1
  contradicted: 0
  attempts: 2
  hash: "35f6519b38521d706ca4101fe33dd064"
---

## What's changing

Copilot in PowerPoint can now use a referenced Teams meeting or chat as context when a user creates a presentation with Agent Mode. This roadmap item covers the Mac. The roadmap item states: "You can now reference a Teams meeting or chat when creating a presentation with Agent Mode in PowerPoint."

Microsoft's Microsoft 365 Copilot release notes (entry dated July 01, 2026, listing Windows, Web and Mac) describe the user steps: open PowerPoint and start Copilot, enter a prompt that references the Teams meeting or chat to use, and press Enter, and Copilot creates a presentation using the referenced Teams content. The entry says the integration "supports referencing meetings and chat messages securely within the presentation creation process"; it gives no permission details and does not say what content of a meeting (for example a transcript) is read.

Microsoft lists the feature under three roadmap ids: 555883 for Web, 555884 for Desktop and this one, 555885, for Mac. The records give the same status, target date, cloud and release phase; only the platform differs. The release-note entry cites all three ids.

The roadmap record gives status Launched, a target of March CY2026, release phase General Availability and cloud Worldwide (Standard Multi-Tenant). Neither the record nor the release-note entry states a default for the option, and Microsoft Learn has no page specific to this feature beyond that entry.

## Why it matters

This puts Teams conversations, which often hold decisions, names and figures that were never meant for a slide deck, one prompt away from a new presentation. Expect decks that quote or summarise meetings and chats, and expect them to be shared more widely than the original meeting or chat was. The exposure to plan around is what happens to the deck afterwards.

Microsoft has not stated what happens on arrival, so no source says existing behaviour changes or that an administrator has to switch anything. Users who already use Agent Mode in PowerPoint on Mac may find the option on their own; plan a short communication and a check of your Teams transcription settings rather than a rollout project.

## Risk assessment

**Data exposure**
- Copilot builds a deck from a meeting or chat the user names in the prompt. Microsoft's release note calls this secure but gives no permission details. Microsoft states that Copilot only surfaces organizational data to which the individual user has at least view permissions, so confirm in a test that a user cannot pull in a meeting or chat they could not already open.
- Copilot creates a presentation using the referenced Teams content. Meeting or chat content that was limited to attendees can end up in a deck that is shared more widely, so check how decks created this way are labelled and shared. See [Sensitivity labels](/concepts/sensitivity-labels/).
- Microsoft's Copilot requirements page says that to allow Copilot to reference meeting content after a meeting ends, you configure transcription or recording. Whether this option relies on a transcript is not yet published. See [Meeting transcripts](/concepts/meeting-transcripts/).

**Security & identity**
- No change to sign-in, consent or admin roles is described for this option.

**Autonomy & actions**
- The user writes the prompt and names the meeting or chat; the release-note steps describe no background or scheduled action. Agent Mode creates the presentation from that prompt.

**Change & support**
- Expect questions from Windows and web users, because this item lists Mac only and those platforms are separate roadmap items (555884 and 555883), although the release-note entry lists all three.
- Expect questions about why some users see the option and others do not, because Microsoft does not explain how its Basic/Premium boundary applies to this option.

## Cost and licensing

Microsoft's Microsoft Copilot overview says users with the Microsoft 365 Copilot add-on licence have access to the full experience of Copilot in Word, Excel, PowerPoint and OneNote. Users with Microsoft 365 Copilot (Basic) can use Copilot in those apps without the add-on licence, subject to fair use limits; Copilot Chat (Basic) does not include that in-app access. Availability depends on tenant configuration and licence. Its list of Microsoft 365 Copilot (Basic) PowerPoint features reads "Create presentations from prompts or existing content, summarize presentations or edit presentations", and the Premium experience includes everything in Basic.

Microsoft's service description lists Edit with Copilot in PowerPoint as a Premium feature requiring a Microsoft 365 Copilot licence, while the overview lists general presentation creation and editing under Basic. Microsoft's support page on editing with Copilot says that in previous releases this was marketed as "Agent Mode". Microsoft does not explain that boundary for this Teams-reference option, and the release-note entry names no licence. A price, meter or credit rate for this option is not yet published. The indirect cost is admin time to brief users and to review Teams transcription settings and deck sharing.

To see or change who holds the add-on licence, use the licence row in the controls table.

## Scope

The roadmap record lists the Mac platform, the Worldwide (Standard Multi-Tenant) cloud and General Availability, with status Launched and a target of March CY2026. Other clouds are not listed on this item. Web (555883) and Desktop (555884) are separate roadmap items.

The feature is part of Copilot in PowerPoint. The Microsoft Copilot overview describes the full experience as needing the Microsoft 365 Copilot add-on licence; without it, users with Microsoft 365 Copilot (Basic) can use Copilot in the apps, while Copilot Chat (Basic) does not include that in-app access. The service description lists Edit with Copilot in PowerPoint as a Premium feature requiring a Microsoft 365 Copilot licence. Other prerequisites specific to this option, such as whether a Teams transcript must exist, are not yet published.

## Governance guidance

### Before rollout
- Confirm which Mac users hold the Microsoft 365 Copilot add-on licence in the Microsoft 365 admin center (licence row in the controls table), because the overview ties the full Copilot in PowerPoint experience to that licence.
- Review the Teams meeting policy **Transcription** setting for the users who would reference meetings (Teams admin center row in the controls table), because Microsoft says Copilot needs transcription or recording to reference meeting content after a meeting ends.

### At rollout
- Test with a Mac user who is an attendee of a meeting and one who is not, to validate the documented user-permission boundary.
- Test with and without the add-on licence to see whether the option appears, since Microsoft does not explain how its Basic/Premium boundary applies to it.
- Tell Windows and web users that their platforms have separate roadmap items, even though the release-note entry lists them.

### After rollout
- Collect user reports of decks that reused content from a restricted meeting or chat, and review how those decks were shared.
- Watch the Microsoft 365 Copilot release notes and the roadmap item for any setting, default or licence statement for this option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot add-on licence for Copilot in PowerPoint</strong><br><small>User</small><br><small class="controls__note">Existing route, not a switch for this option. The service description lists Edit with Copilot in PowerPoint as a Premium feature requiring a Microsoft 365 Copilot licence. Needs at least License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users with a meeting policy can transcribe meetings and group calls</strong><br><small>User</small><br><small class="controls__note">Existing Teams control, not a switch for this option. Microsoft says Copilot needs transcription or recording to reference meeting content after a meeting ends; whether this option reads transcripts is not yet published.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &quot;Your Policy Name&quot; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's release-note entry names no admin setting for this option at the time of writing (November 2026). The two rows in the table are existing controls an administrator uses today, not switches for this option: one decides who holds the Copilot add-on licence, the other whether Teams meeting transcription is allowed.

Microsoft's licence page says you must be at least a License or User Administrator to assign licences. The Teams transcription page says that when organizers turn off Microsoft Copilot in Teams meetings and events, recording and transcription are also turned off, and that transcripts are stored together with meeting recordings in OneDrive and SharePoint storage. Whether this option reads those transcripts is not yet published.

## Open questions

- Does referencing a meeting need a saved transcript or recording? Watch the Microsoft 365 Copilot release notes and the Microsoft Copilot requirements page.
- Is the option on by default for users who already have Agent Mode in PowerPoint on Mac, or does an administrator have to turn something on? Watch Message center and the release notes.
- Does referencing a Teams meeting or chat in Agent Mode fall under Edit with Copilot, which the service description lists as Premium, or under the presentation creation the overview lists for Basic? Watch the Microsoft Copilot service description and overview.
- Does an admin setting exist to limit this option for some users without removing Copilot in PowerPoint entirely? Watch the release notes and the Copilot admin documentation.

<!-- rationale
risk: Medium. Teams meeting and chat content becomes a source for new decks, and Microsoft's release note names no setting for this option; existing Teams transcription and licence controls cover it only in part.
cost: Low. The only cost the sources show is admin time; Microsoft's service description lists Edit with Copilot in PowerPoint as a Premium feature requiring a Microsoft 365 Copilot licence, the overview lists presentation creation under Basic, and no price or meter for this option is published.
impact: Low. Only Mac users of Copilot in PowerPoint who build decks with Agent Mode will see the option; Windows and web are separate roadmap items.
-->

<!-- verifier-findings (2026-12-22, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: licensing.model / licensing: This Teams-reference option has a mixed licensing model. | Found: Searched: "PowerPoint" "Teams" "Agent Mode" "license"; "PowerPoint" "reference a Teams" licensing pricing. Read service description, overview, licensing options and editing support; none establishes mixed entitlement for this option. | Fix: Set licensing.model to "included": the service description lists Edit with Copilot in PowerPoint as requiring Microsoft 365 Copilot, and the support page identifies Agent Mode as its former name. Retain the existing notes reporting the overview's broader Basic listing and the unexplained option-specific boundary. Those differing descriptions do not establish a mixed licensing model.
-->
