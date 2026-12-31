---
title: "Microsoft Teams: expanded Markdown support in the compose box"
slug: "microsoft-teams-expanded-markdown-support-in-microsoft-teams"
roadmapId: 576199
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams adds a Markdown compose mode to chats and channels, with public preview planned from early January 2027 and general availability from early February 2027. Users choose it themselves; Microsoft's notice says no admin action is required."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Each user in the organisation must have a Teams licence before they can use Teams, except for joining meetings anonymously. No licence requirement specific to Markdown compose mode is published as of December 2026."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","user-experience","markdown","messaging-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 576199"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576199"
    kind: "roadmap"
  - title: "MC1562278: (Updated) Microsoft Teams: Expanded Markdown support in the compose box"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1562278"
    kind: "message-center"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Learn about retention for Microsoft Teams"
    url: "https://learn.microsoft.com/purview/retention-policies-teams"
    kind: "learn"
videos: []
related: ["messaging-policy"]
controls:
  - governs: "Whether users can use the Markdown compose mode"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for Markdown compose mode is documented at the time of writing (December 2026). MC1562278 says users choose the mode from the compose box."
confidence: "medium"
created: "2026-11-21"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:02:14"
changes:
  - date: "2026-11-21"
    note: "First briefing for this item, based on Message Center post MC1562278 and the roadmap record."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after the independent check: reworded the policy-pilot and messaging-policy statements, and the Preview message menu location; licensing now cites the general Teams licence requirement."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-11-25"
    note: "MC1562278 was updated: general availability now runs from mid-January 2027 to late February 2027 (previously December 2026), with a public preview in December 2026; dates and checklist updated."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Corrected after the independent check: the autonomy statement and risk rationale now say what the notice describes; roadmap dates and release phases now match the record (preview December CY2026, target January CY2027)."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Corrected after the independent check: the summary now calls mid-January 2027 the planned start of general availability. MC1562278 was updated on 30 November 2026: public preview now runs from early to mid-January 2027 (previously December 2026)."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-01"
    note: "The roadmap record now gives a preview target of January CY2027 (previously December CY2026); controls and licensing re-checked against Microsoft Learn in December 2026."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-16"
    note: "MC1562278 was updated on 16 December 2026: general availability now runs from early February 2027 to late March 2027 (previously mid-January to late February); the roadmap still gives January CY2027. Controls and licensing re-checked."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-17"
    note: "The roadmap's general availability target moved to February CY2027 and now matches MC1562278's early February 2027 start; controls and licensing re-checked in December 2026."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
version: 8
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "06f73cd36eabe226faca87e8b86d0634"
---

## What's changing

Microsoft Teams is adding an updated Markdown compose experience to chats and channels. According to Microsoft's notice MC1562278, users will select **Format in Markdown** from the compose box's **Actions and apps (+)** menu. In that mode the Markdown syntax stays visible and editable as they write, instead of formatting rendering automatically as they type.

The notice lists what the updated experience includes: a dedicated Markdown toolbar for inserting formatting syntax, a **Preview message** option to see the rendered formatting before sending, and **Format in rich text** in the same menu to return to rich text authoring. Teams remembers the selected compose mode and applies it across chats and channels until the user switches modes.

The notice, updated on 16 December 2026, gives a public preview beginning in early January 2027 and expected to complete by mid-January 2027, and general availability for Worldwide, GCC, GCC High and DoD beginning in early February 2027 and expected to complete by late March 2027, on Teams for Windows, Mac and web. The roadmap record lists the item as In development, with a preview target of January CY2027 and a general availability target of February CY2027, which now agrees with the notice. Microsoft Learn does not describe this compose-box feature at the time of writing (December 2026), so the behaviour above is the notice's and the roadmap's description.

## Why it matters

This is a small change for administrators. The notice says no admin action is required to prepare and identifies no compliance considerations, and it describes Markdown mode as something each user selects from the compose box rather than a change to how everyone's compose box behaves on arrival.

The practical effects are on support and training: a user who switches to Markdown mode sees syntax rather than formatted text while writing, and the mode stays on across chats and channels until they switch back. A service desk that knows this will answer "why is my message full of asterisks" faster. Microsoft Learn documents no admin switch for the feature at the time of writing (December 2026), so plan on communication rather than control.

## Risk assessment

**Data exposure**
- No new data source is described: the feature changes how users compose messages in chats and channels they already use. Teams chats and channel messages are covered by retention policies configured for the **Teams channel messages** and **Teams chats** locations. Whether compliance copies hold the Markdown source or the rendered text is not documented; see Open questions.

**Security & identity**
- No change to identity or sign-in is described. The notice identifies no compliance considerations and asks organisations to review as appropriate.

**Autonomy & actions**
- The notice describes user-controlled authoring: a person selects the mode, writes, optionally previews and sends.

