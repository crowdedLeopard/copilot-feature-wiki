---
title: "Microsoft Teams: stop button for Copilot responses"
slug: "microsoft-teams-ability-to-stop-copilot-while-it-is-generating-a-response"
roadmapId: 325948
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Teams"]
summary: "Copilot in Teams on desktop gains a stop button that ends a response before or while it generates. Copilot-licensed users are affected; Microsoft documents no admin setting, so there is nothing to configure."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Teams AI overview lists the Microsoft Copilot licence, alongside an eligible Microsoft 365 or Business plan and a Teams Enterprise licence, as required for Copilot features in Teams. Nothing specific to the stop button is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","m365-copilot","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 325948"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=325948"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Overview of AI in Microsoft Teams for IT admins"
    url: "https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Learn about retention for Copilot & AI apps"
    url: "https://learn.microsoft.com/purview/retention-policies-copilot"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that Copilot in Teams requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that Copilot in Teams requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-copilot-chat-for-teams-chats-channels-calling-and-meetings","licensing"]
controls:
  - governs: "Whether the stop button appears in Copilot in Teams"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin or policy setting for this button at the time of writing (December 2026)."
  - governs: "Which users hold the Microsoft Copilot licence that Copilot in Teams requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs access to Copilot in Teams as a whole, not the stop button alone. Needs at least License Administrator or User Administrator."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-05-16T22:15:06"
changes:
  - date: "2026-12-06"
    note: "New briefing: stop button for Copilot responses in Teams, shipped per the August 5, 2025 release notes; no admin setting documented."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: narrowed the compliance-record gap to how a partial response is captured after Stop, citing Purview retention for Copilot, and removed an unsupported statement about Copilot's data reach."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "33b376aa0b01675364c95a301e20ac44"
---

## What's changing

Copilot in Teams gets a **stop** button after the user sends a prompt. Microsoft's 2025 Microsoft 365 Copilot release notes describe it in the same words as the roadmap item: the button lets the user stop Copilot's response either before it has started to generate or while it is generating, and the user can then start a new prompt.

Microsoft Learn says no more about the behaviour than that. It does not describe what happens to the part of a response already shown, or whether a stopped exchange is kept in the chat history.

The roadmap item lists the status as Rolling out, with a target of May CY2025, for the Worldwide (Standard Multi-Tenant) cloud, on Desktop, in General Availability and Targeted Release. Microsoft Learn's release notes list the feature in the August 5, 2025 update ("Updates released between July 22, 2025, and August 5, 2025"), tagged Windows. The release notes page says Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation.

## Why it matters

For a service owner this is a usability change, not a governance one. Users who send the wrong prompt, or see a long answer heading in the wrong direction, can end it and try again rather than waiting. Microsoft documents it as present in Copilot in Teams with no admin step, so licensed desktop users get it as the rollout reaches them.

The practical effect lands on support and adoption teams: expect questions about what happens to a stopped answer, and Microsoft has not documented how a partial response is captured after Stop. A line in Copilot training material is enough.

## Risk assessment

**Data exposure**
- No change described: Microsoft's description of the button adds no new data source or sharing path.

**Security & identity**
- No change: the button acts within the user's own Copilot session, and Microsoft describes no new identity, permission or consent.

**Autonomy & actions**
- The change reduces rather than adds autonomy: the user can end a response Copilot is producing. Microsoft has not documented whether stopping also halts any work Copilot started on the user's behalf beyond writing the answer.

**Change & support**
- Users may ask whether a stopped prompt and partial answer stay in their Copilot history. For compliance records, Microsoft's [retention page for Copilot and AI apps](https://learn.microsoft.com/purview/retention-policies-copilot) says retention policies include user prompts and responses for Microsoft 365 Copilot, but Microsoft has not documented how a partial response is captured after Stop, so the help desk has no documented answer on that point yet.

## Cost and licensing

The button belongs to Copilot in Teams. Microsoft's [Overview of AI in Microsoft Teams for IT admins](https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview) lists the licences required for Microsoft Copilot features in Teams: Microsoft Business (Basic, Standard, and Premium) or Microsoft 365 (E3/E5/F1/F3/A3/A5/G3/G5), Teams Enterprise or Teams Enterprise (EEA), and Microsoft Copilot.

Microsoft publishes no separate price, meter or licence for the stop button. Whether it also appears in the Copilot Chat app in Teams for users without a Microsoft Copilot licence is not yet published.

The only indirect cost is a short mention in user communications.

## Scope

- **Users:** users of Copilot in Teams; Microsoft lists the Microsoft Copilot licence as required for Copilot features in Teams.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Desktop on the roadmap item; the Learn release note tags it Windows.
- **Release phase:** General Availability and Targeted Release on the roadmap item.
- **Rollout:** Microsoft's release notes say Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation.
- **Configuration:** Microsoft documents no admin role or setting for this feature.

## Governance guidance

### Before rollout
- Add one line about the stop button to Copilot in Teams training and quick-reference material, owned by the adoption team.
- Check which users hold the Microsoft Copilot licence in the Microsoft 365 admin center, since they are the users who see Copilot in Teams.

### At rollout
- Tell help desk staff that the stop button is a Microsoft change with no tenant setting behind it, so tickets asking to remove or enable it can be closed with that answer.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for any statement on how stopped responses are kept or recorded.
- Ask compliance owners to confirm, from a test exchange, how a partial response stopped mid-generation appears in Copilot interaction records before relying on it in an investigation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the stop button appears in Copilot in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin or policy setting for this button at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that Copilot in Teams requires</strong><br><small>User</small><br><small class="controls__note">Governs access to Copilot in Teams as a whole, not the stop button alone. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns the stop button on or off, at tenant, policy or user level, at the time of writing (December 2026). The Copilot settings page in the Microsoft 365 admin center lists no such setting, and the Teams AI overview gives no admin article for Copilot in Teams chats and channels.

Who sees the button follows who has Copilot in Teams. The licence assignment row governs access to Copilot in Teams as a whole, not the button on its own. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Is a stopped prompt kept in the user's Copilot chat history, and how is a partial response captured after Stop in the records compliance tools read? Watch the Microsoft 365 Copilot release notes and Microsoft Purview documentation.
- Does the stop button also appear in the Copilot Chat app in Teams for users without a Microsoft Copilot licence? Watch the Teams AI overview page.
- Will the button reach Teams on Mac, web or mobile? The roadmap item lists Desktop and the release note tags Windows; watch the roadmap item and release notes.

<!-- rationale
risk: Low. The button only lets a user end a Copilot response they started; Microsoft describes no new data access or action.
cost: Low. The button is part of Copilot in Teams, which Microsoft lists as needing the Microsoft Copilot licence; no separate charge is published, so the only cost is a line in user communications.
impact: Low. Only users of Copilot in Teams on desktop see the new button, and it changes nothing unless they choose to press it.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / availability: Only users of Copilot in Teams on desktop see the new stop button. | Found: Searched: "Copilot" "Teams" "stop" "Mac" "response". Read roadmap platforms and opened 2025 Copilot release notes. They list Desktop and tag Windows, respectively; neither establishes desktop-only availability or excludes other clients. | Fix: Replace the impact rationale with: "Low. The roadmap lists Desktop and the Learn release note tags Windows; the button lets users stop a response they started."
-->
