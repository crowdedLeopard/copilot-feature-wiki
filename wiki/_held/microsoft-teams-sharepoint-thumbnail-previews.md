---
title: "Microsoft Teams: thumbnail preview cards for shared SharePoint page links"
slug: "microsoft-teams-sharepoint-thumbnail-previews"
roadmapId: 561321
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Links to SharePoint pages shared in Teams now expand into a card with a thumbnail and page description. Launched; no new admin switch is documented, and the existing URL previews messaging policy setting is the nearest control."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Teams chat, which the Microsoft Teams service description lists as available in Teams Business, Enterprise and Education plans. Microsoft publishes nothing on licensing specific to this feature."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","sharepoint","sharing","user-experience","sharepoint-news","link-previews"]
sources:
  - title: "Microsoft 365 Roadmap item 561321: Microsoft Teams: SharePoint thumbnail previews"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561321"
    kind: "roadmap"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Chat, teams, channels, & apps in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/deploy-chat-teams-channels-microsoft-teams-landing-page"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "docs"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["microsoft-teams-app-ratings-will-be-available-in-the-unfurled-links","microsoft-teams-sharepoint-app-in-teams"]
controls:
  - governs: "Whether automatic URL previews appear in messages for users assigned a messaging policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit > URL previews"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowUrlPreviews $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "On in the default policy. Microsoft describes it as covering automatic URL previewing in messages and does not name SharePoint pages; test its effect on these cards. Teams Administrator."
  - governs: "Separate switch for SharePoint page preview cards in Teams"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to SharePoint page previews is documented in the Teams messaging policy settings or the Set-CsTeamsMessagingPolicy reference at the time of writing."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-17T22:52:47"
changes:
  - date: "2026-12-08"
    note: "New briefing: SharePoint page links in Teams expand into thumbnail preview cards; covers the URL previews messaging policy setting."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 40
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "32e1a69be3431c670ae939044195f868"
---

## What's changing

Microsoft Teams now turns a shared link to a SharePoint page into a preview card. According to the roadmap item, links to SharePoint pages "automatically expand" into a card with a thumbnail image and the page description, so people in a chat or channel can see what the page is before they open it.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap does not say how the thumbnail and description are chosen, whether the card appears for SharePoint files as well as pages, or what someone without access to the page sees.

The roadmap item is marked **Launched**, with a target of June CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud. The description speaks of "Microsoft Teams on desktop", while the record lists Desktop, Mac and Web as platforms. No Message center post was supplied for this item.

## Why it matters

The change puts a SharePoint page's thumbnail and description in front of everyone in a Teams conversation where the link is shared. For intranet, news and communication site owners this makes the page's thumbnail and description part of how the page is promoted in Teams, and authors will want to check what their pages show. Because the roadmap says links expand automatically, expect the cards to appear without any admin action.

The nearest existing control is the **URL previews** setting in Teams messaging policies, which Microsoft describes as turning automatic URL previewing on or off in messages and which is **On** in the default policy. Microsoft has not documented whether that setting, or any other, governs these SharePoint cards, and has not described whether a card reveals the page's title, image or description to a chat member who has no access to the page. Tenants that share links to restricted pages in chats with broad membership should test this before relying on page permissions alone.

## Risk assessment

**Data exposure**
- The card shows a page's thumbnail and description to the people in the conversation. Microsoft has not documented whether the card is rendered for people who cannot open the page; test with an account that has no access to a restricted page before relying on page permissions.

**Security & identity**
- No change documented: the roadmap describes no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change: the card is a display of a link a person chose to share; the roadmap describes no action taken on the page.

**Change & support**
- Expect page authors to ask how to change what the card shows; Microsoft has not yet documented this.
- If **URL previews** is turned off in a user's messaging policy, results may differ from users on the default policy; Microsoft has not documented how that setting interacts with these cards, so test before answering helpdesk questions.

## Cost and licensing

- **Licence:** the feature is part of Teams chat. The Microsoft Teams service description says Teams "can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU" and lists Chat as available in Teams Business, Enterprise and Education plans. Microsoft publishes nothing on licensing specific to SharePoint page previews.
- **Meter:** Microsoft documents no meter for this feature.
- **Indirect costs:** admin time to check the **URL previews** setting across messaging policies, and author time to review thumbnails and descriptions on high-traffic SharePoint pages.

## Scope

- **Who sees it:** people who share or receive SharePoint page links in Teams, per the roadmap. The description names Teams on desktop; the record lists Desktop, Mac and Web.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the record lists.
- **Rollout:** General Availability and Targeted Release, status Launched, target June CY2026.
- **Configuring roles:** the Teams Administrator role's documented capabilities include managing messaging policies, where the **URL previews** setting lives.
- **Platforms not listed:** the record lists no mobile platform.

## Governance guidance