**Change & support**
- The compose mode is remembered across chats and channels until the user switches modes, so a user can leave Markdown mode on and see syntax everywhere. Prepare a one-line answer for the service desk: select **Format in rich text** from the same menu to switch back.
- The rollout has moved several times; the notice now gives general availability from early February 2027 to late March 2027, so time user communications to the notice.

## Cost and licensing

Each user in the organisation must have a Teams licence before they can use Teams, except for joining Teams meetings anonymously ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). The notice MC1562278 and the roadmap record name no further licence, and no licence requirement or meter specific to Markdown compose mode is published as of December 2026.

The cost the sources show is indirect: communicating the change, updating user help and handling service desk questions.

## Scope

**Users and platforms.** Microsoft Teams users who compose messages in chats and channels, on Teams for Windows, Mac and web, per MC1562278. The roadmap record lists Desktop, Mac and Web.

**Clouds.** The roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, and the notice gives general availability for the same four.

**Rollout.** Public preview from early January 2027 to mid-January 2027, then general availability from early February 2027 to late March 2027, per the notice as updated on 16 December 2026. The roadmap record lists the release phases General Availability and Preview, status In development, a preview target of January CY2027 and a general availability target of February CY2027.

**Prerequisites.** None are stated in the notice or the roadmap record beyond the Teams licence every Teams user needs.

## Governance guidance

### Before rollout
- Brief the service desk and Teams champions on selecting **Format in Markdown** and **Format in rich text** from the compose box's **Actions and apps (+)** menu, and on turning on **Preview message** before sending, as MC1562278 describes.
- Schedule user communications for the notice's public preview from early January 2027 and general availability from early February 2027 to late March 2027.
- Assign someone to send test messages in both modes from a pilot account and compare how they look to recipients on Windows, Mac and web.

### At rollout
- Check from early February 2027 whether the option has appeared for a pilot account on each supported platform; the notice expects rollout to complete by late March 2027.
- Tell users that the selected mode persists across chats and channels until they switch it, so that nobody is surprised by visible syntax.

### After rollout
- Review service desk tickets for confusion about visible syntax or unexpected formatting, and add the answer to your Teams guidance.
- Check Message center and the Teams messaging policies page for any setting that governs Markdown mode, since none is documented at the time of writing (December 2026).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use the Markdown compose mode</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for Markdown compose mode is documented at the time of writing (December 2026). MC1562278 says users choose the mode from the compose box.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The table has one row because Microsoft Learn documents no setting for this feature at the time of writing (December 2026). The messaging policy settings list in the Teams admin center (see [Teams messaging policy](/concepts/messaging-policy/)) covers chat features such as **Edit sent messages**, **Use Giphy in conversations**, **URL previews** and **Text predictions**, but no Markdown or compose-mode setting, and neither Set-CsTeamsMessagingPolicy nor Set-CsTeamsMessagingConfiguration has a parameter for it.

Because the notice describes the mode as a user's choice from the compose box, the practical control is communication and support readiness.

## Open questions

- Will Microsoft add a messaging policy setting or tenant control for the Markdown compose mode? Watch Message center and the Teams messaging policies page on Microsoft Learn.
- Do compliance copies of messages composed in Markdown mode, as searched in eDiscovery and reviewed in communication compliance, hold the Markdown source or the rendered text? Watch the Microsoft Purview retention for Teams page.
- How will recipients on Teams mobile clients, which the notice does not list, see messages composed in Markdown mode?
- Will the late March 2027 completion of general availability hold, given the notice's dates have moved several times? Watch MC1562278 and the roadmap item.

<!-- rationale
risk: Low. Users choose the mode themselves in the compose box, and Microsoft's notice MC1562278 describes user-selected message authoring, identifies no new data source and identifies no compliance considerations.
cost: Low. The only cost the sources show is admin and service desk time; Teams already needs a Teams licence per user, and no licence or meter specific to this feature is published.
impact: Low. Nothing changes for a user until they select Format in Markdown, so mainly people who choose to write in Markdown will notice; the choice is then remembered across chats and channels.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support; Open questions / behaviour: The rollout dates have moved several times. | Found: Searched: "MC1562278" "timeline". Read supplied MC1562278 and Learn search results; the notice gives previous dates but no repeated-revision history establishing how many times the rollout changed. | Fix: In Change & support, replace 'The rollout has moved several times; the notice now gives general availability from early February 2027 to late March 2027, so time user communications to the notice.' with 'The notice gives revised general availability dates from early February 2027 to late March 2027, so time user communications to the notice.' In Open questions, replace 'Will the late March 2027 completion of general availability hold, given the notice's dates have moved several times?' with 'Will the late March 2027 completion of general availability hold?'
-->
