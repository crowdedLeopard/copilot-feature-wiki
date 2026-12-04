---
title: "Microsoft 365 Copilot Chat: chat history loads older conversations as users scroll"
slug: "m365-copilot-infinite-scroll-chat-history"
roadmapId: 557348
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "On the web, the Copilot Chat history list now loads older conversations automatically as users scroll, instead of on a click. It has launched; there is no setting to change and no admin action is needed."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft lists this change under Microsoft 365 Copilot Chat. Copilot Chat (Basic) is described as included with eligible Microsoft 365 licences. Nothing specific to infinite scroll is published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["m365-copilot","copilot-chat","user-experience","retention"]
sources:
  - title: "Microsoft 365 Roadmap item 557348"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557348"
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
  - title: "Learn about retention for Copilot & AI apps"
    url: "https://learn.microsoft.com/purview/retention-policies-copilot"
    kind: "learn"
  - title: "Create and configure retention policies"
    url: "https://learn.microsoft.com/purview/create-retention-policies"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
videos: []
related: ["m365-copilot-app-navigation-pane-update","m365-copilot-simplified-design-for-the-m365-copilot-app"]
controls:
  - governs: "Tenant-wide or per-user switch for infinite scroll in the Copilot Chat history list"
    scope: "tenant"
    ui: null
    api: null
    note: "Not among the Copilot settings in the Microsoft 365 admin center or the copilotPolicySetting identifiers at the time of writing (December 2026)."
  - governs: "How long Microsoft 365 Copilot prompts and responses are kept before deletion"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Static > Microsoft Copilot experiences > Decide if you want to retain content, delete it, or both"
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    api:
      kind: "powershell"
      call: "Set-AppRetentionCompliancePolicy -Identity \"<policy name>\" -Applications \"User:M365Copilot\""
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    note: "Applies to all users by default, with Choose and Exclude options. The cmdlet adds Copilot interactions to an existing policy for newer locations; the retention period is that policy's."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-23T23:15:05"
changes:
  - date: "2026-12-04"
    note: "New briefing: infinite scroll in the Copilot Chat history list on the web, launched and listed in the June 16, 2026 release notes; no admin setting documented."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 42
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "4eba35e30a9921623768acd1384c3728"
---

## What's changing

The chat history list in Microsoft 365 Copilot Chat on the web now loads older conversations automatically as the user scrolls. Microsoft's release notes describe it as follows: "Users no longer need to click to load older chats; conversations appear continuously as they scroll."

Microsoft's release notes state that Copilot features are introduced using a safe deployment model, rolling out to a subset of users within a tenant before expanding across the organisation, so some users may have seen it before others.

The roadmap item is **Launched**, in **General Availability**, for **Web**, in the Worldwide (Standard Multi-Tenant) cloud, with a target of **April CY2026**. The Microsoft 365 Copilot release notes list "Infinite scroll chat history" in the June 16, 2026 update, which covers updates released between June 2, 2026 and June 16, 2026. The two dates differ; the release notes are the later record.

## Why it matters

This is a usability change with no governance surface of its own. Microsoft describes no new data, permission or setting, and it reached users without an administrator doing anything. Expect it to go unnoticed by most service owners, and plan at most a line in Copilot adoption material for users who relied on the old load-more click.

The one practical consequence is that older conversations are easier to reach. How far back a user's history goes is decided by what is kept, not by how the list loads: users can delete their own Copilot activity history, and a Microsoft Purview retention policy for the **Microsoft Copilot experiences** location deletes expired prompts and responses, with the deletion relayed to the Copilot app. Organisations that want older chats gone should look there, not at this change.

## Risk assessment

**Data exposure**
- No change: the list shows the user's own Copilot activity history, which Microsoft stores with the organisation's other Microsoft 365 content. Infinite scroll makes older entries quicker to reach but exposes nothing the user could not already open.

**Security & identity**
- No change: Microsoft describes no new sign-in, permission or identity behaviour for this feature.

**Autonomy & actions**
- No change: the feature loads list entries; it takes no action on the user's behalf.

