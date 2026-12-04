---
title: "Word and PowerPoint: talk to Copilot Chat by voice on desktop"
slug: "m365-copilot-copilot-voice-support-in-word-and-powerpoint"
roadmapId: 516569
topic: "m365-copilot"
products: ["PowerPoint","Word","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat in Word and PowerPoint desktop accepts spoken conversation as well as typed prompts; the item is Launched. No voice-specific admin switch is documented; the policy that turns it off removes all Copilot features in those apps."
status: "launched"
releasePhase: ["Current Channel","General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: "November CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Copilot overview says Microsoft 365 Copilot (Basic) users can use Copilot in Word and PowerPoint, and add-on (Premium) licence holders get the full experience. Which tier gets voice is not yet published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["m365-copilot","copilot-chat","word","powerpoint","speech","privacy","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap 516569"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516569"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
videos: []
related: ["m365-copilot-realtime-voice-interactions-in-word-and-powerpoint","m365-copilot-access-copilot-chat-in-your-m365-apps","m365-copilot-use-voice-for-q-and-a-during-read-aloud-in-word","enterprise-data-protection","group-policy"]
controls:
  - governs: "Whether Copilot features, voice included, are available in Word and PowerPoint"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy, UserContentDisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Not voice-specific: disabling it removes all Copilot features in Word, PowerPoint, Excel, OneNote and Outlook, and other connected experiences that analyse content."
  - governs: "A switch that turns off voice in Word and PowerPoint without turning off Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such switch at the time of writing (December 2026). For voice in Microsoft Copilot, Microsoft states there is no feature-specific toggle."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-04"
    note: "New briefing: roadmap item 516569 (voice in Copilot Chat for Word and PowerPoint desktop, Launched); no voice-specific admin switch or licence tier is documented."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Microsoft's Copilot privacy page covers stored prompts and responses for Word and PowerPoint, with Purview retention; only audio handling stays open. Removed the after-rollout retention, eDiscovery and audit check."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-04"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "65c67f985d1f671660f4562ac53ac198"
---

## What's changing

Copilot Chat in Word and PowerPoint on desktop now accepts voice: users talk to Copilot instead of typing. The roadmap description says users can "talk and interact with Copilot to brainstorm ideas, create content, and analyze information" and that, "same as text, voice understand documents, work and web context".

Microsoft Learn has no page for this roadmap item at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft's 2025 Copilot release notes (November 25, 2025) cover a related item, roadmap ID 481138: "Copilot now supports voice input, enabling natural, conversational interactions in the Microsoft 365 Copilot app on mobile, desktop and the web and across Microsoft 365 apps, starting with Outlook, Word and PowerPoint." Learn does not say how that entry relates to this item.

The roadmap record shows the item as Launched, with a preview date of November CY2025 and a target of December CY2025. It lists the Desktop platform, the Worldwide (Standard Multi-Tenant) cloud, and the Current Channel, General Availability and Preview release phases. Microsoft has not stated whether voice is on by default for users who already have Copilot in Word and PowerPoint.

## Why it matters

Voice adds a spoken input path to an existing Copilot surface rather than new data access: the roadmap says voice works on the same document, work and web context as text. The service-owner questions are who can use it, whether it can be switched off on its own, and what is kept from a spoken session. Microsoft has not stated what happens on arrival, and no source says existing Copilot behaviour in Word or PowerPoint changes beyond the new input option.

The practical problem is control granularity. Microsoft Learn documents no voice-specific setting, so an organisation that wants Copilot in Word and PowerPoint but not voice has no documented way to separate the two at the time of writing (December 2026). Expect support questions about microphones, shared offices and spoken answers being overheard.

## Risk assessment

**Data exposure**
- The roadmap says voice understands "documents, work and web context", so spoken prompts can be answered from the open file, work data and the web, as typed prompts are. Spoken prompts and answers can be overheard in shared spaces, which is a matter for user guidance.
- Microsoft's general Copilot privacy documentation covers interactions in Word and PowerPoint: prompts and responses are stored as Copilot activity history, and admins can use Microsoft Purview to set retention policies for chat interactions ([Data, Privacy, and Security for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy#data-stored-about-user-interactions-with-microsoft-copilot)).
- For voice in Microsoft Copilot (the Copilot app and Windows experience), Microsoft states that "Text transcripts from voice chats are stored and managed like regular Copilot conversations" and that "No user or Copilot audio is stored." Microsoft does not say whether audio from voice in Word and PowerPoint is handled the same way; confirm before relying on it.

**Security & identity**
- Microsoft states that users signing in with a Microsoft Entra work or school account to Microsoft Copilot Chat are covered by the enterprise data protection commitment.

**Autonomy & actions**
- The roadmap describes brainstorming, creating content and analysing information. It does not describe voice-triggered actions beyond what typed chat does; treat anything more as unconfirmed.

**Change & support**
- No voice-specific admin switch is documented. Turning off connected experiences that analyse content removes all Copilot features in Word and PowerPoint, which is a blunt instrument for a voice-only concern.

## Cost and licensing

No voice-specific licence, price or meter is published for this item at the time of writing (December 2026), and the roadmap record names none.

For the surrounding product, the [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Microsoft 365 Copilot (Basic) users, who do not have the add-on licence, "can use Copilot in Word, Excel, PowerPoint, and OneNote", while add-on (Premium) licence holders have "access to the full experience of Copilot in Word, Excel, PowerPoint, and OneNote". Copilot Chat (Basic) users "don't have access to Copilot in Word, Excel, PowerPoint, and OneNote". Which of the first two tiers receives voice in Word and PowerPoint is not yet published.

The known indirect cost is admin and help desk time.

## Scope

- **Users:** people who can use Copilot Chat in Word and PowerPoint; which licence tier receives voice is not yet published.
- **Platforms:** Desktop, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the record lists.
- **Release phases:** Current Channel, General Availability and Preview, per the record.
- **Prerequisites:** connected experiences that analyse content must not be turned off; Microsoft says that when they are, Copilot features are not available in Word and PowerPoint.

## Governance guidance

### Before rollout
- Check whether the Group Policy or Cloud Policy setting *Allow the use of connected experiences in Office that analyze content* is disabled for any users; for them, Copilot in Word and PowerPoint, voice included, is unavailable.
- Decide whether spoken Copilot use is acceptable in open-plan offices and shared rooms, and write the guidance for users of Copilot in Word and PowerPoint.
- Ask your Microsoft account team which Copilot licence tier gets voice and whether a voice-specific switch is planned.

### At rollout
- Test voice in Word and PowerPoint desktop on Current Channel with a pilot group and record whether it appeared without admin action.
- Check in the pilot what is retained from a spoken session, comparing it with Microsoft's statement for voice in Microsoft Copilot that transcripts are kept like regular conversations and audio is not stored.
- Brief the help desk on microphone permissions and on the fact that no voice-only admin switch is documented.

### After rollout
- Revisit the open questions when Microsoft publishes a Learn page for this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, voice included, are available in Word and PowerPoint</strong><br><small>User</small><br><small class="controls__note">Not voice-specific: disabling it removes all Copilot features in Word, PowerPoint, Excel, OneNote and Outlook, and other connected experiences that analyse content.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy, UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch that turns off voice in Word and PowerPoint without turning off Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such switch at the time of writing (December 2026). For voice in Microsoft Copilot, Microsoft states there is no feature-specific toggle.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The connected-experiences policy is not a voice control. Microsoft says that when it is turned off, "Microsoft Copilot features won't be available to your users" in Excel, OneNote, Outlook, PowerPoint and Word, so it removes typed and spoken Copilot together, along with other connected experiences such as PowerPoint Designer and Translator. If the policy is not configured, these experiences are available. The same policy can be set through Cloud Policy, and Tenant Configuration Management (preview) lists a resource for it, microsoft.copilot.allowofficeexperiencesanalyzingcontent.

The Copilot settings page in the Microsoft 365 admin center lists no voice setting, and notes that turning off **Screen and camera sharing** "doesn't turn off voice".

## Open questions

- Is voice in Word and PowerPoint available to Microsoft 365 Copilot (Basic) users, or only to add-on licence holders? Watch the Copilot overview page.
- Is any audio from voice sessions in Word and PowerPoint kept, or is none stored, as Microsoft states for voice in Microsoft Copilot?
- Will Microsoft add a setting that turns off voice in Word and PowerPoint without turning off Copilot? Watch Message center and the Copilot settings page.
- Is voice on by default for existing users of Copilot in Word and PowerPoint, and does it reach Word and PowerPoint for the web or Mac, which the record does not list?

<!-- rationale
risk: Medium. Voice reaches the same document, work and web context as typed chat, and Microsoft Learn documents no voice-specific switch for Word or PowerPoint, so the documented way to stop it, the connected-experiences policy, also removes Copilot features in those apps.
cost: Low. No voice-specific licence, price or meter is published; the known cost is admin and communications time. Copilot in Word and PowerPoint already depends on the user's Copilot licence tier.
impact: Medium. Users of Copilot Chat in Word and PowerPoint on desktop notice a new way to talk to Copilot; others see no change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure, third bullet; Governance guidance: At rollout; Open questions / absence: Microsoft has not stated how audio from voice in Word and PowerPoint is handled, leaving whether any audio is stored open. | Found: This article applies to: All Microsoft Copilot experiences [...] work or school accounts [...] Copilot Voice [...] User audio and Copilot audio are temporarily stored to support feedback scenarios. [...] Audio is deleted after 48 hours. | Fix: Replace the audio-handling absence with: 'Microsoft's Get started with Copilot Voice guidance applies to all Copilot experiences. For work or school accounts, user and Copilot audio are temporarily stored for feedback, accessed only if feedback is submitted, and deleted after 48 hours; background sounds may be included.' Cite https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea. Remove the open question asking whether any audio is kept. In the pilot checklist, replace the comparison with a blanket no-storage statement with 'Check the pilot against Microsoft's documented temporary audio storage for feedback and 48-hour deletion.' | Source: https://support.microsoft.com/topic/get-started-with-voice-features-in-microsoft-365-copilot-9262968d-565e-470c-a04b-991eb8e0d1ea
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure, third bullet; Governance guidance: At rollout; Open questions / behaviour: The Windows Copilot guidance states that no user or Copilot audio is stored. | Found: No user or Copilot audio is stored. | Fix: Qualify this attribution wherever repeated: 'The Windows guidance says no audio is stored, but Microsoft's voice FAQ qualifies this: when feedback is enabled, conversation audio is temporarily stored and deleted after 48 hours.' Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
-->
