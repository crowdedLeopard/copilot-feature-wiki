---
title: "Viva Engage: communities appear in Microsoft Teams alongside teams, chats and channels"
slug: "microsoft-viva-engage-communities-in-microsoft-teams"
roadmapId: 513274
topic: "modern-work"
products: ["Microsoft Teams","Microsoft Viva"]
summary: "Viva Engage communities show in the Teams navigation pane, on by default. Administrators decide whether to keep the Teams messaging setting on and tell users and community admins what changes."
status: "launched"
releasePhase: ["General Availability","Preview","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "June CY2026"
previewDate: "February CY2026"
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Users need a Microsoft 365 licence, a Teams licence and access to Viva Engage; bundled Microsoft 365 plans such as Microsoft 365 Enterprise include a Viva Engage Core licence. Community analytics needs a premium Viva Engage licence (Viva Suite or Viva Employee Communications and Communities)."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["viva-engage","teams","messaging-policy","entra-id","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 513274"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513274"
    kind: "roadmap"
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Update servicePrincipal"
    url: "https://learn.microsoft.com/graph/api/serviceprincipal-update"
    kind: "learn"
videos: []
related: ["microsoft-viva-engage-community-membership-management-in-teams-for-ios-and-android","microsoft-viva-engage-pinned-resources-and-related-communities-in-teams-for-ios","microsoft-viva-experts-and-verified-answers-in-communities-in-engage-and-teams-for-ios-and","microsoft-viva-engage-more-for-you-feed-when-opening-posts","content-moderation"]
controls:
  - governs: "Whether Viva Engage communities appear in Teams for the organisation or for users and groups"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage > communities in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api: null
    note: "Enabled by default. Custom policies for users & groups can be used in place of the org-wide default. Also controls community content in What's happening across your organization."
  - governs: "Whether users can sign in to the Viva Engage enterprise application, a prerequisite for Engage in Teams"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Applications > Enterprise Applications > Viva Engage > Properties > Enabled for users to sign-in?"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api:
      kind: "graph"
      call: "PATCH /v1.0/servicePrincipals/{id}"
      docs: "https://learn.microsoft.com/graph/api/serviceprincipal-update"
    note: "The request body sets accountEnabled. Affects Viva Engage sign-in generally, not only communities in Teams."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-28T22:43:45"
changes:
  - date: "2026-12-10"
    note: "New briefing: Engage communities in Teams, on by default, with the Teams messaging setting that turns them off and the Entra sign-in prerequisite."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 71 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-15"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 69
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "19e5f6904cb42334f3ec72349be61ff1"
---

## What's changing

Viva Engage communities now appear in Microsoft Teams next to teams, chats and channels. Users find **Communities** in the Teams navigation pane (the Chat app in unified view, or the Teams and Channels app in split view), where they can show or hide communities, create custom sections and sort the default **Communities** section from A to Z or by recency.

Inside Teams, users can browse and join communities, read the community feed, post discussions, questions, praise and polls, react, search within or across communities, and join community events. Notifications for announcements and mentions arrive in the Teams Activity feed. Community admins can manage community settings, membership, admin and expert roles from Teams. Some tasks stay in the Viva Engage app or web experience, including creating communities, assigning leaders and delegates, and managing campaigns and Topics pages.

Microsoft's admin page states that communities and storylines in Teams are both enabled by default across the organisation, and each can be turned off separately in the Teams admin center.

The roadmap item is marked Launched, with a preview date of February CY2026 and a target date of June CY2026, across General Availability, Preview and Targeted Release phases. The Microsoft Learn admin page still describes the communities experience in Teams as public preview at the time of writing (December 2026), while describing storylines in Teams as generally available.

## Why it matters

Putting Engage communities in the Teams navigation pane by default puts public communities, leadership posts and announcements in front of every Teams user who has access to Engage. The admin page states that Viva Engage content in Teams supports Engage security and compliance standards, so the change is mainly one of reach: where users meet community content, and how easily they find it.

If nobody acts, communities appear in Teams for users. Expect questions from users about the new navigation entries, and from community admins about which tasks they can do in Teams and which still need Engage. Tenants that use Engage network segmentation should expect the Teams experience not to work for them, since the admin page states it is not usable with segmentation.

## Risk assessment

**Data exposure**
- Community feeds, posts and events become reachable from Teams navigation. The admin page states Engage content in Teams supports Engage security and compliance standards; review public communities, since they are now easier to discover from Teams.
- The **What's happening across your organization** section has no setting of its own. Turning off the **Communities** setting is the documented way to stop community content appearing there.

**Security & identity**
- The Teams experience depends on the Viva Engage enterprise application in Microsoft Entra ID being enabled for user sign-in.

**Autonomy & actions**
- No change: the experience adds no automated actions. Delegated posting in Teams relies on delegates already set up in Viva Engage.

**Change & support**
- On by default, so users meet a new section in Teams navigation without notice. The Teams messaging setting for **communities in Teams** turns it off for the organisation or for users and groups under a custom policy.
- Several Engage features are only in the Engage app or web experience, and the admin page lists several right-rail features, such as community campaigns and events, as not yet supported. Expect support questions from community admins.

## Cost and licensing

The Microsoft Learn page for Engage in Teams lists three user requirements: a Microsoft 365 licence, a Microsoft Teams licence, and access to Viva Engage, with or without Viva Engage licence enforcement. Microsoft's Engage licence page states that a user assigned a bundled Microsoft 365 subscription plan, such as Microsoft 365 Enterprise, receives a Viva Engage Core licence. Where Engage licensing is not enforced, users can still reach the Viva Engage Core experience.

Community analytics inside Teams requires a premium Viva Engage licence. The setup page states that premium Engage experiences are available to tenants that own Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities. The setup page publishes no meter or usage charge for Engage. Indirect costs are admin time to decide on the setting and communications for users and community admins.

## Scope

- **Users**: Teams users with a Microsoft 365 licence, a Teams licence and access to Viva Engage.
- **Roles**: administrators change the messaging setting in the Teams admin center. Community admins manage their communities from the Teams experience.
- **Clouds**: the roadmap record lists Worldwide (Standard Multi-Tenant). The admin page states Engage experiences in Teams are not available for educational (EDU) tenants or for tenants that don't support the Engage app, such as special clouds, GCC and GCC-H.
- **Platforms**: Android, Desktop, iOS, Mac and Web, per the roadmap record.
- **Out of scope**: networks that use Engage segmentation, where the admin page states the experience isn't usable. In multi-tenant organisations, members of hub tenants can see MTO communities in Teams, and members of spoke tenants can't.
- **Prerequisites**: the tenant must not block Viva Engage's IPs and URLs, and the Viva Engage enterprise application must be enabled for user sign-in in Microsoft Entra ID.

## Governance guidance

### Before rollout
- Decide whether communities should appear in Teams for everyone, for some users and groups, or for no one, and set **communities in Teams** in the Teams admin center messaging settings to match.
- Check that the Viva Engage enterprise application in the Microsoft Entra admin center has **Enabled for users to sign-in?** set to **Yes**, if communities are to appear in Teams.
- Confirm whether your Engage network uses segmentation or is a spoke tenant in a multi-tenant organisation, since the admin page states the experience is not usable or does not show MTO communities there.

### At rollout
- Tell users where Communities now appears in Teams and how to show, hide and sort communities.
- Brief community admins that creating communities, assigning leaders and delegates, and managing campaigns stay in the Viva Engage app or web experience.

### After rollout
- Review public communities whose content is now easier to discover from Teams, with their community admins.
- Recheck the Microsoft Learn admin page for the move of the communities experience in Teams from public preview to general availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Viva Engage communities appear in Teams for the organisation or for users and groups</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Custom policies for users &amp; groups can be used in place of the org-wide default. Also controls community content in What's happening across your organization.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide default) settings › Messaging › Viva Engage › communities in Teams <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can sign in to the Viva Engage enterprise application, a prerequisite for Engage in Teams</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets accountEnabled. Affects Viva Engage sign-in generally, not only communities in Teams.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Applications › Enterprise Applications › Viva Engage › Properties › Enabled for users to sign-in? <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/servicePrincipals/{id}</code> <a href="https://learn.microsoft.com/graph/api/serviceprincipal-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The **communities in Teams** toggle sits in Teams messaging settings and can be set in the org-wide default or in custom policies for users and groups. It also governs community content in the **What's happening across your organization** section, which has no separate setting. The **storylines in Teams** toggle is a separate setting, set independently. The Microsoft Entra sign-in setting for the Viva Engage enterprise application is a prerequisite for Engage experiences in Teams, not a setting specific to communities.

## Open questions

- Will the Microsoft Learn admin page move the communities experience in Teams from public preview to general availability, to match the roadmap's Launched status? Watch the Teams admin page.
- Will a Set-CsTeamsMessagingPolicy parameter for communities in Teams be documented? Watch the MicrosoftTeams PowerShell reference.
- Do Microsoft Entra B2B guests who are members of Engage communities see those communities in Teams? Watch the Teams admin page and Message center.
- When will the right-rail features listed as not yet supported, such as community campaigns and events, arrive in Teams?

<!-- rationale
risk: Medium. Engage communities become visible in Teams for everyone by default; the content is existing Engage content under Engage's own compliance standards, but it reaches a much wider audience and needs a deliberate decision on the messaging setting.
cost: Low. Users on bundled Microsoft 365 plans such as Microsoft 365 Enterprise receive a Viva Engage Core licence; the cost is admin time and communications. Community analytics in Teams needs a premium Viva Engage licence.
impact: High. Communities appear in the Teams navigation pane for users by default, changing what most Teams users see in Chat or Teams and Channels.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].governs and note; Risk assessment: Change & support; Governance guidance; Governance controls / applicability: The communities setting can be targeted to users and groups through custom policies instead of the org-wide default. | Found: Searched: '"communities in Teams" "Custom policies"'. Read teams-viva-experiences, unified-policy search excerpts and Set-CsTeamsMessagingConfiguration; no feature-specific custom-policy support. | Fix: Remove the claims about targeting communities through custom policies for users and groups. Use 'Whether Viva Engage communities appear in Teams for the organisation' for controls[0].governs and the table heading. Replace the first Before rollout bullet with 'Decide whether communities should appear in Teams for the organisation, and set communities in Teams in the Teams admin center messaging settings to match.' Elsewhere retain only the documented organisation-wide control.
- [contradicted, blocker] controls[0].api; Governance controls table; Open questions: PowerShell / absence: Microsoft has not documented automation for the communities-in-Teams setting. | Found: This setting enables/disables Viva Engage Communities integration across the whole tenant. ... This feature has not been fully released yet, so the setting will have no effect. | Fix: Replace the blanket 'Not yet documented' statement with 'Microsoft documents Set-CsTeamsMessagingConfiguration -Identity Global -Communities <Enabled|Disabled> for the whole tenant, but warns that the setting currently has no effect.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration and preserve that warning wherever the command is shown; do not present it as an effective replacement for the admin UI. Replace the PowerShell open question with 'When will the documented Set-CsTeamsMessagingConfiguration -Communities setting take effect?' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration
- [unsupported, blocker] What's changing; Governance guidance: After rollout; Open questions: public preview / availability: The Microsoft Learn admin page still describes communities in Teams as public preview in December 2026. | Found: Searched: '"communities in Teams" "public preview"'; '"teams-viva-experiences" "preview"'. Read teams-viva-experiences in full and relevant search excerpts; its current note no longer labels communities public preview. | Fix: Remove the statement that the admin page still describes communities as public preview, and remove that premise from After rollout and the first Open questions bullet. Retain the roadmap's Launched status and the supported statement that the admin page describes storylines as generally available.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The experience adds no automated actions. | Found: Searched: '"communities in Teams" "automated actions" "notice"'. Read teams-viva-experiences, including Rich Engagement Features, and relevant returned excerpts; none establishes the blanket absence of automated actions. | Fix: Remove 'No change: the experience adds no automated actions.' Retain the separately supported sentence about delegated posting.
- [unsupported, major] Risk assessment: Change & support / behaviour: Users encounter the new navigation section without notice. | Found: Searched: 'Viva Engage communities Teams rollout user notification notice'. Read teams-viva-experiences and the returned Viva Engage service-description communication excerpt; no feature-specific passage establishes that users receive no notice. | Fix: Replace 'On by default, so users meet a new section in Teams navigation without notice.' with 'On by default, so users meet a new section in Teams navigation.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Teams admin center path is Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage > communities in Teams. | Found: Select Global (Org-wide default) settings. ... Scroll to the Messaging section and select Messaging. ... On the Messaging settings page, find the Viva Engage section. | Fix: Use 'Settings & policies > Global (Org-wide default) settings > Messaging > Messaging settings > Viva Engage > communities in Teams' in controls[0].ui.path and the table. The pre-check's missing 'Global settings' warning is a false positive; only the Messaging settings page label is omitted. | Source: https://learn.microsoft.com/microsoftteams/teams-viva-experiences
-->