**Change & support**
- Users who used a click to load older chats will find it gone. Microsoft Learn documents no setting to restore the old behaviour at the time of writing (December 2026), so the helpdesk answer is that this is the product's current design.
- Purview's retention page warns that messages visible in Copilot are not an accurate reflection of whether they are retained or permanently deleted. Expect questions from compliance staff who see old chats in the list; eDiscovery, not the list, is the record.

## Cost and licensing

- **Licence:** Microsoft's release notes list the change under Microsoft 365 Copilot Chat. The Microsoft Copilot overview describes Copilot Chat (Basic) as the standalone baseline experience included with eligible Microsoft 365 licences. Microsoft publishes nothing specific to infinite scroll, including whether it differs between users with and without a Microsoft 365 Copilot licence.
- **Meter:** Microsoft documents no meter or charge for this change.
- **Indirect costs:** a line in user communications at most.

## Scope

- **Users:** Copilot Chat users on the web. The roadmap item and the release notes both list Web as the only platform.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** the roadmap item is Launched and General Availability. Microsoft's release notes say Copilot features roll out gradually to a subset of users within a tenant before expanding across the organisation.
- **Prerequisites and roles:** none are named for this change.

## Governance guidance

### Before rollout
- Note that the change has already launched; there is no setting to prepare.
- Check whether your Microsoft 365 Copilot interactions are covered by a retention policy for the **Microsoft Copilot experiences** location, if your organisation wants old chats deleted rather than kept in the history list.

### At rollout
- Add one line to Copilot Chat adoption material saying older chats now load as users scroll in the history list on the web.
- Point users who want older chats removed to the My Account portal, where Microsoft says users can delete their Copilot activity history.

### After rollout
- Tell compliance staff that the history list is not the compliance record; Microsoft Purview's retention page directs them to verify retention and deletion with eDiscovery tools.
- Review any retention policy that still uses the legacy **Teams chats and Copilot interactions** location: Microsoft Purview states that from 15 January 2027 such policies no longer cover Microsoft 365 Copilot interactions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for infinite scroll in the Copilot Chat history list</strong><br><small>Tenant</small><br><small class="controls__note">Not among the Copilot settings in the Microsoft 365 admin center or the copilotPolicySetting identifiers at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long Microsoft 365 Copilot prompts and responses are kept before deletion</strong><br><small>Tenant</small><br><small class="controls__note">Applies to all users by default, with Choose and Exclude options. The cmdlet adds Copilot interactions to an existing policy for newer locations; the retention period is that policy's.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Policies › Retention policies › New retention policy › Static › Microsoft Copilot experiences › Decide if you want to retain content, delete it, or both <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AppRetentionCompliancePolicy -Identity &quot;&lt;policy name&gt;&quot; -Applications &quot;User:M365Copilot&quot;</code> <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or user setting for infinite scroll at the time of writing (December 2026): it is not among the Copilot settings in the Microsoft 365 admin center, nor among the setting identifiers the Microsoft Graph copilotPolicySetting API accepts.

The retention row does not govern how the list loads. It governs how long Microsoft 365 Copilot prompts and responses are kept, and so how far back the history goes. Microsoft Purview says deletion is relayed to the Copilot app with possible delays, and that permanent deletion is suspended where another retention policy, Litigation Hold, delay hold or an eDiscovery hold applies to the mailbox. For the role needed to create retention policies, the Purview page links to the data lifecycle management permissions.

## Open questions

- Does infinite scroll apply to users without a Microsoft 365 Copilot licence as well as licensed users? Watch the Microsoft 365 Copilot release notes.
- Will infinite scroll reach the Microsoft Copilot app on Windows, Mac and mobile, given that the roadmap item lists Web only? Watch the roadmap and the release notes.
- Does the history list show a sign when older conversations have been removed by a retention policy? Watch the Purview retention documentation for Copilot.

