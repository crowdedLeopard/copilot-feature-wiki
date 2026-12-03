---
title: "Microsoft Teams: app and agent links in chat show a preview card with user ratings and an Add button"
slug: "microsoft-teams-users-can-view-app-ratings-before-installing-apps-or-agents"
roadmapId: 483356
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Links to Teams apps and Copilot agents shared in chats get a card with user ratings, Add and View detail. Admins should check which apps are available to whom, because Add installs within those settings."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Teams is provided as part of many Microsoft 365 licences; Microsoft publishes no separate licence for the card. The roadmap says a Microsoft 365 Copilot licence is not required to share agent links but may be required to install and use the agent."
audiences: ["m365-admin","change-adoption","security"]
tags: ["teams","app-management","agents","third-party-apps","admin-controls","cloud-policy","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 483356"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483356"
    kind: "roadmap"
  - title: "Overview of optional connected experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview"
    kind: "learn"
  - title: "Maintain your published Microsoft Teams app"
    url: "https://learn.microsoft.com/microsoftteams/platform/concepts/deploy-and-publish/appsource/post-publish/overview"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Chat, teams, channels, & apps in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/deploy-chat-teams-channels-microsoft-teams-landing-page"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-improved-request-flows-for-apps-and-agents-blocked-by-admins","microsoft-teams-organization-evaluation-score-for-apps-and-agents","cloud-policy","microsoft-teams-adaptive-card-based-app-and-copilot-agent-link-unfurling-in-teams"]
controls:
  - governs: "Whether an individual app or agent is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator role. Decides whether Add on a card can install the app."
  - governs: "Which users and groups can use each app or agent (Everyone, Specific users or groups, No one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "The reference allows Everyone, UsersandGroups or Noone. Changes take up to 24 hours to apply."
  - governs: "Whether users may use optional connected experiences, which include Teams app ratings and app link previews"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Configure Settings > Allow the use of additional optional connected experiences in Office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api: null
    note: "Same setting governs optional connected experiences in Word, Excel and PowerPoint. Its effect on the new card is not documented."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-05-28T23:15:12"
changes:
  - date: "2026-12-03"
    note: "New briefing: app and agent link cards with ratings and Add in Teams chats, with the app availability and optional connected experiences controls that govern them."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 51
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "b547965c54e9fd9eae89f6753d34c518"
---

## What's changing

Microsoft Teams is changing how a link to a Teams app or a Microsoft 365 Copilot agent looks when someone shares it in a chat. According to the roadmap item, the link will show a new preview card with user ratings for people to consider before installing, plus clear actions: **Add**, which installs the app or agent, and **View detail**. Microsoft Learn does not describe this card yet, so what follows about its behaviour is the roadmap's description, set beside what Learn says about the two services the card draws on.

Microsoft's [Teams privacy page](https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview) describes a Teams app link previews service that generates a preview snippet of the app's adaptive card when a user sends a URL that maps to an app in the Teams store, and says tenant admin and user settings for apps would be honoured. The same page says app ratings are powered by Microsoft AppSource, that users can rate only apps they have installed and that are publicly available from Microsoft or other companies, and that all Teams users can view ratings on the app's details page. Microsoft's developer documentation adds that ratings and reviews aren't available for custom apps built for your organisation, so expect links to your own custom apps to carry no rating.

The roadmap item lists the change as **Rolling out**, with a target of May CY2025, for General Availability and Targeted Release, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the card appears without admin action. The roadmap adds that a Microsoft 365 Copilot licence is not required to share Copilot agent links but may be required to install and use the agent.

## Why it matters

The card puts a star rating and an install button side by side in ordinary chat, so apps and agents can spread by colleagues sharing links rather than by users browsing the store. The rating reflects reviews from Teams users at large through AppSource, not your organisation's own assessment, and users may read a high score as an endorsement. Because the privacy page says tenant admin settings for apps are honoured, what a user can actually add is decided by the app availability you already have: where a third-party app is available to everyone, a shared link becomes a quick route to installing it.

Microsoft has not stated what happens on arrival. No source says existing app availability settings change, so the work is to check those settings before the card makes them more visible, and to tell users what the rating does and does not mean.

## Risk assessment

**Data exposure**
- The link previews service makes a request to the service URL as the user is typing, to unfurl the card. Whether the card is generated is tied to optional connected experiences, which the Cloud Policy row governs.
- Installing an app or agent through **Add** gives it whatever access that app requests. App availability and Allow or Block in the Teams admin center decide which apps can be added.

