---
title: "Microsoft 365 Copilot: voice chats answer using the user's existing memories"
slug: "m365-copilot-voice-chats-can-reference-memory"
roadmapId: 523204
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot voice chat can draw on memories already stored in each user's Personalization settings. It arrives with memory, which is on by default; admins switch it off through the Enhanced personalization control in Microsoft Graph."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "January CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft states that Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence. A licence, price or meter specific to memory in voice chat is not yet published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["m365-copilot","copilot-chat","memory","personalisation","speech","privacy","microsoft-graph","retention"]
sources:
  - title: "Microsoft 365 Roadmap 523204"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523204"
    kind: "roadmap"
  - title: "Manage Copilot personalization and memory"
    url: "https://learn.microsoft.com/copilot/manage/copilot-personalization-memory"
    kind: "learn"
  - title: "Enhanced personalization control overview"
    url: "https://learn.microsoft.com/graph/control-enhanced-personalization-privacy"
    kind: "learn"
  - title: "Update enhancedPersonalizationSetting"
    url: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
videos: []
related: ["memory","m365-copilot-voice-chat-in-m365-copilot","m365-copilot-enhanced-personalization-with-memory-in-copilot","m365-copilot-updates-to-memory-and-personalization-in-m365-copilot","microsoft-purview-data-lifecycle-management-retention-for-copilot-memory"]
controls:
  - governs: "Whether users can use Copilot memory, for the tenant or a group, including in voice chat"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/settings/people/enhancedpersonalization"
      docs: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    note: "Request body sets isEnabledInOrganization; disabledForGroup turns it off for a Microsoft Entra group. On by default. People Administrator is the least privileged role. Beta API."
  - governs: "Admin switch for voice chat in Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no feature-specific toggle for admins to disable voice chat today."
  - governs: "Retention rules for Copilot memory"
    scope: "tenant"
    ui: null
    api: null
    note: "Purview retention policies and labels do not apply to memory. Saved memories stay until the user deletes them in Settings > Personalization."
  - governs: "Which kinds of information are added to Copilot memory"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's memory page states admins can't restrict what type of information is added to Copilot memory."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-26T00:15:05"
changes:
  - date: "2026-12-05"
    note: "New briefing: voice chat uses existing Copilot memories; covers the Enhanced personalization Graph control and memory's retention and audit gaps."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 57 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 52
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "a0a30e2688d9b61ee9c60626be348491"
---

## What's changing

While a user is in a Microsoft 365 Copilot voice chat, Copilot can answer using memories already stored in that user's personalisation settings. The roadmap item states that users cannot add to or edit their memories from a voice chat yet, "due to privacy considerations", and that every memory Copilot can use in voice chat is visible and manageable in the user's Personalization settings.

Microsoft Learn has no page for memory in voice chat specifically, so the voice behaviour here is the roadmap's description. Learn does document Copilot memory itself, and that page is marked preview and "subject to change". It says memories include saved memories, details inferred from chat history and custom instructions, that they are stored in a hidden folder in the user's Exchange mailbox, and that the Enhanced personalization control, which lets users use Copilot memory, is turned on by default. Microsoft's note on that page reads: "No action is required to turn on Copilot memory".

The roadmap item lists the change as Rolling out, with a preview date of November CY2025 and a general availability target of January CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS, Mac and Web. The target has passed and the record still shows Rolling out.

## Why it matters

Memory is no longer confined to typed chats. In a tenant that has left Enhanced personalization at its default, users who start a voice chat get spoken answers shaped by what Copilot remembers about them, with no admin action. Expect questions from users who hear a personal detail read back aloud, possibly within earshot of others, and from privacy teams asking how that memory is kept and deleted.

The governance gaps are those of Copilot memory generally, and voice extends their reach: Microsoft documents that Purview retention policies do not apply to memory, that memory actions are not audited in Purview, and that admins cannot restrict what goes into memory. The decision for a service owner is whether memory should stay on at all, for everyone or for a group, because that one control decides whether voice chat can use it.

## Risk assessment

