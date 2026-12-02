---
title: "Viva Engage: Copilot catch-up card summarises what you missed in your home feed and communities"
slug: "m365-copilot-catchup-skill-copilot-in-engage"
roadmapId: 481283
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Viva"]
summary: "Copilot in Viva Engage plans a card summarising home feed and community posts since a user's last visit. It needs a Microsoft Copilot licence; Microsoft documents removing that licence as the way to turn it off."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Microsoft Learn states that users need a Microsoft Copilot licence to use Copilot in Viva Engage, assigned per user. Nothing specific to the catch-up card is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","m365-copilot","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 481283"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481283"
    kind: "roadmap"
  - title: "Set up enhanced Microsoft Copilot in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup#copilot-experience"
    kind: "learn"
  - title: "AI summarization in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/engage-ai-summarization"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, and so get Copilot in Viva Engage (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, and so get Copilot in Viva Engage (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-viva-enhanced-microsoft-copilot-in-viva-engage","viva-feature-access-management","licensing","oversharing"]
controls:
  - governs: "Which users hold a Microsoft 365 Copilot licence, and so get Copilot in Viva Engage"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License or User Administrator. Removing the licence turns off Copilot in Engage for that user and removes Copilot elsewhere too."
  - governs: "Engage-specific switch for Copilot in Engage or the catch-up card, separate from the licence"
    scope: "tenant"
    ui: null
    api: null
    note: "The Copilot in Viva Engage setup page states there is no separate Engage setting; access is controlled by licence assignment."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-04-25T22:15:45"
changes:
  - date: "2026-12-02"
    note: "New briefing: the planned Copilot catch-up card in Viva Engage, its Microsoft Copilot licence requirement and the licence as the only documented control."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 37 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 32
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "4957f8e7c30a138ad41c729b589988a7"
---

## What's changing

Microsoft plans a Copilot "catch-up" card in Viva Engage. The roadmap item describes it as a personalised update on what a user missed in the Home Feed since they last opened the Viva Engage homepage, or in a community's feed since they last opened that community.

Microsoft Learn does not describe the card itself yet, so what follows about its behaviour is the roadmap's description. Learn does document the product it belongs to: Copilot in Viva Engage runs in the Viva Engage web experience and uses the page the user is on, such as the home feed or a community, as context. The [Copilot in Viva Engage setup page](https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage) says the experience is on by default: once a user has a Microsoft Copilot licence, Copilot appears in Viva Engage automatically, with no further setup.

The roadmap item is **In development**, with a target of **July CY2025** for General Availability, on the Web, in the Worldwide (Standard Multi-Tenant) cloud. That target has passed and the record still shows In development.

## Why it matters

For licensed users this is a change in what the Engage homepage and community pages show, not a change in who can see what: Microsoft states that Copilot in Engage works only with data the user already has access to. The practical effect is on adoption and support. Users will start reading AI summaries of conversations instead of the posts themselves, and community managers may see fewer direct visits to threads.

If nobody acts, licensed users get the card when it ships, because Copilot in Engage is on by default for anyone holding a Microsoft Copilot licence. Microsoft's setup page says access to Copilot in Engage is controlled by licence assignment and that there is no separate Engage setting.

## Risk assessment

**Data exposure**
- The card summarises posts the user could already open: Microsoft states Copilot in Engage only uses data the user already has access to, based on existing Microsoft 365 permissions. Over-broad community membership still surfaces more in a summary than a user would have scrolled to; review membership of private communities rather than the card.
- Prompts are processed by a large language model hosted in Azure OpenAI Service, and Microsoft states that Copilot does not use prompts, responses or Microsoft Graph data to train foundation models.

**Security & identity**
- No change: the card is part of Copilot in Engage, which Microsoft says authorises access through the user's existing Microsoft 365 role-based access controls.

**Autonomy & actions**
- Copilot in Engage can read Engage content but cannot post, reply or react on the user's behalf, so the card is read-only.

**Change & support**
- Summaries can leave out nuance or replies. Expect questions from community managers about whether a summary reflects a thread fairly, and from users who see the card while colleagues without a licence do not.

## Cost and licensing

- **Licence:** the [Copilot in Viva Engage setup page](https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage) states users need a Microsoft Copilot licence, and that access is controlled by licence assignment. The [Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup#copilot-experience) page calls it the Microsoft 365 Copilot licence.
- **Meter:** the catch-up card is described as part of Copilot in Engage. The setup page says Microsoft 365 agents used inside Copilot in Engage are billed as in Microsoft Copilot; that applies to agents, not to this card.
- **Indirect costs:** communication to licensed users and community managers.
- **Not yet published:** any licensing or pricing specific to the catch-up card.

## Scope

- **Users:** people with a Microsoft Copilot licence who use Viva Engage on the web. Copilot in Viva Engage runs in the Viva Engage web experience; the roadmap item lists Web as the platform.
- **Who configures it:** licence assignment needs at least the License or User Administrator role in the Microsoft 365 admin center.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Rollout:** In development, General Availability targeted for July CY2025. No Message Center post was supplied for this item.
- **Prerequisites:** a Microsoft Copilot licence; no separate Engage setting.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), since that list decides who sees the card.
- Tell community managers of busy communities that licensed members may read a Copilot summary of activity since their last visit instead of every post.
- Review membership of private communities whose content should not reach summaries for users who joined them long ago and no longer need them.

### At rollout
- Watch Message center and the Copilot in Viva Engage setup page for the card's arrival, since the roadmap target of July CY2025 has passed without a change of status.
- Remove the Microsoft 365 Copilot licence from any user who must not have Copilot in Engage, as the setup page states there is no separate Engage setting.

### After rollout
- Collect feedback from community managers on whether summaries represent threads fairly, and share it with users through your Copilot adoption channel.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, and so get Copilot in Viva Engage</strong><br><small>User</small><br><small class="controls__note">Needs at least License or User Administrator. Removing the licence turns off Copilot in Engage for that user and removes Copilot elsewhere too.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Engage-specific switch for Copilot in Engage or the catch-up card, separate from the licence</strong><br><small>Tenant</small><br><small class="controls__note">The Copilot in Viva Engage setup page states there is no separate Engage setting; access is controlled by licence assignment.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft's setup page for Copilot in Viva Engage states that access is controlled by licence assignment and that there is no separate Engage setting, so the licence row is all-or-nothing: removing it removes Copilot from every app for that user, not just the catch-up card. Assigning or removing licences needs at least the License or User Administrator role.

Viva Engage also has an **AI summarization** service, which Engage admins can turn off for the network, groups or individuals with feature access policies in PowerShell. Microsoft describes it as feeding network, conversation and audience analytics; it does not state whether it affects the catch-up card. See [/concepts/viva-feature-access-management/](/concepts/viva-feature-access-management/).

## Open questions

- Will the catch-up card get its own on/off control, or will it stay governed only by the Microsoft Copilot licence? Watch the Copilot in Viva Engage setup page.
- Does an AI summarization policy in feature access management hide or change the catch-up card?
- Has the card shipped as part of the enhanced Copilot in Viva Engage, or is it still in development as the roadmap record shows? Watch Message center.
- Will the card summarise storylines and campaigns as well as the Home Feed and communities the roadmap names?

<!-- rationale
risk: Low. Microsoft documents that Copilot in Engage uses only data the user already has access to and cannot post or react for the user, so the card summarises content the reader could already see.
cost: Medium. Copilot in Viva Engage needs a Microsoft Copilot licence for each user; the catch-up card comes with Copilot in Engage rather than as a separate purchase.
impact: Medium. Users with a Microsoft Copilot licence who open Viva Engage on the web would see the card; unlicensed Engage users would not.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters; Governance guidance; rationale: impact / default: The catch-up card itself is on by default and licensed users automatically get it when it ships. | Found: Searched: Viva Engage Copilot catch up catchup card home feed community default license pricing; "Viva Engage" "catchup" license default card. Opened Copilot configuration and Engage setup: automatic appearance describes Copilot, not the roadmap card. | Fix: Set defaultState to "unknown". Replace the first sentence of the second paragraph of Why it matters with "Microsoft has not stated whether the catch-up card appears automatically on arrival; the documented Copilot in Engage experience is on by default for licensed users." Replace "since that list decides who sees the card" with "to identify users licensed for Copilot in Engage". Replace the impact rationale with "Medium. The planned card concerns people using Viva Engage on the web; Microsoft has not documented its arrival behaviour."
- [unsupported, blocker] Cost and licensing: Meter / cost: The documented agent billing does not apply to the catch-up card. | Found: Searched: Viva Engage Copilot catch up catchup card home feed community default license pricing; "Viva Engage" "catchup" license default card. Read Engage configuration, setup and Copilot licence options; none states a billing exclusion for the card. | Fix: Delete "; that applies to agents, not to this card". The existing Not yet published bullet already states the narrower pricing gap.
- [contradicted, blocker] controls[0].note; Governance controls / applicability: Removing a user's Microsoft 365 Copilot licence removes Copilot from every app for that user. | Found: Microsoft 365 Copilot (Basic) refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). | Fix: Replace "and removes Copilot elsewhere too" in the row note with "and also removes that licence entitlement outside Engage". Replace "so the licence row is all-or-nothing: removing it removes Copilot from every app for that user, not just the catch-up card" with "so removing the licence changes the user's licence entitlement beyond Engage". | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [unsupported, blocker] rationale: cost / licensing: The catch-up card comes with Copilot in Engage rather than being a separate purchase. | Found: Searched: Viva Engage Copilot catch up catchup card home feed community default license pricing; "Viva Engage" "catchup" license default card. Read Engage setup, Copilot configuration and Copilot licence options; none confirms the card is included without a separate purchase. | Fix: Replace the cost rationale with "Medium. Copilot in Viva Engage requires a Microsoft Copilot licence assigned to each user; licensing or pricing specific to the planned catch-up card is not yet published."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist's instruction to review private-community membership has a corresponding controls-table row. | Found: Checklist: "Review membership of private communities". The table contains only user Copilot licence assignment and the absence of an Engage-specific switch. | Fix: Remove the checklist bullet beginning "Review membership of private communities" because that control has no corresponding table row.
-->
