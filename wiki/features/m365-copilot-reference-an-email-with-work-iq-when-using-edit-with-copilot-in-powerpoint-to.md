---
title: "PowerPoint on the web: reference an email with Work IQ when creating a presentation with Edit with Copilot"
slug: "m365-copilot-reference-an-email-with-work-iq-when-using-edit-with-copilot-in-powerpoint-to"
roadmapId: 555891
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Launched on the web: Copilot in PowerPoint can build a presentation from an email the user references, using Work IQ. Microsoft documents no admin switch for it; what it can reach follows each user's own mailbox access."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. The Microsoft Copilot overview lists grounding in emails through Work IQ under Microsoft 365 Copilot (Premium); no licence rule specific to this feature is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["m365-copilot","powerpoint","work-iq","outlook","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 555891"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555891"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-reference-a-teams-meeting-or-chat-when-creating-a-presentation-with-ag-555883","m365-copilot-create-presentations-with-work-iq-using-agent-mode-in-powerpoint","work-iq","m365-copilot-reference-files-saved-in-sharepoint-libraries-and-onedrive-folders-whe-555894","licensing"]
controls:
  - governs: "Which users hold a Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "General licence assignment, not a switch for this feature. Needs at least License Administrator or User Administrator."
  - governs: "Tenant switch for referencing an email in Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this capability is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-10-22T22:58:40"
changes:
  - date: "2026-11-29"
    note: "First briefing for the Web roadmap item; Microsoft also lists the feature as Desktop (555888) and Mac (555886), and the release notes cover only Windows and Mac."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 52 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 50 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "f876db59cb31ac3b953de46c28b5ed46"
---

## What's changing

Users of Copilot in PowerPoint on the web can reference an email when they create a presentation with Edit with Copilot, and Copilot draws on that email through Work IQ, which Microsoft describes as an intelligence layer that lets agents reason over organisational data, content and tools. The roadmap item states: "You can now reference an email with Work IQ when using Edit with Copilot in PowerPoint to create a presentation."

Microsoft's Copilot release notes describe the capability in the update for August 11 to August 25, 2026, for Windows and Mac (roadmap item 555888). The user opens the Copilot pane, enters a prompt that references an email, which can be identified "by its subject, the senders, and time frame or date it was sent", and then reviews the slides where Copilot used the email information. The Web tab of the release notes does not list this capability at the time of writing (November 2026), and Microsoft Learn has no other page for it, so what follows about behaviour on the web rests on the roadmap item and the Windows and Mac release-notes entry.

This roadmap item covers the Web platform. Microsoft lists the same feature under two further roadmap items: 555888 for Desktop and 555886 for Mac. All three are Launched, General Availability, with a March CY2026 target, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Email becomes source material for slides. A thread a user can read, including one forwarded to them, can be turned into a deck that is then shared with a wider audience than the original message. Microsoft's privacy page says Copilot only surfaces organisational data to which individual users have at least view permissions, so the feature gives no new access; it makes existing access easier to repackage.

Users choose to use it by referencing an email in a prompt, and Microsoft Learn documents no admin setting specific to it at the time of writing (November 2026). The wiki's view is that this needs a short communication to presentation authors about checking email-derived slides before sharing, and a check that Copilot licences sit with the people you intend.

## Risk assessment

**Data exposure**
- A referenced email's content is used to build slides. The privacy page says Copilot only surfaces organisational data the user has at least view permissions to, so the exposure is onward sharing: content from a private thread can end up in a deck circulated more widely.
- For email encrypted by Microsoft Purview Information Protection, through sensitivity labels or Information Rights Management, the privacy page says Copilot honours the usage rights granted to the user.

**Security & identity**
- No new identity or permission model is described: the release notes describe a prompt the user enters, and the privacy page ties results to that user's own access.

**Autonomy & actions**
- The release notes describe Copilot producing slides that the user then reviews. No Microsoft page describes the feature acting outside the presentation.

**Change & support**
- Expect questions about which email Copilot used. The release notes tell users to reference an email by its subject, senders and time frame or date, so precise prompts are the practical guidance to give.

## Cost and licensing

Microsoft's licensing page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans ([License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)).

The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes two in-app experiences. Microsoft 365 Copilot (Basic) is for users without the Copilot add-on licence who have Copilot capabilities inside apps. Microsoft 365 Copilot (Premium), the full add-on licensed experience, adds grounding in organisational data, emails included, through Microsoft Graph and Work IQ, and the page says Work IQ is included with Premium. Because this feature reaches an email through Work IQ, plan on it being part of the Premium experience; Microsoft has not published a licence statement for this feature on its own.