**Security & identity**
- No change to sign-in or app permissions is documented. The app details page in the Teams admin center has a **Security and Compliance** tab showing certification status and publisher attestation, which is the place to judge an app before widening its availability.

**Autonomy & actions**
- No autonomous behaviour: per the roadmap, installation happens when a user selects **Add**.

**Change & support**
- Users who see an app they cannot add can request it from within the Teams client, so expect more requests for blocked apps.
- Users may ask why an agent they added will not work; the roadmap notes it may need a Microsoft 365 Copilot licence.

## Cost and licensing

- **Licence.** The card is part of the Teams client. Microsoft's [Teams deployment page](https://learn.microsoft.com/microsoftteams/deploy-chat-teams-channels-microsoft-teams-landing-page) says Teams is provided as part of many Microsoft 365 licences; Microsoft publishes no separate licence or charge for the preview card.
- **Copilot agents.** The roadmap item states that a Microsoft 365 Copilot licence is not required to share Copilot agent links but may be required to install and use the agent. Microsoft has not published which agents shared this way need it.
- **Indirect costs.** Admin time to review app availability, and helpdesk time for app requests and licence questions.

## Scope

- **Users.** Teams users who share or receive links to apps and agents in chats, on Desktop and Mac per the roadmap item.
- **Apps.** Ratings come from AppSource for apps publicly available from Microsoft or other companies; custom apps built for your organisation have no ratings.
- **Cloud.** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Release.** General Availability and Targeted Release; status Rolling out, target May CY2025.
- **Roles.** Managing apps in the Teams admin center needs the Teams Administrator role.
- **Agents.** Installing and using a Copilot agent may need a Microsoft 365 Copilot licence, per the roadmap.

## Governance guidance

### Before rollout
- Export the agent and app catalogue as CSV from **Teams apps > Manage apps** and list the third-party apps available to everyone.
- Narrow availability for apps that should not be one click away, using **Users and groups > Edit availability** or `Update-M365TeamsApp`.
- Decide whether ratings and app link previews fit your policy on optional connected experiences, and set the **Allow the use of additional optional connected experiences in Office** policy in Cloud Policy accordingly, remembering it also governs Word, Excel and PowerPoint.
- Brief users that the star rating reflects AppSource reviews, not your organisation's approval.

### At rollout
- Test on a Desktop or Mac client that selecting **Add** on a card for a blocked app does not install it.
- Tell users that agents shared by link may need a Microsoft 365 Copilot licence before they work.
- Allow up to 24 hours, and in rare cases six days, for availability changes to reach clients.