**Data exposure**
- Voice chat answers from the user's own memories, which Microsoft stores in a hidden folder in the user's Exchange mailbox; the roadmap item says these are all visible to the user in Personalization settings. No new data source is added.
- Spoken answers can repeat remembered details aloud. Nothing at tenant level controls this separately from memory itself.

**Security & identity**
- No change: memory belongs to the signed-in user and Microsoft states it is not shared with other users.

**Autonomy & actions**
- The roadmap item states users cannot modify or edit memories from voice chat yet, so a voice chat reads memory but does not change it. Microsoft has not said when or whether that will change.

**Change & support**
- Purview retention policies and retention labels do not apply to Copilot memory, and memory and personalisation actions generate no Purview audit entries. Voice chat transcripts are different: Microsoft says they are stored like regular Copilot conversations, so existing retention, eDiscovery and audit policies apply to them, and no audio is stored.
- Microsoft documents no admin toggle to disable voice chat itself, so the only tenant lever over memory in voice is Enhanced personalization, which turns memory off in every Copilot chat, not only voice.

## Cost and licensing

Microsoft's memory page states that Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence ([Manage Copilot personalization and memory](https://learn.microsoft.com/copilot/manage/copilot-personalization-memory)). A licence, price or meter specific to using memory in voice chat is not yet published.

No spending control applies, because no charge for this feature is documented. The indirect cost is communication: telling voice chat users what Copilot remembers and how to remove it in Settings > Personalization, and answering privacy queries about memory.

## Scope

- **Users:** people who use Microsoft 365 Copilot voice chat and have Copilot memory turned on. Memory is available to Copilot Chat users with and without a Microsoft Copilot licence.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the record.
- **Configuration role:** People Administrator is the least privileged role supported for the Graph update of Enhanced personalization.
- **Prerequisite:** Enhanced personalization turned on for the user, which is the default. Users who have it turned off see Custom instructions, Saved memories and Chat history turned off in Settings > Personalization and cannot turn them on.
- **Out of scope, per the roadmap item:** editing or adding memories from voice chat.

## Governance guidance

### Before rollout
- Decide with the privacy or data protection lead whether Copilot memory should stay on for everyone, given that it now reaches spoken answers and sits outside Purview retention and audit.
- Read the current Enhanced personalization setting with Microsoft Graph and note whether a group is excluded through disabledForGroup.
- Identify roles whose voice chats may happen in shared spaces (front desk, open-plan, shared devices) and decide whether to place them in an excluded Microsoft Entra group.

### At rollout
- Set Enhanced personalization with PATCH /beta/copilot/settings/people/enhancedpersonalization if memory should be off for the tenant or for a group; the update needs the People Administrator role at least.
- Tell voice chat users that Copilot may use their saved memories and chat history details when it answers aloud, and that they review and delete them in Settings > Personalization.

### After rollout
- Route data subject requests about memory to eDiscovery, using the item class search that Microsoft's memory page describes.
- Track user reports of unexpected remembered details in spoken answers, since Purview audit records no memory actions.
- Watch the memory page for a change to its preview status or for admin controls over memory retention.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Copilot memory, for the tenant or a group, including in voice chat</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets isEnabledInOrganization; disabledForGroup turns it off for a Microsoft Entra group. On by default. People Administrator is the least privileged role. Beta API.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/settings/people/enhancedpersonalization</code> <a href="https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for voice chat in Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no feature-specific toggle for admins to disable voice chat today.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Retention rules for Copilot memory</strong><br><small>Tenant</small><br><small class="controls__note">Purview retention policies and labels do not apply to memory. Saved memories stay until the user deletes them in Settings &gt; Personalization.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which kinds of information are added to Copilot memory</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's memory page states admins can't restrict what type of information is added to Copilot memory.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Enhanced personalization governs Copilot memory as a whole: Microsoft describes it as the control that allows Copilot memory to be used by end-users, and turning it off stops Copilot applying saved memories and custom instructions without removing them; chat history details are deleted after 30 days. It is not specific to voice chat, so switching it off removes memory from typed Copilot chats as well. The Graph operation is a beta API, and the body property disabledForGroup takes the ID of a Microsoft Entra group whose members have the control turned off.

