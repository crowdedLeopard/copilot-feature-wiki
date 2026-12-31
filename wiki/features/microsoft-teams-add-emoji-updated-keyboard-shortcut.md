---
title: "Microsoft Teams: insert emojis by typing their name between colons on desktop and Mac"
slug: "microsoft-teams-add-emoji-updated-keyboard-shortcut"
roadmapId: 369345
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac users can type an emoji name between colons, such as :smile:, in the compose box to insert it, custom emojis included. Launched; no admin setting is documented and nothing needs configuring."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and the Teams service description lists Chat in every plan. No licence or meter specific to this shortcut is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["teams","emoji","messaging-policy","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 369345"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=369345"
    kind: "roadmap"
  - title: "Custom emojis in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-custom-emojis"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Whether custom emojis and reactions can be used across the tenant (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Which users can upload (create) custom emojis (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-emoji-shortcuts-with-autocomplete-on-mobile","microsoft-teams-searchable-keyboard-shortcuts-from-the-dialog-in-teams"]
controls:
  - governs: "Whether the colon emoji shortcut is available on Teams desktop and Mac"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for the shortcut itself is documented at the time of writing (December 2026)."
  - governs: "Whether custom emojis and reactions can be used across the tenant"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging Settings > Custom emojis > use custom emojis"
      docs: "https://learn.microsoft.com/microsoftteams/teams-custom-emojis"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -CustomEmojis $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Existing custom emoji control, on by default. Decides which emojis exist to insert, not whether users can type the shortcut."
  - governs: "Which users can upload (create) custom emojis"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit > Upload custom emojis"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -CreateCustomEmojis $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "Per messaging policy; on by default. Controls who can add custom emojis, not who can insert them."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-09T23:15:17"
changes:
  - date: "2026-12-12"
    note: "First briefing: colon emoji shortcuts on Teams desktop and Mac, launched with no documented admin setting; custom emoji controls listed."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 48
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "13307822d520b2176b2c7a64ec874db8"
---

## What's changing

Teams on desktop and Mac lets users insert an emoji by typing its name between colons in the compose box, for example :smile:. The roadmap item says this works for any emoji, including the organisation's custom emojis, and describes it as an updated keyboard shortcut for adding emojis without opening the emoji menu.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap item does not say whether suggestions appear as the user types, or whether the existing key combination for opening the emoji menu has changed.

The roadmap item is **Launched**, with a target of June CY2025, in General Availability and Targeted Release, for the Desktop and Mac platforms, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. No Message center post was supplied for this item.

## Why it matters

For a service owner this is a small convenience with nothing to switch. The roadmap describes the shortcut as something each user chooses to type, and Microsoft Learn documents no admin setting for it, so people who never type colon shortcuts see no difference.

The one point worth a look is custom emojis. The roadmap says the shortcut reaches custom ones too, and Microsoft's custom emoji page says they are on by default and visible to everyone in the tenant. If your organisation has not decided whether to allow custom emojis, or who may upload them, those existing settings now also decide what the shortcut can insert.

## Risk assessment

**Data exposure**
- No new data access is described: the shortcut inserts emojis into messages users are already composing.
- Custom emojis are reachable through the shortcut. Microsoft's custom emoji page says they are accessible to all users in the tenant, that people outside the tenant can view custom emojis sent to them, and that any Microsoft Entra-authenticated user can download an emoji asset if they have its content URL and image ID. The tenant-wide custom emoji setting (row 2) is the control.

**Security & identity**
- No change to sign-in, roles or permissions is described.

**Autonomy & actions**
- No change: the shortcut acts only when a user types it.

**Change & support**
- Microsoft Learn documents no switch for the shortcut itself (row 1), so the only lever is communication. Expect occasional questions from users who type text between colons and see an emoji instead.
- An uploaded custom emoji becomes available to everyone in the tenant. Who can upload is set per messaging policy (row 3).

## Cost and licensing

Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and the feature table in the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Chat as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. The shortcut works in the chat compose box, so it comes with the Teams licence users already hold.

Neither the roadmap item nor Microsoft Learn names a licence, meter or price specific to this shortcut. The indirect cost is a little help-desk and communications time.

## Scope

**Who and where:** Teams users on the Desktop and Mac platforms, as the roadmap item lists them, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The release phases listed are General Availability and Targeted Release.

**Custom emojis:** Microsoft's custom emoji page says the custom emoji feature is not currently available for EDU tenants and allows up to 5,000 custom emojis per tenant, so the custom emoji part of the roadmap description does not apply to Education tenants.

**Roles and prerequisites:** none are named for the shortcut. The custom emoji settings are changed in the Teams admin center or with Teams PowerShell.

## Governance guidance

### Before rollout
- Confirm the tenant-wide **use custom emojis** setting matches your organisation's decision, since the shortcut can insert any custom emoji (row 2).
- Check which messaging policies leave **Upload custom emojis** on, because every uploaded emoji becomes insertable by everyone in the tenant (row 3).

### At rollout
- Add a line on colon emoji shortcuts to help-desk notes and Teams training material for desktop and Mac users.

### After rollout
- Remove custom emojis that breach your acceptable-use rules; deleted emojis may take up to 24 hours to disappear for all users, per Microsoft's custom emoji page.
- Watch Message center and the roadmap item for any change to the shortcut or a setting for it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the colon emoji shortcut is available on Teams desktop and Mac</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for the shortcut itself is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether custom emojis and reactions can be used across the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Existing custom emoji control, on by default. Decides which emojis exist to insert, not whether users can type the shortcut.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging Settings › Custom emojis › use custom emojis <a href="https://learn.microsoft.com/microsoftteams/teams-custom-emojis" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -CustomEmojis $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can upload (create) custom emojis</strong><br><small>User</small><br><small class="controls__note">Per messaging policy; on by default. Controls who can add custom emojis, not who can insert them.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit › Upload custom emojis <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -CreateCustomEmojis $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or policy setting for the colon emoji shortcut itself at the time of writing (December 2026): the Teams messaging policy settings and the Set-CsTeamsMessagingConfiguration parameters list none for it. Rows 2 and 3 are existing custom emoji controls; they decide which custom emojis exist and are usable, not whether users can type the shortcut. Turning **use custom emojis** off applies across the whole tenant; **Upload custom emojis** applies to the users each messaging policy is assigned to. Deleting custom emojis is a separate messaging policy setting, **Delete custom emojis**, off by default except for Teams admins.

## Open questions

- Has the key combination for opening the emoji menu on desktop and Mac changed as well, as the roadmap title's "updated keyboard shortcut" might suggest? Watch the Teams keyboard shortcuts support article.
- Will Microsoft add an admin setting for colon emoji shortcuts on desktop, or will it stay user-driven? Watch Message center.
- Does the desktop shortcut show suggestions as users type, and does it convert text emoticons such as :) automatically? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. The shortcut only inserts emojis into messages users are already writing; the one wider exposure is custom emojis, which existing Teams admin center settings already govern.
cost: Low. Microsoft publishes no licence or meter for this shortcut; it is part of Teams chat, which the Teams service description lists in every Teams plan. The only cost is a little help-desk time.
impact: Medium. Anyone on the Teams desktop or Mac client can use it, but nothing changes for people who do not type colon shortcuts; frequent chat users are the ones who notice.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Custom emojis / availability: The custom emoji article says custom emojis are unavailable for EDU tenants, excluding that part of the shortcut for Education. | Found: This feature is currently not available for EDU tenants. | Fix: Replace the Education exclusion with: "The custom emoji article says the feature is not currently available for EDU tenants, while Microsoft's education baseline recommends disabling students' ability to create custom emojis; these pages disagree about Education applicability." Add https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/applications/baseline-apps-teams-policies#teams-messaging-configuration to sources and cite it alongside the custom emoji article. It says: "Microsoft recommends disabling the ability for students to create custom emojis to prevent inappropriate content from being uploaded." | Source: https://learn.microsoft.com/microsoftteams/teams-custom-emojis
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The deletion action recommended in the governance checklist has a corresponding controls-table row. | Found: The checklist says "Remove custom emojis that breach your acceptable-use rules". The table covers shortcut availability, tenant-wide custom emoji use and custom emoji upload permissions, but not deletion. | Fix: Remove the After rollout checklist bullet beginning "Remove custom emojis that breach your acceptable-use rules"; deletion has no corresponding controls-table row.
-->