### After rollout
- Review requests users send for apps that are not available to them, and decide each in the Teams admin center.
- Block apps that spread without review, from **Manage apps** or with `Update-M365TeamsApp -IsBlocked`.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an individual app or agent is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator role. Decides whether Add on a card can install the app.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use each app or agent (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">The reference allows Everyone, UsersandGroups or Noone. Changes take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users may use optional connected experiences, which include Teams app ratings and app link previews</strong><br><small>Group</small><br><small class="controls__note">Same setting governs optional connected experiences in Word, Excel and PowerPoint. Its effect on the new card is not documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Configure Settings › Allow the use of additional optional connected experiences in Office <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Managing apps in the Teams admin center needs the Teams Administrator role. If your organisation is migrated to unified app management, apps can also be allowed or blocked under **Integrated apps** in the Microsoft 365 admin center.
- Blocking wins: the manage-apps page says that to allow an app every setting must allow it, and to block one any single setting is enough. To block all third-party apps at once, the page points to **Org-wide app settings** on the Manage apps page.
- None of these rows switches the card itself off. The Cloud Policy setting covers optional connected experiences as a whole, and users who are allowed them can still choose under **Settings > Privacy** in Teams.

## Open questions

- Does the preview card appear for every user on arrival, or only where optional connected experiences are allowed? Watch the Teams privacy page.
- Does disabling optional connected experiences through Cloud Policy remove the rating from the card, the whole card, or neither?
- Is the "URLP setting" on the Teams privacy page the **URL previews** setting in Teams messaging policies, and does turning it off suppress the app card?
- What does the card show a user for an app that is blocked or not available to them: a disabled **Add**, or a route to request it?
- How does the card present custom apps, which have no ratings?

<!-- rationale
risk: Low. The card adds no new route around app governance: Microsoft's Teams privacy page says tenant admin and user settings for apps are honoured by app link previews, so Add works within existing app availability.
cost: Low. Teams is part of many Microsoft 365 licences and no card-specific licence or charge is published; the cost is admin time and user communication. Agents installed from a card may need a Microsoft 365 Copilot licence.
impact: Medium. Teams users on Desktop and Mac who share or receive app and agent links in chats see the new card and its Add action; admins see more install activity and app requests.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Data exposure / applicability: Whether the new ratings card is generated is governed by optional connected experiences and the Cloud Policy row. | Found: Searched: Teams app agent ratings preview card disable optional connected experiences sign-in permissions changes. Read Teams privacy and Cloud Policy overviews; they describe the general service, not the new ratings card's generation or suppression. | Fix: Replace 'Whether the card is generated is tied to optional connected experiences, which the Cloud Policy row governs.' with 'Cloud Policy governs the optional Teams app link previews service; Microsoft has not documented its effect on the new ratings card.'
- [contradicted, blocker] Risk assessment: Data exposure / behaviour: Installing an app or agent through Add gives it whatever access the app requests. | Found: When you add the app to Teams, it gains access to some basic capabilities that might include access to basic information. When you grant consent, the app receives access to some data of user and organization or both | Fix: Replace the sentence with: 'Adding an app to Teams grants some basic capabilities; access to user or organisational data through requested permissions depends on consent.' Cite https://learn.microsoft.com/microsoftteams/app-permissions. | Source: https://learn.microsoft.com/microsoftteams/app-permissions
- [contradicted, blocker] Cost and licensing: Copilot agents / absence: Microsoft has not published which agents shared this way need a Microsoft 365 Copilot licence. | Found: | Custom knowledge: Teams messages | ❌ | ❌ | ✅ | | Custom knowledge: Teams meetings | ❌ | ❌ | ✅ | | Fix: Remove 'Microsoft has not published which agents shared this way need it.' Microsoft publishes capability-based agent licensing requirements; the sharing route does not establish an exception. Retain the preceding, correctly attributed roadmap sentence. | Source: https://learn.microsoft.com/plugins/prerequisites#agent-capabilities-and-licensing-models
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: The linked Cloud Policy overview documents the route through Customization > Policy Management > Create > Configure Settings to Allow the use of additional optional connected experiences in Office. | Found: On the Configure Settings page, select the policies that you want to include in the policy configuration. You can search for the policy by name, or you can create a custom filter. | Fix: The route is supported across the Cloud Policy overview and the already-cited Teams privacy page, but the row's docs URL never names its final control. Set controls[2].ui.docs and its table link to https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview. Expand the path to 'Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of additional optional connected experiences in Office' to include the scope-selection page. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [unsupported, blocker] Governance controls / applicability: None of the listed controls switches the new ratings card itself off. | Found: Searched: "Teams" "app ratings" "disable"; Teams app agent ratings preview card disable optional connected experiences sign-in permissions changes. Read Teams privacy and Cloud Policy overviews; neither establishes that these controls cannot suppress the new card. | Fix: Replace 'None of these rows switches the card itself off.' with 'Microsoft has not documented whether these controls suppress the new ratings card.' This agrees with the row note and Open questions instead of asserting an unverified negative effect.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: The link previews service requests the service URL as the user types to unfurl a card. | Found: If the URLP setting is turned on, this service makes a request to the service URL as the user is typing the message to unfurl a card preview. | Fix: Replace the sentence with: 'If the URLP setting is turned on, the Teams app link previews service makes a request to the service URL as the user types to unfurl a card preview.' This preserves the source's condition without identifying URLP with a different policy. | Source: https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview
- [supported, minor] Governance controls / applicability: Org-wide app settings on Manage apps can block all third-party apps at once. | Found: To block all third-party agents and apps, open the Org-wide app settings on the Manage apps page and disallow the use of third-party apps. | Fix: The cited page supports this, but https://learn.microsoft.com/microsoftteams/app-centric-management says the bulk control does not override app-level configurations and excludes individually saved assignments. Replace the sentence with: 'Org-wide app settings on the Manage apps page controls bulk availability of third-party apps, but does not override app-level configurations.' Cite the app-centric-management page. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
-->
