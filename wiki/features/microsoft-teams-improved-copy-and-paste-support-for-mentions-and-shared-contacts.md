---
title: "Microsoft Teams: copy and paste keeps @mentions and shared contacts"
slug: "microsoft-teams-improved-copy-and-paste-support-for-mentions-and-shared-contacts"
roadmapId: 558254
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on desktop, Mac and web keeps @mentions and shared contacts when users copy and paste messages in chats and channels. No admin setting for it is documented, so the action is telling users and the helpdesk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Chat as available in Teams Business plans, Teams Enterprise plans, GCC, GCC - High, DOD and Education. Microsoft publishes no licence, add-on or meter specific to this feature."
audiences: ["service-owner","change-adoption","end-user"]
tags: ["teams","comments","channels","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 558254"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558254"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps"
    kind: "docs"
videos: []
related: []
controls:
  - governs: "Whether pasted messages keep @mentions and shared contacts"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Messaging policies setting and no Set-CsTeamsMessagingPolicy parameter for this behaviour at the time of writing (November 2026)."
confidence: "low"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-09-22T22:57:16"
changes:
  - date: "2026-11-28"
    note: "New briefing: Teams keeps @mentions and shared contacts on copy and paste; launched, with no admin setting documented."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 37 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 36 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 33 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 35 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 38 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 41 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 38
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "d688ac3b716fb3d636bcc600c3ba73f2"
---

## What's changing

Microsoft Teams keeps @mentions and shared contacts when a user copies a message and pastes it in a chat or channel, according to the roadmap item. Instead of defaulting to plain text, the roadmap states, Teams displays an @mention, a shared contact or plain text based on where the content is pasted, to reduce manual rework.

Microsoft Learn does not describe this feature at the time of writing (November 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said which destinations keep the @mention or contact and which fall back to plain text, whether a pasted @mention notifies the person mentioned, or what happens on arrival in a tenant.

The roadmap item lists the status as Launched, with a target of May CY2026, release phases General Availability and Targeted Release, on Desktop, Mac and Web, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This is a convenience change to a common task: quoting or moving a message by copy and paste. Its effect on a tenant is mostly on expectations and support. A pasted message that used to arrive as plain text may now carry a live @mention or a contact card, and users who relied on plain text to quote someone without involving them will see different results.

Microsoft has not stated what happens on arrival, and Microsoft Learn documents no setting to turn the behaviour off. The item is listed as Launched, so plan the communication on the basis that users may already see it; no source says that what users can copy changes.

## Risk assessment

**Data exposure**
- Pasting a shared contact into another chat or channel shows that contact to the members of that conversation. The roadmap does not say what a pasted shared contact displays, or how Teams treats a paste into a chat with external or guest participants. No admin setting for this behaviour is documented (see the controls table).

**Security & identity**
- No change described: the roadmap describes how pasted content is displayed, not new access, sign-in or permissions.

**Autonomy & actions**
- A pasted @mention may behave as a live mention. Microsoft has not stated whether it notifies the person mentioned, so test this before telling users how to quote messages safely.

**Change & support**
- Users who expect paste to give plain text may see @mentions or contact cards instead, and Teams chooses the format by destination. Expect questions to the helpdesk about why the same paste looks different in different places.

## Cost and licensing

The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Chat as available (Yes) in Teams Business plans, Teams Enterprise plans, GCC, GCC - High, DOD and Education. This feature changes copy and paste in Teams chats and channels, so it comes with the Teams licence users already hold.

Microsoft publishes no licence, add-on or meter specific to this feature. The indirect cost is the time to brief users and the helpdesk.

## Scope

- **Users:** Teams users on the platforms the roadmap item lists: Desktop, Mac and Web. Mobile platforms are not listed on the roadmap item.
- **Where:** chats and channels, per the roadmap description.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Rollout:** release phases General Availability and Targeted Release; status Launched, target May CY2026.

## Governance guidance

### Before rollout
- Test in a pilot chat whether pasting a message that contains an @mention notifies the person mentioned.
- Test pasting a shared contact into a chat with external or guest participants and note what they see.
- Brief the helpdesk that pasted messages on Teams desktop, Mac and web may keep @mentions and shared contacts instead of turning into plain text.

### At rollout
- Update user guidance on quoting and forwarding messages to say Teams decides whether pasted content appears as an @mention, a shared contact or plain text depending on where it is pasted.

### After rollout
- Log helpdesk reports of unexpected @mentions or contact cards in pasted messages and raise repeated cases with Microsoft support.
- Check the roadmap item and Message center for any admin setting Microsoft adds for this behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether pasted messages keep @mentions and shared contacts</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Messaging policies setting and no Set-CsTeamsMessagingPolicy parameter for this behaviour at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting and no Teams PowerShell parameter for this behaviour at the time of writing (November 2026). The Messaging policies settings list has no entry for pasted @mentions or shared contacts. The nearest documented control, the `-AllowPasteInternetImage` parameter of `Set-CsTeamsMessagingPolicy`, is described as determining whether a user is allowed to paste internet-based images in compose; its reference does not mention @mentions or contacts.

## Open questions

- Does a pasted @mention notify the person mentioned, as a typed @mention does? Watch the roadmap item and Microsoft Teams support articles.
- Which destinations keep the @mention or shared contact and which fall back to plain text, for example a chat the mentioned person is not in, or a chat with external participants?
- Will Microsoft add a messaging policy setting or a `Set-CsTeamsMessagingPolicy` parameter to turn this off? Watch Message center and the cmdlet reference.
- Will the behaviour reach Teams mobile apps, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap describes a change to how content users already copy is displayed when pasted in Teams chats and channels; it describes no new data access or automated action.
cost: Low. The feature is part of Teams chat, which the Teams service description lists for Teams Business and Enterprise plans; no feature-specific licence or meter is published, so the cost is user communication.
impact: Low. Users notice it when they copy and paste messages containing @mentions or shared contacts, and what changes is how the pasted content appears.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Preserved shared contacts appear as contact cards in pasted messages. | Found: Searched: "Teams" "paste" "shared contacts". Read roadmap and Business Central contact-card excerpts; card rendering is described for Business Central, not this destination-dependent paste feature. | Fix: Replace 'a live @mention or a contact card' with 'an @mention or a shared contact' in Why it matters. Replace 'contact cards' with 'shared contacts' in Risk assessment: Change & support and Governance guidance: After rollout.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Pasting a shared contact into another chat or channel shows that contact to the members of the destination conversation. | Found: Searched: "Teams" "paste" "shared contacts"; Teams preserve mentions shared contacts copy paste destinations external guests. Read roadmap and Business Central card visibility excerpts; none establishes participant visibility for this feature. | Fix: Replace the first sentence with 'Test what members of the destination conversation can see after a shared contact is pasted and sent.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Open questions: notifications / behaviour: An ordinary typed @mention can notify the mentioned person. | Found: When a user is "at-mentioned" (@ mentioned) in a deleted message, the notification in the feed will navigate to the channel but not to a specific message. | Fix: Remove ', as a typed @mention does' from the first Open questions bullet; the comparison relies on an uncited source and is unnecessary. | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-im-presence/deleted-messages-send-notifications-with-link
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The low impact rating fits the standard for this change to ordinary Teams copy and paste. | Found: impact: "low"; "This is a convenience change to a common task". The standard defines low as "admins only, or a small opt-in group" and high as "most users, or a change to default behaviour". | Fix: Set impact to 'high' and replace its rationale with 'High. The roadmap describes a change to ordinary chat and channel copy and paste on Desktop, Mac and Web, rather than an admin-only capability or a small opt-in group.'
-->