<!-- rationale
risk: Low. The change only alters how the history list loads the user's own past chats; it reads no new data and grants no new access.
cost: Low. Microsoft publishes no licence or meter for this change; Copilot Chat itself is included with eligible Microsoft 365 licences, so the only cost is a line in user communications.
impact: High. It changes default behaviour for every Copilot Chat user on the web: older chats appear as they scroll, with no click to load them, although the effect on each user is small.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on the user's behalf. | Found: Searched: '"infinite scroll" "Copilot" permissions data actions'; read the feature release note and privacy page. The entry documents history loading, but does not state the broader guarantee that no action is taken on the user's behalf. | Fix: Replace 'No change: the feature loads list entries; it takes no action on the user's behalf' with 'Microsoft describes this feature as loading older chat conversations automatically as users scroll'.
- [contradicted, blocker] Governance controls / behaviour: Permanent deletion is suspended whenever another retention policy, Litigation Hold, delay hold or eDiscovery hold applies to the mailbox. | Found: permanent deletion from the SubstrateHolds folder is always suspended if the mailbox is affected by another retention policy for the same location, Litigation Hold, delay hold, or if an eDiscovery hold is applied to the mailbox for legal or investigative reasons. | Fix: In the Governance controls paragraph, replace 'another retention policy, Litigation Hold, delay hold or an eDiscovery hold' with 'another retention policy for the same location, Litigation Hold, delay hold or an eDiscovery hold'. A retention policy for a different location is not the suspension condition Microsoft documents. | Source: https://learn.microsoft.com/purview/retention-policies-copilot
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: Microsoft stores Copilot interaction history with the organisation's Microsoft 365 content. | Found: Microsoft 365 services store Copilot interaction data. You can audit, discover, and retain this data by using Microsoft Purview. | Fix: Replace 'which Microsoft stores with the organisation's other Microsoft 365 content' with 'which Microsoft 365 services store', and cite https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing. The cited privacy page describes alignment of contractual commitments, not physical co-location. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [unsupported, minor] rationale: risk / behaviour: Infinite scroll reads no new data. | Found: Searched: '"infinite scroll" "Copilot" permissions data actions' and '"infinite scroll" "Copilot" "access"'; read the release-note entry and privacy page. They describe browsing existing sessions but do not state a guarantee about additional data reads. | Fix: Replace 'it reads no new data and grants no new access' with 'Microsoft describes the change as automatically loading older conversations while users scroll'.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview route reaches the static Microsoft Copilot experiences retention configuration. | Found: For the Assign admin units page, keep the default of Full directory. Currently, admin units aren't supported for this policy. | Fix: The printed steps occur in order, but omit pass-through wizard pages. Use 'Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Assign admin units > Full directory > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Microsoft Copilot experiences > Decide if you want to retain content, delete it, or both'. | Source: https://learn.microsoft.com/purview/create-retention-policies
- [supported, minor] controls[1].api; Governance controls table / command: The configuration guide documents Set-AppRetentionCompliancePolicy -Identity "<policy name>" -Applications "User:M365Copilot". | Found: To add Microsoft 365 Copilot interactions to an existing retention policy for newer locations, such as Teams private channel messages and Viva Engage: Set-AppRetentionCompliancePolicy -Identity “<policy name>” -Applications "User:M365Copilot" | Fix: Add to the row note: 'The configuration guide shows User:M365Copilot alone, but the cmdlet reference marks Microsoft Copilot experiences as preview and requires the combined value User:M365Copilot,CopilotForSecurity,CopilotinFabricPowerBI,CopilotStudio,CopilotinBusinessApplicationplatformsSales,SQLCopilot. These Microsoft pages disagree.' Cite https://learn.microsoft.com/powershell/module/exchangepowershell/set-appretentioncompliancepolicy in sources. Do not silently substitute one page's requirements for the other. | Source: https://learn.microsoft.com/purview/create-retention-policies
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: Every control named in the governance checklist is represented in the controls table. | Found: At rollout: 'Point users who want older chats removed to the My Account portal'. The controls table lists only the infinite-scroll switch and tenant retention policy. | Fix: The At rollout step names user deletion of Copilot activity history in My Account, which has no control row. This is a checklist/table coverage gap; do not add a new row as part of this correction.
-->