### Before rollout
- Check the **URL previews** setting in the Global (Org-wide default) messaging policy and each custom messaging policy in the Teams admin center, so you know which users have automatic URL previews on.
- Test, with an account that cannot open a restricted SharePoint page, what the card shows when a link to that page is shared in a chat.

### At rollout
- Tell intranet, news and communication site owners that links to their pages now appear in Teams as cards with the page thumbnail and description, so they review those on high-traffic pages.
- Test whether turning **URL previews** off in a messaging policy suppresses the SharePoint page card before offering that as the answer to a user or owner who wants it gone.

### After rollout
- Watch Message center and the Teams messaging policies page for a setting or note specific to SharePoint page previews.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether automatic URL previews appear in messages for users assigned a messaging policy</strong><br><small>User</small><br><small class="controls__note">On in the default policy. Microsoft describes it as covering automatic URL previewing in messages and does not name SharePoint pages; test its effect on these cards. Teams Administrator.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit › URL previews <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowUrlPreviews $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for SharePoint page preview cards in Teams</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to SharePoint page previews is documented in the Teams messaging policy settings or the Set-CsTeamsMessagingPolicy reference at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **URL previews** is a per-policy setting: a user has one messaging policy at a time, and users get the Global (Org-wide default) policy unless a custom one is assigned. Microsoft describes it as turning automatic URL previewing on or off in messages; its pages do not name SharePoint pages, so whether it governs these cards is for each tenant to test.
- The Set-CsTeamsMessagingPolicy reference notes that Optional Connected Experiences must also be enabled for URL previews to be allowed.
- Microsoft notes that a reboot may be necessary in certain instances for a messaging policy change to sync.
- Managing messaging policies is among the documented capabilities of the Teams Administrator role.
- Microsoft Learn documents no setting specific to SharePoint page previews in Teams at the time of writing (December 2026).

## Open questions

- Does a SharePoint page card show its title, thumbnail or description to a chat member who has no access to the page? Watch the Teams and SharePoint documentation on Microsoft Learn.
- Does turning off **URL previews** in a messaging policy stop SharePoint page cards, or are they handled separately? Watch the Manage messaging policies in Teams page.
- Which page fields decide the thumbnail and description on the card, so authors know what to change? Watch the SharePoint pages documentation.
- Does the card also appear for links to SharePoint files, or only pages, and when does it reach Teams mobile?

<!-- rationale
risk: Low. The roadmap describes a change to how a shared SharePoint page link is displayed; Microsoft has not documented whether the card shows anything to people who cannot open the page, which is worth confirming.
cost: Low. Microsoft publishes no licence or meter specific to this feature; the cost is admin time to check the URL previews messaging policy setting and to brief SharePoint page authors.
impact: Medium. Anyone who shares or receives SharePoint page links in Teams chats and channels sees the new card; intranet and news authors notice most, because their page thumbnail and description now appear in Teams.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Change & support; Governance controls; Open questions / absence: Microsoft has not documented whether URL previews or any other setting governs these automatically expanded SharePoint page links. | Found: URL previews - Use this setting to turn automatic URL previewing on or off in messages. | Fix: Replace the prose caveats about undocumented URL previews applicability with: 'Microsoft documents URL previews as turning automatic URL previewing on or off in messages.' Remove the second Open questions bullet about whether this general control applies. The roadmap describes automatically expanded page links, which are within that published scope; keep the narrower absence of a separate SharePoint-specific switch. | Source: https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams
- [unsupported, major] Why it matters; Risk assessment: Data exposure; Scope: Who sees it; rationale: impact / behaviour: Everyone in the Teams conversation, including anyone who receives the shared link, sees the page thumbnail and description. | Found: Searched: '"SharePoint" "page" "Teams" "previews" "permissions"'; read the roadmap, messaging policy docs and SharePoint permissions results. No source establishes visibility to every recipient regardless of page access or messaging policy. | Fix: In Why it matters and Data exposure, replace the unconditional audience statement with: 'The roadmap describes a preview card containing the page thumbnail and description when a SharePoint page link is shared in Teams.' In Scope use 'People sharing SharePoint page links in Teams; recipient visibility without page access is not documented.' In the impact rationale replace 'Anyone who shares or receives SharePoint page links in Teams chats and channels sees the new card' with 'The roadmap describes new preview cards for SharePoint page links shared in Teams'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls table / applicability: The correctly documented general URL previews control is presented with a note saying its effect on these cards needs confirmation. | Found: URL previews - Use this setting to turn automatic URL previewing on or off in messages. | Fix: Replace the note in front matter and the rendered table with: 'On in the default policy. Controls automatic URL previewing in messages. Teams Administrator.' The cited control's published reach already covers automatic message URL previews; retain testing as the wiki's advice rather than as an undocumented applicability requirement. | Source: https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams
-->
