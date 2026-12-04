---
title: "Viva Engage: Campaigns Hub on mobile in the Engage app and Engage in Teams"
slug: "microsoft-viva-campaigns-hub-in-engage-and-engage-in-teams-mobile"
roadmapId: 570157
topic: "modern-work"
products: ["Microsoft Teams","Microsoft Viva"]
summary: "A mobile Campaigns Hub lets employees find, browse and follow official Viva Engage campaigns on iOS and Android. No Hub-specific admin switch is documented; check who can publish campaigns and which ones remain listed."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS","Teams and Surface Devices"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft lists campaigns as a Viva Engage Premium experience, available when the tenant owns Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities. No licence specific to the Campaigns Hub is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","viva-engage-campaigns","mobile","teams","app-management","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 570157"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570157"
    kind: "roadmap"
  - title: "Set up official campaigns in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/campaigns"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
  - title: "Key concepts for Viva Engage administrators"
    url: "https://learn.microsoft.com/viva/engage/admin-key-concepts"
    kind: "learn"
  - title: "Which users can publish, end and delete official campaigns (Corporate communicator role) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members"
    kind: "learn"
  - title: "Whether the Viva Engage app is allowed or blocked in Teams (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Viva Engage app is allowed or blocked in Teams (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["app-management","licensing"]
controls:
  - governs: "Which users can publish, end and delete official campaigns (Corporate communicator role)"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Admin roles > Corporate communicator > Add user"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/employeeExperience/roles/{engagementRoleId}/members"
      docs: "https://learn.microsoft.com/graph/api/engagementrole-post-members"
    note: "The request body sets userId. Assignable by Engage admins, network admins, verified admins and corporate communicators. Graph API supports native-mode networks only."
  - governs: "Which official campaigns stay active, ended or deleted"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Feature management > Campaigns > campaign > Actions > End campaign"
      docs: "https://learn.microsoft.com/viva/engage/campaigns"
    api: null
    note: "Delete sits beside End campaign in the same Actions menu. Ended campaigns still show posts that use the verified hashtag."
  - governs: "Whether the Viva Engage app is allowed or blocked in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator role. Covers Viva Engage in Teams as a whole, not the hub alone, and not the standalone Viva Engage mobile app."
  - governs: "Tenant-wide or per-user switch for the Campaigns Hub"
    scope: "tenant"
    ui: null
    api: null
    note: "Feature access management lists only AI Summarization for Viva Engage; Teams messaging settings cover Engage communities and storylines only."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-19T00:53:06"
changes:
  - date: "2026-12-04"
    note: "New briefing: mobile Campaigns Hub for Viva Engage, with the campaign, role and Teams app controls that shape what it shows."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 59
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "1c991fbbb0d89711c0480d4a8fef3ff8"
---

## What's changing

Viva Engage is getting a Campaigns Hub: a single place on mobile where employees can discover and take part in organisational campaigns. According to the roadmap item, the hub is available in the Viva Engage app and in Viva Engage in Teams mobile, highlights top and sponsored campaigns, lets users browse active and completed campaigns, and lets them view campaign details and follow the campaigns they care about.