Microsoft documents no switch for voice chat itself. Admins can search users' memory with Microsoft Purview eDiscovery or Content Search, as described in [Search for and delete AI application data in eDiscovery](https://learn.microsoft.com/purview/edisc-search-copilot-data); custom instructions are not yet discoverable there.

## Open questions

- Will Microsoft add a setting to turn off memory in voice chat while keeping it in typed chat? Watch Message center and the memory management page.
- When users can add or edit memories from voice chat, as the roadmap's "yet" implies, will that arrive under the same Enhanced personalization control?
- Will Microsoft add a Microsoft 365 admin center setting for Enhanced personalization, or a v1.0 Graph operation, before memory leaves preview?
- Will memory actions, including memory used in voice answers, be recorded in the Purview audit log?

<!-- rationale
risk: Low. Voice chat reads memories the user already has and can see in Settings > Personalization; the roadmap item states memories cannot be edited from voice, and the tenant-wide Enhanced personalization control already governs memory.
cost: Low. Microsoft says Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence, and no separate licence or meter for memory in voice chat is published; the cost is communication time.
impact: Medium. People who use Copilot voice chat notice spoken answers that reflect their saved memories and chat history details; admins and other users see no change.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Scope: Configuration role; Governance guidance: At rollout / role: The Graph update needs at least the People Administrator role, without qualifying the authentication mode. | Found: Application | PeopleSettings.ReadWrite.All | Not available. For delegated access using work or school accounts, the admin must be assigned a supported Microsoft Entra role. People Administrator is the least privileged role supported for this operation. | Fix: Replace the role statements with 'For delegated access using work or school accounts, People Administrator is the least privileged supported role.' In the rollout bullet replace 'the update needs the People Administrator role at least' with that sentence. Keep the existing reference URL. | Source: https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta
- [unsupported, major] Why it matters / behaviour: Memory was previously confined to typed chats. | Found: Searched: Copilot memory voice chat existing memories personalization previously typed chat memory; "Copilot" "memory" "voice" "edit". Opened memory management and Windows Copilot voice documentation; neither establishes that memory previously worked only in typed chats. | Fix: Replace 'Memory is no longer confined to typed chats.' with 'The roadmap plans to let voice chats use existing Copilot memories.'
- [unsupported, blocker] Cost and licensing / applicability: No spending control applies because no charge for this feature is documented. | Found: Searched: Copilot voice chat memory licensing price meter spending budget control. Opened Copilot overview and memory management; read Copilot controls and usage-based billing excerpts. None states that no spending control applies to memory in voice chat. | Fix: Remove 'No spending control applies, because no charge for this feature is documented.' The preceding statement that a feature-specific price or meter is not yet published already expresses the verified gap.
- [contradicted, blocker] Risk assessment: Change & support / applicability: Enhanced personalization is the only tenant lever over memory in voice. | Found: In the admin center, use the Copilot controls to manage Copilot Chat experiences ... Remove user access to Copilot Chat entirely, including for Copilot Chat (Basic) users. | Fix: Replace the last Change & support bullet with 'Microsoft documents no feature-specific admin toggle to disable voice chat itself. Enhanced personalization disables Copilot memory across chats, not only voice.' | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout / behaviour: Administrators can read the current Enhanced personalization setting through Microsoft Graph. | Found: Get | enhancedPersonalizationSetting | Read the properties and relationships of an enhancedPersonalizationSetting object. | Fix: Cite https://learn.microsoft.com/graph/api/resources/enhancedpersonalizationsetting?view=graph-rest-beta for the instruction to read the current setting. | Source: https://learn.microsoft.com/graph/api/resources/enhancedpersonalizationsetting?view=graph-rest-beta
- [contradicted, minor] Governance guidance: After rollout; controls table / consistency: The checklist directs readers to use eDiscovery for memory requests but the controls table has no memory-search row. | Found: Route data subject requests about memory to eDiscovery, using the item class search that Microsoft's memory page describes. The table lists memory availability, voice availability, retention and information-type restrictions, but not eDiscovery search. | Fix: Remove the checklist bullet 'Route data subject requests about memory to eDiscovery, using the item class search that Microsoft's memory page describes.' Keep the existing eDiscovery explanation in Governance controls.
-->