The same page separates Work IQ included with Premium from the Work IQ API, a usage-based billing offering for custom apps, agents and integrations. Indirect cost is admin time to check licence assignment and to brief presentation authors.

## Scope

- **Platform:** Web, for this roadmap item. Desktop (555888) and Mac (555886) are separate roadmap items.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Status:** Launched, General Availability, target March CY2026. The release notes list the capability for Windows and Mac in the August 25, 2026 update.
- **Users:** people using Copilot in PowerPoint who reference an email they can already open.
- **Roles:** assigning Copilot licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Check who holds a Microsoft Copilot licence in the Microsoft 365 admin center, since the overview page places grounding in emails through Work IQ in the Premium, add-on licensed experience.
- Decide whether decks built from email need a review step before they are shared outside the team, and add it to presentation guidance.

### At rollout
- Tell PowerPoint users on the web that they can reference an email in a Copilot prompt by its subject, senders and time frame or date.
- Ask authors to read email-derived slides for content that should stay with the original recipients before sharing the deck.

### After rollout
- Track help-desk questions about the wrong email being used or the option not appearing on the web.
- Re-check the Web tab of the Microsoft 365 Copilot release notes and Message center for web-specific notes or an admin setting for this capability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">General licence assignment, not a switch for this feature. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for referencing an email in Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this capability is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The licence row is a general control: it decides who has Microsoft Copilot, not whether this capability is on. Assigning licences needs at least the License Administrator or User Administrator role. Microsoft Learn documents no setting, in the Microsoft 365 admin center or in the Microsoft Graph Copilot admin settings, that turns referencing an email in Copilot in PowerPoint on or off at the time of writing (November 2026). What a user can pull into a deck is bounded by their own mailbox access and by the usage rights of encrypted email, which are managed outside this table.

## Open questions

- Can users with Microsoft 365 Copilot (Basic), who have Copilot in PowerPoint without the add-on licence, reference an email, or is it limited to Premium? Watch the Microsoft Copilot overview and the release notes.
- Why does the release-notes entry list Windows and Mac but not Web, when roadmap item 555891 records the Web version as Launched? Watch the Web tab of the Microsoft 365 Copilot release notes.
- Does a sensitivity label on a referenced email carry over to the presentation Copilot creates? Watch the Microsoft Purview guidance for Copilot.
- Does the Work IQ on or off choice described on the Microsoft Copilot overview also stop Copilot in PowerPoint referencing an email?

<!-- rationale
risk: Medium. Email content becomes slide material that can be shared beyond the original recipients; Microsoft's privacy page says Copilot only surfaces data the user can already view, so existing permissions are the main control.
cost: Medium. Microsoft Copilot comes with Microsoft 365 E7 or as an add-on, and Microsoft's overview places grounding in emails through Work IQ in the add-on licensed (Premium) experience. No licence statement specific to this feature is published.
impact: Medium. Presentation authors who use Copilot in PowerPoint on the web notice it when they choose to reference an email in a prompt.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: A thread forwarded to a user can be turned into a deck with this capability. | Found: Searched: '"PowerPoint" "forwarded" "Copilot" -site:learn.microsoft.com/answers' and 'Copilot PowerPoint reference email Work IQ web create presentation forwarded'; read roadmap, release notes, privacy and PowerPoint training. None states forwarded-thread support. | Fix: Remove 'including one forwarded to them' from the first paragraph of Why it matters.
- [unsupported, major] Governance guidance: At rollout / behaviour: PowerPoint users on the web can identify a referenced email by its subject, senders and time frame or date. | Found: Searched: 'PowerPoint Copilot email subject senders time frame web presentation' and 'Copilot PowerPoint reference email Work IQ web create presentation forwarded'; read roadmap 555891 and release notes. The identification instructions are labelled Windows, Mac, not Web. | Fix: Replace the first At rollout bullet with: 'Confirm whether PowerPoint on the web accepts email references by subject, senders and time frame or date before giving web users those instructions; Microsoft documents them for Windows and Mac.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] licensing.notes; Cost and licensing; rationale: cost / licensing: Microsoft Copilot is available as an add-on for eligible commercial, US Government and education subscription plans. | Found: Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans. You can also purchase Microsoft 365 Copilot without a qualifying Microsoft 365 subscription. | Fix: Append to the first Cost and licensing paragraph: 'Microsoft also allows purchasing Microsoft 365 Copilot without a qualifying Microsoft 365 subscription; users still need licences for the Microsoft 365 apps and services where they plan to use Copilot.' | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options
-->