Microsoft Learn does not describe the hub itself yet, so what follows about its behaviour is the roadmap's description. Learn does document the campaigns it shows. Viva Engage has *official* campaigns, available to the entire organisation, and *community* campaigns, exclusive to a community's membership. Licensed Engage admins and corporate communicators create, publish, end and delete official campaigns from the campaign dashboard in the Viva Engage admin center ([Set up official campaigns in Viva Engage](https://learn.microsoft.com/viva/engage/campaigns)). A campaign stays in draft, visible only to Engage admins and corporate communicators, until it is published.

Microsoft has not stated whether the hub appears for every user on arrival or needs an admin step. The roadmap item is **Rolling out**, General Availability, with a target of November CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android, iOS and Teams and Surface Devices. No Message center post was supplied for this item.

## Why it matters

The hub gives campaigns a browsable mobile catalogue, and the roadmap says completed campaigns are browsable too. Campaigns that ended long ago, or were set up as tests, become easier for employees to find on their phones. The quality of what employees see on mobile now depends on how well corporate communicators keep the campaign dashboard tidy.

Microsoft has not stated what happens on arrival if nobody acts, and Learn documents no setting that turns the hub on or off. No source says existing campaign permissions or visibility change. The practical decisions are who holds the Corporate communicator role, which campaigns remain active or ended, and whether Viva Engage is available in Teams at all.

## Risk assessment

**Data exposure**
- Official campaigns are available to the entire organisation, so the hub lists content that is already organisation-wide. Drafts are visible only to Engage admins and corporate communicators until published, which keeps unfinished campaigns out of view.
- Whether community campaigns, which are exclusive to a community's membership, also appear in the hub for their members is not described. See Open questions.

**Security & identity**
- No change: the hub uses the user's existing Viva Engage access, and the roadmap describes no new permission. The control over what is published is the Corporate communicator role (controls table).

**Autonomy & actions**
- No change: the hub lets users view and follow campaigns; it takes no action on their behalf.

**Change & support**
- Ended campaigns become browsable on mobile according to the roadmap. When an official campaign ends, Microsoft disables its follow button and default publisher, but users can still post with the verified campaign hashtag and those posts still appear on the landing page. Expect questions about old campaigns that still collect posts.
- Microsoft does not define "sponsored" campaigns on Learn, so communicators may ask how a campaign gets highlighted.

## Cost and licensing

- **Licence.** The campaigns page states that campaigns are available in Viva Engage Premium ([Set up official campaigns in Viva Engage](https://learn.microsoft.com/viva/engage/campaigns)). The setup page says a tenant can use premium Viva Engage experiences if it owns Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities, and lists campaigns among those experiences ([Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup)).
- **Engage access.** Users with a Viva Engage Core licence can access the Viva Engage in Teams application if it is installed through the Teams admin center ([Manage Viva Engage Core user licenses](https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365)).
- **Admins.** Viva Engage licences aren't required for admins to configure Viva Engage core or premium.
- **Meter.** Microsoft documents no meter for campaigns or the hub.
- **Not yet published.** A licence or price specific to the Campaigns Hub, and whether a user needs a premium licence to browse the hub as opposed to posting in a campaign.

## Scope

- **Users:** Viva Engage users on mobile, in the Viva Engage app and Viva Engage in Teams mobile (roadmap item).
- **Platforms:** Android, iOS, and Teams and Surface Devices, as the record lists them. Learn gives Viva Engage mobile support as the two most-recent iOS versions and the four most-recent Android versions.
- **Cloud:** Worldwide (Standard Multi-Tenant) only, as listed on the roadmap item.
- **Roles:** Engage admins and corporate communicators create and manage official campaigns. Corporate communicators can be assigned by Engage admins, network admins, verified admins and other corporate communicators.
- **Rollout:** Rolling out, General Availability, targeted for November CY2026.
- **Prerequisite:** campaigns need Viva Engage Premium.

## Governance guidance

### Before rollout
- Review the Corporate communicator list in the Viva Engage admin center (Setup and configuration > Admin roles) and remove anyone who should no longer publish official campaigns.
- Open the campaign dashboard (Feature management > Campaigns) and end or delete test, duplicate or out-of-date campaigns before employees can browse them on mobile.
- Confirm whether the Viva Engage app is allowed in the Teams admin center (Teams apps > Manage apps), since Viva Engage in Teams mobile is one of the hub's two entry points.

### At rollout
- Tell corporate communicators and campaign co-organisers that their campaigns will be browsable on mobile, including after they end.
- Ask a corporate communicator to check on iOS and Android which campaigns appear in the hub and whether community campaigns are listed.
- Brief the service desk that the hub has no separate admin switch documented on Microsoft Learn at the time of writing (December 2026).

### After rollout
- Have corporate communicators remove posts that do not fit a campaign's purpose from its landing page.
- Review the campaign dashboard each quarter and end campaigns that have finished, so the hub's active list stays current.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can publish, end and delete official campaigns (Corporate communicator role)</strong><br><small>User</small><br><small class="controls__note">The request body sets userId. Assignable by Engage admins, network admins, verified admins and corporate communicators. Graph API supports native-mode networks only.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which official campaigns stay active, ended or deleted</strong><br><small>Tenant</small><br><small class="controls__note">Delete sits beside End campaign in the same Actions menu. Ended campaigns still show posts that use the verified hashtag.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Campaigns › campaign › Actions › End campaign <a href="https://learn.microsoft.com/viva/engage/campaigns" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Engage app is allowed or blocked in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator role. Covers Viva Engage in Teams as a whole, not the hub alone, and not the standalone Viva Engage mobile app.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for the Campaigns Hub</strong><br><small>Tenant</small><br><small class="controls__note">Feature access management lists only AI Summarization for Viva Engage; Teams messaging settings cover Engage communities and storylines only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that turns the Campaigns Hub on or off at the time of writing (December 2026). The Viva Engage entries in Microsoft 365 feature access management and the Viva Engage settings in Teams messaging policy do not include campaigns.
- Blocking the Viva Engage app in Teams removes Viva Engage as a whole from Teams for the users it applies to; it does not touch the standalone Viva Engage mobile app. Managing apps in the Teams admin center needs the Teams Administrator role.
- The Microsoft Graph Viva Engage API, which assigns Viva Engage roles, is only supported for Viva Engage networks in native mode.
- Ending a campaign does not stop posts tagged with its verified hashtag from appearing on its landing page.

## Open questions

- Does the Campaigns Hub appear for all Viva Engage mobile users automatically, or only for users with a Viva Engage Premium licence? Watch the Viva Engage campaigns page on Microsoft Learn.
- Does the hub list community campaigns to their members, or only official campaigns?
- What makes a campaign "sponsored" in the hub, and who can set it?
- In a multitenant organisation, do official campaigns from the hub tenant appear in spoke tenants' Campaigns Hub?
- Will Microsoft add a setting to hide the hub, or to keep ended campaigns out of it?

<!-- rationale
risk: Low. The hub is a mobile view of campaigns that corporate communicators and Engage admins already publish to the organisation; it adds no new data source or automated action.
cost: Low. Campaigns are a Viva Engage Premium experience; Microsoft publishes no separate licence or meter for the Campaigns Hub, so the known cost is admin and communications time.
impact: Medium. Viva Engage mobile users in organisations that run official campaigns will notice it, and corporate communicators gain a new place where their campaigns are seen.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Security & identity / applicability: The hub uses the user's existing Viva Engage access without a security or identity change. | Found: Searched: 'Viva Engage Campaigns Hub permissions existing access security' and '"Campaigns Hub" permissions access autonomous data'; read roadmap, campaigns, roles, setup and Teams experiences. None states the Hub's access behaviour or guarantees unchanged permissions. | Fix: Replace 'No change: the hub uses the user's existing Viva Engage access, and the roadmap describes no new permission' with 'The roadmap describes no new permission; Microsoft has not documented the hub's access behaviour.'
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The hub takes no action on users' behalf and adds no automated action. | Found: Searched: 'Viva Engage Campaigns Hub automatically act behalf data sources' and '"Campaigns Hub" permissions access autonomous data'; read roadmap and campaigns. The roadmap describes viewing and following but does not state that no automated actions occur. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes users viewing campaign details and following campaigns.' Remove 'or automated action' from the risk rationale.
- [unsupported, blocker] Scope: Cloud / availability: The feature is available in Worldwide (Standard Multi-Tenant) only. | Found: Searched: 'Viva Engage Campaigns Hub cloud availability Worldwide GCC DoD'; read roadmap and Teams experiences. The record lists Worldwide; no Hub-specific source establishes exclusion of every other cloud. | Fix: Replace the Scope cloud bullet with '**Cloud:** The roadmap lists Worldwide (Standard Multi-Tenant).' The record establishes the listed cloud, not an exhaustive exclusion.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Ending a campaign is at Viva Engage admin center > Feature management > Campaigns > campaign > Actions > End campaign. | Found: From the Feature management tab, select Campaigns. Select the campaign, and in the Actions column select the ellipses icon, and select End campaign or Delete. | Fix: In the front matter and rendered control row, use 'Feature management > Campaigns > campaign > Actions > ... > End campaign' to include the omitted ellipses menu documented at https://learn.microsoft.com/viva/engage/campaigns. | Source: https://learn.microsoft.com/viva/engage/campaigns
- [unsupported, minor] rationale: risk / behaviour: The hub adds no new data source. | Found: Searched: 'Viva Engage Campaigns Hub automatically act behalf data sources' and '"Campaigns Hub" permissions access autonomous data'; read roadmap, campaigns and setup. No source specifies the Hub's data sources. | Fix: Remove the risk-rationale clause 'it adds no new data source or automated action', retaining the preceding explanation about a mobile view of published campaigns.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's post-removal control has no corresponding controls-table row. | Found: Checklist: 'Have corporate communicators remove posts that do not fit a campaign's purpose from its landing page.' Table: Corporate communicator assignment, campaign lifecycle, Teams app availability, and Hub switch; no post-removal row. | Fix: Remove the After rollout checklist bullet 'Have corporate communicators remove posts that do not fit a campaign's purpose from its landing page'; its control is not recorded in the table.
-->
